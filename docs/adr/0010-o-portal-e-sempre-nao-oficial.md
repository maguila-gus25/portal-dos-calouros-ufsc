---
status: accepted
date: 2026-09-04
---

# O portal se apresenta como não oficial em toda superfície

O calouro decide matrícula e prazo com base no que lê. Se confundir o portal com a UFSC, ele cobra da pessoa errada e confia mais do que deveria.

**Regras:**

- Toda página traz o rodapé: *"Projeto independente feito por estudantes. Não é um site oficial da UFSC."*
- Nunca usar brasão, logotipo ou cores da UFSC de forma que sugira vínculo. O azul é permitido nas condições da
  [ADR 0014](0014-identidade-de-caderno-com-azul-da-ufsc.md).
- Nos dados estruturados, o portal é `Organization`, nunca `EducationalOrganization` nem `CollegeOrUniversity`. Buscadores e assistentes de IA tratariam o portal como fonte oficial.
- Publicidade, se houver, é marcada como publicidade e nunca sugere endosso da UFSC.

**Descartado:** avisar só na página inicial ou em uma página "Sobre", porque muita gente chega direto na ficha do curso pelo buscador.
