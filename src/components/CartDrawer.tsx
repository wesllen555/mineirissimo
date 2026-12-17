import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ProductItem, STORE_INFO } from '../data/mineirissimoData';
import { M3_EASE_ACCEL, M3_EASE_DECEL } from '../utils/m3Motion';
import { buildWhatsAppOrderLink, formatBRL, hasFixedPrice, summarizeOrder } from '../utils/whatsappOrder';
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
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onExploreSabores,
  onUpdateQty,
  onRemoveItem,
}: CartDrawerProps) {
  const [notes, setNotes] = useState('');
  const shouldReduceMotion = useReducedMotion();
  const { subtotal, hasPendingPrices } = summarizeOrder(items);
  const orderHref = buildWhatsAppOrderLink(STORE_INFO.whatsappHref, items, notes);
  const handleClose = onClose;
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const dialog = panel.current;
    if (!isOpen || !dialog) return;
    const opener = document.activeElement;
    const siblings = Array.from(dialog.parentElement!.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== dialog && !el.inert
    );
    siblings.forEach(el => { el.inert = true; });
    const close = dialog.querySelector('button')!;
    close.focus({ preventScroll: true });
    const keepFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const controls = dialog.querySelectorAll<HTMLElement>('button:enabled, input:enabled, a[href]');
      const last = controls[controls.length - 1];
      if (!dialog.contains(document.activeElement) ||
          document.activeElement === (event.shiftKey ? close : last)) {
        event.preventDefault();
        (event.shiftKey ? last : close).focus();
      }
    };
    document.addEventListener('keydown', keepFocus);
    return () => {
      document.removeEventListener('keydown', keepFocus);
      siblings.forEach(el => { el.inert = false; });
      queueMicrotask(() => {
        if (opener instanceof HTMLElement && opener.isConnected && !opener.closest('[inert]')) {
          opener.focus({ preventScroll: true });
        }
      });
    };
  }, [isOpen]);

  const handleExploreSabores = () => {
    handleClose();
    onExploreSabores();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Carrinho de compras"
        >
          <span className="sr-only" role="status">{items.reduce((sum, item) => sum + item.quantity, 0)} no carrinho. Subtotal {subtotal ? formatBRL(subtotal) : "a confirmar"}{hasPendingPrices && ", há preços a confirmar"}</span>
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
          <motion.aside data-lenis-prevent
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
            className="relative z-10 overflow-y-auto w-full sm:max-w-md bg-[#F5EBDD] text-[#39271E] h-full flex flex-col shadow-2xl"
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
            <div data-lenis-prevent className="min-h-40 flex-1 overscroll-contain overflow-y-auto overflow-x-hidden no-scrollbar px-5 sm:px-6 py-5 sm:py-6">
              <AnimatePresence mode="wait">
                {items.length === 0 ? (
                  <motion.div
                    key="cart-empty"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: M3_EASE_DECEL }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
                  >
                    <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#39271E]">
                      Uai, o carrinho tá vazio!
                    </p>
                    <p className="text-sm text-[#39271E]/75 max-w-xs leading-relaxed">
                      Qual trem bão vai acompanhar seu café? Escolha os sabores e combine o pedido pelo WhatsApp.
                    </p>
                    <button
                      type="button"
                      onClick={handleExploreSabores}
                      className="mt-2 min-h-[48px] px-6 py-3.5 rounded-full brand-brush brand-compact bg-[#8C292B] text-[#F5EBDD] text-sm font-semibold hover:bg-[#39271E] active:scale-[0.98] m3-surface-transition cursor-pointer shadow-md"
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
                            <h3 className="text-sm sm:text-base font-semibold text-[#39271E] truncate">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[#39271E]/65 tabular-nums">
                              {product.priceLabel}{product.demoPrice && ' · Ilustrativo'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Remover ${product.name}`}
                            className="inline-flex items-center gap-1 min-h-[44px] px-2.5 rounded-full border border-[#39271E]/15 text-[11px] font-medium text-[#39271E]/75 hover:border-[#8C292B] hover:text-[#8C292B] transition-colors cursor-pointer shrink-0"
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
                              className="w-11 h-11 flex items-center justify-center text-[#39271E] hover:text-[#8C292B] active:scale-95 cursor-pointer"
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
                              className="w-11 h-11 flex items-center justify-center text-[#39271E] hover:text-[#8C292B] active:scale-95 cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#39271E] tabular-nums">
                            {hasFixedPrice(product)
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
            {items.length > 0 && (
              <div className="px-5 sm:px-6 pt-3.5 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#39271E]/15 bg-[#EFE2CF]/75 space-y-2.5">
                <label htmlFor="cart-notes" className="block text-xs font-semibold">
                  Observações (opcional)
                </label>
                <input
                  id="cart-notes"
                  type="text"
                  value={notes}
                  maxLength={250}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Ex.: prefiro retirar na loja"
                  className="w-full min-h-11 rounded-xl border border-[#39271E]/25 bg-[#F5EBDD] px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm text-[#39271E]/80">
                    {items.some(i => i.product.demoPrice) ? 'Subtotal ilustrativo' : hasPendingPrices ? 'Subtotal dos itens com preço' : 'Subtotal estimado'}
                  </span>
                  <span className="tracking-tight text-xl font-bold tabular-nums whitespace-nowrap">
                    {subtotal > 0 ? formatBRL(subtotal) : 'A confirmar'}
                  </span>
                </div>
                <p id="cart-whatsapp-help" className="text-xs leading-relaxed text-[#39271E]/80">
                  {hasPendingPrices ? 'Alguns preços dependem de confirmação. ' : ''}
                  Revise e envie a mensagem no WhatsApp. A loja confirma o valor final e a entrega.
                </p>
                <a
                  href={orderHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-describedby="cart-whatsapp-help"
                  className="w-full min-h-[48px] flex items-center justify-center py-3 px-4 rounded-full brand-brush brand-compact bg-[#8C292B] text-[#F5EBDD] hover:bg-[#39271E] active:scale-[0.98] transition-all font-semibold text-sm shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C292B]"
                >
                  Continuar no WhatsApp →
                </a>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
