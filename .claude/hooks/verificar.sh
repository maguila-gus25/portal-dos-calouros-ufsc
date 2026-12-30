#!/bin/bash
# Quando o Claude termina, confere o que mudou. Se falhar, devolve o erro uma vez.
entrada=$(cat)
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
command -v jq >/dev/null 2>&1 || exit 0

# O que, ao mudar, pede verificação. Só entra o que existe.
caminhos=()
for c in app components lib tests e2e scripts docs package.json package-lock.json tsconfig.json \
  eslint.config.mjs vitest.config.ts next.config.ts tailwind.config.ts; do
  [ -e "$c" ] && caminhos+=("$c")
done
[ ${#caminhos[@]} -gt 0 ] || exit 0

# Do mais rápido ao mais lento. Build e e2e ficam para o tester e o CI.
verificar() {
  npm run --silent validate:content &&
  npx --no-install tsc --noEmit &&
  npm test --silent &&
  npm run --silent lint
}

# Impressão digital do conteúdo, com ou sem commit, sem tocar no índice do git.
marca=$(git rev-parse --git-path verificado) || exit 0
indice=$(mktemp) && cp "$(git rev-parse --git-path index)" "$indice"
estado=$(GIT_INDEX_FILE=$indice git add -A -- "${caminhos[@]}" 2>/dev/null
  GIT_INDEX_FILE=$indice git ls-files -s -- "${caminhos[@]}" | shasum)
rm -f "$indice"
[ "$estado" = "$(cat "$marca" 2>/dev/null)" ] && exit 0

# Worktree nova: avisa, mas não marca como conferido.
if [ ! -d node_modules ]; then
  jq -n '{systemMessage: "Verificação não rodou: falta node_modules. Rode npm ci."}'
  exit 0
fi

if saida=$(verificar 2>&1); then
  echo "$estado" > "$marca"
  jq -n '{systemMessage: "Frontmatter, tipos, testes e lint passaram."}'
elif [ "$(jq -r '.stop_hook_active // false' <<< "$entrada")" = true ]; then
  # Já voltou uma vez: para aqui, para não ficar em círculo.
  jq -n '{systemMessage: "A verificação continua falhando."}'
else
  jq -n --arg s "$(tail -c 4000 <<< "$saida")" \
    '{decision: "block", reason: ("A verificação falhou. Corrija a causa, ou explique por que não dá agora.\n\n" + $s)}'
fi
