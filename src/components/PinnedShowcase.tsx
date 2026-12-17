import { useEffect, useState } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { Grain, Frost, BreadNote } from './Sketches';
import { ARTISANAL_STEPS } from '../data/mineirissimoData';
import { KeyedShowcaseCanvas } from './KeyedShowcaseCanvas';

interface PinnedShowcaseProps {
  W: number;
  H: number;
  activeStage: number;
  seqProgress: number;
  paoOpacity: number;
  isCompact: boolean;
  artisanalStepIndex: number;
  onSelectArtisanalStep: (idx: number) => void;
}

const PROGRESS_RING_R = 192;
const PROGRESS_RING_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RING_R;

export function PinnedShowcase({
  W,
  H,
  activeStage,
  seqProgress,
  paoOpacity,
  isCompact,
  artisanalStepIndex,
  onSelectArtisanalStep,
}: PinnedShowcaseProps) {
  const [preview, setPreview] = useState(0);
  const [tap, setTap] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!tap) return;
    if (reduced) {
      setPreview(1);
      const timer = window.setTimeout(() => setPreview(0), 1800);
      return () => window.clearTimeout(timer);
    }
    const animation = animate(0, [0, 1, 1, 0], {
      duration: 2.6, times: [0, 0.36, 0.62, 1], ease: 'easeInOut',
      onUpdate: setPreview,
    });
    return () => animation.stop();
  }, [tap, reduced]);

  if (paoOpacity <= 0.01) {
    return null;
  }

  const baseBoxPx = isCompact
    ? Math.min(W * 0.38, H * 0.17, 150) * (1 + 0.32 * Math.max(0, 1 - seqProgress))
    : Math.min(W * 0.36, 500);

  // Part 1 stays anchored strictly in its zone and NEVER drops down into Part 2
  const leftPercent = isCompact ? 50 : 39;
  const topPercent = isCompact ? 19 : 47;

  // Subtle GPU-only motion strictly inside Part 1 driven by scroll state (seqProgress 0..3)
  const scrollSwayX = isCompact ? Math.sin(seqProgress * Math.PI * 1.35) * 5 : 0;
  const scrollLiftY = -Math.abs(Math.sin(seqProgress * Math.PI * 1.6)) * 4;
  const scrollPulse = 1 + Math.sin(seqProgress * Math.PI * 2.1) * 0.042;
  const scrollTilt = Math.sin(seqProgress * Math.PI * 1.15) * 4.5;

  // No celular o pão encolhe enquanto a Seção 3 sobe, para não cobrir os cards
  const compactShrink = isCompact
    ? 1 - 0.45 * Math.max(0, Math.min(1, (seqProgress - 1.2) / 1.8))
    : 1;

  const posX = (leftPercent / 100) * W + scrollSwayX;
  const posY = (topPercent / 100) * H + scrollLiftY;
  const shadowY = isCompact
    ? (30 / 100) * H
    : ((topPercent + 22) / 100) * H;

  const normProgress = Math.max(0, Math.min(1, seqProgress / 3));
  const arcOffset = PROGRESS_RING_CIRCUMFERENCE * (1 - normProgress);

  return (
    <>
      {/* Layer 1: Soft Elliptical Floor Shadow (z-18, above fixed Part 2 z-10, below normal content z-30) */}
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[18] pointer-events-none floor-shadow will-change-transform"
        style={{
          width: isCompact ? 'min(44vw, 175px)' : 'min(28vw, 390px)',
          height: isCompact ? '20px' : '48px',
          transform: `translate3d(${posX}px, ${shadowY}px, 0) translate(-50%, -50%) scale(${scrollPulse})`,
          opacity: paoOpacity,
        }}
      />

      {/* Layer 2: Fixed Part 1 Pão de Queijo Showcase (z-20, fades out gradually as Section 4 arrives at z-30) */}
      <div
        className="fixed left-0 top-0 z-20 pointer-events-none flex flex-col items-center will-change-transform"
        style={{
          transform: `translate3d(${posX}px, ${posY - (1 - paoOpacity) * 56}px, 0) translate(-50%, -50%)`,
          opacity: paoOpacity,
        }}
      >
        {/* Horizontal Pill + Clickable Step Tabs above subject on Desktop Stage 2 */}
        {activeStage === 2 && !isCompact && paoOpacity > 0.6 && (
          <div
            role="tablist"
            aria-label="Etapas do preparo artesanal"
            className="pointer-events-auto mb-1 flex items-center justify-between gap-3 px-4 py-2 rounded-full bg-[#EFE2CF]/95 backdrop-blur-sm border border-[#2A0F0D]/15 text-[#2A0F0D] shadow-sm m3-surface-transition"
          >
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase whitespace-nowrap">
              Clica no passo:
            </span>
            <div className="flex items-center gap-1.5">
              {ARTISANAL_STEPS.map((step, idx) => {
                const isSelected = idx === artisanalStepIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Etapa ${step.index}: ${step.label}`}
                    onClick={() => onSelectArtisanalStep(idx)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer whitespace-nowrap m3-surface-transition active:scale-95 ${
                      isSelected
                        ? 'brand-brush brand-compact bg-[#8C292B] text-[#F8EDE3] animate-m3-pill-pop'
                        : 'bg-[#2A0F0D]/8 text-[#2A0F0D]/80 hover:bg-[#2A0F0D]/15'
                    }`}
                  >
                    {step.index}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeStage <= 3 && (
          <div className="bread-facts" data-preview-motion={import.meta.env.DEV || undefined} style={{
            width: isCompact ? Math.min(W * 0.96, baseBoxPx + 200) : baseBoxPx + Math.min(100, W * 0.055),
          }}>
            <span><Grain />Sem glúten</span>
            <span><Frost />Congelado</span>
          </div>
        )}

        {activeStage === 1 && <BreadNote compact={isCompact} />}
        {activeStage === 1 && <svg aria-hidden="true" viewBox="0 0 44 40" className="absolute top-[9%] right-[8%] w-[15%] text-[#b34223]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M5 19L8 6M15 24Q22 14 31 10M22 33L39 29"/></svg>}
        {/* Single Centered Pão de Queijo Canvas + Scroll-Reactive Orbital Ring */}
        <div
          className="relative flex items-center justify-center will-change-transform"
          style={{
            width: `${baseBoxPx}px`,
            height: `${baseBoxPx}px`,
            transform: `scale(${scrollPulse * compactShrink}) rotate(${scrollTilt}deg)`,
          }}
        >
          {/* Subtle Material 3 idle float wrapper */}
          <div className="relative w-full h-full flex items-center justify-center animate-m3-float">
            {/* Scroll-reactive orbital dashed ring + scroll progress arc */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <g style={{ transformOrigin: '200px 200px', transform: `rotate(${seqProgress * 95}deg)` }}>
                <circle
                  cx="200"
                  cy="200"
                  r="192"
                  fill="none"
                  stroke="#8C292B"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                  strokeDasharray="8 10"
                />
              </g>
              <circle
                cx="200"
                cy="200"
                r="176"
                fill="none"
                stroke="#2A0F0D"
                strokeOpacity="0.1"
                strokeWidth="0.75"
              />
              <g style={{ transformOrigin: '200px 200px', transform: 'rotate(-90deg)' }}>
                <circle
                  cx="200"
                  cy="200"
                  r={PROGRESS_RING_R}
                  fill="none"
                  stroke="#8C292B"
                  strokeOpacity="0.52"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray={PROGRESS_RING_CIRCUMFERENCE}
                  strokeDashoffset={arcOffset}
                />
              </g>
            </svg>

            {/* Continuous WebGL2 Keyed Sequence */}
            <KeyedShowcaseCanvas
              progress={seqProgress + (3 - seqProgress) * preview}
              darkFactor={0}
              className="w-full h-full block"
            />
          </div>
            {paoOpacity > 0.6 && (
              <button
                type="button"
                aria-label="Espiar o queijo derretendo"
                className="absolute inset-[8%] rounded-full pointer-events-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#832727]"
                onClick={() => setTap(n => n + 1)}
              />
            )}
        </div>
      </div>
    </>
  );
}
