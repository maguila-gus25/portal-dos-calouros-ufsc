import { notFound } from "next/navigation";
import { getSection } from "@/lib/content";
import MapViewClient from "@/components/MapViewClient";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Folha } from "@/components/Rabisco";
import { SugerirCorrecao } from "@/components/SugerirCorrecao";
import { breadcrumbSchema, SITE_NAME, absoluteUrl } from "@/lib/seo";
import { rabiscoDaSecao } from "@/lib/rabiscos";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const section = getSection("mapa");
  if (!section) return { title: "Mapa não encontrado" };
  const title = `${section.title} — ${SITE_NAME}`;
  const description = section.description;
  return {
    title,
    description,
    alternates: { canonical: "/mapa" },
    openGraph: {
      title,
      description,
      type: "website",
      url: absoluteUrl("/mapa"),
      // Ver comentário equivalente em app/faq/page.tsx: `openGraph` aqui
      // substitui o herdado do layout raiz, então a imagem precisa ser
      // reafirmada para não perder o og:image/twitter:image do card padrão.
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function MapaPage() {
  const section = getSection("mapa");
  if (!section) notFound();

  return (
    <article>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: section.title, path: "/mapa" },
        ])}
      />

      <PageHero titulo={section.title} voltar={{ href: "/", label: "Início" }} rabisco={rabiscoDaSecao("mapa")}>
        <p>{section.description}</p>
      </PageHero>

      <Folha className="space-y-6">
      <section aria-label="Mapa interativo do campus" className="card p-4 sm:p-6">
        <h2 className="text-2xl font-extrabold leading-tight tracking-tight mb-2">
          Pontos de interesse do Campus Trindade
        </h2>
        <p className="text-muted-foreground mb-4">
          Clique nos marcadores para ver o nome e a descrição de cada local. Coordenadas
          aproximadas baseadas no Campus Reitor João David Ferreira Lima, Florianópolis – SC.
        </p>
        <MapViewClient />
      </section>

      <div className="card p-6 sm:p-8">
        <div
          className="prose-content"
          dangerouslySetInnerHTML={{ __html: section.content_html }}
        />
      </div>

      <SugerirCorrecao titulo={section.title} caminho="/mapa" />
      </Folha>
    </article>
  );
}
