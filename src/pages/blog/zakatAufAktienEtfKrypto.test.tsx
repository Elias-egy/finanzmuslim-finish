import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import ZakatAufAktienEtfKrypto, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/ZakatAufAktienEtfKrypto";
import { beitragName } from "@/data/wissenBeitraege";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { DEPOT_TOP3_AUFRUF, PLATZ_EINS_GRUND_DEPOT } from "./aufrufEnde";
import { DESWEGEN_DEPOT } from "./GiroBruecke";
import { TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeTop3Rechts, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W4, Zeile L32: /blog/zakat-auf-aktien-etf-krypto im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
describe("/blog/zakat-auf-aktien-etf-krypto", () => {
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
      <MemoryRouter initialEntries={["/blog/zakat-auf-aktien-etf-krypto"]}>
        <ZakatAufAktienEtfKrypto />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Zakat auf Aktien“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, Jahr nur in der H1", () => {
    const c = zeige();
    expect(TITEL).toBe("Zakat auf Aktien, ETFs und Krypto 2026: So rechnest du");
    expect(TITLE_TAG).toBe("Zakat auf Aktien, ETFs und Krypto: So rechnest du");
    pruefeKopf(c, {
      hauptwort: "Zakat auf Aktien",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "05.09.2026",
      aktualisiert: "09.12.2026", // SEO117 Runde 9: Frage Zakat auf Gold
      jahrInH1: true,
    });
    expect(TITLE_TAG).not.toMatch(/2026/);
  });

  it("Antwort zuerst: Hauptwort vorn, Zakat Rechner und 2,5 Prozent, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Zakat auf Aktien", namen: ["Zakat Rechner"], moneyPage: "/vergleich/depot" });
    // SEO118-09: Hook zuerst, Antwort ohne „Hauptwort“-Vorsatz
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe("Viele Muslime haben ein Depot und wissen nicht, ob sie darauf Zakat zahlen müssen. Hier siehst du, wie du Zakat auf Aktien, ETFs und Krypto rechnest.");
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toMatch(/^Zakat auf Aktien sind 2,5 Prozent, wenn/);
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toContain("2,5 Prozent");
    expect(nb(c.querySelector('[data-vorlage="beitragstext"]')!.querySelectorAll("p")[2].textContent)).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots`);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, die Frage der KI steht wortgleich mit der Antwort in den ersten Sätzen, Absätze kurz", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Wie berechne ich Zakat auf Aktien und ETFs?",
        "Was zählt zur Zakat und was nicht?",
        "Braucht neues Geld ein eigenes Zakat-Jahr?",
        "Wie ist es bei Krypto, Sukuk und Gold?",
        "Welche Schulden darf ich abziehen?",
        "Wohin geht die Zakat?",
        "Wie gehe ich am Stichtag vor?",
        "Häufige Fragen zur Zakat auf Aktien und ETFs",
      ],
      fragenWoertlich: ["Wie berechne ich Zakat auf Aktien und ETFs?"],
    });
    const h2 = [...c.querySelectorAll("h2")].find((h) => h.textContent === "Wie berechne ich Zakat auf Aktien und ETFs?")!;
    const ersteSaetze = nb(h2.parentElement!.querySelector("p")!.textContent).split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");
    expect(ersteSaetze).toContain("Zakat Rechner");
    expect(ersteSaetze).toContain("2,5 Prozent");
  });

  it("Rechnung unverändert: zwei Bemessungen, ein Viertel für langfristig gehaltene Anteile, 2,5 Prozent, kein Wert von 30 Prozent", () => {
    const c = zeige();
    const t = nb(c.querySelector('[data-vorlage="beitragstext"]')!.textContent);
    expect(t).toContain("Ein Viertel des Depotwerts, darauf 2,5 Prozent.");
    expect(t).toContain("2,5 Prozent auf den ganzen Depotwert.");
    expect(t).toContain("Das Viertel ist eine Näherung, kein feststehender Wert.");
    expect(t).toContain("Die Schätzung kommt von der National Zakat Foundation in Großbritannien.");
    expect(t).toContain("2,5 Prozent sind ein Vierzigstel: Von vierzig Teilen gibst du einen ab");
    expect(t).not.toMatch(/30 Prozent|× 30 %/);
    const tabelle = c.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Frage", "Zum Weiterverkauf gehalten", "Langfristig liegen gelassen"]);
  });

  it("Tabellen: Bemessungen, Was zählt mit, Krypto Sukuk Gold", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(3);
    const kopf = (t: Element) => [...t.querySelectorAll("thead th")].map((h) => nb(h.textContent));
    expect(kopf(tabellen[1])).toEqual(["Was", "Zählt es mit?"]);
    expect(kopf(tabellen[2])).toEqual(["Was", "Wie es zählt", "Was gilt"]);
  });

  it("Aufrufe (SEO118-09): Brücke zum Depot am Ende von „Wie berechne ich …“ mit genau einem Aufruf (Top 3 der Depots), kein Aufruf direkt zu Platz 1, rechts derselbe Satz, Schluss mit Platz 1 und Grund", () => {
    const c = zeige();
    const t = c.querySelector('[data-vorlage="beitragstext"]')!;
    const bruecke = t.querySelector('[data-vorlage="bruecke-depot"]')!;
    expect(bruecke).not.toBeNull();
    expect(nb(bruecke.textContent)).toContain(DESWEGEN_DEPOT);
    expect(nb(bruecke.textContent), "kein Name von Platz 1 in der Brücke").not.toContain(nr1.anbieter.name);
    for (const p of bruecke.querySelectorAll("p")) expect(nb(p.textContent).length, nb(p.textContent)).toBeLessThanOrEqual(240);
    const bloecke = [...t.querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3"]);
    expect(bruecke.nextElementSibling).toBe(bloecke[0]);
    expect(nb(bloecke[0].textContent)).toContain(DEPOT_TOP3_AUFRUF.titel);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    pruefeTop3Rechts(c, "depot");
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(nb(schluss.querySelector('[data-vorlage="platz-eins-grund"]')?.textContent)).toBe(nb(PLATZ_EINS_GRUND_DEPOT));
    expect(schluss.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("a")!.getAttribute("href")).toBe(nr1.anbieter.link!);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  });

  it("Links: Money Page, Edelmetalle (Linkplan), Zakat Rechner, Nisab einmal, kein Krypto-Vergleich (gehört zu L30), Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: ["/vergleich/depot", "/vergleich/edelmetalle", "/zakat-rechner", "/blog/nisab", "/blog/sukuk", "/blog/ist-bitcoin-halal", "/blog/ertraege-reinigen", "/blog/sind-aktien-haram", "/blog/dispo-und-schulden"],
      geschwisterMin: 5,
    });
    expect([...c.querySelectorAll('a[href="/vergleich/krypto"]')].length).toBe(0);
    expect([...c.querySelectorAll('a[href="/blog/nisab"]')].length).toBe(1);
    expect([...c.querySelectorAll('a[href="/zakat-rechner"]')].length).toBe(1);
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent).join("|")).not.toMatch(/nisab|zakat rechner|was ist zakat/i);
    expect(nb(c.querySelector('a[href="/zakat-rechner"]')!.textContent)).toBe("Zakat Rechner");
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/zakat-auf-aktien-etf-krypto", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(8);
  });

  it("Zahlen: kein Eurobetrag von Hand außer den erfundenen Beispielen des alten Beitrags", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    const erlaubt = new Set(["8.000€", "2.000€", "50€", "200€"]);
    for (const b of [...t.matchAll(/\d[\d.,]*\s?(?:€|Euro)/g)].map((m) => m[0].replace(/\s/g, ""))) expect(erlaubt.has(b), `Betrag von Hand: ${b}`).toBe(true);
  });

  // SEO118 R10 B5: der Link auf /blog/goldsparplan steht allein in der Gold-Frage, nicht im Absatz mit dem Edelmetall-Vergleich (Prüfung 8b)
  it("SEO118 R10 B5: die Frage „Wie viel Zakat zahlt man auf Gold?“ verlinkt den Goldsparplan mit dem Namen aus dem Register", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Wie viel Zakat zahlt man auf Gold?")!;
    const a = h3.parentElement!.querySelector('a[href="/blog/goldsparplan"]')!;
    expect(a.textContent).toBe(beitragName("/blog/goldsparplan"));
    expect(c.querySelectorAll('a[href="/blog/goldsparplan"]').length).toBe(1);
  });
});
