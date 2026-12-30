"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/#guias", label: "Guias" },
  { href: "/centros", label: "Centros" },
  { href: "/cursos", label: "Cursos" },
  { href: "/mapa", label: "Mapa" },
];

export function NavLinks() {
  const pathname = usePathname();

  return LINKS.map(({ href, label }) => {
    const ativo = pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={ativo ? "page" : undefined}
        className={`inline-flex min-h-[44px] items-center font-semibold text-white underline-offset-8 decoration-2 decoration-pen-light ${
          ativo ? "underline" : ""
        }`}
      >
        {label}
      </Link>
    );
  });
}
