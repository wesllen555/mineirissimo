import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { STORE_INFO } from '../data/mineirissimoData';
import { M3_EASE_ACCEL, M3_EASE_DECEL } from '../utils/m3Motion';

export type NavTheme = 'cream1';

interface NavbarProps {
  cartCount: number;
  navTheme: NavTheme;
  activeStage: number;
  onOpenCart: () => void;
  onNavigateStage: (stage: 1 | 2 | 3 | 4 | 5 | 6, subAnchor?: string) => void;
}

const LEFT_LINKS: Array<{ label: string; stage: 2 | 4 }> = [
  { label: 'Como faz?', stage: 2 },
  { label: 'Cardápio', stage: 4 },
];

const RIGHT_LINKS: Array<{ label: string; stage: 5 | 6 }> = [
  { label: 'História', stage: 5 },
  { label: 'Onde fica?', stage: 6 },
];

const ALL_LINKS: Array<{ num: string; label: string; stage: 1 | 2 | 3 | 4 | 5 | 6 }> = [
  { num: '1', label: 'Procurando um trem bão?', stage: 1 },
  { num: '2', label: 'Do jeito que a gente faz', stage: 2 },
  { num: '3', label: 'Feito na mão, sem trigo', stage: 3 },
  { num: '4', label: 'Pra escolher o seu', stage: 4 },
  { num: '5', label: 'Nossa história', stage: 5 },
  { num: '6', label: 'Vem conhecer', stage: 6 },
];

export function Navbar({
  cartCount,
  navTheme: _navTheme,
  activeStage,
  onOpenCart,
  onNavigateStage,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const palette = {
    bg: '#F5EBDD',
    color: '#2A0F0D',
    badgeBg: '#8C292B',
    badgeText: '#F8EDE3',
  };

  const handleNavClick = (stage: 1 | 2 | 3 | 4 | 5 | 6, subAnchor?: string) => {
    setMobileMenuOpen(false);
    onNavigateStage(stage, subAnchor);
  };

  return (
    <header
      style={{
        backgroundColor: palette.bg,
        color: palette.color,
      }}
      className="fixed top-0 inset-x-0 z-50 h-16 md:h-[calc(74*var(--u))] select-none m3-surface-transition"
    >
      <div className="relative h-full w-full px-3 sm:px-5 md:px-[calc(43*var(--u))] grid grid-cols-[40px_minmax(0,1fr)_auto] lg:flex items-center lg:justify-between gap-1.5">
        {/* Left Zone: Tactile Burger Button (mobile) + 4 concise links (desktop) */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu das seções' : 'Abrir menu das seções'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-current/25 bg-current/[0.06] active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <nav
            aria-label="Navegação principal esquerda"
            className="hidden lg:flex items-center gap-[calc(22*var(--u))] text-[calc(14.5*var(--u))] font-normal leading-[1.4]"
          >
            {LEFT_LINKS.map((link) => {
              const isCurrent = activeStage === link.stage;
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link.stage)}
                  className={`whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-150 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-sm ${
                    isCurrent ? 'opacity-100 font-medium underline underline-offset-4' : 'opacity-80'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Center Zone: Centered Brand Logo (flow-grid centered on mobile, absolute centered on desktop) */}
        <button
          type="button"
          onClick={() => handleNavClick(1)}
          aria-label="Voltar para o começo"
          className="lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 flex flex-col items-center justify-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-sm px-1 min-w-0"
        >
          <span className="font-prata text-[clamp(15px,4.2vw,22px)] md:text-[calc(30*var(--u))] leading-none tracking-[-0.005em] whitespace-nowrap truncate max-w-full">
            MINEIRÍSSIMO
          </span>
          <span className="font-sans font-medium text-[7px] sm:text-[8px] md:text-[calc(9*var(--u))] tracking-[0.18em] sm:tracking-[0.26em] md:tracking-[0.28em] uppercase mt-[3px] md:mt-[calc(6*var(--u))] opacity-80 whitespace-nowrap">
            RECIFE · DESDE 2010
          </span>
        </button>

        {/* Right Zone: Right Links + Carrinho (N) Pill Action */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 md:gap-[calc(22*var(--u))]">
          <nav
            aria-label="Navegação principal direita"
            className="hidden lg:flex items-center gap-[calc(22*var(--u))] text-[calc(14.5*var(--u))] font-normal leading-[1.4]"
          >
            {RIGHT_LINKS.map((link) => {
              const isCurrent = activeStage === link.stage;
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link.stage)}
                  className={`whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-150 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-sm ${
                    isCurrent ? 'opacity-100 font-medium underline underline-offset-4' : 'opacity-80'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <a
            href={STORE_INFO.whatsappMessageHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pedir no WhatsApp"
            style={{
              backgroundColor: palette.badgeBg,
              color: palette.badgeText,
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 sm:px-3.5 md:px-4 md:py-2 rounded-full shadow-sm ring-1 ring-black/10 text-[11px] sm:text-xs md:text-[calc(13*var(--u))] font-semibold whitespace-nowrap shrink-0 hover:opacity-90 active:scale-[0.97] m3-surface-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
          >
            <MessageCircle className="w-3.5 h-3.5 md:w-4 md:h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Pedir no WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <motion.button
            key={cartCount}
            initial={cartCount > 0 ? { scale: 1 } : false}
            animate={cartCount > 0 ? { scale: [1, 1.1, 1] } : { scale: 1 }}
            transition={{ duration: 0.34, ease: M3_EASE_DECEL }}
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
            style={{
              backgroundColor: palette.badgeBg,
              color: palette.badgeText,
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 sm:px-3.5 md:px-4 md:py-2 rounded-full shadow-sm ring-1 ring-black/10 text-[11px] sm:text-xs md:text-[calc(13*var(--u))] font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90 active:scale-[0.97] m3-surface-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
          >
            <ShoppingBag className="w-3.5 h-3.5 md:w-4 md:h-4" aria-hidden="true" />
            <span className="tabular-nums">Carrinho ({cartCount})</span>
          </motion.button>
        </div>
      </div>

      {/* Two Hairline Rules leaving a gap under the centered logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[62px] md:top-[calc(72*var(--u))] left-3 sm:left-4 md:left-[calc(43*var(--u))] h-px bg-current opacity-25"
        style={{ width: 'calc(50% - clamp(86px, 18vw, 185px))' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[62px] md:top-[calc(72*var(--u))] right-3 sm:right-4 md:right-[calc(43*var(--u))] h-px bg-current opacity-25"
        style={{ width: 'calc(50% - clamp(86px, 18vw, 185px))' }}
      />

      {/* Mobile Dropdown Navigation — Material 3 Expressive Top Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Menu móvel"
            initial={{ opacity: 0, y: -12, scaleY: 0.94 }}
            animate={{ opacity: [0, 1], y: [-12, 0], scaleY: [0.94, 1] }}
            exit={{
              opacity: [1, 0],
              y: [0, -8],
              scaleY: [1, 0.96],
              transition: { duration: 0.18, ease: M3_EASE_ACCEL },
            }}
            transition={{
              duration: 0.3,
              ease: M3_EASE_DECEL,
            }}
            style={{
              backgroundColor: palette.bg,
              color: palette.color,
              transformOrigin: 'top center',
            }}
            className="lg:hidden border-b border-current/20 px-4 pt-3 pb-4 grid grid-cols-2 gap-2 shadow-xl"
          >
            <p className="col-span-2 text-[10px] font-semibold uppercase tracking-[0.12em] opacity-70 pb-0.5">
              Clica onde você quer ir:
            </p>
            {ALL_LINKS.map((item, idx) => {
              const isCurrent = activeStage === item.stage;
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: idx * 0.025,
                    ease: M3_EASE_DECEL,
                  }}
                  onClick={() => handleNavClick(item.stage)}
                  className={`min-h-[44px] text-left text-xs sm:text-sm font-medium px-3 py-2.5 rounded-xl border flex items-center justify-between gap-1.5 whitespace-nowrap cursor-pointer active:scale-[0.97] m3-surface-transition ${
                    isCurrent
                      ? 'bg-current/12 border-current/40 font-semibold'
                      : 'border-current/20 hover:bg-current/5'
                  }`}
                >
                  <span className="truncate">
                    <span className="opacity-60 mr-1 tabular-nums">{item.num}.</span>
                    {item.label}
                  </span>
                  <span aria-hidden="true" className="opacity-60 text-xs shrink-0">
                    →
                  </span>
                </motion.button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
