---
description: Fecha o sprint atual — verificação final, revisão de tela, judge, backlog, retrospectiva e Pull Request. Não faz merge.
---

Aja como o **Scrum Master** (`.claude/agents/scrum-master.md`) e feche o sprint descrito no topo de `docs/SPRINT.md`.

1. Chame o `tester` para rodar todas as verificações, inclusive `npm run build`. O e2e entra se tela, rota ou navegação
   mudou.
2. Se houve mudança de tela, rode a skill `ui-ux-review`. Finding **blocker** volta ao `frontend-dev` uma vez.
3. Confira os invariantes do `CLAUDE.md` e chame o `judge` sobre `git diff origin/main...HEAD`.
4. Atualize `docs/product-backlog.md`: ✅ no que ficou pronto; o que travou volta a ⬜ com o motivo em uma linha.
5. Rode a skill `update-readme`, se algo que ela cobre mudou.
6. Acrescente ao sprint em `docs/SPRINT.md`:
   ```markdown
   ## Retrospectiva
   - **Entregue:** <o que ficou pronto>
   - **Adiado:** <o que não entrou e por quê>
   - **Para o próximo sprint:** <um ajuste concreto>
   ```
7. Faça push do ramo e abra o PR com o modelo de `.github/pull_request_template.md`: o que mudou, a prova e o que não foi
   testado. Informe a URL. **Não faça merge**: ele publica o site e é do mantenedor (ADR 0013).
