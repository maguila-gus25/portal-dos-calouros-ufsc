import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Folha, Rabisco, Rasgo, type NomeRabisco } from "@/components/Rabisco";
import { SearchInput } from "@/components/SearchInput";
import { etapasDoChecklist } from "@/lib/checklist";
import { getSection, listCenters, listCourses, listSections, sectionHref } from "@/lib/content";

/** Fora da lista de guias: contatos e atléticas saem pelas fichas, e o checklist já é o topo da página. */
const HIDDEN_SECTIONS = new Set(["coordenacoes", "atleticas", "checklist"]);
const RABISCO_DA_ETAPA: (NomeRabisco | null)[] = [null, "mochila", "livro"];

export default function Home() {
  const etapas = etapasDoChecklist(getSection("checklist")?.blocks ?? [], 4);
  const totalCursos = listCourses().length;
  const guias = [
    ...listSections()
      .filter((s) => !HIDDEN_SECTIONS.has(s.slug))
      .map((s) => ({ href: sectionHref(s.slug), title: s.title, description: s.description })),
    {
      href: "/centros",
      title: "Centros da UFSC",
      description: `Os ${listCenters().length} centros, com coordenações, atléticas e cursos.`,
    },
  ];

  return (
    <>
      <section className="dark relative bg-hero text-white">
        <div className="relative mx-auto max-w-6xl px-5 pb-11 pt-5 lg:pb-16 lg:pt-10">
          <h1 className="text-[3.125rem] font-extrabold leading-[.98] tracking-tighter sm:text-7xl lg:text-[5.5rem]">
            Você passou. <br className="lg:hidden" />
            <span className="relative inline-block whitespace-nowrap">
              E agora?
              <svg
                aria-hidden="true"
                viewBox="0 0 200 16"
                preserveAspectRatio="none"
                fill="none"
                stroke="currentColor"
                strokeWidth={4}
                strokeLinecap="round"
                className="absolute left-0 top-[96%] h-3 w-full overflow-visible text-pen-light lg:h-5"
              >
                <path vectorEffect="non-scaling-stroke" d="M3 9C50 2 120 1 197 6C140 6 80 9 38 15" />
              </svg>
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg lg:max-w-none leading-snug lg:mt-7 lg:text-[1.375rem]">
            O caminho do calouro na UFSC, na ordem em que as coisas acontecem.
          </p>
          <Rabisco nome="capelo" className="absolute right-3.5 top-[68px] h-[70px] w-[70px] rotate-12 text-pen-light sm:right-10 sm:h-28 sm:w-28 lg:right-6 lg:top-4 lg:h-36 lg:w-36" />
          <Rabisco nome="mochila" className="absolute right-36 top-32 hidden h-20 w-20 -rotate-12 lg:block" />
          <Rabisco nome="estrela" className="absolute right-6 top-44 hidden h-8 w-8 rotate-12 lg:block" />
        </div>
        <Rasgo className="text-hero" />
      </section>

      <Folha>
        <h2 className="sr-only">Primeiros passos</h2>
        <ol className="lg:flex">
          {etapas.map((etapa, i) => (
            <li key={etapa.titulo} className="group relative pb-8 pl-10 last:pb-0 lg:flex-1 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-12 lg:last:pr-0">
              <span aria-hidden="true" className="absolute -bottom-3 left-[11px] top-3.5 w-1.5 bg-pen group-last:bottom-0 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[11px] lg:h-1.5 lg:w-auto" />
              <span aria-hidden="true" className="absolute left-0 top-0 h-7 w-7 rounded-full border-[6px] border-foreground bg-background" />
              <h3 className="relative text-2xl font-extrabold leading-tight tracking-tight">
                {etapa.titulo}
                {RABISCO_DA_ETAPA[i] && (
                  <Rabisco nome={RABISCO_DA_ETAPA[i]} className="absolute -top-[42px] right-8 h-11 w-11 rotate-6 text-pen lg:hidden" />
                )}
              </h3>
              <ul className="mt-1">
                {etapa.passos.map((passo) => (
                  <li key={passo.href} className="border-b border-border last:border-0">
                    <Link href={passo.href} className="flex min-h-[50px] items-center gap-3 py-1.5 leading-snug text-foreground">
                      <span className="flex-1">{passo.titulo}</span>
                      <ArrowRight size={18} className="shrink-0" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <Link href="/checklist" className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-bold underline underline-offset-4">
          Ver o checklist completo
          <ArrowRight size={18} aria-hidden />
        </Link>
      </Folha>

      <section aria-labelledby="ache-curso" className="dark relative bg-band text-foreground">
        <Rasgo acima className="text-band" />
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-12 gap-y-5 px-5 py-10">
          <div className="relative min-w-0 flex-[1_1_300px]">
            <h2 id="ache-curso" className="text-[2rem] font-extrabold leading-tight tracking-tight lg:text-[2.5rem]">
              Ache o seu curso
            </h2>
            <p className="mt-1 text-muted-foreground">
              Coordenação, atlética e centro acadêmico de {totalCursos} cursos.{" "}
              <Link href="/cursos" className="inline-block py-1 font-semibold underline underline-offset-4">
                Ver a lista
              </Link>
            </p>
            <Rabisco nome="raio" className="absolute right-0 top-0 h-11 w-11 rotate-12 text-pen-light lg:hidden" />
          </div>
          <SearchInput className="min-w-0 flex-[1_1_300px]" placeholder="Ex.: Agronomia" label="Nome do curso" />
        </div>
        <Rasgo className="text-band" />
      </section>

      <Folha>
        <section aria-labelledby="guias">
          <h2 id="guias" className="text-[1.75rem] font-extrabold leading-tight tracking-tight">
            Consulte quando precisar
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 lg:grid-cols-4">
            {guias.map((guia) => (
              <li key={guia.href} className="border-t-2 border-foreground">
                <Link href={guia.href} className="block h-full pb-5 pt-2.5 text-foreground">
                  <h3 className="text-xl font-bold leading-tight">{guia.title}</h3>
                  <p className="mt-1 text-[15px] leading-snug text-muted-foreground">{guia.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Folha>
    </>
  );
}
