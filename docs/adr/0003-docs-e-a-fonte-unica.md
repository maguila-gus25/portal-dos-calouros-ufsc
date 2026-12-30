---
status: accepted
date: 2026-07-14
---

# O conteúdo institucional vive só em `docs/`

A informação é editada em um lugar e o site reflete. `lib/content.ts` lê os arquivos por um mapa explícito de slug para arquivo, então a documentação de desenvolvimento em `docs/` não é servida.

**Descartado:** uma pasta `content/` separada, ou copiar dados para dentro de componentes.

**Consequência:** telefone, data, e-mail ou texto institucional escrito direto em `app/` ou `components/` é um bug.
