const keyedCache = new Map<string, string>();
const inFlight = new Map<string, Promise<string>>();

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Removes #00B140 chroma-green backdrop and applies green despill in-browser,
 * caching a transparent PNG object URL for reuse across thumbnails and floating accents.
 */
export function getKeyedPngUrl(src: string): Promise<string> {
  const existing = keyedCache.get(src);
  if (existing) return Promise.resolve(existing);

  const pending = inFlight.get(src);
  if (pending) return pending;

  const promise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const size = 512;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, size, size);
        const frame = ctx.getImageData(0, 0, size, size);
        const data = frame.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i] / 255;
          const g = data[i + 1] / 255;
          const b = data[i + 2] / 255;

          const maxRB = Math.max(r, b);
          const d = g - maxRB;
          const alpha = 1 - smoothstep(0.02, 0.11, d);

          if (alpha <= 0.005) {
            data[i + 3] = 0;
            continue;
          }

          const spill = Math.max(0, Math.min(1, d * 6.0));
          const despilledG = Math.min(g, g + (maxRB * 0.94 - g) * spill);
          data[i] = Math.min(255, Math.round(r * 1.03 * 255));
          data[i + 1] = Math.min(255, Math.round(despilledG * 0.98 * 255));
          data[i + 2] = Math.min(255, Math.round(b * 0.93 * 255));
          data[i + 3] = Math.round(alpha * 255);
        }

        ctx.putImageData(frame, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            keyedCache.set(src, url);
            resolve(url);
          } else {
            resolve(src);
          }
        }, 'image/png');
      } catch {
        resolve(src);
      }
    };

    img.onerror = () => resolve(src);
    img.src = src;
  }).finally(() => {
    inFlight.delete(src);
  });

  inFlight.set(src, promise);
  return promise;
}
