import { listCenters, listCourses } from "@/lib/content";
import { JsonLd } from "@/components/JsonLd";
import { ListaCursos } from "@/components/ListaCursos";
import { PageHero } from "@/components/PageHero";
import { Folha } from "@/components/Rabisco";
import { SearchInput } from "@/components/SearchInput";
import { breadcrumbSchema, absoluteUrl } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cursos — Portal dos Calouros UFSC",
  description: "Todos os cursos de graduação da UFSC, agrupados por centro de ensino.",
  alternates: { canonical: "/cursos" },
  openGraph: {
    title: "Cursos — Portal dos Calouros UFSC",
    description: "Todos os cursos de graduação da UFSC, agrupados por centro de ensino.",
    type: "website",
    url: absoluteUrl("/cursos"),
  },
  twitter: {
    card: "summary_large_image",
    title: "Cursos — Portal dos Calouros UFSC",
    description: "Todos os cursos de graduação da UFSC, agrupados por centro de ensino.",
  },
};

export default function CoursesPage() {
  const centers = listCenters();
  const courses = listCourses();

  const centersBySlug = new Map(centers.map((c) => [c.slug.toUpperCase(), c]));

  const groups = new Map<string, { title: string; courses: typeof courses }>();
  for (const course of courses) {
    const centroSlug = (course.centro ?? "").toUpperCase();
    const center = centersBySlug.get(centroSlug);
    const key = center ? center.slug : centroSlug || "outros";
    const title = center ? center.title : course.centro || "Outros";
    if (!groups.has(key)) {
      groups.set(key, { title, courses: [] });
    }
    groups.get(key)!.courses.push(course);
  }

  const sortedGroups = Array.from(groups.entries()).sort((a, b) =>
    a[1].title.localeCompare(b[1].title, "pt-BR")
  );

  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Cursos", path: "/cursos" },
        ])}
      />

      <PageHero titulo="Cursos da UFSC" voltar={{ href: "/", label: "Início" }} rabisco="capelo">
        <p>Todos os cursos de graduação, agrupados por centro de ensino.</p>
        <SearchInput className="mt-5 max-w-xl" placeholder="Ex.: Agronomia" label="Nome do curso" />
      </PageHero>

      <Folha className="space-y-10">
        {sortedGroups.map(([key, group]) => (
          <section key={key} aria-labelledby={`grupo-${key}`}>
            <h2 id={`grupo-${key}`} className="border-b-2 border-foreground pb-2 text-2xl font-extrabold leading-tight tracking-tight">
              {group.title}
            </h2>
            <ListaCursos courses={group.courses} />
          </section>
        ))}
      </Folha>
    </>
  );
}
