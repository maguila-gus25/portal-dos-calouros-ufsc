import { describe, expect, it } from "vitest";
import { etapasDoChecklist } from "@/lib/checklist";
import { getCourse, getSection, listCenters, listCourses, parseBlocks, type SectionBlock } from "@/lib/content";
import { organizarFicha, pendente } from "@/lib/ficha";
import { rabiscoDoCentro } from "@/lib/rabiscos";

describe("etapasDoChecklist", () => {
  it("lê do checklist real as fases com tarefas, sem número nem parênteses no título", () => {
    const etapas = etapasDoChecklist(getSection("checklist")!.blocks, 4);
    expect(etapas).toHaveLength(3);
    expect(etapas[0].titulo).toBe("Antes de chegar");
    expect(etapas[0].passos[0]).toEqual({ titulo: "Ativar o idUFSC", href: "/checklist#passo-1-1" });
    for (const { passos } of etapas) expect(passos).toHaveLength(4);
  });
});

describe("organizarFicha", () => {
  const md = `## Coordenação
- **E-mail:** a@ufsc.br
- **E-mail da secretaria:** a@ufsc.br
- **Subcoordenadora:** Fulana
- **Sala / prédio:** _A preencher_ (Bloco H do CFH — ver [Mapa](../mapa.md))

(ver também [Coordenações](../coordenacoes.md))

## Vida do curso
- **Atlética:** _A preencher_ — pode ser a do centro
- **Empresa júnior:** _A preencher_

## Dicas de veterano
- _A preencher_ (professores, materiais).

## Onde estudar / salas
_A preencher_

---

**Fontes:** site`;
  const ficha = organizarFicha(parseBlocks(md), ["a@ufsc.br"]);
  const texto = JSON.stringify(ficha);

  it("tira só o que já apareceu nos campos e mantém o resto", () => {
    expect(texto).not.toContain("E-mail:");
    expect(texto).toContain("E-mail da secretaria");
    expect(texto).toContain("Fulana");
    expect(texto).toContain("Fontes:");
  });

  it("reúne os campos vazios, mas deixa no lugar o que tem alguma informação", () => {
    expect(ficha.faltando).toEqual(["Empresa júnior", "Dicas de veterano", "Onde estudar / salas"]);
    expect(texto).toContain("pode ser a do centro");
    expect(texto).toContain("Bloco H do CFH");
    expect(ficha.secoes.map((s) => s.titulo)).toEqual(["Vida do curso", undefined]);
  });

  it("nas fichas reais, só some o que a tela já mostra ou a nota padrão do modelo", () => {
    const itens = (blocks: SectionBlock[]) =>
      blocks.flatMap((b) => (b.type === "list" ? b.items.map((i) => i.text) : b.type === "paragraph" ? [b.html] : []));
    for (const { slug } of listCourses()) {
      const course = getCourse(slug)!;
      const mostrados = Object.values(course.metadata.coordenacao ?? {}).filter((v): v is string => !pendente(v));
      const blocks = parseBlocks(course.content_md);
      const { coordenacao, secoes } = organizarFicha(blocks, mostrados);
      const ficou = new Set(itens([...coordenacao, ...secoes.flatMap((s) => s.blocks)]));
      const perdidos = itens(blocks).filter(
        (t) =>
          !ficou.has(t) &&
          !mostrados.some((v) => t.replace(/[<>]/g, "").endsWith(`** ${v}`)) &&
          !/A preencher(_|<\/em>)( \((disciplinas puxadas|laboratórios, salas de estudo —)[^]*\))?\.?$/.test(t) &&
          !t.startsWith("(ver também")
      );
      expect([slug, perdidos]).toEqual([slug, []]);
    }
  });
});

it("todo centro tem um desenho próprio", () => {
  const nomes = listCenters().map((c) => rabiscoDoCentro(c.slug));
  expect(new Set(nomes).size).toBe(nomes.length);
  expect(nomes).not.toContain("capelo");
});
