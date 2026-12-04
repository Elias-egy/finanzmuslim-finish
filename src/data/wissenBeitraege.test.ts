import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { beitragPfad, wissenBeitraege } from "./wissenBeitraege";
import { alleRouten, weiterleitungen, wissenUmzug } from "./routen";
import { TITEL as TITEL_HALAL_ETF } from "@/pages/blog/HalalEtf";
import { TITEL as TITEL_BANKKONTO } from "@/pages/blog/BestesBankkontoFuerMuslime";
import { TITEL as TITEL_TR_ALT } from "@/pages/blog/TradeRepublicAlternative";
import { H1_TITEL as TITEL_SCALABLE } from "@/pages/blog/ScalableVsTradeRepublic";
import { H1_TITEL as TITEL_S_BROKER } from "@/pages/blog/SBrokerVsTradeRepublic";
import { TITEL as TITEL_REVOLUT } from "@/pages/blog/RevolutAlternative";
import { TITEL as TITEL_N26 } from "@/pages/blog/N26Alternative";
import { TITEL as TITEL_SPARKASSE } from "@/pages/blog/SparkasseAlternative";
import { TITEL as TITEL_KT } from "@/pages/blog/KtBankAlternative";

/* SEO43: /wissen wird /blog. Das Register, die Sitemap und die Weiterleitungen müssen dieselben Adressen tragen,
   und das Datum auf der Übersicht ist das Datum, das die Seite selbst zeigt. */
const datei = (slug: string) => {
  const name = slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
  // Kaufseiten liegen unter src/pages/blog (SEO82).
  if (slug === "halal-etfs") return "src/pages/blog/HalalEtf.tsx";
  if (slug === "trade-republic-alternative") return "src/pages/blog/TradeRepublicAlternative.tsx";
  if (slug === "scalable-capital-vs-trade-republic") return "src/pages/blog/ScalableVsTradeRepublic.tsx";
  if (slug === "bestes-bankkonto-fuer-muslime") return "src/pages/blog/BestesBankkontoFuerMuslime.tsx";
  // SEO103-8: die neuen Beiträge nach den Mustern liegen ebenfalls unter src/pages/blog.
  if (slug === "s-broker-vs-trade-republic") return "src/pages/blog/SBrokerVsTradeRepublic.tsx";
  if (slug === "revolut-alternative") return "src/pages/blog/RevolutAlternative.tsx";
  if (slug === "n26-alternative") return "src/pages/blog/N26Alternative.tsx";
  if (slug === "sparkasse-alternative") return "src/pages/blog/SparkasseAlternative.tsx";
  // SEO104: Testbeitrag KT Bank Alternativen (E1).
  if (slug === "kt-bank-alternative") return "src/pages/blog/KtBankAlternative.tsx";
  // SEO103 Nacht: Muster Guide (D7) und Erfahrung (C5).
  if (slug === "halal-investieren") return "src/pages/blog/HalalInvestieren.tsx";
  if (slug === "trade-republic-halal") return "src/pages/blog/TradeRepublicHalal.tsx";
  return `src/pages/wissen/${name}.tsx`;
};

describe("Blog-Register", () => {
  const pfade = alleRouten().map((r) => r.pfad);

  it("jeder Beitrag liegt unter /blog und steht in der Sitemap", () => {
    for (const b of wissenBeitraege) {
      expect(beitragPfad(b).startsWith("/blog/")).toBe(true);
      expect(pfade).toContain(beitragPfad(b));
    }
  });

  it("keine Sitemap-Adresse liegt noch unter /wissen", () => {
    expect(pfade.filter((p) => p === "/wissen" || p.startsWith("/wissen/"))).toEqual([]);
  });

  it("jede alte /wissen-Adresse leitet direkt auf eine echte Seite, ohne Kette", () => {
    const von = new Set(weiterleitungen.map((w) => w.von));
    for (const w of weiterleitungen.filter((w) => w.von.startsWith("/wissen"))) {
      expect(pfade).toContain(w.nach);
      expect(von.has(w.nach)).toBe(false);
    }
    expect(wissenUmzug.length).toBe(23);
  });

  it("das Datum auf der Übersicht ist das Datum der Seite", () => {
    for (const b of wissenBeitraege) {
      const quelltext = readFileSync(datei(b.slug), "utf8");
      // Beiträge im neuen Aufbau (halal-etfs, halal-gold-kaufen) tragen das Datum in AKTUALISIERT.
      const iso = quelltext.match(/AKTUALISIERT = \{ text: "[^"]*", iso: "(\d{4})-(\d{2})-(\d{2})/);
      if (iso) {
        const monate = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
        expect(b.datum).toBe(`${Number(iso[3])}. ${monate[Number(iso[2]) - 1]} ${iso[1]}`);
      } else {
        const geaendert = quelltext.match(/dateModified="([^"]*)"/)?.[1] ?? quelltext.match(/datePublished="([^"]*)"/)?.[1];
        expect(b.datum, b.slug).toBe(geaendert);
      }
    }
  });

  // M8 (Runde 4 Nacharbeit): die Übersicht trägt die neuen Titel und Beschreibungen der drei Muster
  it("die drei Muster der Runde 4 tragen in der Übersicht die neuen Titel: sieben Halal ETFs, S Broker statt Sukuk, Bankkonto statt Girokonto ohne KT Bank", () => {
    const b = (slug: string) => wissenBeitraege.find((x) => x.slug === slug)!;
    expect(b("halal-etfs").desc).toMatch(/sieben Halal ETFs/);
    expect(b("halal-etfs").desc).not.toMatch(/\bacht\b/);
    expect(b("scalable-capital-vs-trade-republic").name).toBe("Scalable Capital vs Trade Republic vs S Broker: Welches Depot ist das beste für Muslime in 2026?");
    expect(b("scalable-capital-vs-trade-republic").desc).not.toMatch(/Sukuk/);
    expect(b("bestes-bankkonto-fuer-muslime").desc).not.toMatch(/Girokonto|KT Bank/);
    expect(b("bestes-bankkonto-fuer-muslime").desc).toMatch(/sieben Bankkonten/);
  });

  // SEO103 Nacht Schritt 2 (titel-korrektur.tsv): der Name in der Übersicht ist die H1 des Beitrags; die Zahl N steht in der H1 aus den Daten, hier gegengeprüft.
  it("der Name der acht Beiträge in der Übersicht ist wortgleich die H1 der Seite", () => {
    const name = (slug: string) => wissenBeitraege.find((x) => x.slug === slug)!.name;
    expect(name("halal-etfs")).toBe(TITEL_HALAL_ETF);
    expect(name("bestes-bankkonto-fuer-muslime")).toBe(TITEL_BANKKONTO);
    expect(name("trade-republic-alternative")).toBe(TITEL_TR_ALT);
    expect(name("scalable-capital-vs-trade-republic")).toBe(TITEL_SCALABLE);
    expect(name("s-broker-vs-trade-republic")).toBe(TITEL_S_BROKER);
    expect(name("revolut-alternative")).toBe(TITEL_REVOLUT);
    expect(name("n26-alternative")).toBe(TITEL_N26);
    expect(name("sparkasse-alternative")).toBe(TITEL_SPARKASSE);
    expect(name("kt-bank-alternative")).toBe(TITEL_KT);
  });
});
