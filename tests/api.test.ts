import { describe, expect, it } from "vitest";
import { GET as health } from "@/app/api/health/route";
import { GET as sections } from "@/app/api/sections/route";
import { GET as section } from "@/app/api/sections/[slug]/route";
import { GET as courses } from "@/app/api/courses/route";
import { GET as course } from "@/app/api/courses/[slug]/route";
import { GET as centros } from "@/app/api/centros/route";
import { GET as centro } from "@/app/api/centros/[slug]/route";
import { GET as search } from "@/app/api/search/route";

// Chama o GET() de cada rota. tests/content.test.ts cobre o loader; aqui o alvo
// é o contrato HTTP: status, JSON e leitura de params e da query string.
const req = (path: string) => new Request(`http://localhost${path}`);
const comSlug = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("GET /api/health", () => {
  it("responde 200 com status ok", async () => {
    const res = health();
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ status: "ok" });
  });
});

describe("listagens", () => {
  it.each([
    ["/api/sections", sections, "ru"],
    ["/api/courses", courses, "agronomia"],
    ["/api/centros", centros, "ctc"],
  ])("%s responde 200 com um array que inclui um item conhecido", async (_rota, get, slug) => {
    const res = get();
    expect(res.status).toBe(200);
    const slugs = (await res.json()).map((item: { slug: string }) => item.slug);
    expect(slugs).toContain(slug);
  });
});

describe("detalhe por slug", () => {
  const rotas = [
    ["/api/sections", section, "ru"],
    ["/api/courses", course, "agronomia"],
    ["/api/centros", centro, "ctc"],
  ] as const;

  it.each(rotas)("%s/[slug] responde 200 com o item pedido", async (rota, get, slug) => {
    const res = await get(req(`${rota}/${slug}`), comSlug(slug));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ slug });
  });

  it.each(rotas)("%s/[slug] responde 404 para slug inexistente", async (rota, get) => {
    const res = await get(req(`${rota}/nao-existe`), comSlug("nao-existe"));
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ detail: "Not found" });
  });

  // docs/arquitetura.md existe, mas é documentação de dev: nenhuma rota pode servi-lo.
  it.each([
    ["/api/sections", section, "arquitetura"],
    ["/api/courses", course, "../arquitetura"],
    ["/api/centros", centro, "../arquitetura"],
  ] as const)("%s/[slug] não serve arquivo que não é conteúdo", async (rota, get, slug) => {
    const res = await get(req(`${rota}/x`), comSlug(slug));
    expect(res.status).toBe(404);
  });
});

describe("GET /api/search", () => {
  it("lê o parâmetro q da URL e devolve resultados", async () => {
    const res = search(req("/api/search?q=agronomia"));
    expect(res.status).toBe(200);
    const slugs = (await res.json()).map((item: { slug: string }) => item.slug);
    expect(slugs).toContain("agronomia");
  });

  it.each([
    ["termo sem resultado", "/api/search?q=zzzxqwk"],
    ["q vazio", "/api/search?q="],
    ["sem q", "/api/search"],
  ])("%s responde 200 com lista vazia", async (_caso, path) => {
    const res = search(req(path));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual([]);
  });
});
