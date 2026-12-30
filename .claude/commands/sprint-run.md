---
description: Executa o sprint aprovado em docs/SPRINT.md — chama os agentes em ordem de dependência e atualiza o status das histórias.
---

Aja como o **Scrum Master** (`.claude/agents/scrum-master.md`) e execute o sprint atual.

1. Leia o primeiro sprint de `docs/SPRINT.md`. Sem história aberta, peça `/sprint-plan` e pare.
2. Para cada história, em ordem de dependência:
   - Marque `In Progress`.
   - Chame os agentes na ordem do `scrum-master.md`. O pedido leva a história inteira, os critérios, as ADRs e os
     arquivos permitidos: o agente não lembra desta conversa.
   - Em paralelo, só histórias que não tocam nos mesmos arquivos. Nesse caso, nenhum agente faz commit nem roda o build.
   - Chame o `tester`. Se falhar, chame o `debugger` **uma vez** e rode o `tester` de novo.
   - Faça o commit da história e chame o `judge` sobre o diff. Se vetar, corrija **uma vez**, com um teste que reproduza a
     falha quando possível, e peça novo veredito.
   - Marque `Done`, ou `Blocked` com o motivo, e siga. Não fique em círculo.
3. Se mudaram dependências, pastas, agentes, skills ou comandos, rode a skill `update-readme`.
4. Resuma o que ficou pronto e o que travou, e sugira `/sprint-review`.
