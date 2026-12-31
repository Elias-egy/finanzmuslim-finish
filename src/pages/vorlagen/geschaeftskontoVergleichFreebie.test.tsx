import { render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import GeschaeftskontoVergleich from "./GeschaeftskontoVergleich";
import { GESCHAEFT_GMBH, GESCHAEFT_PLAETZE, GK_SRC, GK_STELLE, gkLink, gkSrc } from "@/data/geschaeftskontoFreebie";
import { geschaeftsReihe, geschaeftsTop } from "@/data/geschaeftsRatgeber";
import { findPartnerLink } from "@/data/partnerLinks";
import { istGueltigeQuelle } from "@/lib/attribution";
import { festeRouten, nichtIndexiert, noindexFolgen } from "@/data/routen";

const zeige = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/vorlagen/geschaeftskonto-vergleich"]}>
        <GeschaeftskontoVergleich />
      </MemoryRouter>
    </HelmetProvider>,
  );

const gruen = (a: (typeof geschaeftsReihe)[number]) =>
  a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut" && a.werte.karteOhneKredit === "gut";

/** BF1: die echte Top 3 (VG26-02), je Haus das erste Konto mit drei grünen Halal-Merkmalen in der Reihenfolge des Vergleichs, auch ohne Partnerlink. */
const ersteDrei = () => {
  const haeuser = new Set<string>();
  return geschaeftsReihe
    .filter((a) => {
      const h = a.haus ?? a.id;
      if (!gruen(a) || haeuser.has(h)) return false;
      haeuser.add(h);
      return true;
    })
    .slice(0, 3);
};

describe("Geschäftskonto-Freebie /vorlagen/geschaeftskonto-vergleich", () => {
  it("zeigt dieselben drei Konten in derselben Reihenfolge wie der Geschäftskonto-Vergleich", () => {
    const soll = ersteDrei();
    expect(soll).toHaveLength(3);
    expect(GESCHAEFT_PLAETZE.map((a) => a.id)).toEqual(soll.map((a) => a.id));
    const { container } = zeige();
    const kopf = [...container.querySelectorAll("[data-gk-tabelle] thead th")].slice(1).map((t) => t.textContent ?? "");
    expect(kopf).toHaveLength(3);
    soll.forEach((a, i) => {
      expect(kopf[i]).toContain(a.name);
      expect(kopf[i]).toContain(`Nr. ${i + 1}`);
    });
    const karten = [...container.querySelectorAll("[data-gk-karte]")].map((k) => k.getAttribute("data-gk-karte"));
    // Ohne Partnerlink trägt die Karte die Kennung des Kontos und führt in den Vergleich (VW6D, Regelbuch freebies-und-guides VG26-02).
    expect(karten).toEqual(soll.map((a) => (a.link ? a.link.replace("/out/", "") : a.id)));
    // Dieselben Häuser wie die ersten drei „Konten im Test“ auf /vergleich/geschaeftskonto.
    expect(GESCHAEFT_PLAETZE.map((a) => a.haus)).toEqual(geschaeftsTop.slice(0, 3).map((a) => a.haus));
    // Platz 1 des Freebies ist Platz 1 der Rangliste und hat einen Partnerlink (Regelbuch vergleiche-und-rangfolge: nichts auf die 1 ohne Link).
    expect(GESCHAEFT_PLAETZE[0].id).toBe(geschaeftsReihe[0].id);
    expect(GESCHAEFT_PLAETZE[0].link).toBeTruthy();
  });

  it("zeigt „Keine Zinsen“, „Kein Dispo ab Start“ und fünf Merkmale, jeden Wert aus den Daten des Vergleichs (VG24-02, BF1)", () => {
    const { container } = zeige();
    const alle = [...container.querySelectorAll("[data-gk-tabelle] tbody tr")];
    expect(alle.slice(0, 2).map((z) => z.querySelector("th")!.textContent)).toEqual(["Keine Zinsen", "Kein Dispo ab Start"]);
    const zeilen = alle.slice(2);
    expect(zeilen.map((z) => z.querySelector("th")!.textContent)).toEqual([
      "Kontoführung im Monat",
      "Kostenlose Buchungen",
      "Debitkarte im Monat",
      "Bargeld abheben",
      "Unterkonten",
    ]);
    const zelle = (z: number) => [...zeilen[z].querySelectorAll("td")].map((t) => t.textContent);
    const roh = (k: string) => GESCHAEFT_PLAETZE.map((a) => String(a.werte[k]));
    expect(zelle(0)).toEqual(roh("kontofuehrung"));
    zelle(1).forEach((v, i) => expect(roh("buchungen")[i]).toContain(v!));
    zelle(2).forEach((v, i) => expect(roh("debitkarte")[i].endsWith(v!), v!).toBe(true));
    expect(zelle(3)).toEqual(roh("abheben"));
    expect(zelle(4)).toEqual(roh("unterkonten"));
    // Die drei Halal-Merkmale stehen einmal im Satz über der Tabelle; das gilt nur, weil alle drei Konten dort grün sind.
    for (const a of GESCHAEFT_PLAETZE) {
      expect(a.werte.zinsfreiAbStart, a.id).toBe("gut");
      expect(a.werte.keinDispoAbStart, a.id).toBe("gut");
      expect(a.werte.karteOhneKredit, a.id).toBe("gut");
    }
    expect(container.querySelector("[data-gk-mass]")!.textContent).toMatch(/Ohne Zinsen nutzbar.*Kein Dispo ab Start und eine Karte ohne Kredit/);
    expect(container.querySelector("[data-gk-regeln]")!.textContent).toBe("Ein Zinskonto daneben eröffnest du nicht. Einen Dispo beantragst du nicht.");
  });

  it("zeigt nie das Wort Match", () => {
    const { container } = zeige();
    expect(container.textContent).not.toMatch(/match/i);
  });

  it("führt jeden Knopf über den aktiven Partnerlink des Vergleichs mit eigener gk-Kennung", () => {
    const { container } = zeige();
    // Ohne Partnerlink führt die Karte in den Vergleich, nie zum Anbieter (VW6D, Regelbuch freebies-und-guides VG26-02, LG3d).
    for (const a of GESCHAEFT_PLAETZE.filter((x) => !x.link)) {
      const links = [...container.querySelectorAll(`[data-gk-karte="${a.id}"] a`)].map((l) => l.getAttribute("href"));
      expect(links).toEqual(["/vergleich/geschaeftskonto"]);
    }
    for (const a of GESCHAEFT_PLAETZE.filter((x) => x.link)) {
      const partner = a.link!.replace("/out/", "");
      expect(findPartnerLink(partner)?.aktiv, partner).toBe(true);
      expect(container.querySelector(`[data-gk-karte="${partner}"] a[rel~="sponsored"]`)!.getAttribute("href")).toBe(`/out/${partner}?src=${gkSrc(a)}`);
      expect(gkLink(a)).toBe(`${a.link}?src=${gkSrc(a)}`);
      expect(gkSrc(a)).toMatch(/^gk/);
      expect(istGueltigeQuelle(gkSrc(a)), gkSrc(a)).toBe(true);
    }
    for (const s of [...Object.values(GK_SRC), ...Object.values(GK_STELLE)]) expect(istGueltigeQuelle(s), s).toBe(true);
    // Jeder Partnerknopf trägt Stern und Werbehinweis; nur /out/-Wege, kein Link direkt zu einem Anbieter.
    const out = [...container.querySelectorAll("a[href^='/out/']")];
    expect(out.length).toBeGreaterThan(0);
    out.forEach((l) => expect(l.textContent).toContain("*"));
    expect(container.querySelectorAll("a[href^='http']")).toHaveLength(0);
    expect(container.querySelector("[data-werbehinweis]")!.textContent).toMatch(/Werbung/);
  });

  it("hat genau einen gefüllten Knopf je Stelle für die Nummer 1: oben in der Karte und nach „Du musst nichts wechseln“ (Aufbau wie KONTO-Freebie, BF1)", () => {
    const { container } = zeige();
    const eins = GESCHAEFT_PLAETZE[0];
    const partner = eins.link!.replace("/out/", "");
    expect(container.querySelector("[data-gk-hauptknopf] a")!.getAttribute("href")).toBe(`/out/${partner}?src=${gkSrc(eins)}`);
    expect(container.querySelector("[data-gk-zweiter-knopf] a")!.getAttribute("href")).toBe(`/out/${partner}?src=${GK_STELLE.einsZwei}`);
    // Alternativen stehen im zweiten Rang, nie als gefüllter Knopf.
    expect(container.querySelectorAll("[data-gk-wahl] .btn-spark")).toHaveLength(0);
    if (GESCHAEFT_GMBH) {
      expect(GESCHAEFT_GMBH.werte.kapitalgesellschaft).toBe(true);
      expect(container.querySelector("[data-gk-gmbh] a")!.getAttribute("href")).toBe(`${GESCHAEFT_GMBH.link}?src=${GK_STELLE.gmbh}`);
      expect(container.querySelector("[data-gk-gmbh]")!.textContent).toMatch(/Du hast eine GbR, UG oder GmbH\?/);
    }
  });

  it("verlinkt „Zum ganzen Geschäftskonto-Vergleich“ direkt auf /vergleich/geschaeftskonto", () => {
    const { container } = zeige();
    const ganz = container.querySelector("[data-gk-ganzer-vergleich] a")!;
    expect(ganz.getAttribute("href")).toBe("/vergleich/geschaeftskonto");
    expect(ganz.textContent).toBe("Zum ganzen Geschäftskonto-Vergleich");
  });

  it("hat ein Versprechen ohne Knopf oben, dann Tabelle, Maß, Nummer 1, Einwand, Alternativen und den Selbsttest ganz unten", () => {
    const { container } = zeige();
    expect(container.querySelector("[data-gk-versprechen] a")).toBeNull();
    const reihe = ["[data-gk-tabelle]", "[data-gk-mass]", "[data-gk-nummer-eins]", "[data-gk-wechsel]", "[data-gk-wahl]", "[data-gk-test]"].map(
      (s) => container.querySelector(s)!,
    );
    reihe.slice(1).forEach((el, i) => expect(reihe[i].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy());
    expect(container.querySelector("[data-gk-test] a")!.getAttribute("href")).toBe("/check/geschaeftskonto");
  });

  it("setzt noindex, follow und steht nicht in der Sitemap", async () => {
    zeige();
    await waitFor(() => expect(document.head.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "").toMatch(/noindex/));
    expect(festeRouten.some((r) => r.pfad === "/vorlagen/geschaeftskonto-vergleich")).toBe(false);
    expect(nichtIndexiert).toContain("/vorlagen/geschaeftskonto-vergleich");
    expect(noindexFolgen).toContain("/vorlagen/geschaeftskonto-vergleich");
  });

  it("enthält weder Amanah noch Gedankenstriche in den Seitentexten", () => {
    for (const f of ["src/pages/vorlagen/GeschaeftskontoVergleich.tsx"]) {
      const text = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
      expect(/amanah/i.test(text)).toBe(false);
      expect(/[–—]/.test(text)).toBe(false);
    }
  });
});
