import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Rabisco, Rasgo, type NomeRabisco } from "./Rabisco";

interface PageHeroProps {
  titulo: string;
  id?: string;
  children?: ReactNode;
  voltar?: { href: string; label: string };
  rabisco: NomeRabisco;
}

/** Topo azul das páginas internas. A classe `dark` troca os tokens para os de fundo escuro. */
export function PageHero({ titulo, id, children, voltar, rabisco }: PageHeroProps) {
  return (
    <header className="dark relative bg-hero text-white">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-3">
        <div className="flex min-h-[72px] items-center justify-between gap-4">
          {voltar ? (
            <Link href={voltar.href} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-white">
              <ArrowLeft size={18} aria-hidden />
              {voltar.label}
            </Link>
          ) : (
            <span />
          )}
          <Rabisco nome={rabisco} className="h-[72px] w-[72px] shrink-0 rotate-6 text-pen-light sm:h-24 sm:w-24 sm:translate-y-6" />
        </div>
        <h1 id={id} className="max-w-4xl break-words text-[2.375rem] font-extrabold leading-none tracking-tight sm:text-6xl">
          {titulo}
        </h1>
        {children && <div className="mt-3 max-w-2xl text-[17px] leading-relaxed">{children}</div>}
      </div>
      <Rasgo className="text-hero" />
    </header>
  );
}
