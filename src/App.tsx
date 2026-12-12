import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { VerticalPagination } from './components/VerticalPagination';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { StagePanels } from './components/stages/StagePanels';
import { MENU_PRODUCTS, ProductItem } from './data/mineirissimoData';
import { m3EmphasizedDecel } from './utils/m3Motion';

const CART_STORAGE_KEY = 'mineirissimo_recife_cesta_v1';

type Stage = 1 | 2 | 3 | 4 | 5;

interface ViewportMetrics {
  W: number;
  H: number;
  NAVH: number;
  isCompact: boolean;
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
  const [activeStage, setActiveStage] = useState<Stage>(1);

  const [cartItems, setCartItems] = useState<CartEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const metricsRef = useRef<ViewportMetrics>(metrics);
  const scrollYRef = useRef(0);
  const activeStageRef = useRef<Stage>(1);
  const reducedMotionRef = useRef<boolean>(shouldReduceMotion);

  // Modelo 01: 5 seções em fluxo normal — sem spacer de 3 telas, sem pão
  // preso. O cardápio (seção 3) chega em 2 ou 3 rolagens, no máximo.
  const sec1Ref = useRef<HTMLElement | null>(null);
  const sec2Ref = useRef<HTMLElement | null>(null);
  const sec3Ref = useRef<HTMLElement | null>(null);
  const sec4Ref = useRef<HTMLElement | null>(null);
  const sec5Ref = useRef<HTMLElement | null>(null);
  const sectionRefs = [sec1Ref, sec2Ref, sec3Ref, sec4Ref, sec5Ref];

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

  useEffect(() => {
    const onResize = () => {
      const next = computeMetrics();
      metricsRef.current = next;
      setMetrics(next);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isCartOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isCartOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen]);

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

      // Seção ativa = a última seção cujo topo já passou de 45% da tela.
      let nextStage: Stage = 1;
      sectionRefs.forEach((ref, idx) => {
        const r = ref.current?.getBoundingClientRect();
        if (r && r.top <= m.H * 0.45) {
          nextStage = (idx + 1) as Stage;
        }
      });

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigateToStage = useCallback((target: Stage) => {
    const m = metricsRef.current;
    const lenis = lenisRef.current;
    const dur = reducedMotionRef.current ? 0 : 1.0;

    if (target === 1) {
      lenis?.scrollTo(0, { duration: dur });
      return;
    }
    const targetEl = sectionRefs[target - 1].current;
    if (targetEl) {
      lenis?.scrollTo(targetEl, { offset: -m.NAVH - 16, duration: dur });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  const handleClearCart = () => {
    setCartItems([]);
  };

  const { W, H, isCompact } = metrics;
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#FADADD]">
        <Navbar
          cartCount={totalCount}
          navTheme="cream1"
          activeStage={activeStage}
          onOpenCart={() => setIsCartOpen(true)}
          onNavigateStage={navigateToStage}
        />

        <StagePanels
          W={W}
          H={H}
          scrollY={scrollY}
          activeStage={activeStage}
          isCompact={isCompact}
          cartCount={totalCount}
          onOpenCart={() => setIsCartOpen(true)}
          onAddToCart={handleAddToCart}
          onNavigateStage={navigateToStage}
          sec1Ref={sec1Ref}
          sec2Ref={sec2Ref}
          sec3Ref={sec3Ref}
          sec4Ref={sec4Ref}
          sec5Ref={sec5Ref}
        />

        <VerticalPagination activeStage={activeStage} onNavigateStage={navigateToStage} />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onExploreSabores={() => navigateToStage(3)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </div>
    </MotionConfig>
  );
}

// Re-export para compatibilidade com imports antigos.
export { MENU_PRODUCTS };
