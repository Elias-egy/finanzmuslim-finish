import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { writeFileSync } from "node:fs";
import { it, vi } from "vitest";

const SEITEN: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  "zinsen-im-islam": () => import("@/pages/wissen/ZinsenImIslam"),
  "ist-bitcoin-halal": () => import("@/pages/wissen/IstBitcoinHalal"),
  "zakat-auf-aktien-etf-krypto": () => import("@/pages/wissen/ZakatAufAktienEtfKrypto"),
  "dispo-und-schulden": () => import("@/pages/wissen/DispoUndSchulden"),
};
it("dump", async () => {
  const leer = class { observe() {} unobserve() {} disconnect() {} };
  vi.stubGlobal("ResizeObserver", leer);
  vi.stubGlobal("IntersectionObserver", leer);
  const wer = process.env.W4_SEITE!;
  const Seite = (await SEITEN[wer]()).default;
  const c = render(<MemoryRouter initialEntries={["/blog/" + wer]}><Seite /></MemoryRouter>).container;
  const zeilen: string[] = [];
  c.querySelectorAll("h1,h2,h3,p,li,th,td,summary,figcaption,button,a[href]").forEach((e) => {
    if (e.tagName === "A" && (e.closest("p,li,td,th") || !e.textContent?.trim())) return;
    if (e.tagName === "P" && e.closest("li")) return;
    if (e.tagName === "LI" && e.querySelector("li")) return;
    const t = (e.textContent ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
    if (t) zeilen.push(t);
  });
  const seen = new Set<string>();
  const aus = zeilen.filter((z) => (seen.has(z) ? false : (seen.add(z), true)));
  writeFileSync(`/private/tmp/claude-501/-Users-eliasel-gendy/28d40d66-e060-4345-a90d-7e3510589aec/scratchpad/${wer}.txt`, aus.join("\n") + "\n");
});
