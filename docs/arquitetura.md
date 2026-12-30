# Arquitetura — Portal dos Calouros UFSC

Documento de arquitetura da plataforma web do portal.

> **Projeto independente, feito por estudantes. NÃO é um site oficial da UFSC.**
> Esse aviso é parte da arquitetura: aparece no rodapé de toda página (ver
> [Identidade Visual](identidade-visual.md)).

## Visão geral

```
┌───────────────────────────────────────────────┐
│                Calouro (celular)               │
└───────────────────────┬───────────────────────┘
                        │ HTTPS
┌───────────────────────▼───────────────────────┐
│   Next.js 15 App Router (Vercel)               │
│   ├── app/           ← páginas SSG/SSR         │
│   ├── app/api/       ← Route Handlers (JSON)   │
│   ├── lib/content.ts ← loader Markdown         │
│   └── docs/*.md      ← FONTE ÚNICA             │
└──────────┬───────────────────────┬─────────────┘
           │                       │
   ┌───────▼────────┐     ┌────────▼─────────┐
   │   docs/*.md     │     │  Banco de dados  │
   │ (institucional) │     │ (futuro: Prisma) │
   │  FONTE ÚNICA    │     │  v1.1 em diante  │
   └────────────────┘     └──────────────────┘
```

**Princípio de fonte única:** o conteúdo institucional (coordenações, RU, links,
datas, mapa) vive em **um único lugar** — os arquivos Markdown de `docs/`. O loader
em `lib/content.ts` lê esses arquivos com `gray-matter` + `marked` e os expõe como
JSON via Route Handlers. Contribuição por Pull Request. Os dados **dinâmicos**
(histórias, feedback) ficarão no banco de dados a partir da v1.1.

### Navegação por centro (Sprint 15+)

O portal cresceu de "só CTC" para todos os centros de ensino da UFSC. A
navegação do calouro segue o fluxo:

```
/  ──>  /centros  ──>  /centros/[slug]  ──>  /cursos/[slug]
(home)   (índice de     (ficha do centro,      (ficha do
         centros)        já lista os cursos     curso)
                         daquele centro)
```

- `/centros` (`app/centros/page.tsx`) lista todos os centros via `listCenters()`.
- `/centros/[slug]` (`app/centros/[slug]/page.tsx`) renderiza a ficha do centro
  (`getCenter(slug)`) **e** os cursos daquele centro, filtrando
  `listCourses()` pelo campo `centro` do frontmatter de cada curso.
- `/cursos` (`app/cursos/page.tsx`) é a listagem global de cursos, agrupada por centro.
- Redirects 301 legados em `next.config.ts` (`/secoes/coordenacoes` e
  `/secoes/atleticas` → `/centros/ctc`) preservam links antigos apontados para o
  CTC, já que esse conteúdo virou parte da ficha do centro.
- Conteúdo dos centros vive em `docs/centros/<slug>.md` (frontmatter YAML, mesmo
  padrão das fichas de curso). O loader expõe `listCenters()` / `getCenter()` em
  `lib/content.ts`, e as rotas `GET /api/centros` e `GET /api/centros/{slug}`
  servem esses dados como JSON — mesma arquitetura de fonte única do restante do
  conteúdo institucional.

---

## Stack

| Item | Escolha | Porquê |
|------|---------|--------|
| Framework | **Next.js 15 App Router** | Full-stack em um serviço; SSG nativo para docs/; Route Handlers para API |
| Linguagem | **TypeScript** | Segurança de tipos, menos bugs |
| Estilo | **Tailwind CSS** | Mobile-first, rápido, consistente |
| Loader de Markdown | **gray-matter + marked** | Ler `docs/*.md` com frontmatter YAML |
| Deploy | **Vercel** | Deploy automático por push, sem backend separado |
| Banco (v1.1+) | **Prisma** + SQLite (dev) → **PostgreSQL** (prod) | Simples no início, robusto na produção |

---

## Estrutura do repositório

```
portal-dos-calouros-ufsc/
├── app/
│   ├── api/
│   │   ├── health/route.ts
│   │   ├── sections/route.ts
│   │   ├── sections/[slug]/route.ts
│   │   ├── courses/route.ts
│   │   ├── courses/[slug]/route.ts
│   │   ├── centros/route.ts
│   │   ├── centros/[slug]/route.ts
│   │   └── search/route.ts
│   ├── busca/page.tsx        ← noindex (gera URLs infinitas via ?q=)
│   ├── centros/page.tsx      ← índice de todos os centros
│   ├── centros/[slug]/page.tsx ← página do centro + cursos daquele centro
│   ├── cursos/page.tsx       ← listagem de cursos agrupada por centro
│   ├── cursos/[slug]/page.tsx
│   ├── secoes/[slug]/page.tsx ← faq/checklist/mapa daqui redirecionam 308
│   ├── faq/page.tsx          ← rota canônica do FAQ
│   ├── checklist/page.tsx    ← rota canônica do checklist
│   ├── mapa/page.tsx         ← rota canônica do mapa (com mapa interativo)
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── manifest.ts
│   ├── icon.tsx              ← favicon 32×32 (ImageResponse do next/og)
│   ├── apple-icon.tsx        ← ícone 180×180 para o atalho no iOS
│   ├── opengraph-image.tsx   ← cartão 1200×630 de preview de link
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx              ← Home
│   ├── providers.tsx
│   └── not-found.tsx
│
├── components/               ← Header, Footer, SearchInput, Badge, NavLinks,
│   │                            ThemeToggle, SearchResults, MapView, JsonLd…
│   └── sections/             ← UI estruturada por seção (Faq, Checklist, Ru,
│                                Links, Datas, Instagram, Historias…)
│
├── lib/
│   ├── content.ts            ← loader de Markdown (mapa slug→arquivo; listCenters/getCenter)
│   └── seo.ts                ← SITE_URL, absoluteUrl e builders de JSON-LD
│
├── docs/                     ← FONTE ÚNICA do conteúdo (Markdown)
│   │   ── conteúdo servido pela API ──
│   ├── coordenacoes.md       ← contatos das coordenações do CTC
│   ├── carteira-ru.md        ← como usar o RU e isenção
│   ├── links-importantes.md  ← CAGR, Moodle, e-mail institucional, PRAE...
│   ├── datas-importantes.md  ← calendário acadêmico
│   ├── atleticas-e-festas.md ← atléticas de cada curso e festas tradicionais
│   ├── instagrams.md         ← perfis oficiais e estudantis para acompanhar
│   ├── mapa.md               ← orientação no campus (prédios, RU, BU)
│   ├── historias-e-feedbacks.md ← relatos de veteranos
│   ├── faq.md                ← perguntas frequentes (H2 = categoria, H3 = pergunta)
│   ├── checklist-primeira-semana.md ← passo a passo dos primeiros dias
│   ├── centros/              ← fichas por centro de ensino (frontmatter YAML)
│   │   └── <slug-do-centro>.md
│   └── cursos/               ← fichas por curso (frontmatter YAML)
│       └── <slug-do-curso>.md
│   │   ── documentação de dev (NÃO servida pela API) ──
│   ├── README.md
│   ├── adr/                  ← decisões, uma por arquivo
│   ├── agents/               ← como os agentes usam domínio, tarefas e sessões
│   ├── arquitetura.md
│   ├── identidade-visual.md
│   ├── product-backlog.md
│   ├── SPRINT.md             ← sprint atual + histórico (mantido pelo Product Owner)
│   ├── deploy.md
│   └── _modelo-curso.md      ← template para criar novo curso
│
├── e2e/                      ← testes Playwright (end-to-end)
├── tests/                    ← testes Vitest (unitários de lib/content.ts e lib/seo.ts)
├── scripts/                  ← validate-frontmatter.mjs + geração de ícones do PWA
├── public/icons/
├── playwright.config.ts
├── vitest.config.ts          ← exclui e2e/** para não coletar os specs do Playwright
├── lighthouserc.json         ← thresholds do Lighthouse CI
├── eslint.config.mjs
├── postcss.config.mjs
├── next.config.ts
├── package.json
├── skills-lock.json          ← skills instaladas via `npx skills`
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
├── .claude/                  ← agentes, comandos, skills e hook de verificação
├── CLAUDE.md                 ← regras curtas, lidas em toda sessão
├── CONTEXT.md                ← glossário do domínio
├── PRODUCT.md                ← produto, público e tom
├── README.md
└── CONTRIBUTING.md
```

### Mapa de slugs

| Slug | Arquivo |
|------|---------|
| `coordenacoes` | `docs/coordenacoes.md` |
| `ru` | `docs/carteira-ru.md` |
| `links` | `docs/links-importantes.md` |
| `datas` | `docs/datas-importantes.md` |
| `atleticas` | `docs/atleticas-e-festas.md` |
| `instagrams` | `docs/instagrams.md` |
| `mapa` | `docs/mapa.md` |
| `faq` | `docs/faq.md` |
| `checklist` | `docs/checklist-primeira-semana.md` |
| `historias` | `docs/historias-e-feedbacks.md` |

> **Fonte única:** o conteúdo **fica em `docs/`**. O loader em `lib/content.ts` tem
> um **mapa explícito `slug → arquivo`** (ex.: `coordenacoes` →
> `docs/coordenacoes.md`). Os arquivos de documentação de dev (`arquitetura.md`,
> `identidade-visual.md`, `product-backlog.md`, `SPRINT.md`, `deploy.md`, `README.md`,
> `_modelo-curso.md`, `adr/` e `agents/`) **não** são servidos como conteúdo.

---

## API (v1)

Base: `/api`. Route Handlers Next.js. Respostas em JSON.

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/health` | Healthcheck |
| GET | `/api/sections` | Lista as seções de conteúdo disponíveis |
| GET | `/api/sections/{slug}` | Conteúdo de uma seção (ex.: `coordenacoes`, `ru`, `links`) em HTML/estruturado |
| GET | `/api/courses` | Lista os cursos de todos os centros (a partir do frontmatter das fichas) |
| GET | `/api/courses/{slug}` | Ficha de um curso |
| GET | `/api/centros` | Lista os centros de ensino disponíveis (`docs/centros/`) |
| GET | `/api/centros/{slug}` | Ficha de um centro |
| GET | `/api/search?q=` | Busca no conteúdo institucional |

### v1.1 (com banco de dados)
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/stories` | Enviar história de veterano (entra como *pendente*) |
| GET | `/api/stories` | Listar histórias **aprovadas** |
| POST | `/api/feedback` | Enviar feedback sobre o portal |

Moderação de histórias/feedback: simples no começo (aprovação manual via flag no
banco); painel de moderação é item de backlog.

---

## Modelo de dados

### Conteúdo (Markdown → API, sem banco)
Fichas de curso usam frontmatter (já definido em `_modelo-curso.md`):
```yaml
---
curso: Ciências da Computação
slug: ciencias-da-computacao
centro: CTC
grau: Bacharelado
turno: Diurno
coordenacao: { email: cco@contato.ufsc.br, telefone: "(48) 3721-7553", site: https://cco.ufsc.br/ }
---
```

### Banco de dados (v1.1+)
```
Story
  id            PK
  curso         string (slug do curso)
  autor         string | null   (pode ser anônimo)
  texto         text
  status        enum(pending, approved, rejected)   default pending
  created_at    datetime

Feedback
  id, mensagem, contato?(opcional), created_at

# Futuro (ver roadmap)
ProfessorReview  id, professor, disciplina, nota, texto, status, created_at
Comment          id, entity_type, entity_id, autor, texto, status, created_at
Post (blog)      id, titulo, slug, corpo_md, autor, publicado_em
```

---

## Deploy e ambientes

| Serviço | Variáveis de ambiente |
|---------|-----------------------|
| **Vercel** | Nenhuma obrigatória no momento; `NEXT_PUBLIC_SITE_URL` para SEO (opcional) |

- **CI/CD:** push para `main` → Vercel builda e deploya automaticamente.
- **Domínio:** começa com o subdomínio grátis `*.vercel.app`; domínio próprio é opcional depois.
- **Banco (v1.1+):** SQLite em dev (arquivo local); PostgreSQL gerenciado em prod.

---

## Segurança, ética e conformidade

Pontos que a arquitetura precisa respeitar desde já:

1. **Não oficial:** rodapé fixo em toda página — *"Projeto independente feito por
   estudantes. Não é um site oficial da UFSC."* Nada de brasão/marca oficial.
2. **Dados pessoais:** não publicar dado pessoal de terceiros sem consentimento;
   contatos são apenas os **institucionais** já públicos.
3. **Conteúdo enviado por usuários** (histórias, futuramente comentários e
   avaliações de professores): passa por **moderação** antes de publicar —
   proteção contra difamação e conteúdo ofensivo.
4. **Monetização por divulgação:** anúncios/parcerias devem ser **claramente
   marcados** como publicidade e nunca sugerir endosso da UFSC.

---

## Roadmap de arquitetura (futuras funcionalidades)

Funcionalidades que você pediu para já deixar mapeadas. Não entram na v1, mas a
arquitetura acima comporta todas (ver épicos novos no [backlog](product-backlog.md)):

| Funcionalidade | O que exige | Cuidados |
|----------------|-------------|----------|
| **Avaliação de professores** | Tabela `ProfessorReview`, moderação, autenticação leve | Difamação: moderar; considerar termos de uso |
| **Simulador de grade (tipo MatrUFSC)** | Dados de turmas/horários (fonte: CAGR), motor de conflitos no front | Obter dados de horários de forma sustentável; respeitar termos da UFSC |
| **Blog** | Tabela `Post` (ou Markdown em `docs/blog/`), página de listagem | Curadoria editorial |
| **Comentários** | Tabela `Comment`, moderação, autenticação | Spam e moderação |
| **Monetização (divulgação)** | Slots de anúncio/parceria no front, painel simples | Transparência (marcar como publicidade), LGPD se houver rastreio |

> **Autenticação:** a v1 não tem login. Quando entrarem avaliações/comentários,
> a recomendação é auth leve (ex.: OAuth com Google, ou login institucional) para
> reduzir spam e responsabilizar contribuições.

---

## SEO / AEO / GEO

O portal tem structured data (JSON-LD) montado em `lib/seo.ts` e injetado por
`components/JsonLd.tsx`: `Organization` + `WebSite` sitewide, `FAQPage` em `/faq`,
`Course` nas fichas de curso e `BreadcrumbList` nas páginas aninhadas.

Regras ao mexer nisso:

- O portal é `Organization`, **nunca** `EducationalOrganization`/`CollegeOrUniversity`.
  Marcá-lo como instituição de ensino faz buscadores e assistentes de IA tratarem
  ele como fonte oficial da UFSC — viola a regra inegociável.
- Não declarar `offers`, `hasCourseInstance` ou `courseCode` em `Course`: o portal
  não tem esses dados confirmados, e structured data inventada é pior que ausente.
- `robots.ts` libera os crawlers de IA (GPTBot, ClaudeBot, PerplexityBot…) de
  propósito — ser citado por eles é objetivo do projeto.
- Cada rota tem uma única URL canônica. `/secoes/faq`, `/secoes/checklist` e
  `/secoes/mapa` respondem 308 para as rotas dedicadas; não reintroduzir as duas.

Skills disponíveis para esse trabalho: `seo`, `seo-geo`, `seo-aeo-best-practices`.

---

## Decisões registradas

Cada decisão fica em um arquivo de [`docs/adr/`](adr/). Decisão aceita não se apaga: uma nova a substitui ou emenda.

- [0001](adr/0001-api-so-de-conteudo.md) A API da v1 só serve conteúdo
- [0002](adr/0002-conteudo-hibrido-markdown-e-banco.md) Conteúdo institucional em Markdown, conteúdo de usuário em banco
- [0003](adr/0003-docs-e-a-fonte-unica.md) O conteúdo institucional vive só em `docs/`
- [0004](adr/0004-vite-em-vez-de-nextjs.md) Vite com React em vez de Next.js *(substituída)*
- [0005](adr/0005-sqlite-em-dev-postgres-em-producao.md) SQLite em desenvolvimento, PostgreSQL em produção
- [0006](adr/0006-front-na-vercel-back-no-render.md) Frontend na Vercel e backend no Render *(substituída)*
- [0007](adr/0007-identidade-branco-e-azul.md) Identidade branca e azul, no estilo do Facebook *(substituída)*
- [0008](adr/0008-nextjs-full-stack-na-vercel.md) Next.js 15 App Router full-stack, inteiro na Vercel
- [0009](adr/0009-navegacao-por-centro.md) A navegação parte do centro de ensino
- [0010](adr/0010-o-portal-e-sempre-nao-oficial.md) O portal se apresenta como não oficial em toda superfície
- [0011](adr/0011-nunca-inventar-dado.md) Dado sem fonte oficial fica como `_A preencher_`
- [0012](adr/0012-so-contato-institucional-publico.md) O portal não publica dado pessoal de terceiros sem consentimento
- [0013](adr/0013-merge-e-do-mantenedor.md) Agentes param no Pull Request; o merge é do mantenedor
- [0014](adr/0014-identidade-de-caderno-com-azul-da-ufsc.md) Identidade de caderno de estudante, com o azul da UFSC
