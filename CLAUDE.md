# CLAUDE.md: Site André Pacheco Advocacia

Contexto completo do projeto até 29/11/2026, para continuar exatamente de onde paramos.
Dono do projeto: **Matheus Rodrigues** (designer UX/UI freelancer). Cliente final: **André Pacheco**, advogado de Direito Canábico em Brasília (diretor jurídico da ABRAPANGO).
Idioma de trabalho: português do Brasil. Respostas curtas e diretas.

---

## 1. Estado atual

- **Site no ar:** https://projeto-adv-ma-onheiro.vercel.app (produção). Alias do time: https://projeto-adv-ma-onheiro-matheus-rodrigues1.vercel.app
- **Repositório:** https://github.com/matheusdsgn-bot/Projeto-Adv-Ma-onheiro (branch `main`)
- **Último deploy:** `dpl_9FoowBETHAzQJGRqqL9icmyBk4d3`, commit `7222e0b` ("Corrige o Instagram para @andrepacheco.adv"), estado READY
- **Guia de estilos:**
  - Documento (Claude Docs): https://claude.ai/artifact/MKB5e74sfNqe9P7j19k21X
  - No Figma: página **"Guia de estilos"** do mesmo arquivo, frame "Guia de estilos - André Pacheco Advocacia" (1600 × 9608 px)

### Histórico de commits
| Commit | O que fez |
| --- | --- |
| 49cb527 | Site completo a partir do Figma (HTML/CSS/JS puro) |
| 50c7e11 | Corrige camadas das fotos de fundo (overlay sumia), hero em telas > 1440 px, alinhamento do rodapé |
| 370b9f1 | Escurece o fundo do passo a passo no mobile |
| 90d1c02 | Mobile: enquadra a foto do "Quem sou" no André (`object-position: 78% top`) |
| 7222e0b | Instagram corrigido para @andrepacheco.adv |

---

## 2. Stack e estrutura

Site estático, **sem framework e sem dependências**. Um único arquivo.

```
index.html              # o site inteiro: <style> e <script> embutidos
assets.json             # nome-do-arquivo -> URL temporária do Figma (38 imagens/ícones)
scripts/fetch-assets.mjs# build da Vercel: copia index.html para public/ e baixa as imagens
vercel.json             # buildCommand, outputDirectory "public", cleanUrls, cache de /assets
README.md
CLAUDE.md               # este arquivo
```

- **Build (Vercel):** `node scripts/fetch-assets.mjs` → saída em `public/`. Install command: `echo skip`. Framework: nenhum.
- Se a pasta `assets/` existir no repositório com `hero-portrait.png`, o script só copia. Se não existir, baixa tudo das URLs do `assets.json`.
- **Rodar localmente:** `node scripts/fetch-assets.mjs && npx serve public` (precisa de acesso a figma.com enquanto as imagens não estiverem commitadas).

### ⚠️ Pendência crítica: imagens
As URLs em `assets.json` são do MCP do Figma e **expiram ~7 dias depois de 28/11/2026, por volta de 05/12/2026**. O site publicado continua funcionando, porque as imagens ficam no deploy. Mas **qualquer build novo depois disso quebra**.
**Primeira tarefa no Claude Code:** baixar as 38 imagens para `assets/` e commitar. Se as URLs já tiverem expirado, exporte de novo do Figma (pelo MCP `download_assets`/`get_design_context`, ou manualmente) com os mesmos nomes de arquivo do `assets.json`.

### Deploy
- Vercel: time `matheus-rodrigues1` (teamId `team_Qf01XcEIvgfQ5TYAhyQVoBHB`), projeto `projeto-adv-ma-onheiro` (`prj_fWe2jr4f39pzpgJIBP46Az52USkv`), conta `matheusdsgn-bot` / matheus.dsgn@gmail.com.
- **O app da Vercel NÃO está instalado no GitHub**, então push não gera deploy sozinho. Opções:
  1. Instalar https://github.com/apps/vercel e ligar o repositório ao projeto (recomendado).
  2. Usar `vercel --prod` (CLI) na pasta do repositório.
- Até hoje todo deploy foi feito por API, com os arquivos enviados inline.

---

## 3. Fonte de verdade: Figma

- **Arquivo:** "André Pacheco Adv" (antigo nome "Finn Runapedra"), fileKey `O6mDBGmvri0zSv3ldmnKyH`
  - Design: https://www.figma.com/design/O6mDBGmvri0zSv3ldmnKyH/Finn-Runapedra?node-id=736-18
  - Protótipo: https://www.figma.com/proto/O6mDBGmvri0zSv3ldmnKyH/Finn-Runapedra?node-id=736-19&page-id=736%3A18
- **Página "Site final"** (`736:18`):
  - Frame **Desktop** `736:19`: 1440 × 14.073
  - Frame **Mobile** `736:618`: 402 × 13.954
  - Nota no canvas: "Perguntar se o André já tem um servidor" (hospedagem final ainda não definida)
- **Página "Guia de estilos":** criada por nós, ver §1.
- **Acesso:** a conta do MCP do Figma precisou de permissão de edição no arquivo. A conta é do plano **Starter**, e o limite de chamadas do MCP **foi atingido** em 28/11. Por isso o guia no Figma foi criado colando SVG pelo navegador.
- **Variáveis no arquivo:** só 2 efeitos ("Sombra cards" e "Sombra Vidro"). Cores e fontes não são variáveis. Também existem os estilos "Sombra título" e "Sombra AZUL", que não são usados no site final.

### IDs das seções (Desktop `736:19`)
| Seção | Node | y | Altura |
| --- | --- | --- | --- |
| 1. Hero banner (inclui top bar + menu) | 736:255 | 0 | 934 |
| 2. Cenário no Brasil hoje | 736:334 | 934 | 588 |
| Frame 261 (3. Formas de acesso + 5. Dores) | 736:343 | 1522 | 802 + 589 |
| Group 482794 (6. Benefícios do HC) | 736:418 | 2913 | 922 |
| 7. Quem sou | 736:236 | 3835 | 501 |
| Group 482796 (8. Serviços) | 736:462 | 4336 | 967 |
| Group 482797 (9. Como funciona o atendimento) | 736:562 | 5303 | 1084 |
| 10. Atuação ética | 736:196 | 6383 | 593 |
| 11. O que falam sobre mim | 736:149 | 6976 | 556 |
| 12. CTA final | 736:136 | 7532 | 400 |
| 13. Perguntas frequentes | 736:43 | 7932 | 1299 |
| 14. Footer | 736:20 | 11147 | 500 |

Existem retângulos soltos em y ≈ 10943–11970 (`736:313`–`736:321`), possivelmente o rascunho de um formulário. Eles foram ignorados.

### IDs das seções (Mobile `736:618`)
| Seção | Node | Altura |
| --- | --- | --- |
| Top bar | 736:1000 | 58 |
| 1. Hero | 736:981 | 717 |
| 2. Cenário | 736:971 | 822 |
| 3. Formas de acesso | 736:924 | 1572 |
| 4. Associações (**só existe no Mobile**) | 736:907 | 265 |
| 5. Dores | 736:873 | 975 |
| 6. Benefícios do HC | 736:837 | 1113 |
| 7. Quem sou | 736:820 | 700 |
| 8. Serviços (Group 482782) | 736:1007 | 1466 |
| 9. Atendimento | 736:767 | 1592 |
| 10. Ética | 736:730 | 1068 |
| 11. Depoimentos | 736:634 | 440 |
| 12. CTA | 736:671 | 564 |
| 13. FAQ | 736:684 | 939 |
| 14. Footer | 736:619 | 500 |

Do Mobile li em detalhe só Top bar, Hero e Associações. Das outras seções tenho estrutura e medidas pela metadata, mas não o código, porque o limite do MCP acabou. O layout mobile implementado é responsivo e baseado nessas medidas.

### Comentários abertos no Figma (páginas antigas)
- "Adicionar botão flutuante Whatsapp" → **feito**
- "Ajustar menu depois" → **feito** (menu mobile funcional)
- "Melhorar esse layout", "Ajustar texto(s) conforme (o) documento", "Rever textos de destaque da atuação do profissional", "Pensar em um breve descritivo para cada um destes benefícios", "Descrever atuação e história das associações", "Pode ser o subtítulo do Hero" → **pendentes**. Dependem do documento de textos do cliente, que não recebemos.

---

## 4. Regras de negócio (pedidas pelo Matheus)

- **Número único em todo o site:** WhatsApp/telefone **(61) 9 8220-9068** → `5561982209068`. Se aparecer qualquer outro número, troque por esse. O Figma tinha (61) 9 9965-7196 no topo e (61) 9 8524-2154 no rodapé; os dois já foram substituídos.
- **Todo botão de CTA abre o WhatsApp** (`.js-wpp`) com a mensagem automática conforme o horário de quem clica:
  `Olá, bom dia|boa tarde|boa noite! Gostaria de fazer um orçamento.` (antes das 12h, bom dia; até as 18h, boa tarde; depois, boa noite). O link é recalculado no clique. A constante `WPP_NUMERO` fica no `<script>` do fim do `index.html`.
- **Instagram:** https://www.instagram.com/andrepacheco.adv/ (@andrepacheco.adv)
- Precisa ter: hovers, efeitos de transição e sobreposição, links funcionando, botões funcionais, responsivo para mobile e navegação fácil em qualquer plataforma. Tudo isso já está implementado.
- **E-mail:** usar link `mailto:` quando o cliente informar um endereço. Ainda não temos.

---

## 5. Design tokens (em `:root` no index.html)

### Cores
| Token CSS | Hex | Uso |
| --- | --- | --- |
| `--verde` | #1F311B | primária: top bar, hero, cards de formas/ética, CTA, rodapé, títulos |
| `--verde-2` | #1D2D1A | fundo do Quem sou, botão escuro |
| `--verde-3` | #194139 | camada dos depoimentos, gradiente do hero |
| `--verde-claro` | #65965A | borda/gradiente dos ícones de serviço |
| `--dourado` | #C59A4B | botões, marcadores, números dos passos, base dos cards de dor |
| `--dourado-claro` | #FFCA68 | palavras destacadas (Cannabis, Direito Canábico, ABRAPANGO, Habeas Corpus Preventivo) |
| `--dourado-texto` | #8D6D34 | perguntas do FAQ, círculo dos ícones de ética |
| `--creme` | #F6F5F0 | fundos (Cenário, HC, Serviços, Ética) |
| `--off` | #FFFFF7 | texto sobre verde |
| `--cinza` | #F5F5F5 | cards de dor |
| `--texto` | #262628 | texto |
| (fixo) | #25D366 | botão flutuante do WhatsApp |

Transparências: vidro dos passos rgba(255,255,255,.2) + blur 8 + borda branca; vidro dos depoimentos rgba(22,91,0,.15); caixa de destaque branco 10%; chips #FFFFF7 a 10%; multiply verde 70% no Atendimento e 20% em Dores.
Gradientes: hero #1F311B → transparente; ícone de serviço 225° #1F311B → #65965A.
**Contraste:** branco sobre #C59A4B dá **2,6:1 e reprova WCAG**. Sugestão: texto #1F311B (5,4:1) ou dourado ≈ #A77D33. Ainda não foi aplicado, aguarda decisão do Matheus.

### Tipografia (Google Fonts: Inter 400–800, Lato 400/700, Libre Baskerville 400/700)
- Títulos: Libre Baskerville. H1 40/48 (no Figma é SemiBold, que não existe no Google Fonts; usamos 700). H2 40 Bold ou Regular conforme a seção, ou 32/38,4. Mobile: 24/28,8, e no código os H2 caem para 28 px em ≤ 900 px.
- Texto: Inter 16/24, 14/21; lead 20/30.
- Botões: Lato Bold 20/24 (desktop) e 16/24 (mobile); botão do menu em Inter Bold 16.
- Marca: **Geomanist** (paga, não carregada). Fallback Inter. O logo do menu é SVG (`logo-nav.svg`).
- O Figma também usa IBM Plex Sans (chips) e JetBrains Mono (4º depoimento); no site foram substituídas por Inter.

### Espaços, raios e sombras
- Container `--wrap: 1224px` (margens de 108 em 1440); mobile 24 px de margem (largura útil 354 em 402).
- Espaços em múltiplos de 8; seções com 72–80 px no desktop e 40–48 px no mobile; gaps de 40 (desktop) e 24 (mobile).
- Raios: 6 (dor), 8 (cards), 16 (benefício, depoimento, destaque), 24 (passos), 40 (imagem do HC), 200/pill (botões, menu, chips).
- `--sombra`: 0 4px 8px rgba(0,0,0,.1) ("Sombra cards"). "Sombra Vidro": 0 0 16px rgba(0,0,0,.6), usada como text-shadow nos passos.

### Breakpoints do código
- `≤ 1200px`: grids reduzem (formas 2×236, dores 2 colunas, rodapé em frações).
- `≤ 900px`: layout mobile. Top bar some, header sticky verde com hambúrguer, fotos no topo de cada seção, tudo em uma coluna, `.so-mobile` aparece (Associações).
- `≥ 901px`: hero com `--il` para não cortar a foto em telas > 1440.
- `prefers-reduced-motion` e `hover: none` respeitados.

---

## 6. Seções implementadas (ordem do index.html)

1. **Top bar** (desktop): telefone (tel:+5561982209068), endereço "Asa Sul, Edifício Central Build", ícone do Instagram. Facebook, YouTube e e-mail foram retirados por não terem URL.
2. **Header/menu:** pílula branca 1224 × 88 sobre o hero; links âncora #quem-sou #servicos #atendimento #contato; botão "Agendar consultoria". Fica fixo e translúcido depois de 140 px de rolagem. No mobile vira barra verde de 58 px com gaveta.
3. **Hero:** foto `hero-portrait.png`, selo + nome, H1 "Acesso legal ao tratamento com *Cannabis*…", subtítulo "…como o que ela é: **saúde.**", CTA "Entender o meu caso".
4. **Cenário no Brasil hoje:** "Regulação da cannabis medicinal: o que diz a lei", 3 parágrafos, foto `cenario.png` à direita.
5. **Formas de acesso legal:** 4 cards (Farmácias, Importação, Associações, Auto cultivo) + CTA.
6. **Associações** (`.so-mobile`): logos Abrapango, Flor da Vida, Santa Cannabis, Apepi.
7. **Dores:** "Você não está sozinho nessa jornada.", 4 cards e a caixa de destaque do Habeas Corpus Preventivo.
8. **Benefícios do HC:** 3 cards (Continuidade terapêutica, Redução real de custos, Blindagem jurídica do cultivo) + CTA escuro.
9. **Quem sou** (#quem-sou): bio do André, chips (Atendimento humanizado, Anos de experiência, Segurança Jurídica Real).
10. **Serviços** (#servicos): 4 cards (Situação urgente, Garantir meu cultivo, Análise do meu caso, Acompanhamento jurídico) + checklist + CTA escuro.
11. **Como funciona o atendimento** (#atendimento): 5 passos em vidro + CTA.
12. **Atuação ética:** 3 cards de valor.
13. **Depoimentos:** `<section class="depo" hidden>` **vazia e oculta**. O Figma só tem Lorem ipsum e fotos de banco; não publicar depoimento falso.
14. **CTA final:** "Dê o próximo passo com segurança jurídica" + "Agendar consultoria".
15. **FAQ:** `<details>` com **apenas "O que é cannabis medicinal?"**. As outras 11 perguntas estão num comentário HTML, aguardando as respostas do cliente.
16. **Rodapé** (#contato): marca, links, Contato (WhatsApp, Instagram, endereço), Links (abrapango.ong). LinkedIn e Políticas de privacidade foram retirados por não terem URL.
17. **Botão flutuante do WhatsApp** (60 px, com pulso).

### Efeitos implementados
- Botões sobem 2 px, ganham sombra colorida e brilho; foco com contorno de 3 px #FFCA68; ao clicar, escala 0,98.
- Menu com sublinhado dourado animado.
- Cards de forma: sobem 6 px, foto com zoom de 8%, camada verde a 25% e título deslizando.
- Cards de serviço, dor e valor sobem; benefício desliza e o ícone gira; passo desliza e o vidro fica mais opaco.
- FAQ com rotação do ícone e fade da resposta.
- Entrada ao rolar (`.revela` + IntersectionObserver, em cascata).
- Pulso no WhatsApp.

---

## 7. Pendências (por prioridade)

1. **Commitar as imagens em `/assets`** antes de ~05/12/2026 (ver §2).
2. **Instalar o app da Vercel no GitHub** para ter deploy automático.
3. **Conteúdo que o cliente precisa enviar:** e-mail; URLs de LinkedIn, Facebook e YouTube; página de Política de privacidade; número de "Anos de experiência"; 11 respostas do FAQ; depoimentos reais com autorização; textos do "documento" citado nos comentários; decidir se Associações entra no desktop.
4. **Decisão de design:** contraste dos botões dourados (ver §5).
5. **Hospedagem/domínio final:** "Perguntar se o André já tem um servidor". Hoje está só em *.vercel.app.
6. **Figma:** transformar os grupos do guia em componentes com variantes e criar variáveis de cor e texto. Pode ser via MCP `use_figma`, quando o limite do plano voltar, ou pelo navegador.
7. Correções de texto do Figma já feitas no site: "canabis" → "cannabis"; apóstrofo solto em Ética removido; "Passo à passo" → "Passo a passo".

---

## 8. Ambiente e limites encontrados (sessão anterior)

- A sessão anterior rodou num sandbox com rede restrita: figma.com, openrouter.ai e vercel.app bloqueados no shell. As imagens foram baixadas **no build da Vercel**, não localmente.
- A automação no GitHub Actions para baixar as imagens e commitar foi **bloqueada pelo classificador de permissões** e não foi criada. Só faça isso com autorização explícita do Matheus.
- Skill **/Jev** do Matheus: o modelo `typesafe/jev-1.14` na OpenRouter decide e o Claude executa. A OpenRouter estava bloqueada, então todas as decisões foram do Claude, com custo zero. A chave da API fica dentro da skill e nunca deve ir para arquivos ou commits.
- O Figma MCP exige assento com edição no arquivo. A conta matheus.ra.maia@foton.la só tinha View; o acesso foi liberado depois. O limite do plano Starter acabou em 28/11.

## 9. Convenções para continuar

- Manter **HTML/CSS/JS puro em um arquivo**. Não adicionar framework nem Tailwind sem pedido.
- Textos em pt-BR; não inventar conteúdo jurídico, de saúde ou depoimentos. Seção sem texto real fica oculta.
- Commits em português, descritivos. Depois de mudar o site, publicar e conferir no navegador (desktop e 390 px).
- Ao alterar contatos, conferir que **todos** os `.js-wpp` e textos usam o número único.
