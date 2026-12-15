<!--
Fonte dos tokens: o arquivo GetDesign.md (Apple, Binance, BMW, Airbnb etc.)
não foi encontrado nesta máquina. O bloco Design System abaixo reconstrói a
paleta e os tokens inspirados no DLS público da Airbnb (Rausch, Hof, Foggy,
Babu, Arches, Bebe, Deco) a partir da superfície do produto e de referências
públicas de tokens CSS (--palette-rausch, --palette-hof etc.).
Não copiar a tipografia proprietária Airbnb Cereal — usar DM Sans como substituto.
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
2. **Paleta obrigatória.** Use **somente** as cores, raios, sombras, tipografia e motion do bloco **Design System** abaixo. Instrua-se: *use a paleta com base neste design system*. Rausch é a cor de ênfase (um CTA primário por vista, indicadores ativos, coração/alerta pontual). Não pinte fundos grandes de Rausch. Texto principal é Hof `#222222`, nunca preto puro. Links não são azuis.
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
11. **Acessibilidade básica.** `lang="pt-BR"`, contraste Hof sobre branco, foco visível com o anel do Design System, `aria` em filtros e gráficos, teclado nos dropdowns.
12. **Não** use logo oficial da Airbnb, nem a fonte Cereal. Isto é um painel *inspirado* nos tokens, para um projeto de pós-graduação.

---

## Design System

Tokens inspirados na Airbnb (DLS / superfície pública). Aplique como CSS custom properties em `:root` e **não invente cores fora desta lista** (tints da escala Rausch e cinzas nomeados abaixo são permitidos).

```css
:root {
  /* Marca — ruas e lugares do DLS */
  --palette-rausch: #FF385C;            /* marca, CTA, ênfase */
  --palette-rausch-dark: #DA1249;       /* pressed / hover forte */
  --palette-rausch-800: #A21039;        /* texto em fundo rosado */
  --palette-rausch-100: #FFF5F6;        /* aviso suave */
  --palette-product-rausch: #E00B41;
  --palette-gradient: linear-gradient(to right, #E61E4D 0%, #E31C5F 50%, #D70466 100%);

  --palette-hof: #222222;               /* texto e ícones primários */
  --palette-foggy: #6A6A6A;             /* texto secundário */
  --palette-white: #FFFFFF;
  --palette-grey-100: #F7F7F7;          /* superfície secundária, hover de linha */
  --palette-grey-200: #F2F2F2;
  --palette-bebe: #EBEBEB;              /* divisores */
  --palette-deco: #DDDDDD;              /* bordas */
  --palette-grey-500: #C1C1C1;
  --palette-bobo: #B0B0B0;

  --palette-babu: #008489;              /* info, entradas, links legado */
  --palette-plus: #92174D;
  --palette-arches: #C13515;            /* erro / atraso */
  --palette-arches-bg: #FFF8F6;
  --palette-spruce: #038026;            /* sucesso / entregue */
  --palette-spruce-bg: #E6F6E9;
  --palette-ondo: #E07912;              /* atenção */
  --palette-focus-line: #318CF7;

  /* Tipo — Cereal é proprietária; substituto aberto */
  --font-sans: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Roboto', 'Helvetica Neue', sans-serif;
  --fs-caption: 12px;
  --fs-body-sm: 14px;
  --fs-body: 16px;
  --fs-card: 16px;
  --fs-subtitle: 18px;
  --fs-section: 22px;
  --fs-title: 26px;
  --fs-page: 32px;
  --fw-book: 400;
  --fw-medium: 500;
  --fw-semibold: 600;

  /* Forma */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 32px;
  --radius-pill: 9999px;

  /* Elevação */
  --shadow-1: 0 0.75px 2px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.06);
  --shadow-2: 0 0.75px 4px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04);
  --shadow-3: 0 3px 10px rgba(0,0,0,0.15), 0 6px 30px rgba(0,0,0,0.05), 0 8px 36px rgba(0,0,0,0.2);
  --shadow-modal: 0 0 0 1px rgba(0,0,0,0.05), 0 14px 36px rgba(0,0,0,0.2);
  --shadow-brand: 0 2px 2px rgba(205,13,75,0.2);
  --focus-ring: 0 0 0 2px #FFFFFF, 0 0 0 4px #222222;

  /* Motion */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-enter: cubic-bezier(0.1, 0.9, 0.2, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
  --dur-press: 180ms;
  --dur-snappy: 290ms;
  --dur-standard: 450ms;

  --space: 8px;
}
```

Diretrizes rápidas de layout: grid de 8px; padding de página 24px no mobile e 40px no tablet/desktop; cards brancos com raio 12–16px; chips em pílula; botão primário com `--palette-gradient`, texto branco, raio 8px; botão secundário outline Hof; divisores 1px Bebe; botão pressionado `transform: scale(0.96)`.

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

**Mais à frente:** conectar o painel a uma base real (ex.: **Supabase**) no lugar dos dados fictícios; e **restilizar projetos anteriores** com o mesmo método GetDesign (tokens de marca colados no prompt, um arquivo HTML por entrega).

---

Fim do prompt. Entregue `dashboard.html` pronto para abrir no navegador.
