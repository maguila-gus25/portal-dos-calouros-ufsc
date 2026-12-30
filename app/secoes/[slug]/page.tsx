import { notFound, permanentRedirect } from "next/navigation";
import { getSection, listSections, SECTION_ROUTES, type Section } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Folha } from "@/components/Rabisco";
import { SugerirCorrecao } from "@/components/SugerirCorrecao";
import { breadcrumbSchema, SITE_NAME, absoluteUrl } from "@/lib/seo";
import { rabiscoDaSecao } from "@/lib/rabiscos";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { DatasSection } from "@/components/sections/DatasSection";
import { HistoriasSection } from "@/components/sections/HistoriasSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { LinksSection } from "@/components/sections/LinksSection";
import { RuSection } from "@/components/sections/RuSection";

// Slugs with dedicated, structured UI. Everything else keeps the `.prose-content` fallback.
const SECTION_COMPONENTS: Record<string, (props: { section: Section }) => ReactElement> = {
  links: ({ section }) => <LinksSection blocks={section.blocks} />,
  datas: ({ section }) => <DatasSection blocks={section.blocks} />,
  ru: ({ section }) => <RuSection blocks={section.blocks} />,
  instagrams: ({ section }) => <InstagramSection blocks={section.blocks} />,
  historias: ({ section }) => <HistoriasSection blocks={section.blocks} />,
};

export function generateStaticParams() {
  return listSections()
    .filter((s) => !(s.slug in SECTION_ROUTES))
    .map((s) => ({ slug: s.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const section = getSection(slug);
  if (!section) return { title: "Seção não encontrada" };
  const title = `${section.title} — ${SITE_NAME}`;
  const description = section.description;
  return {
    title,
    description,
    alternates: { canonical: `/secoes/${slug}` },
    openGraph: {
      title,
      description,
      type: "website",
      url: absoluteUrl(`/secoes/${slug}`),
      // Ver comentário equivalente em app/faq/page.tsx: `openGraph` aqui
      // substitui o herdado do layout raiz, então a imagem precisa ser
      // reafirmada para não perder o og:image/twitter:image do card padrão.
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SectionPage({ params }: Props) {
  const { slug } = await params;

  // Antes de SECTION_ROUTES: um slug como "constructor" acharia ali uma propriedade herdada.
  const section = getSection(slug);
  if (!section) notFound();

  const dedicated = SECTION_ROUTES[slug];
  if (dedicated) permanentRedirect(dedicated);

  const DedicatedComponent = SECTION_COMPONENTS[slug];

  return (
    <article>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: section.title, path: `/secoes/${slug}` },
        ])}
      />

      <PageHero titulo={section.title} voltar={{ href: "/", label: "Início" }} rabisco={rabiscoDaSecao(slug)}>
        <p>{section.description}</p>
      </PageHero>

      <Folha className="space-y-6">
      {DedicatedComponent ? (
        <DedicatedComponent section={section} />
      ) : (
        <div className="card p-6 sm:p-8">
          <div
            className="prose-content"
            dangerouslySetInnerHTML={{ __html: section.content_html }}
          />
        </div>
      )}

      <SugerirCorrecao titulo={section.title} caminho={`/secoes/${slug}`} />
      </Folha>
    </article>
  );
}
