import { notFound } from "next/navigation";
import { getSection } from "@/lib/content";
import { ChecklistSection } from "@/components/sections/ChecklistSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Folha } from "@/components/Rabisco";
import { SugerirCorrecao } from "@/components/SugerirCorrecao";
import { breadcrumbSchema, SITE_NAME, absoluteUrl } from "@/lib/seo";
import { rabiscoDaSecao } from "@/lib/rabiscos";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const section = getSection("checklist");
  if (!section) return { title: "Checklist não encontrado" };
  const title = `${section.title} — ${SITE_NAME}`;
  const description = section.description;
  return {
    title,
    description,
    alternates: { canonical: "/checklist" },
    openGraph: {
      title,
      description,
      type: "website",
      url: absoluteUrl("/checklist"),
      // Ver comentário equivalente em app/faq/page.tsx: `openGraph` aqui
      // substitui o herdado do layout raiz, então a imagem precisa ser
      // reafirmada para não perder o og:image/twitter:image do card padrão.
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function ChecklistPage() {
  const section = getSection("checklist");
  if (!section) notFound();

  return (
    <article>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: section.title, path: "/checklist" },
        ])}
      />

      <PageHero titulo={section.title} voltar={{ href: "/", label: "Início" }} rabisco={rabiscoDaSecao("checklist")}>
        <p>{section.description}</p>
      </PageHero>

      <Folha className="space-y-6">
      <ChecklistSection blocks={section.blocks} />

      <SugerirCorrecao titulo={section.title} caminho="/checklist" />
      </Folha>
    </article>
  );
}
