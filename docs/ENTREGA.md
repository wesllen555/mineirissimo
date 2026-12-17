# Entrega do site Mineiríssimo

Endereço atual: https://wesllen555.github.io/mineirissimo/
O site é publicado sozinho a cada push na `main` (GitHub Actions → Pages).

## Antes de entregar ao cliente (confirmar com a loja)
- [ ] Preços cravados no cardápio (confirmar com o dono): Tradicional R$ 31,00; Coalho R$ 33,90*; Romeu e Julieta R$ 34,90*; Empanado R$ 34,90*; Gostozim R$ 29,90*; Com Fibras R$ 32,90*; Zero Lactose R$ 33,90*; Coxinha de Pão de Queijo R$ 34,90; Crostata R$ 29,90; Baguete R$ 26,50*; Pizza muçarela R$ 19,90; Pizza calabresa R$ 22,90. Combos: Café a dois R$ 54,90, Mesa cheia R$ 72,90, Para o freezer R$ 83,00. (*) preço novo sugerido em 17/12, marcado `precoProposto` no menu.json.
- [ ] WhatsApp (81) 9.9627-2423 é o número que recebe pedidos.
- [ ] Horários: seg 9h–18h, ter a sex 9h–19h, sáb 9h–13h.
- [ ] Domínio: se o cliente usar mineirissimorecife.com.br, trocar a URL em `index.html` (og:url, og:image, canonical e JSON-LD) e em `vite.config.ts` (`base`).

## Como medir os pedidos do site
Toda mensagem de pedido montada no carrinho termina com "(Pedido montado pelo site)". A loja conta essas mensagens no WhatsApp.

## Rodar e testar
```
bun install
bun run dev        # http://localhost:3000
bun run build
node --test tests/*.test.mjs
```
