import { useRef, useState } from 'react';
import { ChevronRight, Minus, Plus, ShoppingBag, Wind, Flame, X } from 'lucide-react';
import { motion } from 'motion/react';
import { MENU_PRODUCTS, PIZZA, PIZZA_OPTIONS, type ProductItem } from '../data/mineirissimoData';
import { formatBRL, summarizeOrder } from '../utils/whatsappOrder';
import type { CartEntry } from './CartDrawer';
import { KeyedProductImage } from './KeyedProductImage';

interface Props {
  items: CartEntry[];
  onAdd: (product: ProductItem) => void;
  onUpdate: (id: string, delta: number) => void;
}

const categories = ['Todos', 'Pães de queijo', 'Outros'] as const;

export function Catalog({items, onAdd, onUpdate}: Props) {
  const [filter, setFilter] = useState(0);
  const [selected, setSelected] = useState<ProductItem | null>(null);
  const [flavor, setFlavor] = useState<ProductItem | null>(null);
  const choice = selected === PIZZA ? flavor : selected;
  const dialog = useRef<HTMLDialogElement>(null);
  const products = MENU_PRODUCTS.filter(p => !filter || (p.category === 'pao-de-queijo' ? 1 : 2) === filter);

  function openDetails(product: ProductItem) {
    setFlavor(null);
    setSelected(product);
    dialog.current?.showModal();
  }

  function controls(p: ProductItem) {
    if (p === PIZZA) {
      return <button type="button" onClick={() => openDetails(p)} aria-label="Escolher sabor da pizza"
        className="brand-brush brand-compact bg-[#792222] text-white rounded-full px-3 text-xs font-semibold min-h-11 cursor-pointer">Sabores</button>;
    }
    const qty = items.find(i => i.product.id === p.id)?.quantity ?? 0;
    return (
      <div className="flex items-center rounded-full brand-brush brand-compact bg-[#792222] text-white shrink-0">
        {qty > 0 && <>
          <button type="button" className="grid place-items-center size-11 cursor-pointer" aria-label={'Diminuir quantidade de ' + p.name} onClick={() => onUpdate(p.id,-1)}><Minus size={17}/></button>
          <output className="text-sm font-semibold tabular-nums">{qty}</output>
        </>}
        <button type="button" aria-label={'Adicionar ao carrinho — ' + p.name} onClick={() => onAdd(p)}
          className="grid place-items-center size-11 cursor-pointer active:scale-90 transition-transform"><Plus size={19}/></button>
      </div>
    );
  }

  return <>
    <h2 className="brand-heading text-3xl sm:text-5xl">Cardápio</h2>
    <p className="hand-note menu-note">Qual vai ser o trem bão de hoje?</p>
    <div role="group" aria-label="Filtrar cardápio" className="flex gap-1.5 sm:gap-3 flex-wrap">
      {categories.map((label,i) => <button type="button" key={label} aria-pressed={filter === i}
        onClick={() => setFilter(i)}
        className="rounded-full min-h-11 px-3 sm:px-5 text-xs sm:text-sm font-semibold cursor-pointer border border-[#792222]/25 brand-choice aria-pressed:bg-[#792222] aria-pressed:text-white">{label}</button>)}
    </div>
    <ul className="grid lg:grid-cols-2 lg:gap-x-10">
      {products.map(p => (
        <motion.li key={p.id} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:0.18}}
          className="relative flex flex-col sm:flex-row sm:items-center sm:gap-3 border-t border-[#792222]/20 py-3">
          <button type="button" className="grid w-full min-w-0 text-left grid-cols-[min(28%,108px)_1fr] gap-3 items-center cursor-pointer group"
            onClick={() => openDetails(p)} aria-label={'Ver detalhes de ' + p.name}>
            <span className="rounded-2xl bg-[#EEDFCB] aspect-square grid place-items-center">
              <KeyedProductImage src={p.image} alt="" className="w-full aspect-square object-contain organic-shadow motion-safe:transition-transform group-hover:scale-105"/>
            </span>
            <span className="min-w-0">
              <strong className="font-semibold tracking-tight flex justify-between items-center text-base sm:text-xl leading-tight">{p.name}<ChevronRight size={16} className="shrink-0"/></strong>
              <span className="block text-xs sm:text-sm mt-1 text-[#543C32]">{p.unitInfo}</span>
              <span className="block mt-1 text-base font-bold tabular-nums text-[#792222]">{p.priceLabel.startsWith('Confirmar') ? 'Preço sob consulta' : p.priceLabel}{p.demoPrice && <small className="ml-2 text-xs font-normal">Ilustrativo</small>}</span>
            </span>
          </button>
          <div className="mt-1 sm:mt-0 flex justify-end sm:min-w-24">{controls(p)}</div>
        </motion.li>
      ))}
    </ul>
    <dialog ref={dialog} data-lenis-prevent aria-labelledby="product-title" onClose={() => setSelected(null)}
      className="fixed inset-x-0 top-auto bottom-0 m-auto mb-0 sm:my-auto sm:top-0 max-h-[88dvh] w-full max-w-lg rounded-t-[28px] sm:rounded-[28px] bg-[#F5EBDD] text-[#2A0F0D] backdrop:bg-black/50 overscroll-contain">
      {selected && <>
        <div className="sticky top-0 flex justify-between items-center bg-[#F5EBDD] px-5 pt-3 z-10">
          <h3 id="product-title" className="font-editorial text-2xl font-bold">{selected.name}</h3>
          <button className="grid place-items-center size-11 rounded-full bg-black/5 cursor-pointer shrink-0" aria-label="Fechar detalhes" onClick={() => dialog.current?.close()}><X size={18}/></button>
        </div>
        <div className="px-5 pb-5 space-y-4 text-sm">
          <KeyedProductImage src={selected.image} alt={selected.imageAlt} className="size-36 mx-auto object-contain organic-shadow"/>
          {selected === PIZZA ? (
            <fieldset>
              <legend className="font-semibold mb-2">Escolha o sabor</legend>
              {PIZZA_OPTIONS.map(option => (
                <label key={option.id} className="flex gap-3 min-h-12 items-center border-t border-[#792222]/15 cursor-pointer">
                  <input type="radio" name="flavor" className="size-5 accent-[#792222]" checked={option === flavor} onChange={() => setFlavor(option)} />
                  {option.shortName}<strong className="ml-auto">{option.priceLabel}</strong>
                </label>
              ))}
            </fieldset>
          ) : <p className="font-semibold">{selected.unitInfo}</p>}
          <p><strong className="block">{selected === PIZZA ? 'Base da pizza' : 'Ingredientes'}</strong>{selected.ingredients}</p>
          <p><strong className="flex gap-2"><Wind size={17}/>Air fryer</strong>{selected.prepAirFryer}</p>
          <p><strong className="flex gap-2"><Flame size={17}/>Forno</strong>{selected.prepForno}</p>
        </div>
        <div className="sticky bottom-0 bg-[#F5EBDD] border-t border-black/15 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] flex flex-wrap justify-between items-center gap-2">
          <strong className="text-[#792222]">{choice?.priceLabel ?? selected.priceLabel}{choice?.demoPrice && ' · Ilustrativo'}</strong>
          <button className="rounded-full brand-brush brand-compact bg-[#792222] text-white font-semibold text-sm px-5 min-h-12 cursor-pointer disabled:opacity-60" disabled={!choice} onClick={() => {if (choice) onAdd(choice); dialog.current?.close();}}>{choice ? 'Adicionar ao carrinho' : 'Escolha um sabor'}</button>
        </div>
      </>}
    </dialog>
  </>;
}

export function CartBar({items, onOpen}: {items: CartEntry[]; onOpen: () => void}) {
  const demo = items.some(i => i.product.demoPrice);
  const {subtotal,hasPendingPrices} = summarizeOrder(items);
  return <div className="fixed z-40 inset-x-0 bottom-0 px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] max-sm:bg-gradient-to-t from-[#F5EBDD] to-transparent pointer-events-none">
    <button type="button" onClick={onOpen} className="pointer-events-auto mx-auto flex w-full max-w-lg items-center gap-2 rounded-full px-5 min-h-14 brand-brush brand-compact bg-[#792222] text-white shadow-xl font-semibold text-sm cursor-pointer">
      <ShoppingBag size={18}/> Ver carrinho ({items.reduce((sum,i) => sum+i.quantity,0)})
      <span className="ml-auto">{hasPendingPrices ? 'A confirmar' : (demo ? 'Simulação ' : '') + formatBRL(subtotal)}</span><ChevronRight size={16}/>
    </button>
  </div>;
}
