import { notFound } from "next/navigation";
import { getCenter, listCenters, listCourses } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { ListaCursos } from "@/components/ListaCursos";
import { PageHero } from "@/components/PageHero";
import { Folha } from "@/components/Rabisco";
import { SugerirCorrecao } from "@/components/SugerirCorrecao";
import { rabiscoDoCentro } from "@/lib/rabiscos";
import { breadcrumbSchema, SITE_NAME, absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";

export function generateStaticParams() {
  return listCenters().map((c) => ({ slug: c.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const center = getCenter(slug);
  if (!center) return { title: "Centro não encontrado" };
  const title = `${center.title} — ${SITE_NAME}`;
  const description =
    center.description ||
    `Informações sobre o ${center.title} da UFSC para calouros — cursos, coordenações e dicas.`;
  return {
    title,
    description,
    alternates: { canonical: `/centros/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: absoluteUrl(`/centros/${slug}`),
      // Ver comentário equivalente em app/faq/page.tsx: `openGraph` aqui
      // substitui o herdado do layout raiz, então a imagem precisa ser
      // reafirmada para não perder o og:image/twitter:image do card padrão.
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CenterPage({ params }: Props) {
  const { slug } = await params;
  const center = getCenter(slug);
  if (!center) notFound();

  const courses = listCourses().filter(
    (c) => (c.centro ?? "").toUpperCase() === slug.toUpperCase()
  );

  return (
    <article aria-labelledby="titulo-centro">
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Centros", path: "/centros" },
          { name: center.title, path: `/centros/${slug}` },
        ])}
      />

      <PageHero
        id="titulo-centro"
        titulo={center.title}
        voltar={{ href: "/centros", label: "Todos os centros" }}
        rabisco={rabiscoDoCentro(slug)}
      >
        <p>{center.description}</p>
      </PageHero>

      <Folha className="space-y-10">
        {courses.length > 0 && (
          <section aria-labelledby="cursos-do-centro">
            <h2 id="cursos-do-centro" className="border-b-2 border-foreground pb-2 text-2xl font-extrabold leading-tight tracking-tight">
              Cursos deste centro
            </h2>
            <ListaCursos courses={courses} />
          </section>
        )}

        <div className="prose-content" dangerouslySetInnerHTML={{ __html: center.content_html }} />

        <SugerirCorrecao titulo={center.title} caminho={`/centros/${slug}`} />
      </Folha>
    </article>
  );
}
