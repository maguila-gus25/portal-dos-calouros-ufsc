import { notFound } from "next/navigation";
import { getSection } from "@/lib/content";
import { FaqSection } from "@/components/sections/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Folha } from "@/components/Rabisco";
import { SugerirCorrecao } from "@/components/SugerirCorrecao";
import { breadcrumbSchema, faqPageSchema, SITE_NAME, absoluteUrl } from "@/lib/seo";
import { rabiscoDaSecao } from "@/lib/rabiscos";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const section = getSection("faq");
  if (!section) return { title: "FAQ não encontrado" };
  const title = `${section.title} — ${SITE_NAME}`;
  const description = section.description;
  return {
    title,
    description,
    alternates: { canonical: "/faq" },
    openGraph: {
      title,
      description,
      type: "website",
      url: absoluteUrl("/faq"),
      // Sem arquivo `opengraph-image.tsx` próprio nesta rota — declarar a
      // imagem aqui explicitamente porque definir `openGraph` no
      // `generateMetadata` de uma rota aninhada substitui o objeto inteiro
      // herdado do layout raiz (a herança automática de metadata files não
      // se aplica quando o próprio segmento já define `openGraph`).
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function FaqPage() {
  const section = getSection("faq");
  if (!section) notFound();

  const faqSchema = faqPageSchema(section.blocks);

  return (
    <article>
      {faqSchema && <JsonLd schema={faqSchema} />}
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: section.title, path: "/faq" },
        ])}
      />

      <PageHero titulo={section.title} voltar={{ href: "/", label: "Início" }} rabisco={rabiscoDaSecao("faq")}>
        <p>{section.description}</p>
      </PageHero>

      <Folha className="space-y-6">
      <FaqSection blocks={section.blocks} />

      <SugerirCorrecao titulo={section.title} caminho="/faq" />
      </Folha>
    </article>
  );
}
