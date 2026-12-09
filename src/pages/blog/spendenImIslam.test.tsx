import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import SpendenImIslam, { DATEN_AUSSAGEN, FRAGEN, LINKTEXT, META, TITEL, TITLE_TAG } from "./SpendenImIslam";
import { TITEL as ZAKAT_TITEL } from "./Zakat";
import { ENDE_DATEN_AUSSAGEN } from "./aufrufEnde";
import { giroAnzahl } from "./bankDaten";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeBrueckeGiro, pruefeAufbau, pruefeKopf, pruefeSchema, routeDa, ohneQuellen, pruefeQuellenGelehrte, quellenText } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Bau-Helfer N3, Zeile N16: /blog/spenden-im-islam im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4, Aufruf zum Zakat Rechner. */
describe("/blog/spenden-im-islam", () => {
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
      <MemoryRouter initialEntries={["/blog/spenden-im-islam"]}>
        <SpendenImIslam />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Spenden im Islam“ vorn in Title, H1 und Meta, Title unter 60 ohne Jahr, Jahr in der H1, Rubrik Zakat", () => {
    const c = zeige();
    pruefeKopf(c, { hauptwort: "Spenden im Islam", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Zakat", veroeffentlicht: "06.12.2026", aktualisiert: "09.12.2026", jahrInH1: true });
    expect(TITLE_TAG).not.toMatch(/2026/);
    // SEO117 R4 (Funnel-Landkarte Rang 17): Schreibweise „Sadaka“ (720) im Title, H1 bleibt bei „Sadaqa“
    expect(TITLE_TAG).toBe("Spenden im Islam: was Sadaka ist und wie viel du gibst");
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/einfach erklärt|\bBeleg/i);
  });

  it("Hook (SEO118-09), dann die Antwort mit Hauptwort, Sadaqa und 2,5 Prozent, unter 300 Zeichen, ohne Link", () => {
    const c = zeige();
    // SEO118-09: Hook zuerst
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe("Viele Muslime wollen spenden und fragen sich, wie viel sie geben sollen. Hier siehst du den Unterschied zwischen Zakat und Sadaqa.");
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste.startsWith("Spenden im Islam")).toBe(true);
    expect(erste.length).toBeLessThan(300);
    expect(erste).toContain("Sadaqa");
    expect(erste).toContain("2,5 Prozent");
    expect(c.querySelector("p[data-antwort-zuerst] a")).toBeNull();
    expect(c.querySelector('[data-vorlage="beitragstext"] p')).toBe(c.querySelector("p[data-hook]"));
    expect(c.querySelector("p[data-hook]")!.nextElementSibling).toBe(c.querySelector("p[data-antwort-zuerst]"));
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, Nebenwort „Sadaqa“ als H2, Absätze kurz, keine Verbotswörter, keine Gedankenstriche", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was ist Sadaqa?",
        "Was ist der Unterschied zwischen Sadaqa und Zakat?",
        "Macht Spenden mich ärmer?",
        "Wie viel sollte man spenden?",
        "Wie gibst du, ohne nachzurechnen?",
        "Welche zwei Challenges kannst du ausprobieren?",
        "Zählt gespendetes Zinsgeld als Sadaqa?",
        "Häufige Fragen zur Sadaqa",
      ],
      fragenWoertlich: ["Was ist Sadaqa?", "Ist Spenden im Islam Pflicht?", "Wo kann ich im Islam spenden?", "Wie viel sollte ich spenden?", "Ist es schlimm, wenn ich nie spende?"],
    });
  });

  it("Kurz gesagt hat drei bis fünf Punkte", () => {
    const c = zeige();
    const h = [...c.querySelectorAll("h2")].find((x) => x.textContent === "Kurz gesagt")!;
    const punkte = h.parentElement!.querySelectorAll("li").length;
    expect(punkte).toBeGreaterThanOrEqual(3);
    expect(punkte).toBeLessThanOrEqual(5);
  });

  it("Tabelle: Sadaqa gegen Zakat, Pflicht und Höhe, 2,5 Prozent aus dem Wert", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(1);
    expect([...tabellen[0].querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Frage", "Sadaqa", "Zakat"]);
    const t = nb(tabellen[0].textContent);
    expect(t).toContain("2,5 Prozent ab dem Nisab");
    expect(t).toContain("Keine feste Vorgabe");
    expect(t).not.toMatch(/Was sie bewirkt|Reinigt/);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(3); // SEO115: dazu die Zeile „An wen?“
  });

  it("Aufrufe (SEO116-04, SEO116-09): der Zakat Rechner steht in der Mitte als blauer Link in einem Satz, die Brücke zum Girokonto im Zinsgeld-Abschnitt mit genau einem Aufruf (Platz 1 der Girokonten), Karte rechts und Schluss zu Platz 1 des Girokonto-Vergleichs, keine Spendenorganisation", () => {
    const c = zeige();
    expect(c.querySelectorAll('[data-vorlage="aufruf-satz"]').length).toBe(0);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const rechnerLinks = [...text.querySelectorAll('a[href="/zakat-rechner"]')];
    expect(rechnerLinks.length).toBe(1);
    expect(rechnerLinks[0].closest("strong")).toBeNull();
    expect(rechnerLinks[0].closest("aside")).toBeNull();
    expect(nb(rechnerLinks[0].closest("p")!.textContent)).toBe("Ob du über dem Nisab liegst, zeigt dir der Zakat Rechner.");
    const davor = nb(
      (() => {
        const r = document.createRange();
        r.setStart(text, 0);
        r.setEndBefore(rechnerLinks[0]);
        return r.cloneContents().textContent;
      })(),
    ).length;
    const anteil = davor / nb(text.textContent).length;
    // SEO118-09: die Brücke ist länger geworden (Dispo und Top 3), der Rechner steht weiter im ersten Drittel bis zur Mitte des Textes.
    expect(anteil).toBeGreaterThan(0.17);
    expect(anteil).toBeLessThan(0.6);
    // Rechts, Schluss und der Aufruf nach der Brücke: Platz 1 der Girokonten aus den Daten, nie von Hand.
    expect(ENDE_DATEN_AUSSAGEN.giroPlatzEinsMitLink).toBe(true);
    expect(ENDE_DATEN_AUSSAGEN.giroPlatzEinsZinsfrei).toBe(true);
    pruefeBrueckeGiro(c, { anteilMin: 0.5, anteilMax: 0.95 });
    // SEO116-09: die Brücke steht im Abschnitt über Zinsgeld und ersetzt den angehängten Satz „Wer gar keine Zinsen bekommen will …“.
    const bruecke = c.querySelector('[data-vorlage="bruecke-girokonto"]')!;
    expect(bruecke.closest("section")!.querySelector("h2")!.textContent).toBe("Zählt gespendetes Zinsgeld als Sadaqa?");
    expect(nb(c.textContent)).not.toMatch(/Wer gar keine Zinsen bekommen will/);
    const externe = [...c.querySelectorAll("a[href^='http']")].map((a) => a.getAttribute("href")!).filter((h) => !h.includes("finanzmuslim.com"));
    // SEO115: Quellen mit Link (quran.com für Sure 3, Vers 92), keine Hilfswerke.
    // SEO118-09: in der Brücke die Primärquellen der Dispo-Zinssätze (Commerzbank, Targobank).
    expect(externe.filter((h) => !/instagram|tiktok|youtube|linkedin|quran\.com\/3\/92|commerzbank\.de|targobank\.de/.test(h))).toEqual([]);
    expect(nb(c.textContent)).not.toMatch(/Islamic Relief|Help Dunya|Hasene|Muslim Aid|Spendenkonto|IBAN/i);
  });

  it("Links: Zakat-Seite im ersten Drittel, Rechner in der Mitte, Zinsen, Bereinigung; Linktext der Zakat-Seite gleich ihrem Titel", () => {
    const c = zeige();
    const hrefs = [...c.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")!);
    for (const p of ["/blog/zakat", "/zakat-rechner", "/blog/zinsen-im-islam", "/blog/ertraege-reinigen"]) expect(hrefs, p).toContain(p);
    // Alle Adressen sind Routen (SEO107 E3: /blog/zakat ist eingehängt).
    for (const h of hrefs) {
      if (h.startsWith("http") || h.startsWith("#")) continue;
      expect(routeDa(h), `Route fehlt oder Weiterleitung: ${h}`).toBe(true);
    }
    expect(LINKTEXT.zakat).toBe(ZAKAT_TITEL);
    expect(nb(c.textContent)).toContain(LINKTEXT.zakat);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const ersterLink = text.querySelector("a")!;
    expect(ersterLink.getAttribute("href")).toBe("/blog/zakat");
    const geschwister = new Set([...text.querySelectorAll('a[href^="/blog/"]')].map((a) => a.getAttribute("href")));
    expect(geschwister.size).toBeGreaterThanOrEqual(3);
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/spenden-im-islam", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(7);
  });

  it("Zahlen: kein Eurobetrag im Text, 2,5 Prozent nur aus dem Wert", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    expect(t).not.toMatch(/\d[\d.,]*\s?€/);
    expect(t.match(/\d+(,\d+)? ?Prozent/g)!.every((x) => x === "2,5 Prozent")).toBe(true);
  });

  it("Inhalt: kein „einfach erklärt“, keine Eigenurteile, keine Fatwa-Verneinung im Fuß", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/einfach erklärt/i);
    expect(t).not.toMatch(/ist haram|ist halal|ist verboten|ist erlaubt/i);
    expect(t).not.toContain("keine Fatwa");
    expect(quellenText(c)).toContain("Sheikh Ibrahim Hourani, ilmCast");
  });

  it("Zuschreibung: kein nacktes Ja oder Nein, jedes religiöse Urteil bleibt einem Gelehrten zugeschrieben", () => {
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
      if (t.length > 40 && /Pflicht|geizig|gilt |nicht als Sadaqa|soll /.test(t) && !/^Das sind Positionen/.test(t)) expect(t, t).toMatch(/Gelehrt|Hourani|nach ihm|\ber\b|für ihn/);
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

  it("Gestrichen: kein „Je mehr … desto besser“, kein Hadith „Kein Besitz hat sich verringert“, in Text, Kurz gesagt, FAQ und Schema", () => {
    const c = zeige();
    const alles = nb(c.textContent) + JSON.stringify(FRAGEN) + [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent).join(" ");
    expect(alles).not.toMatch(/je mehr [^.]{0,40}desto besser/i);
    expect(alles).not.toMatch(/Kein Besitz hat sich/i);
  });

  it("Satzbau: kein Linktext hinter „im“ oder „in der“ (Regel 48)", () => {
    const c = zeige();
    expect(nb(c.textContent)).not.toMatch(/\b(im|in der|in dem) (Die|Der|Das|Zakat Rechner|Zakat in 2026)\b/);
    for (const a of c.querySelectorAll('[data-vorlage="beitragstext"] a')) {
      expect(nb(a.previousSibling?.textContent ?? ""), a.textContent ?? "").not.toMatch(/\b(im|in der)\s*$/);
    }
  });

  // SEO117 Runde 5 (pruefung-runde4b.md, Offen): „Koranausgaben“ hatte für die Sadaqa keinen Beleg (Transkript 25 nennt es nicht), belegt ist die Moschee (Transkript 27).
  it("Runde 5: Tabelle Sadaqa und Zakat nennt bei „An wen?“ nur die Moschee, keine Koranausgaben", () => {
    const c = zeige();
    const tabelle = c.querySelector("#sadaqa-und-zakat")!.closest("section")!.querySelector("table")!;
    const zeile = [...tabelle.querySelectorAll("tbody tr")].find((r) => /An wen\?/.test(r.textContent ?? ""))!;
    expect(zeile.textContent).toContain("Auch Projekte wie eine Moschee");
    expect(zeile.textContent).not.toMatch(/Koranausgaben/);
  });
});
