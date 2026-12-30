# Portal dos Calouros UFSC

Guia feito por estudantes para calouros da UFSC: coordenações, RU, links, datas, atléticas, mapa e
fichas de curso. **Não é um site oficial da UFSC.**

**Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind 3 e npm, em um projeto só, hospedado na
Vercel. As páginas são estáticas e a API são Route Handlers em `app/api/`. `lib/content.ts` lê `docs/*.md`
com gray-matter e marked. Não há banco, login nem backend separado.

## Invariantes

Código ou conteúdo que viola um destes é um bug.

1. **Sempre não oficial.** Toda página tem o rodapé *"Projeto independente feito por estudantes. Não é um
   site oficial da UFSC."* Nada de brasão, logotipo ou cores que sugiram vínculo; o azul da UFSC só
   nas condições da [ADR 0014](docs/adr/0014-identidade-de-caderno-com-azul-da-ufsc.md). Nos dados estruturados o
   portal é `Organization`, nunca instituição de ensino. [ADR 0010](docs/adr/0010-o-portal-e-sempre-nao-oficial.md)
2. **Nunca inventar dado.** Todo dado factual tem fonte oficial. Sem fonte, o campo fica `_A preencher_`.
   [ADR 0011](docs/adr/0011-nunca-inventar-dado.md)
3. **O conteúdo vive só em `docs/`.** Texto institucional não se copia para `app/` nem `components/`.
   [ADR 0003](docs/adr/0003-docs-e-a-fonte-unica.md)
4. **Sem dado pessoal de terceiros.** Só contato institucional já público; história só com consentimento.
   [ADR 0012](docs/adr/0012-so-contato-institucional-publico.md)
5. **Uma URL canônica por página.** `/secoes/faq`, `/secoes/checklist` e `/secoes/mapa` redirecionam para as
   rotas próprias. Detalhes em [arquitetura.md](docs/arquitetura.md).

## O que você pode fazer sozinho

- **Pode, sem perguntar:** criar ramo, fazer commit, push do ramo e abrir PR.
- **Só com pedido do mantenedor:** merge (publica o site), push forçado, qualquer gasto, conta nova, mudança na
  Vercel ou em permissões. O limite de gasto é zero. [ADR 0013](docs/adr/0013-merge-e-do-mantenedor.md)

## Onde fica cada coisa

| Assunto | Arquivo |
|---|---|
| Termos do domínio e sinônimos a evitar | [CONTEXT.md](CONTEXT.md) |
| Produto, público e tom | [PRODUCT.md](PRODUCT.md) |
| Decisões e o porquê | [docs/adr/](docs/adr/) |
| Estrutura do repositório, rotas, slugs, SEO | [docs/arquitetura.md](docs/arquitetura.md) |
| Cores, tipografia, contraste | [docs/identidade-visual.md](docs/identidade-visual.md) |
| O que construir e a ordem | [docs/product-backlog.md](docs/product-backlog.md) |
| Sprint atual e histórico | [docs/SPRINT.md](docs/SPRINT.md) (longo: leia só o primeiro sprint) |
| Tarefas, triagem, sessões paralelas | [docs/agents/](docs/agents/) |
| Publicação | [docs/deploy.md](docs/deploy.md) |
| Modelo de ficha de curso | [docs/_modelo-curso.md](docs/_modelo-curso.md) |

## Comandos

```bash
npm run dev               # localhost:3000
npm run lint
npx --no-install tsc --noEmit
npm test                  # Vitest: tests/
npm run validate:content  # frontmatter de docs/cursos e docs/centros
npm run build
npm run test:e2e          # Playwright sobre o build de produção
```

Ao terminar, o hook `.claude/hooks/verificar.sh` roda lint, tipos, testes e frontmatter se algo mudou. Ele não
roda o build nem o e2e. Worktree nova precisa de `npm ci`.

## Agentes

| Agente | Quando usar |
|---|---|
| `scrum-master` | Coordenar um sprint; é o único que despacha os outros |
| `product-owner` | Transformar pedido em história com critério de aceite |
| `architect` | Decisão estrutural, registrada em ADR |
| `ui-ux-designer` | Design system e spec de tela |
| `content-editor` | Conteúdo em `docs/`, com fonte oficial |
| `frontend-dev` | Páginas e componentes |
| `backend-dev` | `app/api/`, `lib/` e scripts |
| `tester` | Rodar as verificações e relatar, sem corrigir |
| `debugger` | Achar a causa raiz e corrigir |
| `judge` | Veredito final, só leitura |

Ainda não existem, por falta de trabalho para eles: `dba`, `compliance-researcher` e `security-auditor`. Crie-os
antes de começar B-37, B-50 ou B-56 (banco, login, dado pessoal).

## Como trabalhar

- **GitHub Flow.** Nunca faça commit nem push direto em `main`. Ramos: `feat/`, `fix/`, `docs/`, `content/`, `chore/`.
- **Commits** em português, `tipo(escopo): descrição`, até 72 caracteres. Detalhes na skill `commit-conventions`.
- A menor mudança completa, com teste do que é novo. Decisão estrutural vira ADR antes do código.
- Consulte a documentação atual (context7) antes de usar API de biblioteca.
- Tela nova é aberta no navegador em 375 px, nos modos claro e escuro.
- O `judge` confere o diff antes do PR. Diga sempre o que foi testado e o que não foi.
- Se houver `graphify-out/`, pergunte ao mapa (`graphify query "..."`) antes de sair lendo arquivos.
- Nas skills: "`architect`" é sempre o agente daqui. `principle-never-block-on-the-human` não vale contra a
  seção "O que você pode fazer sozinho". Do `impeccable`, use só refinamento (`audit`, `critique`, `polish`,
  `adapt`, `clarify`, `harden`); a identidade já está decidida, e hooks, login e sorteio de estilos ficam desligados.

## Nunca vai para o git

`.env*`, chave, token, dado real de usuário, `graphify-out/`, relatórios de teste. Este repositório é público.
