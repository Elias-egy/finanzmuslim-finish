import { render } from "@testing-library/react";
import { readFileSync } from "fs";
import path from "path";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalAktien, { AKTUALISIERT, AUSZUG, AUSZUG_ANZAHL, DATEN_AUSSAGEN, FRAGEN, FREEBIE_SEITE, H, LISTE_ANZAHL, META, MUSAFFA_GRENZEN, MUSAFFA_METHODIK, TITEL, TITLE_TAG, VEROEFFENTLICHT } from "./HalalAktien";
import { topDrei } from "@/components/blog/bausteine2";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { halalAnlagen } from "@/data/halalAnlagen";
import { etfListe } from "@/data/halalEtfListe";
import { findPartnerLink } from "@/data/partnerLinks";
import { PRUEFSTAND, aktien } from "@/data/top100Aktien";
import { SCREENER_TITEL } from "@/pages/VergleichScreener";
import { TITEL as TITEL_SIND_AKTIEN_HARAM } from "@/pages/wissen/SindAktienHalal";
import { TITEL as TITEL_HALAL_ETF } from "./HalalEtf";
import { TITEL as TITEL_HALAL_INVESTIEREN } from "./HalalInvestieren";
import { nbsp, ohneKarte, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { pruefeAufrufeDepotStandard } from "./aufrufeSeo118";
import { ohneQuellen, pruefeAntwortZuerst, pruefeQuellenGelehrte } from "./wissenPruefung";

const nb = nbsp;
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
const NR1 = topDrei()[0].anbieter;

/**
 * SEO107 Nacht, Bau-Helfer N2 (06.12.2026): /blog/halal-aktien, Zeile N03 der Bauliste, Art Guide (05-system.md 3.5).
 * Namen nur aus top100Aktien.ts (Elias SEO107-01: höchstens 20 Namen als Tabelle, mit Quelle Musaffa und Stand), für die ganze Liste der Link zum Freebie.
 */
describe("/blog/halal-aktien", () => {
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
      <MemoryRouter initialEntries={["/blog/halal-aktien"]}>
        <HalalAktien />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;
  const abschnitt = (c: HTMLElement, id: string) => c.querySelector(`#${id}`)!.closest("section")!;

  it("Kopf: Hauptwort „Halal Aktien“ wortgleich vorn in Title, H1, Meta; Title unter 60 ohne Jahr, Jahr in der H1, Meta 150 bis 160, eine H1, Rubrik Aktien", () => {
    const c = zeige();
    expect(TITLE_TAG).toBe("Halal Aktien: der komplette Guide mit Liste");
    expect(TITEL).toBe("Halal Aktien in 2026: der komplette Guide mit Liste");
    for (const t of [TITEL, TITLE_TAG, META]) expect(t.startsWith("Halal Aktien"), t).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITLE_TAG).not.toMatch(/2026/);
    expect(TITEL).toMatch(/2026/);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Aktien / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 06\.12\.2026.*Aktualisiert 09\.12\.2026/);
    expect(VEROEFFENTLICHT.text).toBe("06.12.2026");
    expect(AKTUALISIERT.text).toBe("09.12.2026"); // SEO117 Runde 3, Runde 8
    // Muster der Art: kein „besten“, kein „Halal ETF“ im Titel (das Wort gehört /blog/halal-etf)
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/beste|Halal ETF|sind aktien haram/i);
  });

  it("Antwort zuerst: Hauptwort vorn, Zahl, Prüfer, Stand und Name der Nr. 1 aus den Daten, unter 300 Zeichen; Money Page im zweiten Absatz", () => {
    const c = zeige();
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort mit dem Hauptwort
    pruefeAntwortZuerst(c, { hauptwort: "Halal Aktien", namen: [topDrei()[0].anbieter.name], moneyPage: "/vergleich/depot" });
    expect(nb(text(c).querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime kaufen Aktien und wissen nicht, ob die Firma halal ist\. Hier siehst du/);
    const erste = text(c).querySelector("p[data-antwort-zuerst]")!;
    const t = nb(erste.textContent);
    expect(t.startsWith("Halal Aktien sind Aktien von Firmen")).toBe(true);
    expect(t).toContain(`Meine Liste nennt ${aktien.length} davon, geprüft von Musaffa, Stand ${PRUEFSTAND}.`);
    expect(t).toContain(`vorn liegt ${NR1.name}.`);
    expect(t.length).toBeLessThan(300);
    expect(NR1.name).toBe("S Broker");
    const zweite = text(c).querySelectorAll("p")[2];
    expect(zweite.querySelector('a[href="/vergleich/depot"]')!.textContent).toBe(ANKER_VERGLEICH["/vergleich/depot"]);
    expect(nb(zweite.textContent)).toContain(`Alle ${depotAnzahl} Depots`);
  });

  it("drei Blöcke top3, match, eins nach dem Muster der Depot-Seiten (pruefeAufrufe): Ordnung, Ziele, Knopftexte, Nr. 1 aus den Daten, danach kein Aufruf, genau ein PartnerHinweis", () => {
    const c = zeige();
    // SEO118-09: Top 3, Selbsttest, Top 3 („Entdecke …“) statt Platz 1 im Text; rechts Top 3, im Schluss der Grund für Platz 1
    pruefeAufrufeDepotStandard(c);
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(Boolean(bloecke[0].compareDocumentPosition(c.querySelector(`#${H.was.id}`)!) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    expect(Boolean(c.querySelector(`#${H.kurz.id}`)!.compareDocumentPosition(bloecke[0]) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    // der Partnerlink steht erst ab Block 3 und im Schluss: im Text vor Block 1 kein /out/-Link
    const vorBlock1 = [...text(c).querySelectorAll('a[href^="/out/"]')].filter((a) => Boolean(a.compareDocumentPosition(bloecke[0]) & Node.DOCUMENT_POSITION_FOLLOWING));
    expect(vorBlock1).toEqual([]);
  });

  it("Überschriften: jede H2 außer „Kurz gesagt“ und „Häufige Fragen“ eine Frage, KI-Fragen wörtlich, Nebenwörter „halal aktien liste“, „halal aktien kaufen“, „islamkonforme aktien“, „halal aktien app“ im Text, erster Satz unter jeder Frage-H2 unter 300 Zeichen", () => {
    const c = zeige();
    const h2 = [...text(c).querySelectorAll("h2")].map((h) => h.textContent!);
    expect(h2).toEqual([...Object.values(H).map((h) => h.text), "Quellen"]);
    for (const t of h2.filter((x) => x !== H.kurz.text && x !== H.fragen.text && x !== "Quellen")) expect(t.endsWith("?"), t).toBe(true);
    for (const f of ["Welche Aktien sind halal und wo finde ich eine Liste?", "Wie prüfe ich, ob eine Aktie halal ist?"]) expect(h2).toContain(f);
    // SEO112 (Prüfer B 12): „Wo kann ich als Muslim traden?“ gehört /blog/ist-trading-haram, hier steht der Inhalt am Ende von „Wie kann ich Halal Aktien kaufen?“ mit Link
    expect(h2).not.toContain("Wo kann ich als Muslim traden?");
    expect(h2.some((x) => /Halal Aktien kaufen/.test(x))).toBe(true);
    expect(h2.some((x) => /Islamkonforme Aktien/.test(x))).toBe(true);
    const t = nb(text(c).textContent);
    expect(t).toMatch(/Liste/);
    expect(FRAGEN.map((f) => f.frage)).toContain("Gibt es eine App für Halal Aktien?");
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      expect(nb(p.textContent).split(/(?<=[.!?:])\s+/)[0].length).toBeLessThan(300);
    }
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(fragen).toEqual(FRAGEN.map((f) => f.frage));
  });

  it("Namen: nur aus top100Aktien.ts, höchstens 20, in der Tabelle mit Quelle Musaffa und Stand 01.11.2026, kein Name im Fließtext, keine Kaufempfehlung, kein „beste Aktie“", () => {
    const c = zeige();
    expect(Object.values(DATEN_AUSSAGEN).every(Boolean), JSON.stringify(DATEN_AUSSAGEN)).toBe(true);
    expect(PRUEFSTAND).toBe("01.11.2026");
    expect(AUSZUG_ANZAHL).toBeLessThanOrEqual(20);
    expect(AUSZUG.length).toBe(AUSZUG_ANZAHL);
    expect(LISTE_ANZAHL).toBe(100);
    const tabelle = abschnitt(c, H.liste.id).querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Aktie", "Rang", "Kürzel", "Bekannt für", "Prüfung von Musaffa, Stand"]);
    const zeilen = [...tabelle.querySelectorAll("tbody tr")];
    expect(zeilen.length).toBe(AUSZUG_ANZAHL);
    zeilen.forEach((r, i) => {
      const a = aktien[i];
      expect(nb(r.querySelector("th")!.textContent)).toBe(a.name);
      expect([...r.querySelectorAll("td")].map((td) => nb(td.textContent))).toEqual([String(a.rang), a.ticker, a.bekanntFuer, `Halal, ${PRUEFSTAND}`]);
      expect(a.status).toBe("Halal");
      expect(a.quelle).toBe("M");
    });
    const fig = tabelle.closest("figure")!.textContent!;
    expect(fig).toContain(`Halal-Screening: Musaffa-Einzelprüfung, Stand ${PRUEFSTAND}, Methodik auf Basis der AAOIFI-Kriterien.`);
    expect(fig).toContain(`Auszug aus ${LISTE_ANZAHL} Aktien, Ränge 1 bis ${AUSZUG_ANZAHL} meiner Liste.`);
    // außerhalb der Tabelle keiner der 100 Namen im Text (Namen nur mit Quelle und Stand)
    const ohneTabelle = text(c).cloneNode(true) as Element;
    ohneTabelle.querySelectorAll("table, figure").forEach((x) => x.remove());
    const rest = nb(ohneTabelle.textContent);
    for (const a of aktien) if (a.name.length > 3) expect(rest.includes(a.name), a.name).toBe(false);
    const ganz = nb(text(c).textContent);
    expect(ganz).toContain("Halal-Screening und Boykottprüfung sind zwei getrennte Prüfungen, diese Liste bildet nur die erste ab.");
    expect(ganz).not.toContain("Zu Musaffa besteht keine Partnerschaft");
    expect(ganz).not.toContain("keine Anlageberatung");
    expect(ganz).not.toMatch(/Kaufempfehlung|beste Aktie|beste Aktien|bester Wert|jetzt kaufen|Kursziel|Rendite/i);
    // der Link zur ganzen Liste führt zum vorhandenen Freebie
    const freebie = text(c).querySelector(`a[href="${FREEBIE_SEITE}"]`)!;
    expect(freebie.textContent).toBe("100 bekannte Aktien, einzeln geprüft");
    expect(FREEBIE_SEITE).toBe("/vorlagen/top-100-halal-aktien/voll-8mq4");
  });

  it("Religiöse Sätze: jedes halal und haram trägt seine Zuschreibung (Hourani, „nach ihm“, „er“ oder ein Gelehrter, ohne Folge und Zeit im Text, oder der Prüfer Musaffa), die Seite urteilt nicht selbst, keine Grenzwerte", () => {
    const c = zeige();
    const t = nb(text(c).textContent);
    expect(t).toContain("Selbst prüfen musst du nicht. Ein zertifizierter Halal ETF macht das für dich, bei einzelnen Aktien hilft eine App.");
    expect(t).toContain("Bei CFDs und Optionen besitzt du nichts. Beim Hebel leiht dir der Broker Geld gegen Zins.");
    expect(t).not.toMatch(/Fatwa der Seite.*Fatwa der Seite|IIFA|Schuldenquote|\d+\s?%\s?Schulden|Prozent der Einnahmen|Toleranz/i);
    expect(t).not.toMatch(/Erst wenn beides passt, ist die Aktie halal|damit haram|Darum fällt beides weg|Kauf sie nicht/);
    // Jeder Absatz mit „haram“ oder „halal nennt“ nennt Hourani, „nach ihm“, „er“ oder einen Gelehrten (Folge und Zeit stehen als Kommentar im Code, SEO110-01); Absätze mit „ist halal/haram“ nennen Prüfer oder Hourani
    for (const p of text(c).querySelectorAll("p, li")) {
      if (p.closest("table, figure")) continue;
      const kopie = p.cloneNode(true) as Element;
      kopie.querySelectorAll("a").forEach((x) => x.remove());
      const s = nb(kopie.textContent);
      if (/\bharam\b|nennt er die Aktie halal/i.test(s)) {
        expect(s, s).toMatch(/Sheikh Ibrahim Hourani|nach ihm|nennt er die Aktie halal|einem Gelehrten|Gelehrt/);
        expect(s, s).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d/);
      }
      if (/\b(ist|sind) (eine )?(halal|haram)\b/i.test(s) && !/Aktie ist halal\?|Ob sie halal ist|Halal Aktien sind Aktien von Firmen, die ein Prüfer/.test(s)) {
        expect(s, s).toMatch(/Sheikh Ibrahim Hourani|Prüfer|Musaffa|Gelehrt/);
      }
    }
    expect(c.textContent).not.toContain("Aussagen zu halal und haram geben Gelehrte und die genannten Prüfer wieder.");
    expect(c.textContent).not.toContain("keine Fatwa der Seite");
    expect(abschnitt(c, H.was.id).querySelector(`a[href="/blog/sind-aktien-haram"]`)!.textContent).toBe(TITEL_SIND_AKTIEN_HARAM);
    // keine eigene H2 zu „sind aktien haram“
    expect([...c.querySelectorAll("h2")].some((h) => /haram/i.test(h.textContent ?? ""))).toBe(false);
  });

  it("Abgrenzung: /halal-anlagen als Datenbank der Fonds in der Liste, kein Satz „im Die …“ vor einem Linktext, Prüf-Apps nur einmal verlinkt", () => {
    const c = zeige();
    const t = nb(text(c).textContent);
    expect(abschnitt(c, H.liste.id).textContent).toContain("Meine Liste führt einzelne Aktien. Die Fonds mit Nachweis stehen auf einer eigenen Seite: Halal Anlagen Datenbank.");
    expect(abschnitt(c, H.liste.id).querySelector('a[href="/halal-anlagen"]')).not.toBeNull();
    expect(t).not.toMatch(/\b(im|in der|in dem|beim|vom|zum|zur) (Die|Der|Das|Halal|Halal-|Alle) [A-ZÄÖÜ]/);
    expect(t).not.toMatch(/\b(im|in der) (Die besten|Halal Check für Aktien|Halal ETF)/);
    expect(text(c).querySelectorAll('a[href="/vergleich/screening-apps"]').length).toBe(1);
  });

  it("Zinsaussagen stehen ohne „laut Anbieter“: Antwort zuerst, Kaufen, Traden, Schluss, Karte rechts, Meta", () => {
    const c = zeige();
    expect(META).toMatch(/ohne Zinsen/);
    expect(META).not.toMatch(/laut Anbieter/i);
    expect(nb(text(c).querySelector("p")!.textContent)).not.toMatch(/laut Anbieter/i);
    for (const p of c.querySelectorAll("p, h2, h3, a, button, li")) {
      if (p.closest("nav, header, [data-vorlage='inhalt'], table")) continue;
      if (p.querySelector("p, li, a")) continue;
      const s = nb(p.textContent);
      if (/ohne Zinsen|0 % Zinsen|Zinsen aufs Guthaben/.test(s) && !/Zinsen und dem|Zinsen, in/.test(s)) {
        if (/^Antwort/.test(s)) continue;
        expect(s, s).not.toMatch(/laut Anbieter/i);
      }
    }
    // SEO118-09: der Schluss trägt den Titel, die Karte rechts den Top-3-Satz
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toMatch(/Halal\ Aktien\ kaufen\ ohne\ Zinsen\ aufs\ Guthaben:\ mein\ Platz\ 1\ unter \d+ Depots/);
    expect(nb(c.textContent)).not.toMatch(/laut Anbieter/i);
  });

  it("Zahlen aus den Daten: Zählung der Depots ohne Zinsen, Order und Halal-ETF-Zahl der drei vorderen Depots, Aktienfonds und Kosten, Positionen des ETFs, Sparplan ab", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).toContain(`${depotOhneZinsen} der ${depotAnzahl} Depots aus unserem Vergleich kannst du ohne Zinsen nutzen.`);
    const tabelle = abschnitt(c, H.kaufen.id).querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Depot", "Order", "Halal ETFs und Fonds"]);
    expect([...tabelle.querySelectorAll("th, td")].filter((x) => /Platz/.test(nb(x.textContent)))).toEqual([]);
    expect(tabelle.closest("figure")!.textContent).toContain("Stand 06.12.2026");
    const zeilen = [...tabelle.querySelectorAll("tbody tr")];
    const drei = topDrei();
    expect(zeilen.length).toBe(3);
    zeilen.forEach((r, i) => {
      expect(nb(r.querySelector("th")!.textContent)).toBe(drei[i].anbieter.name);
      expect(nb(r.querySelectorAll("td")[0].textContent)).not.toBe(`${drei[i].platz} von ${depotAnzahl}`);
      expect(r.querySelectorAll("td").length).toBe(2);
    });
    const fonds = halalAnlagen.filter((a) => a.kategorie === "aktien");
    expect(t).toContain(`${fonds.length} Aktienfonds mit Nachweis, der günstigste kostet ${Math.min(...fonds.map((a) => a.kosten)).toLocaleString("de-DE", { minimumFractionDigits: 2 })} Prozent im Jahr`);
    expect(t).toContain(`${etfListe[0].name} laut justETF ${etfListe[0].positionen}`);
    const etfTabelle = abschnitt(c, H.etf.id).querySelector("table")!;
    expect(nb(etfTabelle.textContent)).toContain(`beim ${etfListe[0].name} ${etfListe[0].positionen}`);
    expect(nb(abschnitt(c, H.kaufen.id).textContent)).toContain(`Bei ${NR1.name} gilt: Dein Guthaben auf dem Verrechnungskonto hat 0 % Zinsen.`);
  });

  it("Regeln: Wortverbote, kein Gedankenstrich, kein „beste“ außer in Linktexten, Absätze höchstens 240 Zeichen, keine neuen Stichwörter, Länge", () => {
    const c = zeige();
    pruefeText(c);
    const t = ohneKarte(c);
    expect(t).not.toMatch(/[–—]/);
    expect(t).not.toMatch(/einfach erklärt|getestet|meine Erfahrung|islamische Bank/);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    // keine Instagram-Stichwörter im Text (nur LISTE, GUIDE, VERTRAG bleiben, hier keines)
    expect(t).not.toMatch(/Kommentiere|Stichwort|\bAKTIE\b|\bLISTE\b/);
    const woerter = nb(text(c).textContent).split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(800);
  });

  it("Links: jedes Ziel ist eine Route, Partnerlinks in partnerLinks.ts, Money Page im ersten Drittel, Geschwister mit Titel als Linktext, Alt-Texte", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    for (const a of c.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href")!;
      if (/^(https?:|#|mailto:)/.test(href)) continue;
      const pfad = href.split(/[?#]/)[0];
      expect(pfad, href).not.toBe("/blog/halal-aktien");
      if (pfad.startsWith("/out/")) {
        expect(findPartnerLink(pfad.slice(5)), href).toBeTruthy();
        expect(a.getAttribute("rel"), href).toBe("sponsored nofollow");
      } else if (pfad.startsWith("/vorlagen/") && pfad.split("/").length === 4) {
        expect(ROUTEN.has("/vorlagen/:slug/:schluessel"), href).toBe(true);
      } else expect(ROUTEN.has(pfad), href).toBe(true);
    }
    const links = [...text(c).querySelectorAll("a")];
    const erster = links.findIndex((a) => a.getAttribute("href") === "/vergleich/depot");
    expect(erster).toBeGreaterThanOrEqual(0);
    const gesamt = nb(text(c).textContent).length;
    const davor = nb(text(c).textContent.slice(0, text(c).textContent!.indexOf(links[erster].textContent!))).length;
    expect(davor / gesamt).toBeLessThan(0.34);
    const sib: [string, string][] = [
      ["/blog/sind-aktien-haram", TITEL_SIND_AKTIEN_HARAM],
      ["/blog/halal-etf", TITEL_HALAL_ETF],
      ["/blog/halal-investieren", TITEL_HALAL_INVESTIEREN],
      ["/vergleich/screening-apps", SCREENER_TITEL],
    ];
    for (const [href, titel] of sib) expect(text(c).querySelector(`a[href="${href}"]`)!.textContent, href).toBe(titel);
    expect(text(c).querySelector('a[href="/halal-anlagen"]')).not.toBeNull();
  });

  it("FAQ und Schema: FAQPage gleich den sichtbaren Fragen, BlogPosting, Brotkrumen, Person, Organization", () => {
    const c = zeige();
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const antworten = [...faq.querySelectorAll("h3")].map((h) => nb(h.parentElement!.textContent));
    expect(antworten[0]).toContain(`${LISTE_ANZAHL} bekannte Aktien, einzeln geprüft von Musaffa, Stand ${PRUEFSTAND}.`);
    expect(antworten[1]).toContain(`alle ${LISTE_ANZAHL} Namen`);
    expect(antworten[3]).toContain(`bei ${NR1.name} kostet sie`);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const typ = (x: string) => knoten.find((k) => k["@type"] === x);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(typ("FAQPage").mainEntity.map((q: { name: string }) => q.name)).toEqual([...faq.querySelectorAll("h3")].map((h) => h.textContent));
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
    expect(typ("Person")).toBeTruthy();
    expect(typ("Organization")).toBeTruthy();
  });

  it("Hourani sparsam (Elias SEO110-01): keine Folge, keine Zeitangabe, kein ilmCast im Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|ilmCast/);
    expect(t.split("Hourani").length - 1).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });

  // SEO117 Runde 3 (wettbewerb-runde3.md, halal aktien 1 und 2): Grenzzahlen nur als die drei Grenzen des Prüfers Musaffa mit Link auf seine Methodik, sonst keine Grenzwerte.
  it("SEO117 R3: die drei Grenzen von Musaffa stehen als Tabelle mit Quelle unter „Wie prüfe ich …?“, dazu ein Satz zur Dividende mit Link auf Erträge reinigen", () => {
    const c = zeige();
    const ab = abschnitt(c, H.pruefen.id);
    const tabelle = ab.querySelector("table")!;
    expect([...tabelle.querySelectorAll("tbody th")].map((th) => nb(th.textContent))).toEqual(MUSAFFA_GRENZEN.map((z) => z.merkmal));
    expect(tabelle.closest("figure")!.querySelector(`a[href="${MUSAFFA_METHODIK}"]`)).not.toBeNull();
    expect(ab.querySelector('a[href="/blog/ertraege-reinigen"]')).not.toBeNull();
  });
});
