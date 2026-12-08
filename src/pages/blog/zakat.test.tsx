import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Zakat, { DATEN_AUSSAGEN, FRAGEN, LINKTEXT, META, TITEL, TITLE_TAG } from "./Zakat";
import { TITEL as NISAB_TITEL } from "@/pages/wissen/Nisab";
import nisabDaten from "@/data/nisab.json";
import { nisabEuro } from "@/lib/nisab";
import { ENDE_DATEN_AUSSAGEN } from "./aufrufEnde";
import { depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeSchema, routeDa, ohneQuellen, pruefeQuellenGelehrte, quellenText } from "./wissenPruefung";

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
    pruefeKopf(c, { hauptwort: "Zakat", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Zakat", veroeffentlicht: "06.12.2026", aktualisiert: "08.12.2026", jahrInH1: true });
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
        "Worauf zahle ich Zakat und wie viel?",
        "Wann ist Zakat fällig?",
        "Wie viel Zakat muss man geben?",
        "Zakat spenden in Deutschland, Österreich und der Schweiz: an wen geht sie?",
        "Was ist der Unterschied zwischen Zakat und Sadaqa?",
        "Häufige Fragen zu Zakat",
      ],
      fragenWoertlich: ["Wann zahle ich meine Zakat?", "Zählt mein Girokonto zur Zakat?"],
    });
  });

  it("Kurz gesagt hat drei bis fünf Punkte", () => {
    const c = zeige();
    const h = [...c.querySelectorAll("h2")].find((x) => x.textContent === "Kurz gesagt")!;
    const punkte = h.parentElement!.querySelectorAll("li").length;
    expect(punkte).toBeGreaterThanOrEqual(3);
    expect(punkte).toBeLessThanOrEqual(5);
  });

  it("Eine Tabelle „Zakat auf einen Blick“ (SEO112, Prüfer B 19) und kein Nisab-Abschnitt: der Nisab steht in zwei Sätzen mit Euro aus den Daten, die Einzelheiten trägt /blog/nisab", () => {
    const c = zeige();
    // SEO115: dazu eine Tabelle „Drei Rechenbeispiele“ (Rangliste Teil B), SEO116 die Tabelle „Worauf zahle ich Zakat“; die erste bleibt „Zakat auf einen Blick“.
    expect(c.querySelectorAll("table").length).toBe(3);
    const zeilen = [...c.querySelectorAll("table")[0].querySelectorAll("tbody tr")].map((r) => nb(r.textContent));
    expect(zeilen).toEqual([
      "Satz2,5 %",
      `Nisab nach Gold${nisabDaten.nisabGoldGramm} Gramm, rund ${eur(nisabEuro("gold"))}`,
      `Nisab nach Silber${nisabDaten.nisabSilberGramm} Gramm, rund ${eur(nisabEuro("silber"))}`,
      "Fällignach einem Mondjahr über dem Nisab",
      "Empfänger ohne StaatArme und Bedürftige",
    ]);
    expect(nb(c.querySelector("table figcaption, figure figcaption")?.textContent)).toContain("Positionen eines Gelehrten");
    const t = nb(c.querySelector('[data-vorlage="beitragstext"]')!.textContent);
    expect(t).toContain(`${nisabDaten.nisabGoldGramm} Gramm Gold`);
    expect(t).toContain(`${nisabDaten.nisabSilberGramm} Gramm Silber`);
    expect(t).toContain(eur(nisabEuro("gold")));
    expect(t).toContain(eur(nisabEuro("silber")));
    expect(t).not.toMatch(/Reingehalt|Karat|fängst du wieder bei null|Rechtsschule|hanbal|hanafi|schafi|malik/i);
  });

  it("Rechenbeispiele: die Zeile „Unter dem Gold-Nisab“ ist dem Gold-Maßstab zugeschrieben, der Silber-Fall steht mit Betrag in der Quellenzeile, keine Börsen-Quelle", () => {
    const c = zeige();
    const tabelle = c.querySelectorAll("table")[2];
    const zeilen = [...tabelle.querySelectorAll("tbody tr")].map((r) => nb(r.textContent));
    expect(zeilen[2]).toBe(`Unter dem Gold-Nisab${eur(5000)}0 € nach dem Gold-Nisab`);
    expect(nb(tabelle.closest("div")!.textContent)).not.toContain("keine Zakat");
    expect(nb(tabelle.closest("figure")?.textContent ?? tabelle.parentElement!.parentElement!.textContent)).toContain(
      `Nach dem Silber-Nisab (rund ${eur(nisabEuro("silber"))}) wären bei ${eur(5000)} ${eur(5000 * 0.025)} fällig.`,
    );
    expect(5000).toBeGreaterThan(nisabEuro("silber"));
    expect(5000).toBeLessThan(nisabEuro("gold"));
    expect([...c.querySelectorAll("a")].map((a) => a.getAttribute("href")).filter((h) => /boersennews/.test(h ?? ""))).toEqual([]);
  });

  it("Aufrufe (SEO116-04): kein Aufruf-Block und kein fetter Satz, der Zakat Rechner steht in der Mitte als blauer Link in einem Satz, Karte rechts und Schluss führen zu Platz 1 des Depot-Vergleichs", () => {
    const c = zeige();
    expect(c.querySelectorAll('[data-vorlage="aufruf-block"]').length).toBe(0);
    expect(c.querySelectorAll('[data-vorlage="aufruf-satz"]').length).toBe(0);
    // Der Rechner steht genau einmal im Text, in einem normalen Satz (Absatz mit Link, kein strong), ungefähr in der Mitte.
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const rechnerLinks = [...text.querySelectorAll('a[href="/zakat-rechner"]')];
    expect(rechnerLinks.length).toBe(1);
    expect(rechnerLinks[0].closest("strong")).toBeNull();
    expect(rechnerLinks[0].closest("aside")).toBeNull();
    expect(nb(rechnerLinks[0].closest("p")!.textContent)).toBe("Liegst du über dem Nisab? Trag Konto und Gold in den Zakat Rechner ein.");
    const davor = nb(
      (() => {
        const r = document.createRange();
        r.setStart(text, 0);
        r.setEndBefore(rechnerLinks[0]);
        return r.cloneContents().textContent;
      })(),
    ).length;
    const anteil = davor / nb(text.textContent).length;
    expect(anteil).toBeGreaterThan(0.2);
    expect(anteil).toBeLessThan(0.6);
    // Rechts und Schluss: Platz 1 der Depots aus den Daten, nie von Hand.
    expect(ENDE_DATEN_AUSSAGEN.depotPlatzEinsMitLink).toBe(true);
    const nr1 = depotReihe[0];
    const rechts = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(rechts.getAttribute("data-flaeche")).toBe("blau");
    for (const k of [rechts, schluss]) {
      expect(nb(k.textContent)).toContain(`Bau dein Vermögen halal auf: mein Platz 1 unter ${depotAnzahl} Depots`);
      const knopf = k.querySelector("a")!;
      expect(knopf.textContent).toBe("Ich möchte starten");
      expect(knopf.getAttribute("href")).toBe(nr1.link);
      expect(knopf.getAttribute("rel")).toBe("sponsored nofollow");
      expect(knopf.getAttribute("aria-label")).toContain(nr1.name);
    }
    // Genau ein Hinweis auf Partnerlinks, weil rechts und Schluss zu einem Partner führen.
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
    expect(nb(c.textContent)).not.toMatch(/laut Anbieter/i);
  });

  it("Tabelle „Worauf zahle ich Zakat und wie viel?“ (SEO116-04): Antwort im ersten Satz, sieben Vermögensarten, Werte aus den Daten, Verweis auf Zakat auf Aktien, ETFs und Krypto, nur Bekanntes", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].find((x) => x.textContent === "Worauf zahle ich Zakat und wie viel?")!;
    expect(h2).toBeTruthy();
    const antwort = nb(h2.parentElement!.querySelector("p")!.textContent);
    expect(antwort.length).toBeLessThan(300);
    expect(antwort).toMatch(/^Nach einem Gelehrten zahlst du 2,5 Prozent auf Geld, Währungen, Gold und Silber/);
    const tabelle = h2.parentElement!.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((t) => nb(t.textContent))).toEqual(["Vermögensart", "Zählt zur Zakat?", "Wie viel, Hinweis"]);
    const zeilen = [...tabelle.querySelectorAll("tbody tr")].map((r) => nb(r.textContent));
    expect(zeilen).toEqual([
      "Bargeld und GirokontoJa2,5 Prozent vom Wert am Stichtag. Das Girokonto zählt mit, weil du darüber verfügst.",
      `GoldJa2,5 Prozent vom Wert. Nisab nach Gold: ${nisabDaten.nisabGoldGramm} Gramm, rund ${eur(nisabEuro("gold"))}.`,
      `SilberJa2,5 Prozent vom Wert. Nisab nach Silber: ${nisabDaten.nisabSilberGramm} Gramm, rund ${eur(nisabEuro("silber"))}.`,
      "Aktien und ETFsJaZum Weiterverkauf gehalten: 2,5 Prozent vom vollen Kurswert. Langfristig gehalten: Der Zakat Rechner setzt ein Viertel des Depotwerts an.",
      "KryptoJa2,5 Prozent vom Wert am Stichtag.",
      "SukukJaZählt mit, so führt es der Beitrag zu Aktien, ETFs und Krypto auf.",
      "Wohnung, Auto, MöbelNeinWas du benutzt statt verkaufst, zählt nicht mit.",
    ]);
    expect(nb(tabelle.closest("figure")?.textContent ?? h2.parentElement!.textContent)).toContain("Positionen eines Gelehrten");
    const verweis = h2.parentElement!.querySelector('a[href="/blog/zakat-auf-aktien-etf-krypto"]')!;
    expect(nb(verweis.textContent)).toBe(LINKTEXT.aktien);
    // Alles, was die Tabelle sagt, steht schon im Beitrag zu Aktien, ETFs und Krypto oder hier: dieselben Zahlen, keine neue Aussage.
    expect(nb(tabelle.textContent)).not.toMatch(/ist haram|ist halal|ist erlaubt|ist verboten|Bitcoin|Zinsgeld/i);
  });

  it("Links: Money Page im Text, Rechner, Nisab, Aktien und ETFs, Bereinigung, Halal investieren; Linktexte wie die Titel der Zielseiten", () => {
    const c = zeige();
    const hrefs = [...c.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")!);
    for (const p of ["/vergleich/depot", "/zakat-rechner", "/blog/nisab", "/blog/zakat-auf-aktien-etf-krypto", "/blog/halal-investieren", "/blog/spenden-im-islam"]) {
      expect(hrefs, p).toContain(p);
    }
    // Alle Adressen sind Routen (SEO107 E3: /blog/spenden-im-islam ist eingehängt).
    for (const h of hrefs) {
      if (h.startsWith("http") || h.startsWith("#")) continue;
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
    expect(FRAGEN.length).toBe(6);
  });

  it("Zahlen: Eurobeträge stehen nie von Hand im Text, nur Nisab aus nisab.json und das Beispiel aus dem Code", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?€/g)].map((m) => m[0].replace(/\s/g, ""));
    const erlaubt = new Set([eur(nisabEuro("gold")), eur(nisabEuro("silber")), eur(10000), eur(250), eur(25000), eur(625), eur(5000), eur(125), eur(0)].map((s) => s.replace(/\s/g, "")));
    expect(betraege.length).toBeGreaterThan(0);
    for (const b of betraege) expect(erlaubt.has(b), `Betrag von Hand: ${b}`).toBe(true);
  });

  it("Inhalt: kein Zakat al-Fitr, kein „einfach erklärt“, keine Spendenorganisation, keine Eigenurteile, keine Fatwa-Verneinung im Fuß", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Fitr|Fitra|einfach erklärt|Islamic Relief|Muslim Aid|Zakat Foundation/i);
    expect(t).not.toMatch(/ist haram|ist halal|ist verboten|ist erlaubt/i);
    expect(t).not.toContain("keine Fatwa");
    expect(t).not.toContain("Keine Anlageberatung");
    expect(t).toContain("Das sind Positionen eines Gelehrten.");
    expect(quellenText(c)).toContain("Sheikh Ibrahim Hourani, ilmCast");
  });

  it("Zuschreibung: keine religiöse FAQ-Antwort mit nacktem Ja oder Nein, jedes Urteil bleibt einem Gelehrten zugeschrieben", () => {
    for (const f of FRAGEN) {
      const a = [f.antwort].flat().join(" ");
      expect(a, f.frage).not.toMatch(/^(Ja|Nein)\b/);
      expect(a, f.frage).toMatch(/Gelehrt|Hourani|nach ihm|\ber\b|für ihn/);
    }
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (const p of text.querySelectorAll("p, li")) {
      if (p.querySelector("a")) continue;
      const t = nb(p.textContent);
      if (/Pflicht|Gelehrte|islamisch|Mondjahr|Girokont/.test(t) && !/Zakat Rechner nennt|^Das sind Positionen/.test(t) && t.length > 60) {
        expect(t, t).toMatch(/Gelehrt|Hourani|nach ihm|\ber\b|für ihn|\bihm\b|\bsie\b/);
      }
    }
  });

  it("Hourani sparsam (SEO110-01): keine Folge, keine Zeitangabe im sichtbaren Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|ilmCast, Folge/);
    expect((t.match(/Hourani/g) ?? []).length).toBeLessThanOrEqual(1);
    for (const f of FRAGEN) expect([f.antwort].flat().join(" "), f.frage).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d/);
    pruefeQuellenGelehrte(c);
  });

  it("Satzbau: kein Linktext hinter „im“ oder „in der“ (Regel 48), kein „im Die“, „im Der“", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/\b(im|in der|in dem) (Die|Der|Das|Zakat Rechner|Nisab 2026)\b/);
    for (const a of c.querySelectorAll('[data-vorlage="beitragstext"] a')) {
      const davor = nb(a.previousSibling?.textContent ?? "");
      expect(davor, a.textContent ?? "").not.toMatch(/\b(im|in der)\s*$/);
    }
  });

  it("Geschwister: kein Krypto-Urteil, kein Zinsgeld, keine hanbalitische Zuordnung auf dieser Seite", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Bitcoin|Zinsgeld|hanbalitisch/i);
    expect(t).not.toMatch(/je mehr .* desto besser/i);
  });
});
