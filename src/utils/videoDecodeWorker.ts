import {
  createFile,
  DataStream,
  Endianness,
  MP4BoxBuffer,
  type MultiBufferStream,
  type Sample,
} from 'mp4box';

interface WorkerRequest {
  url: string;
}

const TARGET_FPS = 25;
const RENDER_SIZE = 810;

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  try {
    if (typeof VideoDecoder === 'undefined' || typeof OffscreenCanvas === 'undefined') {
      self.postMessage({ type: 'fallback', reason: 'WebCodecs unsupported' });
      return;
    }

    const response = await fetch(event.data.url, { mode: 'cors' });
    if (!response.ok) {
      throw new Error(`Failed to fetch video (${response.status})`);
    }
    const arrayBuffer = await response.arrayBuffer();

    const mp4 = createFile();
    const samples: Sample[] = [];
    let codec = '';
    let codedWidth = RENDER_SIZE;
    let codedHeight = RENDER_SIZE;
    let description: Uint8Array | undefined;
    let expectedTotal = 150;

    await new Promise<void>((resolve, reject) => {
      mp4.onError = (_mod, msg) => reject(new Error(msg));

      mp4.onReady = (info) => {
        const track = info.videoTracks[0];
        if (!track) {
          reject(new Error('No video track found in MP4'));
          return;
        }
        codec = track.codec;
        codedWidth = track.video?.width || RENDER_SIZE;
        codedHeight = track.video?.height || RENDER_SIZE;
        expectedTotal = track.nb_samples || 150;

        const trak = mp4.getTrackById(track.id);
        const entry = trak?.mdia?.minf?.stbl?.stsd?.entries?.[0];
        const avcC = entry && 'avcC' in entry ? (entry as { avcC?: { write: (s: MultiBufferStream) => void } }).avcC : undefined;
        if (avcC && typeof avcC.write === 'function') {
          const stream = new DataStream(undefined, 0, Endianness.BIG_ENDIAN);
          avcC.write(stream as unknown as MultiBufferStream);
          description = new Uint8Array(stream.buffer.slice(8));
        }

        self.postMessage({
          type: 'meta',
          totalFrames: expectedTotal,
          fps: TARGET_FPS,
        });

        mp4.setExtractionOptions(track.id, null, { nbSamples: 100000 });
        mp4.start();
      };

      mp4.onSamples = (_id, _user, chunkSamples) => {
        for (const sample of chunkSamples) {
          samples.push(sample);
        }
        if (samples.length >= expectedTotal) {
          resolve();
        }
      };

      const mp4Buf = MP4BoxBuffer.fromArrayBuffer(arrayBuffer, 0);
      mp4.appendBuffer(mp4Buf, true);
      mp4.flush();

      if (samples.length > 0 && samples.length >= expectedTotal) {
        resolve();
      } else {
        setTimeout(() => resolve(), 250);
      }
    });

    if (!codec || samples.length === 0) {
      self.postMessage({ type: 'fallback', reason: 'Empty demux samples' });
      return;
    }

    const config: VideoDecoderConfig = {
      codec,
      codedWidth,
      codedHeight,
      ...(description ? { description } : {}),
    };

    const support = await VideoDecoder.isConfigSupported(config);
    if (!support.supported) {
      self.postMessage({ type: 'fallback', reason: 'Codec config unsupported' });
      return;
    }

    const canvas = new OffscreenCanvas(RENDER_SIZE, RENDER_SIZE);
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      self.postMessage({ type: 'fallback', reason: '2D OffscreenCanvas unavailable' });
      return;
    }

    let pendingBlobs = 0;
    let decoderFlushed = false;
    let decodeError: Error | null = null;

    const maybeFinish = () => {
      if (decoderFlushed && pendingBlobs === 0 && !decodeError) {
        self.postMessage({ type: 'done', totalFrames: samples.length });
      }
    };

    const decoder = new VideoDecoder({
      output: (frame: VideoFrame) => {
        const index = Math.max(
          0,
          Math.min(samples.length - 1, Math.round((frame.timestamp / 1e6) * TARGET_FPS)),
        );
        ctx.drawImage(frame, 0, 0, RENDER_SIZE, RENDER_SIZE);
        frame.close();

        pendingBlobs++;
        canvas
          .convertToBlob({ type: 'image/jpeg', quality: 0.9 })
          .then((blob) => {
            self.postMessage({ type: 'frame', index, blob });
          })
          .catch((err) => {
            decodeError = err instanceof Error ? err : new Error(String(err));
          })
          .finally(() => {
            pendingBlobs--;
            maybeFinish();
          });
      },
      error: (err) => {
        decodeError = err instanceof Error ? err : new Error(String(err));
        self.postMessage({ type: 'fallback', reason: decodeError.message });
      },
    });

    decoder.configure(config);

    for (const sample of samples) {
      const data = sample.data;
      if (!data) continue;
      const timestamp = (sample.cts * 1e6) / sample.timescale;
      const duration = (sample.duration * 1e6) / sample.timescale;
      decoder.decode(
        new EncodedVideoChunk({
          type: sample.is_sync ? 'key' : 'delta',
          timestamp,
          duration,
          data,
        }),
      );
    }

    await decoder.flush();
    decoder.close();
    decoderFlushed = true;
    maybeFinish();
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    self.postMessage({ type: 'fallback', reason });
  }
};
