# Entrega do site Mineiríssimo

Endereço atual: https://wesllen555.github.io/mineirissimo/
O site é publicado sozinho a cada push na `main` (GitHub Actions → Pages).

## Antes de entregar ao cliente (confirmar com a loja)
- [ ] Preços que aparecem no cardápio: Tradicional R$ 31,00; R$ 28,90; a partir de R$ 19,90; R$ 26,50; R$ 29,90; pizzas R$ 19,90 / 22,90 / 24,90. Os demais itens ficam "Confirmar no WhatsApp".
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
