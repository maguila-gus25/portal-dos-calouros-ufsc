import { SearchX } from "lucide-react";
import Link from "next/link";
import { normalizeText, search, sectionHref, type SearchResult } from "@/lib/content";

interface Props {
  query: string;
}

export function SearchResults({ query }: Props) {
  if (query.length < 2) {
    return (
      <div className="card p-6 text-muted-foreground">
        Digite pelo menos 2 caracteres para começar a busca.
      </div>
    );
  }

  const results = search(query);

  if (results.length === 0) {
    return (
      <div className="card p-8 flex flex-col items-center text-center gap-3">
        <SearchX size={32} className="text-pen" aria-hidden />
        <div>
          <p className="font-medium text-foreground">Nenhum resultado para &ldquo;{query}&rdquo;</p>
          <p className="mt-1 text-muted-foreground [overflow-wrap:anywhere]">
            Tente outras palavras ou navegue pelos temas na página inicial.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section aria-label="Resultados">
      <p className="mb-4 text-muted-foreground">
        {results.length} resultado{results.length > 1 ? "s" : ""} para{" "}
        <strong className="text-foreground">&ldquo;{query}&rdquo;</strong>
      </p>
      <ul>
        {results.map((result) => (
          <ResultItem key={`${result.type}-${result.slug}`} result={result} query={query} />
        ))}
      </ul>
    </section>
  );
}

function resultHref(result: SearchResult): string {
  switch (result.type) {
    case "section":
      return sectionHref(result.slug);
    case "course":
      return `/cursos/${result.slug}`;
    case "centro":
      return `/centros/${result.slug}`;
  }
}

function resultBadge(type: SearchResult["type"]): string {
  switch (type) {
    case "section":
      return "Seção";
    case "course":
      return "Curso";
    case "centro":
      return "Centro";
  }
}

function ResultItem({ result, query }: { result: SearchResult; query: string }) {
  const href = resultHref(result);
  const badge = resultBadge(result.type);

  return (
    <li className="border-t-2 border-foreground">
      <Link
        href={href}
        className="block pb-6 pt-3 text-foreground no-underline"
      >
        <span className="text-sm font-medium text-muted-foreground">{badge}</span>
        <h2 className="text-xl font-bold leading-tight underline-offset-4">{result.title}</h2>
        <p className="mt-1 text-muted-foreground [overflow-wrap:anywhere]">
          <Highlight text={result.snippet} query={query} />
        </p>
      </Link>
    </li>
  );
}

function Highlight({ text, query }: { text: string; query: string }) {
  const q = normalizeText(query);
  const lower = normalizeText(text);
  const parts: Array<{ text: string; match: boolean }> = [];
  let cursor = 0;
  while (cursor < text.length) {
    const idx = lower.indexOf(q, cursor);
    if (idx === -1) {
      parts.push({ text: text.slice(cursor), match: false });
      break;
    }
    if (idx > cursor) parts.push({ text: text.slice(cursor, idx), match: false });
    parts.push({ text: text.slice(idx, idx + q.length), match: true });
    cursor = idx + q.length;
  }
  return (
    <>
      {parts.map((p, i) =>
        p.match ? (
          <mark key={i} className="bg-primary/20 text-foreground">{p.text}</mark>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </>
  );
}
