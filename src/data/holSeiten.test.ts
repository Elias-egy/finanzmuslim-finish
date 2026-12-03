import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { holAdressen, holSeiten } from "./holSeiten";
import { PLAN_SCHLUESSEL } from "./portfolioPlan";
import { GOLD_SCHLUESSEL } from "./goldPlan";
import { ETF_SCHLUESSEL } from "./etfPlan";
import { SUKUK_SCHLUESSEL } from "./sukukPlan";
import { BOYKOTT_SCHLUESSEL } from "./boykottListe";
import { BF_VOLL_PFAD } from "./boykottfreiPfad";
import { optinFreebies, vollPfad } from "./optin";
import { festeRouten, nichtIndexiert, noindexFolgen, weiterleitungen } from "./routen";

/** Kennungen, die Make 7640717 kennt (Filter „Bekanntes Freebie“, Sicherung ~/rebrand/make-sicherung/7640717-blueprint-…json). */
const MAKE_KENNT = ["guide", "halal-anlagen", "vertrags-ampel", "rizq", "top-100-halal-aktien", "gold-check", "auto-abo-check"];

const voll = (id: string) => vollPfad(optinFreebies.find((f) => f.id === id)!);

describe("Zwischenseiten je Freebie /hol/<wort> (VG24-02)", () => {
  it("hat je ManyChat-Wort genau eine Seite (der Guide hat /guide)", () => {
    expect(holSeiten.map((s) => s.wort)).toEqual([
      "aktie", "liste", "vertrag", "gold", "plan", "etf", "sukuk", "broker", "free", "konto", "amin", "boykott", "business",
    ]);
  });

  it("öffnet dieselbe fertige Seite wie die ManyChat-DM", () => {
    const ziel = Object.fromEntries(holSeiten.map((s) => [s.wort, s.ziel]));
    expect(ziel).toEqual({
      aktie: voll("top-100-halal-aktien"),
      liste: voll("halal-anlagen"),
      vertrag: voll("vertrags-ampel"),
      gold: `/dein-gold/${GOLD_SCHLUESSEL}`,
      plan: `/dein-plan/${PLAN_SCHLUESSEL}`,
      etf: `/dein-etf/${ETF_SCHLUESSEL}`,
      sukuk: `/dein-sukuk/${SUKUK_SCHLUESSEL}`,
      broker: "/vorlagen/broker-vergleich",
      free: BF_VOLL_PFAD,
      konto: "/vorlagen/girokonto-bonus",
      amin: voll("rizq"),
      boykott: `/deine-boykottliste/${BOYKOTT_SCHLUESSEL}`,
      business: "/vorlagen/geschaeftskonto-vergleich",
    });
  });

  it("sagt ehrlich, welche Kennung Make schon kennt", () => {
    for (const s of holSeiten) expect(s.mailWeg, s.wort).toBe(MAKE_KENNT.includes(s.kennung));
  });

  it("knopf heißt „<Name> holen“ und kein Text sagt Match", () => {
    for (const s of holSeiten) {
      expect(s.knopf, s.wort).toMatch(/ holen$/);
      expect(`${s.titel} ${s.satz} ${s.knopf}`, s.wort).not.toMatch(/match/i);
      expect(`${s.titel} ${s.satz}`, s.wort).not.toMatch(/[–—]/);
    }
  });

  it("wird vorgerendert, setzt noindex, steht nicht in der Sitemap und wird nirgends verlinkt", () => {
    for (const p of holAdressen()) {
      expect(nichtIndexiert, p).toContain(p);
      expect(noindexFolgen, p).not.toContain(p);
      expect(festeRouten.some((r) => r.pfad === p), p).toBe(false);
    }
    const app = readFileSync("src/App.tsx", "utf8");
    expect(app).toContain('path="/hol/:wort"');
    for (const f of ["src/components/site/SiteFooter.tsx", "src/components/site/navData.ts", "src/pages/Index.tsx"]) {
      expect(readFileSync(f, "utf8"), f).not.toMatch(/["'`]\/hol\//);
    }
  });

  it("die alte Übersicht /vorlagen leitet auf die Startseite und steht in keinem Menü", () => {
    expect(weiterleitungen.find((w) => w.von === "/vorlagen")?.nach).toBe("/");
    for (const f of ["src/components/site/SiteFooter.tsx", "src/components/site/navData.ts", "src/pages/Index.tsx"]) {
      expect(readFileSync(f, "utf8"), f).not.toMatch(/["'`]\/vorlagen["'`]/);
    }
  });
});
