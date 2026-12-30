import { describe, expect, it } from "vitest";
import { etapasDoChecklist } from "@/lib/checklist";
import { getCourse, getSection, listCenters, listCourses, parseBlocks } from "@/lib/content";
import { organizarFicha } from "@/lib/ficha";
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
- **Subcoordenadora:** Fulana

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
    expect(texto).not.toContain("a@ufsc.br");
    expect(texto).toContain("Fulana");
    expect(texto).toContain("Fontes:");
  });

  it("reúne os campos vazios, mas deixa no lugar o que tem alguma informação", () => {
    expect(ficha.faltando).toEqual(["Empresa júnior", "Dicas de veterano", "Onde estudar / salas"]);
    expect(texto).toContain("pode ser a do centro");
    expect(ficha.secoes.map((s) => s.titulo)).toEqual(["Vida do curso", undefined]);
  });

  it("não perde nenhum link das fichas reais", () => {
    for (const { slug } of listCourses()) {
      const blocks = parseBlocks(getCourse(slug)!.content_md);
      const links = (v: unknown) => new Set(JSON.stringify(v).match(/instagram\.com\/[\w.]+/g));
      expect([slug, links(organizarFicha(blocks, []))]).toEqual([slug, links(blocks)]);
    }
  });
});

it("todo centro tem um desenho próprio", () => {
  const nomes = listCenters().map((c) => rabiscoDoCentro(c.slug));
  expect(new Set(nomes).size).toBe(nomes.length);
  expect(nomes).not.toContain("capelo");
});
