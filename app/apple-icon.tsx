import { ImageResponse } from "next/og";
import { RABISCOS } from "@/components/Rabisco";

/**
 * Ícone para "Adicionar à Tela de Início" no iOS (convenção `app/apple-icon.tsx`).
 * Mesmo símbolo do favicon (`app/icon.tsx`), só em 180×180 — sem isso o iOS usa
 * um screenshot genérico da página como atalho.
 */

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#003893",
          borderRadius: 40,
        }}
      >
        <svg
          width="140"
          height="140"
          viewBox="0 0 64 64"
          fill="none"
          stroke="#7DDFF2"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {RABISCOS.capelo.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </div>
    ),
    { ...size }
  );
}
