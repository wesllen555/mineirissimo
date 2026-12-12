import { useId } from 'react';
import { artisanReveal } from '../utils/artisanReveal';

export function MobileArtisanReveal({
  progress,
  viewportHeight,
}: {
  progress: number;
  viewportHeight: number;
}) {
  const revealId = useId();
  const roundedId = useId();
  const { opacity, labelOpacity, edgeX, topFraction } = artisanReveal(progress);

  if (opacity < 0.004) return null;

  return (
    <figure
      aria-hidden="true"
      data-mobile-artisan-reveal=""
      className="pointer-events-none fixed inset-x-0 top-0 z-[15] mx-auto w-[min(72vw,320px)]"
      style={{ transform: `translate3d(0, ${topFraction * viewportHeight}px, 0)`, opacity }}
    >
      <svg
        viewBox="0 0 310 194"
        role="presentation"
        focusable="false"
        className="block w-full overflow-visible"
        style={{ height: `${Math.min(198, viewportHeight * 0.217)}px` }}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <clipPath id={roundedId}><rect width="310" height="194" rx="17" /></clipPath>
          <clipPath id={revealId}>
            <path d={`M 0 0 H ${edgeX - 58} Q ${edgeX + 54} 60 ${edgeX - 10} 136 Q ${edgeX - 28} 164 ${edgeX + 28} 194 H 0 Z`} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${roundedId})`}>
          <g clipPath={`url(#${revealId})`}>
            {/* Only the middle panel of the generated triptych is shown. */}
            <image
              href={`${import.meta.env.BASE_URL}assets/preparo-modelagem.webp`}
              x="-310"
              y="-295"
              width="930"
              height="620"
            />
            <rect x="12" y="150" width="143" height="32" rx="16" fill="#792222" opacity={labelOpacity} />
            <text x="23" y="171" fill="#F5EBDD" fontSize="14" fontWeight="600" opacity={labelOpacity}>
              Modelado à mão
            </text>
          </g>
        </g>
      </svg>
    </figure>
  );
}
