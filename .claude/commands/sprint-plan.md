---
description: Planeja o próximo sprint — revisa o backlog, escreve o plano em docs/SPRINT.md e para, à espera do ok do mantenedor.
---

Aja como o **Scrum Master** (`.claude/agents/scrum-master.md`) e planeje o sprint.

1. Leia o primeiro sprint de `docs/SPRINT.md` (o arquivo é longo) e as histórias abertas de `docs/product-backlog.md`.
   Se há sprint ativo sem review, pare e peça `/sprint-review`.
2. Chame o `product-owner` para revisar o backlog diante de `git log --oneline -10` e dizer quais histórias estão prontas:
   sem dependência aberta e sem decisão pendente do mantenedor.
3. Escolha poucas histórias, em ordem de dependência, que caibam em um `/sprint-run`. História média ou grande precisa de
   spec em `.scratch/<assunto>/` (veja `docs/agents/issue-tracker.md`).
4. Crie o ramo a partir da `main` atualizada e escreva o sprint no topo de `docs/SPRINT.md`:
   ```markdown
   # Sprint <N>

   ## Objetivo
   <uma ou duas frases>

   ## Histórias
   | História | ID | Agente | Arquivos | Status |
   |----------|----|--------|----------|--------|
   | <história> | B-XX | <agente> | <o que pode tocar> | Not Started |

   ## Critérios de aceite
   - **B-XX:** <o que alguém consegue conferir>

   ## Definition of Done
   - [ ] lint, tipos, testes, frontmatter e build passam
   - [ ] e2e passa, se tela, rota ou navegação mudou
   - [ ] tela nova aberta em 375 px, claro e escuro
   - [ ] veredito do judge: aprovado
   - [ ] backlog atualizado
   ```
5. Mostre o plano em poucas linhas, com as perguntas que só o mantenedor responde, e **pare**. A implementação só começa
   depois do ok, também dentro do `/sprint-cycle`.
