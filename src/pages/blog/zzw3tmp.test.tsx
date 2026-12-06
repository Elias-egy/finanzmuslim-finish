import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { it, vi } from "vitest";
import { writeFileSync } from "node:fs";
const SEITEN: Record<string, () => Promise<{ default: () => JSX.Element }>> = {
  sukuk: () => import("../wissen/Sukuk"),
  "sind-aktien-haram": () => import("../wissen/SindAktienHalal"),
  "trading-forex-cfd": () => import("../wissen/TradingForexCfd"),
  "kreditkarte-halal": () => import("../wissen/KreditkarteHalal"),
};
const NB = / /g;
it("dump", async () => {
  const leer = class { observe() {} unobserve() {} disconnect() {} };
  vi.stubGlobal("ResizeObserver", leer); vi.stubGlobal("IntersectionObserver", leer);
  const slug = process.env.W3SEITE!;
  const Seite = (await SEITEN[slug]()).default;
  const c = render(<MemoryRouter><Seite /></MemoryRouter>).container;
  const t = c.querySelector('[data-vorlage="beitragstext"]')!;
  const lang = [...t.querySelectorAll("p")].filter((p) => !p.closest("aside") && (p.textContent ?? "").replace(NB, " ").trim().length > 240).map((p) => p.textContent);
  const zeilen: string[] = [];
  const h1 = c.querySelector("h1")!.textContent!;
  zeilen.push(h1, document.title, document.querySelector('meta[name="description"]')!.getAttribute("content")!);
  t.querySelectorAll("h2,h3,p,li,th,td,figcaption,caption,a").forEach((e) => {
    if (e.tagName === "A" && e.closest("p,li,td,th")) return;
    if ((e.tagName === "P" || e.tagName === "LI") && e.closest("li") && e.tagName === "P") return;
    if (e.tagName === "LI" && e.querySelector("p")) return;
    zeilen.push((e.textContent ?? "").replace(NB, " ").replace(/\s+/g, " ").trim());
  });
  writeFileSync(`${process.env.W3OUT}/${slug}.dump.txt`, zeilen.filter(Boolean).join("\n") + "\n");
  console.log("LANG", lang.length, JSON.stringify(lang), "WORTE", (t.textContent ?? "").split(/\s+/).length);
});
