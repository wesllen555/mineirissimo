import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check, Snowflake, CookingPot, Milk, WheatOff,
  Flame,
  Instagram,
  MessageCircle,
  Navigation,
  Wind,
} from 'lucide-react';
import {
  ARTISANAL_STEPS,

  IMAGES,
  MENU_PRODUCTS,
  ProductItem,
  STORE_INFO,
} from '../../data/mineirissimoData';
import {
  M3_EASE_ACCEL,
  M3_EASE_DECEL,
} from '../../utils/m3Motion';
import { Catalog, CartBar } from '../Catalog';
import type { CartEntry } from '../CartDrawer';
import { MobileArtisanReveal } from '../MobileArtisanReveal';
import { ChatBubble } from '../StoryUiChrome';

interface StagePanelsProps {
  W: number;
  H: number;
  activeStage: 1 | 2 | 3 | 4 | 5 | 6;
  showcaseStage: 1 | 2 | 3;
  showcaseSpacerHeight: number;
  showcaseScrollY: number;
  reduceMotion: boolean;
  isCompact: boolean;
  cartItems: CartEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onOpenCart: () => void;
  artisanalStepIndex: number;
  onSelectArtisanalStep: (idx: number) => void;
  onAddToCart: (item: ProductItem) => void;
  onNextSection: () => void;
  onNavigateStage: (stage: 1 | 2 | 3 | 4 | 5 | 6, subAnchor?: string) => void;
  sec4Ref: React.RefObject<HTMLElement | null>;
  sec5Ref: React.RefObject<HTMLElement | null>;
  sec6Ref: React.RefObject<HTMLElement | null>;
}

export function StagePanels({
  W,
  H,
  activeStage,
  showcaseStage,
  showcaseSpacerHeight,
  showcaseScrollY,
  reduceMotion,
  isCompact,
  cartItems,
  onUpdateQty,
  onOpenCart,
  artisanalStepIndex,
  onSelectArtisanalStep,
  onAddToCart,
  onNextSection,
  onNavigateStage,
  sec4Ref,
  sec5Ref,
  sec6Ref,
}: StagePanelsProps) {
  const traditional = MENU_PRODUCTS[0];

  // Fixed Part 2 top boundary on mobile — strictly clear of the fixed Part 1 pão de queijo
  const paoCompactSize = Math.min(W * 0.38, H * 0.17, 150);
  const paoCompactBottom = H * 0.19 + paoCompactSize * 0.5;
  const compactContentTop = Math.max(Math.round(paoCompactBottom + 28), Math.round(H * 0.32));

  const currentArtisanal = ARTISANAL_STEPS[artisanalStepIndex];
  const showcaseVisible = showcaseScrollY < showcaseSpacerHeight;
  const brandScroll = showcaseScrollY / Math.max(1, H);
  const brushReveal = Math.min(1, Math.max(0, (brandScroll - 0.36) / 0.52));
  const brushOpacity =
    0.78 *
    Math.min(1, brushReveal * 4) *
    (1 - Math.min(1, Math.max(0, (brandScroll - 0.86) / 0.45)));
  const maskX = isCompact ? W * 0.50 : W * 0.39;
  const maskY = isCompact ? H * 0.19 : H * 0.47;
  const breadSize = isCompact ? paoCompactSize : Math.min(W * 0.36, 500);
  const compactShrink = isCompact
    ? 1 - 0.45 * Math.max(0, Math.min(1, ((showcaseScrollY / (H * 2.65)) * 3 - 1.2) / 1.8))
    : 1;
  const softEdge = breadSize * compactShrink;
  const avoidBread = reduceMotion
    ? undefined
    : `radial-gradient(ellipse ${softEdge * 0.63}px ${softEdge * 0.56}px at ${maskX}px ${maskY}px, transparent 40%, #000 100%)`;

  return (
    <>
      {/* ==================== LAYER 0: UNIFORM BASE BACKGROUND (#bgs) ==================== */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#F5EBDD]"
      />

      {/* Um único gesto da marca na passagem da abertura para o preparo. */}
      {!reduceMotion && brushOpacity > 0 && (
        <svg
          aria-hidden="true"
          focusable="false"
          data-brand-brush=""
          viewBox="0 0 570 300"
          className="pointer-events-none fixed z-[4] h-auto -translate-x-1/2 -translate-y-1/2"
          style={{
            left: isCompact ? '50vw' : '39vw',
            top: isCompact ? '19vh' : '47vh',
            width: isCompact ? 'min(105vw, 410px)' : 'min(61vw, 850px)',
            clipPath: `inset(0 ${(1 - brushReveal) * 100}% 0 0)`,
            opacity: brushOpacity,
          }}
        >
          <defs>
            <linearGradient id="mine-brand-brush-color" x1="0%" y1="75%" x2="100%" y2="8%">
              <stop offset="0%" stopColor="#792222" />
              <stop offset="46%" stopColor="#A52F25" />
              <stop offset="82%" stopColor="#E15F0A" />
              <stop offset="100%" stopColor="#E9AF38" />
            </linearGradient>
          </defs>
          <path
            fill="url(#mine-brand-brush-color)"
            d="M 16,265 C 79,200 163,157 252,132 C 334,109 439,59 554,23 C 566,19 568,25 551,34 C 466,69 423,112 358,144 C 267,188 175,187 100,227 C 64,246 36,262 16,265 Z"
          />
        </svg>
      )}

      {/* Mobile-only study: the brush reveals a single preparation image beneath the bread. */}
      {!reduceMotion && W < 640 && (
        <MobileArtisanReveal progress={brandScroll} viewportHeight={H} />
      )}

      {/* ==================== LAYER 1: FIXED SHOWCASE PART 2 (STAGES 1–3 ONLY, z-10 BELOW PÃO z-20) ==================== */}
      {showcaseVisible && (
        <div
          className="fixed inset-0 z-10 pointer-events-none overflow-hidden"
          style={{
            maskImage: avoidBread,
          }}
        >
            {/* -------- PANEL 1: HERO -------- */}
            <section
                key="stage-1"
                inert={showcaseStage !== 1}
                style={{ transform: `translate3d(0, ${-showcaseScrollY}px, 0)` }}
                id="t1"
                aria-label="Início — Mineiríssimo Recife"
                className="absolute inset-0 text-[#2A0F0D]"
              >
                {isCompact ? (
                  <div
                    className="absolute inset-x-5 flex flex-col justify-evenly pointer-events-auto"
                    style={{
                      top: `${compactContentTop}px`,
                      bottom: '68px',
                    }}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: [0, 1], y: [12, 0] }}
                      transition={{ duration: 0.34, ease: M3_EASE_DECEL }}
                      className="space-y-2.5"
                    >
                      <p className="font-editorial italic text-[11px] tracking-[0.14em] uppercase text-[#8C292B]">
                        Aflitos · Recife · Desde 2010
                      </p>
                      <h1 className="font-prata text-[clamp(28px,9vw,42px)] leading-[1.03] tracking-[-0.008em] uppercase text-[#2A0F0D]">
                        Pão de queijo<br />artesanal
                      </h1>
                      <div className="flex gap-2 items-center text-sm font-semibold text-[#792222]">
                        <WheatOff size={17} aria-hidden /> Sem glúten
                        <span aria-hidden>·</span><Snowflake size={17} aria-hidden /> Congelado
                      </div>
                      <div className="mt-[clamp(12px,3vh,28px)] flex items-center justify-between border-y border-[#792222]/25 py-3">
                        <div>
                          <h2 className="font-semibold text-base">{traditional.shortName}</h2>
                          <p className="text-xs">{traditional.unitInfo}</p>
                        </div>
                        <strong className="font-editorial text-2xl text-[#792222]">{traditional.priceLabel}</strong>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: [0, 1], y: [14, 0] }}
                      transition={{ duration: 0.36, delay: 0.06, ease: M3_EASE_DECEL }}
                      className="space-y-2 pt-3"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigateStage(4)}
                        className="w-full min-h-[46px] px-6 rounded-full border-[1.5px] border-[#792222] bg-[#792222] text-[#F5EBDD] text-xs font-semibold tracking-[0.12em] uppercase shadow-md hover:bg-[#5E1218] hover:border-[#5E1218] active:scale-[0.98] m3-surface-transition cursor-pointer"
                      >
                        Ver sabores e preços →
                      </button>
                      <button
                        type="button"
                        onClick={onNextSection}
                        className="w-full min-h-[42px] px-5 rounded-full border border-[#2A0F0D]/30 bg-[#2A0F0D]/[0.05] text-[11px] font-semibold tracking-[0.1em] uppercase text-[#2A0F0D] active:scale-[0.98] m3-surface-transition cursor-pointer"
                      >
                        Como é feito ↓
                      </button>

                    </motion.div>
                  </div>
                ) : (
                  <>
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: [0, 1], y: [14, 0] }}
                      transition={{ duration: 0.36, ease: M3_EASE_DECEL }}
                      className="absolute left-[60vw] right-[68px] pointer-events-auto"
                      style={{ top: 'calc(74*var(--u) + 7vh)' }}
                    >
                      <p className="font-editorial italic text-sm tracking-[0.16em] uppercase text-[#8C292B] mb-2">
                        MINEIRÍSSIMO · RECIFE · DESDE 2010
                      </p>
                      <h1 className="font-prata text-[calc(54*var(--u))] leading-[1.06] tracking-[-0.008em] uppercase text-[#2A0F0D]">
                        Pão de queijo<br />artesanal
                      </h1>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: [0, 1], y: [14, 0] }}
                      transition={{ duration: 0.36, delay: 0.06, ease: M3_EASE_DECEL }}
                      className="absolute left-[calc(43*var(--u))] pointer-events-auto"
                      style={{ bottom: 'calc(64*var(--u))' }}
                    >
                      <p className="text-[calc(16.5*var(--u))] leading-[1.58] max-w-[min(23vw,350px)] text-[#2A0F0D]/90">
                        Sem glúten · Congelado<br />Tradicional · {traditional.unitInfo}<br /><strong className="font-editorial text-3xl text-[#792222]">{traditional.priceLabel}</strong>
                      </p>

                      <div className="mt-[calc(22*var(--u))] flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onNavigateStage(4)}
                          className="h-[calc(50*var(--u))] px-[calc(34*var(--u))] rounded-full border-[1.5px] border-[#792222] bg-[#792222] text-[calc(14*var(--u))] font-semibold tracking-[0.15em] uppercase text-[#F5EBDD] hover:bg-[#5E1218] hover:text-[#F5EBDD] m3-surface-transition cursor-pointer whitespace-nowrap"
                        >
                          Ver sabores e preços
                        </button>
                      </div>


                    </motion.div>
                  </>
                )}
              </section>

            {/* -------- PANEL 2: O ARTESANAL -------- */}
            <section
                key="stage-2"
                inert={showcaseStage !== 2}
                style={{ transform: `translate3d(0, ${H - showcaseScrollY}px, 0)` }}
                id="t2"
                aria-label="O Artesanal"
                className="absolute inset-0 text-[#2A0F0D]"
              >
                <div
                  data-v-scroll={isCompact ? 'true' : undefined}
                  className="absolute inset-x-5 lg:inset-x-auto lg:left-[60vw] lg:right-[68px] overflow-y-auto lg:overflow-visible no-scrollbar flex flex-col justify-between pointer-events-auto"
                  style={{
                    top: isCompact ? `${compactContentTop}px` : 'calc(74*var(--u) + 6vh)',
                    bottom: isCompact ? '68px' : 'auto',
                  }}
                >
                  <div>
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: [0, 1], y: [12, 0] }}
                      transition={{ duration: 0.34, ease: M3_EASE_DECEL }}
                    >
                      <p className="font-editorial italic text-[11px] sm:text-sm tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#8C292B] mb-1">
                        Na cozinha dos Aflitos
                      </p>
                      <h2 className="font-prata text-[clamp(24px,7vw,42px)] lg:text-[calc(50*var(--u))] leading-[1.04] tracking-[-0.008em] uppercase text-[#2A0F0D]">
                        Como é feito
                      </h2>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: [0, 1], y: [14, 0] }}
                      transition={{ duration: 0.36, delay: 0.06, ease: M3_EASE_DECEL }}
                      className="mt-2 lg:mt-5 pt-2 lg:pt-3 border-t border-[#2A0F0D]/15 max-w-md space-y-2"
                    >
                      <div className="lg:hidden space-y-1.5">

                        <div className="grid grid-cols-2 gap-1.5">
                          {ARTISANAL_STEPS.map((st, idx) => {
                            const isActive = idx === artisanalStepIndex;
                            const Icon = [CookingPot, Milk, Snowflake, Flame][idx];
                            return (
                              <button
                                key={st.id}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => onSelectArtisanalStep(idx)}
                                className={`min-h-11 px-2.5 py-1.5 rounded-xl border text-left text-[13px] font-semibold flex items-center justify-between gap-1 cursor-pointer active:scale-[0.98] m3-surface-transition ${
                                  isActive
                                    ? 'bg-[#8C292B] text-[#F8EDE3] border-[#8C292B] shadow-sm animate-m3-pill-pop'
                                    : 'bg-[#EFE2CF]/70 text-[#2A0F0D] border-[#2A0F0D]/20'
                                }`}
                              >
                                <Icon size={17} aria-hidden />
                                <span className="flex-1">{st.label}</span>
                                {isActive && <Check size={14} aria-hidden />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentArtisanal.id}
                          initial={{ opacity: 0, y: 10, scale: 0.985 }}
                          animate={{ opacity: [0, 1], y: [10, -1, 0], scale: [0.985, 1.003, 1] }}
                          exit={{
                            opacity: 0,
                            y: -6,
                            transition: { duration: 0.14, ease: M3_EASE_ACCEL },
                          }}
                          transition={{ duration: 0.28, ease: M3_EASE_DECEL }}
                          className="space-y-1"
                        >
                          <p className="font-editorial text-[14.5px] sm:text-base lg:text-lg font-semibold text-[#2A0F0D] leading-snug">
                            {currentArtisanal.title}
                          </p>
                          <p className="text-xs sm:text-sm leading-snug lg:leading-relaxed text-[#2A0F0D]/80">
                            {currentArtisanal.description}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>
                  </div>

                  {isCompact && (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: [0, 1], y: [14, 0] }}
                      transition={{ duration: 0.36, delay: 0.1, ease: M3_EASE_DECEL }}
                      className="pt-2 shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigateStage(4)}
                        className="w-full min-h-[46px] px-5 rounded-full border-[1.5px] border-[#8C292B] bg-[#8C292B] text-xs font-semibold tracking-[0.12em] uppercase text-[#F8EDE3] hover:bg-[#7A2224] active:scale-[0.98] m3-surface-transition cursor-pointer"
                      >
                        Ver o cardápio →
                      </button>
                    </motion.div>
                  )}
                </div>

                {/* Desktop Bottom-left Copy */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: [0, 1], y: [14, 0] }}
                  transition={{ duration: 0.36, delay: 0.08, ease: M3_EASE_DECEL }}
                  className="hidden lg:block absolute left-[calc(43*var(--u))] pointer-events-auto"
                  style={{ bottom: 'calc(64*var(--u))' }}
                >

                  <button
                    type="button"
                    onClick={() => onNavigateStage(4)}
                    className="mt-[calc(18*var(--u))] h-[calc(48*var(--u))] px-[calc(32*var(--u))] rounded-full border-[1.5px] border-[#2A0F0D] text-[calc(13.5*var(--u))] font-semibold tracking-[0.15em] uppercase text-[#2A0F0D] hover:bg-[#2A0F0D] hover:text-[#F5EBDD] m3-surface-transition cursor-pointer whitespace-nowrap"
                  >
                    Ver o cardápio →
                  </button>
                </motion.div>
              </section>

            {/* -------- PANEL 3: TRÊS PILARES (gently glides UP under the pão as you scroll past section 3) -------- */}
            <section
                key="stage-3"
                inert={showcaseStage !== 3}
                style={{ transform: `translate3d(0, ${2 * H - showcaseScrollY}px, 0)` }}
                id="t3"
                aria-label="Como assar"
                className="absolute inset-0 text-[#2A0F0D] will-change-transform"
              >
                <div
                  data-v-scroll={isCompact ? 'true' : undefined}
                  className="absolute inset-x-5 lg:inset-x-auto lg:left-[60vw] lg:right-[68px] overflow-y-auto lg:overflow-visible no-scrollbar flex flex-col justify-between"
                  style={{
                    top: isCompact ? `${compactContentTop}px` : 'calc(74*var(--u) + 5vh)',
                    bottom: isCompact ? '68px' : 'auto',
                    pointerEvents: showcaseStage === 3 ? 'auto' : 'none',
                  }}
                >
                  <div>
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: [0, 1], y: [12, 0] }}
                      transition={{ duration: 0.34, ease: M3_EASE_DECEL }}
                    >
                      <p className="font-editorial italic text-xs sm:text-sm lg:text-base text-[#8C292B] mb-1">
                        Tradicional · 12 unidades
                      </p>
                      <h2 className="font-prata text-[clamp(24px,6.8vw,40px)] lg:text-[calc(48*var(--u))] leading-[1.04] tracking-[-0.008em] uppercase text-[#2A0F0D]">
                        Como assar
                      </h2>
                    </motion.div>

                    <div className="mt-4 max-w-md">
                      <PrepNumbers compact />
                      <p className="mt-3 flex items-center gap-2 text-sm font-semibold">
                        <Snowflake size={18} aria-hidden /> Asse sem descongelar
                      </p>
                    </div>
                  </div>

                  {isCompact && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: [0, 1], y: [12, 0] }}
                      transition={{ duration: 0.34, delay: 0.14, ease: M3_EASE_DECEL }}
                      className="pt-2.5 shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigateStage(4)}
                        className="w-full min-h-[46px] px-5 rounded-full bg-[#8C292B] text-[#F8EDE3] text-xs font-semibold tracking-[0.12em] uppercase shadow-md hover:bg-[#7A2224] active:scale-[0.98] m3-surface-transition cursor-pointer"
                      >
                        Ver sabores e preços →
                      </button>
                    </motion.div>
                  )}
                </div>

                {/* Desktop Bottom-left Copy + Filled Red CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: [0, 1], y: [14, 0] }}
                  transition={{ duration: 0.34, delay: 0.08, ease: M3_EASE_DECEL }}
                  className="hidden lg:block absolute left-[calc(43*var(--u))]"
                  style={{
                    bottom: 'calc(64*var(--u))',
                    pointerEvents: showcaseStage === 3 ? 'auto' : 'none',
                  }}
                >

                  <button
                    type="button"
                    onClick={() => onNavigateStage(4)}
                    className="mt-[calc(22*var(--u))] h-[calc(52*var(--u))] px-[calc(36*var(--u))] rounded-full bg-[#8C292B] text-[#F8EDE3] text-[calc(14*var(--u))] font-semibold tracking-[0.15em] uppercase hover:bg-[#7A2224] m3-surface-transition cursor-pointer whitespace-nowrap"
                  >
                    Ver sabores e preços
                  </button>
                </motion.div>
              </section>
        </div>
      )}

      {/* ==================== SHOWCASE SCROLL SPACER ==================== */}
      <div
        id="showcase-spacer"
        aria-hidden="true"
        style={{ width: '100%', height: `${showcaseSpacerHeight}px` }}
      />

      {/* ==================== NORMAL FLOW FROM SECTION 4 ONWARD (z-30 OVER PÃO z-20) ==================== */}
      <main className="relative z-30 bg-[#F5EBDD] text-[#2A0F0D] border-t border-[#2A0F0D]/10 shadow-[0_-18px_40px_rgba(42,15,13,0.05)] pb-24">
        {/* -------- SECTION 4: SABORES -------- */}
        <section
          id="sec-sabores"
          tabIndex={-1}
          ref={sec4Ref}
          aria-label="Cardápio"
          className="scroll-mt-0 pt-3 pb-24 sm:pt-6 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-3 sm:space-y-5"
        >
          <Catalog items={cartItems} onAdd={onAddToCart} onUpdate={onUpdateQty} />
        </section>

        {/* -------- SECTION 5: NOSSA HISTÓRIA -------- */}
        <section
          id="sec-historia"
          ref={sec5Ref}
          aria-label="Nossa história"
          className="scroll-mt-24 py-16 sm:py-24 border-t border-[#2A0F0D]/12 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8 sm:space-y-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
              <p className="font-editorial italic text-xs sm:text-sm tracking-[0.14em] uppercase text-[#8C292B]">
                Nossa história
              </p>
              <h2 className="font-prata text-[clamp(26px,7vw,44px)] sm:text-5xl uppercase leading-[1.05] text-[#2A0F0D]">
                Desde 2010<br />nos Aflitos
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#2A0F0D]/85">
                Receitas de Minas e Goiás, feitas à mão no Recife.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateStage(6)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-full bg-[#8C292B] text-[#F8EDE3] text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#7A2224] active:scale-[0.98] cursor-pointer whitespace-nowrap m3-surface-transition"
                >
                  Endereço e horários ↓
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <img
                src={IMAGES.historia}
                alt="Mineiríssimo Recife"
                loading="lazy"
                className="w-full aspect-[4/3] rounded-[2rem] object-cover organic-shadow"
              />
            </div>
          </div>
        </section>

        {/* -------- SECTION 6: VEM CONHECER + EM CASA + RODAPÉ -------- */}
        <section
          id="sec-compartilhar"
          ref={sec6Ref}
          aria-label="Vem conhecer, Na Sua Casa e Contato"
          className="scroll-mt-24 border-t border-[#2A0F0D]/12"
        >
          <div className="py-16 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
            {/* Vem conhecer a Mineiríssimo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, ease: M3_EASE_DECEL }}
                className="lg:col-span-6 space-y-3.5 sm:space-y-4"
              >
                <p className="font-editorial italic text-xs sm:text-sm tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#8C292B]">
                  Retirada na loja
                </p>
                <h2 className="font-prata text-[clamp(26px,7vw,44px)] sm:text-5xl uppercase leading-[1.05] text-[#2A0F0D] break-words">
                  Aflitos, Recife
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#2A0F0D]/85">
                  {STORE_INFO.address}
                </p>
                <dl className="divide-y divide-[#792222]/20 text-sm">
                  {STORE_INFO.hours.map(({days,time}) => (
                    <div key={days} className="flex justify-between py-2">
                      <dt>{days}</dt><dd className="font-semibold tabular-nums">{time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-sm">Entrega e taxa sob consulta no WhatsApp.</p>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <a
                    href={STORE_INFO.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2A0F0D] text-[#F5EBDD] hover:bg-[#8C292B] active:scale-[0.98] text-xs sm:text-sm font-semibold tracking-wider uppercase cursor-pointer whitespace-nowrap m3-surface-transition"
                  >
                    <Navigation className="w-4 h-4" /> Traçar rota
                  </a>
                  <a
                    href={STORE_INFO.whatsappMessageHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#8C292B] text-[#F8EDE3] hover:bg-[#7A2224] active:scale-[0.98] text-xs sm:text-sm font-semibold tracking-wider uppercase cursor-pointer whitespace-nowrap m3-surface-transition"
                  >
                    <MessageCircle size={17} /> Pedir no WhatsApp
                  </a>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.42, delay: 0.06, ease: M3_EASE_DECEL }}
                className="lg:col-span-6 space-y-3.5 sm:space-y-4"
              >
                <img src={`${import.meta.env.BASE_URL}assets/mineirissimo-fachada.jpg`}
                  alt="Entrada da loja nos Aflitos" loading="lazy"
                  className="w-full aspect-[16/10] rounded-2xl object-cover" />
                <a
                  href={STORE_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 p-4 rounded-2xl border border-[#2A0F0D]/12 bg-[#EFE2CF]/50 hover:bg-[#EFE2CF] transition-colors group"
                >
                  <Instagram className="w-4 h-4 text-[#8C292B] shrink-0 mt-1" />
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-[#2A0F0D]/60">
                      Instagram
                    </span>
                    <span className="block text-sm text-[#2A0F0D] underline underline-offset-4 group-hover:text-[#8C292B] transition-colors">
                      {STORE_INFO.instagramHandle} →
                    </span>
                  </span>
                </a>
              </motion.div>
            </div>

            {/* Interactive Guide: Na Sua Casa */}
            <motion.div
              id="em-casa"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: M3_EASE_DECEL }}
              className="scroll-mt-24 pt-10 sm:pt-12 border-t border-[#2A0F0D]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
                <p className="font-editorial italic text-base sm:text-lg text-[#8C292B]">
                  Tradicional · Sem descongelar
                </p>
                <h3 className="font-prata text-2xl sm:text-4xl uppercase text-[#2A0F0D] leading-[1.06]">
                  Como assar
                </h3>

                <img
                  src={IMAGES.preparo}
                  alt="Pães de queijo assando na Air Fryer em casa"
                  loading="lazy"
                  className="mt-2 w-full aspect-[16/10] rounded-2xl object-cover organic-shadow"
                />


              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 rounded-[1.5rem] sm:rounded-[2rem] border border-[#2A0F0D]/12 bg-[#EFE2CF]/70 text-[#2A0F0D] overflow-hidden">
                <PrepNumbers />
              </div>
            </motion.div>

        </div>

          {/* Rodapé — Mantendo o mesmo fundo padrão #F5EBDD */}
          <motion.footer
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: M3_EASE_DECEL }}
            className="bg-[#F5EBDD] border-t border-[#2A0F0D]/15 text-[#2A0F0D] py-12 sm:py-14"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <strong className="font-prata text-xl">{STORE_INFO.brand}</strong>
                <button className="min-h-11 underline cursor-pointer" onClick={() => onNavigateStage(4)}>Ver cardápio ↑</button>
                <a href={STORE_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center min-h-11"><MessageCircle size={18}/> WhatsApp</a>
              </div>
              <div className="pt-6 border-t border-[#2A0F0D]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#2A0F0D]/60">
                <p>© {new Date().getFullYear()} Mineiríssimo Recife. Todos os direitos reservados.</p>

              </div>
            </div>
          </motion.footer>
        </section>
      </main>

      {/* ==================== FIXED FOOTER: ONLY THE CURRENT BUTTON (DÚVIDA? ZAP) ==================== */}
      {activeStage === 4 && cartItems.length > 0 && <CartBar items={cartItems} onOpen={onOpenCart} />}
      {activeStage !== 4 && activeStage <= 5 && (
        <div className="fixed bottom-4 right-4 lg:right-[calc(34*var(--u))] lg:bottom-[calc(24*var(--u))] z-40 pointer-events-none">
          <ChatBubble variant="dark-dots" />
        </div>
      )}
    </>
  );
}
function PrepNumbers({ compact = false }: { compact?: boolean }) {
  const [oven, setOven] = useState(false);
  const steps = oven
    ? ['Preaqueça por 10 min.', 'Use uma forma sem untar.', 'Asse até dourar.']
    : ['Use os pães congelados.', 'Deixe dois dedos entre eles.', 'Asse até dourar.'];
  return (
    <div>
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Escolha o aparelho">
        {[false, true].map(isOven => (
          <button key={String(isOven)} type="button" aria-pressed={oven === isOven}
            onClick={() => setOven(isOven)}
            className="min-h-11 rounded-full border border-[#792222]/30 flex gap-2 items-center justify-center font-semibold text-sm cursor-pointer aria-pressed:bg-[#792222] aria-pressed:text-[#F5EBDD]">
            {isOven ? <Flame size={17}/> : <Wind size={17}/>}
            {isOven ? 'Forno' : 'Air fryer'}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <motion.dl key={String(oven)} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}}
          className="grid grid-cols-2 divide-x divide-[#792222]/25 py-5 text-center border-b border-[#792222]/20">
          <div><dt className="text-xs">Temperatura</dt>
            <dd className="font-editorial text-[clamp(28px,7vw,42px)] text-[#792222]">{oven ? 200 : 180}°C</dd></div>
          <div><dt className="text-xs">Tempo</dt>
            <dd className="font-editorial text-[clamp(28px,7vw,42px)] text-[#792222]">{oven ? '25–30' : '12–15'}<small className="text-base"> min</small></dd></div>
        </motion.dl>
      </div>
      {!compact && <ol className="mt-4 space-y-3">
        {steps.map((step, index) => <li key={step} className="flex gap-3 items-center text-sm">
          <span className="font-editorial text-xl text-[#792222]">0{index + 1}</span>{step}
        </li>)}
      </ol>}
    </div>
  );
}
