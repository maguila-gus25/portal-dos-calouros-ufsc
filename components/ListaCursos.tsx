import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CourseSummary } from "@/lib/content";
import { pendente } from "@/lib/ficha";

export function ListaCursos({ courses }: { courses: CourseSummary[] }) {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <li key={course.slug} className="border-b border-border">
          <Link href={`/cursos/${course.slug}`} className="flex h-full min-h-[60px] items-center gap-3 py-2.5 text-foreground">
            <span className="min-w-0 flex-1">
              <span className="block font-semibold leading-snug">{course.title}</span>
              {!pendente(course.turno) && <span className="block text-sm text-muted-foreground">{course.turno}</span>}
            </span>
            <ArrowRight size={18} className="shrink-0" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
