import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCenter, getCourse, listCourses, parseBlocks, type SectionBlock } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Folha, Rabisco } from "@/components/Rabisco";
import { ProseBlock } from "@/components/sections/ProseBlocks";
import { SugerirCorrecao } from "@/components/SugerirCorrecao";
import { organizarFicha, pendente } from "@/lib/ficha";
import { rabiscoDoCentro } from "@/lib/rabiscos";
import { breadcrumbSchema, courseSchema, SITE_NAME, absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";

export function generateStaticParams() {
  return listCourses().map((c) => ({ slug: c.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

/** Descrição usada tanto na meta tag quanto no JSON-LD — mantém as duas iguais. */
function courseDescription(course: {
  title: string;
  grau?: string | null;
  centro?: string | null;
}): string {
  const grauPart = course.grau ? ` (${course.grau})` : "";
  const centroPart = course.centro ? ` no ${course.centro}` : "";
  return `Ficha do curso de ${course.title}${grauPart}${centroPart} da UFSC — coordenação, atlética, CA e dicas para calouros.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Curso não encontrado" };
  const titleBase = course.centro
    ? `${course.title} — ${course.centro}`
    : course.title;
  const title = `${titleBase} — ${SITE_NAME}`;
  const description = courseDescription(course);
  return {
    title,
    description,
    alternates: { canonical: `/cursos/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: absoluteUrl(`/cursos/${slug}`),
      // Ver comentário equivalente em app/faq/page.tsx: `openGraph` aqui
      // substitui o herdado do layout raiz, então a imagem precisa ser
      // reafirmada para não perder o og:image/twitter:image do card padrão.
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

const CAMPOS = [
  ["email", "E-mail"],
  ["telefone", "Telefone"],
  ["sala", "Sala"],
  ["atendimento", "Atendimento"],
  ["site", "Site"],
] as const;

type Campo = (typeof CAMPOS)[number][0];

/** Campos da coordenação que têm valor de verdade no frontmatter, na ordem da tela. */
function getCoordenacao(metadata: Record<string, unknown>) {
  const raw = metadata.coordenacao;
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return [];
  const dados = raw as Partial<Record<Campo, unknown>>;
  return CAMPOS.flatMap(([campo, label]) =>
    pendente(dados[campo]) ? [] : [{ campo, label, valor: String(dados[campo]) }]
  );
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const campos = getCoordenacao(course.metadata);
  const ficha = organizarFicha(
    parseBlocks(course.content_md),
    campos.map((c) => c.valor)
  );
  // Quem procurar (CA, atlética) vem antes da descrição do curso.
  ficha.secoes.sort((a, b) => Number(b.titulo === "Vida do curso") - Number(a.titulo === "Vida do curso"));
  // `course.centro` é a sigla do frontmatter (ex.: "CSE"); o slug do centro é
  // a mesma sigla em minúsculas (ex.: "cse"), confirmado contra docs/centros/.
  // Buscamos o centro de verdade (não só confiamos no lowercase) para não
  // gerar link/breadcrumb para uma sigla que não bata com nenhum centro real.
  const center = course.centro ? getCenter(course.centro.toLowerCase()) : null;

  const breadcrumbCrumbs = center
    ? [
        { name: "Início", path: "/" },
        { name: "Centros", path: "/centros" },
        { name: center.title, path: `/centros/${center.slug}` },
        { name: course.title, path: `/cursos/${course.slug}` },
      ]
    : [
        { name: "Início", path: "/" },
        { name: "Cursos", path: "/cursos" },
        { name: course.title, path: `/cursos/${course.slug}` },
      ];

  return (
    <article aria-labelledby="titulo-curso">
      <JsonLd
        schema={courseSchema({
          slug: course.slug,
          title: course.title,
          grau: course.grau,
          description: courseDescription(course),
        })}
      />
      <JsonLd schema={breadcrumbSchema(breadcrumbCrumbs)} />

      <PageHero
        id="titulo-curso"
        titulo={course.title}
        voltar={{ href: "/cursos", label: "Todos os cursos" }}
        rabisco={rabiscoDoCentro(course.centro)}
      >
        <p className="flex flex-wrap items-center gap-x-2">
          {[course.grau, course.turno].filter((v) => !pendente(v)).join(", ")}
          {center ? (
            <Link href={`/centros/${center.slug}`} className="inline-flex min-h-[44px] items-center font-semibold underline underline-offset-4">
              {center.title}
            </Link>
          ) : (
            course.centro
          )}
        </p>
      </PageHero>

      <Folha className="grid gap-x-12 gap-y-10 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0 space-y-10">
          {(campos.length > 0 || ficha.coordenacao.length > 0) && (
            <section aria-labelledby="coordenacao" className="relative">
              <TituloSecao id="coordenacao">Coordenação</TituloSecao>
              <Rabisco nome="lapis" className="absolute right-1 top-[-10px] h-10 w-10 text-pen" />
              {campos.length > 0 && (
                <dl className="grid gap-x-8 sm:grid-cols-2">
                  {campos.map(({ campo, label, valor }) => (
                    <div key={campo} className="border-t-2 border-foreground pb-4 pt-2.5">
                      <dt className="text-[15px] text-muted-foreground">{label}</dt>
                      <dd className="mt-0.5 text-lg font-semibold leading-snug [overflow-wrap:anywhere] [&_a]:inline-block [&_a]:py-2 [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">
                        <Contato campo={campo} valor={valor} curso={course.title} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <Blocos blocks={ficha.coordenacao} />
            </section>
          )}

          {ficha.secoes.map(({ titulo, blocks }, i) =>
            titulo ? (
              <section key={i} aria-labelledby={`secao-${i}`}>
                <TituloSecao id={`secao-${i}`}>{titulo}</TituloSecao>
                <div className="border-t-2 border-foreground pt-3">
                  <Blocos blocks={blocks} />
                </div>
              </section>
            ) : (
              <div key={i} className="text-sm [&_*]:!text-muted-foreground">
                <Blocos blocks={blocks} />
              </div>
            )
          )}
        </div>

        <aside className="space-y-4 lg:pt-12">
          {ficha.faltando.length > 0 && (
            <div className="rounded bg-muted p-5">
              <h2 className="text-lg font-bold">Ainda falta saber</h2>
              <p className="mt-1 leading-relaxed">{ficha.faltando.join(", ")}.</p>
            </div>
          )}
          <SugerirCorrecao
            titulo={course.title}
            caminho={`/cursos/${course.slug}`}
            contexto={
              ficha.faltando.length > 0
                ? "É do curso e sabe a resposta? Ou achou algo errado?"
                : "Achou algo errado ou desatualizado nesta página?"
            }
          />
        </aside>
      </Folha>
    </article>
  );
}

function TituloSecao({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mb-3 text-2xl font-extrabold leading-tight tracking-tight">
      {children}
    </h2>
  );
}

function Blocos({ blocks }: { blocks: SectionBlock[] }) {
  return (
    <div className="prose-content [overflow-wrap:anywhere]">
      {blocks.map((block, i) => (
        <ProseBlock key={i} block={block} />
      ))}
    </div>
  );
}

function Contato({ campo, valor, curso }: { campo: Campo; valor: string; curso: string }) {
  if (campo === "email" && /^\S+@\S+$/.test(valor)) return <a href={`mailto:${valor}`}>{valor}</a>;
  // Só vira link quando é um número só; "(48) 1111-1111 / 2222-2222" discaria errado.
  if (campo === "telefone" && /^[\d\s()+-]+$/.test(valor)) return <a href={`tel:${valor.replace(/[^\d+]/g, "")}`}>{valor}</a>;
  if (campo === "site" && /^https?:\/\/\S+$/.test(valor)) {
    return (
      <a href={valor} target="_blank" rel="noopener noreferrer" aria-label={`Site da coordenação de ${curso} (abre em nova aba)`}>
        {valor.replace(/^https?:\/\/|\/$/g, "")}
      </a>
    );
  }
  return valor;
}
