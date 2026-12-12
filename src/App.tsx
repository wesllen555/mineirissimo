import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { VerticalPagination } from './components/VerticalPagination';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { PinnedShowcase } from './components/PinnedShowcase';
import { StagePanels } from './components/stages/StagePanels';
import { DERIVADOS, MENU_PRODUCTS, ProductItem, QUERIDINHOS } from './data/mineirissimoData';
import {
  m3Emphasized,
  m3EmphasizedDecel,
} from './utils/m3Motion';

const CART_STORAGE_KEY = 'mineirissimo_recife_cesta_v1';

interface ViewportMetrics {
  W: number;
  H: number;
  NAVH: number;
  isCompact: boolean;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function seg(t: number, a: number, b: number): number {
  if (b === a) return 0;
  return clamp((t - a) / (b - a), 0, 1);
}

function computeMetrics(): ViewportMetrics {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const isCompact = W <= 820 || (H > W && W <= 1100);
  const u = Math.min(W / 1440, H / 900);
  document.documentElement.style.setProperty('--u', `${u}px`);
  const NAVH = isCompact ? 64 : Math.round(74 * u);
  return { W, H, NAVH, isCompact };
}

export default function App() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  const [metrics, setMetrics] = useState<ViewportMetrics>(() => computeMetrics());
  const [scrollY, setScrollY] = useState(0);
  const [activeStage, setActiveStage] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);

  const [artisanalStepIndex, setArtisanalStepIndex] = useState(0);
  const [selectedFlavor, setSelectedFlavor] = useState<ProductItem>(QUERIDINHOS[0]);
  const [selectedDerivative, setSelectedDerivative] = useState<ProductItem>(DERIVADOS[0]);

  const [cartItems, setCartItems] = useState<CartEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const stored: unknown = JSON.parse(saved);
      if (!Array.isArray(stored)) return [];
      return stored.flatMap((entry: CartEntry | null) => {
        const product = MENU_PRODUCTS.find((item) => item.id === entry?.product?.id);
        return product && entry && Number.isSafeInteger(entry.quantity) && entry.quantity > 0
          ? [{ product, quantity: entry.quantity }]
          : [];
      });
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const metricsRef = useRef<ViewportMetrics>(metrics);
  const scrollYRef = useRef(0);
  const activeStageRef = useRef<1 | 2 | 3 | 4 | 5 | 6>(1);
  const reducedMotionRef = useRef<boolean>(shouldReduceMotion);

  const showCatalogAfterCartRef = useRef(false);
  const sec4Ref = useRef<HTMLElement | null>(null);
  const sec5Ref = useRef<HTMLElement | null>(null);
  const sec6Ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    reducedMotionRef.current = shouldReduceMotion;
  }, [shouldReduceMotion]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  // Resize handler for --u scale unit & viewport geometry
  useEffect(() => {
    const onResize = () => {
      const next = computeMetrics();
      metricsRef.current = next;
      setMetrics(next);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Lock page scroll smoothly when Cart Drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (isCartOpen) {
      lenis?.stop();
      return;
    }

    lenis?.start();
    if (!showCatalogAfterCartRef.current) return;
    showCatalogAfterCartRef.current = false;
    const catalog = sec4Ref.current;
    if (!catalog) return;

    // Clicking from the drawer used to scroll while Lenis was still stopped.
    catalog.focus({ preventScroll: true });
    if (lenis) {
      const immediate = reducedMotionRef.current;
      lenis.scrollTo(catalog, { offset: -metricsRef.current.NAVH - 16, immediate });
    } else {
      catalog.scrollIntoView();
    }
  }, [isCartOpen]);

  // Close Cart Drawer on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen]);

  // Initialize continuous Lenis smooth scroll across the entire site
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: m3EmphasizedDecel,
      smoothWheel: true,
      wheelMultiplier: 1,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;

    const tick = (now: number) => {
      lenis.raf(now);

      const m = metricsRef.current;
      const nextSc = lenis.scroll;

      if (Math.abs(nextSc - scrollYRef.current) > 0.2) {
        scrollYRef.current = nextSc;
        setScrollY(nextSc);
      }

      const r4 = sec4Ref.current?.getBoundingClientRect();
      const r5 = sec5Ref.current?.getBoundingClientRect();
      const r6 = sec6Ref.current?.getBoundingClientRect();

      let nextStage: 1 | 2 | 3 | 4 | 5 | 6 = 1;
      if (r6 && r6.top <= m.H * 0.45) {
        nextStage = 6;
      } else if (r5 && r5.top <= m.H * 0.45) {
        nextStage = 5;
      } else if (r4 && r4.top <= m.H * 0.55) {
        nextStage = 4;
      } else if (nextSc >= m.H * 1.5) {
        nextStage = 3;
      } else if (nextSc >= m.H * 0.5) {
        nextStage = 2;
      }

      if (nextStage !== activeStageRef.current) {
        activeStageRef.current = nextStage;
        setActiveStage(nextStage);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Direct stage navigation via smooth scroll
  const navigateToStage = useCallback(
    (target: 1 | 2 | 3 | 4 | 5 | 6, subAnchor?: string) => {
      const m = metricsRef.current;
      const lenis = lenisRef.current;
      const dur = reducedMotionRef.current ? 0 : 1.0;

      if (target === 1) {
        lenis?.scrollTo(0, { duration: dur });
        return;
      }
      if (target === 2) {
        lenis?.scrollTo(Math.round(m.H * 1.0), { duration: dur });
        return;
      }
      if (target === 3) {
        lenis?.scrollTo(Math.round(m.H * 2), { duration: dur });
        return;
      }

      if (target === 6 && subAnchor) {
        const anchorEl = document.getElementById(subAnchor);
        if (anchorEl) {
          lenis?.scrollTo(anchorEl, { offset: -m.NAVH - 28, duration: dur });
          return;
        }
      }

      const targetEl =
        target === 4 ? sec4Ref.current : target === 5 ? sec5Ref.current : sec6Ref.current;
      if (targetEl) {
        lenis?.scrollTo(targetEl, { offset: -m.NAVH - 16, duration: dur });
      }
    },
    [],
  );

  const handleNextSection = useCallback(() => {
    const m = metricsRef.current;
    const lenis = lenisRef.current;
    const dur = reducedMotionRef.current ? 0 : 0.95;

    if (scrollYRef.current < m.H * 0.5) {
      lenis?.scrollTo(Math.round(m.H * 1.0), { duration: dur });
    } else if (scrollYRef.current < m.H * 1.5) {
      lenis?.scrollTo(Math.round(m.H * 2), { duration: dur });
    } else if (sec4Ref.current) {
      lenis?.scrollTo(sec4Ref.current, { offset: -m.NAVH - 16, duration: dur });
    }
  }, []);

  // Cart handlers
  const handleAddToCart = (product: ProductItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const { W, H, isCompact } = metrics;
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // The first three sections move with page scroll beneath the fixed bread.
  const showcaseSpacerHeight = Math.round(H * 3);
  const showcaseStage: 1 | 2 | 3 =
    scrollY >= H * 1.5 ? 3 : scrollY >= H * 0.5 ? 2 : 1;

  // Pão fica fixo até a Seção 4 (Sabores) chegar: some suavemente enquanto a Seção 4 sobe,
  // terminando o fade quando a Seção 4 ocupa a tela — sem corte no meio da imagem
  const paoOpacity = 1 - m3Emphasized(seg(scrollY, H * 2.4, H * 3.0));

  // Continuous 0.0 -> 3.0 progress for Part 1 pão de queijo state & motion
  const seqProgress = clamp((scrollY / (H * 2.65)) * 3.0, 0, 3);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#FADADD]">
        {/* Pinned Solid Nav Bar with consistent #FADADD background */}
        <Navbar
          cartCount={totalCount}
          navTheme="cream1"
          activeStage={activeStage}
          onOpenCart={() => setIsCartOpen(true)}
          onNavigateStage={navigateToStage}
        />

        {/* Layer 2 (z-20): Fixed Part 1 Pão de Queijo — state changes on scroll, fades out as Section 4 arrives */}
        <PinnedShowcase
          W={W}
          H={H}
          activeStage={activeStage}
          seqProgress={seqProgress}
          paoOpacity={paoOpacity}
          isCompact={isCompact}
          artisanalStepIndex={artisanalStepIndex}
          onSelectArtisanalStep={setArtisanalStepIndex}
        />

        {/* Layer 1 (z-10 Fixed Stages 1-3) + Layer 3 (z-30 Normal Scroll Sections 4-6 & Footer) */}
        <StagePanels
          W={W}
          H={H}
          activeStage={activeStage}
          showcaseStage={showcaseStage}
          showcaseSpacerHeight={showcaseSpacerHeight}
          showcaseScrollY={scrollY}
          reduceMotion={shouldReduceMotion}
          isCompact={isCompact}
          cartCount={totalCount}
          onOpenCart={() => setIsCartOpen(true)}
          artisanalStepIndex={artisanalStepIndex}
          onSelectArtisanalStep={setArtisanalStepIndex}
          selectedFlavor={selectedFlavor}
          onSelectFlavor={setSelectedFlavor}
          selectedDerivative={selectedDerivative}
          onSelectDerivative={setSelectedDerivative}
          onAddToCart={handleAddToCart}
          onNextSection={handleNextSection}
          onNavigateStage={navigateToStage}
          sec4Ref={sec4Ref}
          sec5Ref={sec5Ref}
          sec6Ref={sec6Ref}
        />

        {/* Fixed 6-Dot Vertical Pagination on Desktop Right Edge */}
        <VerticalPagination activeStage={activeStage} onNavigateStage={navigateToStage} />

        {/* Carrinho Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onExploreSabores={() => { showCatalogAfterCartRef.current = true; setIsCartOpen(false); }}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
        />
      </div>
    </MotionConfig>
  );
}
