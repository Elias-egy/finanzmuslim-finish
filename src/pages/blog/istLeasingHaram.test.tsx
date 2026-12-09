import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IstLeasingHaram, { FRAGEN, IONIQ, META, TITEL, TITLE_TAG, polster } from "@/pages/wissen/IstLeasingHaram";
import { DEPOT_TOP3_AUFRUF, PLATZ_EINS_GRUND_DEPOT } from "./aufrufEnde";
import { DESWEGEN_DEPOT } from "./GiroBruecke";
import { TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { depotAnzahl } from "@/data/depotRatgeber";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeTop3Rechts, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W1, Zeile L08: /blog/ist-leasing-haram im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
const NR1 = topDrei()[0];
describe("/blog/ist-leasing-haram", () => {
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
      <MemoryRouter initialEntries={["/blog/ist-leasing-haram"]}>
        <IstLeasingHaram />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Ist Leasing haram? Wann es 2026 halal ist: 5 Punkte");
    expect(TITLE_TAG).toBe("Ist Leasing haram? Wann Leasing halal ist: 5 Punkte");
    pruefeKopf(c, {
      hauptwort: "Ist Leasing haram",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "09.12.2026",
      jahrInH1: true,
    });
  });

  it("Hook (SEO118-09), dann die Antwort mit dem Hauptwort, Zahl aus den Daten, Depot-Vergleich im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Ist Leasing haram", namen: ["Auto-Abo"], moneyPage: "/vergleich/depot" });
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe(
      "Du brauchst ein Auto, und das Autohaus bietet dir Leasing an. Hier siehst du, ob das für dich als Muslim geht und welche Wege zum Auto bleiben.",
    );
    const t = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(t).toMatch(/^Beim üblichen Leasing aus dem Autohaus lautet die Antwort auf „Ist Leasing haram\?“ fast immer ja/);
    expect(t).toContain("3 von 5 Wegen zum Auto gehen");
  });

  it("Überschriften: jede H2 eine Frage, die Frage der Zeile wörtlich als H2, Absätze kurz, keine Verbotswörter, keine Gedankenstriche", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Ist Leasing haram?",
        "Woran erkennst du, ob ein Leasingvertrag halal ist?",
        "Ist Leasing ohne Zinsen halal?",
        "Welche Wege zum Auto gibt es?",
        "Ist ein Auto-Abo halal?",
        "Was ist mit Restwert, Kauf am Ende und Ballonfinanzierung?",
        "Wie kommst du ohne Leasing an ein Auto?",
        "Leasingrate oder Depot: Was wäre aus deiner Rate geworden?",
        "Häufige Fragen zu Leasing im Islam",
      ],
      fragenWoertlich: ["Ist Leasing haram?", "Gibt es in Deutschland Halal-Leasing?"],
    });
  });

  it("Tabellen: fünf Punkte im Vertrag, fünf Wege zum Auto mit Sprung zum Abschnitt, drei davon gehen", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(2);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(5);
    expect(tabellen[1].querySelectorAll("tbody tr").length).toBe(5);
    const sprung = [...tabellen[1].querySelectorAll("tbody th a")].map((a) => a.getAttribute("href")!.slice(1));
    expect(sprung.length).toBe(5);
    for (const id of sprung) expect(c.querySelector(`[id="${id}"]`), id).not.toBeNull();
    expect([...tabellen[1].querySelectorAll("tbody tr")].filter((r) => /fällt weg/.test(r.textContent ?? "")).length).toBe(2);
  });

  it("Aufrufe (SEO118-09): Brücke zum Depot nach dem Rechner mit genau einem Aufruf (Top 3 der Depots), kein Aufruf direkt zu Platz 1, rechts derselbe Satz, Schluss mit Platz 1 und Grund", () => {
    const c = zeige();
    const t = c.querySelector('[data-vorlage="beitragstext"]')!;
    const bruecke = t.querySelector('[data-vorlage="bruecke-depot"]')!;
    expect(bruecke).not.toBeNull();
    expect(bruecke.closest("section")!.querySelector("h2")!.textContent).toBe("Leasingrate oder Depot: Was wäre aus deiner Rate geworden?");
    expect(nb(bruecke.textContent)).toContain(DESWEGEN_DEPOT);
    expect(nb(bruecke.textContent), "kein Name von Platz 1 in der Brücke").not.toContain(NR1.anbieter.name);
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
    expect(schluss.querySelector("a")!.getAttribute("href")).toBe(NR1.anbieter.link!);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  });

  it("Links: Depot-Vergleich, ETF-Sparplan-Vergleich (Linkplan) nach dem Rechner, Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: ["/vergleich/depot", "/vergleich/etf-sparplan", "/blog/ratenzahlung-haram", "/blog/auto-kaufen-ohne-zinsen", "/blog/sind-versicherungen-haram"] });
    const rechner = c.querySelector("#leasing-rate")!;
    const etf = c.querySelector('a[href="/vergleich/etf-sparplan"]')!;
    expect(rechner.compareDocumentPosition(etf) & Node.DOCUMENT_POSITION_FOLLOWING, "ETF-Sparplan-Link nach dem Rechner").toBeTruthy();
  });

  it("Rechner und Video: Rechner mit Rate, Anzahlung und Laufzeit, Video mit Kapiteln; IONIQ und polster bleiben als Export", () => {
    const c = zeige();
    expect(c.querySelector("#leasing-rate")).not.toBeNull();
    expect(c.querySelector("#leasing-sonder")).not.toBeNull();
    expect(c.querySelectorAll('[role="group"][aria-label="Laufzeit in Monaten"] button').length).toBe(3);
    expect(c.querySelector("figure button, figure a")).not.toBeNull();
    expect(IONIQ).toEqual({ abo: 602, leasing: 399, anzahlung: 4000 });
    expect(typeof polster).toBe("function");
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization, VideoObject; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/ist-leasing-haram", faqFragen: FRAGEN.map((f) => f.frage) });
    const typen = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]).map((g: { "@type": string }) => g["@type"]);
    });
    expect(typen).toContain("VideoObject");
  });

  it("Religiöse Aussagen: kein Gelehrter mit Namen, Selbstständige und bestehende Verträge nur über einen Gelehrten", () => {
    const c = zeige();
    const t = ohneQuellen(c.querySelector('[data-vorlage="beitragstext"]') as HTMLElement);
    expect(t).not.toMatch(/Hourani|Ibn Abidin|Usmani/);
    expect(t).toContain("klärst du mit einem Gelehrten");
  });

  it("Zahlen: Beträge von Hand nur in den Beispielen (300, 10.000, 12.000, 100 Euro); die Beträge des Rechners kommen aus der Rechnung und den Kursen", () => {
    const c = zeige();
    const kopie = c.querySelector('[data-vorlage="beitragstext"]')!.cloneNode(true) as Element;
    kopie.querySelector("#leasing-rate")!.closest("div.bg-card")!.remove();
    const t = nb(kopie.textContent);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?€/g)].map((m) => m[0].replace(/\s/g, ""));
    const erlaubt = new Set(["300€", "10.000€", "12.000€", "100€", "602€", "399€", "4.000€"]);
    // Die Ersparnis des Abos im Jahr (1.600 €) wird aus `rechnung` in src/data/autoAboCheck.ts gerechnet, nicht getippt.
    const fremd = betraege.filter((b) => !erlaubt.has(b) && b !== "1.600€");
    // Die Rechenbeispiel-Summe („heute rund X €“) kommt aus polster und den Kursen, nie von Hand.
    expect(fremd.length, `Beträge von Hand: ${fremd.join(", ")}`).toBeLessThanOrEqual(1);
    if (fremd.length) expect(t).toContain(`Als Sparplan wären es heute rund ${fremd[0].replace("€", " €")}`);
  });

  it("Länge: Wissensbeitrag 1.200 bis 2.200 Wörter (Zählung wie der Prüftext)", () => {
    const c = zeige();
    const w = nb(c.textContent).split(" ").length;
    expect(w, `Wörter: ${w}`).toBeGreaterThanOrEqual(1200);
    expect(w, `Wörter: ${w}`).toBeLessThanOrEqual(2200);
  });

  // SEO118 R10 B5: Weg in den Geschäftskonto-Vergleich aus der Frage zu Selbstständigen, Linktext gleich Seitenname
  it("SEO118 R10 B5: die Frage zu Selbstständigen und Firmen verlinkt den Geschäftskonto Vergleich", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Ist Leasing für Selbstständige und Firmen erlaubt?")!;
    expect(h3.parentElement!.querySelector('a[href="/vergleich/geschaeftskonto"]')!.textContent).toBe("Geschäftskonto Vergleich");
  });
});
