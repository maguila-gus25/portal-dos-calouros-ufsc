"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

export function MenuCelular() {
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    };
    document.addEventListener("keydown", aoTeclar);
    return () => document.removeEventListener("keydown", aoTeclar);
  }, [aberto]);

  return (
    <div className="-mr-2.5 md:hidden">
      <button
        ref={botao}
        type="button"
        aria-expanded={aberto}
        aria-controls="menu-celular"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        onClick={() => setAberto(!aberto)}
        className="inline-flex h-11 w-11 items-center justify-center rounded text-white hover:bg-white/15"
      >
        {aberto ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
      </button>
      <div
        id="menu-celular"
        hidden={!aberto}
        className="absolute inset-x-0 top-full border-t border-white/25 bg-hero px-5 pb-4 pt-2 text-lg shadow-lg"
      >
        <nav aria-label="Menu" className="flex flex-col" onClick={() => setAberto(false)}>
          <NavLinks />
        </nav>
        <div className="mt-2 flex items-center justify-between border-t border-white/25 pt-2 text-base">
          Tema claro ou escuro
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
