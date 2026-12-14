import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Nisab, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/Nisab";
import nisabDaten from "@/data/nisab.json";
import { nisabEuro } from "@/lib/nisab";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeBrueckeGiro, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W5, Zeile L47: /blog/nisab im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
describe("/blog/nisab", () => {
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
  const eur = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).replace(/\s/g, " ");
  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/blog/nisab"]}>
        <Nisab />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Nisab 2026“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Nisab 2026: ab welchem Vermögen Zakat fällig wird");
    pruefeKopf(c, {
      hauptwort: "Nisab 2026",
      titel: TITEL,
      titleTag: TITLE_TAG,
      titleHauptwort: "Nisab 2026",
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "09.12.2026",
    });
  });

  it("Antwort zuerst: Hauptwort vorn, beide Grenzen in Euro aus nisab.json, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Nisab 2026", namen: ["Silber"], moneyPage: "/vergleich/depot" });
    // SEO118-09: Hook zuerst, Antwort ohne „Hauptwort“-Vorsatz
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe("Viele Muslime fragen sich, ob ihr Vermögen schon über der Grenze für Zakat liegt. Hier siehst du den aktuellen Nisab in Euro, nach Silber und nach Gold.");
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toMatch(/^Die Grenze für Zakat, der Nisab 2026, liegt nach Silber bei/);
    expect(erste).toContain(eur(nisabEuro("silber")));
    expect(erste).toContain(eur(nisabEuro("gold")));
    expect(erste).toContain("Zakat");
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, „Was ist Nisab?“ und „Zakat Nisab“ stehen als H2, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Wie hoch ist der Nisab für 2026?",
        "Was ist Nisab?",
        "Zakat Nisab: Silber oder Gold, welche Grenze gilt?",
        "Wie funktioniert das Mondjahr beim Nisab?",
        "Was zählt zum Vermögen für den Nisab?",
        "An wen geht die Zakat?",
        "Häufige Fragen zum Nisab",
      ],
      fragenWoertlich: ["Was ist Nisab?", "Was ist, wenn ich unter den Nisab falle?"],
    });
  });

  it("Tabellen: der Nisab nach Silber und Gold mit Euro aus den Daten, Silber gegen Gold", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(2);
    const kopf = (t: Element) => [...t.querySelectorAll("thead th")].map((h) => nb(h.textContent));
    expect(kopf(tabellen[0])).toEqual(["Der Nisab", "Nach Silber", "Nach Gold"]);
    expect(kopf(tabellen[1])).toEqual(["Punkt", "Silber-Nisab", "Gold-Nisab"]);
    const t0 = nb(tabellen[0].textContent);
    expect(t0).toContain(`${nisabDaten.nisabSilberGramm} Gramm`);
    expect(t0).toContain(`${nisabDaten.nisabGoldGramm} Gramm`);
    expect(t0).toContain(eur(nisabEuro("silber")));
    expect(t0).toContain(eur(nisabEuro("gold")));
    expect(nb(c.textContent)).toContain(nisabDaten.stand);
  });

  it("Aufrufe (SEO116-09): Brücke vom Girokonto, das für den Nisab zählt, mit genau einem Aufruf (Platz 1 der Girokonten), keine Depot-Blöcke, Karte rechts und Schluss zu Platz 1 des Girokonto-Vergleichs", () => {
    const c = zeige();
    pruefeBrueckeGiro(c, { anteilMin: 0.4, anteilMax: 0.85 });
    const bruecke = c.querySelector('[data-vorlage="bruecke-girokonto"]')!;
    expect(bruecke.closest("section")!.querySelector("h2")!.textContent).toBe("Was zählt zum Vermögen für den Nisab?");
    // Der Satz zum Girokonto steht direkt vor der Brücke.
    expect(nb(bruecke.previousElementSibling!.querySelector("p:last-child")!.textContent)).toBe("Dein Girokonto zählt mit, weil du jederzeit darüber verfügen kannst.");
  });

  it("Links: Money Page, Zakat Rechner, Zakat-Beitrag und Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: ["/vergleich/depot", "/zakat-rechner", "/blog/zakat", "/blog/zakat-auf-aktien-etf-krypto", "/blog/ertraege-reinigen", "/blog/zinsen-im-islam", "/blog/halal-gold-kaufen"],
      geschwisterMin: 3,
    });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/nisab", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(9);
  });

  it("Zahlen: der Eurobetrag steht nie von Hand im Text, nur die Werte aus nisab.json", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?€/g)].map((m) => m[0].replace(/\s/g, ""));
    const erlaubt = new Set([
      eur(nisabEuro("silber")).replace(/\s/g, ""),
      eur(nisabEuro("gold")).replace(/\s/g, ""),
      `${nisabDaten.goldPreisJeGramm.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 3 })}€`,
      `${nisabDaten.silberPreisJeGramm.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 3 })}€`,
      "0€",
    ]);
    for (const b of betraege) expect(erlaubt.has(b), `Betrag von Hand: ${b}`).toBe(true);
  });

  it("Religiöse Aussagen wie alt: Händlerware, Haus, Schulden, Maßstab beibehalten, Bereinigung zählt nicht als Zakat, Hourani genannt, Antwortsatz vorn", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).toContain("Handelsware");
    expect(t).toContain("Eine Immobilie, die du gekauft hast, um sie weiterzuverkaufen, gilt dagegen als Handelsware und zählt mit ihrem Marktwert mit.");
    expect(t).not.toContain("jede Ware, die zum Verkauf angeboten wird");
    expect(t).not.toContain("Eine Immobilie, die zum Verkauf steht");
    expect(t).toContain("Nach hanafitischer Auffassung genügt es dagegen, wenn Anfang und Ende des Mondjahres über der Grenze liegen, dazwischen darf es schwanken.");
    expect(t).not.toContain("Sonderregel");
    // SEO112 (Prüfer B 18): ein Satz, die Empfänger stehen auf /blog/zakat
    expect(t).toContain("Der sichere Weg sind Arme und Bedürftige, falsch verteilte Zakat gilt als nicht gezahlt.");
    expect(c.querySelector('a[href="/blog/zakat#zakat-spenden"]')).not.toBeNull();
    expect(t).toContain("Wer selbst wenig hat, soll nicht abgeben müssen.");
    expect(t).toContain("Wer mit 22 Karat rechnet, liegt vertretbar.");
    expect(t).toContain("Dann beginnt das Jahr nicht neu.");
    expect(t).toContain("Zählt mein Haus zum Nisab?");
    expect(t).toContain("die eigene Wohnung, das Auto, Möbel, Werkzeug");
    expect(t).toContain("Kurzfristig fällige Schulden werden nach verbreiteter Auffassung vorher abgezogen");
    expect(t).toContain("den einmal gewählten Maßstab beibehalten und nicht jedes Jahr wechseln");
    expect(t).toContain("Er zählt nicht als Zakat und wird getrennt gerechnet");
    expect(t).toContain("empfiehlt eine Gelehrtenquelle dafür die Meinung von Abu Hanifa");
    expect(t).not.toContain("entscheidet diese Seite nicht");
    expect(t).not.toContain("nennt dieser Beitrag keine Regel");
    expect(t).not.toContain("überweisen, bezahlen und abheben");
    const h2 = (txt: string) => [...c.querySelectorAll("h2")].find((h) => nb(h.textContent) === txt)!;
    const erster = (txt: string) => nb(h2(txt).closest("section")!.querySelector("p")!.textContent);
    expect(erster("Wie funktioniert das Mondjahr beim Nisab?")).toMatch(/^Ein Mondjahr hat rund 354 Tage/);
    expect(erster("An wen geht die Zakat?")).toMatch(/^Der sichere Weg sind Arme und Bedürftige, falsch verteilte Zakat gilt als nicht gezahlt\./);
  });

  it("Viertel statt 30 Prozent (Elias CV39P-16): der Text nennt ein Viertel und kein „30 Prozent“", () => {
    const t = nb(zeige().textContent);
    expect(t).toContain("ein Viertel");
    expect(t).not.toMatch(/30 Prozent|× 30 %/);
  });

  it("Hourani sparsam (SEO110-01): keine Folge, keine Zeitangabe im sichtbaren Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|von Minute|ilmCast, Folge/);
    expect((t.match(/Hourani/g) ?? []).length).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });
});
