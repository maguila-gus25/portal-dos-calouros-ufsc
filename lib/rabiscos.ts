import type { NomeRabisco } from "@/components/Rabisco";

/** Um desenho por centro; a ficha do curso usa o do centro dele. */
const POR_CENTRO: Record<string, NomeRabisco> = {
  cca: "broto",
  ccb: "folha",
  cce: "balao",
  ccj: "balanca",
  ccs: "coracao",
  cds: "bola",
  ced: "lapis",
  cfh: "globo",
  cfm: "atomo",
  cse: "grafico",
  ctc: "notebook",
  ctj: "engrenagem",
  cts: "raio",
};

const POR_SECAO: Record<string, NomeRabisco> = {
  coordenacoes: "balao",
  ru: "prato",
  links: "notebook",
  datas: "calendario",
  atleticas: "bola",
  instagrams: "camera",
  mapa: "alfinete",
  historias: "livro",
  faq: "pergunta",
  checklist: "mochila",
};

export const rabiscoDoCentro = (slug?: string | null): NomeRabisco => POR_CENTRO[slug?.toLowerCase() ?? ""] ?? "capelo";
export const rabiscoDaSecao = (slug: string): NomeRabisco => POR_SECAO[slug] ?? "livro";
