import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import type { ComponentType } from "react";
import { existsSync } from "fs";
import path from "path";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { giroAnzahl, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import RevolutAlternative, { BOX as BOX_REVOLUT, CONFIG as CONFIG_REVOLUT } from "./RevolutAlternative";
import N26Alternative, { BOX as BOX_N26, CONFIG as CONFIG_N26, tagesgeldSatz } from "./N26Alternative";
import SparkasseAlternative, { BOX as BOX_SPARKASSE, CONFIG as CONFIG_SPARKASSE, HASPA_AUSLAND, HASPA_KOSTEN } from "./SparkasseAlternative";
import { ANKER_BANKKONTO, KT_ID, alternativen, kontext, tabellenZeile, titelVon, titleTagVon, unterschiede, verglichenMit, type MarkeConfig, type Nebenwort } from "./kontoAlternative";

/** Liegt das Foto wirklich im Ordner public? (D11: ein Foto greift nur, wenn die Datei da ist.) */
const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../../public", src.replace(/^\//, "")));

/** Wie das Tor (tor.py, norm): klein, ß zu ss, alles außer Buchstaben und Ziffern zu Leerzeichen. */
const norm = (s: string) =>
  (s || "")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[^\wäöü]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const werte = (id: string) => girokontoAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;

type Fall = { name: string; Seite: ComponentType; config: MarkeConfig; box: Nebenwort[]; markeName: string; hauptwort: string; ahrefs: string[] };
const FAELLE: Fall[] = [
  { name: "Revolut", Seite: RevolutAlternative, config: CONFIG_REVOLUT, box: BOX_REVOLUT, markeName: "Revolut", hauptwort: "revolut alternative", ahrefs: [] },
  { name: "N26", Seite: N26Alternative, config: CONFIG_N26, box: BOX_N26, markeName: "N26", hauptwort: "n26 alternative", ahrefs: ["n26 zinsen", "n26 kosten", "n26 gebühren"] },
  { name: "Sparkasse", Seite: SparkasseAlternative, config: CONFIG_SPARKASSE, box: BOX_SPARKASSE, markeName: "Hamburger Sparkasse", hauptwort: "sparkasse alternative", ahrefs: ["alternative zur sparkasse"] },
];

/** Die erwartete Liste: KT Bank, dann die sechs vordersten Konten des Vergleichs ohne die Marke (SEO103-8). */
const erwartet = (datenId: string) => [KT_ID, ...giroReihe.filter((a) => a.id !== datenId && a.id !== KT_ID).slice(0, 6).map((a) => a.id)];
const NAMEN: Record<string, string> = {
  "kt-bank-girokonto": "KT Bank",
  "norisbank-top-girokonto": "Norisbank",
  "bbbank-bettersmart": "BBBank",
  "consorsbank-girokonto": "Consorsbank",
  "trade-republic-girokonto": "Trade Republic",
  "dkb-girokonto": "DKB",
  "revolut-standard": "Revolut",
  "n26-standard": "N26",
  "meine-bank-mein-girokonto": "meine Bank",
};

describe("Daten tragen die Sätze der drei Alternativen-Seiten", () => {
  it("Revolut: keine Girocard, Bargeld einzahlen nicht möglich, 5 Abhebungen bis 200 €, Kontoführung 0 €, kein Überziehungsdienst, Platz 6", () => {
    const r = werte("revolut-standard");
    expect(r.girocard).toBe("keine Girocard");
    expect(r.bargeldEinzahlen).toBe("nicht möglich");
    expect(r.abhebungen).toBe("5 (max. 200€)");
    expect(r.kontofuehrung).toBe("0 €");
    expect(r.debitkarte).toBe("Mastercard, 0€");
    expect(r.zinsfreiAbStart).toBe("gut");
    expect(r.keinDispoAbStart).toBe("gut");
    expect(r.karteOhneKredit).toBe("gut");
    expect(r.applePay).toBe(true);
    expect([r.auslandAbheben, r.auslandFremdAbheben, r.auslandFremdZahlen]).toEqual(["0 €", "0 €", "0 €"]);
    expect(giroReihe.findIndex((a) => a.id === "revolut-standard") + 1).toBe(6);
    const q = (girokontoAnzeige.find((a) => a.id === "revolut-standard") as unknown as { quellen: Record<string, { hinweis: string }> }).quellen;
    expect(q.keinDispoAbStart.hinweis).toContain("keinen Überziehungsdienst");
    expect(zinsHinweis("girokonto", girokontoAnzeige.find((a) => a.id === "revolut-standard")!)).toBe(
      "Auf dein Guthaben im Hauptkonto zahlt Revolut keine Zinsen. Zinsen gibt es nur im Tagesgeldkonto: Zahle dort nichts ein.",
    );
  });

  it("N26: keine Girocard, Einzahlen 1,5 % bei Handelspartnern, 3 Abhebungen, Ausland 2 € und 1,7 %, Fremdwährung zahlen 0 €, Tagesgeld 0,25 % für Standard, Platz 8", () => {
    const n = werte("n26-standard");
    expect(n.girocard).toBe("keine Girocard");
    expect(n.bargeldEinzahlen).toBe("1,5% Gebühr bei teilnehmenden Handelspartnern");
    expect(n.abhebungen).toBe("3");
    expect(n.kontofuehrung).toBe("0 €");
    expect(n.auslandAbheben).toBe("2 €");
    expect(n.auslandFremdAbheben).toBe("1,7 %");
    expect(n.auslandFremdZahlen).toBe("0 €");
    expect(n.zinsfreiAbStart).toBe("gut");
    expect(n.keinDispoAbStart).toBe("gut");
    expect(giroReihe.findIndex((a) => a.id === "n26-standard") + 1).toBe(8);
    expect(tagesgeldSatz()).toBe("0,25 %");
    expect(zinsHinweis("girokonto", girokontoAnzeige.find((a) => a.id === "n26-standard")!)).toBe(
      "Zinsen gibt es nur auf dem Tagesgeldkonto, das du in der App eigens eröffnen müsstest. Eröffne es nicht.",
    );
  });

  it("Sparkasse: nur die Hamburger Sparkasse steht in den Daten (Platz 36), HaspaJoker 9,95 €, Girocard und Mastercard 0 €, Ausland 1 % mindestens 4,95 €", () => {
    expect(girokontoAnzeige.filter((a) => /sparkasse/i.test(`${a.id} ${a.name}`)).map((a) => a.id)).toEqual(["hamburger-sparkasse-haspajoker"]);
    const h = werte("hamburger-sparkasse-haspajoker");
    expect(h.kontofuehrung).toBe("9,95 €");
    expect(h.girocard).toBe("0€");
    expect(h.debitkarte).toBe("Mastercard, 0€");
    expect(h.abhebungen).toBe("Unbegrenzt");
    expect(h.bargeldEinzahlen).toBe("möglich");
    expect(h.applePay).toBe(true);
    expect(h.zinsfreiAbStart).toBe("gut");
    expect(h.keinDispoAbStart).toBe("teils");
    expect(h.karteOhneKredit).toBe("gut");
    expect(giroReihe.findIndex((a) => a.id === "hamburger-sparkasse-haspajoker") + 1).toBe(36);
    expect(HASPA_KOSTEN).toBe("9,95 €");
    expect(HASPA_AUSLAND).toBe("1 %, mindestens 4,95 €");
    const q = (girokontoAnzeige.find((a) => a.id === "hamburger-sparkasse-haspajoker") as unknown as { quellen: Record<string, { hinweis: string }> }).quellen;
    expect(q.zinsfreiAbStart.hinweis).toContain("keine Guthabenverzinsung");
    expect(q.keinDispoAbStart.hinweis).toContain("Überziehungspuffer");
    expect(q.keinDispoAbStart.hinweis).toContain("Überziehungssperre");
  });

  it("Bargeld einzahlen in kurzen Worten: „nicht möglich“ und „möglich“ stehen so in den Daten, die Gebühr bei DKB und N26 auch", () => {
    for (const id of ["consorsbank-girokonto", "trade-republic-girokonto", "meine-bank-mein-girokonto", "revolut-standard", KT_ID]) expect(werte(id).bargeldEinzahlen, id).toBe("nicht möglich");
    expect(tabellenZeile("dkb-girokonto").einzahlen).toBe("1,5 % per Cash im Shop");
    expect(String(werte("dkb-girokonto").bargeldEinzahlen)).toContain("1,5%");
    expect(String(werte("n26-standard").bargeldEinzahlen)).toContain("1,5%");
    expect(String(werte("norisbank-top-girokonto").bargeldEinzahlen)).toMatch(/Kostenlos an Geldautomaten der Deutschen Bank/);
    expect(String(werte("bbbank-bettersmart").bargeldEinzahlen)).toMatch(/Kostenlose Bargeldeinzahlungen nur bei BBBank Filialen/);
  });

  it("Kosten der Einträge stimmen mit der Kontoführung der Daten, Girocard der DKB 0,99 €, meine Bank Ausland 1 % mindestens 4 €", () => {
    expect(werte("norisbank-top-girokonto").kontofuehrung).toBe("0 € ab 500 € Geldeingang oder unter 30, sonst 3,90 €");
    expect(werte("bbbank-bettersmart").kontofuehrung).toBe("0 € unter 30 oder ab 1.000 € Geldeingang, jeweils mit e-Postfach, sonst 4,95 €");
    expect(werte("consorsbank-girokonto").kontofuehrung).toBe("0 € ab 700 € Geldeingang oder unter 31, sonst 4 €");
    expect(werte("dkb-girokonto").kontofuehrung).toBe("0 € ab 700 € Geldeingang oder unter 28, sonst 4,50 €");
    expect(werte("dkb-girokonto").girocard).toBe("0,99€");
    for (const id of ["trade-republic-girokonto", "meine-bank-mein-girokonto", "revolut-standard", "n26-standard", KT_ID]) expect(werte(id).kontofuehrung, id).toBe("0 €");
    expect(werte("meine-bank-mein-girokonto").auslandAbheben).toBe("1 % (min. 4 €)");
    expect(werte("meine-bank-mein-girokonto").girocard).toBe("0€");
    expect(werte("bbbank-bettersmart").filialen).toBe(true);
  });

  it("alle Konten der Liste sind ohne Zinsen nutzbar und ohne Dispo ab Start (gut), sonst stünde „sie alle“ nicht im Einstieg", () => {
    for (const f of FAELLE) {
      for (const id of erwartet(f.config.datenId)) {
        expect(werte(id).zinsfreiAbStart, `${f.name}: ${id}`).toBe("gut");
        expect(werte(id).keinDispoAbStart, `${f.name}: ${id}`).toBe("gut");
      }
    }
  });
});

describe.each(FAELLE)("/blog/$config.slug", ({ name, Seite, config, box, markeName, hauptwort, ahrefs }) => {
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
      <MemoryRouter initialEntries={[config.pfad]}>
        <Seite />
      </MemoryRouter>,
    ).container;
  const k = kontext(config);
  const TITEL = titelVon(config, k.n);
  const NAMEN_LISTE = erwartet(config.datenId).map((id) => NAMEN[id]);
  const IDS = ["kt-bank", "norisbank", "bbbank", "consorsbank", "trade-republic", "dkb", ""];

  it("Titel: „<Marke> Alternative: N Konten für Muslime, die ich 2026 verglichen und gerankt habe“ (SEO106 K-Titel), Title-Tag unter 60 Zeichen, Meta 150 bis 160, Hauptwort und Adresse wie die Karte", () => {
    const c = zeige();
    // SEO103 Nacht Schritt 2 (titel-korrektur.tsv, Karte E): „verglichen“ statt „getestet“, bis Elias Frage F1 beantwortet hat
    expect(TITEL).toBe(`${config.name} Alternative: ${k.n} Konten für Muslime, die ich 2026 verglichen und gerankt habe`);
    const TITLE_TAG = titleTagVon(config, k.n);
    expect(TITLE_TAG).toBe(`${config.name} Alternative 2026: Top ${k.n} Konten für Muslime`);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(norm(TITLE_TAG).startsWith(norm(hauptwort))).toBe(true);
    expect(TITEL).not.toMatch(/getestet/i);
    expect(norm(config.pfad.replace("/blog/", "")).replace(/ /g, "")).toBe(norm(hauptwort).replace(/ /g, ""));
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    const meta = config.meta(k);
    expect(meta.length).toBeGreaterThanOrEqual(150);
    expect(meta.length).toBeLessThanOrEqual(160);
    expect(norm(meta).startsWith(norm(hauptwort))).toBe(true);
    expect(`${TITEL} ${meta} ${c.textContent}`.replace(TITEL, "")).not.toMatch(/getestet/i);
    expect(`${TITEL} ${meta}`).not.toMatch(/\bBeleg|eingeordnet|\d+\s+\w+\s+im\s+(Überblick|Vergleich)/i);
    // SEO103-04: Rubrik über dem Titel wie „Website Creation“ bei Base44, eckig, im Pfad als zweite Stufe
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Bankkonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Bankkonto");
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 03\.12\.2026.*Aktualisiert 04\.12\.2026/);
    // SEO104 (Elias SEO103-04/-05/-06/-10): Alternativen-Bild, EIN Querformat-Bild aus einer Datei (die Marke groß, darunter Alternativen und eine Reihe Logos), keine große Zahl, kein Podest; Teilen-Bild dasselbe
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.querySelector('[data-vorlage="titelbild-zahl"]')).toBeNull();
    expect(kopf.querySelector('[data-vorlage="titelbild-startseiten"]')).toBeNull();
    const bild = kopf.querySelector('[data-vorlage="titelbild-foto"]')!;
    expect(bild.getAttribute("src")).toBe(config.titelbild.src);
    expect(bild.getAttribute("src")).toBe(`/bilder/blog/${config.slug}/titelbild.jpg`);
    expect(bild.getAttribute("alt")).toMatch(new RegExp(`^${config.name} groß, darunter Alternativen`));
    expect(bild.closest('[data-vorlage="titelbild-rahmen"]')!.className).toContain("px-5");
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe(`https://finanzmuslim.com${config.titelbild.src}`);
  });

  it("Kannibalisierung: weder „bestes Konto“ noch „bestes Bankkonto“ im Titel, in den Überschriften und in der Box; die Marke steht in Titel, H2, Tabelle und Fragen", () => {
    const c = zeige();
    const ueberschriften = [...c.querySelectorAll("h1, h2, h3")].map((h) => h.textContent ?? "");
    for (const t of [TITEL, config.meta(k), ...ueberschriften, ...box.map((b) => b.wort)]) expect(t).not.toMatch(/bestes\s+(bank)?konto/i);
    expect(TITEL).toContain(config.name);
    expect(c.querySelector("h2#warum-wechseln")!.textContent).toBe(config.h2Warum);
    expect(config.h2Warum).toMatch(/^Warum Leute von .* wechseln$/);
    expect(c.querySelector("h2#auf-einen-blick")!.textContent).toBe(config.h2Ueberblick);
    const erste = c.querySelector("table tbody tr")!;
    expect(erste.querySelector("th, td")!.textContent).toBe(config.tabellenName);
    expect(erste.querySelector("[data-marke-zeile]")).toBeTruthy();
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent ?? "");
    expect(fragen.filter((f) => new RegExp(config.name, "i").test(f)).length).toBeGreaterThanOrEqual(5);
  });

  it("Liste, Tabelle, H3 und Kurzliste: KT Bank an 01, danach die sechs vordersten Konten ohne die Marke, die Marke steht nur in der ersten Tabellenzeile", () => {
    const c = zeige();
    expect(alternativen(config.datenId).map((x) => x.datenId)).toEqual(erwartet(config.datenId));
    expect(erwartet(config.datenId).length).toBe(7);
    expect(NAMEN_LISTE).not.toContain(markeName);
    const liste = [...c.querySelectorAll('ol[data-liste="nummeriert"] li')].map((l) => l.textContent);
    expect(liste).toEqual(NAMEN_LISTE);
    const tabelle = [...c.querySelectorAll("table tbody tr")].map((r) => r.querySelector("th, td")!.textContent);
    expect(tabelle).toEqual([config.tabellenName, ...NAMEN_LISTE]);
    const h3 = [...c.querySelectorAll("article h3")].map((h) => h.textContent);
    expect(h3).toEqual(NAMEN_LISTE.map((n, i) => `${String(i + 1).padStart(2, "0")}. ${n}`));
    const kurz = [...c.querySelectorAll('ul[data-liste="kurz-ueberblick"] li a')].map((a) => a.textContent);
    expect(kurz).toEqual(NAMEN_LISTE.map((n) => `${n}:`));
    for (const li of c.querySelectorAll('ul[data-liste="kurz-ueberblick"] li')) expect(li.textContent).toMatch(/: Platz \d+, am besten für /);
    erwartet(config.datenId).forEach((id, i) => {
      const platz = giroReihe.findIndex((a) => a.id === id) + 1;
      expect(platz, id).toBeGreaterThan(0);
      expect(c.querySelectorAll('ul[data-liste="kurz-ueberblick"] li')[i].textContent, id).toContain(`Platz ${platz},`);
    });
    // Spalten und Zellen aus den Daten
    const tz = [...c.querySelectorAll("table tbody tr")].map((r) => [...r.querySelectorAll("td")].map((td) => (td.textContent ?? "").replace(/\u00a0/g, " ")));
    const ids = [config.datenId, ...erwartet(config.datenId)];
    ids.forEach((id, i) => {
      const w = werte(id);
      expect(tz[i].length).toBe(5);
      expect(tz[i][4], id).toBe(w.applePay === true ? "ja" : "nein");
      expect(tz[i][3].startsWith("nicht möglich"), id).toBe(w.bargeldEinzahlen === "nicht möglich");
      expect(tz[i][0].startsWith("0 €"), id).toBe(String(w.kontofuehrung).startsWith("0"));
    });
    expect(tz[0][0]).toBe(`${werte(config.datenId).kontofuehrung}`.replace(/\u00a0/g, " ").startsWith("0") ? "0 €" : werte(config.datenId).kontofuehrung);
    const kopf = [...c.querySelectorAll("table thead th")].map((th) => th.textContent ?? "");
    expect(kopf.slice(1)).toEqual(["Kontoführung¹", "Karte¹", "Bargeld abheben", "Bargeld einzahlen", "Apple Pay, Google Pay"]);
    const tab = c.querySelector("table")!.closest("figure")!;
    expect(tab.textContent).toContain("¹ Preise im Monat.");
    expect(tab.querySelector("div")!.className).toContain("overflow-x-auto");
  });

  it("Fotos: nur Dateien aus public, in der Reihenfolge der Liste, Trade Republic mit dem Foto aus dem Versus, kein Foto bei Konten ohne Datei, ohne Unterzeile", () => {
    const c = zeige();
    const bilder = [...c.querySelectorAll("article img")].map((b) => b.getAttribute("src"));
    const soll: Record<string, string> = {
      "kt-bank": "/blog/islamische-bank/kt-bank.jpg",
      norisbank: "/blog/islamische-bank/norisbank-ohne-zins.jpg",
      bbbank: "/blog/islamische-bank/bbbank-girokonto.jpg",
      consorsbank: "/blog/islamische-bank/consorsbank.jpg",
      "trade-republic": "/blog/versus/trade-republic-startseite.jpg",
      dkb: "/blog/islamische-bank/dkb-girokonto.jpg",
      revolut: "/blog/islamische-bank/revolut-girokonto.jpg",
    };
    const schluessel = k.konten.map((x) => x.id);
    expect(bilder).toEqual(schluessel.filter((s) => soll[s] && dateiDa(soll[s])).map((s) => soll[s]));
    for (const s of schluessel.filter((x) => !soll[x])) expect(c.querySelector(`article#${s} img`)).toBeNull();
    expect(c.querySelectorAll("article figcaption").length).toBe(0);
    for (const img of c.querySelectorAll("article img")) {
      expect(img.getAttribute("alt")!.length).toBeGreaterThan(20);
      expect(img.className).toContain("rounded-[16px]");
    }
    expect(IDS.length).toBe(7);
  });

  it("Einträge: „Am besten für“, drei Punkte, „Kosten“, kein Halal-Urteil an einer Bank, höchstens sechs Absätze, Satz zur Marke aus den Daten", () => {
    const c = zeige();
    const artikel = [...c.querySelectorAll("article")];
    expect(artikel.length).toBe(7);
    for (const a of artikel) {
      const t = a.textContent ?? "";
      expect(t).toMatch(/Am besten für:/);
      expect(t).not.toMatch(/Passt zu:/);
      expect(t).toMatch(/Kosten:/);
      expect(a.querySelectorAll("ul li").length).toBe(3);
      expect(a.querySelectorAll(":scope > div:first-of-type > p").length).toBeLessThanOrEqual(7);
      expect(t).not.toMatch(/halal|haram|scharia|shariah/i);
    }
    expect(c.querySelector("table")!.textContent).not.toMatch(/halal|haram/i);
    // Der Satz „Verglichen mit …“ nennt nur Unterschiede, die die Daten tragen
    for (const x of k.konten) {
      const u = unterschiede(config.datenId, config.klammerName, x.datenId);
      const text = (c.querySelector(`article#${x.id}`)!.textContent ?? "").replace(/\u00a0/g, " ");
      const absatz = verglichenMit(config.datenId, config.klammerName, config.vergleichName, x.datenId);
      expect(absatz, x.id).not.toBeNull();
      expect(text, x.id).toContain((absatz ?? "").replace(/\u00a0/g, " "));
      // gekürzt auf rund 230 Zeichen, die Reihenfolge der Unterschiede bleibt
      if (u.length > 0) expect(absatz, x.id).toContain(`im Vergleich zu ${config.vergleichName}: ${u[0]}`);
      for (const p of u) expect(p.length).toBeLessThan(140);
    }
  });

  it("Unterschiede zur Marke: jede Zahl und jedes Wort steht in den Daten der Marke oder des Kontos", () => {
    for (const x of k.konten) {
      for (const p of unterschiede(config.datenId, config.klammerName, x.datenId)) {
        if (/^Girocard für/.test(p)) {
          expect(String(werte(config.datenId).girocard)).toBe("keine Girocard");
          expect(String(werte(x.datenId).girocard)).toMatch(/^\d/);
        }
        if (/^Abheben unbegrenzt/.test(p)) {
          expect(werte(x.datenId).abhebungen).toBe("Unbegrenzt");
          expect(werte(config.datenId).abhebungen).not.toBe("Unbegrenzt");
        }
        if (/^Kontoführung 0 €/.test(p)) {
          expect(werte(x.datenId).kontofuehrung).toBe("0 €");
          expect(p.replace(/\u00a0/g, " ")).toContain(String(werte(config.datenId).kontofuehrung).replace(/\s?€/, " €"));
        }
        if (/^im Ausland kosten/.test(p)) for (const f of ["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"]) expect(String(werte(x.datenId)[f])).toMatch(/^0\s*[€%]$/);
        if (/^Bargeld einzahlen/.test(p)) expect(String(werte(x.datenId).bargeldEinzahlen)).not.toBe("nicht möglich");
      }
    }
  });

  it("nur die KT Bank heißt „islamische Bank“, kein anderes Konto (R10)", () => {
    const c = zeige();
    for (const absatz of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li, [data-vorlage="fragen-offen"] h3')) {
      const t = absatz.textContent ?? "";
      if (!/islamisch(?:e|en|er) Bank/.test(t)) continue;
      // Die gesuchte Marke selbst darf in der Frage stehen („Gibt es eine Revolut Alternative bei einer islamischen Bank?“), sie ist kein Konto der Liste.
      const rest = t.replace(/die KT Bank/g, "").replace(/KT Bank/g, "").replace(new RegExp(config.name, "g"), "");
      expect(rest, t).not.toMatch(/Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|meine Bank|Sparkasse/);
    }
    expect(c.querySelector("article#norisbank")!.textContent).not.toMatch(/islamisch/i);
    expect(c.textContent).not.toMatch(/Gelehrte[rn]? (sagen|urteilen)|ist halal\./);
  });

  it("Aufrufe: Top 3 nach dem Einstieg, Selbsttest unter der Tabelle, Nr. 1 nach der Liste, ein Satz nach der BBBank, kein Google-Kasten, Karte rechts und Schluss führen zur Norisbank", () => {
    const c = zeige();
    const erste = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(erste.querySelector("strong")!.textContent).toBe("Willst du gleich die Top 3 Bankkonten für Muslime sehen? Zu den Top 3 →");
    expect(erste.querySelector('a[href="/vergleich/girokonto"]')!.textContent).toBe("Zu den Top 3 →");
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].textContent).toContain(`Die besten 3 Konten für Muslime aus ${giroAnzahl}`);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(bloecke[0].querySelector('a[href="/vorlagen/girokonto-bonus"]')!.textContent).toBe("Zeig mir den Vergleich");
    expect(bloecke[1].textContent).toContain(selbsttestTitel("konto", giroAnzahl));
    const test = bloecke[1].querySelector('a[href="/check?art=konto"]')!;
    expect(test.textContent).toBe(SELBSTTEST_TEXT);
    expect(bloecke[1].textContent).not.toContain("60 Sekunden");
    expect(bloecke[2].textContent).toContain(`Platz 1 von ${giroAnzahl} Konten: ${giroReihe[0].name}`);
    expect(bloecke[2].textContent).toContain("Ohne Zinsen, ohne Dispo.");
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe("/out/norisbank");
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    expect(c.querySelectorAll('a[href*="google.com/preferences/source"]').length).toBe(0);
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(folgt(erste, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector("#auf-einen-blick")!)).toBe(true);
    expect(folgt(c.querySelector("table")!, bloecke[1])).toBe(true);
    expect(folgt(bloecke[1], c.querySelector("#warum-wechseln")!)).toBe(true);
    expect(folgt(c.querySelector(`article#${k.konten[k.konten.length - 1].id}`)!, bloecke[2])).toBe(true);
    expect(folgt(bloecke[2], c.querySelector("#so-haben-wir-verglichen")!)).toBe(true);
    const saetze = [...c.querySelectorAll('[data-vorlage="beitragstext"] p[data-vorlage="aufruf-satz"]')];
    expect(saetze.length).toBe(1);
    expect(saetze[0].textContent).toBe(`Willst du alle ${giroAnzahl} Konten nebeneinander sehen? ${ANKER_BANKKONTO} →`);
    expect(folgt(c.querySelector("article#bbbank")!, saetze[0])).toBe(true);
    expect(folgt(saetze[0], c.querySelector("article#consorsbank")!)).toBe(true);
    // Karte rechts und Schluss: kurzer Knopf zur Nr. 1
    const karte = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(c.querySelectorAll('[data-vorlage="aufruf-rechts"]').length).toBe(1);
    expect(karte.className).toContain("sticky");
    for (const a of [karte.querySelector("a")!, schluss.querySelector("a")!]) {
      expect(a.getAttribute("href")).toBe("/out/norisbank");
      expect(a.getAttribute("rel")).toBe("sponsored nofollow");
      expect(a.textContent).toBe("Ich möchte starten");
    }
    expect(schluss.textContent).toContain("Ein Bankkonto für Muslime, ohne Zinsen und ohne Dispo");
    expect(c.textContent).not.toMatch(/Das beste Bankkonto/);
    expect(c.querySelector('[data-etikett="werbung"]')).toBeNull();
    // höchstens 5 Aufrufe (aside mit Link nach /out oder /vergleich/check) im Artikel
    const asides = [...c.querySelectorAll("aside")].filter((a) => a.querySelector('a[href^="/out/"], a[href^="/vergleich"], a[href^="/check"]'));
    expect(asides.length).toBeLessThanOrEqual(5);
    for (const a of c.querySelectorAll("aside a")) expect(a.textContent).not.toContain("*");
    const hinweise = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweise.length).toBe(1);
    expect(hinweise[0].nextElementSibling!.contains(c.querySelector("#haeufige-fragen"))).toBe(true);
  });

  it("Abschnitte in der Ordnung des Auftrags: Überblick, Warum wechseln, Liste, So haben wir verglichen, Häufige Fragen; kein Autorkasten", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([config.h2Ueberblick, config.h2Warum, config.h2Liste(k.n), "So haben wir verglichen", "Häufige Fragen"]);
    expect(c.querySelector('[data-vorlage="autor-kasten"], [data-vorlage="autorkasten"]')).toBeNull();
    expect(c.querySelectorAll('[data-vorlage="fragen-offen"] h3').length).toBe(8);
    expect(c.querySelector("details")).toBeNull();
    expect(c.querySelector("h3#vergleichstabelle")!.textContent).toBe(config.h3Tabelle);
  });

  it("Schema: genau ein @graph, BlogPosting.headline gleich H1, ItemList in der Reihenfolge, FAQPage mit acht Fragen, BreadcrumbList „Blog“ und Titel", () => {
    zeige();
    const skripte = [...document.head.querySelectorAll('script[type="application/ld+json"]')];
    expect(skripte.length).toBe(1);
    const knoten = skripte.flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((x) => x["@graph"] ?? [x]);
    });
    const typ = (t: string) => knoten.find((x) => x["@type"] === t);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(typ("ItemList").itemListElement.map((e: { name: string }) => e.name)).toEqual(NAMEN_LISTE);
    expect(typ("ItemList").itemListOrder).not.toMatch(/Ascending/);
    expect(typ("FAQPage").mainEntity.length).toBe(8);
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
    expect(JSON.stringify(knoten)).not.toMatch(/Girokont/i);
  });

  it("Nebenwörter der Karte: Box mit 12 bis 20 Wörtern, jedes an seinem Platz (wie das Tor), markengebunden, Muslim-Wörter, Ahrefs-Wörter mit Volumen", () => {
    const c = zeige();
    expect(box.length).toBeGreaterThanOrEqual(12);
    expect(box.length).toBeLessThanOrEqual(20);
    expect(new Set(box.map((b) => b.wort)).size).toBe(box.length);
    expect(box.map((b) => b.wort)).not.toContain(hauptwort);
    const h2 = [...c.querySelectorAll("h2")].map((h) => norm(h.textContent ?? ""));
    const h3 = [...c.querySelectorAll("h3")].map((h) => norm(h.textContent ?? ""));
    const faq = [...c.querySelectorAll("#haeufige-fragen ~ div h3, #haeufige-fragen + div h3, [data-vorlage='fragen-offen'] h3")].map((h) => norm(h.textContent ?? ""));
    const tabellen = norm([...c.querySelectorAll("table")].map((t) => t.textContent).join(" "));
    const alles = norm(c.textContent ?? "");
    for (const b of box) {
      const w = norm(b.wort);
      const orte = { h2, h3, faq } as Record<string, string[]>;
      const da = b.platz in orte ? orte[b.platz].some((t) => t.includes(w)) : b.platz === "tabelle" ? tabellen.includes(w) : alles.includes(w);
      expect(da, `${b.wort} steht nicht in ${b.platz}`).toBe(true);
      expect(norm(b.wortlaut).length).toBeGreaterThan(3);
      if (b.quelle === "ahrefs") expect(b.volumen, b.wort).toBeGreaterThan(0);
      else expect(b.volumen, b.wort).toBe(0);
      // markengebunden: das Wort nennt die Marke
      expect(w, b.wort).toMatch(/revolut|n26|sparkasse/);
    }
    for (const a of ahrefs) expect(box.find((b) => b.wort === a)?.quelle, a).toBe("ahrefs");
    const muslim = box.filter((b) => /halal|zinsen|dispo|überziehung|tagesgeld/.test(b.wort));
    expect(muslim.length).toBeGreaterThanOrEqual(5);
    // kein Wort der anderen beiden Seiten
    const andere = [BOX_REVOLUT, BOX_N26, BOX_SPARKASSE].filter((x) => x !== box).flat();
    for (const b of box) expect(andere.map((x) => x.wort), b.wort).not.toContain(b.wort);
  });

  it("Text: kein Gedankenstrich, kein „Polster“, nach „Prophet“ ﷺ, kein „der beste ETF“, kein Girokonto (außer in der Stimme des Lesers), kein „Test“-Wort, kein Kleingedrucktes im Fließtext", () => {
    const c = zeige();
    const ohneStimme = c.cloneNode(true) as HTMLElement;
    ohneStimme.querySelectorAll("[data-leser-stimme]").forEach((s) => s.remove());
    const text = (ohneStimme.textContent ?? "").replace(/\u00a0/g, " ");
    expect(text).not.toMatch(/ [–—] /);
    expect(text).not.toMatch(/Polster/i);
    expect(text).not.toMatch(/\bProphet(en|s)?\b(?!\s*ﷺ)/);
    expect(text).not.toMatch(/der beste (halal[- ]?)?etf/i);
    expect(text).not.toMatch(/Girokont/i);
    expect(text).not.toMatch(/getestet|ich habe .* getestet/i);
    const ohneTabelle = ohneStimme.cloneNode(true) as HTMLElement;
    ohneTabelle.querySelectorAll("table").forEach((t) => t.remove());
    const fliess = (ohneTabelle.textContent ?? "").replace(/\u00a0/g, " ");
    expect(fliess).not.toMatch(/sonst \d|\bab [\d.]+ ?€|geordnet nach/i);
    // Leser-Stimme: wörtlich, in Anführungszeichen, als Stimme gekennzeichnet; Zitat nur bei N26 und Sparkasse
    const stimmen = [...c.querySelectorAll("[data-leser-stimme]")].map((s) => s.textContent);
    if (name === "N26") expect(stimmen).toEqual(["„Bei N26 gibts 0,25% Zinsen, kann man die abwählen?“"]);
    if (name === "Sparkasse") expect(stimmen).toEqual(["„Bei meinem Girokonto ziehen die auch immer 8€ ab.“"]);
    if (name === "Revolut") expect(stimmen).toEqual([]);
    for (const s of c.querySelectorAll("[data-leser-stimme]")) expect(s.closest("p")!.textContent).toMatch(/Ein Leser schreibt uns:/);
  });

  it("O1: jeder Absatz und jeder Listenpunkt im Text hat höchstens 240 Zeichen, kein Absatz steht in zwei Einträgen, kein Satz zum Dispo doppelt", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li, [data-vorlage="fragen-offen"] p')) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 50)}`);
    }
    expect(zuLang).toEqual([]);
    const artikel = [...c.querySelectorAll("article")];
    const absaetze = artikel.flatMap((a) => [...a.querySelectorAll("p")].map((p) => (p.textContent ?? "").trim()).filter((t) => !/^(Am besten für:|Das Wichtigste:|Kosten:)/.test(t)));
    expect(new Set(absaetze).size).toBe(absaetze.length);
    const saetze = artikel.flatMap((a) => (a.textContent ?? "").replace(/\u00a0/g, " ").split(/(?<=[.!?])\s+/).filter((x) => /Dispo/.test(x)));
    expect(new Set(saetze).size).toBe(saetze.length);
  });

  it("Links: vor dem ersten Partnerlink keine Links auf /blog, /vorlagen, /freebies, /guides; ein Link auf die Money Page im Text; Ankertext des Vergleichs; Schwesterseiten verlinkt", () => {
    const c = zeige();
    const html = c.querySelector('[data-vorlage="beitragstext"]')!.innerHTML;
    const hrefs = [...html.matchAll(/href="([^"#][^"]*)"/g)].map((m) => ({ pos: m.index ?? 0, url: m[1] }));
    const ersteOut = hrefs.find((h) => h.url.startsWith("/out/"))!;
    expect(ersteOut).toBeTruthy();
    for (const h of hrefs.filter((x) => x.pos < ersteOut.pos)) expect(h.url, h.url).not.toMatch(/^\/(blog\/|wissen|vorlagen(?!\/girokonto-bonus$)|freebies|gratis|guides)/);
    expect(hrefs.some((h) => h.url === "/vergleich/girokonto")).toBe(true);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (const a of text.querySelectorAll('a[href="/vergleich/girokonto"]')) {
      if (a.closest('[data-vorlage="aufruf-block"]')) continue;
      expect(["Zu den Top 3 →", ANKER_BANKKONTO, `${ANKER_BANKKONTO} →`]).toContain(a.textContent);
    }
    expect(text.querySelector('a[href="/blog/bestes-bankkonto-fuer-muslime"]')!.textContent).toBe("Bankkonten für Muslime im Überblick");
    if (name !== "Revolut") expect(text.querySelector('a[href="/blog/revolut-alternative"]')).toBeTruthy();
    if (name !== "N26") expect(text.querySelector('a[href="/blog/n26-alternative"]')).toBeTruthy();
    expect(text.querySelector(`a[href="${config.pfad}"]`)).toBeNull();
  });

  it("Fragen: Marke in der Frage, Halal-Antwort nur aus Zins-, Dispo- und Karten-Sätzen der Daten, Antworten ohne Urteil über die Bank", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')];
    const halal = h3.find((h) => /halal/.test(h.textContent ?? "") && /^Ist /.test(h.textContent ?? ""))!;
    const antwort = (halal.nextElementSibling!.textContent ?? "").replace(/\u00a0/g, " ");
    expect(antwort).toContain("Drei Dinge prüfst du bei jedem Konto: ob dein Guthaben Zinsen bringt, ob dir ein Dispo eingeräumt wird und ob die Karte ohne Kredit kommt.");
    expect(antwort).not.toContain("Ob ein Konto halal ist");
    expect(antwort).toContain("Die Standardkarte kommt ohne Kreditrahmen.");
    expect(antwort).not.toMatch(/\bist halal\b|\bist haram\b|erlaubt|verboten/i);
    const kt = h3.find((h) => /islamischen Bank/.test(h.textContent ?? ""))!;
    expect(kt.nextElementSibling!.textContent).toContain("Die KT Bank nennt sich die erste Bank in Deutschland");
    expect(kt.nextElementSibling!.textContent).not.toMatch(/halal|haram/i);
  });

  it("Zahlen aus den Daten: Platz der Marke, Zahl der Konten, Anzahl der Alternativen", () => {
    const c = zeige();
    const platz = giroReihe.findIndex((a) => a.id === config.datenId) + 1;
    expect(k.platz).toBe(platz);
    expect(c.textContent).toContain(`Platz ${platz} von ${giroAnzahl}`);
    expect(c.textContent).toContain(`aus ${giroAnzahl}`);
    expect(c.textContent).toContain(`Welches der ${giroAnzahl} Konten passt zu dir?`);
    expect(c.textContent).toContain(`alle ${giroAnzahl} Konten nebeneinander`);
    expect(k.n).toBe(7);
    expect(c.querySelector("h2#die-alternativen")!.textContent).toBe(config.h2Liste(k.n));
    expect(c.querySelector("h2#die-alternativen")!.textContent).toContain(String(k.n));
  });
});

describe("Besonderheiten der Marken", () => {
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
  const seite = (S: ComponentType, pfad: string) =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <S />
      </MemoryRouter>,
    ).container;

  it("Sparkasse: kein doppelter Artikel („die die“), auch nicht im FAQ-Schema; die Halal-Antwort nennt den Überziehungspuffer und die Überziehungssperre", () => {
    const c = seite(SparkasseAlternative, "/blog/sparkasse-alternative");
    const schema = [...document.head.querySelectorAll('script[type="application/ld+json"]')].map((sk) => sk.textContent ?? "").join(" ");
    const text = (c.textContent ?? "").replace(/\u00a0/g, " ");
    for (const t of [text, schema]) expect(t).not.toMatch(/\b(die|der|das|den|dem) \1\b/i);
    expect(text).toContain("Vorn liegen in unserem Vergleich die Norisbank, die BBBank und die Consorsbank.");
    const halal = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => /^Ist die Sparkasse halal/.test(h.textContent ?? ""))!;
    const antwort = (halal.nextElementSibling!.textContent ?? "").replace(/\u00a0/g, " ");
    // vergleichKorrekturenDaten.ts: keinDispoAbStart „teils“, Hamburger Sparkasse: kleiner Überziehungspuffer, Sperre bei der Eröffnung selbst verlangen
    expect(antwort).toContain("Einen Dispo stellt sie nicht automatisch ein.");
    expect(antwort).toContain("In der Regel gibt es aber einen kleinen Überziehungspuffer. Verlange bei der Eröffnung eine Überziehungssperre.");
    expect(schema).toContain("In der Regel gibt es aber einen kleinen Überziehungspuffer.");
  });

  it("N26: Mastercard für 0 € nur als virtuelle Karte (physische Karte 10 € Versand), kostenlos abheben in Deutschland", () => {
    const c = seite(N26Alternative, "/blog/n26-alternative");
    const t = (c.textContent ?? "").replace(/\u00a0/g, " ");
    expect(t).toContain("Du zahlst mit der virtuellen Mastercard Debitkarte für 0 €, für die physische Karte zahlst du einmalig 10 € Versand.");
    expect(t).toContain("Kostenlos abheben kannst du in Deutschland 3 Mal im Monat.");
  });

  it("Sparkasse: sagt „am Beispiel der Hamburger Sparkasse“, nennt die Zahlen nur für sie und schreibt nie, dass sie für alle Sparkassen gelten", () => {
    const c = seite(SparkasseAlternative, "/blog/sparkasse-alternative");
    const t = (c.textContent ?? "").replace(/\u00a0/g, " ");
    expect(t).toContain("Am Beispiel der Hamburger Sparkasse mit dem HaspaJoker");
    expect(t).toContain("Der HaspaJoker kostet 9,95 € im Monat.");
    expect(t).toContain("Im Ausland kostet Abheben im Euro-Raum 1 %, mindestens 4,95 €.");
    expect(t).toContain("Bei deiner Sparkasse kann es anders sein.");
    expect(t).toContain("Für andere Sparkassen gilt das nicht automatisch.");
    expect(t).not.toMatch(/alle Sparkassen (kosten|nehmen|verlangen|haben|stellen)/i);
    expect(t).not.toMatch(/\bSparkassen (kosten|nehmen|verlangen) /);
    // Die Preise der Hamburger Sparkasse stehen nur mit ihrem Namen oder dem HaspaJoker
    for (const m of t.matchAll(/9,95 €/g)) {
      const umfeld = t.slice(Math.max(0, (m.index ?? 0) - 160), (m.index ?? 0) + 40);
      expect(umfeld).toMatch(/Hamburger Sparkasse|HaspaJoker/);
    }
    expect(c.querySelector("table")!.closest("figure")!.textContent).toContain("Die Hamburger Sparkasse steht hier für die Sparkassen, weil sie als einzige in unserem Vergleich steht.");
    // Verglichen mit dem HaspaJoker
    expect(c.querySelector("article#norisbank")!.textContent).toContain("im Vergleich zu dem HaspaJoker der Hamburger Sparkasse:");
  });

  it("N26: die Leser-Stimme ist nur Stimme, die Antwort zu den Zinsen kommt aus den Daten (Tagesgeld 0,25 % nur für Standard, Hauptkonto ohne Zinsen)", () => {
    const c = seite(N26Alternative, "/blog/n26-alternative");
    const t = (c.textContent ?? "").replace(/\u00a0/g, " ");
    const frage = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "N26 Zinsen: Kann man sie abwählen?")!;
    const antwort = frage.nextElementSibling!.textContent ?? "";
    expect(antwort).toContain("Auf dem Hauptkonto zahlt N26 keine Zinsen");
    expect(antwort).toContain("für N26 Standard laut N26 0,25 % im Jahr");
    expect(antwort).toContain("Eröffnest du es nicht, bekommst du keine Zinsen.");
    expect(t).toContain("Bei N26 gibt es Zinsen nur auf dem Tagesgeldkonto, das du in der App eigens eröffnen müsstest. Eröffne es nicht.");
  });

  it("Revolut: Girocard, Bargeld einzahlen und Abheben als die drei Punkte, die bei Revolut fehlen, Revolut selbst steht nicht in der Liste", () => {
    const c = seite(RevolutAlternative, "/blog/revolut-alternative");
    const warum = c.querySelector("h2#warum-wechseln")!.closest("section")!;
    expect([...warum.querySelectorAll("li")].map((s) => s.textContent)).toEqual([
      "Eine Girocard. Du bekommst nur die Mastercard Debitkarte.",
      "Bargeld einzahlen geht nicht.",
      "Kostenlos abheben kannst du 5 Mal im Monat, bis 200 €.",
    ]);
    expect(c.querySelector("article#revolut")).toBeNull();
    // Conversion-Regel J19: kein Satz schickt den Leser zurück zu Revolut
    expect(warum.textContent).not.toContain("kannst du bleiben");
  });

  it("Titel aller drei Seiten verschieden, Meta verschieden, jede Seite trägt ihre Marke", () => {
    const titel = FAELLE.map((f) => titelVon(f.config, kontext(f.config).n));
    expect(new Set(titel).size).toBe(3);
    expect(titel).toEqual([
      "Revolut Alternative: 7 Konten für Muslime, die ich 2026 verglichen und gerankt habe",
      "N26 Alternative: 7 Konten für Muslime, die ich 2026 verglichen und gerankt habe",
      "Sparkasse Alternative: 7 Konten für Muslime, die ich 2026 verglichen und gerankt habe",
    ]);
    const metas = FAELLE.map((f) => f.config.meta(kontext(f.config)));
    expect(new Set(metas).size).toBe(3);
  });
});
