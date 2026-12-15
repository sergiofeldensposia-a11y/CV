<!--
Fonte dos tokens (copiados, não reconstruídos):
  GetDesign.md Airbnb — https://getdesign.md/airbnb/design-md
  YAML canônico — https://cdn.jsdelivr.net/npm/getdesign@0.6.25/templates/airbnb.md
Supabase (aberto no navegador; NÃO é a paleta deste painel):
  GetDesign.md Supabase — https://getdesign.md/supabase/design-md
  Uso previsto: conexão de dados depois (fictício agora; sem credenciais = sem backend live).
Cereal é proprietária — usar DM Sans como substituto aberto.
-->

# Prompt — Dashboard interativo de vendas e logística

Cole este bloco inteiro no Composer (Cursor). O agente deve **executar** o pedido e entregar um único arquivo HTML, não apenas descrever a solução.

---

## Contexto

Você é um engenheiro de interface sênior e um especialista em visualização de dados. Está construindo um painel interno para um leitor que atua em **vendas** ou **logística** e precisa enxergar **todas as movimentações** em um só lugar: entradas, saídas, status de entrega, região e o que exige decisão agora.

Os dados podem ser **inteiramente fictícios**, desde que sejam coerentes (SKUs, valores em R$, prazos, regiões brasileiras, transportadoras, centros de distribuição). O painel é de uso interno — tom profissional, claro e direto, sem jargão de marketing.

Autor do projeto: **Sérgio Roberto Feldens**, estudante de pós-graduação em **estratégia e desenvolvimento de soluções em IA** (IA Buildir / Anhanguera). Trate isso como crédito discreto no rodapé ou no cabeçalho (uma linha), não como marca da interface.

Nome sugerido do produto no painel: **Central de movimentações**. Empresa fictícia à escolha (ex.: LogiVale, operação no Rio Grande do Sul e Sul do Brasil).

---

## Objetivo

Gerar **um único arquivo** `dashboard.html` (HTML + CSS + JavaScript no mesmo arquivo, sem build, sem framework, sem outros assets obrigatórios) com um dashboard **interativo** que permita:

1. **Filtrar** o universo de movimentações (entrada e saída, região, status, período, canal).
2. **Acompanhar entregas** (status, atraso, SLA, prioridade).
3. **Apoiar decisão**: KPIs, gráficos com rótulos, tabela detalhada e um bloco de **ações prioritárias** derivado dos dados filtrados.

O resultado deve parecer um produto interno polido, não um protótipo acadêmico. Motion, transições e efeito odômetro nos números são parte do pedido, não um extra.

---

## Regras

1. **Arquivo único.** Tudo em `dashboard.html`. CSS e JS inline. Sem React, Vue, jQuery, Chart.js, Tailwind CDN ou folhas externas — com uma exceção permitida: Google Fonts apenas para **DM Sans** (substituto aberto da Cereal). Ícones em SVG inline.
2. **Paleta obrigatória.** Use **somente** os tokens copiados do **GetDesign.md Airbnb** no bloco Design System. Instrua-se: *use a paleta com base neste design system*. Primary/Rausch `{colors.primary}` `#ff385c` é a única voltagem de marca (um CTA primário por vista). Não pinte fundos grandes de Rausch. Texto é `{colors.ink}` `#222222`, nunca preto puro. Não use Babu, Spruce, Hof-nomeado, gradiente magenta ou qualquer cor fora da lista YAML. Dataviz (entrada/saída/status) só com tokens da lista: ink, primary, error-text, legal-link, plus, muted, luxe.
3. **Idioma.** Interface 100% em **português brasileiro**. Sentence case. Tom interno: claro, específico, sem exclamação empilhada. Formalidade é menos crítica (é dashboard interno), mas a voz permanece profissional.
4. **Responsivo 100%.** Desktop (≥1128px), iPad (~744px) e iPhone (~375px). No telefone: filtros empilháveis, KPIs em coluna, gráficos em largura total, tabela com rolagem horizontal **ou** cartões. Alvos de toque ≥44px.
5. **Filtros em multi-seleção.** Tipo **entrada/saída** não pode ser um rádio de opção única. O usuário marca Entrada, Saída ou ambos (e nenhum = vazio, tratar como “mostrar nada” ou “mostrar todos” — escolha **mostrar todos** quando a seleção está vazia, e deixe isso explícito na UI). O mesmo padrão de **multi-select** vale para região e status. Período pode ser um seletor de intervalo (últimos 7 / 14 / 30 dias + personalizado se couber).
6. **Números com efeito odômetro.** KPIs (totais, valores, percentuais) animam na carga e **de novo** a cada recálculo de filtro: contagem crescente (count-up) com dígitos em estilo odômetro / rolling, `font-variant-numeric: tabular-nums`, valores em `pt-BR` (`1.234,56` e `R$`).
7. **Gráficos com rótulos de dados.** Pelo menos:
   - fluxo de movimentações no tempo (entrada vs. saída);
   - status de entrega (rosca / donut);
   - dados **por região** (barras horizontais ou equivalente).
   Cada série/fatia precisa de **label visível** (valor ou % no gráfico, não só legenda). Desenhe com SVG ou Canvas no próprio arquivo. Sem biblioteca externa de charts.
8. **Tabela de movimentações.** Dados fictícios suficientes (dezenas de linhas). Colunas mínimas: id, data, tipo (entrada/saída), origem/destino, região, status, valor, prioridade. Clique na linha abre **detalhe** (drawer ou painel). Destaque atrasos e prioridade alta.
9. **Ação prioritária.** Um módulo de decisão: 3–5 itens gerados a partir dos dados filtrados (ex.: entregas em atraso na Serra, entrada parada no CD, saída de alto valor aguardando). Cada item com impacto e CTA textual.
10. **Motion.** Transições de hover, abertura de dropdowns, entrada de cards (`cubic-bezier(0.2, 0, 0, 1)`), press `scale(0.96)` em botões, gráficos que desenham na entrada. Sem scroll-jacking e sem animações que atrapalhem a leitura.
11. **Acessibilidade básica.** `lang="pt-BR"`, contraste ink sobre canvas, foco visível (`0 0 0 2px #ffffff, 0 0 0 4px #222222`), `aria` em filtros e gráficos, teclado nos dropdowns.
12. **Não** use logo oficial da Airbnb, nem a fonte Cereal. Isto é um painel *inspirado* nos tokens, para um projeto de pós-graduação.

---

## Design System

Copiado de **GetDesign.md · Airbnb** (`https://getdesign.md/airbnb/design-md` e o YAML em `https://cdn.jsdelivr.net/npm/getdesign@0.6.25/templates/airbnb.md`). Cole estes tokens. **Não invente cores** (sem Babu, sem verde Spruce, sem gradiente de CTA). Cereal → DM Sans.

```yaml
---
version: alpha
name: Airbnb-design-analysis
colors:
  primary: "#ff385c"
  primary-active: "#e00b41"
  primary-disabled: "#ffd1da"
  primary-error-text: "#c13515"
  primary-error-text-hover: "#b32505"
  luxe: "#460479"
  plus: "#92174d"
  ink: "#222222"
  body: "#3f3f3f"
  muted: "#6a6a6a"
  muted-soft: "#929292"
  hairline: "#dddddd"
  hairline-soft: "#ebebeb"
  border-strong: "#c1c1c1"
  canvas: "#ffffff"
  surface-soft: "#f7f7f7"
  surface-card: "#ffffff"
  surface-strong: "#f2f2f2"
  on-primary: "#ffffff"
  on-dark: "#ffffff"
  legal-link: "#428bff"
  star-rating: "#222222"
  scrim: "#000000"
rounded:
  none: 0px
  xs: 4px
  sm: 8px
  md: 14px
  lg: 20px
  xl: 32px
  full: 9999px
spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  base: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 64px
---
```

```css
:root {
  --color-primary: #ff385c;
  --color-primary-active: #e00b41;
  --color-primary-disabled: #ffd1da;
  --color-error: #c13515;
  --color-error-hover: #b32505;
  --color-luxe: #460479;
  --color-plus: #92174d;
  --color-ink: #222222;
  --color-body: #3f3f3f;
  --color-muted: #6a6a6a;
  --color-muted-soft: #929292;
  --color-hairline: #dddddd;
  --color-hairline-soft: #ebebeb;
  --color-border-strong: #c1c1c1;
  --color-canvas: #ffffff;
  --color-surface-soft: #f7f7f7;
  --color-surface-strong: #f2f2f2;
  --color-on-primary: #ffffff;
  --color-legal-link: #428bff;
  --font-sans: 'DM Sans', Circular, -apple-system, system-ui, Roboto, 'Helvetica Neue', sans-serif;
  --rounded-sm: 8px;
  --rounded-md: 14px;
  --rounded-lg: 20px;
  --rounded-xl: 32px;
  --rounded-full: 9999px;
  --shadow-float: rgba(0, 0, 0, 0.02) 0 0 0 1px, rgba(0, 0, 0, 0.04) 0 2px 6px 0, rgba(0, 0, 0, 0.1) 0 4px 8px 0;
  --focus-ring: 0 0 0 2px #ffffff, 0 0 0 4px #222222;
  --header-h: 80px;
}
```

Botão primário: fundo `{colors.primary}` sólido (não gradiente), texto `{colors.on-primary}`, raio `{rounded.sm}` 8px, altura 48px; pressed `{colors.primary-active}`. Elevação: **um único** `--shadow-float` (cards em hover, busca, dropdowns). Breakpoints GetDesign: mobile < 744px, tablet 744–1128px, desktop 1128–1440px. Dataviz: saída = primary; entrada = ink; entregue = ink; em trânsito = legal-link; aguardando = muted; atraso = error; devolução = plus.

**Supabase (depois, dados — não paleta):** o arquivo GetDesign.md Supabase (`https://getdesign.md/supabase/design-md`) usa emerald `{colors.primary}` `#3ecf8e`, ink `#171717`, canvas `#ffffff`. Não aplique essa paleta neste dashboard. Use o Supabase só como caminho futuro para **conectar dados reais** no lugar dos fictícios, quando houver projeto e credenciais. Sem credenciais = manter o dataset local.

---

## Conteúdo mínimo da tela

- Cabeçalho com nome do painel, período ativo e crédito do estudante.
- Barra de filtros (multi-select de tipo, região, status; busca por id/cliente; limpar filtros).
- Faixa de KPIs (ex.: movimentações no período, valor de saídas, valor de entradas, % no prazo, entregas em atraso) com odômetro.
- Três gráficos com labels: fluxo, rosca de status, regiões.
- Painel **Detalhes / ação prioritária**.
- Tabela completa das movimentações filtradas, com ordenação simples.
- Rodapé curto.

---

## Iterações seguintes (para o estudante refinar no Composer)

Depois desta primeira versão, itere com pedidos curtos, de preferência **anexando um print** do ponto a complementar:

- Ajustar **dados por região** (novas UFs, clusters, ranking).
- Melhorar **rótulos dos gráficos** (posição, unidade, tooltips).
- Expandir **filtros multi-select** (transportadora, canal, prioridade).
- Pedir complementos visuais a partir de screenshots (“este card precisa de…”, “no iPhone o filtro cobre a tabela”).

**Mais à frente:** conectar o painel a uma base real (**Supabase**, paleta GetDesign emerald só se restilizar o produto de dados — não misturar com Airbnb neste arquivo); e **restilizar projetos anteriores** colando outro DESIGN.md do GetDesign (Apple, Binance, BMW, Airbnb).

---

Fim do prompt. Entregue `dashboard.html` pronto para abrir no navegador.
