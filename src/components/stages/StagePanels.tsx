import { CSSProperties, RefObject, useEffect } from 'react';
import { Clock, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { KeyedProductImage } from '../KeyedProductImage';
import {
  HISTORY_PHOTO,
  HISTORY_PHOTO_ALT,
  HISTORY_TEXT,
  IMG_BAGUETE_REAL,
  IMG_TRADICIONAL_REAL,
  MENU_PRODUCTS,
  ProductItem,
  STORE_INFO,
  VISIT_PHOTO,
  VISIT_PHOTO_ALT,
} from '../../data/mineirissimoData';

type Stage = 1 | 2 | 3 | 4 | 5;

interface StagePanelsProps {
  W: number;
  H: number;
  scrollY: number;
  activeStage: Stage;
  isCompact: boolean;
  cartCount: number;
  onOpenCart: () => void;
  onAddToCart: (product: ProductItem) => void;
  onNavigateStage: (stage: Stage) => void;
  sec1Ref: RefObject<HTMLElement | null>;
  sec2Ref: RefObject<HTMLElement | null>;
  sec3Ref: RefObject<HTMLElement | null>;
  sec4Ref: RefObject<HTMLElement | null>;
  sec5Ref: RefObject<HTMLElement | null>;
}

function useRevealOnScroll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function StagePanels({
  W: _W,
  H,
  scrollY,
  activeStage: _activeStage,
  isCompact: _isCompact,
  cartCount,
  onOpenCart,
  onAddToCart,
  onNavigateStage,
  sec1Ref,
  sec2Ref,
  sec3Ref,
  sec4Ref,
  sec5Ref,
}: StagePanelsProps) {
  useRevealOnScroll();

  // Animação de scroll do hero: o pão revela (entra com leve zoom) e sobe
  // devagar enquanto a rolagem abre o cardápio — sem travar a página.
  const heroProgress = Math.max(0, Math.min(1, scrollY / H));
  const heroImgStyle: CSSProperties = {
    transform: `translate3d(0, ${heroProgress * 36}px, 0) scale(${1.06 - heroProgress * 0.06})`,
    opacity: 1 - heroProgress * 0.25,
  };

  return (
    <main className="relative z-10 pb-24">
      {/* ============ 1. HERO — “Procurando um trem bão?” ============ */}
      <section
        ref={sec1Ref}
        id="hero"
        aria-label="Procurando um trem bão?"
        className="scroll-mt-24 px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-10 sm:pb-14 max-w-7xl mx-auto"
      >
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="reveal is-visible">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#8C292B]">
              Mineiríssimo · Recife · desde 2010
            </p>
            <h1 className="font-prata text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-3 text-[#2A0F0D]">
              Procurando um trem bão?
            </h1>
            <p className="text-base sm:text-lg leading-relaxed mt-4 text-[#39271E]/85 max-w-xl">
              Comidas artesanais, feitas com o cuidado de quem preserva as tradições da
              cozinha mineira.
            </p>
            <p className="mt-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#8C292B]/30 bg-[#FCE8EC] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#8C292B]">
                100% sem glúten · desde 2010
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-7">
              <button
                type="button"
                onClick={() => onNavigateStage(3)}
                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#8C292B] text-[#F5EBDD] text-sm sm:text-base font-semibold hover:bg-[#39271E] active:scale-[0.98] transition cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
              >
                Quero experimentar →
              </button>
              <button
                type="button"
                onClick={() => onNavigateStage(2)}
                className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-full border border-[#39271E]/25 text-sm sm:text-base font-semibold text-[#39271E] hover:bg-[#39271E]/5 active:scale-[0.98] transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
              >
                Do jeito que a gente faz
              </button>
            </div>
            <p className="text-sm text-[#39271E]/70 mt-4">
              Já sabe o que quer? O botão de WhatsApp tá sempre no topo da página.
            </p>
          </div>

          <div className="reveal is-visible relative">
            <div className="overflow-hidden rounded-[2rem] shadow-xl">
              <img
                src={IMG_TRADICIONAL_REAL}
                alt="Pão de queijo tradicional mineiro aberto, com queijo derretendo"
                style={heroImgStyle}
                className="w-full aspect-[4/3] object-cover will-change-transform"
                loading="eager"
              />
            </div>
            <p className="text-xs sm:text-sm text-[#39271E]/70 mt-3 text-center">
              O tradicional, aberto na hora — macio por dentro, crocante por fora.
            </p>
          </div>
        </div>
      </section>

      {/* ============ 2. “Do jeito que a gente faz” ============ */}
      <section
        ref={sec2Ref}
        id="como-faz"
        aria-label="Do jeito que a gente faz"
        className="scroll-mt-24 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 max-w-7xl mx-auto"
      >
        <div className="reveal grid gap-8 lg:grid-cols-2 lg:gap-12 items-center rounded-[2rem] bg-[#8C292B] text-[#F8EDE3] p-6 sm:p-10">
          <div className="overflow-hidden rounded-3xl order-2 lg:order-1">
            <img
              src={IMG_BAGUETE_REAL}
              alt="Massa de pão de queijo artesanal, feita com polvilho escaldado e queijo ralado"
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#F8EDE3]/80">
              02 · O preparo
            </p>
            <h2 className="font-prata text-3xl sm:text-4xl leading-tight mt-3">
              Do jeito que a gente faz
            </h2>
            <p className="text-base sm:text-lg leading-relaxed mt-4 text-[#F8EDE3]/90">
              Aqui o pão de queijo não sai de mistura pronta. A massa é escaldada na hora,
              o queijo é ralado na cozinha dos Aflitos e cada fornada vai ao forno em
              cocção lenta — macio por dentro, crocante por fora.
            </p>
            <p className="text-sm sm:text-base leading-relaxed mt-4 text-[#F8EDE3]/80">
              O que você tá vendo na foto é a massa de polvilho escaldado com queijo
              curado ralado, enrolada à mão antes de ir ao forno. Sem ingrediente
              químico, sem realçador artificial de sabor.
            </p>
            <button
              type="button"
              onClick={() => onNavigateStage(3)}
              className="mt-7 inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#F5EBDD] text-[#8C292B] text-sm sm:text-base font-semibold hover:bg-white active:scale-[0.98] transition cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Ver o cardápio →
            </button>
          </div>
        </div>
      </section>

      {/* ============ 3. CARDÁPIO — “Pra escolher o seu” ============ */}
      <section
        ref={sec3Ref}
        id="cardapio"
        aria-label="Pra escolher o seu"
        className="scroll-mt-24 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 max-w-7xl mx-auto"
      >
        <div className="reveal">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#8C292B]">
            03 · Cardápio
          </p>
          <h2 className="font-prata text-3xl sm:text-4xl leading-tight mt-3 text-[#2A0F0D]">
            Pra escolher o seu
          </h2>
          <p className="text-base sm:text-lg text-[#39271E]/85 mt-3 max-w-2xl">
            Começa pelo pão de queijo — depois, se quiser, inventa moda com o resto.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-8">
          {MENU_PRODUCTS.map((product, idx) => (
            <article
              key={product.id}
              className="reveal flex flex-col rounded-[1.75rem] bg-[#FCE8EC] border border-[#39271E]/10 overflow-hidden shadow-sm"
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <div className="overflow-hidden bg-[#FCE8EC]">
                {product.image.startsWith('data:') ? (
                  <KeyedProductImage
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full aspect-square object-cover"
                  />
                ) : (
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-full aspect-square object-cover"
                    loading="lazy"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#39271E]">
                  {product.name}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#39271E]/80 mt-2 flex-1">
                  {product.description}
                </p>
                <p className="text-xs text-[#39271E]/65 mt-3">{product.unitInfo}</p>
                <p className="text-base sm:text-lg font-bold text-[#8C292B] tabular-nums mt-1">
                  {product.priceLabel}
                </p>
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  aria-label={`Adicionar ${product.name} ao carrinho`}
                  className="mt-4 inline-flex items-center justify-center min-h-[48px] px-5 rounded-full bg-[#8C292B] text-[#F5EBDD] text-sm font-semibold hover:bg-[#39271E] active:scale-[0.98] transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
                >
                  Adicionar ao carrinho
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="reveal text-sm sm:text-base text-[#39271E]/75 mt-6 max-w-3xl">
          Também tem Coalho, Romeu e Julieta, Zero Lactose, Fibras e Baguete —
          chama no{' '}
          <a
            href={STORE_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#8C292B] underline underline-offset-2"
          >
            WhatsApp
          </a>{' '}
          e confirma o que tem hoje.
        </p>

        {/* Preparo em casa — 1 coluna no celular, 2 no desktop */}
        <div className="reveal mt-10">
          <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#39271E]">
            Em casa, rapidinho
          </h3>
          <p className="text-sm sm:text-base text-[#39271E]/75 mt-1">
            Preparo sugerido pro Tradicional, direto do freezer:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mt-4">
            <div className="rounded-3xl bg-[#FCE8EC] border border-[#39271E]/10 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C292B]">
                Se for na Air Fryer
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#39271E] mt-2">
                180°C por 12 a 15 minutos, direto do freezer — sem descongelar e sem
                encostar um no outro.
              </p>
            </div>
            <div className="rounded-3xl bg-[#FCE8EC] border border-[#39271E]/10 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C292B]">
                Se for no forno normal
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#39271E] mt-2">
                Forno pré-aquecido a 200°C por 25 a 30 minutos, até ficar dourado.
              </p>
            </div>
          </div>
        </div>

        <div className="reveal mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#8C292B] text-[#F5EBDD] text-sm sm:text-base font-semibold hover:bg-[#39271E] active:scale-[0.98] transition cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
          >
            Ver meu pedido ({cartCount}) →
          </button>
          <a
            href={STORE_INFO.whatsappMessageHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full border border-[#39271E]/25 text-sm sm:text-base font-semibold text-[#39271E] hover:bg-[#39271E]/5 active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
          >
            <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
            Pedir no WhatsApp
          </a>
        </div>
      </section>

      {/* ============ 4. “Nossa história” ============ */}
      <section
        ref={sec4Ref}
        id="historia"
        aria-label="Nossa história"
        className="scroll-mt-24 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 max-w-7xl mx-auto"
      >
        <div className="reveal grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#8C292B]">
              04 · Nossa história
            </p>
            <h2 className="font-prata text-3xl sm:text-4xl leading-tight mt-3 text-[#2A0F0D]">
              Nossa história
            </h2>
            <p className="text-base sm:text-lg leading-relaxed mt-4 text-[#39271E]/85">
              {HISTORY_TEXT}
            </p>
            <p className="text-sm sm:text-base leading-relaxed mt-4 text-[#39271E]/70">
              É por isso que a gente faz desse jeito: porque o sabor de Minas não cabe
              numa mistura pronta de fábrica.
            </p>
          </div>
          <div className="overflow-hidden rounded-[2rem] shadow-xl">
            <img
              src={HISTORY_PHOTO}
              alt={HISTORY_PHOTO_ALT}
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ============ 5. “Vem conhecer a Mineiríssimo” ============ */}
      <section
        ref={sec5Ref}
        id="visita"
        aria-label="Vem conhecer a Mineiríssimo"
        className="scroll-mt-24 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 max-w-7xl mx-auto"
      >
        <div className="reveal rounded-[2rem] bg-[#39271E] text-[#F8EDE3] p-6 sm:p-10">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#F8EDE3]/80">
            05 · Vem conhecer
          </p>
          <h2 className="font-prata text-3xl sm:text-4xl leading-tight mt-3">
            Vem conhecer a Mineiríssimo
          </h2>
          <div className="overflow-hidden rounded-[1.5rem] mt-6 shadow-lg">
            <img
              src={VISIT_PHOTO}
              alt={VISIT_PHOTO_ALT}
              className="w-full aspect-[16/9] object-cover"
              loading="lazy"
            />
          </div>
          <div className="grid gap-8 md:grid-cols-2 mt-7">
            <div className="space-y-4 text-base sm:text-lg leading-relaxed">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 shrink-0" aria-hidden="true" />
                <span>{STORE_INFO.address}</span>
              </p>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-1 shrink-0" aria-hidden="true" />
                <ul className="space-y-1">
                  {STORE_INFO.hours.map((h) => (
                    <li key={h.days} className="flex justify-between gap-6">
                      <span>{h.days}</span>
                      <span className="tabular-nums font-semibold">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm sm:text-base text-[#F8EDE3]/75">
                Retirada na loja, nos horários acima. Entrega: confirma no WhatsApp —
                área e taxa a combinar com a loja.
              </p>
            </div>
            <div className="flex flex-col gap-3 justify-center">
              <a
                href={STORE_INFO.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#F5EBDD] text-[#39271E] text-sm sm:text-base font-semibold hover:bg-white active:scale-[0.98] transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Navigation className="w-4 h-4 mr-2" aria-hidden="true" />
                Traçar rota
              </a>
              <a
                href={STORE_INFO.whatsappMessageHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#8C292B] text-[#F5EBDD] text-sm sm:text-base font-semibold hover:bg-[#762022] active:scale-[0.98] transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                Pedir no WhatsApp · {STORE_INFO.whatsappDisplay}
              </a>
              <a
                href={STORE_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-sm sm:text-base font-semibold text-[#F8EDE3] underline underline-offset-4 hover:opacity-80"
              >
                {STORE_INFO.instagramHandle} no Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-5 sm:px-8 lg:px-12 pb-4 max-w-7xl mx-auto text-center">
        <p className="text-xs sm:text-sm text-[#39271E]/60">
          Mineiríssimo Recife · {STORE_INFO.address} · {STORE_INFO.whatsappDisplay}
        </p>
      </footer>

      {/* Botão flutuante do WhatsApp */}
      <a
        href={STORE_INFO.whatsappMessageHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Dúvida? Fala no WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full bg-[#8C292B] text-[#F5EBDD] text-sm font-semibold shadow-xl hover:bg-[#39271E] active:scale-[0.97] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        Dúvida? Zap
      </a>
    </main>
  );
}
