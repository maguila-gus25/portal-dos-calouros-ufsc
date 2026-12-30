# Várias sessões ao mesmo tempo

O [Orca](https://github.com/stablyai/orca) abre sessões do Claude em worktrees. Leia antes o guia da versão
instalada: `orca skills get orchestration`. Sem o Orca, use subagentes ou `git worktree`.

**A sessão principal só coordena:** escreve o pedido, lê o diff, chama o `judge` e abre ou revisa o PR. As filhas
implementam. O merge continua sendo do mantenedor.

## O que todo pedido a uma filha diz

- O que ler antes, o critério de aceite e os arquivos que ela pode tocar.
- Rodar `npm ci` primeiro: worktree nova vem sem `node_modules`.
- Só ambiente local e dado inventado.
- Não fazer merge, push forçado nem mudança na nuvem. Não mudar `SPRINT.md` nem o backlog.
- Não usar `pkill` nem `killall`: derruba as outras sessões.
- Rodar as verificações, abrir PR e responder com o número dele, o que decidiu sozinha e o que não testou.

## Limites

- Até 4 sessões. Duas nunca mexem no mesmo arquivo central: `lib/content.ts`, `app/globals.css`, `package.json`.
- O e2e usa a porta 3000 e reaproveita o servidor que estiver nela. Rode em uma worktree por vez, ou ele testa o
  código da outra.
- No mesmo diretório, só um agente roda `npm run build` e só um faz commit. Em paralelo já deu corrida no índice
  do git e build quebrado (Sprint 30).
- Depois de iniciar, encerre o turno: o Orca avisa quando houver resposta.
- Terminou e está na `main`: encerre a sessão e apague a pasta e o ramo.
