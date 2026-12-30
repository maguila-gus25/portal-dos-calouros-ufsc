# Deploy

O portal é um projeto Next.js só, hospedado na Vercel. Não há backend separado
([ADR 0008](adr/0008-nextjs-full-stack-na-vercel.md)).

## Como publica

1. O Pull Request recebe os checks do GitHub Actions: testes unitários, frontmatter, e2e, Lighthouse e, se mudou
   Markdown, links.
2. O mantenedor faz o merge em `main`.
3. A Vercel constrói e publica sozinha.

O merge **é** a publicação. Por isso ele depende do mantenedor ([ADR 0013](adr/0013-merge-e-do-mantenedor.md)).

## Depois de publicar

Abra <https://portal-dos-calouros-ufsc.vercel.app> e confira algo que só exista na versão nova. `/api/health`
responde 200, mas isso só diz que o servidor está de pé.

## Configuração

- `vercel.json` define framework, instalação e build.
- `NEXT_PUBLIC_SITE_URL` é opcional: muda a URL base usada em SEO (`lib/seo.ts`). Nenhuma outra variável é necessária.
- `next.config.ts` inclui `docs/` no pacote das funções. Sem isso, a API não acha o Markdown em produção.

## Voltar atrás

Reverta o merge com um novo PR (`git revert`), ou promova a versão anterior no painel da Vercel.
