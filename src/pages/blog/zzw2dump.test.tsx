import { render } from "@testing-library/react";
import { writeFileSync } from "fs";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, it, vi } from "vitest";
import K from "@/pages/wissen/HalalKreditOhneZinsen";
import R, { META as MR, TITLE_TAG as TR } from "@/pages/wissen/RatenzahlungHaram";
import H from "@/pages/wissen/HausKaufenOhneZinsen";
import A, { META as MA, TITLE_TAG as TA } from "@/pages/wissen/AutoKaufenOhneZinsen";
import * as KM from "@/pages/wissen/HalalKreditOhneZinsen";
import * as HM from "@/pages/wissen/HausKaufenOhneZinsen";

const SEITEN: Record<string, { C: any; t: string; m: string }> = {
  "halal-kredit": { C: K, t: (KM as any).TITLE_TAG, m: (KM as any).META },
  "ratenzahlung-haram": { C: R, t: TR, m: MR },
  "haus-kaufen-ohne-zinsen": { C: H, t: (HM as any).TITLE_TAG, m: (HM as any).META },
  "auto-kaufen-ohne-zinsen": { C: A, t: TA, m: MA },
};
describe("dump", () => {
  beforeAll(() => {
    const leer = class { observe() {} unobserve() {} disconnect() {} };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  it("dump", () => {
    const slug = process.env.DUMP_SLUG!;
    const { C, t, m } = SEITEN[slug];
    const c = render(<MemoryRouter initialEntries={["/blog/" + slug]}><C /></MemoryRouter>).container;
    const nb = (s: string | null) => (s ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
    const z: string[] = [t, m];
    const sel = "h1,h2,h3,h4,p,li,tr,figcaption,summary";
    c.querySelectorAll(sel).forEach((e) => {
      if (e.tagName === "TR") { z.push([...e.children].map((x) => nb(x.textContent)).join(" | ")); return; }
      if (e.tagName === "LI" && e.querySelector("p,li")) return;
      if (e.tagName === "P" && e.closest("li")) { z.push(nb(e.textContent)); return; }
      z.push(nb(e.textContent));
    });
    writeFileSync(process.env.DUMP_OUT!, z.join("\n") + "\n");
  });
});
