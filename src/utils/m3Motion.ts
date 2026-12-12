// Google Material 3 Motion System — Easing Curves, Durations & Multi-Stop Keyframe Helpers

export const M3_EASE_EMPHASIZED = [0.2, 0.0, 0.0, 1.0] as const;
export const M3_EASE_DECEL = [0.05, 0.7, 0.1, 1.0] as const;
export const M3_EASE_ACCEL = [0.3, 0.0, 0.8, 0.15] as const;
export const M3_EASE_STANDARD = [0.2, 0.0, 0.0, 1.0] as const;

export const M3_DURATION_SHORT_2 = 0.1;
export const M3_DURATION_SHORT_4 = 0.2;
export const M3_DURATION_MEDIUM_2 = 0.3;
export const M3_DURATION_MEDIUM_4 = 0.4;
export const M3_DURATION_LONG_2 = 0.5;

export function clamp01(t: number): number {
  return t < 0 ? 0 : t > 1 ? 1 : t;
}

export function seg(t: number, a: number, b: number): number {
  if (b === a) return 0;
  return clamp01((t - a) / (b - a));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Exact 1D cubic-bezier solver (Newton-Raphson) matching CSS / Material 3 motion curves.
 */
export function cubicBezier(p1x: number, p1y: number, p2x: number, p2y: number, x: number): number {
  const tClamp = clamp01(x);
  if (tClamp === 0 || tClamp === 1) return tClamp;

  const cx = 3 * p1x;
  const bx = 3 * (p2x - p1x) - cx;
  const ax = 1 - cx - bx;

  const cy = 3 * p1y;
  const by = 3 * (p2y - p1y) - cy;
  const ay = 1 - cy - by;

  let t = tClamp;
  for (let i = 0; i < 6; i++) {
    const xEst = ((ax * t + bx) * t + cx) * t - tClamp;
    if (Math.abs(xEst) < 1e-4) break;
    const dx = (3 * ax * t + 2 * bx) * t + cx;
    if (Math.abs(dx) < 1e-5) break;
    t = clamp01(t - xEst / dx);
  }
  return ((ay * t + by) * t + cy) * t;
}

/** Material 3 Emphasized — cubic-bezier(0.2, 0, 0, 1) */
export function m3Emphasized(t: number): number {
  return cubicBezier(0.2, 0.0, 0.0, 1.0, t);
}

/** Material 3 Emphasized Decelerate (Entering) — cubic-bezier(0.05, 0.7, 0.1, 1) */
export function m3EmphasizedDecel(t: number): number {
  return cubicBezier(0.05, 0.7, 0.1, 1.0, t);
}

/** Material 3 Emphasized Accelerate (Exiting) — cubic-bezier(0.3, 0, 0.8, 0.15) */
export function m3EmphasizedAccel(t: number): number {
  return cubicBezier(0.3, 0.0, 0.8, 0.15, t);
}

export interface KeyframeStop {
  t: number;
  v: number;
  ease?: (x: number) => number;
}

/**
 * Evaluates a multi-stop keyframe timeline [0..1] with optional per-segment Material 3 easing.
 */
export function evalKeyframes(progress: number, stops: KeyframeStop[]): number {
  const p = clamp01(progress);
  if (stops.length === 0) return 0;
  if (p <= stops[0].t) return stops[0].v;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (p <= b.t) {
      const localT = seg(p, a.t, b.t);
      const easeFn = b.ease ?? m3Emphasized;
      return lerp(a.v, b.v, easeFn(localT));
    }
  }
  return stops[stops.length - 1].v;
}

/** Motion presets aligned with Material 3 Expressive & Standard guidelines */
export const M3_SPRING_TRANSITION = {
  duration: M3_DURATION_MEDIUM_2,
  ease: M3_EASE_DECEL,
};

export const M3_EXIT_TRANSITION = {
  duration: M3_DURATION_SHORT_4,
  ease: M3_EASE_ACCEL,
};
