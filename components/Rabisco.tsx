/**
 * Desenhos a traço de caneta usados como decoração (fundo de caderno, ADR 0014).
 * Todos são originais do projeto e nenhum reproduz símbolo da UFSC. Grade de 64×64.
 */
export const RABISCOS = {
  capelo: ["M4 25C14 20 23 16 32 11c9 5 19 9 28 13-9 5-19 10-28 15C23 34 13 30 4 25Z", "M16 32c0 5-1 9 0 14 9 7 23 7 32-1 1-4 0-9 0-13", "M32 25c8 1 15 3 22 5 1 6 0 11 1 17", "M55 47c-3 3-3 7-4 10 3 1 6 1 8-1-1-3-1-7-4-9Z"],
  mochila: ["M15 27C15 15 22 10 32 10s18 6 18 17c1 10 1 20 0 29-12 2-24 2-35 0-1-10-1-19 0-29Z", "M25 11c-1-8 14-9 14-1", "M21 37c8-1 15-1 23 0 1 6 0 12 0 18", "M21 37c-1 6 0 12 0 19", "M27 22c3 1 7 1 11 0", "M36 38c0 3 1 5 0 7", "M15 34c-5 1-7 4-7 9s1 8 6 9M50 34c5 1 7 4 7 9s-1 8-6 9"],
  bicicleta: ["M15 33c7 0 11 5 11 11s-5 11-11 11S4 50 4 44s4-11 11-11Z", "M49 33c7 0 11 5 11 11s-5 11-11 11-11-5-11-11 4-11 11-11Z", "M15 44 24 25l19-1M24 25l8 19H15M32 44l12-21M49 44 42 16c3-2 6-2 9-1", "M19 20c3-1 6-1 9 0"],
  cafe: ["M11 27c11-1 22-1 33 0 0 9 0 18-5 26-7 3-16 3-23 0-5-8-5-17-5-26Z", "M44 31c13-3 14 15-2 15", "M20 20c-4-5 4-7 0-13M29 20c-4-5 4-7 0-13M38 20c-4-5 4-7 0-13", "M6 58c14 2 29 2 43 0"],
  livro: ["M32 18C24 12 14 11 5 13c-1 13 0 25 0 37 10-2 19-1 27 5 8-6 17-7 27-5 1-12 0-24 0-37-10-2-19-1-27 5Z", "M32 18c1 12 0 24 0 37", "M12 22c5-1 9 0 13 2M12 31c5-1 9 0 13 2M39 24c4-2 8-3 13-2M39 33c4-2 8-3 13-2"],
  prato: ["M32 13c12 0 20 8 20 19s-8 20-20 20-20-9-20-20 8-19 20-19Z", "M32 21c7 0 12 5 12 11s-5 12-12 12-12-5-12-12 5-11 12-11Z", "M4 12c-1 13 6 11 3 42M10 12c0 7 1 13-3 16M7 12v13M60 54c-1-14-1-28-1-43-5 5-6 14-5 21h5"],
  lapis: ["M9 55c1-6 2-10 4-15L43 9c4-4 15 6 11 11L24 51c-5 2-9 3-15 4Z", "M13 40c4 2 8 6 11 11M37 15c4 3 8 7 11 11M10 50c2 1 3 2 4 4"],
  notebook: ["M13 14c13-1 25-1 38 0 1 10 1 19 0 28-13 1-25 1-38 0-1-9-1-18 0-28Z", "M4 50c4-3 6-5 9-8M60 50c-4-3-6-5-9-8M4 50c19 2 37 2 56 0-1 3-2 4-4 5-16 1-32 1-48 0-2-1-3-2-4-5Z", "m27 22-7 6 7 6M37 22l7 6-7 6"],
  onibus: ["M12 49c-2 0-4 0-5-1-2-11-2-22 0-32 17-2 33-2 50 0 2 10 2 21 0 32-1 1-3 1-5 1M24 50h16", "M6 33c17 1 35 1 52 0M23 16c1 6 0 12 0 17M41 16c1 6 0 12 0 17", "M18 44c4 0 6 2 6 6s-2 6-6 6-6-2-6-6 2-6 6-6ZM46 44c4 0 6 2 6 6s-2 6-6 6-6-2-6-6 2-6 6-6Z"],
  fone: ["M9 40C7 21 18 10 32 10s26 11 23 30", "M9 37c5-2 9-1 10 2 1 5 1 9 0 14-3 3-9 2-11-2-1-5-1-9 1-14ZM55 37c-5-2-9-1-10 2-1 5-1 9 0 14 3 3 9 2 11-2 1-5 1-9-1-14Z"],
  raio: ["M36 5C29 15 22 24 15 35c6 0 11-1 16-1-2 9-4 16-6 25 9-10 17-21 25-32-6 0-11 1-17 1 1-8 2-15 3-23Z"],
  estrela: ["M32 7c2 8 5 13 8 17 6 1 12 1 18 2-5 5-10 8-14 13 1 6 3 12 5 18-6-3-11-6-17-10-5 4-11 7-17 10 2-6 4-12 4-18-4-4-9-8-13-13 6-1 11-1 17-3 3-5 6-10 9-16Z"],
  mais: ["M32 14c1 12 0 24 1 36M14 32c12-1 24 0 36-1"],
  calendario: ["M9 14c15-1 31-1 46 0 1 14 1 27 0 41-15 1-31 1-46 0-1-14-1-27 0-41Z", "M9 26c15 1 31 1 46 0M21 8c1 4 0 7 0 11M43 8c1 4 0 7 0 11", "m23 40 6 6 12-13"],
  camera: ["M7 20c4-1 8-1 12-1 2-3 3-6 5-8 5-1 11-1 16 0 2 2 3 5 5 8 4 0 8 0 12 1 1 11 1 22 0 33-17 1-33 1-50 0-1-11-1-22 0-33Z", "M32 25c7 0 11 5 11 11s-4 11-11 11-11-5-11-11 4-11 11-11Z", "M50 27h1"],
  alfinete: ["M32 59C22 46 13 36 13 25 13 13 21 6 32 6s19 7 19 19c0 11-9 21-19 34Z", "M32 17c5 0 8 3 8 8s-3 8-8 8-8-3-8-8 3-8 8-8Z"],
  balao: ["M9 13c15-2 31-2 46 0 2 9 2 19 0 28-9 1-17 2-26 1-4 5-9 9-15 12 1-4 2-8 1-13-2 0-4 0-6-1-2-9-2-18 0-27Z", "M20 23c8-1 16-1 24 0M20 32c5-1 10-1 16 0"],
  pergunta: ["M20 22c1-9 7-13 14-13 8 0 13 5 12 12-1 9-13 9-14 21", "M32 54h1"],
  folha: ["M11 53C9 28 22 11 54 10c1 30-14 46-37 39", "M9 58c7-15 17-26 31-35M22 41c0-5 0-9-1-13M29 33c5 1 9 1 13 0"],
  broto: ["M32 57c1-12 1-22 0-33", "M32 30C20 32 12 26 9 13c13-1 22 5 23 17ZM32 24c1-11 9-17 23-16-1 12-9 18-23 16Z", "M16 57c11-2 21-2 32 0"],
  balanca: ["M32 8c1 16 0 32 0 47M20 56c8-1 16-1 24 0M10 17c15-2 29-2 44 0", "M12 17 5 37M12 17l8 20M4 37c5 0 11 0 17-1-2 10-15 11-17 1ZM52 17l-8 20M52 17l8 20M43 36c6 1 12 1 17 1-2 10-15 9-17-1Z"],
  coracao: ["M32 55C17 44 6 34 7 22 8 9 26 7 32 20 38 7 56 9 57 22c1 12-10 22-25 33Z", "M8 32h14l5-9 7 17 5-8h17"],
  bola: ["M32 7c15 0 25 11 25 25S47 57 32 57 7 46 7 32 17 7 32 7Z", "m32 22 10 7-4 12H26l-4-12 10-7ZM32 22V8M42 29l14-3M38 41l8 12M26 41l-8 12M22 29 8 26"],
  globo: ["M32 7c15 0 25 11 25 25S47 57 32 57 7 46 7 32 17 7 32 7Z", "M32 7c-14 15-14 35 0 50M32 7c14 15 14 35 0 50M8 25c16 2 32 2 48 0M8 40c16-2 32-2 48 0"],
  atomo: ["M32 23c15 0 26 4 26 9s-11 9-26 9S6 37 6 32s11-9 26-9Z", "M40 27c7 13 10 24 5 27s-14-5-21-17-10-25-5-28 14 5 21 18Z", "M24 27C17 40 14 51 19 54s14-5 21-17 10-25 5-28-14 5-21 18Z", "M32 31v1"],
  grafico: ["M8 9c1 16 0 31 0 46 16 1 32 1 48 0", "M17 46c0-5 0-9 1-13h7c1 4 1 9 0 13M31 46c0-8 0-14 1-20h7c1 6 1 12 0 20M45 46c0-11 0-20 1-29h7c1 9 1 18 0 29"],
  engrenagem: ["M28 7h8l1 7 5 2 6-4 6 6-4 6 2 5 7 1v8l-7 1-2 5 4 6-6 6-6-4-5 2-1 7h-8l-1-7-5-2-6 4-6-6 4-6-2-5-7-1v-8l7-1 2-5-4-6 6-6 6 4 5-2 1-7Z", "M32 24c6 0 9 4 9 9s-3 9-9 9-9-4-9-9 3-9 9-9Z"],
} as const;

export type NomeRabisco = keyof typeof RABISCOS;

export function Rabisco({ nome, className = "" }: { nome: NomeRabisco; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none overflow-visible ${className}`}
    >
      {RABISCOS[nome].map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

// Altura pseudoaleatória, mas fixa: o rasgo é igual em todo build.
export const PONTOS = Array.from({ length: 55 }, (_, i) => `L${Math.round((i * 1200) / 54)} ${5 + Math.round((Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1) * 9)}`).join(" ");

/** Borda de papel rasgado logo abaixo (ou acima) de uma faixa `relative`. A cor vem do `text-*`. */
export function Rasgo({ acima = false, className = "" }: { acima?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 20"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 z-[1] h-4 w-full ${acima ? "bottom-full -mb-px" : "top-full -mt-px"} ${className}`}
    >
      <path fill="currentColor" d={acima ? `M0 20 ${PONTOS} L1200 20Z` : `M0 0 ${PONTOS} L1200 0Z`} />
    </svg>
  );
}

const ESQUERDA: NomeRabisco[] = ["bicicleta", "estrela", "prato", "raio", "lapis", "mais"];
const DIREITA: NomeRabisco[] = ["livro", "cafe", "onibus", "estrela", "fone", "mochila"];
const GIROS = ["-rotate-6", "rotate-12", "rotate-3", "-rotate-12", "rotate-6", "-rotate-3"];

/** Rabiscos nas margens. Só aparecem quando há margem de verdade (≥ 1280 px). */
function Margem({ nomes, className }: { nomes: NomeRabisco[]; className: string }) {
  return (
    // O flex-wrap joga para fora da coluna (e esconde) o que não cabe na altura da página.
    <div aria-hidden="true" className={`absolute inset-y-0 hidden w-16 flex-col flex-wrap gap-y-28 overflow-hidden pt-24 xl:flex ${className}`}>
      {nomes.map((nome, i) => (
        <Rabisco
          key={i}
          nome={nome}
          className={`mx-1 shrink-0 ${i % 2 ? "h-10 w-10 text-primary" : "h-14 w-14 text-pen"} ${GIROS[i % GIROS.length]}`}
        />
      ))}
    </div>
  );
}

/** Coluna de conteúdo sobre o papel quadriculado, com os rabiscos nas margens. */
export function Folha({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="relative mx-auto w-full max-w-6xl px-5 pb-12 pt-10">
      <Margem nomes={ESQUERDA} className="right-full -mr-3" />
      <Margem nomes={DIREITA} className="left-full -ml-3" />
      <div className={className}>{children}</div>
    </div>
  );
}
