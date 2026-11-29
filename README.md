# André Pacheco Advocacia: site

Landing page estática (HTML + CSS + JS puro) criada a partir do design do Figma *Finn Runapedra*.

- `index.html`: o site inteiro (estilos e scripts embutidos)
- `assets/`: imagens e ícones exportados do Figma
- `scripts/fetch-assets.mjs`: build da Vercel. Copia o site para `public/` e, se `assets/` ainda não existir, baixa as imagens das URLs em `assets.json`
- `vercel.json`: configuração de build e cache

WhatsApp: número e mensagem automática ficam no `<script>` do fim do `index.html` (`WPP_NUMERO`).
