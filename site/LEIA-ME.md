# Site publicado (versão v1-brasa)

Esta pasta é o que o GitHub Pages publica (veja .github/workflows/deploy.yml).
É HTML estático: não precisa de build.

- Cardápio e preços: `menu.json` (itens com `price: 0` aparecem como "Sob consulta").
- Loja, WhatsApp e horários: bloco `store` e `hours` em `menu.json`.
- Toda mensagem de pedido termina com "(Pedido montado pelo site)".

A versão anterior (React, pasta `src/`) continua no repositório. Para voltar a publicá-la,
troque `path: "site"` por `path: "dist"` no workflow e recoloque os passos do bun (install e build).

## Home em cenas (alma/v1-brasa.js)
- Cada cena é uma linha do vetor `W` (entrada e saída do texto no scroll). Trocas duram ~0,16 de scroll; o scroll sempre pousa no centro de uma cena (`pousar`, lista `stops`).
- Para mudar o tempo de rolagem por cena: `#trilha{height:calc(72svh*9.2 + 100svh)}` em `alma/extras.css` (72 = quanto rola por cena).
- Texto entrando: classe `.rev` no bloco, `.visto` ativa (scroll na home, aparecer na tela nas outras seções). Cabeçalhos são divididos em palavras por `alma/motion.js`; o título da capa já vem dividido no HTML para aparecer sem esperar JavaScript.
- Desempenho: scripts com `defer`, fontes pré-carregadas, `menu.json` pré-carregado, vapor (WebGL) só liga após a primeira interação.
