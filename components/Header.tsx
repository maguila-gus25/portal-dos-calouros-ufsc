import { Search } from "lucide-react";
import Link from "next/link";
import { MenuCelular } from "./MenuCelular";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="dark sticky top-0 z-40 bg-hero text-white">
      <div className="relative mx-auto flex max-w-6xl items-center gap-1 px-5 py-1.5 md:py-2.5">
        <Link href="/" className="mr-auto flex min-h-[44px] flex-col justify-center leading-tight text-white no-underline">
          <span className="text-[17px] font-extrabold tracking-tight">Portal dos Calouros</span>
          <span className="text-[13px] font-medium">Feito por estudantes, não oficial</span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 pr-4 md:flex">
          <NavLinks />
        </nav>

        <Link
          href="/busca"
          aria-label="Buscar"
          className="inline-flex h-11 w-11 items-center justify-center rounded text-white hover:bg-white/15"
        >
          <Search size={22} aria-hidden />
        </Link>
        <div className="hidden md:block">
          <ThemeToggle />
        </div>
        <MenuCelular />
      </div>
    </header>
  );
}
