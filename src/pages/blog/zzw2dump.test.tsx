import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { writeFileSync } from "node:fs";
import { it, vi } from "vitest";

const SEITEN: Record<string, () => Promise<{ default: React.ComponentType; TITLE_TAG: string; META: string }>> = {
  "halal-kredit": () => import("@/pages/wissen/HalalKreditOhneZinsen"),
  "ratenzahlung-haram": () => import("@/pages/wissen/RatenzahlungHaram"),
  "haus-kaufen-ohne-zinsen": () => import("@/pages/wissen/HausKaufenOhneZinsen"),
  "auto-kaufen-ohne-zinsen": () => import("@/pages/wissen/AutoKaufenOhneZinsen"),
};
it("dump", async () => {
  const leer = class { observe() {} unobserve() {} disconnect() {} };
  vi.stubGlobal("ResizeObserver", leer);
  vi.stubGlobal("IntersectionObserver", leer);
  const wer = process.env.DUMP_SLUG!;
  const modul = await SEITEN[wer]();
  const Seite = modul.default;
  const c = render(<MemoryRouter><Seite /></MemoryRouter>).container;
  const zeilen: string[] = [modul.TITLE_TAG, modul.META];
  c.querySelectorAll("h1,h2,h3,p,li,tr,summary,figcaption,button,a[href]").forEach((e) => {
    if (e.tagName === "TR") {
      const zellen = [...e.querySelectorAll("th,td")].map((z) => (z.textContent ?? "").replace(/\s+/g, " ").trim()).filter(Boolean);
      if (zellen.length) zeilen.push(zellen.join(" | "));
      return;
    }
    if (e.closest("tr") && e.tagName !== "TR") return;
    if (e.tagName === "A" && (e.closest("p,li,td,th") || !e.textContent?.trim())) return;
    if (e.tagName === "P" && e.closest("li")) return;
    if (e.tagName === "LI" && e.querySelector("li")) return;
    const t = (e.textContent ?? "").replace(/\s+/g, " ").trim();
    if (t) zeilen.push(t);
  });
  const seen = new Set<string>();
  const aus = zeilen.filter((z) => (seen.has(z) ? false : (seen.add(z), true)));
  writeFileSync(process.env.DUMP_OUT!, aus.join("\n") + "\n");
});
