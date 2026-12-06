import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import SpendenImIslam, { DATEN_AUSSAGEN, FRAGEN, LINKTEXT, META, TITEL, TITLE_TAG } from "./SpendenImIslam";
import { TITEL as ZAKAT_TITEL } from "./Zakat";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeSchema, routeDa } from "./wissenPruefung";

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
    pruefeKopf(c, { hauptwort: "Spenden im Islam", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Zakat", veroeffentlicht: "06.12.2026", aktualisiert: "06.12.2026", jahrInH1: true });
    expect(TITLE_TAG).not.toMatch(/2026/);
    expect(TITLE_TAG).toBe("Spenden im Islam: was Sadaqa ist und wie viel du gibst");
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/einfach erklärt|\bBeleg/i);
  });

  it("Antwort zuerst: Hauptwort vorn, Sadaqa und 2,5 Prozent, unter 300 Zeichen, ohne Link", () => {
    const c = zeige();
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste.startsWith("Spenden im Islam")).toBe(true);
    expect(erste.length).toBeLessThan(300);
    expect(erste).toContain("Sadaqa");
    expect(erste).toContain("2,5 Prozent");
    expect(c.querySelector("p[data-antwort-zuerst] a")).toBeNull();
    expect(c.querySelector('[data-vorlage="beitragstext"] p')).toBe(c.querySelector("p[data-antwort-zuerst]"));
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
        "Häufige Fragen zu Spenden im Islam",
      ],
      fragenWoertlich: ["Was ist Sadaqa?", "Wie viel sollte ich spenden?", "Ist es schlimm, wenn ich nie spende?"],
    });
  });

  it("Kurz gesagt hat drei bis fünf Punkte", () => {
    const c = zeige();
    const h = [...c.querySelectorAll("h2")].find((x) => x.textContent === "Kurz gesagt")!;
    const punkte = h.parentElement!.querySelectorAll("li").length;
    expect(punkte).toBeGreaterThanOrEqual(3);
    expect(punkte).toBeLessThanOrEqual(5);
  });

  it("Tabelle: Sadaqa gegen Zakat, 2,5 Prozent aus dem Wert", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(1);
    expect([...tabellen[0].querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Frage", "Sadaqa", "Zakat"]);
    const t = nb(tabellen[0].textContent);
    expect(t).toContain("2,5 Prozent ab dem Nisab");
    expect(t).toContain("Keine feste Vorgabe");
  });

  it("Aufruf: ein fetter Satz im ersten Drittel zum Zakat Rechner, Karte rechts und Schluss zum Rechner, kein Depot-Block, kein Partner, keine Spendenorganisation", () => {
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
    const externe = [...c.querySelectorAll("a[href^='http']")].map((a) => a.getAttribute("href")!).filter((h) => !h.includes("finanzmuslim.com"));
    expect(externe.filter((h) => !/instagram|tiktok|youtube|linkedin/.test(h))).toEqual([]);
    expect(nb(c.textContent)).not.toMatch(/Islamic Relief|Help Dunya|Hasene|Muslim Aid|Spendenkonto|IBAN/i);
  });

  it("Links: Zakat-Seite und Rechner im ersten Drittel, Zinsen, Bereinigung; Linktext der Zakat-Seite gleich ihrem Titel", () => {
    const c = zeige();
    const hrefs = [...c.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")!);
    for (const p of ["/blog/zakat", "/zakat-rechner", "/blog/zinsen-im-islam", "/blog/ertraege-reinigen"]) expect(hrefs, p).toContain(p);
    // /blog/zakat kommt mit der Seite N17 derselben Nacht; die Hauptsitzung hängt sie ein. Alle übrigen Adressen gibt es heute als Route.
    for (const h of hrefs) {
      if (h.startsWith("http") || h.startsWith("#") || h === "/blog/zakat") continue;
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
    expect(FRAGEN.length).toBe(6);
  });

  it("Zahlen: kein Eurobetrag im Text, 2,5 Prozent nur aus dem Wert", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    expect(t).not.toMatch(/\d[\d.,]*\s?€/);
    expect(t.match(/\d+(,\d+)? ?Prozent/g)!.every((x) => x === "2,5 Prozent")).toBe(true);
  });

  it("Inhalt: kein „einfach erklärt“, keine Eigenurteile, Rechtshinweis im Fuß", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/einfach erklärt/i);
    expect(t).not.toMatch(/ist haram|ist halal|ist verboten|ist erlaubt/i);
    expect(t).toContain("keine Fatwa");
  });
});
