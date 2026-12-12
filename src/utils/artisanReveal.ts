function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function ease(start: number, end: number, value: number): number {
  const t = clamp01((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

/** One reversible beat driven by page position, not by elapsed time. */
export function artisanReveal(scrollFraction: number) {
  const enter = ease(0.52, 0.68, scrollFraction);
  const exit = ease(0.79, 0.99, scrollFraction);
  return {
    opacity: enter * (1 - exit),
    labelOpacity: ease(0.63, 0.72, scrollFraction) * (1 - exit),
    edgeX: -110 + 540 * enter,
    topFraction: 0.46 - 0.153 * enter - 0.145 * exit,
  };
}
