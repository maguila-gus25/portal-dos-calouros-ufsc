# Glossário do portal

Código, tela, issue e commit usam o mesmo termo. Cada bloco traz a definição e os sinônimos a evitar.

**Portal**
O site e o repositório deste projeto. É feito por estudantes e não tem vínculo com a UFSC.
_Avoid_: site da UFSC, portal oficial, plataforma

**Calouro**
Quem acabou de entrar em um curso de graduação da UFSC. É o leitor principal, quase sempre no celular.
_Avoid_: usuário, aluno novo, ingressante

**Veterano**
Estudante que já passou por ao menos um semestre e contribui com história, dica ou correção.
_Avoid_: aluno antigo, contribuidor

**Mantenedor**
Quem cuida do repositório, revisa e faz o merge.
_Avoid_: admin, dono, equipe da UFSC

**Centro**
Unidade de ensino da UFSC que reúne cursos, como CTC ou CCA. Tem slug próprio em `docs/centros/`.
_Avoid_: faculdade, departamento, instituto

**Campus**
Lugar físico, como Trindade, Joinville ou Araranguá. Um campus pode ter vários centros.
_Avoid_: centro (quando se fala do lugar), sede

**Curso**
Graduação oferecida por um centro. O campo `centro` do frontmatter liga os dois.
_Avoid_: graduação, faculdade

**Ficha**
Arquivo Markdown com frontmatter que descreve um curso (`docs/cursos/`) ou um centro (`docs/centros/`).
_Avoid_: página, perfil, card

**Seção**
Tema geral do portal servido por slug, como RU, links ou datas. Não é uma parte de uma página.
_Avoid_: categoria, tópico

**Slug**
Identificador na URL. O de uma seção vem do mapa em `lib/content.ts` e pode diferir do nome do arquivo
(`ru` lê `carteira-ru.md`).
_Avoid_: id, código

**Coordenação**
Setor da UFSC responsável por um curso. O portal publica só o contato institucional.
_Avoid_: secretaria, direção

**Centro Acadêmico (CA)**
Entidade estudantil de um curso. Não confundir com centro.
_Avoid_: centro (sozinho), diretório

**Atlética**
Associação esportiva e de eventos dos estudantes de um ou mais cursos.
_Avoid_: time, torcida

**RU**
Restaurante Universitário. Explique a sigla na primeira vez em cada página.
_Avoid_: bandejão, refeitório

**História**
Relato de veterano, enviado por issue com consentimento e revisado antes de publicar.
_Avoid_: depoimento, post, review

**Fonte oficial**
Página da UFSC ou da coordenação, PDF oficial ou perfil institucional verificado. Grupo de mensagem não é fonte.
_Avoid_: referência, fonte confiável

**`_A preencher_`**
Valor de um campo sem fonte oficial. É válido e fica visível, para convidar quem sabe a contribuir.
_Avoid_: TODO, N/A, "em breve", campo vazio

**Sugerir correção**
Link que abre uma issue no GitHub já preenchida com a página de origem. Vai para os mantenedores, não para a UFSC.
_Avoid_: reportar erro, fale conosco, suporte
