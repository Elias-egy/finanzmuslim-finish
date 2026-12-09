import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Maysir, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/Maysir";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { pruefeAufrufeSeo118, pruefeBrueckeDepot } from "./aufrufeSeo118";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W5, Zeile L39: /blog/maysir im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
describe("/blog/maysir", () => {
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
  const nr1 = topDrei()[0];
  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/blog/maysir"]}>
        <Maysir />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Sportwetten haram?“ vorn in Title, H1 und Meta, „Maysir“ in Title und H1 (passt zur Adresse), Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Sportwetten haram? Was Maysir ist und was im Islam als Glücksspiel gilt");
    expect(TITLE_TAG).toBe("Sportwetten haram? Maysir: was als Glücksspiel gilt");
    expect(TITEL).toContain("Maysir");
    expect(TITLE_TAG).toContain("Maysir");
    pruefeKopf(c, {
      hauptwort: "Sportwetten haram?",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "09.12.2026",
    });
  });

  it("Antwort zuerst: Hauptwort vorn, Name Maysir und Zahl der Depots aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort; „Sportwetten haram?“ steht als H1-Wort, die Antwort sagt es als Satz nach den Gelehrten
    pruefeAntwortZuerst(c, { hauptwort: "Sportwetten", namen: ["Maysir"], moneyPage: "/vergleich/depot" });
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime wissen nicht, ob Lotto, Sportwetten oder ein Aktienkauf schon als Glücksspiel zählen\. Hier siehst du/);
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toMatch(/^Sportwetten sind nach den Gelehrten haram: /);
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toContain(`${depotAnzahl} Depots`);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, die Nebenwörter „ist lotto haram“ und „glücksspiel haram“ stehen als H2, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Sind Sportwetten haram?",
        "Was ist Maysir?",
        "Ist Lotto haram?",
        "Ist Glücksspiel haram und warum?",
        "Welche neun Fälle zählen als Glücksspiel und welche nicht?",
        "Warum ist die Sucht ein eigener Punkt?",
        "Kann Investieren zur Wette werden?",
        "Häufige Fragen zu Maysir",
      ],
      fragenWoertlich: ["Sind Sportwetten haram?", "Ist Lotto haram?", "Ist Glücksspiel haram und warum?", "Dürfen Muslime Glücksspiele spielen?"],
    });
  });

  it("Tabelle: neun Fälle wie alt, Lootboxen Maysir, Gewinnspiele ohne Einsatz kein Maysir, Optionen drin, kein „Offen“", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(1);
    expect([...tabellen[0].querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Fall", "Einordnung", "Warum"]);
    const zeilen = [...tabellen[0].querySelectorAll("tbody tr")];
    expect(zeilen.length).toBe(9);
    const einordnung = zeilen.map((z) => nb(z.querySelectorAll("td")[0]?.textContent));
    expect(einordnung[1]).toBe("Maysir");
    expect(einordnung[7]).toBe("Kein Maysir");
    expect(einordnung).not.toContain("Offen");
    expect(nb(zeilen[3].querySelector("th")?.textContent)).toBe("Optionen, Futures und CFDs");
  });

  it("Religiöse Aussagen wie alt: Wettkampfform nur eine zusätzliche Bedingung mancher Rechtsschulen, alter Grund „es entsteht nichts“, geprüfte Firma, kein „ekligen“, Lotto beginnt mit Ja", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).toContain("Manche Rechtsschulen verlangen zusätzlich eine Wettkampfform.");
    expect(t).not.toContain("zählen auch Wettkämpfe dazu");
    expect(t).toContain("Beim Glücksspiel entsteht nichts. Geld wechselt nur die Seite");
    expect(t).not.toContain("Feindschaft");
    expect(t).toContain("Es bleibt ein zulässiger Vertrag.");
    expect(t).toContain("Der Kauf von Anteilen an einer geprüften Firma ist kein Glücksspiel, weil du Miteigentümer wirst.");
    expect(t).not.toContain("Hier stehen neun Fälle mit der Einordnung nach den Aussagen von");
    expect(t).not.toContain("ekligen");
    expect(t).toContain("Ja, Lotto ist Glücksspiel.");
    expect(t).toContain("Nach verbreiteter Auffassung fallen sie unter Maysir.");
  });

  it("Aufrufe: Top 3 der Depots zum Freebie, Selbsttest der Depots, am Ende die Brücke vom Wetten zum Depot mit dem Top-3-Block (SEO118-09), Karte rechts Top 3, im Schluss der Grund und der Knopf zur Nr. 1", () => {
    const c = zeige();
    pruefeAufrufeSeo118(c, {
      top3Titel: `Meine Top 3 Halal-Depots aus ${depotAnzahl}`,
      top3Ziel: TOP3_ZIEL,
      matchTitel: selbsttestTitel("depot", depotAnzahl),
      matchZiel: MATCH_ZIEL,
      nr1Ziel: nr1.anbieter.link!,
    });
    pruefeBrueckeDepot(c, { nr1Name: nr1.anbieter.name, anteilMin: 0.5 });
    expect(nb(c.querySelector('[data-vorlage="bruecke-depot"]')!.textContent)).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots`);
  });


  it("Links: Money Page, Gharar, Trading, Aktien und Versicherungen, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: ["/vergleich/depot", "/blog/gharar", "/blog/ist-trading-haram", "/blog/sind-aktien-haram", "/blog/sind-versicherungen-haram"], geschwisterMin: 4 });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/maysir", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(8);
  });

  it("Zahlen: kein Eurobetrag von Hand im Text außer dem erfundenen „100 €“ im Erklärbild (der Rechtshinweis sagt es)", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?(?:€|Euro)/g)].map((m) => m[0].replace(/\s/g, ""));
    for (const b of betraege) expect(b, `Betrag von Hand: ${b}`).toBe("100€");
    expect(nb(c.textContent)).toContain("Der Betrag im Bild ist ein erfundenes Beispiel.");
  });

  it("Hourani sparsam (Elias SEO110-01): keine Folge, keine Zeitangabe, kein ilmCast im Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|ilmCast/);
    expect(t.split("Hourani").length - 1).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });
});
