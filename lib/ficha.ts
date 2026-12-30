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

// Rótulos que os campos da tela já dizem. "E-mail da secretaria" ou "WhatsApp" dizem mais, então a linha fica.
const ROTULO_COMUM = /^(e-mail|telefone|sala|prédio|sala \/ prédio|atendimento|site)$/i;
const ITEM = /^\*\*(.+?):?\*\*:?\s*([^]*)$/;

export function pendente(valor: unknown): boolean {
  return typeof valor !== "string" || valor.trim() === "" || valor.trim().startsWith("_A preencher_");
}

// Preserva os autolinks do Markdown (`<https://…>`).
const texto = (html: string) => html.replace(/<(?!http)[^>]+>/g, "").trim();

/**
 * O campo não diz nada além de "A preencher". Se a nota entre parênteses cita um lugar, uma sigla,
 * um número ou um link ("Bloco H do CFH"), ela informa, e a linha continua na ficha.
 */
function vazio(valor: string): boolean {
  const limpo = texto(valor).replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/_/g, "");
  const m = limpo.match(/^A preencher\s*(?:\(([^]*)\))?\s*\.?$/);
  return m !== null && !/\p{Lu}|http|\d(?!º)/u.test((m[1] ?? "").replace(/— ver [^—]*$/, ""));
}
const igual = (valor: string) => normalizeText(valor.replace(/[<>*_`]/g, "")).replace(/\s+/g, " ").trim();

/**
 * Organiza a ficha para a tela sem perder dado: tira da seção "Coordenação" só as linhas
 * de rótulo comum cujo valor é idêntico ao de um campo já mostrado, e reúne os campos vazios.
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
      if (block.type === "paragraph" && titulo && vazio(block.html)) {
        ficha.faltando.push(titulo);
        return [];
      }
      if (block.type !== "list") return [block];
      const items = block.items.filter((item) => {
        const [, rotulo, valor = item.text] = item.text.match(ITEM) ?? [];
        if (vazio(valor)) {
          const nome = rotulo ?? titulo;
          if (nome) ficha.faltando.push(nome);
          return false;
        }
        return !(ehCoordenacao && ROTULO_COMUM.test(rotulo ?? "") && mostrados.has(igual(valor)));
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
