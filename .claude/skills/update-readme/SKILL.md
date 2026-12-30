---
name: update-readme
description: Atualiza as seções do README.md raiz que descrevem o repositório (stack, estrutura, agentes, comandos, scripts) a partir do estado atual, preservando o texto escrito à mão. Use após mudar dependências, pastas de topo, agentes, skills ou comandos — ou quando pedido.
---

# Update README

O `README.md` é a porta de entrada para pessoas. Ele resume e aponta; o detalhe fica em `docs/`.

1. **Leia o estado real:** `package.json` (versões e scripts), `ls` da raiz, `.claude/agents`, `.claude/commands`,
   `docs/arquitetura.md` e o topo de `docs/product-backlog.md`.
2. **Preserve** tudo entre `<!-- manual:start -->` e `<!-- manual:end -->`, e o aviso de que o portal não é oficial.
3. **Corrija só o que ficou falso.** Não reescreva o arquivo inteiro nem mude a ordem das seções. Confira:
   - Stack: versões principais do `package.json`.
   - Estrutura: pastas de topo que existem.
   - Agentes e comandos: uma linha por arquivo, tirada do `description`.
   - Scripts: os que existem no `package.json`.
   - Roadmap: só o que o backlog confirma.
4. **Não invente.** Sem fonte no repositório, deixe de fora.
5. Confira que todo caminho e link relativo citado existe.
