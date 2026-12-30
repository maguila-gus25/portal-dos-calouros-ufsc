import { ImageResponse } from "next/og";
import { PONTOS, RABISCOS, type NomeRabisco } from "@/components/Rabisco";

/**
 * Cartão de preview para WhatsApp/Discord/Twitter (convenção `app/opengraph-image.tsx`).
 * Next injeta o `og:image` (e, como o card é `summary_large_image`, também o
 * `twitter:image`) a partir deste arquivo — não precisa (e não deve) ser
 * declarado manualmente em `app/layout.tsx`.
 *
 * Fora de escopo: cartão dinâmico por curso/centro (B-80 cobre só o card padrão
 * do site). Sem `fetch` de fonte — usa a fonte padrão do Satori/ImageResponse.
 */

export const alt =
  "Portal dos Calouros UFSC — guia feito por estudantes para calouros da UFSC em Florianópolis. Projeto independente, não é um site oficial da UFSC.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const AZUL = "#003893";
const CIANO = "#7DDFF2";
const LINHAS = Array.from({ length: 50 }, (_, i) => `M${i * 24} 0V630M0 ${i * 24}H1200`).join("");

/** `[desenho, x, y, escala, cor]`, com as cores e os desenhos da ADR 0014. */
const DESENHOS: [NomeRabisco, number, number, number, string][] = [
  ["capelo", 930, 60, 3, CIANO],
  ["mochila", 820, 250, 1.6, "#ffffff"],
  ["estrela", 1080, 280, 1, "#ffffff"],
  ["bicicleta", 850, 495, 1.4, "#128FBA"],
  ["cafe", 975, 495, 1.3, AZUL],
  ["livro", 1080, 495, 1.3, "#128FBA"],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", fontFamily: "system-ui, sans-serif" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d={LINHAS} stroke="#E9F0FA" strokeWidth="1.5" />
          <path d="M0 0H1200V431H0Z" fill={AZUL} />
          <path d={`M0 0 ${PONTOS} L1200 0Z`} fill={AZUL} transform="translate(0 430) scale(1 1.6)" />
          {DESENHOS.map(([nome, x, y, escala, cor]) => (
            <g key={nome} transform={`translate(${x} ${y}) scale(${escala})`} fill="none" stroke={cor} strokeWidth={5 / escala} strokeLinecap="round" strokeLinejoin="round">
              {RABISCOS[nome].map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          ))}
        </svg>
        <div style={{ position: "absolute", left: 72, top: 78, width: 740, display: "flex", flexDirection: "column", color: "#ffffff" }}>
          <div style={{ display: "flex", fontSize: 84, lineHeight: 1.1, letterSpacing: -2 }}>Portal dos Calouros UFSC</div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 36 }}>Você passou. E agora?</div>
        </div>
        <div style={{ position: "absolute", left: 72, top: 496, width: 720, display: "flex", flexDirection: "column", color: "#0A1B3D" }}>
          <div style={{ display: "flex", fontSize: 38 }}>Feito por estudantes, não oficial</div>
          <div style={{ display: "flex", marginTop: 6, fontSize: 26 }}>Não é um site oficial da UFSC.</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
