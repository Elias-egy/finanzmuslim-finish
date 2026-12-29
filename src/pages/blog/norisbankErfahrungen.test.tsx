import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import NorisbankErfahrungen, { BEWERTUNGEN, FOTOS, H, META, NB_QUELLEN, NORIS_ID, NORIS_NOTE, PFAD, TITEL, TITLE_TAG } from "./NorisbankErfahrungen";
import { giroAnzahl, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { findPartnerLink } from "@/data/partnerLinks";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { norisMitBedingung } from "@/data/norisbankBedingung";
import { zinsHinweis } from "@/data/zinsHinweise";
import { readFileSync } from "fs";
import path from "path";
import { noteVon, zinsKurz } from "./bankDaten";
import { existsSync } from "fs";
import { OHNE_ZINS_UND_DISPO } from "./bankZeilen";
import { TITLE_TAG as KT_TITLE_TAG } from "./KtBankHalal";
import { nbsp, pruefeBilderUndLinks } from "./musterPruefung";
import { pruefeHook, pruefeTop3Rechts } from "./wissenPruefung";

const nb = nbsp;
const werte = (id: string) => girokontoAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;
/** Alle Pfade, die App.tsx als Route kennt (kein Link ins Leere). */
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
/** Seiten dieser Nacht, die App.tsx noch nicht kennt. SEO107 E3 (06.12.2026): leer, die Seite ist eingehängt. */
const NOCH_NICHT_EINGEHAENGT = new Set<string>([]);

/**
 * SEO107 Nacht, Bau-Helfer N1 (06.12.2026): /blog/norisbank-erfahrungen (Zeile N04), Art Anbieter-Beitrag Erfahrungen (05-system.md 3.3), im Aufbau von ktBankHalal.test.tsx.
 * Schnitt und Zahl je Quelle im ersten Absatz, Kundenstimmen mit Quelle und Datum (höchstens drei Zitate je Quelle, unter 25 Wörtern, ohne Namen),
 * Kosten aus den Daten, Zinsen nur laut Anbieter, kein Halal-Urteil, keine Prämie, keine „getestet“-Aussage, Aufrufe zur Norisbank (Platz 1).
 */
describe("/blog/norisbank-erfahrungen (NorisbankErfahrungen)", () => {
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
        <NorisbankErfahrungen />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;
  const abschnitt = (c: HTMLElement, id: string) => c.querySelector(`#${id}`)!.closest("section")!;
  const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

  it("Titel: Title und H1 beginnen mit dem Hauptwort „Norisbank Erfahrungen“, Title unter 60 Zeichen, ein Doppelpunkt, eine H1, Meta 150 bis 160", () => {
    const c = zeige();
    expect(PFAD).toBe("/blog/norisbank-erfahrungen");
    expect(TITLE_TAG).toBe("Norisbank Erfahrungen 2026: Kosten, Zinsen, App und Kritik");
    expect(TITEL).toBe("Norisbank Erfahrungen 2026: was Kunden über Girokonto, App und Service sagen");
    expect(TITLE_TAG.startsWith("Norisbank Erfahrungen")).toBe(true);
    expect(TITEL.startsWith("Norisbank Erfahrungen")).toBe(true);
    expect(META.startsWith("Norisbank Erfahrungen")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThanOrEqual(60);
    expect(TITLE_TAG.split(":").length - 1).toBeLessThanOrEqual(1);
    expect(TITLE_TAG.endsWith("für Muslime")).toBe(false);
    expect(META.length, META).toBeGreaterThanOrEqual(150);
    expect(META.length, META).toBeLessThanOrEqual(160);
    expect(META).not.toMatch(/Trustpilot/);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Girokonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 06\.12\.2026.*Aktualisiert 09\.12\.2026/);
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/getestet|meine Erfahrung/);
  });

  it("Hook zuerst (SEO118-09: „Viele Muslime …“), dann die Antwort: unsere Note für Muslime und der Platz aus den Daten, allgemein Finanzfluss und App Store mit Stand, Zins; Links auf die Quellen", () => {
    const c = zeige();
    pruefeHook(c);
    expect(nb(text(c).querySelector("p")!.textContent)).toMatch(/^Viele Muslime /);
    const erste = text(c).querySelectorAll("p")[1];
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    const platz = giroReihe.findIndex((a) => a.id === NORIS_ID) + 1;
    expect(NORIS_NOTE).toBe(noteVon(NORIS_ID));
    expect(nb(erste.textContent)).toBe(
      `In meinem Vergleich von ${giroAnzahl} Girokonten für Muslime hat die Norisbank die Note ${NORIS_NOTE} und Platz ${platz}: keine Zinsen aufs Guthaben, 0 € Kontoführung. Allgemein bewertet gibt ihr Finanzfluss 4,8, die App hat im App Store 4,6 Sterne (Stand 09.12.2026).`,
    );
    expect(nb(erste.textContent).length).toBeLessThan(300);
    expect(BEWERTUNGEN.appStore).toEqual({ note: "4,6", anzahl: "35.945" });
    expect(BEWERTUNGEN.googlePlay).toEqual({ note: "4,4", anzahl: "30.600" });
    expect([...erste.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([NB_QUELLEN.finanzfluss, NB_QUELLEN.appStore]);
    // die Daten führen die Norisbank ohne Guthabenzinsen, und sie ist Platz 1 mit der Note 5,0
    expect(werte(NORIS_ID).zinsfreiAbStart).toBe("gut");
    expect(platz).toBe(1);
    expect(NORIS_NOTE).toBe("5,0");
  });

  it("drei Blöcke top3, match, eins; Block 1 nach „Kurz gesagt“ und vor der ersten Antwort-H2; zwischen je zwei Blöcken eine H2; danach kein Aufruf; ein PartnerHinweis vor der FAQ", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(folgt(c.querySelector(`#${H.kurz.id}`)!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector(`#${H.note.id}`)!)).toBe(true);
    expect(nb(bloecke[0].textContent)).toContain("Entdecke meine Top 3 zinsfreien Girokonten für Muslime");
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe("/vorlagen/girokonto-bonus");
    expect(bloecke[0].querySelectorAll("p").length, "Top 3 ohne Zeile (Elias SEO103-05)").toBe(1);
    const namen = [...bloecke[0].querySelectorAll("ol img, ol [title]")].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "").join(" | ");
    for (const a of giroTop3) expect(namen).toContain(a.name);
    expect(bloecke[1].querySelector('a[href="/check?art=konto"]')!.textContent).toBe(SELBSTTEST_TEXT);
    expect(nb(bloecke[1].textContent)).toContain(selbsttestTitel("konto", giroAnzahl));
    // Block 3 und Schluss führen zur Norisbank selbst (Platz 1)
    expect(nb(bloecke[2].textContent)).toContain(`Platz 1 von ${giroAnzahl} Konten: Norisbank`);
    // Elias SEO113-01: kein „laut Anbieter“ im Aufruf-Block und im Schluss, der Schluss ist ein Aufruf
    expect(nb(bloecke[2].textContent)).toContain("Ohne Guthabenzinsen und ohne Dispo ab Start.");
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toMatch(/Keine\ Zinsen,\ kein\ Dispo,\ für\ jeden\ kostenlos:\ mein\ Platz\ 1\ unter \d+ Girokonten/);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe("/out/norisbank");
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    for (let i = 0; i < 2; i++) expect([...text(c).querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1])).length).toBeGreaterThan(0);
    expect([...text(c).querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    // SEO118-09: rechts der Top-3-Satz, im Schluss Platz 1 erst nach dem Grund
    pruefeTop3Rechts(c, "giro");
    const k = c.querySelector('[data-vorlage="schluss-aufruf"] a')!;
    expect(k.textContent).toBe("Ich möchte starten");
    expect(k.getAttribute("href")).toBe("/out/norisbank");
    expect(k.getAttribute("rel")).toBe("sponsored nofollow");
    expect(nb(c.querySelector('[data-vorlage="platz-eins-grund"]')!.textContent)).toMatch(/^In meinem Vergleich für Muslime: keine Zinsen, kein Dispo, für jeden kostenlos\. Die App hat im App Store 4,6 von 5 Sternen aus 35\.945 Bewertungen, und per Video bist du in rund 5 Minuten legitimiert\. Die Norisbank nimmt nur Privatpersonen, die nicht selbstständig sind\.$/);
    const hinweis = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweis.length).toBe(1);
    expect(folgt(hinweis[0], c.querySelector(`#${H.fragen.id}`)!)).toBe(true);
  });

  it("Überschriften in fester Folge, jede H2 eine Frage (außer Kurz gesagt und Häufige Fragen), FAQ in fester Folge", () => {
    const c = zeige();
    const h2 = [...text(c).querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([
      "Kurz gesagt",
      `Warum hat die Norisbank für Muslime die Note ${NORIS_NOTE}?`,
      "Was sagen Kunden über die Norisbank?",
      "Wie gut ist die Norisbank App?",
      "Wie gut ist der Kundenservice der Norisbank?",
      "Was kostet das Girokonto der Norisbank?",
      "Wie schneidet die Norisbank bei Finanzfluss ab?",
      "Zahlt die Norisbank Zinsen aufs Guthaben?",
      "Wie eröffne ich ein Girokonto bei der Norisbank?",
      "Wie gut klappt der Kontowechsel zur Norisbank?",
      "Ist mein Geld bei der Norisbank sicher?",
      "Ist die Norisbank für Muslime geeignet?",
      "Für wen passt die Norisbank?",
      "Welche Alternativen zur Norisbank gibt es?",
      "Häufige Fragen",
      "Quellen",
    ]);
    for (const t of h2.slice(1, -2)) expect(t!.endsWith("?"), t!).toBe(true);
    expect([...c.querySelectorAll("h3[id]")].map((h) => h.textContent)).toEqual([
      "Was Kunden loben",
      "Was Kunden kritisieren",
      "Ist die Norisbank wirklich kostenlos?",
      "Muss bei der Norisbank Geld eingehen?",
      "Was ist mit dem Tagesgeld-Angebot der Norisbank?",
    ]);
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      expect(nb(p.textContent).split(/(?<=[.!?:])\s+/)[0].length).toBeLessThan(300);
    }
    expect([...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent)).toEqual([
      "Ist die Norisbank seriös?",
      "Welche Note hat die Norisbank?",
      "Hat die Norisbank Filialen?",
      "Hat die Norisbank Apple Pay?",
      "Kostet das Abheben im Ausland etwas?",
      "Hat die Norisbank einen Dispo?",
      "Kann ich bei der Norisbank ein Gemeinschaftskonto eröffnen?",
      "Gibt es bei der Norisbank eine Prämie für Neukunden?",
    ]);
  });

  // SEO118 R14 (Elias SEO118-07): Trustpilot und Kritische Anleger raus, je Quelle Note, Grundlage und Stand, oben unsere Note, keine fehlende Angabe.
  it("Kundenstimmen: Tabelle Quelle, Note, Grundlage, Stand ohne leere Angabe, finanzmuslim oben, kein Trustpilot; Zitate mit Datum unter 25 Wörtern, höchstens drei je Quelle", () => {
    const c = zeige();
    const s = abschnitt(c, H.kunden.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Quelle", "Note", "Grundlage", "Stand"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), [...r.querySelectorAll("td")].map((td) => nb(td.textContent))]));
    expect([...zeilen.keys()]).toEqual(["finanzmuslim", "Finanzfluss", "Bankingcheck", "App Store", "Google Play"]);
    // SEO118-09: unsere Note „für Muslime verglichen“, die anderen „allgemein“
    expect(zeilen.get("finanzmuslim")).toEqual([`${NORIS_NOTE} von 5`, `Für Muslime verglichen: Platz 1 von ${giroAnzahl} Girokonten`, "09.12.2026"]);
    expect(zeilen.get("Finanzfluss")).toEqual(["4,8 von 5, sehr gut", "Allgemein bewertet: Platz 1 von 58 Produkten", "01.12.2026"]);
    expect(zeilen.get("Bankingcheck")).toEqual(["4,7 von 5", "Allgemein: 880 Kundenbewertungen, 96 % empfehlen weiter", "09.12.2026"]);
    expect(zeilen.get("App Store")).toEqual(["4,6 von 5", "Allgemein: 35.945 Bewertungen der App", "09.12.2026"]);
    expect(zeilen.get("Google Play")).toEqual(["4,4 von 5", "Allgemein: 30.600 Rezensionen der App", "09.12.2026"]);
    for (const [q, w] of zeilen) {
      expect(w.length, q).toBe(3);
      for (const z of w) expect(z, q).not.toMatch(/^$|keine Gesamtnote|–|nicht abrufbar/);
      expect(w[0], q).toMatch(/^\d,\d von 5/);
      expect(w[2], q).toMatch(/^\d\d\.\d\d\.\d{4}$/);
    }
    // jede Zeile verlinkt ihre Quelle
    expect([...tabelle.querySelectorAll("tbody a")].map((a) => a.getAttribute("href"))).toEqual(["/vergleich/girokonto", NB_QUELLEN.finanzfluss, NB_QUELLEN.bankingcheck, NB_QUELLEN.appStore, NB_QUELLEN.googlePlay]);
    // Finanztip: 101 positiv, 11 neutral, 207 negativ von 319
    expect(101 + 11 + 207).toBe(319);
    expect(Math.round((101 / 319) * 100)).toBe(Number(BEWERTUNGEN.finanztip.positiv));
    expect(Math.round((207 / 319) * 100)).toBe(Number(BEWERTUNGEN.finanztip.negativ));
    const t = nb(s.textContent);
    expect(t).toContain("Eine Gesamtnote gibt Finanztip nicht, darum steht es nicht in der Tabelle.");
    const zitate = [...t.matchAll(/„([^“]+)“/g)].map((m) => m[1]).filter((z) => z !== "Was Kunden kritisieren");
    expect(zitate).toEqual([
      "Die App ist bedienerfreundlich, die Funktionen übersichtlich dargestellt.",
      "Von Kontoeröffnung bis Online-Banking alles top. Sehr empfehlenswert!",
    ]);
    // SEO118-09 (Elias: „die Kritik muss auch gar nicht so lang sein“): Kritik in zwei kurzen Absätzen ohne Zitat, mit Datum
    const kritik = [...s.querySelectorAll("p")].filter((p) => p.compareDocumentPosition(c.querySelector(`#${H.kritik.id}`)!) & Node.DOCUMENT_POSITION_PRECEDING);
    expect(kritik.length).toBeLessThanOrEqual(2);
    for (const z of zitate) expect(z.split(/\s+/).length, z).toBeLessThan(25);
    for (const p of s.querySelectorAll("p")) {
      if (!/„/.test(p.textContent ?? "")) continue;
      expect(nb(p.textContent), nb(p.textContent)).toMatch(/\d\d\.\d\d\.\d{4}/);
    }
    expect(t).not.toMatch(/\b(Herr|Frau)\b|@/);
    expect(t).not.toMatch(/Willkommensprämie|Wechselbonus|4 ?%|2,5 ?%/);
    const links = [...s.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    for (const q of [NB_QUELLEN.appStore, NB_QUELLEN.finanztip]) expect(links).toContain(q);
  });

  it("App: App Store und Google Play mit Zahl und Stand, Bildschirmfoto der Bank, Lob und Kritik mit Datum", () => {
    const c = zeige();
    const s = abschnitt(c, H.app.id);
    const t = nb(s.textContent);
    expect(t).toContain("Im App Store hat die App 4,6 von 5 Sternen aus 35.945 Bewertungen, bei Google Play 4,4 aus 30.600 Rezensionen (Stand 09.12.2026).");
    expect(t).toContain("28.10.2026");
    expect(t).toContain("13.11.2026");
    expect(s.querySelector(`a[href="${NB_QUELLEN.appStore}"]`)).not.toBeNull();
    expect(s.querySelector(`a[href="${NB_QUELLEN.googlePlay}"]`)).not.toBeNull();
    // Elias SEO118-09: in der App-Antwort das Startseiten-Bild statt des misslungenen App-Bildes
    expect(s.querySelector(`img[src="${FOTOS.startseite.src}"]`)).not.toBeNull();
  });

  it("Bildschirmfotos: echte Dateien unter public/, Alt-Text mit dem sichtbaren Satz, 16 : 9, je eins bei App (Startseite) und Für wen", () => {
    const c = zeige();
    for (const f of Object.values(FOTOS)) {
      expect(existsSync(path.resolve(__dirname, "../../../public", f.src.slice(1))), f.src).toBe(true);
      expect(f.alt.length).toBeGreaterThan(40);
      expect(Math.abs(f.breite / f.hoehe - 16 / 9)).toBeLessThan(0.02);
      expect(c.querySelector(`img[src="${f.src}"]`)!.getAttribute("alt")).toBe(f.alt);
    }
    expect(abschnitt(c, H.app.id).querySelector(`img[src="${FOTOS.startseite.src}"]`)).not.toBeNull();
    expect(abschnitt(c, H.fuerWen.id).querySelector(`img[src="${FOTOS.girokonto.src}"]`)).not.toBeNull();
    // kein Bild mit Zins oder Prämie (Alt-Texte)
    for (const f of Object.values(FOTOS)) expect(f.alt).not.toMatch(/Zins|%|Prämie/);
  });

  it("Kosten: Tabelle nur Norisbank, Werte aus den Daten; Karten, Abheben, Einzahlen nach den Daten, Kontoführung ohne Bedingung", () => {
    const c = zeige();
    const s = abschnitt(c, H.kosten.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Merkmal", "Norisbank"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), nb(r.querySelector("td")!.textContent)]));
    const n = werte(NORIS_ID);
    expect([...zeilen.keys()]).toEqual(["Kontoführung", "Zinsen aufs Guthaben", "Dispo", "Girocard", "Mastercard", "Apple Pay und Google Pay", "Bargeld abheben", "Bargeld einzahlen"]);
    expect(zeilen.get("Kontoführung")).toBe("0 € im Monat");
    expect(String(n.kontofuehrung)).toMatch(/^0\s?€$/);
    expect(zeilen.get("Zinsen aufs Guthaben")).toBe(zinsKurz(NORIS_ID));
    expect(zeilen.get("Dispo")).toBe("keiner ab Start");
    expect(n.keinDispoAbStart).toBe("gut");
    expect(zeilen.get("Girocard")).toBe("0 €");
    expect(zeilen.get("Mastercard")).toBe("Mastercard 0 €");
    expect(zeilen.get("Apple Pay und Google Pay")).toBe(n.applePay ? "ja" : "nein");
    expect(zeilen.get("Bargeld abheben")).toBe(String(n.abhebungen).toLowerCase());
    expect(zeilen.get("Bargeld einzahlen")).toBe("kostenlos an Automaten der Deutschen Bank");
    const t = nb(s.textContent);
    expect(t).toContain("Das Top-Girokonto kostet 0 € im Monat.");
    expect(t).toContain("Bargeld abheben kannst du ohne Grenze kostenlos.");
    expect(t).toContain("SEPA-Überweisungen kosten nichts.");
    expect(s.querySelector(`a[href="${NB_QUELLEN.startseite}"]`)).not.toBeNull();
    expect(tabelle.closest("figure")!.textContent).toContain("Angaben der Bank aus meinem Girokonto-Vergleich, Stand 09.12.2026.");
  });

  // Auftrag R14: Pressemitteilung 01.12.2026 „Ab dem 1. Dezember 2026 entfällt für Neukunden das Kontoführungsentgelt … Ab dem 1. Januar 2027 profitieren auch Bestandskunden.“
  it("kostenlos für jeden (Elias SEO118-08), Bestandskunden ab 01.01.2027 als Zusatz, Pressemitteilung und Preisaushang verlinkt, ab 18, kein Bonus", () => {
    const c = zeige();
    const satz = (id: string) => nb(c.querySelector(`h3#${id}`)!.nextElementSibling!.textContent);
    const k = satz("ist-die-norisbank-wirklich-kostenlos");
    expect(k.startsWith("Ja, das Top-Girokonto kostet für jeden 0 € Kontoführung, ohne Bedingung. Wer schon Kunde ist, zahlt ab dem 1. Januar 2027 ebenfalls nichts.")).toBe(true);
    expect(nb(abschnitt(c, H.kurz.id).textContent)).toContain("für jeden und ohne Bedingung. Wer schon Kunde ist, zahlt ab dem 1. Januar 2027 ebenfalls nichts.");
    expect(satz("muss-geld-eingehen").startsWith("Nein, die Kontoführung kostet auch ohne Mindestgeldeingang 0 €.")).toBe(true);
    expect(satz("tagesgeld-angebot")).toContain("gehört zum Top-Zinskonto, einem eigenen Konto");
    expect(c.querySelector(`a[href="${NB_QUELLEN.presse}"]`)).not.toBeNull();
    expect(c.querySelector(`a[href="${NB_QUELLEN.preisaushang}"]`)).not.toBeNull();
    const beitrag = nb(text(c).textContent);
    expect(beitrag).toContain("ab 18 Jahren");
    expect(beitrag).not.toMatch(/Prämie von|Bonus von|Mindestaltersgrenze/);
    // Elias SEO118-08: Hauptaussage „für jeden“, kein „für Neukunden“
    expect(beitrag).not.toMatch(/für Neukunden seit/);
  });

  it("Zinsen, Eröffnen, Sicherheit: Zins mit dem Satz des Vergleichs, Eröffnung nach den Daten, Einlagensicherung nach der Bank", () => {
    const c = zeige();
    const z = nb(abschnitt(c, H.zinsen.id).textContent);
    const satz = zinsHinweis("girokonto", girokontoAnzeige.find((a) => a.id === NORIS_ID)!);
    expect(satz).toBe("Zinsen gibt es nur auf dem Top-Zinskonto, einem eigenen Konto. Zahle dort nichts ein.");
    expect(z).toContain("Das Top-Girokonto zahlt keine Zinsen aufs Guthaben.");
    expect(z).toContain(satz!);
    expect(abschnitt(c, H.zinsen.id).querySelector('a[href="/blog/girokonto-ohne-zinsen"]')).not.toBeNull();
    const e = nb(abschnitt(c, H.eroeffnen.id).textContent);
    expect(werte(NORIS_ID).ident).toBe("Video-Ident, Post-Ident");
    expect(e).toContain("Video-Ident oder Post-Ident");
    const s = abschnitt(c, H.sicher.id);
    const t = nb(s.textContent);
    expect(t).toContain("bis 100.000 € je Kunde gesichert");
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([NB_QUELLEN.sicherheit]);
  });

  // Elias SEO118-07: „noch mehr Muslimenkontext“. Zinsen meiden in seinem Wortlaut, Gelehrten-Urteil zugeschrieben und ohne Namen, kein eigenes Urteil.
  it("Muslime: Zins und Dispo als die zwei Stellen, Sofort-Dispo nicht beantragen, Debitkarte, Gelehrte zugeschrieben ohne Namen; die Norisbank ist nie eine islamische Bank", () => {
    const c = zeige();
    const s = abschnitt(c, H.muslime.id);
    const t = nb(s.textContent);
    expect(t).toContain("Als Muslim musst du Zinsen meiden, und beim Girokonto stecken sie an zwei Stellen: im Zins aufs Guthaben und im Dispo.");
    expect(t).toContain("Das Top-Girokonto zahlt keine Zinsen aufs Guthaben.");
    expect(t).toContain("Sofort-Dispo bis 500 €");
    expect(t).toContain("Die Mastercard ist eine Debitkarte");
    expect(werte(NORIS_ID).karteOhneKredit).toBe("gut");
    expect(t).toContain("Die Norisbank ist eine normale Bank. Gelehrte sagen, dass sich ein Girokonto bei einer normalen Bank schwer als haram bezeichnen lässt");
    expect(t).not.toMatch(/Hourani|Sheikh|Fatwa|ist halal|sind halal|erlaubt|verboten/);
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([NB_QUELLEN.girokonto, "/blog/islamische-bank-deutschland"]);
    expect(s.querySelector('a[href="/blog/islamische-bank-deutschland"]')!.textContent).toBe("Islamische Bank Deutschland");
    // der Gelehrte steht unten bei den Quellen, nicht im Text (SEO110-03)
    expect(nb(c.querySelector('[data-vorlage="quellen"]')!.textContent)).toContain("Sheikh Ibrahim Hourani");
    for (const e of c.querySelectorAll("p, li, td, th, figcaption")) {
      if (e.querySelector("p, li")) continue;
      for (const satz of nb(e.textContent).split(/(?<=[.!?])\s+/)) if (/islamisch\w* Bank/i.test(satz)) expect(satz, satz).not.toMatch(/Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse/);
    }
  });

  it("Alternativen: Platz 2 und 3 aus den Daten mit Partnerlink, KT Bank als islamische Bank mit Link auf ihre Seite, keine Bedingung verschwiegen", () => {
    const c = zeige();
    const s = abschnitt(c, H.alternativen.id);
    const t = nb(s.textContent);
    expect(t).toContain(`Auf Platz 2 und 3 meines Vergleichs folgen ${giroReihe[1].name}`);
    expect(t).toContain("Beide zahlen keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.");
    expect(t).toContain(`Bei ${OHNE_ZINS_UND_DISPO} der ${giroAnzahl} Konten in meinem Vergleich gibt es keine Guthabenzinsen und ab Start keinen Dispo.`);
    expect(t).toContain("Wenn du eine islamische Bank willst, ist das die KT Bank.");
    expect(s.querySelector('a[href="/blog/kt-bank-erfahrungen"]')!.textContent).toBe(KT_TITLE_TAG);
    expect([...s.querySelectorAll('a[rel~="sponsored"]')].map((a) => a.getAttribute("href"))).toEqual([giroReihe[1].link, giroReihe[2].link]);
    const saetze = [...c.querySelectorAll("p, li, td, th, h2, h3")].flatMap((e) => nb(e.textContent).split(/(?<=[.!?])\s+/));
    expect(saetze.filter(norisMitBedingung)).toEqual([]);
    expect(s.querySelector('[data-vorlage="aufruf-satz"] a')!.getAttribute("href")).toBe("/vergleich/girokonto");
  });

  it("FAQ: Note aus den Daten und Redaktionen, Filialen und Apple Pay nach den Daten, Abheben im Ausland aus den Feldern, keine Prämie", () => {
    const c = zeige();
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const f = nb(faq.textContent);
    const n = werte(NORIS_ID);
    expect(f).toContain("Ja. Die Norisbank GmbH sitzt in Bonn und ist ein Unternehmen der Deutsche Bank Gruppe");
    expect(f).toContain(`In meinem Girokonto-Vergleich hat die Norisbank die Note ${NORIS_NOTE} und Platz 1 von ${giroAnzahl}.`);
    expect(f).toContain("Finanzfluss gibt ihr 4,8 (sehr gut), Bankingcheck 4,7 von 5 (Stand 09.12.2026).");
    expect(n.filialen).toBe(false);
    expect(f).toContain("Nein. Die Norisbank hat keine eigenen Filialen.");
    expect(n.applePay).toBe(true);
    expect(f).toContain("Ja. Bei der Norisbank zahlst du mit Apple Pay und Google Pay.");
    expect(f).toContain(`kostet das Abheben im Euro-Ausland ${String(n.auslandAbheben).replace(/\s?€/, " €")}`);
    expect(f).toContain("Nach der Eröffnung räumt dir die Norisbank keinen Dispo ein.");
    expect(f).toContain("In meinem Vergleich führe ich bei der Norisbank keine Prämie.");
    for (const q of [NB_QUELLEN.startseite, NB_QUELLEN.sicherheit, NB_QUELLEN.bankingcheck, NB_QUELLEN.finanzfluss]) expect(faq.querySelector(`a[href="${q}"]`), q).not.toBeNull();
  });

  it("Service, Finanzfluss, Kontowechsel: Zahlen aus den Daten und Quellen, jede Kundenstimme mit Datum, kein Zitat", () => {
    const c = zeige();
    const n = werte(NORIS_ID);
    const sv = abschnitt(c, H.service.id);
    const tsv = nb(sv.textContent);
    expect(n.kundenservice).toBe("Telefon");
    expect(tsv).toContain("Du erreichst die Norisbank per Telefon");
    expect(tsv).toContain("für Service, Beratung und Support 4,7 von 5");
    for (const d of ["31.07.2026", "08.08.2026", "24.08.2026", "29.10.2026", "27.07.2026"]) expect(tsv).toContain(d);
    expect(tsv).not.toMatch(/„/);
    expect([...sv.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([NB_QUELLEN.finanzfluss, NB_QUELLEN.bankingcheck, NB_QUELLEN.finanztip]);
    const tff = nb(abschnitt(c, H.finanzfluss.id).textContent);
    expect(tff).toContain("auf Platz 1, mit der Note sehr gut (4,8). Die Liste umfasst 58 Produkte, Stand 1. Dezember 2026.");
    const tkw = nb(abschnitt(c, H.wechsel.id).textContent);
    for (const d of ["25.07.2026", "31.07.2026", "03.09.2026", "23.11.2026", "11.11.2026"]) expect(tkw).toContain(d);
    expect(tkw).not.toMatch(/„|Bonus|Prämie|4 ?%/);
  });

  it("Regeln: kein Trustpilot, keine Kritischen Anleger, kein „laut“, keine Ich-Erfahrung, kein Gedankenstrich, kein Prüf-Jargon, Länge 1.800 bis 2.800 Wörter", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Trustpilot|Kritische Anleger/i);
    expect(c.querySelector('a[href*="trustpilot"], a[href*="kritische-anleger"]')).toBeNull();
    expect(JSON.stringify([...document.head.querySelectorAll('script[type="application/ld+json"]')].map((x) => x.textContent))).not.toMatch(/trustpilot|kritische-anleger/i);
    expect(t).not.toMatch(/\blaut\b/i);
    expect(t).not.toMatch(/getestet|meine Erfahrung|meine Erfahrungen|ich habe das Konto|mein Konto bei der Norisbank|Ich habe kein Konto|Ich habe ein Konto/i);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt/);
    expect(t).not.toMatch(/[–—]/);
    expect(t).not.toMatch(/\b(im|in der) (Die besten Halal-Depots im Vergleich|Halal Girokonto Vergleich|Die |Der |Das )/);
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|Polster/i);
    expect(beitrag.replace("Gibt es bei der Norisbank eine Prämie für Neukunden?", "").replace("In meinem Vergleich führe ich bei der Norisbank keine Prämie.", "")).not.toMatch(/Prämie|Bonus|Willkommen/);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    const woerter = beitrag.split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1800);
    expect(woerter, `Wörter im Text: ${woerter}`).toBeLessThanOrEqual(2800);
  });

  it("Links: jedes Ziel steht in den Routen, jeder Partnerlink in partnerLinks.ts, Money Page im ersten Drittel, Bilder mit Alt-Text", () => {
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
    const erster = links.findIndex((a) => a.getAttribute("href") === "/vergleich/girokonto");
    expect(erster).toBeGreaterThanOrEqual(0);
    const gesamt = nb(text(c).textContent).length;
    const davor = nb(text(c).textContent.slice(0, text(c).textContent!.indexOf(links[erster].textContent!))).length;
    expect(davor / gesamt).toBeLessThan(0.34);
    const hrefs = new Set(links.map((a) => a.getAttribute("href")));
    for (const g of ["/blog/islamische-bank-deutschland", "/blog/girokonto-ohne-zinsen", "/blog/kt-bank-erfahrungen"]) expect(hrefs.has(g), g).toBe(true);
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
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
  });
});
