import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Clock,
  Flame,
  Instagram,
  MapPin,
  MessageCircle,
  Plus,
  Star,
  Wind,
} from 'lucide-react';
import {
  ARTISANAL_STEPS,
  DERIVADOS,
  IMAGES,
  HERO_STEPS,
  HISTORICAL_METRICS,
  LOCAL_REPUTATION,
  ProductItem,
  QUERIDINHOS,
  STORE_INFO,
} from '../../data/mineirissimoData';
import {
  M3_EASE_ACCEL,
  M3_EASE_DECEL,
} from '../../utils/m3Motion';
import { KeyedProductImage } from '../KeyedProductImage';
import { ChatBubble } from '../StoryUiChrome';

interface StagePanelsProps {
  W: number;
  H: number;
  activeStage: 1 | 2 | 3 | 4 | 5 | 6;
  showcaseStage: 1 | 2 | 3;
  showcaseSpacerHeight: number;
  s3RiseY: number;
  s3RiseOpacity: number;
  isCompact: boolean;
  cartCount: number;
  onOpenCart: () => void;
  artisanalStepIndex: number;
  onSelectArtisanalStep: (idx: number) => void;
  selectedFlavor: ProductItem;
  onSelectFlavor: (item: ProductItem) => void;
  selectedDerivative: ProductItem;
  onSelectDerivative: (item: ProductItem) => void;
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
  s3RiseY,
  s3RiseOpacity,
  isCompact,
  cartCount,
  onOpenCart,
  artisanalStepIndex,
  onSelectArtisanalStep,
  selectedFlavor,
  onSelectFlavor,
  selectedDerivative,
  onSelectDerivative,
  onAddToCart,
  onNextSection,
  onNavigateStage,
  sec4Ref,
  sec5Ref,
  sec6Ref,
}: StagePanelsProps) {
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [prepMode, setPrepMode] = useState<'airfryer' | 'forno'>('airfryer');

  const handleAdd = (product: ProductItem) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1300);
  };

  // Fixed Part 2 top boundary on mobile — strictly clear of the fixed Part 1 pão de queijo
  const paoCompactSize = Math.min(W * 0.38, H * 0.17, 150);
  const paoCompactBottom = H * 0.19 + paoCompactSize * 0.5;
  const compactContentTop = Math.max(Math.round(paoCompactBottom + 28), Math.round(H * 0.32));

  const currentArtisanal = ARTISANAL_STEPS[artisanalStepIndex];
  const showcaseVisible = s3RiseOpacity > 0.015;

  return (
    <>
      {/* ==================== LAYER 0: UNIFORM BASE BACKGROUND (#bgs) ==================== */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#F5EBDD]"
      />

      {/* ==================== LAYER 1: FIXED SHOWCASE PART 2 (STAGES 1–3 ONLY, z-10 BELOW PÃO z-20) ==================== */}
      {showcaseVisible && (
        <div
          className="fixed inset-0 z-10 pointer-events-none overflow-hidden"
          style={{
            opacity: s3RiseOpacity,
          }}
        >
          <AnimatePresence mode="wait">
            {/* -------- PANEL 1: HERO -------- */}
            {showcaseStage === 1 && (
              <motion.section
                key="stage-1"
                id="t1"
                aria-label="Início — Mineiríssimo Recife"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.22, ease: M3_EASE_DECEL } }}
                exit={{ opacity: 0, transition: { duration: 0.16, ease: M3_EASE_ACCEL } }}
                className="absolute inset-0 text-[#2A0F0D]"
              >
                {isCompact ? (
                  <div
                    className="absolute inset-x-5 flex flex-col justify-between pointer-events-auto"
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
                        SIM, ISSO NA TELA É UM PÃO DE QUEIJO NO RECIFE
                      </p>
                      <h1 className="font-prata text-[clamp(28px,8.2vw,42px)] leading-[1.03] tracking-[-0.008em] uppercase text-[#2A0F0D]">
                        TÁ COM FOME?
                        <br />
                        É PÃO DE QUEIJO.
                      </h1>
                      <p className="text-[15px] sm:text-base leading-[1.6] text-[#2A0F0D]/85 max-w-md pt-0.5">
                        É comida artesanal feita em Minas no coração e em Recife na prática. Não vai
                        trigo, tem gosto de queijo de verdade e você assa quente em casa.
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: [0, 1], y: [14, 0] }}
                      transition={{ duration: 0.36, delay: 0.06, ease: M3_EASE_DECEL }}
                      className="space-y-2 pt-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigateStage(4)}
                        className="w-full min-h-[46px] px-6 rounded-full border-[1.5px] border-[#2A0F0D] bg-[#2A0F0D] text-[#F5EBDD] text-xs font-semibold tracking-[0.12em] uppercase shadow-md hover:bg-[#8C292B] hover:border-[#8C292B] active:scale-[0.98] m3-surface-transition cursor-pointer"
                      >
                        Ver sabores e preços →
                      </button>
                      <button
                        type="button"
                        onClick={onNextSection}
                        className="w-full min-h-[42px] px-5 rounded-full border border-[#2A0F0D]/30 bg-[#2A0F0D]/[0.05] text-[11px] font-semibold tracking-[0.1em] uppercase text-[#2A0F0D] active:scale-[0.98] m3-surface-transition cursor-pointer"
                      >
                        Clica pra ver como é feito ↓
                      </button>
                      <p className="text-center text-[11px] font-medium text-[#2A0F0D]/55">
                        Ou arrasta a tela pra cima com o dedo
                      </p>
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
                        SIM, ISSO NA TELA É UM PÃO DE QUEIJO NO RECIFE
                      </p>
                      <h1 className="font-prata text-[calc(54*var(--u))] leading-[1.06] tracking-[-0.008em] uppercase text-[#2A0F0D]">
                        TÁ COM FOME?
                        <br />
                        É PÃO DE
                        <br />
                        QUEIJO.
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
                        É comida artesanal feita em Minas no coração e em Recife na prática. Não vai
                        trigo, tem gosto de queijo de verdade e você assa quente em casa.
                      </p>

                      <div className="mt-[calc(22*var(--u))] flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onNavigateStage(4)}
                          className="h-[calc(50*var(--u))] px-[calc(34*var(--u))] rounded-full border-[1.5px] border-[#2A0F0D] text-[calc(14*var(--u))] font-semibold tracking-[0.15em] uppercase text-[#2A0F0D] hover:bg-[#2A0F0D] hover:text-[#F5EBDD] m3-surface-transition cursor-pointer whitespace-nowrap"
                        >
                          Ver sabores e preços
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-[calc(20*var(--u))] pt-3 border-t border-[#2A0F0D]/12 max-w-[calc(420*var(--u))]">
                        {HERO_STEPS.map((st) => (
                          <button
                            key={st.num}
                            type="button"
                            onClick={() =>
                              onNavigateStage(
                                st.targetId === 'artesanal'
                                  ? 2
                                  : st.targetId === 'pilares'
                                  ? 3
                                  : st.targetId === 'sabores'
                                  ? 4
                                  : 5,
                              )
                            }
                            className="text-left text-sm text-[#2A0F0D]/75 hover:text-[#8C292B] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span className="font-editorial italic font-semibold text-[#8C292B] mr-1 tabular-nums">
                              {st.num}
                            </span>
                            — {st.label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </motion.section>
            )}

            {/* -------- PANEL 2: O ARTESANAL -------- */}
            {showcaseStage === 2 && (
              <motion.section
                key="stage-2"
                id="t2"
                aria-label="O Artesanal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.22, ease: M3_EASE_DECEL } }}
                exit={{ opacity: 0, transition: { duration: 0.16, ease: M3_EASE_ACCEL } }}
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
                        NÃO VEIO DE SACA GENÉRICA DE FÁBRICA, NÃO
                      </p>
                      <h2 className="font-prata text-[clamp(24px,7vw,42px)] lg:text-[calc(50*var(--u))] leading-[1.04] tracking-[-0.008em] uppercase text-[#2A0F0D]">
                        ALGUÉM FEZ
                        <br />
                        COM A MÃO.
                      </h2>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: [0, 1], y: [14, 0] }}
                      transition={{ duration: 0.36, delay: 0.06, ease: M3_EASE_DECEL }}
                      className="mt-2 lg:mt-5 pt-2 lg:pt-3 border-t border-[#2A0F0D]/15 max-w-md space-y-2"
                    >
                      <div className="lg:hidden space-y-1.5">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#8C292B]">
                          Clica nas perguntas pra ver a resposta:
                        </p>
                        <div className="grid grid-cols-2 gap-1.5">
                          {ARTISANAL_STEPS.map((st, idx) => {
                            const isActive = idx === artisanalStepIndex;
                            return (
                              <button
                                key={st.id}
                                type="button"
                                onClick={() => onSelectArtisanalStep(idx)}
                                className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-left text-[11px] font-semibold flex items-center justify-between gap-1 cursor-pointer active:scale-[0.98] m3-surface-transition ${
                                  isActive
                                    ? 'bg-[#8C292B] text-[#F8EDE3] border-[#8C292B] shadow-sm animate-m3-pill-pop'
                                    : 'bg-[#EFE2CF]/70 text-[#2A0F0D] border-[#2A0F0D]/20'
                                }`}
                              >
                                <span className="truncate">
                                  {st.index}. {st.label}
                                </span>
                                {isActive && <Check className="w-3 h-3 shrink-0" />}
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
                        onClick={() => onNavigateStage(3)}
                        className="w-full min-h-[46px] px-5 rounded-full border-[1.5px] border-[#8C292B] bg-[#8C292B] text-xs font-semibold tracking-[0.12em] uppercase text-[#F8EDE3] hover:bg-[#7A2224] active:scale-[0.98] m3-surface-transition cursor-pointer"
                      >
                        Tem farinha de trigo? Clica pra ver ↓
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
                  <p className="text-[calc(15.5*var(--u))] leading-[1.58] max-w-[min(22vw,310px)] text-[#2A0F0D]/85">
                    Se você tava se perguntando como isso é feito: é polvilho, queijo de verdade, zero
                    conservante e nunca vai pro óleo.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigateStage(3)}
                    className="mt-[calc(18*var(--u))] h-[calc(48*var(--u))] px-[calc(32*var(--u))] rounded-full border-[1.5px] border-[#2A0F0D] text-[calc(13.5*var(--u))] font-semibold tracking-[0.15em] uppercase text-[#2A0F0D] hover:bg-[#2A0F0D] hover:text-[#F5EBDD] m3-surface-transition cursor-pointer whitespace-nowrap"
                  >
                    Tem farinha de trigo?
                  </button>
                </motion.div>
              </motion.section>
            )}

            {/* -------- PANEL 3: TRÊS PILARES (gently glides UP under the pão as you scroll past section 3) -------- */}
            {showcaseStage === 3 && (
              <motion.section
                key="stage-3"
                id="t3"
                aria-label="Três Pilares"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.22, ease: M3_EASE_DECEL } }}
                exit={{ opacity: 0, transition: { duration: 0.16, ease: M3_EASE_ACCEL } }}
                style={{
                  transform: `translate3d(0, ${s3RiseY}px, 0)`,
                }}
                className="absolute inset-0 text-[#2A0F0D] will-change-transform"
              >
                <div
                  data-v-scroll={isCompact ? 'true' : undefined}
                  className="absolute inset-x-5 lg:inset-x-auto lg:left-[60vw] lg:right-[68px] overflow-y-auto lg:overflow-visible no-scrollbar flex flex-col justify-between"
                  style={{
                    top: isCompact ? `${compactContentTop}px` : 'calc(74*var(--u) + 5vh)',
                    bottom: isCompact ? '68px' : 'auto',
                    pointerEvents: s3RiseOpacity > 0.35 ? 'auto' : 'none',
                  }}
                >
                  <div>
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: [0, 1], y: [12, 0] }}
                      transition={{ duration: 0.34, ease: M3_EASE_DECEL }}
                    >
                      <p className="font-editorial italic text-xs sm:text-sm lg:text-base text-[#8C292B] mb-1">
                        Você provavelmente tá pensando: &ldquo;por que esse e não o do mercado?&rdquo;
                      </p>
                      <h2 className="font-prata text-[clamp(24px,6.8vw,40px)] lg:text-[calc(48*var(--u))] leading-[1.04] tracking-[-0.008em] uppercase text-[#2A0F0D]">
                        FEITO NA MÃO,
                        <br className="hidden lg:inline" /> MINEIRO E SEM TRIGO.
                      </h2>
                    </motion.div>

                    <div className="mt-2.5 lg:mt-6 space-y-2 lg:space-y-3 max-w-lg">
                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: [0, 1], y: [14, 0] }}
                        transition={{ duration: 0.34, delay: 0.05, ease: M3_EASE_DECEL }}
                        className="p-3 lg:p-4 rounded-2xl border border-[#8C292B]/25 bg-[#EFE2CF]/80 text-[#2A0F0D]"
                      >
                        <p className="text-[10px] lg:text-[11px] uppercase tracking-[0.14em] text-[#8C292B] font-semibold">
                          01 · É industrializado?
                        </p>
                        <p className="font-editorial text-sm sm:text-base lg:text-lg font-semibold mt-0.5">
                          Não. É artesanal de verdade.
                        </p>
                        <p className="text-[11.5px] lg:text-sm text-[#2A0F0D]/80 mt-0.5 leading-snug lg:leading-relaxed">
                          Polvilho escaldado e queijo ralado na hora — estica porque tem queijo mesmo,
                          não borracha saborizada.
                        </p>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: [0, 1], y: [14, 0] }}
                        transition={{ duration: 0.34, delay: 0.1, ease: M3_EASE_DECEL }}
                        className="grid grid-cols-2 gap-2 lg:gap-3"
                      >
                        <div className="p-2.5 lg:p-3.5 rounded-2xl border border-[#2A0F0D]/12 bg-[#EFE2CF]/50">
                          <p className="text-[10px] lg:text-[11px] uppercase tracking-[0.1em] text-[#8C292B] font-semibold">
                            02 · É mineiro?
                          </p>
                          <p className="font-editorial text-xs sm:text-sm lg:text-base font-semibold mt-0.5 leading-tight">
                            Minas no Recife
                          </p>
                          <p className="text-[11px] lg:text-xs text-[#2A0F0D]/80 mt-0.5 leading-snug">
                            Desde 2010 nos Aflitos com queijo mineiro e nordestino.
                          </p>
                        </div>

                        <div className="p-2.5 lg:p-3.5 rounded-2xl border border-[#2A0F0D]/12 bg-[#EFE2CF]/50">
                          <p className="text-[10px] lg:text-[11px] uppercase tracking-[0.1em] text-[#8C292B] font-semibold">
                            03 · Vai trigo?
                          </p>
                          <p className="font-editorial text-xs sm:text-sm lg:text-base font-semibold mt-0.5 leading-tight">
                            Zero glúten.
                          </p>
                          <p className="text-[11px] lg:text-xs text-[#2A0F0D]/80 mt-0.5 leading-snug">
                            Só polvilho de mandioca, zero farinha de trigo.
                          </p>
                        </div>
                      </motion.div>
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
                        Clica pra escolher sabores e preços →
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
                    pointerEvents: s3RiseOpacity > 0.35 ? 'auto' : 'none',
                  }}
                >
                  <p className="text-[calc(16*var(--u))] leading-[1.58] max-w-[min(22vw,320px)] text-[#2A0F0D]/85">
                    Resumo da ópera: tem queijo de verdade, não vai farinha de trigo e você assa em casa
                    sem passar raiva.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigateStage(4)}
                    className="mt-[calc(22*var(--u))] h-[calc(52*var(--u))] px-[calc(36*var(--u))] rounded-full bg-[#8C292B] text-[#F8EDE3] text-[calc(14*var(--u))] font-semibold tracking-[0.15em] uppercase hover:bg-[#7A2224] m3-surface-transition cursor-pointer whitespace-nowrap"
                  >
                    Escolher sabores agora
                  </button>
                </motion.div>
              </motion.section>
            )}
          </AnimatePresence>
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
          ref={sec4Ref}
          aria-label="Sabores de pão de queijo"
          className="scroll-mt-24 py-16 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8 sm:space-y-10"
        >
          <div className="max-w-2xl space-y-2.5">
            <p className="font-editorial italic text-xs sm:text-sm tracking-[0.14em] uppercase text-[#8C292B]">
              A PARTE QUE IMPORTA: QUAL ESCOLHER E QUANTO CUSTA
            </p>
            <h2 className="font-prata text-[clamp(26px,7vw,48px)] leading-[1.04] tracking-[-0.008em] uppercase text-[#2A0F0D]">
              ESCOLHE E BOTA NO CARRINHO.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#2A0F0D]/80">
              Clica num sabor aqui embaixo que já aparece o preço de referência, o que vai dentro e
              quantos minutos assa sem queimar.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C292B]">
              Passo 1 · Clica no sabor:
            </p>
            <div
              role="tablist"
              aria-label="Seletor de sabores de pão de queijo"
              className="flex flex-wrap gap-2"
            >
              {QUERIDINHOS.map((item) => {
                const isActive = item.id === selectedFlavor.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectFlavor(item)}
                    className={`min-h-[48px] px-5 py-2.5 rounded-full border text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer active:scale-[0.97] m3-surface-transition ${
                      isActive
                        ? 'bg-[#8C292B] text-[#F8EDE3] border-[#8C292B] shadow-sm animate-m3-pill-pop'
                        : 'bg-[#EFE2CF]/70 text-[#2A0F0D] border-[#2A0F0D]/20 hover:bg-[#EFE2CF]'
                    }`}
                  >
                    {isActive && <Check className="w-3.5 h-3.5 shrink-0" />}
                    <span>{item.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFlavor.id}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: [0, 1], y: [12, 0], scale: [0.99, 1] }}
              exit={{
                opacity: 0,
                y: -6,
                transition: { duration: 0.14, ease: M3_EASE_ACCEL },
              }}
              transition={{ duration: 0.3, ease: M3_EASE_DECEL }}
              className="rounded-3xl border border-[#2A0F0D]/12 bg-[#EFE2CF]/55 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
            >
              <div className="lg:col-span-5 flex items-center justify-center">
                <KeyedProductImage
                  src={selectedFlavor.image}
                  alt={selectedFlavor.imageAlt}
                  className="w-48 h-48 sm:w-64 sm:h-64 object-contain organic-shadow"
                />
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#2A0F0D]/12 pb-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8C292B]">
                      {selectedFlavor.unitInfo}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2A0F0D] leading-tight mt-0.5">
                      {selectedFlavor.name}
                    </h3>
                  </div>
                  <span className="font-editorial text-xl sm:text-2xl font-bold text-[#8C292B] tabular-nums">
                    {selectedFlavor.priceLabel}
                  </span>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#2A0F0D]/85">
                  {selectedFlavor.description}
                </p>

                <p className="text-xs sm:text-sm text-[#2A0F0D]/80">
                  <strong className="text-[#2A0F0D]">O que vai dentro mesmo:</strong>{' '}
                  {selectedFlavor.ingredients}
                </p>

                <div className="grid grid-cols-1 gap-3 pt-1">
                  <div className="p-4 rounded-2xl bg-[#F5EBDD] border border-[#2A0F0D]/10 text-sm leading-relaxed">
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#8C292B] mb-1">
                      <Wind className="w-3.5 h-3.5" /> Se for na Air Fryer
                    </span>
                    <p className="text-[#2A0F0D]/85">{selectedFlavor.prepAirFryer}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F5EBDD] border border-[#2A0F0D]/10 text-sm leading-relaxed">
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#8C292B] mb-1">
                      <Flame className="w-3.5 h-3.5" /> Se for no Forno Normal
                    </span>
                    <p className="text-[#2A0F0D]/85">{selectedFlavor.prepForno}</p>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  {cartCount > 0 && (
                    <button
                      type="button"
                      onClick={onOpenCart}
                      className="w-full sm:w-auto min-h-[40px] px-4 py-2 rounded-full bg-[#EFE2CF] border border-[#8C292B]/30 text-[#8C292B] text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 active:scale-[0.98] m3-surface-transition cursor-pointer"
                    >
                      {`Já tem ${cartCount} ${cartCount === 1 ? 'item' : 'itens'} no carrinho — clica pra ver e pedir →`}
                    </button>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleAdd(selectedFlavor)}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2A0F0D] text-[#F5EBDD] hover:bg-[#8C292B] active:scale-[0.98] text-xs sm:text-sm font-semibold tracking-wider uppercase cursor-pointer whitespace-nowrap m3-surface-transition"
                    >
                      {justAddedId === selectedFlavor.id ? (
                        <>
                          <Check className="w-4 h-4" /> Botou no carrinho!
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" /> Adicionar ao carrinho
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateStage(5)}
                      className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border border-[#2A0F0D]/25 text-[#2A0F0D] hover:bg-[#2A0F0D]/8 active:scale-[0.98] text-xs sm:text-sm font-semibold tracking-wider uppercase cursor-pointer whitespace-nowrap m3-surface-transition"
                    >
                      Ver outros salgados ↓
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* -------- SECTION 5: MUITO ALÉM DO PÃO DE QUEIJO -------- */}
        <section
          id="sec-derivados"
          ref={sec5Ref}
          aria-label="Outros produtos da mesma massa"
          className="scroll-mt-24 py-16 sm:py-24 border-t border-[#2A0F0D]/12 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-8 sm:space-y-10"
        >
          <div className="max-w-2xl space-y-2.5">
            <p className="font-editorial italic text-xs sm:text-sm tracking-[0.14em] uppercase text-[#8C292B]">
              ACHOU QUE SÓ VENDIA BOLINHA?
            </p>
            <h2 className="font-prata text-[clamp(26px,7vw,48px)] leading-[1.04] tracking-[-0.008em] uppercase text-[#2A0F0D]">
              MUITO ALÉM DO PÃO DE QUEIJO.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#2A0F0D]/80">
              A mesma massa sem trigo vira coxinha assada, pizza, baguete, waffle, crostata e tortinha.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C292B]">
              Passo 1 · Clica num produto:
            </p>
            <div
              role="tablist"
              aria-label="Derivados de pão de queijo"
              className="flex flex-wrap gap-2"
            >
              {DERIVADOS.map((item) => {
                const isActive = item.id === selectedDerivative.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectDerivative(item)}
                    className={`min-h-[48px] px-5 py-2.5 rounded-full border text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer active:scale-[0.97] m3-surface-transition ${
                      isActive
                        ? 'bg-[#8C292B] text-[#F8EDE3] border-[#8C292B] shadow-sm animate-m3-pill-pop'
                        : 'bg-[#EFE2CF]/70 text-[#2A0F0D] border-[#2A0F0D]/20 hover:bg-[#EFE2CF]'
                    }`}
                  >
                    {isActive && <Check className="w-3.5 h-3.5 shrink-0" />}
                    <span>{item.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDerivative.id}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: [0, 1], y: [12, 0], scale: [0.99, 1] }}
              exit={{
                opacity: 0,
                y: -6,
                transition: { duration: 0.14, ease: M3_EASE_ACCEL },
              }}
              transition={{ duration: 0.3, ease: M3_EASE_DECEL }}
              className="rounded-3xl border border-[#2A0F0D]/12 bg-[#EFE2CF]/55 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
            >
              <div className="lg:col-span-5 flex items-center justify-center">
                <KeyedProductImage
                  src={selectedDerivative.image}
                  alt={selectedDerivative.imageAlt}
                  className="w-48 h-48 sm:w-64 sm:h-64 object-contain organic-shadow"
                />
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#2A0F0D]/12 pb-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8C292B]">
                      {selectedDerivative.unitInfo}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2A0F0D] leading-tight mt-0.5">
                      {selectedDerivative.name}
                    </h3>
                  </div>
                  <span className="font-editorial text-xl sm:text-2xl font-bold text-[#8C292B] tabular-nums">
                    {selectedDerivative.priceLabel}
                  </span>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#2A0F0D]/85">
                  {selectedDerivative.description}
                </p>

                <p className="text-xs sm:text-sm text-[#2A0F0D]/80">
                  <strong className="text-[#2A0F0D]">O que vai dentro mesmo:</strong>{' '}
                  {selectedDerivative.ingredients}
                </p>

                <div className="grid grid-cols-1 gap-3 pt-1">
                  <div className="p-4 rounded-2xl bg-[#F5EBDD] border border-[#2A0F0D]/10 text-sm leading-relaxed">
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#8C292B] mb-1">
                      <Wind className="w-3.5 h-3.5" /> Se for na Air Fryer
                    </span>
                    <p className="text-[#2A0F0D]/85">{selectedDerivative.prepAirFryer}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F5EBDD] border border-[#2A0F0D]/10 text-sm leading-relaxed">
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#8C292B] mb-1">
                      <Flame className="w-3.5 h-3.5" /> Se for no Forno Normal
                    </span>
                    <p className="text-[#2A0F0D]/85">{selectedDerivative.prepForno}</p>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  {cartCount > 0 && (
                    <button
                      type="button"
                      onClick={onOpenCart}
                      className="w-full sm:w-auto min-h-[40px] px-4 py-2 rounded-full bg-[#EFE2CF] border border-[#8C292B]/30 text-[#8C292B] text-xs font-bold tracking-wide inline-flex items-center justify-center gap-1.5 active:scale-[0.98] m3-surface-transition cursor-pointer"
                    >
                      {`Já tem ${cartCount} ${cartCount === 1 ? 'item' : 'itens'} no carrinho — clica pra ver e pedir →`}
                    </button>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleAdd(selectedDerivative)}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2A0F0D] text-[#F5EBDD] hover:bg-[#8C292B] active:scale-[0.98] text-xs sm:text-sm font-semibold tracking-wider uppercase cursor-pointer whitespace-nowrap m3-surface-transition"
                    >
                      {justAddedId === selectedDerivative.id ? (
                        <>
                          <Check className="w-4 h-4" /> Botou no carrinho!
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" /> Adicionar ao carrinho
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateStage(6)}
                      className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full border border-[#2A0F0D]/25 text-[#2A0F0D] hover:bg-[#2A0F0D]/8 active:scale-[0.98] text-xs sm:text-sm font-semibold tracking-wider uppercase cursor-pointer whitespace-nowrap m3-surface-transition"
                    >
                      Onde fica e como assar ↓
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* -------- SECTION 6: HISTÓRIA + EM CASA + REPUTAÇÃO + RODAPÉ -------- */}
        <section
          id="sec-compartilhar"
          ref={sec6Ref}
          aria-label="História, Na Sua Casa e Contato"
          className="scroll-mt-24 border-t border-[#2A0F0D]/12"
        >
          <div className="py-16 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
            {/* Nossa História */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, ease: M3_EASE_DECEL }}
                className="lg:col-span-6 space-y-3.5 sm:space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <p className="font-editorial italic text-xs sm:text-sm tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#8C292B]">
                    CHEGOU NO FIM. MAS QUEM FAZ ISSO?
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigateStage(4)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full border border-[#2A0F0D]/25 bg-[#EFE2CF] text-xs font-semibold text-[#2A0F0D] hover:bg-[#2A0F0D] hover:text-[#F5EBDD] active:scale-[0.98] m3-surface-transition cursor-pointer"
                  >
                    ↑ Voltar pros salgados
                  </button>
                </div>

                <h2 className="font-prata text-[clamp(26px,7vw,44px)] sm:text-5xl uppercase leading-[1.05] text-[#2A0F0D] break-words">
                  NÃO ABRIU ONTEM: É DESDE 2010.
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-[#2A0F0D]/85">
                  Se você estava desconfiado se a loja existe mesmo: sim, desde 2010 estamos nos
                  Aflitos, no Recife, fazendo pão de queijo artesanal mineiro sem glúten. Não é
                  modinha de internet que some mês que vem.
                </p>
                <img
                  src={IMAGES.historia}
                  alt="Fachada da loja Mineiríssimo nos Aflitos, Recife, com cestas de pão de queijo artesanal"
                  loading="lazy"
                  className="mt-2 w-full aspect-[16/10] rounded-2xl object-cover organic-shadow"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.42, delay: 0.06, ease: M3_EASE_DECEL }}
                className="lg:col-span-6 grid grid-cols-2 gap-3.5 sm:gap-5"
              >
                {HISTORICAL_METRICS.map((metric) => (
                  <div
                    key={metric.value}
                    className="p-4 sm:p-6 rounded-2xl border border-[#2A0F0D]/12 bg-[#EFE2CF]/50 space-y-1 min-w-0"
                  >
                    <p className="font-prata text-xl sm:text-3xl text-[#8C292B] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#2A0F0D] leading-snug">
                      {metric.label}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#2A0F0D]/65">{metric.note}</p>
                  </div>
                ))}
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
                  Dúvida que todo mundo tem em casa:
                </p>
                <h3 className="font-prata text-2xl sm:text-4xl uppercase text-[#2A0F0D] leading-[1.06]">
                  Não descongela. Joga congelado.
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#2A0F0D]/80">
                  Sério, se descongelar vira uma maçaroca mole na assadeira. Escolhe o que você tem
                  na cozinha aqui embaixo que eu te digo os minutos exatos pra não queimar nem
                  ficar cru.
                </p>
                <img
                  src={IMAGES.preparo}
                  alt="Pães de queijo assando na Air Fryer em casa"
                  loading="lazy"
                  className="mt-2 w-full aspect-[16/10] rounded-2xl object-cover organic-shadow"
                />

                <div className="space-y-1.5 pt-1">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#8C292B]">
                    Clica onde você vai assar pra ver os minutos:
                  </p>
                  <div
                    role="tablist"
                    aria-label="Modo de preparo em casa"
                    className="inline-flex w-full sm:w-auto items-center p-1 rounded-full border border-[#2A0F0D]/20 bg-[#EFE2CF]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={prepMode === 'airfryer'}
                      onClick={() => setPrepMode('airfryer')}
                      className={`flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold m3-surface-transition whitespace-nowrap cursor-pointer ${
                        prepMode === 'airfryer'
                          ? 'bg-[#8C292B] text-[#F5EBDD] shadow-sm animate-m3-pill-pop'
                          : 'text-[#2A0F0D] hover:text-[#8C292B]'
                      }`}
                    >
                      <Wind className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Tenho Air Fryer
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={prepMode === 'forno'}
                      onClick={() => setPrepMode('forno')}
                      className={`flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold m3-surface-transition whitespace-nowrap cursor-pointer ${
                        prepMode === 'forno'
                          ? 'bg-[#8C292B] text-[#F5EBDD] shadow-sm animate-m3-pill-pop'
                          : 'text-[#2A0F0D] hover:text-[#8C292B]'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Forno Normal
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 rounded-[1.5rem] sm:rounded-[2rem] border border-[#2A0F0D]/12 bg-[#EFE2CF]/70 text-[#2A0F0D] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={prepMode}
                    initial={{ opacity: 0, y: 12, scale: 0.985 }}
                    animate={{ opacity: [0, 1], y: [12, -1, 0], scale: [0.985, 1.003, 1] }}
                    exit={{
                      opacity: 0,
                      y: -8,
                      transition: { duration: 0.14, ease: M3_EASE_ACCEL },
                    }}
                    transition={{ duration: 0.3, ease: M3_EASE_DECEL }}
                    className="space-y-4 sm:space-y-5"
                  >
                    {prepMode === 'airfryer' ? (
                      <>
                        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#2A0F0D]/12 pb-4">
                          <h4 className="font-editorial text-xl sm:text-2xl font-bold text-[#2A0F0D]">
                            Na Air Fryer: 12 a 15 minutos e pronto
                          </h4>
                          <span className="text-xs uppercase tracking-widest text-[#8C292B] font-semibold tabular-nums">
                            180°C · 12 a 15 min
                          </span>
                        </div>
                        <ol className="space-y-3 text-sm sm:text-base text-[#2A0F0D]/85">
                          <li className="flex gap-3">
                            <span className="font-editorial italic text-[#8C292B] font-semibold">01.</span>
                            <span>Liga a Air Fryer vazia a 180°C por 3 minutos só pra ela esquentar.</span>
                          </li>
                          <li className="flex gap-3">
                            <span className="font-editorial italic text-[#8C292B] font-semibold">02.</span>
                            <span>
                              Tira do congelador e bota no cesto deixando uns 2 dedos entre cada um (se
                              grudar tudo, cresce torto).
                            </span>
                          </li>
                          <li className="flex gap-3">
                            <span className="font-editorial italic text-[#8C292B] font-semibold">03.</span>
                            <span>
                              Deixa 12 a 15 minutos até dourar. Se tiver recheio de goiabada ou queijo,
                              espera 2 minutos fora pra não queimar o céu da boca.
                            </span>
                          </li>
                        </ol>
                      </>
                    ) : (
                      <>
                        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#2A0F0D]/12 pb-4">
                          <h4 className="font-editorial text-xl sm:text-2xl font-bold text-[#2A0F0D]">
                            No Forno Normal: 25 a 30 minutos
                          </h4>
                          <span className="text-xs uppercase tracking-widest text-[#8C292B] font-semibold tabular-nums">
                            200°C · 25 a 30 min
                          </span>
                        </div>
                        <ol className="space-y-3 text-sm sm:text-base text-[#2A0F0D]/85">
                          <li className="flex gap-3">
                            <span className="font-editorial italic text-[#8C292B] font-semibold">01.</span>
                            <span>
                              Acende o forno a 200°C uns 10 minutos antes — se botar no forno frio, ele
                              fica seco e murcho.
                            </span>
                          </li>
                          <li className="flex gap-3">
                            <span className="font-editorial italic text-[#8C292B] font-semibold">02.</span>
                            <span>
                              Coloca congelado na forma sem passar óleo, manteiga nem nada (já tem
                              queijo suficiente).
                            </span>
                          </li>
                          <li className="flex gap-3">
                            <span className="font-editorial italic text-[#8C292B] font-semibold">03.</span>
                            <span>
                              Espera 25 a 30 minutos até ficar douradinho igual o vídeo lá em cima.
                            </span>
                          </li>
                        </ol>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Reputação Local */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: M3_EASE_DECEL }}
              className="pt-10 sm:pt-12 border-t border-[#2A0F0D]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8"
            >
              <div className="space-y-1.5 max-w-md">
                <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[#8C292B]">
                  É bom mesmo ou vocês tão se gabando?
                </p>
                <h3 className="font-prata text-2xl sm:text-3xl uppercase text-[#2A0F0D]">
                  Pergunta pro Google, não pra gente.
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 flex-1 max-w-2xl">
                {LOCAL_REPUTATION.map((rep) => (
                  <div
                    key={rep.platform}
                    className="p-4 sm:p-5 rounded-2xl border border-[#2A0F0D]/12 bg-[#EFE2CF]/45 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#2A0F0D]/75">
                        {rep.platform}
                      </span>
                      <Star className="w-3.5 h-3.5 text-[#8C292B] fill-[#8C292B]" />
                    </div>
                    <p className="font-prata text-2xl text-[#2A0F0D] tabular-nums">{rep.score}</p>
                    <p className="text-xs text-[#2A0F0D]/65">{rep.detail}</p>
                  </div>
                ))}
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
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-4 space-y-2.5">
                  <p className="font-prata text-xl tracking-[0.08em] uppercase text-[#2A0F0D]">
                    {STORE_INFO.brand}
                  </p>
                  <p className="text-sm text-[#2A0F0D]/75 leading-relaxed max-w-xs">
                    Sim, vende pão de queijo artesanal mineiro sem glúten e derivados da mesma massa
                    desde 2010.
                  </p>
                </div>

                <div className="md:col-span-4 space-y-4">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Rua+Manuel+de+Carvalho,+471,+Aflitos,+Recife+-+PE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-3 -m-3 rounded-xl hover:bg-[#EFE2CF] transition-colors group"
                  >
                    <MapPin className="w-4 h-4 text-[#8C292B] shrink-0 mt-1" />
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wider text-[#2A0F0D]/60">
                        Onde fica? (Clica pra abrir no mapa)
                      </p>
                      <p className="text-sm text-[#2A0F0D] underline underline-offset-4 group-hover:text-[#8C292B] transition-colors">
                        {STORE_INFO.address} →
                      </p>
                    </div>
                  </a>
                  <div className="flex items-start gap-3 pt-1">
                    <Clock className="w-4 h-4 text-[#8C292B] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#2A0F0D]/60">
                        Se eu for lá agora, tá aberto?
                      </p>
                      <p className="text-sm text-[#2A0F0D]/90">
                        Seg 09h–18h · Ter–Sex 09h–19h · Sáb 09h–13h
                      </p>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 space-y-2.5">
                  <p className="text-xs uppercase tracking-wider text-[#2A0F0D]/60">
                    Clica pra falar com uma pessoa de verdade:
                  </p>
                  <a
                    href={STORE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-4 py-3 rounded-xl border border-[#2A0F0D]/20 bg-[#EFE2CF]/70 hover:bg-[#8C292B] hover:border-[#8C292B] hover:text-[#F5EBDD] flex items-center justify-between gap-2 text-sm font-medium text-[#2A0F0D] m3-surface-transition group"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MessageCircle className="w-4 h-4 text-[#8C292B] group-hover:text-[#F5EBDD] shrink-0" />
                      <span className="tabular-nums">Chamar no WhatsApp: {STORE_INFO.whatsappDisplay}</span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <a
                    href={STORE_INFO.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-4 py-3 rounded-xl border border-[#2A0F0D]/20 bg-[#EFE2CF]/70 hover:bg-[#8C292B] hover:border-[#8C292B] hover:text-[#F5EBDD] flex items-center justify-between gap-2 text-sm font-medium text-[#2A0F0D] m3-surface-transition group"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Instagram className="w-4 h-4 text-[#8C292B] group-hover:text-[#F5EBDD] shrink-0" />
                      <span>Abrir Instagram: {STORE_INFO.instagramHandle}</span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-[#2A0F0D]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#2A0F0D]/60">
                <p>© {new Date().getFullYear()} Mineiríssimo Recife. Todos os direitos reservados.</p>
                <p>Aflitos, Recife-PE · *Métricas de volume exibidas como referência histórica.</p>
              </div>
            </div>
          </motion.footer>
        </section>
      </main>

      {/* ==================== FIXED FOOTER: ONLY THE CURRENT BUTTON (DÚVIDA? ZAP) ==================== */}
      {activeStage <= 5 && (
        <div className="fixed bottom-4 right-4 lg:right-[calc(34*var(--u))] lg:bottom-[calc(24*var(--u))] z-40 pointer-events-none">
          <ChatBubble variant="dark-dots" />
        </div>
      )}
    </>
  );
}
