# 📋 Product Backlog — Portal dos Calouros UFSC

Backlog de produto do portal. Serve para priorizar o que construir primeiro e dar
visão do todo. Vive junto do [roadmap do README](../README.md#roadmap) — o roadmap
mostra as ondas (v0, v0.1…), este backlog detalha os itens.

- **Formato das histórias:** _Como **<persona>**, quero **<objetivo>**, para **<benefício>**._
- **Prioridade (MoSCoW):** 🔴 Must · 🟠 Should · 🟡 Could · ⚪ Won't (agora)
- **Estimativa (tamanho):** 🟢 P (pequeno) · 🟡 M (médio) · 🔴 G (grande)
- **Status:** ⬜ A fazer · 🚧 Em andamento · ✅ Feito

## Personas

| Persona | Quem é | Precisa de |
|---------|--------|-----------|
| **Calouro** | Recém-chegado ao CTC, perdido na burocracia | Informação confiável, rápida, no celular |
| **Veterano/contribuidor** | Aluno que quer ajudar a manter o portal | Editar fácil, sem saber programar |
| **Moderador** | Veterano de confiança que revisa conteúdo enviado | Ferramentas simples para aprovar/rejeitar sem precisar do banco |
| **Mantenedor** | Quem cuida do repositório/projeto | Estrutura organizada, revisão, qualidade |
| **Coordenação/servidor** | Setor oficial que quer divulgar dados | Um canal onde a informação certa apareça |

---

## Épicos

| # | Épico | Objetivo | Onda |
|---|-------|----------|------|
| E1 | Conteúdo essencial do CTC | Reunir as infos que o calouro mais busca | v0–v0.2 |
| E2 | Fichas por curso | Uma página por curso do CTC | v0.2 |
| E3 | Vida universitária | Atléticas, festas, perfis, histórias | v0.3 |
| E4 | Site/web app | Publicar o portal como site navegável | v1 |
| E5 | Contribuição e governança | Facilitar e revisar contribuições | contínuo |
| E6 | Confiabilidade e manutenção | Manter dados atualizados e corretos | contínuo |
| E7 | Expansão para outros centros | Replicar para CSE, CCS, CFH… | v2 |
| E8 | Plataforma Next.js 15 | App web full-stack Next.js 15 App Router na Vercel (ver [arquitetura](arquitetura.md)) | v1 ✅ |
| E9 | Avaliação de professores | Alunos avaliam professores/disciplinas (moderado) | futuro |
| E10 | Simulador de grade | Montar grade de horários (tipo MatrUFSC) | futuro |
| E11 | Blog + comentários | Conteúdo editorial e interação | futuro |
| E12 | Monetização por divulgação | Anúncios/parcerias claramente marcados | futuro |
| E13 | Autenticação e moderação | Login leve + painel de moderação para conteúdo dinâmico | v2 |
| E14 | Navegação por centro | Reestruturar header, home e rotas para hierarquia real por centro | v1.9 |

---

## Backlog priorizado

### E1 — Conteúdo essencial do CTC

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-01 | 🔴 Must | 🟡 M | ✅ | Como **calouro**, quero **os contatos das coordenações do meu curso**, para **resolver matrícula e burocracia**. |
| B-02 | 🔴 Must | 🟡 M | ✅ | Como **calouro**, quero **saber como usar o RU e a isenção**, para **comer barato desde o 1º dia**. |
| B-03 | 🔴 Must | 🟢 P | ✅ | Como **calouro**, quero **os links dos sistemas (CAGR, Moodle, e-mail)**, para **acessar minha vida acadêmica**. |
| B-04 | 🔴 Must | 🟢 P | ✅ | Como **calouro**, quero **as datas do calendário acadêmico**, para **não perder prazos**. |
| B-05 | 🟠 Should | 🟢 P | ✅ | Como **calouro**, quero **o mapa e endereços do campus**, para **me localizar no primeiro dia**. |
| B-06 | 🟠 Should | 🟢 P | ✅ | Como **calouro**, quero **as datas exatas de trancamento e ajuste** extraídas do PDF do calendário, para **planejar o semestre**. Extraído do PDF oficial 2026 (Res. 214/2025/CUn). |
| B-07 | 🟡 Could | 🟢 P | ✅ | Como **calouro**, quero **saber configurar o Wi‑Fi (eduroam) e o e-mail no celular**, para **usar a rede da UFSC**. Seção adicionada em `links-importantes.md` com config EAP-TTLS/PAP e tutoriais oficiais SeTIC. |
| B-52 | 🟠 Should | 🟡 M | ✅ | Como **calouro**, quero **um FAQ com as dúvidas mais frequentes** (matrícula, trancamento, DP, reprovação, CAA, bolsas), para **resolver sem precisar perguntar para ninguém**. `docs/faq.md` com 16 perguntas verificadas + página `/faq` no site + adicionado ao SLUG_MAP e sitemap. |
| B-53 | 🟡 Could | 🟡 M | ✅ | Como **calouro na primeira semana**, quero **um checklist passo a passo** (RU, IDUFSC, eduroam, Moodle, e-mail, CA), para **não esquecer nada essencial nos primeiros dias**. `docs/checklist-primeira-semana.md` + página `/checklist` + task list items estilizados no `prose-content`. |
| B-74 | 🟠 Should | 🟢 P | ✅ | Como **calouro**, quero **conhecer ferramentas da comunidade** (MyUFSC, MatrUFSC) que facilitam a vida acadêmica, para **usá-las desde a chegada**. (issue #47) **Sprint 17:** seção "Ferramentas da comunidade" em `docs/links-importantes.md` — **MatrUFSC** (`matrufsc.github.io`) e **MyUFSC** (`myufsc.vercel.app`, planeja semestres pelo histórico síntese; link confirmado pelo mantenedor), ambos marcados como não oficiais. |

### E2 — Fichas por curso

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-08 | 🟠 Should | 🔴 G | 🚧 | Como **calouro**, quero **uma ficha só do meu curso** (coordenação, CA, atlética, dicas), para **ter tudo num lugar**. **Estado agosto/2026 (pós-Sprint 28):** 112 fichas publicadas (todos os 13 centros). CTC ✅ · CCA ✅ · CSE ✅ · CCS ✅ (coordenadores Sprint 27) · CTJ ✅ (atlética/CA/EJ Sprint 26) · CTS ✅ (coordenadores/atlética/CA/EJ Sprint 26) · CCJ ✅ (coordenação Sprint 27) · CCB ✅ (coordenadora Daniela De Toni + EJ Simbiosis — Sprint 28) · CED ✅ (coordenadores dos 4 cursos + duração Pedagogia — Sprint 28) · CDS ✅ (CAEF Instagram — Sprint 28). CFH: coordenadores sistematicamente `~` (não publicados em fontes verificadas — padrão estabelecido Sprint 21). CFM: alguns campos `_A preencher_` (duração contraditória entre fontes). CCE: maioria completa; alguns campos de atendimento `_A preencher_`. **Sprint 29 (auditoria completa dos ~460 campos `_A preencher_`):** re-verificados todos os campos; preenchidos os localizáveis com fonte (coordenadores CFH — Geografia/História/Antropologia, com correção de nome desatualizado em Geografia; atlética AAAPsiU; e-mail Ciências Sociais; SEMAQUI/CCA; CALICO+CASIN; valor RU; salas Química/Meteorologia/Odontologia). Restante confirmado como estruturalmente bloqueado: coordenadores não publicados (CFH/CFM), e-mails anti-spam por imagem (CTJ/CCJ), atléticas/EJ inexistentes. **Limitação:** WebFetch bloqueado para `*.ufsc.br` na sessão — verificação via WebSearch. Dicas de veterano e "onde estudar" aguardam submissões reais (B-10, B-13 — bloqueados). |
| B-09 | 🟠 Should | 🟡 M | ✅ | Como **mantenedor**, quero **gerar as 13 fichas a partir do modelo**, para **padronizar o conteúdo**. |
| B-10 | 🟡 Could | 🟡 M | ⬜ | Como **veterano**, quero **adicionar dicas de veterano por disciplina** na ficha, para **ajudar quem chega**. |

### E3 — Vida universitária

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-11 | 🟠 Should | 🟡 M | ✅ | Como **calouro**, quero **saber as atléticas e festas do meu curso**, para **entrar na vida universitária**. 9 atléticas do CTC + festas tradicionais preenchidas. |
| B-12 | 🟡 Could | 🟢 P | ✅ | Como **calouro**, quero **os perfis oficiais e estudantis para seguir**, para **me manter informado**. PRAE/RU/CTC/PROAFE + CAs confirmados. |
| B-13 | 🟠 Should | 🟡 M | ⬜ | Como **calouro**, quero **ler histórias de veteranos**, para **me sentir menos perdido**. Bloqueado: nenhuma submissão real via `historia-veterano.yml` confirmada ainda; não entra no sprint sem ao menos 2 histórias reais aprovadas via PR. |
| B-14 | 🟡 Could | 🟡 M | ✅ | Como **veterano**, quero **um jeito simples de enviar minha história** (formulário/PR), para **contribuir**. Issue template `historia-veterano.yml` criado; link direto em `historias-e-feedbacks.md` e `CONTRIBUTING.md`. |

### E4 — Site/web app (substituído pela plataforma React + Python — ver E8)

> A abordagem "site estático gerado do Markdown" foi **substituída** pela
> arquitetura **React + Python** (ver [arquitetura.md](arquitetura.md)). Itens de
> valor abaixo continuam válidos e foram reaproveitados em E8.

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-15 | 🟠 Should | 🔴 G | ✅ | Como **calouro**, quero **um site navegável no celular**, para **consultar sem abrir o GitHub**. Coberto pela plataforma React (E8 / B-32 + B-33). |
| B-17 | 🟠 Should | 🟢 P | ✅ | Como **calouro**, quero **busca dentro do site**, para **achar rápido o que preciso**. Coberto por B-34 (UI de busca + `/api/search`). |
| B-19 | 🟡 Could | 🟡 M | ✅ | Como **calouro**, quero **um mapa interativo com marcadores** (RU, BU, prédios), para **me localizar melhor**. `app/mapa/page.tsx` + `components/MapView.tsx` (Leaflet.js, SSR-safe via dynamic import); 7 marcadores com legenda flutuante; tile layer OpenStreetMap; URL canônica `/mapa`. |

### E8 — Plataforma Next.js 15

> **Migração de arquitetura (2026-07-15):** a stack original (Vite/React + FastAPI no
> Render) foi substituída por **Next.js 15 App Router** (full-stack, tudo na Vercel).
> As Route Handlers de `app/api/` substituem o backend Python; o loader de Markdown
> vive em `lib/content.ts`. O banco de dados (v1.1+) será adicionado via Prisma direto
> no Next.js. Ver [arquitetura.md](arquitetura.md) para o diagrama atualizado.

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-29 | 🔴 Must | 🟢 P | ✅ | Como **mantenedor**, quero **um mapa `slug → arquivo` sobre `docs/`** (sem mover nada), para **o backend servir o conteúdo mantendo a fonte única**. Implementado em `lib/content.ts`. |
| B-30 | 🔴 Must | 🟡 M | ✅ | Como **mantenedor**, quero **rotas de API** (health, sections, courses, search), para **ter a base da API**. Implementado como Next.js Route Handlers em `app/api/` (substituiu o FastAPI). |
| B-31 | 🔴 Must | 🟡 M | ✅ | Como **mantenedor**, quero **o loader que lê `docs/*.md` e serve como JSON**, para **expor o conteúdo à API**. Implementado em `lib/content.ts`. |
| B-32 | 🔴 Must | 🟡 M | ✅ | Como **mantenedor**, quero **o esqueleto do frontend Next.js/Tailwind**, para **ter a base do site**. App Router com layout, pages e componentes em `app/` e `components/`. |
| B-33 | 🔴 Must | 🟡 M | ✅ | Como **calouro**, quero **as páginas de seções e de curso consumindo o conteúdo**, para **navegar**. Páginas SSG em `app/secoes/[slug]/` e `app/cursos/[slug]/`. |
| B-34 | 🟠 Should | 🟢 P | ✅ | Como **calouro**, quero **o endpoint e a UI de busca** (`/api/search` + página `/busca`), para **achar rápido**. |
| B-35 | 🔴 Must | 🟢 P | ✅ | Como **usuário**, quero **o rodapé fixo "não é site oficial da UFSC"**, para **não confundir com a instituição**. |
| B-36 | 🟠 Should | 🟢 P | ✅ | Como **mantenedor**, quero **deploy automático na Vercel**, para **publicar a cada push**. `vercel.json` + `outputFileTracingIncludes` configurados; deploy ativo. |
| B-37 | 🟠 Should | 🔴 G | ⬜ | Como **calouro**, quero **enviar histórias/feedback pelo site** (formulário + banco + moderação), para **contribuir sem precisar do GitHub** (v1.1). Requer Prisma + Postgres no Next.js. |
| B-38 | 🟡 Could | 🟢 P | ✅ | Como **mantenedor**, quero **aplicar a [identidade visual](identidade-visual.md)** (cores, fontes, logo), para **dar cara ao portal**. |
| B-46 | 🔴 Must | 🟢 P | ✅ | Como **mantenedor**, quero **atualizar CLAUDE.md e arquitetura.md para Next.js 15**, para **manter a documentação técnica fiel ao código real**. CLAUDE.md reescrito; arquitetura.md com diagrama, tabela de stack, estrutura de pastas e ADR-8 atualizados. |
| B-47 | 🟠 Should | 🟡 M | ✅ | Como **calouro que busca no Google**, quero **o portal bem indexado** (meta tags dinâmicas, OG image, `sitemap.xml`, `robots.txt`), para **encontrar a informação fácil**. `app/sitemap.ts`, `app/robots.ts` criados; `generateMetadata` com `description` + `openGraph` em todas as páginas. **Fechou sem a OG image**, que constava no escopo — separada em **B-80**. **Pós-#74:** `metadataBase`, `canonical` em todas as rotas, `twitter:card`, JSON-LD (`Organization`, `WebSite`, `FAQPage`, `Course`, `BreadcrumbList`) e fix de conteúdo duplicado (`/secoes/{faq,checklist,mapa}` → 308). |
| B-48 | 🟡 Could | 🟢 P | ✅ | Como **calouro**, quero **instalar o portal no celular como app** (PWA — `manifest.json`, ícone 192/512, `theme-color`), para **acessar offline e sem abrir o navegador**. `public/manifest.json` com name/short_name/start_url/display/background_color/theme_color/#1877F2/icons 192+512; ícones SVG placeholder geométrico na cor primária em `public/icons/`; script `generate_icons.py` para PNGs; `manifest` e `viewport.themeColor` via metadata API do Next.js 15 em `app/layout.tsx`. |
| B-49 | 🟠 Should | 🟡 M | ✅ | Como **calouro com deficiência visual**, quero **navegar o portal com leitor de tela e teclado** (audit WCAG AA — contrastes, alt texts, focus rings, landmarks), para **ter acesso igualitário**. `ink.secondary` → `#4B5563` (7.6:1); `brand.blueButton` → `#1565C0` para botões; skip link; foco visível; text-shadow no hero; badge info color; aria-hidden/aria-label em componentes. |
| B-50 | 🟠 Should | 🔴 G | ⬜ | Como **mantenedor**, quero **banco de dados no Next.js** (Prisma + SQLite em dev → Postgres em prod), para **persistir histórias, feedback e future features dinâmicas** (pré-requisito de B-37). Aguarda co-planejamento com B-37 + E13 (auth + moderação) no mesmo sprint para ter caso de uso visível ao calouro. |
| B-51 | 🟡 Could | 🟢 P | ✅ | Como **mantenedor**, quero **analytics de privacidade** (Vercel Analytics ou Plausible), para **entender quais seções os calouros mais acessam sem rastrear pessoalmente**. `@vercel/analytics` instalado; `<Analytics />` inserido em `app/layout.tsx` após `{children}`; nota de privacidade no `Footer.tsx`: "Usamos Vercel Analytics para contar visitas sem armazenar dados pessoais.". Sem cookies de rastreio. |
| B-73 | 🟠 Should | 🔴 G | ✅ | Como **calouro**, quero **que as páginas de seção tenham UI adequada ao tipo de dado** (não markdown renderizado cru), para **consumir a informação mais rápido no celular**. (issue #48) **Sprint 17:** links, datas, ru. **Sprint 18:** instagrams, historias. **Sprint 22:** faq (cards Q&A), checklist (cards com ícone de check por fase), mapa (card CTA → /mapa + prose). Todas as 8 seções com componente dedicado — B-73 ✅ fechado. |
| B-78 | 🟡 Could | 🟢 P | ✅ | Como **calouro com deficiência visual usando o modo escuro**, quero **que os botões azuis tenham contraste suficiente**, para **ler o texto sobre eles**. (dívida técnica do ui-ux-review) **Sprint 18:** token `--primary-button` — dark `217 91% 45%` → branco 6.00:1 (AA); modo claro inalterado; ratios em `docs/identidade-visual.md`. |
| B-79 | 🟠 Should | 🟢 P | ✅ | Como **calouro que salvou o portal nos favoritos**, quero **um favicon próprio na aba do navegador**, para **reconhecer o portal entre dez abas abertas**. Hoje não existe `app/icon.*` nem `public/favicon.ico` — o navegador mostra o ícone genérico. Usar o símbolo da identidade (quadrado azul arredondado + chapéu de formatura, coerente com `components/Header.tsx`), nunca o brasão da UFSC. **Sprint 30:** `app/icon.tsx` (32×32) e `app/apple-icon.tsx` (180×180) via `ImageResponse` do `next/og` — sem dependência nova. Símbolo próprio do portal (quadrado com o `hero-gradient` + chapéu de formatura branco, mesmo do `Header`), redesenhado como SVG inline porque o Satori não renderiza componentes React. Verificado servindo o build: `/icon` → PNG 32×32, `/apple-icon` → PNG 180×180, e `<link rel="icon">` + `<link rel="apple-touch-icon">` presentes em todas as páginas. Sem brasão da UFSC. |
| B-80 | 🟠 Should | 🟢 P | ✅ | Como **calouro que manda o portal no grupo do WhatsApp**, quero **que o link apareça com imagem de preview**, para **os colegas entenderem o que é antes de clicar**. `openGraph.images` não está definido, então o link sai sem cartão visual no WhatsApp, Discord e Twitter. Era parte do escopo original do B-47, que fechou sem entregar esta metade. Gerar via `app/opengraph-image.tsx` (`ImageResponse`, 1200×630) — sem brasão ou logotipo oficial da UFSC. **Sprint 30:** `app/opengraph-image.tsx` (`ImageResponse`, 1200×630, fonte padrão do Satori, sem `fetch` de fonte em build). Cartão com o símbolo do portal, título, subtítulo e a linha *"Projeto independente. Não é um site oficial da UFSC."*. Seis páginas (`/faq`, `/checklist`, `/mapa`, `/secoes/[slug]`, `/cursos/[slug]`, `/centros/[slug]`) definiam `openGraph` próprio **sem** `images`, o que substituía integralmente o herdado do layout e descartava a imagem — corrigido para herdar. `og:image` absoluto (via `metadataBase`) confirmado no HTML gerado. **B-47 finalmente completo.** |
| B-84 | 🟠 Should | 🟢 P | ✅ | Como **calouro**, quero **que a busca também encontre centros de ensino** (ex.: buscar "CCA" ou "Agronomia" retorna a página do centro, não só cursos e seções), para **achar rápido onde estão as coordenações e atléticas de outro centro sem saber de antemão a URL `/centros/<slug>`**. **Grooming Sprint 31 (confirmado lendo o código):** `search()` em `lib/content.ts` hoje varre apenas o `SLUG_MAP` (seções) e `docs/cursos/` — nunca `docs/centros/`, então os 13 centros publicados (B-60) são invisíveis pra busca. `SearchResult["type"]` precisa aceitar `"centro"`; `components/SearchResults.tsx` precisa mapear o novo tipo para `href="/centros/<slug>"` e um badge "Centro". Cobrir com um teste novo em `tests/content.test.ts` (buscar por um centro existente retorna resultado do tipo certo). Sprint-ready: zero dependência de banco/auth/submissão. **Sprint 31:** `SearchResult["type"]` aceita `"centro"`; `search()` varre `docs/centros/` espelhando 1:1 o laço de cursos (mesmo critério de match, mesmo `snippet()`, mesma proteção por `safeMatter()`). `SearchResults.tsx` mapeia o tipo novo para `/centros/<slug>` + badge "Centro"; o ternário por tipo virou dois `switch` sem `default`, então um tipo novo passa a quebrar o build em vez de cair num fallback silencioso. 3 testes unitários novos + 1 e2e. |

### E9 — Avaliação de professores (futuro)

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-39 | 🟡 Could | 🔴 G | ⬜ | Como **calouro**, quero **ver e deixar avaliações de professores/disciplinas**, para **escolher melhor minhas matérias**. |
| B-40 | 🔴 Must (do épico) | 🟡 M | ⬜ | Como **mantenedor**, quero **moderação e termos de uso** nas avaliações, para **evitar difamação**. |

### E10 — Simulador de grade (futuro)

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-41 | 🟡 Could | 🔴 G | ⬜ | Como **calouro**, quero **montar minha grade de horários** (tipo MatrUFSC), para **planejar o semestre**. |
| B-42 | 🔴 Must (do épico) | 🟡 M | ⬜ | Como **mantenedor**, quero **uma fonte sustentável de dados de turmas/horários** (CAGR), para **alimentar o simulador**. |

### E11 — Blog + comentários (futuro)

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-43 | 🟡 Could | 🟡 M | ⬜ | Como **calouro**, quero **ler um blog** com dicas e novidades, para **me manter por dentro**. |
| B-44 | 🟡 Could | 🟡 M | ⬜ | Como **calouro**, quero **comentar** (moderado, com login leve), para **interagir**. |

### E12 — Monetização por divulgação (futuro)

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-45 | 🟡 Could | 🟡 M | ⬜ | Como **mantenedor**, quero **espaços de divulgação/parceria** claramente marcados como publicidade, para **sustentar o projeto**. |

### E13 — Autenticação e moderação (v2)

> Pré-requisito técnico de B-37 (envio de histórias), B-39 (avaliações) e B-44
> (comentários). A v1 não tem login; quando conteúdo dinâmico entrar, auth leve
> via OAuth é o caminho recomendado (ver ADR em [arquitetura.md](arquitetura.md)).

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-56 | 🟠 Should | 🔴 G | ⬜ | Como **calouro**, quero **fazer login com minha conta Google** (OAuth2), para **submeter histórias e avaliações com identidade verificável** e reduzir spam. |
| B-57 | 🔴 Must (do épico) | 🟡 M | ⬜ | Como **moderador**, quero **um painel simples** (lista de pendentes + botões aprovar/rejeitar), para **revisar histórias e feedbacks antes de publicar** sem precisar editar o banco direto. |
| B-58 | 🔴 Must (do épico) | 🟢 P | ⬜ | Como **mantenedor**, quero **regras de moderação documentadas** (o que aprova, o que rejeita, como tratar difamação), para **guiar moderadores voluntários com consistência**. |
| B-59 | 🟡 Could | 🟢 P | ⬜ | Como **mantenedor**, quero **login alternativo via conta UFSC (IdUFSC/SAML)**, para **garantir que apenas estudantes da UFSC possam submeter conteúdo** (requer parceria ou integração com a SeTIC). |

### E5 — Contribuição e governança

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-20 | 🔴 Must | 🟢 P | ✅ | Como **contribuidor**, quero **um guia de contribuição claro**, para **saber como ajudar**. |
| B-21 | 🟠 Should | 🟢 P | ✅ | Como **mantenedor**, quero **um template de issue e de PR**, para **padronizar contribuições**. 4 templates de issue (história, conteúdo, link quebrado, sugestão) + PR template criados em `.github/`. |
| B-22 | 🟡 Could | 🟢 P | ✅ | Como **mantenedor**, quero **um CODEOWNERS / lista de responsáveis por área**, para **direcionar revisões**. `.github/CODEOWNERS` criado com `@maguila-gus25` como responsável por todas as áreas. |
| B-23 | 🟡 Could | 🟢 P | ✅ | Como **contribuidor**, quero **um checklist de "fonte oficial" no PR**, para **garantir a regra de ouro**. Coberto pelo PR template (`.github/pull_request_template.md`) criado no Sprint 5. |
| B-82 | 🟡 Could | 🟢 P | ✅ | Como **calouro que percebe uma informação errada ou desatualizada**, quero **um botão "Sugerir correção" na página**, para **avisar o mantenedor sem precisar saber usar Git/GitHub a fundo**. (issue #46) **Escopo mínimo viável (este sprint):** link/botão nas páginas de conteúdo (seção, curso, centro) que abre o issue template `sugestao.yml` (já existe em `.github/ISSUE_TEMPLATE/`) pré-preenchido via query string do GitHub (`?title=`/`?body=`) com a página de origem — zero backend, reaproveita a infraestrutura de templates do B-21. **Fora de escopo (v2.0):** formulário interno com persistência em banco e fila de moderação — depende de B-50 (Prisma/Postgres) e B-37, e só faz sentido quando planejados junto com E13 (auth). **Sprint 30:** `components/SugerirCorrecao.tsx` renderizado ao fim de `/secoes/[slug]`, `/cursos/[slug]`, `/centros/[slug]`, `/faq`, `/checklist`, `/mapa` + link genérico no `Footer` (disponível em toda página). Aponta para o template **`atualizacao-conteudo.yml`** (e não `sugestao.yml`): é o semanticamente correto para "informação errada/desatualizada" e já exige o campo **fonte oficial**, preservando a regra de ouro. Pré-preenche `title` e a URL canônica de origem em `dado_atual` via `URLSearchParams`; o dropdown `arquivo` **não** é pré-preenchido de propósito (o GitHub ignora valor fora das opções). Fecha a issue #46 no escopo mínimo viável. |

### E6 — Confiabilidade e manutenção

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-24 | 🟠 Should | 🟢 P | ✅ | Como **mantenedor**, quero **verificação automática de links quebrados** (CI), para **manter os links vivos**. Workflow lychee em PR + schedule semanal. |
| B-25 | 🟠 Should | 🟢 P | ✅ | Como **calouro**, quero **ver a data da última verificação** de cada dado, para **saber se está atual**. Rodapé `_Última verificação: julho/2026_` nos 8 docs de conteúdo; campo `ultima_verificacao` no frontmatter das 13 fichas de curso. |
| B-26 | 🟡 Could | 🟢 P | ✅ | Como **mantenedor**, quero **uma rotina semestral de revisão** (issue recorrente), para **atualizar datas e valores**. Workflow `.github/workflows/revisao-semestral.yml` dispara todo 1º de fev. e 1º de ago. |
| B-54 | 🟠 Should | 🟡 M | ✅ | Como **mantenedor**, quero **testes E2E com Playwright no CI** (home, busca, seção, curso), para **detectar regressões de UI antes do deploy**. `playwright.config.ts` + `e2e/smoke.spec.ts` (8 testes, 8/8 passed); `.github/workflows/e2e.yml` (push + PR → main, chromium, artifacts). |
| B-55 | 🟡 Could | 🟢 P | ✅ | Como **mantenedor**, quero **Lighthouse CI** (Core Web Vitals ≥ 90 em Performance, Accessibility, SEO), para **garantir qualidade técnica a cada PR**. `lighthouserc.json` na raiz com assertions performance/accessibility/seo >= 0.9; `.github/workflows/lighthouse.yml` em PRs para main com `npm run build && npx lhci autorun`; artifact do report salvo por 30 dias; `@lhci/cli` adicionado como devDependency. |
| B-81 | 🟠 Should | 🟡 M | ✅ | Como **mantenedor**, quero **testes unitários do loader de conteúdo** (`lib/content.ts`), para **quebrar o build quando o parse de Markdown regredir, em vez de descobrir pela página torta**. Hoje só existe e2e em Playwright (B-54), que exercita o loader de fora e não cobre os casos de borda do parser — frontmatter ausente ou malformado, `SLUG_MAP` apontando para arquivo inexistente, blocos de tabela e lista, `stripHtml` do `lib/seo.ts`. Adicionar Vitest, script `npm test` e rodar no CI junto do e2e. **Sprint 30:** Vitest + `vitest.config.ts` (`environment: node`, alias `@`, `exclude` de `e2e/**` para não coletar os specs do Playwright), script `npm test` e workflow novo `.github/workflows/unit.yml` (o `e2e.yml` não foi renomeado, para os checks do PR manterem o nome). **42 testes** em `tests/content.test.ts` e `tests/seo.test.ts` cobrindo `parseBlocks` (heading/parágrafo/lista/tabela/código/vazio), `getSection`/`getCourse`/`getCenter` (slug inexistente → `null`), `listSections`/`listCourses`/`listCenters`, `search` e `stripHtml` (indiretamente por `faqPageSchema`, sem exportá-la). Suíte validada por quebra intencional do loader. Assertivas por invariante, não por contagem exata. |
| B-83 | 🟡 Could | 🟢 P | ✅ | Como **calouro com baixa visão**, quero **que todos os links azuis no corpo das páginas passem em WCAG AA**, para **conseguir lê-los sobre o fundo cinza-claro do app**. (dívida técnica do `ui-ux-review` do Sprint 30) `text-primary` como cor de texto dá **4.33:1** sobre `--background` — passa sobre o card branco (4.75:1), falha no corpo da página. O Sprint 30 criou o token `--primary-link` (`text-primary-link`, 5.45:1 no claro / 5.25:1 no escuro) e o aplicou no `SugerirCorrecao`, mas os links pré-existentes que ainda usam `text-primary` sobre `--background` — ex.: "Voltar para o início" em `/secoes/[slug]`, `/cursos/[slug]`, `/centros/[slug]`, `/faq`, `/checklist`, `/mapa` — seguem em 4.33:1. Varrer e migrar. Ratios em `docs/identidade-visual.md`. **Sprint 31:** varredura concluída — links "Voltar…" das seis rotas, `Footer`, estado ativo do `NavLinks`, seletores `[&_a]` das seções vindas do Markdown e as regras `a`/`.prose-content a` do `globals.css` migrados para `text-primary-link`. A varredura revelou uma falha **pior que a original**: nos chips/badges de link (`LinkCardGrid`, `InstagramSection`) o texto fica sobre superfície *tingida* (`bg-primary/10`, `/20` no hover) — 4.14:1 e 3.60:1 — e no escuro `--primary-link` tem a mesma lightness de `--primary`, então não resolve (a tinta *clareia* o fundo; o texto precisa ir na direção oposta à do claro). Daí o quarto token **`--primary-on-tint`** (claro 45%, escuro 70%): chip 5.22:1 / hover 4.53:1 no claro, 5.51:1 / 4.75:1 no escuro. Ícones `aria-hidden` e `bg-primary*` deliberadamente **não** migrados (AA de texto não se aplica a decoração) — decisão documentada com ratios em `docs/identidade-visual.md`. |
| B-86 | 🟠 Should | 🟡 M | ✅ | Como **mantenedor**, quero **testes automatizados que chamem as rotas de API (`app/api/**/route.ts`) diretamente**, para **detectar quando um Route Handler quebra o contrato JSON/status HTTP mesmo que o loader (`lib/content.ts`) continue correto**. **Grooming Sprint 31 (confirmado lendo o código):** o Vitest do B-81 testa `getSection`/`getCourse`/`getCenter`/`search` diretamente, mas nenhum teste chama o `GET()` exportado pelos 8 arquivos de `app/api/`; o e2e (B-54) só bate em `/api/health`. Uma regressão só no wrapper (`NextResponse.json`, status 404 quando o slug não existe, parsing de `searchParams`) hoje não quebra `npm test`. Cobrir em `tests/` (novo arquivo, ex. `tests/api.test.ts`, `environment: node`, chamando `GET(new Request(url), { params: Promise.resolve({ slug }) })` conforme a assinatura Next 15): `/api/health` (200), `/api/sections` e `/api/sections/[slug]` (200 válido + 404 inválido), `/api/courses` e `/api/courses/[slug]` (idem), `/api/centros` e `/api/centros/[slug]` (idem), `/api/search?q=` (resultado não vazio, vazio, sem `q`). Sprint-ready: só adiciona teste, não muda comportamento. **Entregue:** `tests/api.test.ts`, com as 8 rotas: 200, 404, slug de arquivo que não é conteúdo e busca com resultado, sem resultado e sem `q`. |
| B-87 | 🟠 Should | 🟢 P | ✅ | Como **mantenedor**, quero **um script que valide o frontmatter de `docs/cursos/**` e `docs/centros/**` e rode no CI a cada PR**, para **um PR de conteúdo com YAML malformado ou campo obrigatório ausente falhar de forma visível, em vez da ficha sumir silenciosamente do site em produção**. **Grooming Sprint 31:** `safeMatter()` (adicionado no Sprint 30 por causa de um bug real — frontmatter malformado em um único arquivo derrubava `/api/courses`, `/api/centros` e o build inteiro) degrada graciosamente por desenho, e isso é o comportamento certo em produção — mas tem um efeito colateral: hoje um PR de conteúdo pode mergear um YAML quebrado sem o CI reclamar, porque `listCourses()`/`listCenters()` simplesmente pulam o arquivo e a ficha só desaparece, sem erro nenhum em lugar nenhum. Novo script `scripts/validate-frontmatter.mjs`: roda `gray-matter` sobre todo `docs/cursos/*.md` e `docs/centros/*.md`, falha (`exit 1`) se o parse lançar exceção, e verifica campos mínimos obrigatórios (`slug`, `curso`/`titulo`, e `centro` quando aplicável nas fichas de curso). Novo job (`npm run validate:content` ou similar) em `.github/workflows/unit.yml` ou workflow próprio, rodando em PRs para `main`. **Não** reescrever `safeMatter()` nem seu comportamento de produção — este item é só a rede de segurança no PR, antes do merge. Sprint-ready: script + workflow novos, sem tocar em código de runtime. **Sprint 31:** `scripts/validate-frontmatter.mjs` varre os 84 arquivos (71 cursos + 13 centros); falha com o caminho e uma explicação em português para quem não sabe o que é YAML. `_A preencher_` segue sendo valor **válido** — a convenção do projeto para dado não confirmado não pode virar pressão para inventar dado. Roda como step do job `unit` existente (mesmo gatilho, ~200ms) para não somar um required check novo à branch protection. Validado quebrando um arquivo de propósito nos dois modos de falha. `safeMatter()` e o runtime intocados. |
| B-88 | 🟡 Could | 🟢 P | ✅ | Como **mantenedor**, quero **testes Playwright de fumaça para `/centros` e `/centros/[slug]`**, para **detectar regressão na navegação por centro (E14) antes do deploy**. **Grooming Sprint 31 (confirmado lendo o código):** `e2e/smoke.spec.ts` tem 8 testes (home, skip link, `/faq`, `/checklist`, `/mapa`, `/api/health`, busca, `/cursos/[slug]`) e nenhum visita `/centros` ou `/centros/[slug]` — apesar de ser o fluxo principal de descoberta de conteúdo desde o Sprint 16 (E14) e cobrir 13 centros e 112 fichas. Adicionar 2 casos: `/centros` carrega e lista pelo menos um card de centro; `/centros/ctc` carrega e contém pelo menos um link para `/cursos/<slug>` (o mesmo critério já previsto nos critérios de aceite do B-66, nunca virou teste). Sprint-ready: extensão de um spec já existente. **Sprint 31:** 4 casos novos em `e2e/smoke.spec.ts` (`/centros` lista centros; `/centros/ctc` lista cursos; ficha de curso linka de volta ao centro; busca encontra centro), sem fixar contagem. **Achado:** a suíte rodava contra `npm run dev`, onde cada rota compila na primeira visita — com workers em paralelo, 2 ou 3 testes *diferentes* falhavam a cada rodada, mascarado no CI por `workers: 1` + `retries: 2`. Passa a servir o build de produção, como o Lighthouse CI já faz. **12/12 estável.** |

### E7 — Expansão para outros centros

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-27 | ⚪ Won't (agora) | 🔴 G | ⬜ | Como **calouro de outro centro (CSE/CCS…)**, quero **as mesmas infos do meu centro**, para **me virar também**. |
| B-28 | ⚪ Won't (agora) | 🟡 M | ⬜ | Como **mantenedor**, quero **um modelo de centro reutilizável**, para **replicar a estrutura**. |
| B-60 | 🟠 Should | 🔴 G | ✅ | Como **calouro de qualquer centro da UFSC Florianópolis**, quero **conteúdo sobre meu centro** (coordenações, atléticas, links úteis), para **me virar no primeiro dia mesmo não sendo do CTC**. Cobre: CCE, CCS, CCJ, CFH, CFM, CCB, CSE, CCA (Itacorubi), CED, CDS (Centro de Desportos e Saúde), CA (Araranguá), CA (Joinville). **Sprint 13:** infra + CCA + CSE. **Sprint 14:** CCE e CCS. **Sprint 18:** CCJ (Direito), CFH (9 cursos) e CFM (5 cursos) publicados — 8 centros. **Sprint 22:** CCB publicado — 9 centros. **Sprint 23:** CED + CDS — 11 centros. **Sprint 24:** CTJ (Joinville, 8 cursos) e CTS (Araranguá, 5 cursos) — **13 centros. B-60 ✅ fechado.** |
| B-61 | 🟠 Should | 🔴 G | ✅ | Como **calouro**, quero **fichas dos cursos de todos os centros da UFSC Florianópolis**, para **ter informações do meu curso independente do centro**. Seguir o mesmo modelo de `docs/cursos/<slug>.md` já usado no CTC. **Sprint 14:** 4 fichas do CCA. **Sprint 16:** 5 do CSE. **Sprint 18:** 6 do CCS. **Sprint 19:** 9 do CCE — 5 centros originais com fichas completas. **Sprint 20:** 5 fichas do CFM + Direito (CCJ). **Sprint 21:** 9 fichas do CFH (Psicologia, Filosofia, História, Antropologia, Ciências Sociais, Museologia, Geografia, Geologia, Licenciatura Intercultural Indígena) — **todos os 8 centros publicados agora têm fichas completas**. Total: 50 fichas. Nota: novos centros (CCB, CED, CDS…) precisarão de fichas próprias quando publicados — B-60. |
| B-62 | 🟠 Should | 🟡 M | ✅ | Como **calouro**, quero **ver no mapa interativo os pontos de interesse de todos os centros da UFSC Florianópolis** — incluindo o CCA em Itacorubi (fora do campus Trindade) —, para **me localizar em qualquer parte dos campi**. 10 centros adicionados (CCE, CCS, CCJ, CFH, CFM, CCB, CSE, CED, CDS, CCA-Itacorubi) com coordenadas verificadas; `fitBounds` cobre os dois campi; label renomeado para "Centros Acadêmicos". |
| B-63 | 🟠 Should | 🟡 M | ✅ | Como **calouro**, quero **filtrar o mapa por categoria** (Centros Acadêmicos, Alimentação, Saúde, Transporte, Biblioteca, Administração), para **encontrar rapidamente o que preciso sem ver todos os marcadores ao mesmo tempo**. Chips `<button aria-pressed>` acima do mapa; `useEffect` reage ao filtro com `addTo`/`removeFrom` Leaflet; toggle ao clicar categoria ativa volta para "Todos". |
| B-76 | 🔴 Must (fix) | 🟢 P | ✅ | Como **calouro**, quero **que o marcador do CFM no mapa esteja no lugar certo**, para **me localizar corretamente**. (issue #39) **Sprint 17:** coordenadas do CFM em `components/MapView.tsx` corrigidas para `-27.5994566, -48.5233276` (fornecidas pelo mantenedor). |

### E14 — Navegação por centro (reestruturação arquitetural)

> Decisão do mantenedor (2026-07-30): o portal cresceu para além do CTC. A navegação
> precisa refletir isso — o calouro de Agronomia não deve enxergar o portal como
> "portal do CTC com uma seção extra". As histórias deste épico convertem a estrutura
> de navegação plana em uma hierarquia real por centro, sem quebrar URLs existentes
> e sem perder conteúdo já publicado.

| ID | Prioridade | Tam. | Status | História |
|----|-----------|------|--------|----------|
| B-64 | 🔴 Must | 🟡 M | ✅ | Como **mantenedor**, quero **criar `docs/centros/ctc.md`** com o conteúdo institucional do CTC (coordenações, atléticas, links, lista de cursos), para **o CTC entrar na infraestrutura multi-centro como os demais centros**. |
| B-65 | 🔴 Must | 🟡 M | ✅ | Como **calouro**, quero **uma página `/centros`** listando todos os centros disponíveis no portal, para **encontrar meu centro sem saber de antemão a URL**. |
| B-66 | 🔴 Must | 🟡 M | ✅ | Como **calouro**, quero **ver os cursos do meu centro dentro da página `/centros/[slug]`**, para **navegar do centro diretamente para o curso sem passar por uma lista global**. |
| B-67 | 🔴 Must | 🟢 P | ✅ | Como **usuário**, quero **que o header/nav não mencione "CTC"**, para **perceber que o portal cobre todos os centros da UFSC, não só o CTC**. |
| B-68 | 🟠 Should | 🟢 P | ✅ | Como **calouro de outro centro**, quero **que `/cursos` me redirecione para `/centros`** em vez de listar apenas os cursos do CTC, para **não ser enganado achando que o portal só tem cursos do CTC**. **Superado pelo B-75 (Sprint 17):** `/cursos` voltou a ser uma listagem, agora **global por centro** (não mais só CTC), resolvendo o problema original sem redirect. |
| B-69 | 🟠 Should | 🟢 P | ✅ | Como **calouro do CTC que bookmarkeu `/secoes/coordenacoes` ou `/secoes/atleticas`**, quero **ser redirecionado para `/centros/ctc`** em vez de ver um 404, para **não perder o acesso ao conteúdo**. |
| B-70 | 🟠 Should | 🟢 P | ✅ | Como **calouro**, quero **que as seções "Coordenações" e "Atléticas e festas" deixem de aparecer no grid global da home** (pois passam a ser conteúdo de centro), para **a home não misturar conteúdo CTC-específico com conteúdo UFSC-geral**. |
| B-71 | 🟡 Could | 🟢 P | ✅ | Como **calouro**, quero **que a página `/centros/[slug]` exiba um link "Ver todos os cursos deste centro"** no topo do conteúdo, antes do texto corrido, para **chegar rápido às fichas de curso sem ler o HTML todo**. **Sprint 16:** botão "Ver os cursos do {centro}" (`.btn-primary`, `href="#cursos-do-centro"`) renderizado antes do `.prose-content` quando o centro tem cursos. |
| B-72 | 🟡 Could | 🟡 M | ✅ | Como **mantenedor**, quero **que `CLAUDE.md` e `docs/arquitetura.md` reflitam a nova hierarquia de navegação** (rota `/centros`, hero sem CTC, `/api/centros`), para **não confundir agentes futuros**. **Sprint 16:** estrutura do repo + tabela de API atualizadas em `CLAUDE.md`; fluxo `/ → /centros → /centros/[slug] → /cursos/[slug]` e ADR-9 em `arquitetura.md`. |
| B-75 | 🟠 Should | 🟡 M | ✅ | Como **calouro que já sabe o curso**, quero **uma aba "Cursos" na topbar e uma página `/cursos` com todos os cursos** (agrupados por centro), para **chegar à ficha sem passar por Centros → centro → cursos**. (issue #45) **Sprint 17:** `/cursos` deixou de redirecionar e virou listagem global por centro; aba "Cursos" no `NavLinks`; `/cursos` de volta no sitemap. |
| B-77 | 🔴 Must (fix) | 🟢 P | ✅ | Como **usuário**, quero **que o nome do site não seja mais "UFSC — CTC"** nos metadados, para **refletir que o portal cobre toda a UFSC Florianópolis**. (issue #40) **Sprint 17:** `app/layout.tsx` (title/description/OG) e `app/manifest.ts` (PWA) sem "CTC". |
| B-85 | 🟠 Should | 🟢 P | ✅ | Como **calouro lendo a ficha do meu curso**, quero **que o nome do centro no topo da ficha seja um link para a página do centro**, para **chegar às coordenações, atléticas e outros cursos do meu centro sem digitar a URL manualmente**. **Grooming Sprint 31 (confirmado lendo o código):** em `app/cursos/[slug]/page.tsx`, o rótulo `<p>{course.centro}</p>` (ex.: "CTC") é texto puro, não link — o calouro chega à ficha do curso pela busca ou pelo `/centros/[slug]` mas não consegue voltar para o centro a partir do curso. `course.centro` já é a sigla maiúscula que bate com o `slug` do centro em `docs/centros/*.md` (confirmado: `centro: CTC` no frontmatter do curso ↔ `slug: ctc` no centro), então basta `course.centro.toLowerCase()` — sem mapa novo nem alteração de `lib/content.ts`. Tratar o caso `course.centro` nulo (não renderizar link). Considerar também ajustar a `breadcrumbSchema` de `Início → Cursos → {Curso}` para `Início → {Centro} → {Curso}` se ficar coerente com o fluxo entregue em B-66/B-71. Sprint-ready: puramente frontend, um arquivo. **Sprint 31:** o slug do centro é resolvido por `getCenter()`, não só por `toLowerCase()` — sigla sem centro correspondente cai no `<p>` de texto puro, sem link morto; `centro` ausente não renderiza nada. O `breadcrumbSchema` passa a `Início → Centros → {Centro} → {Curso}` quando o centro é resolvido, usando o mesmo `center.title` já publicado em `/centros/[slug]` (não é dado inventado); sem centro resolvido, mantém os 3 níveis. Alvo de toque de 44px via padding compensado por margem negativa. |

---

## Sprint sugerido (próximos passos)

**Sprint 1 concluído (v0.6):** fundação da plataforma — B-29, B-30, B-31, B-32,
B-33 e B-35.
**Sprint 2 concluído (v0.7):** busca (B-34), 13 fichas de curso (B-09) e
refinamento visual com dark mode (B-38).
**Sprint 3 concluído (v0.8):** deploy configs (B-36), link-check CI (B-24) e
suite pytest do backend.
**Sprint 4 concluído (v0.9):** calendário 2026 (B-06), atléticas + festas
(B-11), instagrams oficiais (B-12) e fichas com CA/atlética/IG.
**Sprint 5 concluído (v1.0):** eduroam + e‑mail no celular (B-07), templates de
issue/PR (B-21) e canal de histórias de veteranos (B-14).
**Sprint 6 concluído (v1.1):** data de verificação em todos os docs (B-25),
CODEOWNERS (B-22), rotina semestral (B-26), B-23 fechado, B-15/B-17 fechados por E8.
**Sprint 7 — migração Next.js 15 (v1.2) — concluído em 2026-07-15:** stack migrada
de Vite/React + FastAPI (Render) para **Next.js 15 App Router full-stack** na Vercel
(B-30/B-32 reimplementados, B-36 atualizado, `vercel.json` ajustado para SSG +
`outputFileTracingIncludes`). Backend Python e frontend Vite removidos do monorepo.
**Sprint 8 — Encontrável e Documentado (v1.3) — concluído em 2026-07-15:** B-46 (CLAUDE.md
+ arquitetura.md atualizados), B-47 (sitemap.xml, robots.txt, OG tags em todas as páginas),
B-52 (FAQ 16 perguntas + página /faq), B-53 (checklist da 1ª semana + página /checklist).
Fix de task list items no prose-content (CSS).

**Sprint 9 — Acessível, Mapeado e Testado (v1.4) — concluído em 2026-07-16:** B-49
(audit WCAG AA — 7 blockers corrigidos, contrastes, skip link, foco, aria-labels,
landmarks); B-19 (mapa interativo Leaflet.js, 7 marcadores, /mapa); B-54 (Playwright
8/8 smoke tests, GitHub Actions CI). Fix transversal: h1 duplicado em páginas de seção.
Lint e Build passam; 38 páginas SSG.

**Sprint 11 — Vida do curso completa (avanço em B-08) — concluído em 2026-07-20:**
completados os 2 Centros Acadêmicos que faltavam nas fichas de curso — **CAECA**
(Eng. de Controle e Automação, <https://caeca.ufsc.br/>) e **CALESA** (Eng.
Sanitária e Ambiental, <https://calesa.ufsc.br/> · [@calesaufsc](https://www.instagram.com/calesaufsc/)).
Com isso, **100% das 13 fichas do CTC têm Centro Acadêmico preenchido com fonte
oficial**. B-08 segue 🚧 (faltam dicas de veterano e "onde estudar", que dependem
de veteranos reais).

**Sprint 13 — Infraestrutura Multi-Centro + CCA e CSE (v1.7) — concluído em 2026-07-29:**
Infraestrutura `docs/centros/` + `app/centros/[slug]` + `app/api/centros/` implementada.
CCA (4 cursos, Itacorubi) e CSE (5 cursos, Trindade) publicados com coordenações, CAs, atléticas
e festas verificados. Popups do mapa integrados. B-60 passa para 🚧 Em andamento.

**Sprint 14 — Mais Centros: CCE + CCS + Fichas CCA (v1.8) — concluído em 2026-07-30:**
CCE (9 cursos, diretoria, CAs, atléticas, eventos) e CCS (6 cursos, diretoria, CAs,
atléticas, eventos) publicados. 4 fichas de cursos do CCA criadas (Agronomia, CTA,
Eng. Aquicultura, Zootecnia). B-60 continua 🚧; B-61 passa para 🚧.

**Sprint 15 — Reestruturação de navegação por centro (v1.9) — candidatos:**

> Prioridade: terminar a reestruturação arquitetural (E14) antes de adicionar mais conteúdo.
> Os itens abaixo formam uma sequência coesa — todos dependem de B-64 (ctc.md) ser feito primeiro.

1. **B-64** — `docs/centros/ctc.md` (content-editor) — Must, M. Pré-requisito de B-65, B-66 e B-69.
   Coletar de: `docs/coordenacoes.md`, `docs/atleticas-e-festas.md` e as 13 fichas de curso do CTC.
2. **B-67** — Remover "CTC" do header (frontend-dev) — Must, P. Linha única em `components/Header.tsx`.
   Pode rodar em paralelo com B-64.
3. **B-65** — Página `/centros` (frontend-dev) — Must, M. Depende de B-64 (CTC precisa estar
   em `listCenters()` para aparecer no índice).
4. **B-66** — Cursos do centro em `/centros/[slug]` (frontend-dev) — Must, M. Depende de B-64 e B-65.
5. **B-68** — Redirect `/cursos` para `/centros` (frontend-dev) — Should, P. Pode ser feito junto com B-65.
6. **B-69** — Redirect `/secoes/coordenacoes` e `/secoes/atleticas` (frontend-dev) — Should, P.
   Depende de B-64 existir.
7. **B-70** — Remover "Coordenações" e "Atléticas" do SLUG_MAP da home (frontend-dev) — Should, P.
   Depende de B-66 estar funcionando (garantia de que o conteúdo tem destino alternativo).

> Alternativa se o mantenedor quiser mais conteúdo antes da refatoração:
> **B-60 (CCJ + CFH + CFM)** e **B-61 (fichas CSE)** — ambos puramente de conteúdo, zero código.

**Sprint 28 concluído (v1.22):** Qualidade CED + CCB + CDS — coordenadores de
Educação do Campo, Arquivologia e Biblioteconomia preenchidos; duração de Pedagogia
corrigida no frontmatter; coordenadora de Ciências Biológicas (Profª. Daniela De Toni)
e EJ Simbiosis encontrados; CAEF Instagram (@caefufsc) do CDS confirmado.

**Sprint 29 concluído (v1.23):** Mensagem de contribuição estilo MyUFSC no `Footer`
(B-35, revisão) + auditoria completa dos ~460 campos `_A preencher_` das 97
fichas/docs (B-08) — campos localizáveis preenchidos com fonte oficial; restante
confirmado como estruturalmente bloqueado (coordenadores não publicados em
CFH/CFM, e-mails anti-spam por imagem, atléticas/EJ inexistentes) ou dependente
de submissão real de veterano (B-10/B-13). Também abriu B-79, B-80 e B-81 no
backlog para as lacunas técnicas identificadas (favicon, OG image, testes
unitários do loader).

**Sprint 30 concluído (v1.24):** Lacunas técnicas fechadas — **B-79** (favicon
próprio via `app/icon.tsx` + `app/apple-icon.tsx`), **B-80** (cartão de Open Graph
1200×630 via `app/opengraph-image.tsx`, completando o escopo que o B-47 deixou
pendente), **B-82** (botão "Sugerir correção" abrindo issue pré-preenchida — fecha
a issue #46 no escopo mínimo viável) e **B-81** (Vitest com 42 testes unitários do
loader + workflow `unit.yml` no CI). A suíte do B-81 revelou um bug real de
robustez — `gray-matter` lançava exceção com frontmatter YAML malformado e nenhuma
função de `lib/content.ts` protegia a chamada, então **um único arquivo quebrado em
`docs/` derrubava `/api/courses`, `/api/centros` e o próprio build**; corrigido pelo
`debugger` com `safeMatter()`. O `ui-ux-review` achou uma falha de contraste AA
(`text-primary` em 4.33:1 sobre `--background`), corrigida com o novo token
`--primary-link`; a varredura dos links pré-existentes virou **B-83**.

**Sprint 31 — candidatos:**

> Continua sem conteúdo desbloqueado (B-08 cauda, B-10 e B-13 seguem aguardando
> submissões reais de veterano) — isso não muda sem decisão do mantenedor sobre v2.0.
> **Grooming pós-Sprint 30:** o backlog executável deixou de estar vazio. Cinco itens
> novos (B-84 a B-88) nasceram de ler o código com atenção — nenhum inventado, todos
> apontam para uma lacuna real já confirmada no arquivo citado na história. Todos são
> 100% executáveis agora: sem banco, sem auth, sem depender de submissão de veterano.
> Quem decide a composição final do sprint é o Scrum Master via `/sprint-plan`.

1. **B-83** — varredura dos links `text-primary` sobre `--background` para
   `text-primary-link` (frontend-dev) — Could, P. Dívida do `ui-ux-review`.
2. **B-84** — busca passa a indexar os 13 centros, não só seções e cursos
   (frontend-dev/`lib/content.ts`) — Should, P.
3. **B-85** — nome do centro na ficha do curso vira link para `/centros/[slug]`
   (frontend-dev) — Should, P.
4. **B-86** — testes automatizados das 8 rotas de `app/api/` (tester) — Should, M.
5. **B-87** — script de validação de frontmatter de `docs/cursos`/`docs/centros`
   no CI (tester/debugger) — Should, P. Fecha a lacuna que o bug do Sprint 30
   deixou: hoje um PR de conteúdo quebrado mergeia sem o CI reclamar.
6. **B-88** — Playwright cobre `/centros` e `/centros/[slug]` (tester) — Could, P.
7. **B-37 + B-50 + E13** — formulário de histórias + banco + auth OAuth. **Requer
   decisão do mantenedor**, não do Scrum Master: define custo de infra (Postgres),
   política de moderação e LGPD. É o único caminho para destravar B-13, B-10 e a
   cauda do B-08, que hoje bloqueiam ~460 campos e todo o épico de histórias.

> **Sugestão de composição (não vinculante — decisão é do Scrum Master):** B-84 +
> B-85 + B-87 + B-83 formam um sprint pequeno e coeso (todos P, frontend/conteúdo,
> baixo risco, alto valor imediato pro calouro e pro mantenedor). B-86 e B-88 são
> puramente de teste/CI e podem entrar juntos numa rodada de qualidade, ou serem
> distribuídos entre sprints de conteúdo para não concentrar todo o sprint em
> dívida técnica.

**Radar (v2.0):**

- **B-50** — banco de dados Next.js com Prisma + SQLite/Postgres (pré-requisito de B-37
  e de qualquer feature dinâmica futura). Entrar no radar somente quando B-37 + E13
  forem planejados juntos.
- **B-13** — primeiras histórias de veteranos (desbloqueado assim que houver submissões
  reais via `historia-veterano.yml`).

**Horizonte (v2.0):**

- **B-56 + B-57** — autenticação OAuth + painel de moderação (E13).
- **B-39 + B-40** — avaliação de professores com moderação (E9, depende de E13).
- **B-41 + B-42** — simulador de grade de horários (E10).
- **B-37 + B-50 + E13** — formulário de histórias + banco de dados + auth OAuth (requer planejamento conjunto).

## Critérios de aceite (itens de referência)

**B-08 — Ficha por curso**
- [ ] Um arquivo em `docs/cursos/<curso>.md` por curso do CTC.
- [ ] Segue o [modelo](_modelo-curso.md), com coordenação preenchida (fonte oficial).
- [ ] Linkada no índice de `docs/README.md`.

**B-16 — Site gerado do Markdown**
- [ ] `docs/*.md` é a fonte única — nada de conteúdo duplicado no código.
- [ ] Build passa localmente e no CI.
- [ ] Navegável e legível no celular (mobile-first).

**B-24 — Checagem de links**
- [ ] Workflow de CI roda um link-checker nos `.md`.
- [ ] Falha o build (ou abre issue) quando um link retorna erro.

**B-46 — Docs técnicas para Next.js 15**
- [ ] `CLAUDE.md` descreve a stack atual (Next.js 15, sem FastAPI/Render).
- [ ] `docs/arquitetura.md` tem diagrama e ADRs atualizados.
- [ ] `docs/deploy.md` descreve apenas Vercel (sem Render).

**B-47 — SEO básico**
- [ ] Cada página tem `<title>` e `<meta description>` únicos via `generateMetadata`.
- [ ] OG tags (`og:title`, `og:description`, `og:url`) presentes.
- [ ] `public/sitemap.xml` lista todas as seções e cursos.
- [ ] `public/robots.txt` presente e permissivo.

**B-48 — PWA instalável**
- [ ] `public/manifest.json` com nome, ícone 192×192 e 512×512, `theme_color`.
- [ ] Tag `<link rel="manifest">` no `<head>`.
- [ ] Chrome exibe o prompt "Instalar aplicativo" no celular.

**B-49 — Acessibilidade WCAG AA**
- [ ] Todas as imagens têm `alt` descritivo.
- [ ] Contraste de texto ≥ 4.5:1 em fundo claro e escuro.
- [ ] Navegação completa por teclado (Tab/Enter/Esc).
- [ ] Landmarks HTML semânticos (`<nav>`, `<main>`, `<footer>`).
- [ ] Leitor de tela (NVDA ou VoiceOver) anuncia seções corretamente.

**B-50 — Banco de dados Next.js**
- [ ] Prisma instalado com schema inicial (`Story`, `Feedback`).
- [ ] Migração SQLite funciona localmente.
- [ ] Variável `DATABASE_URL` documentada em `.env.example`.
- [ ] Em prod (Vercel): Postgres externo (Neon ou Supabase free tier).

**B-51 — Analytics de privacidade**
- [ ] Vercel Analytics ou Plausible integrado sem cookies de rastreio.
- [ ] Dashboard mostra pageviews por rota.
- [ ] Aviso de privacidade no rodapé ou política de dados.

**B-52 — FAQ dos calouros**
- [ ] Arquivo `docs/faq.md` com ≥ 10 perguntas frequentes e respostas verificadas.
- [ ] Cada resposta tem link para a fonte oficial (UFSC, DAE, CAA, PRAE…).
- [ ] Seção de FAQ acessível na home ou no menu de navegação.
- [ ] Campos sem resposta oficial ficam como `_A preencher_`.

**B-53 — Checklist da primeira semana**
- [ ] Arquivo `docs/checklist-primeira-semana.md` com ≥ 8 itens ordenados por urgência.
- [ ] Itens cobrem: IDUFSC, RU, eduroam, Moodle, e-mail, CAGR, CA do curso.
- [ ] Página `/checklist` exibe os itens como lista interativa no site.

**B-54 — Testes E2E com Playwright**
- [ ] Playwright instalado como dev dependency; config em `playwright.config.ts`.
- [ ] Testes cobrem: home carrega, busca retorna resultado, seção exibe conteúdo, curso exibe ficha.
- [ ] Workflow `.github/workflows/e2e.yml` roda em PRs para `main`.
- [ ] Falha bloqueia merge se qualquer teste quebrar.

**B-55 — Lighthouse CI**
- [ ] `lighthouserc.json` com thresholds: Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 90.
- [ ] Workflow roda Lighthouse CI em PRs para `main` (usa `lhci autorun`).
- [ ] Falha em qualquer threshold bloqueia merge.

**B-56 — Autenticação OAuth Google**
- [ ] NextAuth.js (Auth.js v5) configurado com provider Google.
- [ ] Sessão persistida com JWT; nenhum dado pessoal gravado além de `id` e `email` (hash).
- [ ] Botão "Entrar com Google" visível apenas em páginas que exigem auth (submissão).
- [ ] Usuário não autenticado pode ler tudo; só não pode submeter.

**B-57 — Painel de moderação**
- [ ] Rota `/admin/moderacao` protegida por role `MODERATOR` no banco.
- [ ] Lista pendentes com texto, curso e data de envio.
- [ ] Botões Aprovar / Rejeitar (com campo de motivo opcional).
- [ ] Aprovação publica imediatamente; rejeição envia e-mail de notificação (opcional).

**B-58 — Regras de moderação documentadas**
- [ ] Arquivo `docs/moderacao.md` com critérios claros (o que aprova, o que rejeita).
- [ ] Cobre: difamação, dados pessoais, conteúdo ofensivo, spam, informação falsa.
- [ ] Linkado no painel de moderação e no CONTRIBUTING.md.

**B-64 — `docs/centros/ctc.md`**
- [ ] Arquivo `docs/centros/ctc.md` criado com frontmatter YAML: `slug: ctc`, `titulo: "Centro Tecnológico (CTC)"`, `descricao`, `ultima_verificacao`.
- [ ] Seções obrigatórias no corpo: Sobre o CTC, Coordenações (link para `/secoes/coordenacoes` ou conteúdo resumido), Atléticas e festas (extraído de `docs/atleticas-e-festas.md`), Links úteis do CTC, Cursos (lista dos 13 slugs com link para `/cursos/<slug>`).
- [ ] Conteúdo extraído de `docs/coordenacoes.md` e `docs/atleticas-e-festas.md` — sem duplicar texto corrido; referenciar as seções existentes ou copiar apenas o essencial.
- [ ] Campos sem fonte oficial ficam como `_A preencher_`, nunca inventados.
- [ ] `listCenters()` em `lib/content.ts` passa a retornar o CTC junto dos demais centros.
- [ ] `npm run build` inclui SSG de `/centros/ctc`.
- [ ] `npm run lint` passa sem erros.

**B-65 — Página `/centros` (índice de todos os centros)**
- [ ] Arquivo `app/centros/page.tsx` criado com `generateStaticParams` desnecessário (página estática simples).
- [ ] Renderiza um card por centro retornado por `listCenters()` — slug, título, descrição.
- [ ] Link de cada card aponta para `/centros/<slug>`.
- [ ] Metadata: `title: "Centros — Portal dos Calouros UFSC"`, `description` genérico sobre a UFSC.
- [ ] O CTC aparece na lista (depende de B-64).
- [ ] `app/sitemap.ts` inclui `/centros` (a rota raiz, não só `/centros/[slug]`).
- [ ] Mobile-first: cards empilhados em 1 coluna no celular, 2 ou 3 colunas em telas maiores.
- [ ] Acessível por teclado; cada card é um `<a>` ou `<Link>` com texto significativo.

**B-66 — Cursos do centro na página `/centros/[slug]`**
- [ ] `lib/content.ts`: `listCourses()` já expõe `centro` no `CourseSummary` — usar isso para filtrar cursos por centro.
- [ ] `app/centros/[slug]/page.tsx`: após o bloco de conteúdo HTML do centro, renderizar uma seção "Cursos deste centro" com os cursos filtrados por `center.slug.toUpperCase()` (ex.: `CTC`, `CCA`).
- [ ] Cada curso listado como card ou item com link para `/cursos/<slug>`.
- [ ] Se o centro não tiver nenhum curso em `docs/cursos/`, a seção não é renderizada (sem estado de erro visível).
- [ ] CTC deve exibir seus 13 cursos; CCA deve exibir Agronomia, CTA, Eng. Aquicultura, Zootecnia (depende de B-64 para o CTC).
- [ ] `npm run build` passa sem erros.
- [ ] Playwright: novo smoke test verifica que `/centros/ctc` contém pelo menos um link de curso.

**B-67 — Remover "CTC" do header/nav global**
- [ ] `components/Header.tsx`: linha `<span className="text-muted-foreground text-xs">UFSC — CTC</span>` alterada para `<span className="text-muted-foreground text-xs">UFSC</span>` (ou similar sem mencionar CTC).
- [ ] `app/page.tsx` (hero): o badge `CTC · Campus Trindade · Florianópolis` alterado para `Campus Trindade · Florianópolis` (sem mencionar CTC explicitamente como âncora do portal).
- [ ] Nenhuma outra referência a "CTC" no layout global (`app/layout.tsx`, `components/Header.tsx`, `components/Footer.tsx`, `components/NavLinks.tsx`) além de contexto de conteúdo.
- [ ] Título/descrição da aba em `app/layout.tsx` (metadata raiz) não menciona "CTC" — apenas "Portal dos Calouros UFSC".
- [ ] `npm run lint` e `npm run build` passam.

**B-68 — `/cursos` redireciona para `/centros`**
- [ ] `app/cursos/page.tsx` substituída por redirect permanente (HTTP 301) para `/centros`, usando `redirect("/centros")` do `next/navigation` ou `permanentRedirect("/centros")` do Next.js 15.
- [ ] Alternativa aceita: manter a listagem de cursos, mas com um banner "Navegue por centro:" com links para `/centros/<slug>` e um aviso de que a lista abaixo inclui todos os centros.
- [ ] Se for redirect puro: `app/sitemap.ts` remove `/cursos` da lista de rotas.
- [ ] `npm run lint` e `npm run build` passam sem erros.
- [ ] Playwright: smoke test que acessava `/cursos` é atualizado para a nova realidade (ou novo teste em `/centros` substitui o antigo).

**B-69 — Redirects de legado: `/secoes/coordenacoes` e `/secoes/atleticas`**
- [ ] Acessar `/secoes/coordenacoes` retorna HTTP 301 para `/centros/ctc` (ou para `/centros/ctc#coordenacoes` se a âncora existir na página).
- [ ] Acessar `/secoes/atleticas` retorna HTTP 301 para `/centros/ctc` (ou `/centros/ctc#atleticas`).
- [ ] Implementação: pode ser via `next.config.ts` (bloco `redirects`) ou via `app/secoes/[slug]/page.tsx` com lógica de redirect por slug específico.
- [ ] Os dois slugs (`coordenacoes` e `atleticas`) continuam no `SLUG_MAP` de `lib/content.ts` — o conteúdo não é removido, apenas o acesso direto via seção global é redirecionado.
- [ ] Alternativa aceita: manter as páginas de seção funcionando (sem redirect), mas removê-las do grid da home (coberto por B-70). Escolher uma das duas abordagens e ser consistente.
- [ ] `npm run build` passa.

**B-70 — Remover "Coordenações" e "Atléticas" do grid da home**
- [ ] `lib/content.ts`: os slugs `coordenacoes` e `atleticas` são removidos do `SLUG_MAP` ou excluídos do retorno de `listSections()`.
- [ ] `app/page.tsx`: o grid "O que você quer saber?" não exibe mais cartões de "Coordenações" e "Atléticas e festas".
- [ ] A home passa a ter 8 seções (de 10 para 8): RU, links, datas, instagrams, mapa, histórias, FAQ, checklist.
- [ ] Considerar adicionar um card "Centros e cursos" apontando para `/centros` para substituir o espaço visual.
- [ ] Nenhuma quebra de rota: os arquivos `docs/coordenacoes.md` e `docs/atleticas-e-festas.md` permanecem intactos (fonte de conteúdo para `docs/centros/ctc.md`).
- [ ] `npm run lint` e `npm run build` passam.
- [ ] Playwright: smoke tests atualizados — nenhum teste que dependia dos cards de coordenações/atleticas na home quebra silenciosamente.

**B-71 — Link "Ver cursos" no topo da página de centro**
- [ ] `app/centros/[slug]/page.tsx`: se `listCourses().filter(c => c.centro?.toLowerCase() === slug)` retornar pelo menos 1 resultado, renderizar um link/botão "Ver os cursos do [título do centro]" imediatamente antes do bloco `prose-content`.
- [ ] Link aponta para o anchor `#cursos-do-centro` dentro da mesma página (seção renderizada por B-66), usando `href="#cursos-do-centro"`.
- [ ] Se não houver cursos, o link não é renderizado.

**B-72 — Atualizar CLAUDE.md e arquitetura.md para a nova navegação**
- [ ] `CLAUDE.md`: seção "Estrutura do repositório" atualizada com `app/centros/page.tsx` (índice) e `app/centros/[slug]/page.tsx` (centro + cursos do centro).
- [ ] `CLAUDE.md`: seção "API" lista `/api/centros` e `/api/centros/[slug]` (já existem, mas podem não estar documentados).
- [ ] `CLAUDE.md`: "Próximos passos" aponta para o estado real pós-Sprint 15.
- [ ] `docs/arquitetura.md`: diagrama/descrição de navegação do usuário atualizado para refletir o fluxo `/ → /centros → /centros/[slug] → /cursos/[slug]`.
- [ ] Nenhum arquivo de documentação menciona "portal do CTC" como identidade principal — sempre "Portal dos Calouros UFSC".

---

> Este backlog é vivo: reordene, adicione e refine conforme o projeto evolui.
> Cada item pode virar uma **issue** no GitHub usando o ID (ex.: `B-09`) no título.
