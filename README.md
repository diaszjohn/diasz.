# diasz. — Produtos digitais & UI/UX

Projeto web estático do estúdio/portfólio **diasz.**, desenvolvido por **John Alison Silva Dias** (Gestão da Tecnologia da Informação — Parnaíba-PI, atendimento remoto)[cite: 2, 3, 4].

## Visão geral

A proposta combina uma identidade visual escura com acentos em roxo/violeta e modo claro alternativo, abertura desenhada em `<canvas>` com `Path2D`, navegação inferior em vidro (`.glass-dock`) e uma página de orçamento centrada em um cartão 3D interativo com envio formatado para WhatsApp[cite: 2, 3, 4, 6].

## Estrutura do projeto

- `index.html` / `inicio.html` — Entrada, hero com assinatura, seções **Sobre** (`#sobre`) e **FAQ** (`#faq`), modais de privacidade/termos e barra inferior de navegação[cite: 2, 3, 4, 5].
- `projetos.html` — Vitrine de projetos (ex.: Morais e Massa, Lagunna Boutique, Future Energy Plus, Soares Engenharia)[cite: 2, 3].
- `orcamento.html` — Triagem interativa no verso do cartão 3D (tipo de projeto, prazo, nome/marca e prévia para WhatsApp)[cite: 2, 3, 4].
- `pos-venda.html` — Canais de suporte, ajustes, manutenção e evolução após a publicação[cite: 2, 3, 12].
- `css/style.css` — Tokens de tema (`data-theme="dark | light"`), fundo PCB, hero, dock, rodapé e estilos do cartão 3D[cite: 2, 3, 4, 6].
- `js/intro.js` — Animação inicial em `<canvas>` com controle por `sessionStorage` (`?intro` para forçar exibição; `Esc` ou clique para pular)[cite: 2, 3, 4].
- `js/card3d.js` — Inclinação, espessura, reflexo e giro frente/verso do cartão 3D (respeitando `prefers-reduced-motion`)[cite: 2, 3, 4].
- `js/script.js` / `js/app.js` — Alternância de tema, transições, `reveal`, modais e montagem da mensagem de orçamento[cite: 2, 3, 4, 13].
- `img/` — Marcas e monogramas (`diasz-light.png`, `d-light.png`, `d-dark.png`)[cite: 2, 3].

## Como executar localmente

Como o projeto é estático (HTML, CSS e JavaScript puro), basta servir a pasta raiz com um servidor local (por exemplo, Live Server no VS Code ou servidor HTTP estático) e abrir `inicio.html` (ou configurar `index.html` na raiz para evitar listagem de diretório)[cite: 3, 4, 5].

## Observações técnicas

- Prefira manter estilos compartilhados em uma base comum e isolar regras exclusivas (como o cartão 3D ou o dock) em camadas/arquivos dedicados quando modularizar[cite: 6, 9].
- Garanta que `sessionStorage` na abertura só bloqueie reexibições conforme a regra desejada (`seen && !force`) e que template literals no JS estejam íntegros antes de publicar[cite: 2, 4, 5, 13].
