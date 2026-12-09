import { render } from "@testing-library/react";
import { readFileSync } from "fs";
import path from "path";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Goldsparplan, { AKTUALISIERT, DATEN_AUSSAGEN, FRAGEN, H, META, SCHLUSS_GRUND, TITEL, TITLE_TAG, VEROEFFENTLICHT } from "./Goldsparplan";
import { MATCH_ZIEL, TOP3_ZIEL } from "@/components/blog/bausteine2";
import { selbsttestTitel, SELBSTTEST_TEXT } from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl } from "@/data/depotRatgeber";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { EDELMETALL_FINANZ_MAX } from "@/data/finanzMax";
import { halalAnlagen } from "@/data/halalAnlagen";
import { findPartnerLink } from "@/data/partnerLinks";
import { ROYAL_MINT, ROYAL_MINT_SPARPLAN } from "@/data/royalMint";
import { rangfolge } from "@/lib/rangfolge";
import { normalerLink } from "@/lib/anbieterZiel";
import { TITEL as TITEL_HALAL_GOLD } from "@/pages/wissen/HalalGoldKaufen";
import { nbsp, ohneKarte, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { ohneQuellen, pruefeAntwortZuerst, pruefeTop3Rechts } from "./wissenPruefung";
import { DEPOT_TOP3_AUFRUF } from "./aufrufEnde";

const nb = nbsp;
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
const GERANKT = rangfolge(edelmetallAnzeige, "edelmetall", { finanzMax: EDELMETALL_FINANZ_MAX }).gerankt;
const NR1 = GERANKT[0].anbieter;
/** Platz 1 führt mit Partnerlink auf den Partnerweg, ohne Partnerlink normal auf die Seite des Anbieters (Regel 20). */
const NR1_ZIEL = NR1.link ?? normalerLink({ name: NR1.name, domain: NR1.domain })?.href ?? "/vergleich/edelmetalle";
const RM = halalAnlagen.find((a) => a.isin === ROYAL_MINT)!;
const GOLD = halalAnlagen.filter((a) => a.kategorie === "gold");
const sparHaeuser = new Set(
  ANLAGEN_KAUFBAR[ROYAL_MINT].kaufbar
    .filter((k) => (k.beleg.belegart === "portal" || ROYAL_MINT_SPARPLAN.includes(k.anbieter)) && /finanzfluss|justetf|extraetf|finanzen\.net|finanztip/.test(k.beleg.url))
    .flatMap((k) => [k.haus, ...(k.haeuser ?? [])]),
);

/**
 * SEO107 Nacht, Bau-Helfer N2 (06.12.2026): /blog/goldsparplan, Zeile N02 der Bauliste, Art Bestenliste (05-system.md 3.1).
 * Hauptwort vorn in Title, H1, erstem Satz; Zahlen über Code aus den Daten; Halal-Aussagen nur wortgleich nach den Daten und mit Anbieter-Quelle; drei Aufrufblöcke.
 */
describe("/blog/goldsparplan", () => {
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
      <MemoryRouter initialEntries={["/blog/goldsparplan"]}>
        <Goldsparplan />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;
  const abschnitt = (c: HTMLElement, id: string) => c.querySelector(`#${id}`)!.closest("section")!;
  const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

  it("Prüfung SEO116 M1: kein Sparplan „laut Finanzfluss“ für Trade Republic (Kaufbeleg ist ein Verzeichnis des Anbieters ohne Sparplan), das Haus steht nicht in der Sparplan-Liste", () => {
    const c = zeige();
    expect(sparHaeuser.has("trade-republic")).toBe(false);
    expect(c.textContent ?? "").not.toMatch(/Trade Republic[^.]{0,200}laut Finanzfluss|laut Finanzfluss[^.]{0,200}Trade Republic/);
    expect(c.textContent ?? "").not.toMatch(/Sparplan auf den Royal-Mint-ETC laut Finanzfluss, Stand 04\.11\.2026/);
  });

  it("Kopf: Hauptwort wortgleich vorn in Title, H1, Meta; Title unter 60, Meta 150 bis 160, eine H1, Jahr im Title (Geld-Wort), Rubrik Gold", () => {
    const c = zeige();
    for (const t of [TITEL, TITLE_TAG, META]) expect(t.startsWith("Goldsparplan"), t).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(TITLE_TAG).toMatch(/2026/);
    // SEO117 R4 (funnel-landkarte Rang 4): Hauptwort vorn, dahinter „sinnvoll und halal?“ (beide Fragen als H2 beantwortet)
    expect(TITLE_TAG).toBe("Goldsparplan 2026: sinnvoll und halal? 5 Depots");
    expect(TITEL).toMatch(/2026/);
    // „Vergleich“ gehört dem Edelmetalle-Vergleich (Wort „goldsparplan vergleich“), nicht dieser Seite
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/Vergleich/);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Gold / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 06\.12\.2026.*Aktualisiert 09\.12\.2026/);
    expect(VEROEFFENTLICHT.text).toBe("06.12.2026");
    expect(AKTUALISIERT.text).toBe("09.12.2026"); // SEO117 Runde 3, Runde 8
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
  });

  it("Antwort zuerst: Hauptwort vorn, Name und Zahl aus den Daten, unter 300 Zeichen; Money Page im zweiten Absatz", () => {
    const c = zeige();
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort mit dem Hauptwort, ohne „Goldsparplan heißt:“ vorn
    pruefeAntwortZuerst(c, { hauptwort: "Goldsparplan", namen: [], moneyPage: "/vergleich/edelmetalle" });
    expect(nb(text(c).querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime wollen jeden Monat Gold sparen und wissen nicht, ob ein Goldsparplan halal ist\. Hier siehst du/);
    const erste = text(c).querySelector("p[data-antwort-zuerst]")!;
    const t = nb(erste.textContent);
    expect(t.startsWith("Beim Goldsparplan kaufst du jeden Monat Gold")).toBe(true);
    expect(t.length).toBeLessThan(300);
    const anzahl = GERANKT.filter((b) => b.anbieter.haus && sparHaeuser.has(b.anbieter.haus)).length;
    // SEO117 R4: ohne „laut Portalen“ (memory kein-laut-anbieter), die Portale stehen je Depot und unter „Wie habe ich verglichen?“
    expect(t).toContain(`Den Gold-ETC der Royal Mint führen ${anzahl} von ${edelmetallAnzeige.length} Depots als Sparplan, vorn liegt ${NR1.name}.`);
    expect(t).not.toMatch(/\blaut\b/);
    // Seit 07.12.2026 (Regel 20) kein fester Name: Platz 1 im Edelmetalle-Vergleich ist, wen die Formel vorn sieht.
    expect(NR1.id).toBe(GERANKT[0].anbieter.id);
    const zweite = text(c).querySelectorAll("p")[2];
    expect(zweite.querySelector(`a[href="/vergleich/edelmetalle"]`)!.textContent).toBe(ANKER_VERGLEICH["/vergleich/edelmetalle"]);
    expect(nb(zweite.textContent)).toContain(`Hier geht es um den Sparplan. Gold kaufen im Ganzen und alle ${edelmetallAnzeige.length} Depots für Gold: `);
  });

  it("drei Blöcke top3, match, top3 in dieser Ordnung (SEO118-09: der Top-3-Block ersetzt den Aufruf zu Platz 1); Ziele, Knopftexte, zwischen den Blöcken eine H2, danach kein Aufruf, genau ein PartnerHinweis vor der FAQ", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "top3"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(folgt(c.querySelector(`#${H.kurz.id}`)!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector(`#${H.was.id}`)!)).toBe(true);
    expect(nb(bloecke[0].textContent)).toContain(`Meine Top 3 Halal-Depots aus ${depotAnzahl}`);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(bloecke[0].querySelectorAll("p").length).toBe(1);
    expect(bloecke[1].querySelector("a")!.getAttribute("href")).toBe(MATCH_ZIEL);
    expect(bloecke[1].querySelector("a")!.textContent).toBe(SELBSTTEST_TEXT);
    expect(nb(bloecke[1].textContent)).toContain(selbsttestTitel("depot", depotAnzahl));
    expect(folgt(c.querySelector(`#${H.depots.id}`)!, bloecke[1])).toBe(true);
    // SEO118-09: der letzte Block ist der Top-3-Block der Depots, nicht mehr der Aufruf zu Platz 1; der Grund für Platz 1 steht im Schluss
    expect(nb(bloecke[2].textContent)).toContain(DEPOT_TOP3_AUFRUF.titel);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(DEPOT_TOP3_AUFRUF.ziel);
    expect(text(c).querySelectorAll('[data-form="eins"]').length).toBe(0);
    pruefeTop3Rechts(c, "depot");
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"] [data-vorlage="platz-eins-grund"]')!.textContent)).toBe(nb(SCHLUSS_GRUND));
    expect(SCHLUSS_GRUND).toContain("Gold-ETC");
    for (let i = 0; i < 2; i++) expect([...text(c).querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1])).length).toBeGreaterThan(0);
    expect([...text(c).querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    {
      const k = c.querySelector('[data-vorlage="schluss-aufruf"] a')!;
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("href")).toBe(NR1_ZIEL);
    }
    const hinweis = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweis.length).toBe(1);
    expect(folgt(hinweis[0], c.querySelector(`#${H.fragen.id}`)!)).toBe(true);
  });

  it("Überschriften: jede H2 außer „Kurz gesagt“ und „Häufige Fragen“ eine Frage, Nebenwörter „gold etc“ und „gold etf“ im Text, FAQ wie die KI-Fragen, erster Satz unter jeder Frage-H2 unter 300 Zeichen", () => {
    const c = zeige();
    const h2 = [...text(c).querySelectorAll("h2")].map((h) => h.textContent!);
    expect(h2).toEqual([...Object.values(H).map((h) => h.text), "Quellen"]);
    for (const t of h2.filter((x) => x !== H.kurz.text && x !== H.fragen.text && x !== "Quellen")) expect(t.endsWith("?"), t).toBe(true);
    expect(h2).toContain("Ist ein Goldsparplan halal?");
    const t = nb(text(c).textContent);
    expect(t).toMatch(/Gold-ETC/);
    expect(t).toMatch(/Gold-ETF/);
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      expect(nb(p.textContent).split(/(?<=[.!?:])\s+/)[0].length).toBeLessThan(300);
    }
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(fragen).toEqual(FRAGEN.map((f) => f.frage));
    // SEO112 (Prüfer B 17): diese Frage gehört dem Edelmetalle-Vergleich (H2, KI-Frage KF 13)
    expect(fragen).not.toContain("Wo kann ich als Muslim Gold kaufen, das halal ist?");
  });

  it("Zahlen aus den Daten: Anzahl Depots, Sparplan-Depots mit Quelle, Kosten des Royal-Mint-ETC, Spanne der Gold-ETCs, Tabelle der fünf vorderen Depots", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(Object.values(DATEN_AUSSAGEN).every(Boolean), JSON.stringify(DATEN_AUSSAGEN)).toBe(true);
    expect(RM.kosten).toBe(0.25);
    expect(t).toContain(`${RM.kostenLabel} im Jahr, bei 10.000 € also 25 €`);
    const kosten = GOLD.map((a) => a.kosten);
    const fmt = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    expect(t).toContain(`zwischen ${fmt(Math.min(...kosten))} und ${fmt(Math.max(...kosten))} Prozent im Jahr`);
    expect(t).toContain(`In meiner Datenbank stehen ${GOLD.length} Gold-ETCs`);
    const tabelle = abschnitt(c, H.depots.id).querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Depot", "Order", "Sparplan-Gebühr laut Depot-Vergleich (ETF)", "Ohne Zinsen nutzbar"]);
    // lesbar für KI: kein Platz im Tabellenkopf, in Zeilen oder Zellen; die Reihenfolge der Zeilen zeigt den Rang
    expect([...tabelle.querySelectorAll("th, td")].filter((x) => /Platz|\bvon \d+$/.test(nb(x.textContent)))).toEqual([]);
    const zeilen = [...tabelle.querySelectorAll("tbody tr")];
    expect(zeilen.length).toBe(5);
    // jedes Depot der Tabelle führt den Sparplan laut Kaufbar-Liste und steht in der Reihenfolge des Edelmetalle-Vergleichs
    const plaetze = zeilen.map((r) => GERANKT.find((x) => x.anbieter.name === nb(r.querySelector("th")!.textContent))!.platz);
    expect([...plaetze].sort((a, b) => a - b)).toEqual(plaetze);
    for (const r of zeilen) {
      const name = nb(r.querySelector("th")!.textContent);
      const b = GERANKT.find((x) => x.anbieter.name === name)!;
      expect(b.anbieter.haus && sparHaeuser.has(b.anbieter.haus), name).toBe(true);
      expect(r.querySelectorAll("td").length, name).toBe(3);
    }
    expect(tabelle.closest("figure")!.querySelector("div")!.className).toContain("overflow-x-auto");
    expect(tabelle.closest("figure")!.textContent).toContain("Der Preis im Depot-Vergleich gilt für ETF-Sparpläne.");
    // je Depot ein Eintrag mit Sparplan-Quelle und Stand
    const eintraege = [...c.querySelectorAll("article[data-vorlage='eintrag']")];
    expect(eintraege.length).toBe(5);
    for (const e of eintraege) {
      expect(nb(e.textContent)).toMatch(/Sparplan auf den Royal-Mint-ETC \((Finanzfluss|justETF|extraETF|finanzen\.net|Finanztip), Stand \d\d\.\d\d\.\d{4}\)/);
      const q = [...e.querySelectorAll("a")].find((a) => /finanzfluss|justetf|extraetf/.test(a.getAttribute("href") ?? ""));
      expect(q, e.querySelector("h3")?.textContent ?? "").toBeTruthy();
      expect(q!.getAttribute("rel")).toBe("noopener noreferrer");
    }
    expect(t).toContain("Platz 1 von " + edelmetallAnzeige.length);
  });

  // SEO117 R4 (memory kein-laut-anbieter, Elias SEO113-01): Zertifikat und Prüfung als Tatsache, der Beleg steckt im Link und in den Daten, nie „laut HANetf“.
  it("Halal-Abschnitt: nur Sätze mit Quelle in den Daten, kein eigenes Urteil, INAIA und Royal Mint als Tatsache ohne „laut“, Link auf halal-gold-kaufen", () => {
    const c = zeige();
    const s = abschnitt(c, H.halal.id);
    const t = nb(s.textContent);
    expect(t).not.toContain("Urteil gebe ich nicht ab");
    expect(t).toContain("INAIA lässt seinen Gold- und Silbersparplan von Minhaj Shari'ah Financial Advisory in Dubai nach den AAOIFI-Kriterien prüfen.");
    expect(t).toContain("Für Auvesta und SOLIT haben wir keinen solchen Nachweis gefunden.");
    expect(t).toContain("Der Gold-ETC der Royal Mint hat jedes Jahr ein Shariah-Zertifikat von Amanie Advisors.");
    expect(t).not.toMatch(/\blaut\b/);
    expect(RM.zertifizierer).toMatch(/^Amanie Advisors/);
    const zert = [...s.querySelectorAll("a")].find((a) => a.textContent === "Shariah-Zertifikat")!;
    expect(zert.getAttribute("href")).toBe(RM.zertifikatLink);
    expect(s.querySelector('a[href="/blog/halal-gold-kaufen"]')).not.toBeNull();
    // keine Pflicht, kein Verbot, kein Gelehrter, kein „ist halal“ als eigene Aussage
    expect(t.replace(H.halal.text, "")).not.toMatch(/\bist halal\b|\bist haram\b|Pflicht|verboten|Gelehrt|Fatwa|Hourani/);
    expect(ohneQuellen(c)).not.toMatch(/Fatwa|Hourani|Sheikh/);
    // nur die eine Prüfung von INAIA: Name und Land stehen in den Daten des Weges
    expect(DATEN_AUSSAGEN.inaia).toBe(true);
  });

  it("Händler-Abschnitt und Steuer: Angaben von INAIA mit Stand 16.09.2026, Steuer nur nach Bundesfinanzhof und Daten, keine Prozent-Empfehlung", () => {
    const c = zeige();
    const h = nb(abschnitt(c, H.haendler.id).textContent);
    expect(h).toContain("Stand 16.09.2026");
    expect(h).toContain("kostet bei INAIA 1 € im Monat, egal wie viel Gold lagert");
    expect(h).not.toMatch(/\blaut\b/);
    expect(h).toContain("Den Aufschlag je Kauf nennt INAIA auf dieser Seite nicht.");
    expect(h).toContain("Frag vor dem Abschluss nach einer Abschlussgebühr.");
    const s = abschnitt(c, H.steuer.id);
    expect(nb(s.textContent)).toContain("(VIII R 7/17)");
    expect(nb(s.textContent)).toContain("Das Urteil habe ich am 06.12.2026 auf der Seite des Bundesfinanzhofs gelesen.");
    expect(s.querySelector('a[href^="https://hanetf.com/"]')).not.toBeNull();
    expect(nb(s.textContent)).not.toMatch(/steuerfrei|Abgeltungsteuer|wie ein Barren/);
    expect(nb(c.textContent)).not.toMatch(/nach einem Jahr steuerfrei/);
    expect(s.querySelector('a[href^="https://www.bundesfinanzhof.de/"]')).not.toBeNull();
    expect(nb(s.textContent)).not.toContain("Das ist keine Steuerberatung.");
    // Prozente stehen nur als Kosten des ETC (laufende Kosten), nie als Anteil am Vermögen
    expect(nb(text(c).textContent)).not.toMatch(/\d\s?(%|Prozent) (deines|des) (Vermögens|Portfolios)|höchstens \d+ Prozent/);
  });

  it("FAQ „Gold, das halal ist“: kein Halal-Urteil der Seite, keine Händler ohne Nachweis; Zinsaussagen je Depot stehen ohne „laut Anbieter“", () => {
    const c = zeige();
    const faq = nb(c.querySelector('[data-vorlage="fragen-offen"]')!.textContent);
    // SEO112 (Prüfer B 17): die FAQ „Wo kann ich als Muslim Gold kaufen, das halal ist?“ steht nur im Edelmetalle-Vergleich; das Zertifikat der Royal Mint steht hier im Halal-Abschnitt
    expect(nb(text(c).textContent)).toContain("Der Gold-ETC der Royal Mint hat jedes Jahr ein Shariah-Zertifikat von Amanie Advisors.");
    expect(faq).not.toMatch(/philoro|Degussa|pro aurum|Ophirum/);
    expect(nb(text(c).textContent)).not.toMatch(/philoro|Degussa|pro aurum|Ophirum/);
    const passt = abschnitt(c, H.passt.id);
    for (const p of passt.querySelectorAll("p")) {
      const s = nb(p.textContent);
      if (/Zinsen|verzinst/.test(s) && !/was der Anbieter zu den Zinsen/.test(s)) expect(s, s).not.toMatch(/laut Anbieter/i);
    }
    // Der erste Eintrag folgt der Rangfolge: 0 € Order gibt „ohne Ordergebühr“, sonst „Gold-ETC und ETFs im selben Depot“.
    expect(passt.textContent).toContain(String(NR1.werte.orderkosten).startsWith("0€") ? "Wer ohne Ordergebühr kaufen will." : "Wer Gold-ETC und ETFs im selben Depot kaufen will.");
  });

  it("Regeln: kein Wortverbot, kein Gedankenstrich, keine „beste“-Aussage außer in Linktexten, Absätze höchstens 240 Zeichen, Länge", () => {
    const c = zeige();
    pruefeText(c);
    // die Selbsttest-Karte zeigt den echten Test mit eigenen Wörtern („getestet“), das ist kein Satz des Beitrags (musterPruefung ohneKarte)
    const t = ohneKarte(c);
    expect(t).not.toMatch(/[–—]/);
    expect(t).not.toMatch(/einfach erklärt|getestet|meine Erfahrung|islamische Bank/);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    for (const e of text(c).querySelectorAll("p, li")) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      expect((e.textContent ?? "").trim().length, (e.textContent ?? "").slice(0, 60)).toBeLessThanOrEqual(240);
    }
    const woerter = nb(text(c).textContent).split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1100);
    // keine Instagram-Stichwörter außer LISTE, GUIDE, VERTRAG; hier keines
    expect(t).not.toMatch(/Kommentiere|Instagram/);
  });

  it("Links: jedes Ziel ist eine Route, jeder Partnerlink in partnerLinks.ts mit sponsored nofollow, Money Page im ersten Drittel, 2 bis 4 Geschwister, Linktext gleich Zieltitel", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    for (const a of c.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href")!;
      if (/^(https?:|#|mailto:)/.test(href)) continue;
      const pfad = href.split(/[?#]/)[0];
      expect(pfad, href).not.toBe("/blog/goldsparplan");
      if (pfad.startsWith("/out/")) {
        expect(findPartnerLink(pfad.slice(5)), href).toBeTruthy();
        expect(a.getAttribute("rel"), href).toBe("sponsored nofollow");
      } else if (pfad.startsWith("/halal-anlagen/")) {
        expect(halalAnlagen.some((x) => x.slug === pfad.slice("/halal-anlagen/".length)), href).toBe(true);
      } else expect(ROUTEN.has(pfad), href).toBe(true);
    }
    const links = [...text(c).querySelectorAll("a")];
    const erster = links.findIndex((a) => a.getAttribute("href") === "/vergleich/edelmetalle");
    expect(erster).toBeGreaterThanOrEqual(0);
    const gesamt = nb(text(c).textContent).length;
    const davor = nb(text(c).textContent.slice(0, text(c).textContent!.indexOf(links[erster].textContent!))).length;
    expect(davor / gesamt).toBeLessThan(0.34);
    const geschwister = ["/blog/halal-gold-kaufen", "/blog/halal-investieren", "/vergleich/etf-sparplan", `/halal-anlagen/${RM.slug}`];
    for (const g of geschwister) expect(text(c).querySelector(`a[href="${g}"]`), g).not.toBeNull();
    expect(text(c).querySelector('a[href="/blog/halal-gold-kaufen"]')!.textContent).toBe(TITEL_HALAL_GOLD);
    expect(text(c).querySelector('a[href="/vergleich/etf-sparplan"]')!.textContent).toBe(ANKER_VERGLEICH["/vergleich/etf-sparplan"]);
    expect(text(c).querySelector(`a[href="/halal-anlagen/${RM.slug}"]`)!.textContent).toBe(RM.name);
    for (const a of c.querySelectorAll('a[href^="#"]')) {
      const id = a.getAttribute("href")!.slice(1);
      if (id) expect(c.querySelector(`[id="${id}"]`), id).not.toBeNull();
    }
  });

  it("FAQ und Schema: Antworten aus den Daten, FAQPage gleich den sichtbaren Fragen, BlogPosting, Brotkrumen mit Gold, ItemList mit den fünf Depots", () => {
    const c = zeige();
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const antworten = [...faq.querySelectorAll("h3")].map((h) => nb(h.parentElement!.textContent));
    expect(antworten[1]).toContain(`Platz 1 von ${edelmetallAnzeige.length} Depots`);
    expect(antworten[3]).toContain("Privatanleger können sich Barren und Münzen ausliefern lassen");
    expect(DATEN_AUSSAGEN.royalMintAusliefern).toBe(true);
    for (const a of faq.querySelectorAll('a[href^="/out/"]')) expect(a.getAttribute("rel")).toBe("sponsored nofollow");
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const typ = (x: string) => knoten.find((k) => k["@type"] === x);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(typ("FAQPage").mainEntity.map((q: { name: string }) => q.name)).toEqual([...faq.querySelectorAll("h3")].map((h) => h.textContent));
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", "Gold", TITEL]);
    expect(typ("ItemList").numberOfItems).toBe(5);
    expect(typ("Person")).toBeTruthy();
    expect(typ("Organization")).toBeTruthy();
  });

  // SEO118 R10 B3 (bauliste-runde10.md): „Goldsparplan Vergleich“, „Goldsparplan Testsieger“, „Goldsparpläne im Vergleich“, „Goldsparplan mit physischem Gold“ wortgleich an ihrem Platz
  it("SEO118 R10 B3: Nebenwörter wortgleich in Unterschrift, FAQ, Satz vor der Depotliste und Händler-Abschnitt; Testsieger nie bei flatex", () => {
    const c = zeige();
    const t = nb(text(c).textContent);
    const unterschriften = [...c.querySelectorAll("figcaption, caption")].map((x) => nb(x.textContent));
    expect(unterschriften.some((u) => u.startsWith("Goldsparplan Vergleich der Depots mit Sparplan auf den Gold-ETC der Royal Mint"))).toBe(true);
    expect(t).toContain("Hier stehen die Goldsparpläne im Vergleich:");
    expect(t).toContain("Ja. Einen Goldsparplan mit physischem Gold bietet zum Beispiel INAIA aus Deutschland an");
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(fragen).toContain(NR1.id === "flatex-depot" || /flatex/i.test(NR1.name) ? "Welches Depot liegt beim Goldsparplan vorn?" : "Goldsparplan Testsieger: welches Depot liegt vorn?");
    // H2 und H3 tragen keine neuen Wörter (Vergleichswörter gehören dem Edelmetalle-Vergleich, edelmetalleTitelSeo117)
    for (const h of c.querySelectorAll("h2, section > h3")) expect(h.textContent ?? "", h.textContent ?? "").not.toMatch(/Testsieger|im Vergleich/);
  });

  // SEO118 R11 A3 (bauliste-runde11.md): Schreibweise „Gold Sparplan“ (Karte goldsparplan, 1.000 Suchen) genau einmal, im ersten Satz unter „Was ist ein Goldsparplan?“
  it("SEO118 R11 A3: „Gold Sparplan“ genau einmal, im ersten Satz der Antwort auf „Was ist ein Goldsparplan?“, nicht in Title, H1 oder Überschriften", () => {
    const c = zeige();
    const h = c.querySelector("h2#was-ist-ein-goldsparplan")!;
    const erster = nb(h.parentElement!.querySelector("p")!.textContent);
    expect(erster).toBe("Bei einem Goldsparplan, oft auch Gold Sparplan geschrieben, kaufst du jeden Monat für einen festen Betrag Gold.");
    expect((nb(c.textContent).match(/Gold Sparplan/g) ?? []).length).toBe(1);
    expect(TITLE_TAG).not.toContain("Gold Sparplan");
    for (const x of c.querySelectorAll("h1, h2, h3")) expect(x.textContent ?? "").not.toContain("Gold Sparplan");
  });
});
