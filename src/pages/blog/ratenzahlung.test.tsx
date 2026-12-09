import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import RatenzahlungHaram, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/RatenzahlungHaram";
import { GIRO_TOP3_AUFRUF, PLATZ_EINS_GRUND_GIRO } from "./aufrufEnde";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { giroOhneDispo, giroOhneZinsen } from "@/data/giroRatgeber";
import { ANKER_GIRO, GIRO, NR_EINS, giroAnzahl } from "./bankDaten";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeTop3Rechts, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO112, Elias SEO111-02: Aufruf-Blöcke „Top 3 Konten für Muslime“ ja, Bank-Name nie im Fließtext. Sparen statt Raten ist kurzfristig, darum Konto statt Depot. */

/** SEO107 Nacht (06.12.2026), Helfer W2, Zeile L15: /blog/ratenzahlung-haram als Erklärer im neuen Design (05-system.md Abschnitt 3.4 und 4). */
describe("/blog/ratenzahlung-haram", () => {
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
      <MemoryRouter initialEntries={["/blog/ratenzahlung-haram"]}>
        <RatenzahlungHaram />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Kopf: Hauptwort vorn in Title, H1 und Meta, Title unter 60 (die gemessene Live-Fassung), Meta 150 bis 160, Rubrik Girokonto, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Ist Ratenzahlung haram? Klarna, PayPal und die eine Frage, die 2026 entscheidet");
    expect(TITLE_TAG).toBe("Ist Ratenzahlung haram? Die eine Frage, die entscheidet");
    pruefeKopf(c, { hauptwort: "Ist Ratenzahlung haram?", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Girokonto", veroeffentlicht: "15.08.2026", aktualisiert: "09.12.2026", jahrInH1: true });
  });

  it("Antwort zuerst: Hauptwort vorn, Name aus der H1 und Zahl, Money Page im ersten Drittel; kein Bank-Name im Fließtext, nur in den Aufruf-Blöcken", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Ist Ratenzahlung haram?", namen: ["Klarna", "PayPal"], moneyPage: GIRO });
    // SEO118-09: Hook zuerst, Antwort ohne „Hauptwort“-Vorsatz
    expect(nb(text(c).querySelector("p[data-hook]")!.textContent)).toBe(
      "Das Sofa gefällt dir, und an der Kasse werden dir sofort Raten angeboten. Du fragst dich, ob Ratenzahlung für dich als Muslim erlaubt ist. Hier siehst du, wann sie geht.",
    );
    expect(nb(text(c).querySelector("p[data-antwort-zuerst]")!.textContent)).toMatch(/^Auf die Frage „Ist Ratenzahlung haram\?“ lautet die Antwort: Beim Händler nicht/);
    expect(text(c).querySelector(`a[href="${GIRO}"]`)!.textContent).toBe(ANKER_GIRO);
    const fliesstext = [...text(c).querySelectorAll("p, li")]
      .filter((e) => !e.closest('[data-vorlage="aufruf-block"], [data-vorlage="aufruf-rechts"], [data-vorlage="schluss-aufruf"], [data-vorlage="partner-hinweis"]'))
      .map((e) => nb(e.textContent))
      .join(" ");
    expect(fliesstext).not.toContain(NR_EINS.name);
    expect(fliesstext).not.toMatch(/Norisbank|BBBank|Consorsbank|Traders Place/);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, KI-Frage und Nebenwörter wörtlich, Absätze kurz, keine Verbotswörter, nie „islamische Bank“", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Ist Ratenzahlung haram?",
        "Darf der Ratenpreis höher sein als der Barpreis?",
        "Ist eine 0% Finanzierung haram?",
        "Ist Klarna haram?",
        "Gibt es bei PayPal eine Ratenzahlung ohne Zinsen?",
        "Wie prüfe ich es an der Kasse in dreißig Sekunden?",
        "Wie spare ich statt in Raten zu zahlen?",
        "Häufige Fragen",
      ],
      fragenWoertlich: ["Ist Ratenzahlung haram?", "Ist Klarna haram?", "Gibt es bei PayPal eine Ratenzahlung ohne Zinsen?", "Woran erkenne ich, ob eine Bank dabei ist?", "Ist Ratenzahlung im Islam erlaubt?"],
    });
    expect(nb(text(c).textContent)).not.toMatch(/islamische Bank/i);
    // Antwort unter der KI-Frage: in den ersten Sätzen, unter 240 Zeichen
    const frage = [...c.querySelectorAll("h2")].find((h) => h.textContent === "Ist Ratenzahlung haram?")!;
    const antwort = nb(frage.closest("section")!.querySelector("p")!.textContent);
    expect(antwort).toMatch(/^Ratenzahlung ist nicht automatisch verboten\./);
  });

  it("Aufrufe (SEO118-09): Brücke zum Girokonto in der Frage zur 0% Finanzierung mit genau einem Aufruf (Top 3), kein Aufruf direkt zu Platz 1, rechts derselbe Satz, Schluss mit Platz 1 und Grund", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3"]);
    const bruecken = [...text(c).querySelectorAll('[data-vorlage="bruecke-girokonto"]')];
    expect(bruecken.length).toBe(1);
    const br = nb(bruecken[0].textContent);
    expect(br).toMatch(/tagtäglich mit Zinsen/);
    expect(br).toMatch(/kurzen Check und zehn Minuten Wechsel/);
    expect(br).toMatch(/Girokonto/);
    expect(br, "kein Name von Platz 1 in der Brücke").not.toContain(NR_EINS.name);
    expect(bruecken[0].closest("section")!.querySelector("h2")!.textContent).toBe("Ist eine 0% Finanzierung haram?");
    expect(bruecken[0].nextElementSibling).toBe(bloecke[0]);
    expect(nb(bloecke[0].textContent)).toContain(GIRO_TOP3_AUFRUF.titel);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe(TOP3_ZIEL_KONTO);
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    pruefeTop3Rechts(c, "giro");
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(nb(schluss.textContent)).toContain("Spar statt in Raten: keine Zinsen, kein Dispo, für jeden kostenlos");
    expect(nb(schluss.querySelector('[data-vorlage="platz-eins-grund"]')?.textContent)).toBe(PLATZ_EINS_GRUND_GIRO);
    expect(schluss.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("a")!.getAttribute("href")).toBe(NR_EINS.link!);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
    expect(nb(c.textContent)).not.toContain("laut Anbieter");
    expect(folgt(c.querySelector('[data-vorlage="partner-hinweis"]')!, c.querySelector('[data-vorlage="fragen-offen"]')!)).toBe(true);
  });

  it("Links: Money Page, Geschwister mit dem Namen des Registers, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: [GIRO, "/blog/ist-leasing-haram", "/blog/zinsen-im-islam", "/blog/kreditkarte-halal", "/blog/dispo-und-schulden", "/blog/girokonto-ohne-zinsen"], geschwisterMin: 4 });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/ratenzahlung-haram", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(7);
  });

  it("Inhalt: Beispiel mit Zahlen, Produkte von Klarna und PayPal mit Stand ohne Zinssätze, Zahlen aus den Daten", () => {
    const c = zeige();
    const t = nb(text(c).textContent);
    expect(t).toContain("Das Sofa kostet bar 1.000 € und in 12 Raten zu 100 € zusammen 1.200 €");
    expect(t).toContain("Stand der Seiten 16.09.2026");
    expect(t).toContain(`${giroOhneZinsen} von ${giroAnzahl} Konten`);
    expect(t).toContain(`${giroOhneDispo} wird dir nach der Eröffnung kein Dispo eingeräumt`);
    expect(t).not.toMatch(/10,8\d ?%|11,\d\d ?%|12,49/);
    const tabelle = [...text(c).querySelectorAll("table")].find((x) => x.textContent!.includes("PayPal: Ratenzahlung"))!;
    expect(tabelle.querySelectorAll("tbody tr").length).toBe(6);
  });
});

const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
