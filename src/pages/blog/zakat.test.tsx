import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Zakat, { DATEN_AUSSAGEN, FRAGEN, LINKTEXT, META, TITEL, TITLE_TAG } from "./Zakat";
import { TITEL as NISAB_TITEL } from "@/pages/wissen/Nisab";
import nisabDaten from "@/data/nisab.json";
import { nisabEuro } from "@/lib/nisab";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeSchema, routeDa } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Bau-Helfer N3, Zeile N17: /blog/zakat im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4, Aufruf zum Zakat Rechner. */
describe("/blog/zakat", () => {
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
      <MemoryRouter initialEntries={["/blog/zakat"]}>
        <Zakat />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Zakat“ vorn in Title, H1 und Meta, Title unter 60 ohne Jahr, Jahr in der H1, Rubrik Zakat", () => {
    const c = zeige();
    pruefeKopf(c, { hauptwort: "Zakat", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Zakat", veroeffentlicht: "06.12.2026", aktualisiert: "06.12.2026", jahrInH1: true });
    expect(TITLE_TAG).not.toMatch(/2026/);
    expect(TITLE_TAG).toBe("Zakat: wer zahlt, wie viel und an wen");
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/einfach erklärt/i);
  });

  it("Antwort zuerst: Hauptwort vorn, Nisab in Euro aus den Daten, unter 300 Zeichen, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Zakat", namen: ["Nisab"], moneyPage: "/vergleich/depot" });
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toContain(eur(nisabEuro("gold")));
    expect(erste).toContain("2,5 Prozent");
    expect(c.querySelector("p[data-antwort-zuerst] a")).toBeNull();
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, Nebenwörter als H2, Absätze kurz, keine Verbotswörter, keine Gedankenstriche", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was ist Zakat im Islam?",
        "Wer zahlt Zakat?",
        "Ab welchem Vermögen zahlst du Zakat?",
        "Wie viel Zakat muss man geben?",
        "Wie berechne ich Zakat auf Aktien und ETFs?",
        "Zakat spenden in Deutschland: an wen geht sie?",
        "Was ist der Unterschied zwischen Zakat und Sadaqa?",
        "Häufige Fragen zu Zakat",
      ],
      fragenWoertlich: ["Wie berechne ich meine Zakat?", "Zählt mein Girokonto zur Zakat?", "Muss ich auf Krypto Zakat zahlen?"],
    });
  });

  it("Kurz gesagt hat drei bis fünf Punkte", () => {
    const c = zeige();
    const h = [...c.querySelectorAll("h2")].find((x) => x.textContent === "Kurz gesagt")!;
    const punkte = h.parentElement!.querySelectorAll("li").length;
    expect(punkte).toBeGreaterThanOrEqual(3);
    expect(punkte).toBeLessThanOrEqual(5);
  });

  it("Tabelle: der Nisab nach Gold und Silber mit Gramm und Euro aus den Daten", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(1);
    expect([...tabellen[0].querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Maßstab", "Gewicht", `In Euro (${nisabDaten.stand})`]);
    const t = nb(tabellen[0].textContent);
    expect(t).toContain(`${nisabDaten.nisabGoldGramm} Gramm`);
    expect(t).toContain(`${nisabDaten.nisabSilberGramm} Gramm`);
    expect(t).toContain(eur(nisabEuro("gold")));
    expect(t).toContain(eur(nisabEuro("silber")));
  });

  it("Aufruf: ein fetter Satz im ersten Drittel zum Zakat Rechner, Karte rechts und Schluss zum Rechner, kein Depot-Block, kein Partner", () => {
    const c = zeige();
    expect(c.querySelectorAll('[data-vorlage="aufruf-block"]').length).toBe(0);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(0);
    expect(c.querySelectorAll('a[href^="/out/"]').length).toBe(0);
    const satz = c.querySelectorAll('[data-vorlage="aufruf-satz"]');
    expect(satz.length).toBe(1);
    expect(satz[0].querySelector("a")!.getAttribute("href")).toBe("/zakat-rechner");
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const davor = nb(
      (() => {
        const r = document.createRange();
        r.setStart(text, 0);
        r.setEndBefore(satz[0]);
        return r.cloneContents().textContent;
      })(),
    ).length;
    expect(davor / nb(text.textContent).length).toBeLessThan(0.34);
    const rechts = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(rechts.getAttribute("data-flaeche")).toBe("blau");
    for (const k of [rechts.querySelector("a")!, schluss.querySelector("a")!]) {
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("href")).toBe("/zakat-rechner");
    }
    expect(schluss.querySelectorAll("img").length).toBe(0);
  });

  it("Links: Money Page im Text, Rechner, Nisab, Aktien und ETFs, Bereinigung, Halal investieren; Linktexte wie die Titel der Zielseiten", () => {
    const c = zeige();
    const hrefs = [...c.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")!);
    for (const p of ["/vergleich/depot", "/zakat-rechner", "/blog/nisab", "/blog/zakat-auf-aktien-etf-krypto", "/blog/ertraege-reinigen", "/blog/halal-investieren", "/blog/spenden-im-islam"]) {
      expect(hrefs, p).toContain(p);
    }
    // /blog/spenden-im-islam kommt mit der Seite N16 derselben Nacht; die Hauptsitzung hängt sie ein. Alle übrigen Adressen gibt es heute als Route.
    for (const h of hrefs) {
      if (h.startsWith("http") || h.startsWith("#") || h === "/blog/spenden-im-islam") continue;
      expect(routeDa(h), `Route fehlt oder Weiterleitung: ${h}`).toBe(true);
    }
    const geschwister = new Set([...c.querySelectorAll('[data-vorlage="beitragstext"] a[href^="/blog/"]')].map((a) => a.getAttribute("href")));
    expect(geschwister.size).toBeGreaterThanOrEqual(3);
    expect(geschwister.size).toBeLessThanOrEqual(6);
    expect(LINKTEXT.nisab).toBe(NISAB_TITEL);
    expect(nb(c.textContent)).toContain(LINKTEXT.aktien);
    expect(nb(c.textContent)).toContain(LINKTEXT.spenden);
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/zakat", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(7);
  });

  it("Zahlen: Eurobeträge stehen nie von Hand im Text, nur Nisab aus nisab.json und das Beispiel aus dem Code", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?€/g)].map((m) => m[0].replace(/\s/g, ""));
    const erlaubt = new Set([eur(nisabEuro("gold")), eur(nisabEuro("silber")), eur(10000), eur(250)].map((s) => s.replace(/\s/g, "")));
    expect(betraege.length).toBeGreaterThan(0);
    for (const b of betraege) expect(erlaubt.has(b), `Betrag von Hand: ${b}`).toBe(true);
  });

  it("Inhalt: kein Zakat al-Fitr, kein „einfach erklärt“, keine Spendenorganisation, keine Eigenurteile, Rechtshinweis im Fuß", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Fitr|Fitra|einfach erklärt|Islamic Relief|Muslim Aid|Zakat Foundation/i);
    expect(t).not.toMatch(/ist haram|ist halal|ist verboten|ist erlaubt/i);
    expect(t).toContain("keine Fatwa");
    expect(t).toContain("Keine Anlageberatung");
  });
});
