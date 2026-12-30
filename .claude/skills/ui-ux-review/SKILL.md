---
name: ui-ux-review
description: Auditoria de design e acessibilidade das páginas/componentes contra o design system branco+azul (estilo Facebook) de docs/identidade-visual.md — verifica tipografia, espaçamento, uso correto de cores, mobile-first, modo escuro e acessibilidade WCAG AA. Use após implementar ou modificar seções de UI, antes de /sprint-review, ou quando pedido explicitamente.
---

# UI/UX Review

Audite o estado atual do site contra `docs/identidade-visual.md`. Produza uma tabela de findings; não corrija os problemas — passe para `frontend-dev`.

## Checklist

### Tipografia
- A única fonte é a Inter, pelo `next/font`, com as do sistema como reserva. Nenhuma fonte vem de CDN.
- Hierarquia clara: título de seção > body > legenda — consistente entre todas as páginas.
- Comprimento de linha do body legível (~60-80 chars) — verificar uso de `max-w-*` em blocos de texto.

### Espaçamento & Layout
- Seções usam ritmo vertical consistente — verificar outliers com valores hardcoded.
- Conteúdo respeita largura máxima e padding horizontal definidos em `docs/identidade-visual.md`.
- Layouts não quebram nos breakpoints principais: mobile 375px, tablet 768px, desktop 1280px.

### Cores & Contraste
- Nenhuma cor fora dos tokens — buscar `#[0-9a-fA-F]{3,8}` e `rgb(` em `app/` e `components/`. Exceções legítimas:
  `globals.css`, os ícones e a imagem de preview (`ImageResponse` não lê CSS).
- Os quatro azuis estão no lugar certo: `--primary-link` em texto, `--primary-on-tint` sobre fundo azulado,
  `--primary-button` só como fundo de botão. Valores e pares medidos em `docs/identidade-visual.md`.
- Todo texto passa em WCAG AA (4,5:1; 3:1 para texto grande), nos dois modos. Meça, não estime.

### Mobile-first
- **Todos os componentes funcionam e são legíveis em 375px** — prioridade máxima.
- Tabelas responsivas — sem overflow horizontal em mobile.
- Botões e links com área de toque adequada (mínimo 44×44px).
- Nada se sobrepõe ou fica cortado em telas pequenas.

### Modo escuro
- Nenhum `bg-white`/`text-black` fixo que quebre o modo escuro.
- Tokens da classe `.dark` conforme `docs/identidade-visual.md`.

### Acessibilidade
- Landmarks semânticos: `<header>`, `<main>`, `<nav>`, `<footer>` presentes e corretos.
- Imagens com `alt` texto significativo (ou `alt=""` se puramente decorativo).
- Elementos interativos com estados de foco visíveis e nomes acessíveis.

### Rodapé obrigatório
- **Toda página** deve conter: *"Projeto independente feito por estudantes. Não é um site oficial da UFSC."*

## Formato de output

```
| Severidade | Área | Arquivo:Linha | Finding | Fix sugerido |
|------------|------|---------------|---------|-------------|
| blocker/major/minor | ... | ... | ... | ... |
```

Agrupar por severidade, blockers primeiro. Se tudo passar, dizer explicitamente — não inventar nitpicks.
