import { normalizeText, type SectionBlock } from "./content";

export interface FichaSecao {
  titulo?: string;
  blocks: SectionBlock[];
}

export interface Ficha {
  /** O que a ficha diz sobre a coordenação e que ainda não está nos campos estruturados. */
  coordenacao: SectionBlock[];
  secoes: FichaSecao[];
  /** Nomes dos campos ainda `_A preencher_`, reunidos num aviso só. */
  faltando: string[];
}

const PENDENTE = /^_A preencher_\s*(\([^]*\))?\s*\.?$/;
const ITEM = /^\*\*(.+?):?\*\*:?\s*([^]*)$/;

export function pendente(valor: unknown): boolean {
  return typeof valor !== "string" || valor.trim() === "" || valor.trim().startsWith("_A preencher_");
}

const texto = (html: string) => html.replace(/<[^>]+>/g, "").trim();
const igual = (valor: string) => normalizeText(valor.replace(/[<>*_`]/g, "")).replace(/\s+/g, " ").trim();

/**
 * Organiza a ficha para a tela sem perder dado: tira da seção "Coordenação" só as linhas
 * cujo valor é idêntico ao de um campo já mostrado, e reúne os campos vazios.
 */
export function organizarFicha(blocks: SectionBlock[], jaMostrados: string[]): Ficha {
  const mostrados = new Set(jaMostrados.map(igual));
  const partes: FichaSecao[] = [{ blocks: [] }];
  for (const block of blocks) {
    if (block.type === "hr") partes.push({ blocks: [] });
    else if (block.type === "heading" && block.depth === 2) partes.push({ titulo: block.text, blocks: [] });
    else partes[partes.length - 1].blocks.push(block);
  }

  const ficha: Ficha = { coordenacao: [], secoes: [], faltando: [] };
  for (const { titulo, blocks: corpo } of partes) {
    const ehCoordenacao = titulo === "Coordenação";
    const restantes = corpo.flatMap((block): SectionBlock[] => {
      if (block.type === "paragraph" && titulo && /^<em>A preencher<\/em>\s*(\([^]*\))?\.?$/.test(block.html.trim())) {
        ficha.faltando.push(titulo);
        return [];
      }
      if (block.type !== "list") return [block];
      const items = block.items.filter((item) => {
        const [, rotulo, valor = item.text] = item.text.match(ITEM) ?? [];
        if (PENDENTE.test(valor.trim())) {
          const nome = rotulo ?? titulo;
          if (nome) ficha.faltando.push(nome);
          return false;
        }
        return !(ehCoordenacao && mostrados.has(igual(valor)));
      });
      return items.length > 0 ? [{ ...block, items }] : [];
    });
    // Uma seção que ficou só com "(ver também …)" não informa nada por si.
    const temConteudo = restantes.some((b) => b.type !== "paragraph" || !texto(b.html).startsWith("(ver também"));
    if (ehCoordenacao) ficha.coordenacao = temConteudo ? restantes : [];
    else if (temConteudo) ficha.secoes.push({ titulo, blocks: restantes });
  }
  ficha.faltando = [...new Set(ficha.faltando)];
  return ficha;
}
