type OrderEntry = {
  product: { name: string; price: number; priceLabel: string; demoPrice?: boolean };
  quantity: number;
};

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function hasFixedPrice(product: OrderEntry['product']): boolean {
  return Number.isFinite(product.price) && product.price > 0
    && /^R\$\s*[\d.]+,\d{2}$/u.test(product.priceLabel.trim());
}

export function summarizeOrder(items: OrderEntry[]) {
  const subtotalCents = items.reduce((sum, { product, quantity }) =>
    sum + (hasFixedPrice(product) ? Math.round(product.price * 100) * quantity : 0), 0);
  return {
    subtotal: subtotalCents / 100,
    hasPendingPrices: items.some(({ product }) => !hasFixedPrice(product)),
  };
}

export function buildWhatsAppOrderLink(shopUrl: string, items: OrderEntry[], notes = ''): string {
  const { subtotal, hasPendingPrices } = summarizeOrder(items);
  const lines = [
    'Oi, Mineiríssimo! Quero confirmar este pedido:',
    '',
    ...items.map(({ product, quantity }) =>
      `• ${quantity} × ${product.name} (${hasFixedPrice(product)
        ? formatBRL(Math.round(product.price * 100) * quantity / 100)
        : 'valor a confirmar'})${product.demoPrice ? ' — preço ilustrativo' : ''}`),
    '',
    ...(items.some(i => i.product.demoPrice)
      ? ['Subtotal ilustrativo: ' + formatBRL(subtotal) + ' (sem entrega). Confirmar preços com a loja.']
      : subtotalCopy(subtotal, hasPendingPrices)),
    ...(notes.trim() ? ['', `Observações: ${notes.trim().slice(0, 250)}`] : []),
    '',
    'Podem confirmar a disponibilidade, o valor final e as opções de retirada ou entrega?',
    '',
    '(Pedido montado pelo site)',
  ];
  const url = new URL(shopUrl);
  url.searchParams.set('text', lines.join('\n'));
  return url.toString();
}

function subtotalCopy(subtotal: number, hasPendingPrices: boolean): string[] {
  if (subtotal <= 0) return ['Valores a confirmar com a loja.'];
  return hasPendingPrices
    ? [`Subtotal dos itens com preço informado: ${formatBRL(subtotal)}.`,
       'Há itens com valor a confirmar. Entrega não incluída.']
    : [`Subtotal estimado: ${formatBRL(subtotal)} (sem entrega).`];
}
