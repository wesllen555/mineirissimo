import assert from 'node:assert/strict';
import test from 'node:test';
import { buildWhatsAppOrderLink, summarizeOrder } from '../src/utils/whatsappOrder.ts';

const shop = 'https://wa.me/5500000000000';
const tradicional = { name: 'Tradicional Mineiro', price: 31, priceLabel: 'R$ 31,00' };
const reino = { name: 'Queijo do Reino', price: 0, priceLabel: 'Confirmar no WhatsApp' };
const pizza = { name: 'Pizza', price: 19.90, priceLabel: 'a partir de R$ 19,90' };
const normalize = (value) => value.replace(/\s+/g, ' ');

test('soma quantidades e valores fixos', () => {
  assert.deepEqual(summarizeOrder([{ product: tradicional, quantity: 2 }]), {
    subtotal: 62, hasPendingPrices: false,
  });
  const link = new URL(buildWhatsAppOrderLink(shop, [{ product: tradicional, quantity: 2 }]));
  assert.equal(link.origin + link.pathname, shop);
  const text = normalize(link.searchParams.get('text'));
  assert.match(text, /2 × Tradicional Mineiro \(R\$ 62,00\)/u);
  assert.match(text, /Subtotal estimado: R\$ 62,00/u);
});

test('preços a consultar e preços “a partir de” não entram no subtotal', () => {
  const items = [
    { product: tradicional, quantity: 1 },
    { product: reino, quantity: 3 },
    { product: pizza, quantity: 2 },
  ];
  assert.deepEqual(summarizeOrder(items), { subtotal: 31, hasPendingPrices: true });
  const text = normalize(new URL(buildWhatsAppOrderLink(shop, items, 'Pizza: muçarela & retirada às 17h?')).searchParams.get('text'));
  assert.match(text, /3 × Queijo do Reino \(valor a confirmar\)/u);
  assert.match(text, /2 × Pizza \(valor a confirmar\)/u);
  assert.match(text, /Subtotal dos itens com preço informado: R\$ 31,00/u);
  assert.match(text, /muçarela & retirada às 17h\?/u);
});

test('uma cesta sem preço confirmado não produz total zero', () => {
  const items = [{ product: reino, quantity: 1 }];
  const text = new URL(buildWhatsAppOrderLink(shop, items)).searchParams.get('text');
  assert.match(text, /Valores a confirmar com a loja/u);
  assert.doesNotMatch(text, /R\$|Observações/u);
});

test('sinaliza valores ilustrativos no pedido e no subtotal', () => {
  const product = { ...reino, price: 36.9, priceLabel: 'R$ 36,90', demoPrice: true };
  const href = buildWhatsAppOrderLink(shop, [{product, quantity: 2}]);
  const text = normalize(new URL(href).searchParams.get('text'));
  assert.match(text, /preço ilustrativo/);
  assert.match(text, /Subtotal ilustrativo: R\$ 73,80/);
});

test('marca a origem do pedido para a loja contar os pedidos do site', () => {
  const text = new URL(buildWhatsAppOrderLink(shop, [{ product: tradicional, quantity: 1 }])).searchParams.get('text');
  assert.match(text, /Pedido montado pelo site/u);
});
