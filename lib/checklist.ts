import type { SectionBlock } from "./content";

type HeadingBlock = Extract<SectionBlock, { type: "heading" }>;

export interface ChecklistPhase {
  heading?: HeadingBlock;
  body: SectionBlock[];
}

/** Divide os blocos em fases, uma por H2. O que vem antes do primeiro H2 fica numa fase sem título. */
export function checklistPhases(blocks: SectionBlock[]): ChecklistPhase[] {
  const phases: ChecklistPhase[] = [];
  let current: ChecklistPhase = { body: [] };
  const flush = () => {
    if (current.heading || current.body.length > 0) phases.push(current);
  };

  for (const block of blocks) {
    if (block.type === "hr") continue;
    if (block.type === "heading" && block.depth === 2) {
      flush();
      current = { heading: block, body: [] };
    } else {
      current.body.push(block);
    }
  }
  flush();
  return phases;
}

export function passoId(fase: number, item: number): string {
  return `passo-${fase}-${item + 1}`;
}

export interface Etapa {
  titulo: string;
  passos: { titulo: string; href: string }[];
}

/**
 * Resumo do checklist para a página inicial: as fases que têm tarefas, com o trecho em
 * negrito de cada tarefa. Sai tudo de `docs/`, sem texto copiado (ADR 0003).
 */
export function etapasDoChecklist(blocks: SectionBlock[], porEtapa: number): Etapa[] {
  return checklistPhases(blocks).flatMap(({ heading, body }, fase) => {
    const lista = body.find((b) => b.type === "list" && b.items.every((i) => i.task));
    if (!heading || lista?.type !== "list") return [];
    return [
      {
        titulo: heading.text.replace(/^\d+\.\s*/, "").replace(/\s*\(.*\)\s*$/, ""),
        passos: lista.items.slice(0, porEtapa).flatMap((item, i) => {
          const negrito = item.text.match(/\*\*(.+?):?\*\*/)?.[1];
          return negrito ? [{ titulo: negrito, href: `/checklist#${passoId(fase, i)}` }] : [];
        }),
      },
    ];
  });
}
