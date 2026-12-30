---
status: accepted
date: 2026-07-15
---

# Next.js 15 App Router full-stack, inteiro na Vercel

**Contexto:** a stack Vite (frontend) + FastAPI/Render (backend) exigia dois serviços
independentes, latência de rede entre eles, configuração de CORS e variáveis de
ambiente de URL. O conteúdo do portal é majoritariamente estático (Markdown em
`docs/`), o que favorece SSG.

**Decisão:** migrar para Next.js 15 App Router full-stack hospedado inteiramente na
Vercel. O frontend usa SSG/SSR nativo; a API é implementada como Route Handlers em
`app/api/`. O loader de Markdown (`lib/content.ts`) usa `gray-matter` + `marked` —
equivalente funcional ao `python-frontmatter` + `markdown-it-py` do backend Python
descartado.

**Consequências:**
- Não há mais backend Python nem deploy no Render.
- Todos os agentes (backend-dev, frontend-dev) devem operar no mesmo projeto Next.js.
- Banco de dados futuro (v1.1+) será integrado via Prisma, não SQLAlchemy.
- Substitui a [ADR 0004](0004-vite-em-vez-de-nextjs.md) e a [ADR 0006](0006-front-na-vercel-back-no-render.md).
