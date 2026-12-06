import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import TradersPlaceErfahrungen, { BEWERTUNGEN, H, META, PFAD, TITEL, TITLE_TAG, TP_ID, TP_QUELLEN } from "./TradersPlaceErfahrungen";
import { depotAnzahl, depotNote, depotReihe } from "@/data/depotRatgeber";
import { depotAnzeige } from "@/data/anzeige/depot";
import { findPartnerLink } from "@/data/partnerLinks";
import { MATCH_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { zinsHinweis } from "@/data/zinsHinweise";
import { readFileSync } from "fs";
import path from "path";
import { nbsp, pruefeBilderUndLinks } from "./musterPruefung";

const nb = nbsp;
const werte = (id: string) => depotAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;
/** Alle Pfade, die App.tsx als Route kennt (kein Link ins Leere). */
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
/** Seiten dieser Nacht, die App.tsx noch nicht kennt. SEO107 E3 (06.12.2026): leer, die Seite ist eingehängt. */
const NOCH_NICHT_EINGEHAENGT = new Set<string>([]);

/**
 * SEO107 Nacht, Bau-Helfer N1 (06.12.2026): /blog/traders-place-erfahrungen (Zeile N01), Art Anbieter-Beitrag Erfahrungen (05-system.md 3.3), im Aufbau von ktBankHalal.test.tsx.
 * Schnitt und Zahl je Quelle im ersten Absatz, Kundenstimmen mit Quelle und Datum (höchstens drei Zitate je Quelle, unter 25 Wörtern, ohne Namen),
 * Kosten und Platz aus den Daten, Zinsen nur laut Anbieter, kein Halal-Urteil, keine Prämie, keine „getestet“-Aussage, Aufrufe zur Nr. 1 des Depot-Vergleichs (nicht zu Traders Place).
 */
describe("/blog/traders-place-erfahrungen (TradersPlaceErfahrungen)", () => {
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
      <MemoryRouter initialEntries={[PFAD]}>
        <TradersPlaceErfahrungen />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;
  const abschnitt = (c: HTMLElement, id: string) => c.querySelector(`#${id}`)!.closest("section")!;
  const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
  const platz = depotReihe.findIndex((a) => a.id === TP_ID) + 1;
  const nrEins = topDrei()[0].anbieter;

  it("Titel: Title und H1 beginnen mit dem Hauptwort „Traders Place Erfahrungen“, Title unter 60 Zeichen, ein Doppelpunkt, eine H1, Meta 150 bis 160", () => {
    const c = zeige();
    expect(PFAD).toBe("/blog/traders-place-erfahrungen");
    expect(TITLE_TAG).toBe("Traders Place Erfahrungen 2026: Kosten, App und Kritik");
    expect(TITEL).toBe("Traders Place Erfahrungen 2026: was Kunden über Depot, App und Service sagen");
    expect(TITLE_TAG.startsWith("Traders Place Erfahrungen")).toBe(true);
    expect(TITEL.startsWith("Traders Place Erfahrungen")).toBe(true);
    expect(META.startsWith("Traders Place Erfahrungen")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThanOrEqual(60);
    expect(TITLE_TAG.split(":").length - 1).toBeLessThanOrEqual(1);
    expect(TITLE_TAG.endsWith("für Muslime")).toBe(false);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 06\.12\.2026.*Aktualisiert 06\.12\.2026/);
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/getestet|meine Erfahrung/);
  });

  it("Antwort zuerst: erster Absatz mit Schnitt und Zahl je Quelle, Stand, Zins laut Anbieter und Platz aus den Daten, Links auf die Quellen", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    expect(nb(erste.textContent)).toBe(
      `Traders Place Erfahrungen: Die App hat im App Store 4,4 von 5 Sternen aus 2.240 Bewertungen, der Anbieter bei Trustpilot 2,2 aus 264 (Stand 06.12.2026). Zinsen aufs Guthaben zahlt das Verrechnungskonto laut Anbieter nicht. In meinem Vergleich von ${depotAnzahl} Depots liegt es auf Platz ${platz}.`,
    );
    expect(nb(erste.textContent).length).toBeLessThan(300);
    expect(BEWERTUNGEN.appStore).toEqual({ note: "4,4", anzahl: "2.240" });
    expect(BEWERTUNGEN.trustpilot.note).toBe("2,2");
    expect(BEWERTUNGEN.trustpilot.anzahl).toBe("264");
    expect([...erste.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([TP_QUELLEN.appStore, TP_QUELLEN.trustpilot]);
    // die Daten führen Traders Place ohne Guthabenzinsen auf dem Verrechnungskonto, Platz aus der Reihenfolge des Vergleichs
    expect(werte(TP_ID).zinsfreiAbStart).toBe("gut");
    expect(platz).toBeGreaterThan(1);
    expect(nb(erste.textContent)).not.toMatch(/Google Play/);
  });

  it("drei Blöcke top3, match, eins; Block 1 nach „Kurz gesagt“ und vor der ersten Antwort-H2; zwischen je zwei Blöcken eine H2; danach kein Aufruf; ein PartnerHinweis vor der FAQ; alle Aufrufe führen zur Nr. 1", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(folgt(c.querySelector(`#${H.kurz.id}`)!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector(`#${H.kunden.id}`)!)).toBe(true);
    expect(nb(bloecke[0].textContent)).toContain(`Meine Top 3 Depots aus ${depotAnzahl}`);
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe("/vorlagen/broker-vergleich");
    expect(bloecke[0].querySelectorAll("p").length, "Top 3 ohne Zeile (Elias SEO103-05)").toBe(1);
    expect(bloecke[1].querySelector(`a[href="${MATCH_ZIEL}"]`)!.textContent).toBe(SELBSTTEST_TEXT);
    expect(nb(bloecke[1].textContent)).toContain(selbsttestTitel("depot", depotAnzahl));
    // Block 3 und Schluss führen zur Nr. 1 des Depot-Vergleichs, nicht zu Traders Place
    expect(nrEins.id).toBe(depotReihe[0].id);
    expect(nrEins.id).not.toBe(TP_ID);
    expect(nb(bloecke[2].textContent)).toContain(`Platz 1 von ${depotAnzahl} Depots: ${nrEins.name}`);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(nrEins.link);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe("/out/s-broker");
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    for (let i = 0; i < 2; i++) expect([...text(c).querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1])).length).toBeGreaterThan(0);
    expect([...text(c).querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    for (const k of [c.querySelector('[data-vorlage="aufruf-rechts"] a')!, c.querySelector('[data-vorlage="schluss-aufruf"] a')!]) {
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("href")).toBe(nrEins.link);
      expect(k.getAttribute("rel")).toBe("sponsored nofollow");
    }
    // kein Aufruf zu Traders Place selbst
    expect([...c.querySelectorAll("a")].filter((a) => a.getAttribute("href") === "/out/traders-place")).toEqual([]);
    const hinweis = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweis.length).toBe(1);
    expect(folgt(hinweis[0], c.querySelector(`#${H.fragen.id}`)!)).toBe(true);
  });

  it("Überschriften in fester Folge, jede H2 eine Frage (außer Kurz gesagt und Häufige Fragen), FAQ in fester Folge", () => {
    const c = zeige();
    const h2 = [...text(c).querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([
      "Kurz gesagt",
      "Was sagen Kunden über Traders Place?",
      "Wie gut ist die Traders Place App?",
      "Wie gut ist der Kundenservice von Traders Place?",
      "Was kostet das Depot bei Traders Place?",
      "Wie schneidet Traders Place bei Finanzfluss ab?",
      "Zahlt Traders Place Zinsen aufs Guthaben?",
      "Wie klappt der Depotübertrag zu Traders Place?",
      "Wer führt das Depot bei Traders Place?",
      "Ist Traders Place für Muslime geeignet?",
      "Für wen passt Traders Place?",
      "Welche Alternativen zu Traders Place gibt es?",
      "Häufige Fragen",
    ]);
    for (const t of h2.slice(1, -1)) expect(t!.endsWith("?"), t!).toBe(true);
    expect([...c.querySelectorAll("h3[id]")].map((h) => h.textContent)).toEqual(["Was Kunden loben", "Was Kunden kritisieren"]);
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      expect(nb(p.textContent).split(/(?<=[.!?:])\s+/)[0].length).toBeLessThan(300);
    }
    expect([...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent)).toEqual([
      "Ist Traders Place seriös?",
      "Wie gut ist Traders Place bei Trustpilot?",
      "Was kostet ein Depot bei Traders Place?",
      "Kann ich bei Traders Place einen Sparplan anlegen?",
      "Wie gut ist die App von Traders Place?",
      "Wo steht Traders Place im Vergleich?",
      "Gibt es bei Traders Place eine Prämie für Neukunden?",
      "Zahlt Traders Place Zinsen aufs Guthaben?",
    ]);
  });

  it("Kundenstimmen: Tabelle mit Schnitt und Zahl je Quelle, Zitate mit Datum unter 25 Wörtern, höchstens drei je Quelle, keine Namen", () => {
    const c = zeige();
    const s = abschnitt(c, H.kunden.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Quelle", "Schnitt", "Zahl"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), [...r.querySelectorAll("td")].map((td) => nb(td.textContent))]));
    expect(zeilen.get("App Store (App)")).toEqual(["4,4 von 5", "2.240 Bewertungen"]);
    expect(zeilen.get("Trustpilot")).toEqual(["2,2 von 5", "264 Bewertungen"]);
    expect(zeilen.get("Finanztip")).toEqual(["keine Gesamtnote", "189 Berichte: 22 % positiv, 72 % negativ"]);
    expect(zeilen.get("Finanzfluss (Redaktion)")).toEqual(["Note 4,7, sehr gut", "Platz 1 von 74 Produkten in ihrer Liste „Depot“, Stand 5. Dezember 2026"]);
    expect([...zeilen.keys()]).toEqual(["App Store (App)", "Trustpilot", "Finanztip", "Finanzfluss (Redaktion)"]);
    // 42 positiv, 11 neutral, 136 negativ von 189 (Finanztip)
    expect(42 + 11 + 136).toBe(189);
    expect(Math.round((42 / 189) * 100)).toBe(Number(BEWERTUNGEN.finanztip.positiv));
    expect(Math.round((136 / 189) * 100)).toBe(Number(BEWERTUNGEN.finanztip.negativ));
    // Trustpilot: 30 + 7 + 6 + 10 + 47 = 100
    expect(30 + 7 + 6 + 10 + 47).toBe(100);
    const quelle = nb(tabelle.closest("figure")!.textContent);
    expect(quelle).toContain("Abruf am 06.12.2026");
    expect([...tabelle.closest("figure")!.querySelectorAll("figcaption a")].map((a) => a.getAttribute("href"))).toEqual([TP_QUELLEN.appStore, TP_QUELLEN.trustpilot, TP_QUELLEN.finanztip, TP_QUELLEN.finanzfluss]);
    const t = nb(s.textContent);
    expect(t).toContain("Ich zeige dir, was Kunden öffentlich schreiben, jeweils mit Quelle.");
    expect(t).toContain("Bei Trustpilot liegt der Schnitt bei 2,2 aus 264 Bewertungen: 47 % geben einen Stern und 30 % fünf Sterne. Bei Finanztip sind 72 % der 189 Berichte negativ.");
    expect(t).not.toMatch(/Die Meinungen gehen auseinander|Schwerpunkt|weit auseinander|am deutlichsten/);
    // Anbieter-Antwort auf Trustpilot mit Datum (P3 Fund 25)
    expect(t).toContain("Der Anbieter antwortet auf Trustpilot am 19.11.2026 auf die Bewertung vom 18.11.2026");
    expect(t).toContain("Bei Bankingcheck und bei Kritische Anleger konnte ich am 06.12.2026 keine Bewertungen zu Traders Place abrufen.");
    // Zitate: genau diese, jedes unter 25 Wörtern, je Quelle höchstens drei, mit Datum im selben Absatz
    const zitate = [...t.matchAll(/„([^“]+)“/g)].map((m) => m[1]).filter((z) => z !== "Depot");
    expect(zitate).toEqual([
      "Die Gebühren sind attraktiv, die Bedienung ist einfach und die Abwicklung läuft zuverlässig.",
      "Die Kosten sind niedrig, das ist sicher ein wichtiger Pluspunkt. Aber das Handling ist umständlich.",
      "Sehr breite und gute Handelsmöglichkeiten bei extrem geringen Kosten",
      "Weder ist ein einloggen über die App, noch über die Webseite möglich.",
      "Immer wieder Probleme beim Einloggen. Echtzeitüberweisungen kommen einen Tag später an.",
      "Instabil, unzuverlässig und im Kundenservice viel zu langsam.",
    ]);
    for (const z of zitate) expect(z.split(/\s+/).length, z).toBeLessThan(25);
    const finanztipZitate = zitate.filter((z) => /Gebühren sind attraktiv|Kosten sind niedrig|Immer wieder Probleme/.test(z));
    const trustpilotZitate = zitate.filter((z) => /Sehr breite|Weder ist ein|Instabil/.test(z));
    expect(finanztipZitate.length).toBeLessThanOrEqual(3);
    expect(trustpilotZitate.length).toBeLessThanOrEqual(3);
    expect(finanztipZitate.length + trustpilotZitate.length).toBe(zitate.length);
    // jedes Zitat steht in einem Absatz mit Datum
    for (const p of s.querySelectorAll("p")) {
      if (!/„/.test(p.textContent ?? "") || /Depot“/.test(p.textContent ?? "")) continue;
      expect(nb(p.textContent), nb(p.textContent)).toMatch(/\d\d\.\d\d\.\d{4}/);
    }
    expect(t).not.toMatch(/\b(Herr|Frau)\b|@/);
    // kein Bonus und kein Zinssatz des Zinskontos aus den Kundenberichten
    expect(t).not.toMatch(/Neukundenbonus|Prämie|Bonus|2,25 ?%|2,00 ?%/);
    const links = [...s.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    for (const q of [TP_QUELLEN.appStore, TP_QUELLEN.trustpilot, TP_QUELLEN.trustpilotEinSterne, TP_QUELLEN.trustpilotFuenfSterne, TP_QUELLEN.finanztip]) expect(links).toContain(q);
  });

  it("App und Service: Zahl aus dem App Store, kein Google-Play-Wert, Android-Zahl aus den Daten, jede Kundenstimme mit Datum, kein Zitat im Service", () => {
    const c = zeige();
    const t = nb(abschnitt(c, H.app.id).textContent);
    expect(t).toContain("bei 4,4 von 5 Sternen aus 2.240 Bewertungen");
    expect(t).toContain("Bewertungen bei Google Play konnte ich am 06.12.2026 nicht abrufen.");
    expect(werte(TP_ID).appAndroid).toBe("4,1 / 5");
    expect(t).toContain("Für die Android-App führt mein Vergleich 4,1 von 5, Finanzfluss 3,8 von 5");
    expect(t).toContain("11.09.2026");
    expect(abschnitt(c, H.app.id).querySelector(`a[href="${TP_QUELLEN.appStore}"]`)).not.toBeNull();
    const sv = abschnitt(c, H.service.id);
    const tsv = nb(sv.textContent);
    expect(werte(TP_ID).kundenservice).toBe("E-Mail, Telefon, Chat");
    expect(tsv).toContain("erreichst du Traders Place per E-Mail, Telefon, Chat");
    for (const d of ["06.11.2026", "09.11.2026", "29.10.2026", "18.11.2026", "26.11.2026", "27.11.2026", "08.10.2026"]) expect(tsv).toContain(d);
    expect(tsv).not.toMatch(/„/);
    expect([...sv.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([TP_QUELLEN.finanztip]);
  });

  it("Kosten: Tabelle nur Traders Place, Werte aus den Daten; Platz aus der Reihenfolge des Vergleichs", () => {
    const c = zeige();
    const s = abschnitt(c, H.kosten.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Merkmal", "Traders Place"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), nb(r.querySelector("td")!.textContent)]));
    const n = werte(TP_ID);
    expect([...zeilen.keys()]).toEqual(["Depotführung", "Order", "ETF-Sparplan", "Aktien-Sparplan", "Sparrate", "Sparplan-Intervalle", "Handelsplätze", "Kapitalertragsteuer", "Kundenservice", "Depotführende Bank"]);
    expect(nb(tabelle.textContent)).not.toMatch(/Platz|\bvon \d{2}\b/);
    expect(n.depotgebuehr).toBe("0€");
    expect(zeilen.get("Depotführung")).toBe("0 €");
    expect(n.orderkosten).toBe("0,95€ je Order unter 500€, ab 500€: 0€");
    expect(zeilen.get("Order")).toBe("0,95 € je Order unter 500 €, ab 500 €: 0 €");
    expect(zeilen.get("ETF-Sparplan")).toBe(nb(String(n.etfSparplanKosten).replace(/(\d)€/g, "$1 €")));
    expect(zeilen.get("Aktien-Sparplan")).toBe("0 €");
    expect(zeilen.get("Sparrate")).toBe("1 € bis 7.500 €");
    expect(zeilen.get("Sparplan-Intervalle")).toBe(String(n.intervalle));
    expect(zeilen.get("Handelsplätze")).toBe(String(n.handelsplaetze));
    expect(n.kapest).toBe(true);
    expect(zeilen.get("Kapitalertragsteuer")).toBe("wird abgeführt");
    expect(zeilen.get("Kundenservice")).toBe("E-Mail, Telefon, Chat");
    expect(zeilen.get("Depotführende Bank")).toBe("Baader Bank AG");
    expect(zeilen.has("Platz im Vergleich")).toBe(false);
    const t = nb(s.textContent);
    expect(t).toContain("Die Depotführung kostet laut Anbieter 0 €.");
    expect(t).toContain("mit „Handle ab € 0,-“ zuzüglich marktüblicher Spreads");
    expect(s.querySelector(`a[href="${TP_QUELLEN.startseite}"]`)).not.toBeNull();
    expect(tabelle.closest("figure")!.textContent).toContain("Angaben der Anbieter laut meinem Depot-Vergleich, Stand 06.12.2026.");
  });

  it("Finanzfluss, Zinsen, Übertrag, Bank: Zahlen aus den Quellen, Zins nur laut Anbieter mit dem Satz des Vergleichs, Bank aus den Daten, Datum je Kundenstimme", () => {
    const c = zeige();
    const ff = nb(abschnitt(c, H.finanzfluss.id).textContent);
    expect(ff).toContain("auf Platz 1, mit der Note sehr gut (4,7). Die Liste umfasst 74 Produkte, Stand 5. Dezember 2026.");
    expect(ff).toContain("iOS 4,4 von 5 und Android 3,8 von 5");
    expect(abschnitt(c, H.finanzfluss.id).querySelector(`a[href="${TP_QUELLEN.finanzfluss}"]`)).not.toBeNull();
    const z = nb(abschnitt(c, H.zinsen.id).textContent);
    const satz = zinsHinweis("depot", depotAnzeige.find((a) => a.id === TP_ID)!);
    expect(satz).toBe("Dein Guthaben auf dem Verrechnungskonto hat 0 % Zinsen. Zinsen gibt es nur auf dem Zinskonto: Eröffne es nicht.");
    expect(z).toContain("Laut Anbieter zahlt das Verrechnungskonto keine Zinsen aufs Guthaben.");
    expect(z).toContain(`Laut Anbieter gilt: ${satz}`);
    expect(z).toContain("Die Höhe der Zinsen dort nenne ich nicht");
    expect(z).not.toMatch(/\d,\d+ ?%\s+(p\. ?a\.|Zinsen)/);
    const u = abschnitt(c, H.uebertrag.id);
    const tu = nb(u.textContent);
    for (const d of ["18.11.2026", "05.11.2026", "26.11.2026"]) expect(tu).toContain(d);
    expect(tu).not.toMatch(/„/);
    const b = nb(abschnitt(c, H.sicher.id).textContent);
    expect(werte(TP_ID).bank).toBe("Baader Bank AG");
    expect(b).toContain("ein deutsches Wertpapierinstitut");
    expect(b).toContain("führt laut Anbieter die Baader Bank AG");
    expect(b).toContain("Zur Einlagensicherung habe ich auf der Startseite keine Angabe gefunden.");
    expect(abschnitt(c, H.sicher.id).querySelector(`a[href="${TP_QUELLEN.startseite}"]`)).not.toBeNull();
  });

  it("Muslime: kein Urteil, nur Angaben des Anbieters und Zählung aus den Daten; keine Aussage, die Traders Place über oder unter die Nr. 1 stellt", () => {
    const c = zeige();
    const s = abschnitt(c, H.muslime.id);
    const t = nb(s.textContent);
    const n = werte(TP_ID);
    expect(n.halalEtfsFonds).toBe("9 von 12");
    expect(n.halalSukuk).toBe("2 von 3");
    expect(n.halalEdelmetalle).toBe("7 von 7");
    expect(t).toContain("Ein Halal-Urteil gebe ich nicht ab.");
    expect(t).toContain("Laut Anbieter zahlt das Verrechnungskonto keine Zinsen aufs Guthaben.");
    expect(t).toContain("kaufst du bei Traders Place 9 der 12 Halal-ETFs und Fonds, 2 der 3 Sukuk und alle 7 Gold- und Silber-ETCs.");
    expect(t).toContain("Grundlage ist die Wertpapiersuche des Anbieters vom 16.10.2026.");
    expect(t.replace("Ein Halal-Urteil gebe ich nicht ab.", "")).not.toMatch(/haram|Pflicht|erlaubt|verboten|Fatwa|Gelehrt|Hourani|zulässig|konform/i);
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual(["/blog/halal-etf"]);
    // „islamische Bank“ steht nirgends zusammen mit einem Anbieter
    for (const e of c.querySelectorAll("p, li, td, th, figcaption")) {
      if (e.querySelector("p, li")) continue;
      for (const satz of nb(e.textContent).split(/(?<=[.!?])\s+/)) if (/islamisch\w* Bank/i.test(satz)) expect(satz, satz).not.toMatch(/Traders Place|S Broker|flatex|Smartbroker|Trade Republic/);
    }
  });

  it("Alternativen: Platz 1 bis 3 aus den Daten mit Partnerlink, Vergleich Nr. 1 mit Zahlen aus den Daten, ehrlich zu Traders Place", () => {
    const c = zeige();
    const s = abschnitt(c, H.alternativen.id);
    const t = nb(s.textContent);
    const top = topDrei();
    expect(t).toContain(`Auf Platz 1 meines Vergleichs steht ${top[0].anbieter.name}*, auf Platz 2 ${top[1].anbieter.name}* und auf Platz 3 ${top[2].anbieter.name}*. Traders Place folgt auf Platz ${platz}.`);
    expect(t).toContain(`${nrEins.name} führt laut meinem Vergleich 11 der 12 Halal-ETFs und Fonds, Traders Place 9 der 12 Halal-ETFs und Fonds.`);
    expect(werte(nrEins.id).halalEtfsFonds).toBe("11 von 12");
    const nbn = (id: string) => String(depotNote.get(id)).replace(".", ",");
    expect(t).toContain(`Die Note im Vergleich liegt bei ${nbn(nrEins.id)} zu ${nbn(TP_ID)}.`);
    expect(t).not.toMatch(/undefined|NaN/);
    expect(Number(depotNote.get(nrEins.id))).toBeGreaterThanOrEqual(Number(depotNote.get(TP_ID)));
    expect(t).toContain(`Kundenstimmen zu ${nrEins.name} habe ich für diesen Beitrag nicht gesammelt.`);
    expect([...s.querySelectorAll('a[rel~="sponsored"]')].map((a) => a.getAttribute("href"))).toEqual(top.map((x) => x.anbieter.link));
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([...top.map((x) => x.anbieter.link), "/blog/halal-investieren", "/blog/trade-republic-halal", "/vergleich/depot"]);
    expect(s.querySelector('[data-vorlage="aufruf-satz"] a')!.getAttribute("href")).toBe("/vergleich/depot");
  });

  it("FAQ: Antworten mit Zahl und Quelle, Kosten aus den Daten, Zins laut Anbieter, keine Prämie", () => {
    const c = zeige();
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const f = nb(faq.textContent);
    expect(f).toContain("Traders Place nennt sich auf der Startseite ein deutsches Wertpapierinstitut.");
    expect(f).toContain("Bei Trustpilot hat Traders Place 2,2 von 5 Sternen aus 264 Bewertungen (Stand 06.12.2026).");
    expect(f).toContain("47 % der Bewertungen geben einen Stern, 30 % fünf Sterne.");
    expect(f).toContain("Laut Anbieter kostet die Depotführung 0 €. Die Order kostet 0,95 € je Order unter 500 €, ab 500 €: 0 €.");
    expect(f).toContain("Die Sparrate liegt laut meinem Vergleich bei 1 € bis 7.500 €.");
    expect(f).toContain("Im App Store steht die App bei 4,4 von 5 Sternen aus 2.240 Bewertungen (Stand 06.12.2026).");
    expect(f).toContain(`Traders Place liegt in meinem Vergleich auf Platz ${platz} von ${depotAnzahl} Depots. Auf Platz 1 steht ${nrEins.name}.`);
    expect(f).toContain("In meinem Vergleich führe ich bei Traders Place keine Prämie.");
    expect(f).toContain("Laut Anbieter zahlt das Verrechnungskonto keine Zinsen aufs Guthaben.");
    for (const q of [TP_QUELLEN.startseite, TP_QUELLEN.trustpilot, TP_QUELLEN.appStore]) expect(faq.querySelector(`a[href="${q}"]`), q).not.toBeNull();
  });

  it("Regeln: keine Ich-Erfahrung, keine Wortverbote, kein Gedankenstrich, kein Prüf-Jargon, keine Prämie, Länge 1.800 bis 2.800 Wörter", () => {
    const c = zeige();
    // Der Selbsttest-Block (gemeinsamer Baustein) trägt die Zeile „Hat 35 Depots und 54 Konten getestet“ unter Elias' Bild; die Seite selbst sagt nie „getestet“.
    const ohneBlock = c.cloneNode(true) as HTMLElement;
    ohneBlock.querySelectorAll('[data-vorlage="aufruf-block"]').forEach((b) => b.remove());
    const t = nb(ohneBlock.textContent);
    expect(t).not.toMatch(/getestet|meine Erfahrung|meine Erfahrungen|ich habe das Depot|mein Depot bei Traders Place|Ich habe kein Depot|Ich habe ein Depot|Ich habe ein Konto/i);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt/);
    expect(t).not.toMatch(/[–—]/);
    // Regel 48: Linktexte aus ANKER_VERGLEICH stehen nie hinter „im“ oder „in der“
    expect(t).not.toMatch(/\b(im|in der) (Die besten Halal-Depots im Vergleich|Halal Girokonto Vergleich|Die |Der |Das )/);
    expect(t).toContain("Ich zeige dir, was Kunden öffentlich schreiben, jeweils mit Quelle.");
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|Polster/i);
    // „Prämie“ steht nur in der FAQ-Frage und ihrer Antwort „führe ich keine Prämie“
    expect(beitrag.replace("Gibt es bei Traders Place eine Prämie für Neukunden?", "").replace("In meinem Vergleich führe ich bei Traders Place keine Prämie.", "")).not.toMatch(/Prämie|Bonus|Willkommen|Neukundenbonus/);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    // keine Zinsaussage ohne „laut Bank“, „laut Anbieter“, „laut eigener Angabe“ oder „laut Rezension“ im selben Satz
    for (const e of text(c).querySelectorAll("p, li")) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      for (const satz of nb(e.textContent).split(/(?<=[.!?])\s+/)) {
        if (/Guthabenzins|Zinsen aufs Guthaben|keine Zinsen/.test(satz) && !/laut Bank|laut Anbieter|laut eigener Angabe|nach eigener Angabe|laut Rezension/i.test(satz)) expect.fail(`Zins ohne Quelle: ${satz}`);
      }
    }
    const woerter = beitrag.split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1800);
    expect(woerter, `Wörter im Text: ${woerter}`).toBeLessThanOrEqual(2800);
  });

  it("Links: jedes Ziel steht in den Routen, jeder Partnerlink in partnerLinks.ts, Money Page im ersten Drittel, Bilder mit Alt-Text, Geschwister", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    for (const a of c.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href")!;
      if (/^(https?:|#|mailto:)/.test(href)) continue;
      const pfad = href.split(/[?#]/)[0];
      expect(pfad, href).not.toBe(PFAD);
      if (pfad.startsWith("/out/")) {
        expect(findPartnerLink(pfad.slice(5)), href).toBeTruthy();
        expect(a.getAttribute("rel"), href).toBe("sponsored nofollow");
      } else expect(ROUTEN.has(pfad) || NOCH_NICHT_EINGEHAENGT.has(pfad), href).toBe(true);
    }
    for (const a of c.querySelectorAll('a[href^="https://"]')) expect(a.getAttribute("rel"), a.getAttribute("href")!).toBe("noopener noreferrer");
    const links = [...text(c).querySelectorAll("a")];
    const erster = links.findIndex((a) => a.getAttribute("href") === "/vergleich/depot");
    expect(erster).toBeGreaterThanOrEqual(0);
    const gesamt = nb(text(c).textContent).length;
    const davor = nb(text(c).textContent.slice(0, text(c).textContent!.indexOf(links[erster].textContent!))).length;
    expect(davor / gesamt).toBeLessThan(0.34);
    const hrefs = new Set(links.map((a) => a.getAttribute("href")));
    for (const g of ["/blog/halal-investieren", "/blog/halal-etf", "/blog/trade-republic-halal"]) expect(hrefs.has(g), g).toBe(true);
  });

  it("Handy: kein Absatz und kein Listenpunkt über 240 Zeichen (der erste Absatz bis 300); Schema: BlogPosting, FAQPage gleich den sichtbaren Fragen, Brotkrumen", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of text(c).querySelectorAll("p, li")) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      const grenze = e.hasAttribute("data-antwort-zuerst") ? 300 : 240;
      if (t.length > grenze) zuLang.push(`${t.length}: ${t.slice(0, 60)}`);
    }
    expect(zuLang).toEqual([]);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const typ = (x: string) => knoten.find((k) => k["@type"] === x);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(knoten.find((k) => k["@type"] === "ItemList")).toBeUndefined();
    const sichtbar = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(typ("FAQPage").mainEntity.map((q: { name: string }) => q.name)).toEqual(sichtbar);
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", "Depot", TITEL]);
  });
});
