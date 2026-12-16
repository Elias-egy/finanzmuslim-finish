import { render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import GeschaeftskontoVergleich from "./GeschaeftskontoVergleich";
import { GESCHAEFT_PLAETZE, GK_SRC, gkLink, gkSrc } from "@/data/geschaeftskontoFreebie";
import { gKandidaten } from "@/data/geschaeftskontoCheck";
import { geschaeftsReihe } from "@/data/geschaeftsRatgeber";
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

/** Erste drei Konten mit Partnerlink und drei grünen Halal-Merkmalen in der Reihenfolge des Vergleichs, je Haus eines (wie „Konten im Test“). */
const ersteDrei = () => {
  const haeuser = new Set<string>();
  return gKandidaten(geschaeftsReihe)
    .filter((a) => {
      const h = a.haus ?? a.id;
      if (haeuser.has(h)) return false;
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
    // Platz 1 des Freebies ist Platz 1 der Rangliste mit Partnerlink.
    expect(GESCHAEFT_PLAETZE[0].id).toBe(geschaeftsReihe.find((a) => a.link)!.id);
  });

  it("zeigt sechs Merkmale wie das Broker-Freebie, jeden Wert aus den Daten des Vergleichs (VG24-02)", () => {
    const { container } = zeige();
    const zeilen = [...container.querySelectorAll("[data-gk-tabelle] tbody tr")];
    expect(zeilen.map((z) => z.querySelector("th")!.textContent)).toEqual([
      "Kontoführung im Monat",
      "Kostenlose Buchungen",
      "Debitkarte im Monat",
      "Bargeld abheben",
      "Unterkonten",
      "Für wen",
    ]);
    const zelle = (z: number) => [...zeilen[z].querySelectorAll("td")].map((t) => t.textContent);
    const roh = (k: string) => GESCHAEFT_PLAETZE.map((a) => String(a.werte[k]));
    expect(zelle(0)).toEqual(roh("kontofuehrung"));
    zelle(1).forEach((v, i) => expect(roh("buchungen")[i]).toContain(v!));
    zelle(2).forEach((v, i) => expect(roh("debitkarte")[i].endsWith(v!), v!).toBe(true));
    expect(zelle(3)).toEqual(roh("abheben"));
    expect(zelle(4)).toEqual(roh("unterkonten"));
    expect(zelle(5)).toEqual(roh("fuerWen"));
    // Die drei Halal-Merkmale stehen einmal im Satz über der Tabelle; das gilt nur, weil alle drei Konten dort grün sind.
    for (const a of GESCHAEFT_PLAETZE) {
      expect(a.werte.zinsfreiAbStart, a.id).toBe("gut");
      expect(a.werte.keinDispoAbStart, a.id).toBe("gut");
      expect(a.werte.karteOhneKredit, a.id).toBe("gut");
    }
    expect(container.querySelector("[data-gk-versprechen]")!.textContent).toMatch(/keine Zinsen.*keinen Dispo.*Karte ohne Kredit/);
  });

  it("zeigt nie das Wort Match", () => {
    const { container } = zeige();
    expect(container.textContent).not.toMatch(/match/i);
  });

  it("führt jeden Knopf über den aktiven Partnerlink des Vergleichs mit eigener gk-Kennung", () => {
    const { container } = zeige();
    const mitLink = GESCHAEFT_PLAETZE.filter((a) => a.link);
    // Ohne Partnerlink führt die Karte in den Vergleich, nie zum Anbieter (VW6D, Regelbuch freebies-und-guides VG26-02).
    for (const a of GESCHAEFT_PLAETZE.filter((x) => !x.link)) {
      expect(container.querySelector(`[data-gk-karte="${a.id}"] a`)!.getAttribute("href")).toBe("/vergleich/geschaeftskonto");
    }
    for (const a of mitLink) {
      const partner = a.link!.replace("/out/", "");
      expect(findPartnerLink(partner)?.aktiv, partner).toBe(true);
      expect(container.querySelector(`[data-gk-karte="${partner}"] a`)!.getAttribute("href")).toBe(`/out/${partner}?src=${gkSrc(a)}`);
      expect(gkLink(a)).toBe(`${a.link}?src=${gkSrc(a)}`);
      expect(gkSrc(a)).toMatch(/^gk/);
      expect(istGueltigeQuelle(gkSrc(a)), gkSrc(a)).toBe(true);
    }
    for (const s of Object.values(GK_SRC)) expect(istGueltigeQuelle(s), s).toBe(true);
    // Kein Link der Seite führt zu einem Anbieter ohne Partnerlink.
    expect(container.querySelectorAll("[data-gk-wahl] a[href^='/out/']")).toHaveLength(mitLink.length);
  });

  it("verlinkt „Zum ganzen Geschäftskonto-Vergleich“ direkt auf /vergleich/geschaeftskonto", () => {
    const { container } = zeige();
    const ganz = container.querySelector("[data-gk-ganzer-vergleich] a")!;
    expect(ganz.getAttribute("href")).toBe("/vergleich/geschaeftskonto");
    expect(ganz.textContent).toBe("Zum ganzen Geschäftskonto-Vergleich");
  });

  it("hat ein Versprechen ohne Knopf oben, die freie Wahl nach der Tabelle und den Test ganz unten", () => {
    const { container } = zeige();
    expect(container.querySelector("[data-gk-versprechen] a")).toBeNull();
    const tabelle = container.querySelector("[data-gk-tabelle]")!;
    const wahl = container.querySelector("[data-gk-wahl]")!;
    const test = container.querySelector("[data-gk-test]")!;
    expect(tabelle.compareDocumentPosition(wahl) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(wahl.compareDocumentPosition(test) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(test.querySelector("a")!.getAttribute("href")).toBe("/check/geschaeftskonto");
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
