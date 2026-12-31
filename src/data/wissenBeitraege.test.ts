import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { beitragPfad, wissenBeitraege } from "./wissenBeitraege";
import { alleRouten, nichtIndexiert, weiterleitungen, wissenUmzug } from "./routen";
import { TITEL as TITEL_HALAL_ETF } from "@/pages/blog/HalalEtf";
import { TITEL as TITEL_BANK } from "@/pages/blog/IslamischeBankDeutschland";
import { H1_TITEL as TITEL_SCALABLE } from "@/pages/blog/ScalableVsTradeRepublic";
import { H1_TITEL as TITEL_S_BROKER } from "@/pages/blog/SBrokerVsTradeRepublic";
import { TITEL as TITEL_KT } from "@/pages/blog/KtBankHalal";
import { TITEL as TITEL_REVOLUT } from "@/pages/blog/RevolutHalal";
import { TITEL as TITEL_N26 } from "@/pages/blog/N26Halal";
import { TITEL as TITEL_TRADE_REPUBLIC } from "@/pages/blog/TradeRepublicHalal";
import { TITEL as TITEL_NORISBANK } from "@/pages/blog/NorisbankErfahrungen";
import { TITEL as TITEL_TRADERS_PLACE } from "@/pages/blog/TradersPlaceErfahrungen";
import { TITEL as TITEL_ZAKAT } from "@/pages/blog/Zakat";
import { TITEL as TITEL_SPENDEN } from "@/pages/blog/SpendenImIslam";
import { TITEL as TITEL_GOLDSPARPLAN } from "@/pages/blog/Goldsparplan";
import { TITEL as TITEL_HALAL_AKTIEN } from "@/pages/blog/HalalAktien";
import { BEITRAEGE_NICHT_LIVE, BEITRAEGE_ZURUECK, ERFAHRUNG_NICHT_LIVE, RATGEBER_NICHT_LIVE, ZURUECKGESTELLT } from "./zurueckgestellt";

/* SEO43: /wissen wird /blog. Das Register, die Sitemap und die Weiterleitungen müssen dieselben Adressen tragen,
   und das Datum auf der Übersicht ist das Datum, das die Seite selbst zeigt. */
const datei = (slug: string) => {
  const name = slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
  // Kaufseiten liegen unter src/pages/blog (SEO82).
  if (slug === "halal-etfs") return "src/pages/blog/HalalEtf.tsx";
  if (slug === "scalable-capital-vs-trade-republic") return "src/pages/blog/ScalableVsTradeRepublic.tsx";
  // SEO106 B4a: Bank-Seite und KT-Bank-Seite (Plan v3 B2, B5).
  if (slug === "islamische-bank-deutschland") return "src/pages/blog/IslamischeBankDeutschland.tsx";
  if (slug === "kt-bank-erfahrungen") return "src/pages/blog/KtBankHalal.tsx";
  // GS1 Nr. 4 (13.12.2026): Revolut halal, Bauart der Bank-Seiten.
  if (slug === "revolut-halal") return "src/pages/blog/RevolutHalal.tsx";
  // GS1 Nr. 5 (13.12.2026): N26 halal, Bauart der Bank-Seiten.
  if (slug === "n26-halal") return "src/pages/blog/N26Halal.tsx";
  // SEO103-8: die neuen Beiträge nach den Mustern liegen ebenfalls unter src/pages/blog.
  if (slug === "s-broker-vs-trade-republic") return "src/pages/blog/SBrokerVsTradeRepublic.tsx";
  // SEO103 Nacht: Muster Guide (D7) und Erfahrung (C5).
  if (slug === "halal-investieren") return "src/pages/blog/HalalInvestieren.tsx";
  if (slug === "trade-republic-halal") return "src/pages/blog/TradeRepublicHalal.tsx";
  // SEO116: eigene Seite für „trade republic alternative“.
  if (slug === "trade-republic-alternative") return "src/pages/blog/TradeRepublicAlternative.tsx";
  // SEO117 R5: zwei neue Seiten unter src/pages/blog.
  if (slug === "depot-eroeffnen") return "src/pages/blog/DepotEroeffnen.tsx";
  if (slug === "kinderdepot") return "src/pages/blog/Kinderdepot.tsx";
  // GS1 Nr. 6: neue Seite unter src/pages/blog.
  if (slug === "altersvorsorge-halal") return "src/pages/blog/AltersvorsorgeHalal.tsx";
  // GS2 Nr. 7: neue Seite unter src/pages/blog.
  if (slug === "vermoegenswirksame-leistungen-halal") return "src/pages/blog/VermoegenswirksameLeistungenHalal.tsx";
  // SEO107 E3: die sechs neuen Beiträge der Nacht liegen unter src/pages/blog.
  if (["norisbank-erfahrungen", "s-broker-erfahrungen", "traders-place-erfahrungen", "zakat", "spenden-im-islam", "goldsparplan", "halal-aktien"].includes(slug)) return `src/pages/blog/${name}.tsx`;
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
    // /blog/halal-kredit geht mit dem ersten Release nicht live (RATGEBER_NICHT_LIVE): die alte Adresse führt weiter auf die Route, die noindex trägt.
    for (const w of weiterleitungen.filter((w) => w.von.startsWith("/wissen"))) {
      if ((RATGEBER_NICHT_LIVE as readonly string[]).includes(w.nach)) continue;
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
    // SEO106 B7: die zwei zurückgestellten Versus-Seiten stehen in BEITRAEGE_ZURUECK, ihre Namen werden dort weiter geprüft.
    const b = (slug: string) => [...wissenBeitraege, ...BEITRAEGE_ZURUECK, ...BEITRAEGE_NICHT_LIVE].find((x) => x.slug === slug)!;
    expect(b("halal-etfs").desc).toMatch(/sieben Halal ETFs/);
    expect(b("halal-etfs").desc).not.toMatch(/\bacht\b/);
    expect(b("scalable-capital-vs-trade-republic").name).toBe("Scalable Capital vs Trade Republic vs S Broker: Welches Depot ist das beste für Muslime in 2026?");
    expect(b("scalable-capital-vs-trade-republic").desc).not.toMatch(/Sukuk/);
    // SEO106 B5 (Prüfung 9 M1): die Bank-Seite nennt nur die eine islamische Bank, keine Zahl anderer Konten (Elias SEO100-06, SEO102-02); nie „ohne Zinsen“ allein.
    expect(b("islamische-bank-deutschland").desc).toBe("Sieh, welche Bank sich in Deutschland islamisch nennt und was ihr Girokonto kostet.");
    expect(b("islamische-bank-deutschland").desc).not.toMatch(/ohne Zinsen|\d+ Konten|sechs Konten/);
  });

  // SEO103 Nacht Schritt 2 (titel-korrektur.tsv): der Name in der Übersicht ist die H1 des Beitrags; die Zahl N steht in der H1 aus den Daten, hier gegengeprüft.
  it("der Name der sechs Beiträge in der Übersicht ist wortgleich die H1 der Seite", () => {
    const name = (slug: string) => [...wissenBeitraege, ...BEITRAEGE_ZURUECK, ...BEITRAEGE_NICHT_LIVE].find((x) => x.slug === slug)!.name;
    expect(name("halal-etfs")).toBe(TITEL_HALAL_ETF);
    expect(name("islamische-bank-deutschland")).toBe(TITEL_BANK);
    expect(name("scalable-capital-vs-trade-republic")).toBe(TITEL_SCALABLE);
    expect(name("s-broker-vs-trade-republic")).toBe(TITEL_S_BROKER);
    expect(name("kt-bank-erfahrungen")).toBe(TITEL_KT);
    expect(name("revolut-halal")).toBe(TITEL_REVOLUT);
    expect(name("n26-halal")).toBe(TITEL_N26);
    // SEO107 E3 (Z04): die H1 heißt jetzt „Trade Republic Zinsen deaktivieren: …“, das Register zieht nach.
    expect(name("trade-republic-halal")).toBe(TITEL_TRADE_REPUBLIC);
  });

  // SEO116-09 (08.12.2026): Beiträge fern vom Abschluss bekamen die Brücke zum Girokonto, ihr Datum ist der 8. Dezember 2026.
  const BRUECKE_SEO116: Record<string, string> = {
    "spenden-im-islam": "9. Dezember 2026",
    "haus-kaufen-ohne-zinsen": "9. Dezember 2026",
    "nisab": "9. Dezember 2026",
    // SEO117 Runde 3 (wettbewerb-runde3.md): Grenzen von Musaffa, Gold-Tabellen und Halal-Antwort neu.
    // SEO117 Runde 8 (09.12.2026): Kontextlinks auf schwach verlinkte Geldseiten.
    "goldsparplan": "9. Dezember 2026",
    "halal-aktien": "9. Dezember 2026",
    "halal-gold-kaufen": "9. Dezember 2026",
    "ist-bitcoin-halal": "8. Dezember 2026",
    // SEO117 Runde 4 (08.12.2026): sichtbarer Inhalt geändert (Titel, Fragen, Nebenwörter, Rechnerlinks, Brücken), Datum 8. Dezember 2026.
    "auto-kaufen-ohne-zinsen": "9. Dezember 2026",
    "erbe": "9. Dezember 2026",
    // SEO118 Runde 10 (09.12.2026): Frage „Sind Bankkonten halal?“, Sparkonto, Weg nach Österreich.
    "girokonto-ohne-zinsen": "9. Dezember 2026",
    "ist-leasing-haram": "9. Dezember 2026",
    "kreditkarte-halal": "9. Dezember 2026",
    "maysir": "9. Dezember 2026",
    "ratenzahlung-haram": "9. Dezember 2026",
    "sind-aktien-halal": "9. Dezember 2026",
    "sukuk": "9. Dezember 2026",
    "trading-forex-cfd": "9. Dezember 2026",
    "zinsen-im-islam": "9. Dezember 2026",
    // SEO117 Runde 5 (08.12.2026): Brücke zum Girokonto auf Versicherungen. SEO118 Runde 13 (09.12.2026): Sätze verständlicher.
    "ist-versicherung-haram": "9. Dezember 2026",
    // SEO117 Runde 6 (08.12.2026): Viertel als Schätzung mit Quelle (National Zakat Foundation).
    "zakat-auf-aktien-etf-krypto": "9. Dezember 2026",
    // SEO117 Runde 9 (09.12.2026): Semrush-Ideen umgesetzt (Nebenwörter, Lesbarkeit, Stopfen); alle oben auf 9. Dezember gestellt, dazu diese drei.
    "gharar": "9. Dezember 2026",
    "ertraege-reinigen": "9. Dezember 2026",
    "dispo-und-schulden": "9. Dezember 2026",
    // SEO118 Runde 14 (09.12.2026): Halal-Kredit freigegeben (Elias SEO118-07), KT Bank ohne Werbung, zwei echte Bilder.
    "halal-kredit-ohne-zinsen": "9. Dezember 2026",
    // SEO118 Runde 14 (09.12.2026): Norisbank Erfahrungen ohne Trustpilot, Tabelle zitierbar, Bilder (Helfer A, runde14a.md).
    "norisbank-erfahrungen": "9. Dezember 2026",
  };

  // SEO107 Nacht (E2): auch die 16 umgezogenen Wissensbeiträge tragen als Namen in der Übersicht wortgleich die H1 ihrer Seite.
  it("der Name der 22 umgezogenen Wissensbeiträge ist wortgleich die H1 der Seite und das Datum der 6. Dezember 2026", () => {
    const umgezogen = [
      "girokonto-ohne-zinsen", "ist-versicherung-haram", "ist-leasing-haram", "halal-gold-kaufen",
      "halal-kredit-ohne-zinsen", "ratenzahlung-haram", "haus-kaufen-ohne-zinsen", "auto-kaufen-ohne-zinsen",
      "sukuk", "sind-aktien-halal", "trading-forex-cfd", "kreditkarte-halal",
      "zinsen-im-islam", "ist-bitcoin-halal", "zakat-auf-aktien-etf-krypto", "dispo-und-schulden",
      // SEO107 E3: die sechs Seiten der Gruppe W5.
      "nisab", "maysir", "erbe", "ertraege-reinigen", "gharar", "haeufige-fehler",
    ];
    for (const slug of umgezogen) {
      const b = [...wissenBeitraege, ...BEITRAEGE_NICHT_LIVE].find((x) => x.slug === slug)!;
      const h1 = readFileSync(datei(slug), "utf8").match(/export const TITEL = "([^"]*)"/)?.[1];
      expect(b.name, slug).toBe(h1);
      // SEO115: zinsen-im-islam wurde am 7. Dezember 2026 zitierbar gemacht (Quellen, „Ja“ vorn), die anderen blieben am 6.
      expect(b.datum, slug).toBe(BRUECKE_SEO116[slug] ?? (slug === "zinsen-im-islam" ? "7. Dezember 2026" : "6. Dezember 2026"));
    }
  });

  // SEO107 E3: die sechs neuen Beiträge der Nacht tragen als Namen wortgleich die H1 und das Datum der 6. Dezember 2026.
  it("der Name der sechs neuen Beiträge der Nacht ist wortgleich die H1 der Seite und das Datum der 6. Dezember 2026", () => {
    const soll: Record<string, string> = {
      "norisbank-erfahrungen": TITEL_NORISBANK,
      "traders-place-erfahrungen": TITEL_TRADERS_PLACE,
      "zakat": TITEL_ZAKAT,
      "spenden-im-islam": TITEL_SPENDEN,
      "goldsparplan": TITEL_GOLDSPARPLAN,
      "halal-aktien": TITEL_HALAL_AKTIEN,
    };
    for (const [slug, h1] of Object.entries(soll)) {
      const b = [...wissenBeitraege, ...BEITRAEGE_NICHT_LIVE].find((x) => x.slug === slug)!;
      expect(b.name, slug).toBe(h1);
      // SEO115: zakat und spenden-im-islam am 7. Dezember 2026 zitierbar gemacht, die vier anderen blieben am 6.
      // SEO116: zakat bekam am 8. Dezember 2026 die Tabelle „Worauf zahle ich Zakat und wie viel?“; norisbank-erfahrungen am 8. Dezember 2026 um die DM-Fragen ergänzt.
      expect(b.datum, slug).toBe(BRUECKE_SEO116[slug] ?? (slug === "zakat" || slug === "norisbank-erfahrungen" ? "8. Dezember 2026" : slug === "spenden-im-islam" ? "7. Dezember 2026" : "6. Dezember 2026"));
    }
  });

  // SEO106 B7 (Prüfung 10 M3): zurückgestellte Seiten stehen in keinem Register, keiner Route, keiner Sitemap, keinem Feed und nicht in llms.txt.
  it("zurückgestellte Seiten werden nicht veröffentlicht", () => {
    const app = readFileSync("src/App.tsx", "utf8");
    const oeffentlich = ["public/sitemap.xml", "public/llms.txt", "public/rss.xml"].map((d) => readFileSync(d, "utf8"));
    const menueUndStart = ["src/components/site/navData.ts", "src/pages/StartNeu.tsx"].map((d) => readFileSync(d, "utf8"));
    for (const pfad of ZURUECKGESTELLT) {
      expect(pfade, pfad).not.toContain(pfad);
      expect(wissenBeitraege.map(beitragPfad), pfad).not.toContain(pfad);
      expect(app, pfad).not.toContain(`path="${pfad}"`);
      for (const d of oeffentlich) expect(d, pfad).not.toContain(pfad);
      // In Menü und Startseite als Eintrag in geraden Anführungszeichen (Kommentare mit „…“ zählen nicht).
      for (const d of menueUndStart) {
        expect(d, pfad).not.toContain(`"${pfad}"`);
        expect(d, pfad).not.toContain(`"${pfad.replace("/blog/", "")}"`);
      }
    }
  });

  // SEO108 (Elias SEO108-01: „Erfahrung aber noch nicht live“, w4 Traders Place; bericht-livegang.md Abschnitt 3 Zeile 1): Die drei Erfahrungsseiten behalten ihre Route,
  // tragen noindex und stehen in keinem Register, keiner Sitemap, keinem Feed und nicht in llms.txt.
  it("die drei Erfahrungsseiten und der Halal-Kredit-Guide gehen nicht live: Route bleibt, noindex, nicht in Register, Sitemap, Feed und llms.txt", () => {
    const app = readFileSync("src/App.tsx", "utf8");
    const oeffentlich = ["public/sitemap.xml", "public/llms.txt", "public/rss.xml"].map((d) => readFileSync(d, "utf8"));
    const menue = readFileSync("src/components/site/navData.ts", "utf8");
    // SEO118 Runde 14 (09.12.2026, Elias SEO118-07): KT Bank und Norisbank Erfahrungen sind frei, nur Traders Place bleibt draußen.
    expect([...ERFAHRUNG_NICHT_LIVE]).toEqual(["/blog/traders-place-erfahrungen"]);
    for (const pfad of ["/blog/kt-bank-erfahrungen", "/blog/norisbank-erfahrungen"]) {
      expect(pfade, pfad).toContain(pfad);
      expect(nichtIndexiert, pfad).not.toContain(pfad);
      expect(wissenBeitraege.map(beitragPfad), pfad).toContain(pfad);
      for (const d of oeffentlich) expect(d, pfad).toContain(pfad);
    }
    expect(BEITRAEGE_NICHT_LIVE.map(beitragPfad)).toEqual([...ERFAHRUNG_NICHT_LIVE, ...RATGEBER_NICHT_LIVE]);
    for (const pfad of [...ERFAHRUNG_NICHT_LIVE, ...RATGEBER_NICHT_LIVE]) {
      expect(app, pfad).toContain(`path="${pfad}"`);
      expect(pfade, pfad).not.toContain(pfad);
      expect(nichtIndexiert, pfad).toContain(pfad);
      expect(wissenBeitraege.map(beitragPfad), pfad).not.toContain(pfad);
      for (const d of oeffentlich) expect(d, pfad).not.toContain(pfad);
      // SEO112 (Elias SEO111-01 „Kredit erst auch mal raus“): auch kein Menüpunkt, der auf eine noindex-Seite zeigt.
      expect(menue, pfad).not.toContain(`"${pfad}"`);
    }
  });
});
