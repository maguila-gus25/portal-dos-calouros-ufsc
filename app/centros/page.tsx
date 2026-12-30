import Link from "next/link";
import { listCenters } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Folha, Rabisco } from "@/components/Rabisco";
import { rabiscoDoCentro } from "@/lib/rabiscos";
import { breadcrumbSchema, absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";

const TITLE = "Centros da UFSC — Portal dos Calouros";
const DESCRIPTION =
  "Escolha seu centro para encontrar coordenações, cursos, atléticas e dicas.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/centros" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: absoluteUrl("/centros"),
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function CentrosPage() {
  const centers = listCenters();
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Centros", path: "/centros" },
        ])}
      />

      <PageHero titulo="Centros da UFSC" voltar={{ href: "/", label: "Início" }} rabisco="onibus">
        <p>
          Cada curso faz parte de um centro. Não sabe qual é o seu?{" "}
          <Link href="/cursos" className="inline-block py-1 font-semibold underline underline-offset-4">
            Procure pelo curso
          </Link>
        </p>
      </PageHero>

      <Folha>
        <h2 className="sr-only">Lista de centros</h2>
        <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {centers.map((center) => (
            <li key={center.slug} className="border-t-2 border-foreground">
              <Link href={`/centros/${center.slug}`} className="flex h-full items-start gap-4 py-4 text-foreground">
                <Rabisco nome={rabiscoDoCentro(center.slug)} className="mt-0.5 h-11 w-11 shrink-0 text-pen" />
                <span className="min-w-0">
                  <span className="block text-lg font-bold leading-tight">{center.title}</span>
                  <span className="mt-1 block text-[15px] leading-snug text-muted-foreground">{center.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Folha>
    </>
  );
}
