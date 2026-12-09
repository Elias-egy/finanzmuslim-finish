import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalGoldKaufen, { FRAGEN, META, SCHLUSS_GRUND, TITEL, TITLE_TAG } from "@/pages/wissen/HalalGoldKaufen";
import { pruefeAufrufeSeo118 } from "./aufrufeSeo118";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL } from "@/components/blog/bausteine2";
import { depotAnzahl } from "@/data/depotRatgeber";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { EDELMETALL_FINANZ_MAX } from "@/data/finanzMax";
import { rangfolge } from "@/lib/rangfolge";
import { normalerLink } from "@/lib/anbieterZiel";
import { nb, ohneQuellen, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W1, Zeile L12: /blog/halal-gold-kaufen im Muster Bestenliste und Vergleich nach 05-system.md Abschnitt 3.1 und 4. */
const NR1 = rangfolge(edelmetallAnzeige, "edelmetall", { finanzMax: EDELMETALL_FINANZ_MAX }).gerankt[0].anbieter;
/** Platz 1 führt mit Partnerlink auf den Partnerweg, ohne Partnerlink normal auf die Seite des Anbieters (Regel 20). */
const NR1_ZIEL = NR1.link ?? normalerLink({ name: NR1.name, domain: NR1.domain })?.href ?? "/vergleich/edelmetalle";
describe("/blog/halal-gold-kaufen", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  afterEach(() => {
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });
  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/blog/halal-gold-kaufen"]}>
        <HalalGoldKaufen />
      </MemoryRouter>,
    ).container;

  it("Kopf: „Ist Gold haram?“ wortgleich vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Gold, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Ist Gold haram? Halal Gold kaufen 2026: 5 Wege im Vergleich");
    expect(TITLE_TAG).toBe("Ist Gold haram? Halal Gold kaufen: 5 Wege im Vergleich");
    pruefeKopf(c, {
      hauptwort: "Ist Gold haram",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Gold",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "09.12.2026", // SEO117 Runde 3, Runde 8
      jahrInH1: true,
    });
  });

  it("Antwort zuerst: Hauptwort vorn, Zahl der Gold-ETCs und Platz 1 aus den Daten, Edelmetall-Vergleich im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Ist Gold haram", namen: [NR1.name], moneyPage: "/vergleich/edelmetalle" });
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toMatch(/\d Gold-ETCs haben ein Shariah-Zertifikat/);
    // SEO118-09: die Hook davor spricht den Pain Point an, Platz 1 steht „in meinem Gold-Vergleich für Muslime“
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime wollen Gold kaufen und wissen nicht, ab wann es erlaubt ist\. Hier siehst du/);
    expect(erste).toContain(`in meinem Gold-Vergleich für Muslime liegt ${NR1.name} vorn.`);
  });

  it("Überschriften: jede H2 eine Frage, die Frage der Zeile wörtlich, Absätze kurz, keine Verbotswörter, keine Gedankenstriche", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Wo und wie kann ich halal Gold kaufen?", // SEO117 Runde 3
        "Ist Gold haram?",
        "Welche Wege zum Gold gibt es?",
        "Darf ich Gold online kaufen?",
        "Ist ein Gold-ETF oder Gold-ETC halal?",
        "Welche Gold-ETCs haben ein Shariah-Zertifikat?",
        "Worauf achte ich beim Gold-Sparvertrag mit dem Händler?",
        "Darf ich Altgold beim Juwelier in Zahlung geben?",
        "Was fällt bei Gold klar weg?",
        "Was wäre aus deinem Geld in Gold geworden?",
        "Wie versteuerst du Gold und wann zahlst du Zakat?",
        "Wie habe ich verglichen?",
        "Häufige Fragen zu Gold im Islam",
      ],
      fragenWoertlich: ["Ist Gold haram?", "Worauf achte ich beim Gold-Sparvertrag mit dem Händler?"],
    });
  });

  it("Tabellen und Einträge: fünf Wege mit Sprung zum Abschnitt, Gold-ETCs mit Zertifikat als Einträge, jeder mit Zertifikat und ISIN", () => {
    const c = zeige();
    // SEO117 Runde 3: die erste Tabelle ist „Wo und wie kann ich halal Gold kaufen?“ (drei Wege mit Beleg), die Wege-Tabelle steht unter „Welche Wege zum Gold gibt es?“.
    const kauf = c.querySelector("#wo-halal-gold-kaufen")!.closest("section")!.querySelector("table")!;
    expect(kauf.querySelectorAll("tbody tr").length).toBe(3);
    const wege = c.querySelector("#gold-wege")!.closest("section")!.querySelector("table")!;
    expect(wege.querySelectorAll("tbody tr").length).toBe(5);
    for (const a of wege.querySelectorAll("tbody th a")) expect(c.querySelector(`[id="${a.getAttribute("href")!.slice(1)}"]`)).not.toBeNull();
    const eintraege = [...c.querySelectorAll('article[data-vorlage="eintrag"]')];
    expect(eintraege.length).toBeGreaterThanOrEqual(3);
    for (const e of eintraege) {
      expect(e.textContent).toMatch(/Passt zu:/);
      expect(e.textContent).toMatch(/Kosten:/);
      expect(e.querySelector('a[href^="http"]'), "Zertifikat").not.toBeNull();
      expect(e.textContent).toMatch(/ISIN [A-Z]{2}[A-Z0-9]{9}\d/);
    }
    expect(eintraege[0].textContent).toContain("Royal Mint");
  });

  it("Aufrufe: Top 3 der Depots zum Freebie, Selbsttest Depot, dann der Top-3-Block (SEO118-09), Karte rechts Top 3, im Schluss der Grund und der Knopf zur Nr. 1 für Gold", () => {
    const c = zeige();
    pruefeAufrufeSeo118(c, {
      top3Titel: `Meine Top 3 Halal-Depots aus ${depotAnzahl}`,
      top3Ziel: TOP3_ZIEL,
      matchTitel: selbsttestTitel("depot", depotAnzahl),
      matchZiel: MATCH_ZIEL,
      nr1Ziel: NR1_ZIEL,
      nr1Partner: Boolean(NR1.link),
      grund: SCHLUSS_GRUND,
    });
    expect(SCHLUSS_GRUND).toContain("Gold-ETC");
  });

  it("Links: Edelmetall-Vergleich (Linkplan), Zakat-Rechner, Zakat auf Aktien, ETF und Krypto, Nisab, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: ["/vergleich/edelmetalle", "/zakat-rechner", "/blog/zakat-auf-aktien-etf-krypto", "/blog/nisab", "/blog/halal-etf", "/inflationsrechner", "/blog/goldsparplan"] });
  });

  it("Rechner: Betrag, Häufigkeit, Gold-ETC und drei Zeiträume; Prüfbericht als Bild mit Beschreibung", () => {
    const c = zeige();
    expect(c.querySelector("#gold-betrag")).not.toBeNull();
    expect(c.querySelectorAll('[role="group"][aria-label="Wie oft du einzahlst"] button').length).toBe(2);
    expect(c.querySelectorAll('[role="group"][aria-label="Gold-ETC wählen"] button').length).toBeGreaterThanOrEqual(3);
    expect(c.querySelector('img[src$="wisdomtree-pruefbericht-al-qalam.webp"]')!.getAttribute("alt")!.length).toBeGreaterThan(20);
  });

  it("Schema und FAQ: BlogPosting, ItemList, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/halal-gold-kaufen", faqFragen: FRAGEN.map((f) => f.frage) });
    const typen = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]).map((g: { "@type": string }) => g["@type"]);
    });
    expect(typen).toContain("ItemList");
  });

  it("Religiöse Aussagen: kein Gelehrter mit Namen, keine Nummer 1 als Urteil, Gelehrte unterschiedlich bei Gold im Depot", () => {
    const c = zeige();
    const t = ohneQuellen(c.querySelector('[data-vorlage="beitragstext"]') as HTMLElement);
    expect(t).not.toMatch(/Hourani|Ibn Abidin|Usmani/);
    expect(t).not.toMatch(/Nummer 1|Nr\. 1/);
    expect(t).toContain("sehen Gelehrte unterschiedlich");
  });

  it("Nacharbeit P2a: Urteil im ersten Satz und in der Meta wie alt, Anbieter-Aussagen ohne „laut Anbieter“, kein „Goldsparplan“ in einer H2", () => {
    const c = zeige();
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toContain("Gold kaufen ist erlaubt, wenn Zahlung und Übergabe zusammenfallen");
    expect(META).toContain("Gold kaufen ist erlaubt, wenn Zahlung und Übergabe zusammenfallen");
    const t = nb(c.querySelector('[data-vorlage="beitragstext"]')!.textContent);
    expect(t).toContain("Hinter jedem liegen echte Barren im Tresor");
    expect(t).toContain("Hinter den guten liegt echtes Metall im Tresor");
    expect(t).toContain("Das Gold liegt im Tresor der Royal Mint");
    expect(t).not.toMatch(/laut Anbieter/i);
    expect(t).toContain("Bei INAIA prüft Minhaj Shari'ah Financial Advisory in Dubai den Gold- und Silbersparplan nach den AAOIFI-Kriterien.");
    expect(t).not.toMatch(/INAIA aus Deutschland lässt/);
    for (const h of c.querySelectorAll("h2")) expect(h.textContent, "Hauptwort von /blog/goldsparplan nicht in einer H2").not.toMatch(/goldsparplan/i);
    expect(c.querySelector('a[href="/blog/goldsparplan"]')).not.toBeNull();
  });

  it("Nacharbeit P2a: alte FAQ-Fragen zurück (online, Gold-ETF halal, Altgold), Produktbilder und Depots je Gold-ETC, Rechtshinweis in zwei Absätzen", () => {
    const c = zeige();
    const fragen = FRAGEN.map((f) => f.frage);
    for (const f of ["Darf ich Gold online kaufen?", "Ist ein Gold-ETF oder Gold-ETC halal?", "Darf ich Altgold beim Juwelier in Zahlung geben?"]) expect(fragen).toContain(f);
    expect(fragen.join(" ")).not.toMatch(/Goldsparplan/);
    const eintraege = [...c.querySelectorAll('article[data-vorlage="eintrag"]')];
    for (const e of eintraege) {
      expect(e.querySelector('img[src^="/bilder/blog/halal-gold-kaufen/"]'), "Produktbild").not.toBeNull();
      expect(e.textContent).toMatch(/Depots: /);
    }
    const hinweis = nb(c.textContent);
    expect(hinweis).not.toContain("Er ist keine Fatwa");
  });

  it("Länge: Bestenliste 2.400 bis 3.650 Wörter (Zählung wie der Prüftext)", () => {
    const c = zeige();
    const w = nb(c.textContent).split(" ").length;
    expect(w, `Wörter: ${w}`).toBeGreaterThanOrEqual(2400);
    // SEO118-09: Hook (rund 25 Wörter) und der Grund für Platz 1 im Schluss (rund 30 Wörter) kommen dazu, darum bis 3.650 statt 3.600.
    expect(w, `Wörter: ${w}`).toBeLessThanOrEqual(3650);
  });

  // SEO117 Runde 5 (Vault data/seo/seo117/messung-runde3.md): Rechtsform und Steuer des Gold-ETC mit Aktenzeichen, ohne Halal-Urteil, ohne „meist Abgeltungsteuer“ ohne Beleg.
  it("Runde 5: Gold-ETC rechtlich (Schuldverschreibung, Emittent, Sondervermögen beim ETF) und Steuer mit beiden BFH-Urteilen", () => {
    const c = zeige();
    const recht = c.querySelector("h3#gold-etc-rechtlich")!;
    expect(recht.textContent).toBe("Was ist ein Gold-ETC rechtlich?");
    const steuer = c.querySelector("h3#gold-etc-steuer")!;
    expect(steuer.textContent).toBe("Wann ist der Gewinn aus einem Gold-ETC steuerfrei?");
    const t = c.textContent ?? "";
    expect(t).toContain("Ein Gold-ETC ist eine Schuldverschreibung, kein Fonds.");
    expect(t).toContain("§ 92 KAGB");
    expect(t).toContain("HANetf ETC Securities plc");
    expect(t).toMatch(/VIII R 35\/14/);
    expect(t).toMatch(/VIII R 7\/17/);
    expect(t).toContain("§ 23 EStG");
    expect(t).not.toMatch(/meist(en anderen Gold-ETCs greift die)? Abgeltungsteuer/);
    expect(t).not.toMatch(/\blaut\b/i);
  });

  // Prüfung R6 Teil B (08.12.2026): Tabelle je Gold-ETC (Emittent, Lieferung nur bei Royal Mint belegt) und „steuerfrei“ beim Royal-Mint-ETC nie ohne die Bedingung der Urteile.
  it("Runde 6: Gold-ETC-Tabelle je Produkt und Royal Mint steuerfrei nur mit Lieferanspruch und Deckung", () => {
    const c = zeige();
    const zeilen = [...c.querySelectorAll("[data-gold-steuer] tbody tr")].map((r) => nb(r.textContent));
    expect(zeilen.length).toBe(5);
    expect(zeilen.filter((z) => z.includes("HANetf ETC Securities plc") && z.startsWith("Royal Mint") && z.includes("ja, Barren und Münzen")).length).toBe(1);
    // SEO118 Runde 13: Lieferung je ETC aus den Prospekten (Invesco 04.06.2026, WisdomTree 06.03.2026), Steuer für Deutschland nur im Prospekt von HANetf.
    expect(zeilen.filter((z) => z.includes("keine Angabe gefunden")).length).toBe(0);
    expect(zeilen.filter((z) => z.includes("ab 1 kg")).length).toBe(2);
    expect(zeilen.filter((z) => z.includes("Law Debenture Trust")).length).toBe(4);
    expect(zeilen.filter((z) => z.includes("Intertrust Trustees")).length).toBe(1);
    for (const z of zeilen) expect(z).not.toMatch(/k\. A\./);
    const t = nb(c.textContent);
    expect(t).toContain("Ein Urteil zu genau diesem ETC gibt es nicht");
    const stellen = [...c.querySelectorAll("p, li, td")].filter((e) => !e.querySelector("p, li, td")).map((e) => nb(e.textContent));
    const royalSteuer = stellen.filter((s) => /Royal Mint/.test(s) && /steuerfrei/.test(s));
    expect(royalSteuer.length).toBeGreaterThanOrEqual(3);
    for (const s of royalSteuer) expect(s, s).toMatch(/gedeckt|Deckung|Prospekt/);
  });

  // SEO118 Runde 13 (ChatGPT-Chat 1): Auslieferung mit Gebühr, Treuhänder je ETC in der Steuertabelle, Datum des Shariah-Nachweises je ETC, Prospekt als Steuerquelle verlinkt.
  it("Runde 13: Auslieferung, Sicherung und Zertifikatsdatum je Gold-ETC", () => {
    const c = zeige();
    expect(c.querySelector("h3#royal-mint-liefern")!.textContent).toBe("Wie lässt du dir Gold vom Royal-Mint-ETC liefern?");
    const t = nb(c.textContent);
    expect(t).toContain("höchstens 600 €");
    expect(t).toMatch(/rund 102 Anteile/);
    expect(t).toContain("Fällt er aus, setzt ein Treuhänder deine Rechte am Gold durch.");
    expect(t).toContain("Shariah-Zertifikat von Amanie Advisors vom 17.06.2026 für 2025");
    expect(t).toContain("Prüfbericht von Al-Qalam vom 22.06.2026: ansehen");
    expect(c.querySelector('a[href*="Base%20Prospectus%20Final%2008.09.2026"]')).not.toBeNull();
    expect(t).not.toMatch(/\blaut\b/i);
    // Prüfer A Runde 13: der Steuerteil des Prospekts gilt für Privatanleger (Privatvermögen), nicht für Betriebsvermögen.
    expect(t).toContain("für Privatanleger in Deutschland rechnet er mit steuerfreiem Gewinn");
    expect(t).not.toContain("Handelsbanken");
  });
});
