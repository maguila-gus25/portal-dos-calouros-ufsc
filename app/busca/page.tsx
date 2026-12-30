import { PageHero } from "@/components/PageHero";
import { Folha } from "@/components/Rabisco";
import { SearchInput } from "@/components/SearchInput";
import { SearchResults } from "@/components/SearchResults";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Busca — Portal dos Calouros UFSC",
  description: "Busque por coordenação, RU, datas, atléticas, cursos e muito mais no Portal dos Calouros UFSC.",
  alternates: { canonical: "/busca" },
  // A busca gera URLs infinitas via ?q=. Indexá-las enche o índice de páginas
  // finas e quase idênticas; o "follow" mantém os links internos sendo seguidos.
  robots: { index: false, follow: true },
};

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim();

  return (
    <>
      <PageHero titulo="Busca" voltar={{ href: "/", label: "Início" }} rabisco="estrela">
        <p>Procure por curso, coordenação, atlética, RU, datas…</p>
        <SearchInput key={query} initialQuery={query} className="mt-5 max-w-xl" placeholder="O que você quer saber?" />
      </PageHero>

      <Folha>
        <SearchResults query={query} />
      </Folha>
    </>
  );
}
