import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ProductItem, STORE_INFO } from '../data/mineirissimoData';
import { M3_EASE_ACCEL, M3_EASE_DECEL } from '../utils/m3Motion';
import { KeyedProductImage } from './KeyedProductImage';

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onExploreSabores: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onExploreSabores,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [completedOrderTotal, setCompletedOrderTotal] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const estimatedTotal = items.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0,
  );

  const handleCheckout = () => {
    setCompletedOrderTotal(estimatedTotal);
    onClearCart();
  };

  const handleClose = () => {
    setCompletedOrderTotal(null);
    onClose();
  };

  const handleExploreSabores = () => {
    handleClose();
    onExploreSabores();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Carrinho de compras"
        >
          {/* Backdrop — Material 3 Scrim Fade */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: M3_EASE_DECEL }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#241710]/60 backdrop-blur-xs"
          />

          {/* Drawer Panel — Material 3 Emphasized Decelerate Enter / Accelerate Exit */}
          <motion.aside
            initial={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : {
                    x: '100%',
                    transition: { duration: 0.24, ease: M3_EASE_ACCEL },
                  }
            }
            transition={{ duration: 0.38, ease: M3_EASE_DECEL }}
            className="relative z-10 w-full sm:max-w-md bg-[#F5EBDD] text-[#39271E] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[#39271E]/12 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#8C292B]" aria-hidden="true" />
                <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#39271E]">
                  Seu Carrinho
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Fechar carrinho"
                className="inline-flex items-center gap-1.5 min-h-[48px] px-4 rounded-full border border-[#39271E]/25 bg-[#EFE2CF]/60 hover:bg-[#39271E]/10 active:scale-95 text-sm font-semibold text-[#39271E] m3-surface-transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
              >
                <span>Fechar</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar px-5 sm:px-6 py-5 sm:py-6">
              <AnimatePresence mode="wait">
                {completedOrderTotal !== null ? (
                  <motion.div
                    key="checkout-success"
                    initial={{ opacity: 0, y: 18, scale: 0.96 }}
                    animate={{
                      opacity: [0, 1],
                      y: [18, -2, 0],
                      scale: [0.96, 1.01, 1],
                    }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.38, ease: M3_EASE_DECEL }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-5 py-8"
                  >
                    <p className="font-editorial italic text-sm uppercase tracking-[0.16em] text-[#8C292B]">
                      Simulação feita — falta só 1 clique
                    </p>
                    <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-[#39271E]">
                      Ô trem bão!
                    </h3>
                    <p className="text-sm sm:text-base text-[#39271E]/80 max-w-xs leading-relaxed">
                      Seu pedido deu cerca de{' '}
                      <strong className="text-[#39271E] tabular-nums">
                        {formatBRL(completedOrderTotal)}
                      </strong>
                      . Como o forno não liga sozinho pela internet, clica no botão vermelho aqui
                      embaixo pra pedir de verdade no WhatsApp dos Aflitos.
                    </p>
                    <div className="pt-2 flex flex-col gap-3 w-full max-w-xs">
                      <a
                        href={STORE_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-[48px] px-6 py-3.5 rounded-full bg-[#8C292B] text-[#F5EBDD] text-xs sm:text-sm font-semibold uppercase tracking-wide hover:bg-[#39271E] active:scale-[0.98] m3-surface-transition text-center shadow-md"
                      >
                        Clica pra pedir no WhatsApp →
                      </a>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-full border border-[#39271E]/25 text-sm font-semibold text-[#39271E] hover:bg-[#39271E]/5 active:scale-[0.98] m3-surface-transition cursor-pointer"
                      >
                        Voltar para o cardápio
                      </button>
                    </div>
                  </motion.div>
                ) : items.length === 0 ? (
                  <motion.div
                    key="cart-empty"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: M3_EASE_DECEL }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
                  >
                    <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#39271E]">
                      Uai, cadê os produtos?
                    </p>
                    <p className="text-sm text-[#39271E]/75 max-w-xs leading-relaxed">
                      Seu carrinho tá vazio porque você ainda não clicou em &ldquo;Adicionar ao
                      carrinho&rdquo; em nenhum produto. Clica no botão aqui embaixo pra escolher.
                    </p>
                    <button
                      type="button"
                      onClick={handleExploreSabores}
                      className="mt-2 min-h-[48px] px-6 py-3.5 rounded-full bg-[#8C292B] text-[#F5EBDD] text-sm font-semibold hover:bg-[#39271E] active:scale-[0.98] m3-surface-transition cursor-pointer shadow-md"
                    >
                      Ver produtos e preços →
                    </button>
                  </motion.div>
                ) : (
                  <motion.ul key="cart-list" className="space-y-4 sm:space-y-5">
                    <AnimatePresence initial={false}>
                      {items.map(({ product, quantity }) => (
                        <motion.li
                          key={product.id}
                          layout
                          initial={{ opacity: 0, y: 12, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{
                            opacity: 0,
                            x: 30,
                            scale: 0.95,
                            transition: { duration: 0.2, ease: M3_EASE_ACCEL },
                          }}
                          transition={{ duration: 0.3, ease: M3_EASE_DECEL }}
                          className="flex gap-3.5 sm:gap-4 pb-4 sm:pb-5 border-b border-[#39271E]/10 last:border-b-0"
                        >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 bg-[#EFE2CF]/70 p-1.5 flex items-center justify-center">
                        <KeyedProductImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackLabel={product.shortName}
                          className="w-full h-full object-contain organic-shadow"
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-editorial text-sm sm:text-base font-bold text-[#39271E] truncate">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[#39271E]/65 tabular-nums">
                              {product.priceLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Remover ${product.name}`}
                            className="inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-full border border-[#39271E]/15 text-[11px] font-medium text-[#39271E]/75 hover:border-[#8C292B] hover:text-[#8C292B] transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Tirar</span>
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border border-[#39271E]/25 bg-[#EFE2CF]/75">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              aria-label={`Diminuir quantidade de ${product.name}`}
                              className="w-10 h-10 flex items-center justify-center text-[#39271E] hover:text-[#8C292B] active:scale-95 cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-2.5 text-xs font-bold tabular-nums min-w-[28px] text-center">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              aria-label={`Aumentar quantidade de ${product.name}`}
                              className="w-10 h-10 flex items-center justify-center text-[#39271E] hover:text-[#8C292B] active:scale-95 cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#39271E] tabular-nums">
                            {product.price > 0
                              ? formatBRL(product.price * quantity)
                              : 'A confirmar'}
                          </span>
                        </div>
                      </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
              </AnimatePresence>
            </div>

            {/* Footer Summary & Checkout */}
            {items.length > 0 && completedOrderTotal === null && (
              <div className="px-5 sm:px-6 pt-3.5 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#39271E]/15 bg-[#EFE2CF]/75 space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#39271E]/80">
                    Total estimado (referência)
                  </span>
                  <span className="font-editorial text-2xl font-bold text-[#39271E] tabular-nums">
                    {estimatedTotal > 0 ? formatBRL(estimatedTotal) : 'A confirmar'}
                  </span>
                </div>
                <p className="text-[11px] text-[#39271E]/70">
                  Clica embaixo pra fechar a simulação e abrir o botão do WhatsApp da loja:
                </p>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-[#8C292B] text-[#F5EBDD] hover:bg-[#39271E] active:scale-[0.98] transition-all font-semibold text-sm cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
                >
                  Calcular e ir pro WhatsApp →
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
