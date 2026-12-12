---
name: mineirissimo-premium
description: Use para desenvolver e revisar a experiência mobile, o cardápio, a identidade visual e os pedidos do Mineiríssimo Recife neste repositório.
---

Consulte docs/referencias-da-marca.md e src/data/mineirissimoData.ts. Preserve a assinatura original. No celular, mantenha logo à esquerda, carrinho e menu à direita. No desktop, centralize a marca. Mantenha os botões em vinho e o pão de queijo recortado, sem disco de cor atrás. Reserve o amarelo para a logo.

Priorize a leitura em 320, 390 e 430 px. Confira se o cabeçalho não cobre o conteúdo e se os alvos de toque têm pelo menos 44 px. Teste movimento reduzido, teclado, retorno do foco e a navegação até o cardápio. Preserve preços a confirmar. Verifique a mensagem gerada sem enviá-la.

Use imagens importadas e versionadas pelo Vite. Confira recortes e o caminho /mineirissimo/ no build. Execute bun run lint, bun run build e node --test tests/*.test.mjs. Para o teste em Chrome, instale as dependências em tests/browser com npm install --prefix tests/browser e rode node tests/browser/pedido.mjs.
