import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Gharar, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/Gharar";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { pruefeAufrufeSeo118, pruefeBrueckeDepot } from "./aufrufeSeo118";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W5, Zeile L49: /blog/gharar im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. Kein gemessenes Hauptwort. */
describe("/blog/gharar", () => {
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
      <MemoryRouter initialEntries={["/blog/gharar"]}>
        <Gharar />
      </MemoryRouter>,
    ).container;

  it("Kopf: „Was ist Gharar?“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Was ist Gharar? Die unbekannte Komponente im Vertrag");
    pruefeKopf(c, {
      hauptwort: "Was ist Gharar?",
      titel: TITEL,
      titleTag: TITLE_TAG,
      titleHauptwort: "Gharar",
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "09.12.2026",
    });
  });

  it("Antwort zuerst: Name der Seite vorn, Name Hourani und Zahl der Depots aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort mit dem Hauptwort, ohne „Was ist Gharar?“ als Vorsatz
    pruefeAntwortZuerst(c, { hauptwort: "Gharar", namen: ["Gelehrt"], moneyPage: "/vergleich/depot" });
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime wissen nicht, wann Unklarheit in einem Vertrag zum Problem wird\. Hier siehst du/);
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toMatch(/^Gharar ist eine unbekannte Komponente in einem Tauschvertrag/);
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toContain(`${depotAnzahl} Depots`);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was ist Gharar?",
        "Ist jede Unklarheit im Vertrag verboten?",
        "Ist Risiko dasselbe wie Gharar?",
        "Was sind klassische Beispiele für Gharar?",
        "Was ist der Unterschied zwischen Gharar und Maysir?",
        "Woran erkennst du, was in einem Vertrag unbekannt ist?",
        "Welche vier Fragen helfen bei jedem Vertrag?",
        "Wann kann ein Gharar-Vertrag erlaubt werden?",
        "Häufige Fragen zu Gharar",
      ],
      fragenWoertlich: ["Was ist Gharar?"],
    });
  });

  it("Tabelle: nur die Versicherung, wie Hourani sie durchgeht, sechs Fragen", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(1);
    expect([...tabellen[0].querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Frage", "Bei der Versicherung", "Stand"]);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(6);
  });

  it("Aufrufe: Top 3 der Depots zum Freebie, Selbsttest der Depots, am Ende die Brücke von Riba und Gharar zum Depot mit dem Top-3-Block (SEO118-09), Karte rechts Top 3, im Schluss der Grund und der Knopf zur Nr. 1", () => {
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


  it("Links: Money Page, Maysir, Zinsen, Versicherungen, Trading, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: ["/vergleich/depot", "/blog/maysir", "/blog/zinsen-im-islam", "/blog/sind-versicherungen-haram", "/blog/ist-trading-haram"],
      geschwisterMin: 4,
    });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/gharar", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(10);
  });

  it("Alte Fassung ist das Maß: Beispiele der Überlieferung, Risiko ist nicht Gharar, vier Prüffragen und Pflichtversicherung stehen wie alt, keine eigene Einordnung von Optionen als Gharar", () => {
    const t = nb(zeige().textContent);
    for (const w of ["Der Fisch im Wasser", "Das ungeborene Tier", "Der Steinwurf", "Wassermelone", "Verboten ist nicht das Risiko", "Pflichtversicherungen werden milder beurteilt"]) expect(t).toContain(w);
    // Optionen und CFDs: die alte FAQ-Antwort „Nach verbreiteter Auffassung ja“ steht wieder da, ohne eigene Begründung der Seite (Nacharbeit nach P6, G-P6-3).
    expect(t).toContain("Nach verbreiteter Auffassung ja, häufig kommt der Glücksspielcharakter hinzu.");
    expect(t).not.toContain("Gehandelt wird über etwas, das der Verkäufer nicht besitzt");
    expect(t).toContain("Dringlichkeit heißt: Ohne wäre es eine erhebliche Härte, du kämst nur mit großer Mühe zurecht.");
    expect(t).toContain("Notwendigkeit heißt: Es geht wirklich nicht anders, Leben, Gesundheit oder Obdach stehen auf dem Spiel. Deshalb ist beim Zinskredit fast nie Raum für eine Ausnahme.");
    expect(t).toContain("Warum wird die Versicherung milder beurteilt als der Kredit?");
    expect(t).toContain("Gharar ist Unklarheit im Vertrag. Maysir ist Glücksspiel, also ein Geschäft, bei dem der Gewinn der einen Seite der Verlust der anderen ist und beides vom Zufall abhängt.");
    expect(t).not.toContain("dient ausschließlich zu Bildungszwecken");
    expect(t).not.toContain("gibt Positionen von Sheikh Ibrahim Hourani wieder");
  });

  it("Hourani sparsam (Elias SEO110-01): keine Folge, keine Zeitangabe, kein ilmCast im Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|ilmCast/);
    expect(t.split("Hourani").length - 1).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });
});
