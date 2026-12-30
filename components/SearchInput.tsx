"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

interface SearchInputProps {
  initialQuery?: string;
  className?: string;
  placeholder?: string;
  label?: string;
}

export function SearchInput({
  initialQuery = "",
  className = "",
  placeholder = "Ex.: matrícula",
  label = "Buscar no portal",
}: SearchInputProps) {
  const [value, setValue] = useState(initialQuery);
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const query = value.trim();
    if (query.length < 2) return;
    router.push(`/busca?q=${encodeURIComponent(query)}`);
  }

  return (
    // `action` e `name` fazem a busca funcionar também antes de o JavaScript carregar.
    <form role="search" action="/busca" onSubmit={handleSubmit} className={`flex ${className}`}>
      <input
        name="q"
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        minLength={2}
        className="h-14 min-w-0 flex-1 rounded-l rounded-r-none border-2 border-r-0 border-hero bg-white px-4 text-lg text-band placeholder:text-band placeholder:opacity-70 dark:border-white"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="grid w-14 shrink-0 place-items-center rounded-r bg-primary text-primary-foreground"
      >
        <ArrowRight size={24} aria-hidden />
      </button>
    </form>
  );
}
