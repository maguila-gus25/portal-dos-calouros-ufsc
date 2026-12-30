import { ImageResponse } from "next/og";
import { RABISCOS } from "@/components/Rabisco";

/**
 * Favicon do portal (convenção `app/icon.tsx` do Next.js 15).
 *
 * O capelo rabiscado da ADR 0014, o mesmo de `public/icons/`.
 *
 * Sem brasão/logotipo da UFSC — é o símbolo próprio do portal.
 */

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 7,
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 64 64"
          fill="none"
          stroke="#7DDFF2"
          strokeWidth="5"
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
