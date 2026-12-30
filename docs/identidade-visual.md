# Identidade Visual — Portal dos Calouros UFSC

O portal parece o **caderno de um calouro**: papel quadriculado, desenhos a caneta e o azul da UFSC. A decisão e as
condições de uso do azul estão na [ADR 0014](adr/0014-identidade-de-caderno-com-azul-da-ufsc.md).

> **Regra inegociável:** nada de brasão, logotipo, sigla desenhada ou azul com amarelo. Toda página diz
> "Feito por estudantes, não oficial" no topo e, no rodapé, **"Projeto independente feito por estudantes. Não é um
> site oficial da UFSC."**

## Elementos

| Elemento | Onde está | Regra |
|---|---|---|
| Papel quadriculado | `body`, em `app/globals.css` | Malha de 24 px, quase invisível |
| Rabiscos | `components/Rabisco.tsx` | Decoração, sempre `aria-hidden`; nunca em cima de texto |
| Margens com rabiscos | `Folha` | Só a partir de 1280 px, onde existe margem |
| Papel rasgado | `Rasgo` | Só na borda do topo azul e da faixa escura |
| Topo das páginas internas | `PageHero` | Título, volta e um rabisco do assunto |
| Rabisco por centro e por guia | `lib/rabiscos.ts` | A ficha do curso usa o do centro dela |

Listas e campos são separados por linha, não por cartão. Use `.card` só quando o bloco precisa de contorno: um
passo do checklist, uma pergunta do FAQ, o mapa.

## Cores

Os tokens ficam em `app/globals.css`, em HSL, e o `tailwind.config.ts` só dá nome a eles. Não use hex em componente.
Exceções: ícones e imagem de preview, porque o `ImageResponse` não lê CSS, e as cores dos marcadores do mapa.

| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--background` | Papel | `0 0% 100%` | `218 55% 9%` |
| `--foreground` | Texto | `219 72% 14%` | `214 45% 95%` |
| `--muted-foreground` | Texto secundário | `219 22% 38%` | `214 30% 78%` |
| `--primary`, `--primary-link` | Botão, link | `217 100% 29%` (`#003893`) | `191 82% 72%` |
| `--primary-on-tint` | Texto sobre `bg-primary/10` | `217 100% 29%` | `191 82% 76%` |
| `--pen` | Rabisco no papel, **nunca texto** | `195 82% 40%` | `195 65% 55%` |
| `--hero`, `--band`, `--pen-light` | Topo, faixa e traço sobre eles | iguais nos dois temas | |

O topo, a faixa e o rodapé são escuros nos dois temas. Eles recebem a classe `dark`, que troca os tokens de texto,
link e foco para os de fundo escuro. Não escreva cor clara à mão dentro deles.

### Contraste medido (WCAG AA pede 4,5:1; 3:1 para texto grande e desenho com função)

| Par | Claro | Escuro |
|---|---|---|
| Texto sobre o papel | 16,8 | 16,4 |
| Texto sobre a linha do quadriculado | 14,9 | 14,9 |
| Texto secundário sobre a linha do quadriculado | 6,1 | 9,6 |
| Texto secundário sobre `--muted` | 6,0 | 8,0 |
| Link sobre a linha do quadriculado | 9,3 | 10,8 |
| Texto do botão sobre `--primary` | 10,5 | 10,8 |
| `--primary-on-tint` sobre `bg-primary/20` | 7,2 | 7,0 |
| `--pen` sobre o papel (só decoração) | 3,7 | 7,5 |

Sobre o topo azul: branco 10,5 e ciano 6,7. Sobre a faixa: texto secundário 9,8 e ciano 11,1.

## Tipografia

A única fonte é a **Schibsted Grotesk**, pelo `next/font` em `app/layout.tsx`, servida do próprio site. A reserva são
as fontes do sistema.

| Elemento | Peso | Tamanho |
|---|---|---|
| H1 da página inicial | 800 | 50 px no celular, 88 px no computador |
| H1 das outras páginas | 800 | 38 px no celular, 60 px no computador |
| H2 | 800 | 24 px (28 a 40 px na página inicial) |
| H3 | 600–800 | 18 a 24 px |
| Corpo | 400 | 16 px |
| Legenda | 400–500 | 14 a 15 px |

## Tom de voz

- Fala de "você" com o calouro. Frases curtas. Explica siglas.
- Acolhedor e direto, sem burocracia. Ex.: *"Você passou. E agora?"*
- Honesto sobre limites: quando algo não está confirmado, diz que não está.

## Acessibilidade — mínimo

- **Foco visível:** o `:focus-visible` global cuida disso. Nunca use `outline-none` sem substituto de 3:1.
- **Nome acessível:** todo `<input>` tem `<label>` ou `aria-label`; ícone decorativo tem `aria-hidden`.
- **Landmarks:** `<header>`, `<main id="main-content">`, `<nav>` e `<footer>`, com o link "Pular para o conteúdo" primeiro.
- **Celular primeiro:** 375 px, sem rolagem lateral, toque mínimo de 44×44 px. Tabela larga rola dentro dela.
