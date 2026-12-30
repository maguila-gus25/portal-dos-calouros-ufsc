import Link from "next/link";
import { Folha, Rabisco } from "@/components/Rabisco";

export default function NotFound() {
  return (
    <Folha className="flex flex-col items-center gap-4 py-12 text-center">
      <Rabisco nome="bicicleta" className="h-28 w-28 -rotate-6 text-pen" />
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Página não encontrada</h1>
        <p className="text-muted-foreground mt-2">A página que você procura não existe ou foi movida.</p>
      </div>
      <Link href="/" className="btn-primary mt-2 min-h-[44px]">Voltar para o início</Link>
    </Folha>
  );
}
