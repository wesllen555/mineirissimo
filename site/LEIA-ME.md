# Site publicado (versão v1-brasa)

Esta pasta é o que o GitHub Pages publica (veja .github/workflows/deploy.yml).
É HTML estático: não precisa de build.

- Cardápio e preços: `menu.json` (itens com `price: 0` aparecem como "Sob consulta").
- Loja, WhatsApp e horários: bloco `store` e `hours` em `menu.json`.
- Toda mensagem de pedido termina com "(Pedido montado pelo site)".

A versão anterior (React, pasta `src/`) continua no repositório. Para voltar a publicá-la,
troque `path: "site"` por `path: "dist"` no workflow e recoloque os passos do bun (install e build).
