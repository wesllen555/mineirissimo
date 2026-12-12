export const VIDEO_CLIP_URL = `${import.meta.env.BASE_URL}assets/video/pao_de_queijo.mp4`;
export const VIDEO_FPS = 25;
export const DEFAULT_TOTAL_FRAMES = 150;
const LRU_MAX_ENTRIES = 48;

interface WorkerMetaMsg {
  type: 'meta';
  totalFrames: number;
  fps: number;
}

interface WorkerFrameMsg {
  type: 'frame';
  index: number;
  blob: Blob;
}

interface WorkerDoneMsg {
  type: 'done';
  totalFrames: number;
}

interface WorkerFallbackMsg {
  type: 'fallback';
  reason: string;
}

type WorkerMessage = WorkerMetaMsg | WorkerFrameMsg | WorkerDoneMsg | WorkerFallbackMsg;

export interface FramePairResult {
  a: ImageBitmap | null;
  b: ImageBitmap | null;
  mix: number;
  frameIndex: number;
  loadedCount: number;
  totalFrames: number;
  ready: boolean;
}

class PaoVideoFrameStore {
  private totalFrames = DEFAULT_TOTAL_FRAMES;
  private blobs: (Blob | null)[] = new Array(DEFAULT_TOTAL_FRAMES).fill(null);
  private loadedCount = 0;
  private bitmapCache = new Map<number, ImageBitmap>();
  private inflightBitmaps = new Set<number>();
  private lastDecodedBitmap: ImageBitmap | null = null;
  private started = false;
  private fallbackActive = false;
  private listeners = new Set<() => void>();

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }

  start(): void {
    if (this.started || typeof window === 'undefined') return;
    this.started = true;

    try {
      const worker = new Worker(new URL('./videoDecodeWorker.ts', import.meta.url), {
        type: 'module',
      });

      worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
        const msg = event.data;
        if (msg.type === 'meta') {
          const nextTotal = Math.max(1, msg.totalFrames);
          if (nextTotal !== this.blobs.length) {
            this.totalFrames = nextTotal;
            this.blobs = new Array(nextTotal).fill(null);
          }
        } else if (msg.type === 'frame') {
          this.storeBlob(msg.index, msg.blob);
        } else if (msg.type === 'done') {
          this.notify();
          worker.terminate();
        } else if (msg.type === 'fallback') {
          worker.terminate();
          this.runHtmlVideoFallback();
        }
      };

      worker.onerror = () => {
        worker.terminate();
        this.runHtmlVideoFallback();
      };

      worker.postMessage({ url: VIDEO_CLIP_URL });
    } catch {
      this.runHtmlVideoFallback();
    }
  }

  private storeBlob(index: number, blob: Blob): void {
    if (index < 0 || index >= this.totalFrames) return;
    if (!this.blobs[index]) {
      this.loadedCount++;
    }
    this.blobs[index] = blob;

    // Eagerly decode initial frame and periodic anchors for instant scrubbing
    if (index === 0 || index % 10 === 0 || this.loadedCount <= 12) {
      this.requestBitmap(index);
    }

    if (index === 0 || this.loadedCount === 15 || this.loadedCount === this.totalFrames) {
      this.notify();
    }
  }

  private runHtmlVideoFallback(): void {
    if (this.fallbackActive || typeof document === 'undefined') return;
    this.fallbackActive = true;

    const video = document.createElement('video');
    video.src = VIDEO_CLIP_URL;
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.crossOrigin = 'anonymous';
    video.style.position = 'fixed';
    video.style.width = '1px';
    video.style.height = '1px';
    video.style.opacity = '0';
    video.style.pointerEvents = 'none';
    document.body.appendChild(video);

    const canvas = document.createElement('canvas');
    canvas.width = 810;
    canvas.height = 810;
    const ctx = canvas.getContext('2d');

    const cleanup = () => {
      video.remove();
    };

    video.addEventListener('error', cleanup, { once: true });

    video.addEventListener(
      'loadeddata',
      async () => {
        if (!ctx || !Number.isFinite(video.duration) || video.duration <= 0) {
          cleanup();
          return;
        }
        const total = Math.max(1, Math.round(video.duration * VIDEO_FPS));
        this.totalFrames = total;
        this.blobs = new Array(total).fill(null);

        const seekToFrame = (idx: number) =>
          new Promise<void>((resolve) => {
            const onSeeked = () => {
              ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
              canvas.toBlob(
                (blob) => {
                  if (blob) {
                    this.storeBlob(idx, blob);
                  }
                  resolve();
                },
                'image/jpeg',
                0.9,
              );
            };
            video.addEventListener('seeked', onSeeked, { once: true });
            video.currentTime = Math.min(video.duration - 0.002, idx / VIDEO_FPS);
          });

        for (let i = 0; i < total; i++) {
          await seekToFrame(i);
        }
        cleanup();
        this.notify();
      },
      { once: true },
    );
  }

  private requestBitmap(index: number): void {
    if (index < 0 || index >= this.totalFrames) return;
    if (this.bitmapCache.has(index) || this.inflightBitmaps.has(index)) {
      if (this.bitmapCache.has(index)) {
        const existing = this.bitmapCache.get(index)!;
        this.bitmapCache.delete(index);
        this.bitmapCache.set(index, existing);
      }
      return;
    }

    const blob = this.blobs[index];
    if (!blob) return;

    this.inflightBitmaps.add(index);
    createImageBitmap(blob)
      .then((bmp) => {
        this.inflightBitmaps.delete(index);
        this.bitmapCache.set(index, bmp);
        this.lastDecodedBitmap = bmp;

        while (this.bitmapCache.size > LRU_MAX_ENTRIES) {
          const oldestKey = this.bitmapCache.keys().next().value;
          if (oldestKey === undefined) break;
          const evicted = this.bitmapCache.get(oldestKey);
          this.bitmapCache.delete(oldestKey);
          if (evicted && evicted !== this.lastDecodedBitmap) {
            evicted.close();
          }
        }
      })
      .catch(() => {
        this.inflightBitmaps.delete(index);
      });
  }

  private findClosestDecoded(targetIndex: number): ImageBitmap | null {
    const exact = this.bitmapCache.get(targetIndex);
    if (exact) {
      this.bitmapCache.delete(targetIndex);
      this.bitmapCache.set(targetIndex, exact);
      return exact;
    }

    let best: ImageBitmap | null = null;
    let bestDist = Infinity;
    for (const [k, bmp] of this.bitmapCache.entries()) {
      const dist = Math.abs(k - targetIndex);
      if (dist < bestDist) {
        bestDist = dist;
        best = bmp;
      }
    }
    return best ?? this.lastDecodedBitmap;
  }

  /**
   * Look-ahead LRU video frame access for normalized progress (0..1 or 0..3).
   */
  getFramePair(normalizedProgress: number): FramePairResult {
    const clamped = Math.max(0, Math.min(1, normalizedProgress));
    const maxIdx = this.totalFrames - 1;
    const f = clamped * maxIdx;
    const idxA = Math.floor(f);
    const idxB = Math.min(maxIdx, idxA + 1);
    const mix = f - idxA;

    // Look-ahead window [i - 3 .. i + 8] matching Morello §9.1
    for (let k = Math.max(0, idxA - 3); k <= Math.min(maxIdx, idxA + 8); k++) {
      this.requestBitmap(k);
    }

    const a = this.findClosestDecoded(idxA);
    const b = this.findClosestDecoded(idxB) ?? a;

    return {
      a,
      b,
      mix,
      frameIndex: idxA,
      loadedCount: this.loadedCount,
      totalFrames: this.totalFrames,
      ready: this.loadedCount >= 24 && a !== null,
    };
  }
}

export const paoVideoFrames = new PaoVideoFrameStore();
