---
status: accepted
date: 2026-07-29
---

# A navegação parte do centro de ensino

**Contexto:** o portal nasceu focado só no CTC (Centro Tecnológico), com `/cursos`
listando todas as fichas de curso em uma lista plana e `/secoes/coordenacoes` +
`/secoes/atleticas` cobrindo só o CTC. O épico **E14** expandiu o escopo para
todos os centros de ensino da UFSC (CCA, CSE, CCE, CCS publicados até o Sprint 15,
além do CTC), o que tornou a listagem plana de cursos pouco escalável e a
identidade "portal do CTC" desatualizada.

**Decisão:** introduzir `docs/centros/<slug>.md` como fonte única do conteúdo de
cada centro (mesmo padrão de frontmatter YAML das fichas de curso), com
`listCenters()`/`getCenter()` em `lib/content.ts` e as rotas `GET /api/centros` e
`GET /api/centros/{slug}`. A navegação do calouro passa a ser
`/ → /centros → /centros/[slug] → /cursos/[slug]`: a página de cada centro lista
os cursos daquele centro (filtrando `listCourses()` pelo campo `centro`).
`/cursos` vira um `permanentRedirect("/centros")`, e os links legados
`/secoes/coordenacoes` e `/secoes/atleticas` (conteúdo específico do CTC) recebem
redirect 301 para `/centros/ctc` em `next.config.ts`. Header, hero e navegação
deixam de mencionar "CTC" como identidade do portal.

**Consequências:**
- `docs/cursos/<slug>.md` continua sendo a fonte única das fichas de curso; o
  campo `centro` do frontmatter agora determina em qual página de centro o curso
  aparece listado.
- Links antigos para `/cursos` e para as seções de coordenações/atléticas do CTC
  continuam funcionando via redirect permanente (301), sem quebrar SEO nem
  favoritos salvos por usuários.
- Novos centros (B-60: CCJ, CFH, CFM) só exigem criar `docs/centros/<slug>.md` —
  nenhuma mudança de código é necessária para listá-los em `/centros`.


**Emenda (Sprint 17):** `/cursos` deixou de redirecionar. Hoje é uma listagem global dos cursos, agrupada por centro. A navegação por centro continua sendo a principal.
