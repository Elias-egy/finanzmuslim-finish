import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalEtf, { etfListe } from "./blog/HalalEtf";
import { SPENDE_BELEG_ISHARES, anker, anlageVon, etfListe as etfListeAlle, etfsBei, etfsMitSpendeBeleg, kaufbarBei, sparplanAnzahl } from "@/data/halalEtfListe";
import { depotAnzeige } from "@/data/anzeige/depot";
import { existsSync, readFileSync } from "fs";
import path from "path";
import { MATCH_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { DEPOT_AUFRUF_ZIEL, SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { TOP3_ZIEL } from "@/config/top3Ziel";
import { ANKER_OESTERREICH, ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { ANTWORT_ZUERST, BLEIBT_HALAL_DATEN, GESAMT_DE, MATRIX_DEPOTS, TITEL, TITLE_TAG, VORN_SATZ, fotoAdresse, matrixZelle } from "./blog/HalalEtf";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "./blog/aufrufEnde";
import { pruefeTop3Rechts } from "./blog/wissenPruefung";

const nb = (s: string | null | undefined) => (s ?? "").replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();

/** Liegt das Foto wirklich im Ordner public? (D11: ein Eintrag greift nur, wenn die Datei da ist.) */
const zahlWortTest = (n: number) => ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn"][n];
const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../public", src.replace(/^\//, "")));

// SEO81 (25.11.2026): Fließtext und Tabelle von /blog/halal-etf nannten verschiedene Depotzahlen (Text 27, Tabelle 34).
// Der Text rechnet jetzt aus denselben Quellen wie Karte und Tabelle; dieser Test hält das fest.
describe("/blog/halal-etf: Zahlen in Text und Tabelle gleich", () => {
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
      <MemoryRouter initialEntries={["/blog/halal-etf"]}>
        <HalalEtf />
      </MemoryRouter>,
    ).container;

  /** Zahl aus „Kaufbar bei N Depots“ im Eintrag, je ETF-Zeile (SEO99: die Spalte „Depots“ der Tabelle ist in den Eintrag gewandert). */
  const eintragsZahlen = (c: HTMLElement) =>
    etfListe.map((e) => {
      const text = c.querySelector(`article#${anker(e)}`)!.textContent ?? "";
      const m = /Kaufbar bei (\d+) Depots/.exec(text);
      expect(m, `Platz ${e.platz}: „Kaufbar bei N Depots“ fehlt im Eintrag`).not.toBeNull();
      return Number(m![1]);
    });

  it("die Tabelle nennt alle ETFs, jeder Eintrag zeigt die berechnete Zahl", () => {
    const c = zeige();
    const zeilen = c.querySelector("table")!.querySelectorAll("tbody tr");
    expect(zeilen.length).toBe(etfListe.length);
    expect(eintragsZahlen(c)).toEqual(etfListe.map((e) => kaufbarBei(e.isin).length));
  });

  it("jeder Eintrag nennt im Text dieselbe Kaufbar-Zahl wie die Berechnung", () => {
    const c = zeige();
    const zahlen = eintragsZahlen(c);
    etfListe.forEach((e, i) => {
      const text = c.querySelector(`article#${anker(e)}`)!.textContent ?? "";
      const treffer = [...text.matchAll(/(?:kannst du ihn bei|kaufbar bei) (\d+)/gi)].map((m) => Number(m[1]));
      expect(treffer.length, `Platz ${e.platz}`).toBeGreaterThan(0);
      for (const zahl of treffer) expect(zahl, `Platz ${e.platz}`).toBe(zahlen[i]);
    });
  });

  // Prüfliste B10 (SEO100): „Das Wichtigste“-Kasten raus, dafür die H2 „Kurz gesagt: die besten Halal ETFs“. Runde 2 (R9): der Absatz mit der Depotzahl
  // von Platz 1 ist dort weggefallen, die Zahl steht beim Eintrag und stimmt mit der Berechnung.
  it("„Kurz gesagt“ hat keinen Kasten, die Zahl von Platz 1 steht beim Eintrag aus der Berechnung", () => {
    const c = zeige();
    expect(c.querySelector("#das-wichtigste")).toBeNull();
    expect(c.querySelector("h2#kurz-gesagt")!.closest("section")!.querySelectorAll('ul[data-liste="kurz-ueberblick"] li').length).toBe(etfListe.length);
    expect(eintragsZahlen(c)[0]).toBe(kaufbarBei(etfListe[0].isin).length);
  });

  it("jede Sparplan-Zahl im Text ist die berechnete", () => {
    const c = zeige();
    const alles = c.textContent ?? "";
    const erlaubt = new Set(etfListe.map((e) => sparplanAnzahl(e)));
    for (const m of alles.matchAll(/Sparplan (?:darauf )?(?:bieten|bei) (\d+) Depots|bei (\d+) Depots als Sparplan/g)) {
      expect(erlaubt.has(Number(m[1] ?? m[2]))).toBe(true);
    }
    const eins = c.querySelector(`article#${anker(etfListe[0])}`)!.textContent ?? "";
    expect(eins).toContain(`Einen Sparplan darauf bieten ${sparplanAnzahl(etfListe[0])} Depots`);
    // Aussage „so viele wie bei keinem anderen ETF“ stimmt nur, solange Platz 1 vorn liegt.
    expect(sparplanAnzahl(etfListe[0])).toBe(Math.max(...etfListe.map((e) => sparplanAnzahl(e))));
    expect(kaufbarBei(etfListe[0].isin).length).toBe(Math.max(...etfListe.map((e) => kaufbarBei(e.isin).length)));
  });

  it("kein Platzhalter bleibt im sichtbaren Text stehen", () => {
    const c = zeige();
    expect(c.textContent).not.toMatch(/\{(?:kaufbar|sparplan)\}/);
  });

  // SEO112 (Prüfer A, M2 und Video): Elias' Video und der Rechner „Was aus deinem Geld geworden wäre“ sind wieder da (Leser-Regel 6, „Google mag Videos, wie bei Leasing“).
  it("Video unter Eintrag 1 (erst beim Klick YouTube), Rechner nach der Renditetabelle, VideoObject im Schema; Rendite als kleine Tabelle, kein Etikett „Werbung“ an den Aufrufen", () => {
    const c = zeige();
    expect(c.querySelector("iframe")).toBeNull();
    const erster = c.querySelector(`article#${anker(etfListe[0])}`)!;
    const video = c.querySelectorAll("figure button[aria-label^='Video abspielen']");
    expect(video.length).toBe(1);
    expect(video[0].getAttribute("aria-label")).toBe("Video abspielen: Sind ETFs Halal oder Haram?");
    expect(Boolean(erster.compareDocumentPosition(video[0]) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    expect(c.querySelector("a[href='https://www.youtube.com/watch?v=uO0ZnlaFolw']")).not.toBeNull();
    const rechner = c.querySelector("#rechner")!;
    expect(rechner.closest("section")!.querySelector("h2")!.id).toBe("welcher-passt");
    expect(Boolean(c.querySelector("#rendite table")!.compareDocumentPosition(rechner) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    expect(rechner.querySelector("input")).not.toBeNull();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((sk) => {
      const j = JSON.parse(sk.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    expect(knoten.find((k) => k["@type"] === "VideoObject")!.contentUrl).toBe("https://www.youtube.com/watch?v=uO0ZnlaFolw");
    // Rendite: eine kleine Tabelle über 1, 3, 5 Jahre in „So wählst du den passenden Halal ETF“
    const welcher = c.querySelector("h2#welcher-passt")!.closest("section")!;
    // Base44 hat dort nur Absätze: keine Unterüberschrift, die Rendite bleibt als EINE ruhige Tabelle ohne Farben
    expect(welcher.querySelectorAll("h3").length).toBe(0);
    expect(welcher.querySelectorAll("ul, ol").length).toBe(0);
    expect(welcher.querySelectorAll("table").length).toBe(1);
    expect(welcher.querySelector("#rendite table")).not.toBeNull();
    expect(welcher.querySelector("table .text-gain, table .text-loss")).toBeNull();
    const tabelle = welcher.querySelector("table")!;
    expect(tabelle.querySelectorAll("tbody tr").length).toBe(etfListe.length);
    expect(tabelle.querySelector("thead")!.textContent).toMatch(/1 Jahr.*3 Jahre.*5 Jahre/);
    // „Wo kaufen“ und H3 „Darauf achten“ als fette Punkte unter „Was einen guten Halal ETF ausmacht“
    const gut = c.querySelector("h2#was-macht-gute-halal-etfs-aus")!.closest("section")!;
    expect(gut.querySelector("h3#darauf-achten")!.textContent).toBe("Darauf achten");
    const fett = [...gut.querySelectorAll("li > strong")].map((x) => x.textContent);
    expect(fett).toContain("Wo du kaufen kannst:");
    expect(fett).toContain("Das Depot:");
    expect(c.querySelector("h2#weitere-halal-etfs")!.textContent).toBe("Welche weiteren Halal ETFs gibt es?");
    // D6: kein Etikett „Werbung“ mehr, genau ein Hinweis unten über den Fragen
    expect(c.querySelector('[data-etikett="werbung"]')).toBeNull();
    expect(c.textContent).not.toMatch(/Werbung/);
    const hinweise = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweise.length).toBe(1);
    expect(hinweise[0].nextElementSibling!.contains(c.querySelector("#haeufige-fragen"))).toBe(true);
  });

  // Prüfer-Funde 5, 9: Block und Schluss zeigen dieselben drei Anbieter wie die Top-3-Seite; jeder Satz mit Link auf einen Vergleich trägt „Werbung“.
  it("D1: der Top-3-Block zeigt die drei vorderen Depots des Depot-Vergleichs (S Broker vorn), Karte rechts und Schluss nur die Nr. 1 ohne Ziffer, Vergleichs-Links ohne Etikett", () => {
    const c = zeige();
    const logos = (stelle: string) => [...c.querySelectorAll(`${stelle} ol li`)].map((li) => (li.querySelector("img")?.getAttribute("alt") ?? li.querySelector("[title]")?.getAttribute("title") ?? "").replace(/ Logo$/, ""));
    const block = logos('[data-vorlage="beitragstext"] [data-form="top3"]').map((n) => n.replace(/^\d/, ""));
    expect(block.length).toBe(3);
    expect(block).toEqual(topDrei().map((t) => t.anbieter.name));
    expect(block[0]).toBe(topDrei()[0].anbieter.name);
    // Runde 5: der Schluss zeigt statt der Logos das Bildschirmfoto der Nr. 1; die Form „top3-zwei“ gibt es nicht mehr. SEO118-09: die Karte rechts trägt den Top-3-Satz, kein Logo einer Nr. 1.
    expect(c.querySelectorAll('[data-vorlage="aufruf-rechts"] [data-ein-logo]').length).toBe(0);
    expect(c.querySelectorAll('[data-vorlage="aufruf-rechts"] ol, [data-vorlage="aufruf-rechts"] b').length).toBe(0);
    expect(c.querySelector('[data-form="top3-zwei"]')).toBeNull();
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(schluss.querySelectorAll("ol, ol li, b").length).toBe(0);
    expect(topDrei()[0].anbieter.name).toBe("S Broker");
    expect(schluss.querySelector("img[data-schluss-bild]")!.getAttribute("src")).toBe("/blog/versus/s-broker-startseite.jpg");
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    expect(text.querySelector('[data-etikett="werbung"]')).toBeNull();
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "FAQPage");
    expect(JSON.stringify(faq)).not.toContain("Werbung");
    // „So wählst du“: nur Absätze und die eine Rendite-Tabelle
    expect(c.querySelector("h2#welcher-passt")!.closest("section")!.querySelectorAll("p").length).toBeGreaterThanOrEqual(2);
  });

  // Halal-Sätze aus der Fassung vor dem Umbau stehen wortgleich beim Eintrag (Elias: Halal-Satz zu Platz 2).
  it("Platz 2 nennt wortgleich: Letztes Zertifikat gilt für 2023", () => {
    const c = zeige();
    expect(c.querySelector(`article#${anker(etfListe[1])}`)!.textContent).toContain("Letztes Zertifikat gilt für 2023.");
    expect(c.textContent).toContain("Die sieben ETFs hier kaufen nur, was eine Shariah-Prüfung besteht.");
  });

  // Prüfer Muster 3 (02.12.2026): neue Halal-Sätze S4, S5 gestrichen, keine grauen Platzhalter, Fragen in zwei kurzen Absätzen. Seit SEO100
  // (Prüfliste B9, B14, B22): genau ein Aufruf im Text (C3, Top-3-Seite) nach dem Einstieg, Fotos ohne Unterzeile, kein Autorkasten, kein Google-Kasten.
  it("hält die Berichtigungen aus dem Prüfbericht Muster 3 und die Prüfliste B9, B14, B22 fest, mit Selbsttest, Block und zwei Satz-Aufrufen", () => {
    const c = zeige();
    const text = c.textContent ?? "";
    expect(text).not.toContain("Wer das bei welchem ETF prüft, steht beim Eintrag.");
    expect(text).not.toContain("Das hängt davon ab, was er kauft.");
    expect(text).not.toContain("Bild folgt");
    // B14: echtes Foto je Eintrag, keine Unterzeile, kein „Stand …“-Satz
    for (const bild of c.querySelectorAll("article figure")) {
      expect(bild.querySelector("img")?.getAttribute("src")).toMatch(/^\/blog\/halal-etf\/.+\.jpg$/);
      expect(bild.querySelector("figcaption")).toBeNull();
    }
    expect(text).not.toMatch(/Stand Dezember 2026/);
    for (const frage of c.querySelectorAll('[data-vorlage="fragen-offen"] > div')) expect(frage.querySelectorAll("p").length).toBe(2);
    // B13/B16: Reihenfolge wie Base44
    const ids = [...c.querySelectorAll("h2[id]")].map((h) => h.id);
    expect(ids).toEqual([
      "so-haben-wir-verglichen",
      "kurz-gesagt",
      "die-besten-halal-etfs",
      "weitere-halal-etfs",
      "welcher-passt",
      // SEO117 Runde 3 (wettbewerb-runde3.md, halal etf Punkte 3 und 4): zwei neue H2.
      "halal-etf-sparplan",
      // SEO117 Runde 5 (messung-runde3.md, ISIN-Broker-Matrix)
      "etf-bei-welchem-depot",
      "was-macht-gute-halal-etfs-aus",
      "vorteile-und-nachteile",
      "sind-etfs-halal",
      "was-ist-ein-halal-etf",
      "haeufige-fragen",
      "quellen-liste",
    ]);
    // SEO115-11: der Abschnitt „Quellen“ ist der letzte H2 und zeigt die Quellen des Beitrags
    const quellen = c.querySelector('[data-vorlage="quellen"]')!;
    expect(quellen.querySelector("h2")!.id).toBe("quellen-liste");
    expect(quellen.querySelectorAll("li").length).toBeGreaterThanOrEqual(3);
    expect(quellen.textContent).toContain("Verkaufsprospekt der iShares II plc");
    // R6, D9, VG24-08: drei blaue Blöcke im Text (Selbsttest nach dem Einstieg, „Wo kaufst du diese ETFs?“ unter „Kurz gesagt“, die Nr. 1 nach dem letzten Eintrag) und ein Satz-Aufruf, der gelbe C3 ist weg
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const bloecke = [...c.querySelectorAll('[data-vorlage="aufruf-block"]')];
    // SEO118-09: der Aufruf direkt zu Platz 1 ist ein Top-3-Block („Entdecke meine Top 3 Depots ohne Zinsen für Muslime“); der Grund für Platz 1 steht im Schluss. Der frühe Block „Meine Top 3 Halal-Depots“ unter „Kurz gesagt“
    // fällt weg: zwei gelbe Blöcke hintereinander gibt es nicht (aufrufFarben.test.tsx, SEO103-04), und Elias SEO102-02 wollte oben keine Top 3 Depots in einem Beitrag über ETFs.
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["match", "top3"]);
    expect(c.querySelector('[data-variante="c3"]')).toBeNull();
    expect(c.querySelector('[data-form="top3-zwei"]')).toBeNull();
    // VG24-08 (Reihenfolge wie beim Versus): der Selbsttest steht nach dem Einstieg vor „So haben wir verglichen“, goldene Pille mit Text und Unterzeile
    expect(bloecke[0].textContent).toContain(selbsttestTitel("depot", depotAnzahl));
    // SEO103-04 (Elias: der erste Aufruf „ein bisschen später“ wie bei Base44): nach „So haben wir verglichen“, vor „Kurz gesagt“
    expect(folgt(c.querySelector("h2#so-haben-wir-verglichen")!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector("h2#kurz-gesagt")!)).toBe(true);
    const test = bloecke[0].querySelector("a")!;
    expect(test.getAttribute("href")).toBe(MATCH_ZIEL);
    expect(test.textContent).toBe(SELBSTTEST_TEXT);
    // Der Selbsttest steht hier vorn (R1.51): blaue Karte, gelber Knopf; danach folgt Top 3 gelb (Elias SEO103-04/09: nie zwei gleiche Blöcke hintereinander)
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(bloecke[0].getAttribute("data-flaeche")).toBe("blau");
    expect(bloecke[1].getAttribute("data-flaeche")).toBe("gelb");
    for (const k of ["bg-spark", "text-spark-foreground", "rounded-full"]) expect(test.className).toContain(k);
    expect(bloecke[0].textContent).not.toContain("60 Sekunden");
    expect(bloecke[0].textContent).not.toMatch(/Finde dein Match|Welches Depot passt zu dir\?/);
    const aufruf = bloecke[1];
    // VG24-08, SEO118-09: nach der Liste ein Satz, welches Depot die ETFs führt, dann der Top-3-Block (Ziel Top-3-Seite), vor „Weitere Halal ETFs“
    const nr1 = bloecke[1];
    expect(nr1.previousElementSibling!.textContent).toContain(VORN_SATZ);
    expect(nr1.nextElementSibling!.querySelector("h2")!.id).toBe("weitere-halal-etfs");
    expect(nr1.textContent).toContain(DEPOT_TOP3_AUFRUF.titel);
    expect(nr1.querySelector("a")!.getAttribute("href")).toBe(DEPOT_TOP3_AUFRUF.ziel);
    expect(nr1.querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    expect(aufruf.textContent).not.toContain("Öffnet unseren");
    expect(aufruf.textContent).toContain(DEPOT_TOP3_AUFRUF.titel);
    expect(aufruf.querySelector("a")?.textContent).toBe("Zu meiner Top 3");
    expect(aufruf.querySelector("a")?.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(bloecke[0].textContent).not.toContain(`Warum ${topDrei()[0].anbieter.name} vorn liegt`);
    expect(c.textContent).not.toContain("Unterschiede ansehen");
    // ein Satz-Aufruf nach Platz 4; nach der Nr. 1 bis zum Schluss keiner (VG24-08: „komm für eine Zeit nichts und dann noch einer ganz unten“)
    const saetze = [...c.querySelectorAll('p[data-vorlage="aufruf-satz"]')];
    expect(saetze.length).toBe(1);
    // Depots, die alle ETFs der Liste führen, aus denselben Daten wie die Seite
    const alleAnbieter = [...new Set(etfListe.flatMap((e) => kaufbarBei(e.isin)))];
    const alleAcht = alleAnbieter.filter((d) => etfsBei(d, etfListe) === etfListe.length);
    expect(alleAcht.length).toBeGreaterThan(0);
    expect(saetze[0].textContent).toBe(`Willst du alle ${depotAnzahl} Depots nebeneinander sehen? ${ANKER_VERGLEICH["/vergleich/depot"]} →`);
    expect(saetze[0].querySelector("a")!.getAttribute("href")).toBe(DEPOT_AUFRUF_ZIEL);
    expect(folgt(c.querySelector(`article#${anker(etfListe[3])}`)!, saetze[0])).toBe(true);
    expect(folgt(saetze[0], c.querySelector(`article#${anker(etfListe[4])}`)!)).toBe(true);

    // Runde 5: die Karte rechts gibt es genau einmal; SEO118-09: sie trägt den Top-3-Satz wie der Block im Text (Knopf „Zu meiner Top 3“); Durchgang 2 (R1): sie klebt und läuft mit
    const rechtsAlle = c.querySelectorAll('[data-vorlage="aufruf-rechts"]');
    expect(rechtsAlle.length).toBe(1);
    expect(c.querySelector("[data-im-fluss]")).toBeNull();
    const karte = rechtsAlle[0];
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(karte.className).toContain("sticky");
    expect(karte.textContent).not.toMatch(/Unsere Nr\./);
    pruefeTop3Rechts(c, "depot");
    expect(karte.getAttribute("aria-label")).toBe(DEPOT_TOP3_RECHTS.titel);
    // A4: der Schluss führt zur Nr. 1 des Depot-Vergleichs (Partnerlink aus den Daten, rel sponsored nofollow, ohne Sternchen), davor steht der Grund (SEO118-09)
    expect(nb(schluss.querySelector('[data-vorlage="platz-eins-grund"]')!.textContent)).toBe(nb(PLATZ_EINS_GRUND_DEPOT));
    expect(schluss.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("a")!.getAttribute("href")).toBe(topDrei()[0].anbieter.link);
    expect(schluss.querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    expect(schluss.querySelector("a")!.getAttribute("aria-label")).toBe(`Ich möchte starten bei ${topDrei()[0].anbieter.name}`);
    // Runde 5: keine Platz-Ziffern in Block, Karte rechts und Schluss (das Podest im Titelbild ist etwas anderes)
    expect(c.querySelectorAll('[data-vorlage="aufruf-block"] [data-platz], [data-vorlage="aufruf-rechts"] [data-platz], [data-vorlage="schluss-aufruf"] [data-platz]').length).toBe(0);
    // D9: kein Block wiederholt den Knopftext eines anderen Blocks
    const knoepfe = bloecke.map((w) => w.querySelector("a")!.textContent);
    expect(new Set(knoepfe).size).toBe(knoepfe.length);
    // Kein Link je Eintrag zum Depot-Vergleich mehr (Base44 hat ihn nicht), keine Partnerlinks
    expect(c.querySelectorAll('[data-aufruf="eintrag-depot-vergleich"]').length).toBe(0);
    // SEO118-09: Partnerlink nur im Knopf des Schlusses zur Nr. 1 (A4), weder im Text noch in den Einträgen noch rechts
    expect([...c.querySelectorAll('a[href^="/out/"]')].map((a) => a.getAttribute("href"))).toEqual([topDrei()[0].anbieter.link]);
    expect(c.querySelectorAll('[data-vorlage="beitragstext"] a[href^="/out/"]').length).toBe(0);
    // B22: kein Autorkasten, kein „Passt dazu“; kein Google-Kasten (VG24-08)
    expect(c.querySelector('[data-vorlage="autorkasten"]')).toBeNull();
    // VG24-08 (Elias: „nimm dieses bevorzugte Quelle raus“): kein Google-Kasten
    expect(c.querySelectorAll('a[href*="google.com/preferences/source"]').length).toBe(0);
    expect(c.querySelector("#passt-dazu")).toBeNull();
  });

  // Prüfliste B3, B10, B13, B15: Titel wörtlich, „Name: passt zu …“, Einträge wie Base44, Halal-Sätze und Zahlen aus den Daten.
  it("baut Titel, Kurz-Liste und Einträge nach der Prüfliste und hält die Zahlen an den Daten", () => {
    const c = zeige();
    // B3
    expect(c.querySelector("h1")!.textContent).toBe(`Halal ETF: die ${etfListe.length} besten Islamic ETFs in 2026, der komplette Vergleich`);
    // Title-Tag kürzer als die H1, unter 60 Zeichen (SEO103 Nacht Schritt 2)
    expect(document.title).toBe(`Halal ETF 2026: die ${etfListe.length} besten Islamic ETFs im Vergleich`);
    expect(document.title.length).toBeLessThan(60);
    // B13: H2 „Die 8 besten Halal ETFs“, nummerierte Liste der Namen
    expect(c.querySelector("h2#die-besten-halal-etfs")!.textContent).toBe(`Die ${etfListe.length} besten Halal ETFs`);
    expect(c.querySelectorAll('[data-liste="nummeriert"] li').length).toBe(etfListe.length);
    etfListe.forEach((e) => {
      const art = c.querySelector(`article#${anker(e)}`)!;
      const h3 = (art.querySelector("h3")!.textContent ?? "").replace(/\s+/g, " ").trim();
      // Überschrift nur Nummer und Kurzname, ohne Doppelpunkt und ohne „am besten für“.
      expect(h3).toBe(`${String(e.platz).padStart(2, "0")}. ${e.kurz ?? e.name}`);
      // B15, R9, H3 (Runde 4): zwei Absätze, „Am besten für:“ (Wert aus dem Datenfeld amBestenFuer), „Das Wichtigste:“ mit genau 3 Punkten, „Kosten:“
      const fett = [...art.querySelectorAll("strong")].map((x) => x.textContent);
      expect(fett, `Platz ${e.platz}`).toEqual(["Am besten für:", "Das Wichtigste:", "Kosten:"]);
      expect(art.textContent, `Platz ${e.platz}`).toContain(`Am besten für: ${e.amBestenFuer}`);
      // nie „der beste ETF“, nie „du solltest“ in einem Eintrag
      expect(art.textContent, `Platz ${e.platz}`).not.toMatch(/der beste (Halal )?ETF|du solltest/i);
      const punkte = art.querySelectorAll("li").length;
      expect(punkte, `Platz ${e.platz}`).toBe(3);
      const absaetze = [...art.querySelectorAll("p")].filter((p) => !p.querySelector("strong"));
      expect(absaetze.length, `Platz ${e.platz}`).toBe(2);
      expect(art.textContent).toContain(`${anlageVon(e.isin).kostenLabel.replace(" %", "\u00a0%")} im Jahr`);
    });
    // B10: je ETF „Kurzname: passt zu …“ in der Reihenfolge der Plätze
    const kurz = [...c.querySelectorAll('[data-liste="kurz-ueberblick"] li')].map((li) => li.textContent ?? "");
    expect(kurz.length).toBe(etfListe.length);
    kurz.forEach((t, i) => expect(t.startsWith(`${etfListe[i].kurz ?? etfListe[i].name}: am besten für ${etfListe[i].amBestenFuer}`), t).toBe(true));
    // B9: Oberzeile gibt es nicht, der Titel nennt die Zahl der Depots aus dem Depot-Vergleich
    const aufruf = c.querySelector('[data-vorlage="aufruf-block"][data-form="top3"]')!.textContent ?? "";
    expect(aufruf).toContain(DEPOT_TOP3_AUFRUF.titel);
    // B14, R8, D11: Hauptseiten der Anbieter, unverändert im Zuschnitt 16:9. Ein Foto steht nur, wenn die Datei in public/blog/halal-etf liegt
    // (Invesco, HANetf und HSBC legt ein zweiter Helfer unter festen Namen ab); die justETF-Fotos sind raus.
    const NAMEN: Record<string, string> = {
      IE000UOXRAM8: "invesco-dow-jones-islamic",
      IE000LFC57H7: "invesco-msci-acwi-islamic",
      IE00BMYMHS24: "hanetf-saturna-al-kawthar",
      IE000X9FTI22: "hsbc-msci-world-islamic",
    };
    etfListe.forEach((e) => {
      const bild = c.querySelector(`article#${anker(e)} figure img`);
      const neu = NAMEN[e.isin];
      if (neu) {
        const da = dateiDa(`/blog/halal-etf/${neu}.jpg`);
        if (da) expect(bild?.getAttribute("src"), `Platz ${e.platz}`).toBe(`/blog/halal-etf/${neu}.jpg`);
        else expect(bild, `Platz ${e.platz}`).toBeNull();
        expect(fotoAdresse(e.isin) !== null, `Platz ${e.platz}`).toBe(da);
      } else expect(bild, `Platz ${e.platz}`).not.toBeNull();
    });
    for (const img of c.querySelectorAll("article figure img")) {
      expect(img.getAttribute("width")).toBe("1280");
      expect(img.getAttribute("height")).toBe("720");
    }
  });

  // H1 (Runde 4, Elias SEO102-02: „Mit blauem Hintergrund und dann irgendwie die ganzen Logos drin … Anstatt dieses 1, 2, 3 … Der Kopf wie im Base44 Style … und dann einfach das
  // Finanzmuslim Logo“). Seit SEO103-01/02 (Elias 05.12.: „das ganz normale Finanzmuslim-Logo im Base44 Stil … Bei Halal ETFs auch.“): das F-Bild.
  it("H1: Titelbild ist das F-Bild im Base44-Stil (SEO103-01/02), keine Zahl, keine Anbieter-Logos, kein Podest", () => {
    const c = zeige();
    const kopf = c.querySelector('[data-vorlage="titelbild-rahmen"]')!;
    expect(kopf.querySelector('[data-vorlage="titelbild-illustration"]')).not.toBeNull();
    expect(c.querySelector('[data-vorlage="titelbild-logos"]')).toBeNull();
    expect(c.querySelector('[data-vorlage="titelbild-startseiten"]')).toBeNull();
    expect(c.querySelector('[data-vorlage="nr-eins"]')).toBeNull();
    expect(kopf.textContent).not.toMatch(/Halal ETFs/);
    expect(kopf.querySelectorAll("img").length).toBe(0);
  });

  // H4: iShares USD Sukuk steht nicht in der Liste dieses Beitrags (sieben Plätze, nur ETFs), die Daten selbst bleiben unverändert.
  it("H4: der iShares USD Sukuk fehlt in Liste, Tabellen, Inhalt und Schema; die Daten haben ihn weiter; keine neuen ETFs", () => {
    const c = zeige();
    expect(etfListe.length).toBe(7);
    expect(etfListeAlle.length).toBe(8);
    expect(etfListe.some((e) => /Sukuk/.test(e.name))).toBe(false);
    expect(c.querySelector("article#ishares-usd-sukuk")).toBeNull();
    const liste = c.querySelector("h2#die-besten-halal-etfs")!.closest("section")!;
    expect(liste.textContent).not.toMatch(/iShares USD Sukuk/);
    for (const t of c.querySelectorAll("table")) expect(t.textContent).not.toMatch(/Sukuk/);
    expect(c.querySelector('[data-vorlage="inhalt"]')!.textContent).not.toMatch(/Sukuk/);
    expect(c.querySelector('ul[data-liste="kurz-ueberblick"]')!.textContent).not.toMatch(/Sukuk/);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((sk) => {
      const j = JSON.parse(sk.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const itemList = knoten.find((k) => k["@type"] === "ItemList");
    expect(itemList.numberOfItems).toBe(7);
    expect(JSON.stringify(itemList)).not.toMatch(/Sukuk/);
    // keine neuen ETFs ohne Elias' Wort: die Namen der Einträge sind genau die ersten sieben der Daten
    expect(etfListe.map((e) => e.isin)).toEqual(etfListeAlle.slice(0, 7).map((e) => e.isin));
    expect(c.querySelector("article#hsbc-msci-europe-islamic-screened")).toBeNull();
    expect(c.querySelector("article#hsbc-msci-usa-islamic-screened")).toBeNull();
  });

  // H3 (Runde 4): ein Satz über der Liste nennt die Ordnung „am besten für“; der Rechtshinweis behauptet keine Reihenfolge nach Kriterien; nie „der beste ETF“.
  it("H3: Satz über der Liste nennt die Ordnung „am besten für“, Rechtshinweis ohne „folgt den genannten Kriterien“, keine Boykott-Aussage ohne Beleg", () => {
    const c = zeige();
    const liste = c.querySelector("h2#die-besten-halal-etfs")!.closest("section")!;
    const satz = liste.querySelector(":scope > div p")!.textContent ?? "";
    // M3 (Nacharbeit): die Plätze bleiben (Elias: „deswegen kann man das gut ranken“), der Satz nennt die Ordnung und widerspricht ihnen nicht
    expect(satz).toBe("Die Liste ordnet nach „am besten für“. Vorn steht der bekannteste Einstieg, danach folgen ETFs mit eigenem Schwerpunkt. Jeder hat Vor- und Nachteile, darum steht bei jedem, wofür er am besten passt.");
    expect(satz).not.toMatch(/keiner ist für alle der beste/);
    expect(c.textContent).not.toMatch(/keiner ist für alle der beste/);
    expect(satz).not.toMatch(/Rendite|Kosten/);
    const nummeriert = liste.querySelector('ol[data-liste="nummeriert"]')!;
    expect(satz.length).toBeGreaterThan(0);
    expect(liste.querySelector(":scope > div")!.compareDocumentPosition(nummeriert.parentElement!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const t = c.textContent ?? "";
    expect(t).not.toMatch(/folgt den genannten Kriterien/);
    // L3: der Rechtshinweis wiederholt den Ordnungssatz nicht mehr (über 240 Zeichen)
    expect(t.match(/Die Liste ordnet nach „am besten für“/g)!.length).toBe(1);
    expect(t).not.toMatch(/boykottarm|boykottfrei/i);
  });

  // H2 (Runde 4): oben kein Aufruf „Top 3 Depots“; wer überspringen will, springt zur Liste der ETFs. Durchgang 2 (R3): Google-Kasten ganz oben, nach dem Einstieg kein Block.
  it("H2: früh kein „Top 3 Depots“, Sprung zur Liste der ETFs, kein Google-Kasten, nach dem Einstieg der Selbsttest", () => {
    const c = zeige();
    const erster = c.querySelector('[data-vorlage="beitragstext"] p strong')!.closest("p")!;
    expect(erster.querySelector("strong")?.textContent).toBe("Willst du gleich die sieben Halal ETFs sehen? Zur Liste der besten Halal ETFs →");
    expect(erster.querySelector("a")?.getAttribute("href")).toBe("#die-besten-halal-etfs");
    expect(c.querySelector("#die-besten-halal-etfs")).not.toBeNull();
    // SEO118-09: „Entdecke meine Top 3 Depots …“ steht erst nach der Liste (Block, Karte rechts, Schluss), oben im Beitrag über ETFs nicht
    const vorListe = document.createRange();
    vorListe.setStart(c.querySelector('[data-vorlage="beitragstext"]')!, 0);
    vorListe.setEndBefore(c.querySelector("#die-besten-halal-etfs")!);
    expect(vorListe.toString()).not.toMatch(/Top 3 Depots/);
    expect(c.querySelector('[data-vorlage="google-quelle-ruhig"]')).toBeNull();
    // VG24-08, SEO103-04: der Einstieg steht zuerst, danach „So haben wir verglichen“, danach der Selbsttest (eine Stelle später wie bei Base44)
    const einstieg = c.querySelector('[data-vorlage="beitragstext"]')!.firstElementChild!;
    expect(einstieg.contains(erster)).toBe(true);
    expect(einstieg.nextElementSibling!.querySelector("h2")!.id).toBe("so-haben-wir-verglichen");
    expect(einstieg.nextElementSibling!.nextElementSibling!.getAttribute("data-form")).toBe("match");
  });

  // SEO112 M3 (Elias: „Die Norris Bank musst du nicht jedes Mal einbringen, wenn sie keinen Sinn macht“; R1.46): kein „auch bei unserer Nr. 1“ je Eintrag; S Broker steht im Block 3 und im Punkt „Platz 1 im Depot-Vergleich“.
  it("M3: kein Eintrag nennt „unserer Nr. 1“; der Punkt unter „Darauf achten“ heißt „Platz 1 im Depot-Vergleich“", () => {
    const c = zeige();
    const vorn = topDrei()[0].anbieter.name;
    for (const e of etfListe) {
      const text = c.querySelector(`article#${anker(e)}`)!.textContent ?? "";
      expect(text, `Platz ${e.platz}`).not.toMatch(/unserer Nr\. 1/);
    }
    expect(c.textContent).not.toMatch(/unsere Nr\. 1|unserer Nr\. 1/i);
    const li = [...c.querySelectorAll("li")].find((x) => x.textContent?.startsWith("Platz 1 im Depot-Vergleich:"))!;
    expect(li.textContent).toContain(`${vorn} liegt auf Platz 1 von ${depotAnzahl}`);
  });

  // Prüfliste B1, B2, B4, B5, B8, B17, B19, B21, B23 an der fertigen Seite.
  it("zeigt Kopf, Einstieg, Inhalt, Fragen und Schluss wie Base44", () => {
    const c = zeige();
    // B1, R2: Pfad „Blog / Titel“, darunter die Rubrik-Pille „Halal ETF“
    const pfad = c.querySelector('nav[aria-label="Brotkrumen"]')!;
    // SEO103-04: Rubrik „Halal ETF“ als zweite Stufe im Pfad und als kleiner Übertitel über dem Titel
    expect(pfad.textContent?.replace(/\s+/g, " ").trim()).toBe(`Blog / Halal ETF / Halal ETF: die ${etfListe.length} besten Islamic ETFs in 2026, der komplette Vergleich`);
    expect(pfad.querySelector("a")?.getAttribute("href")).toBe("/blog");
    expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Halal ETF");
    // B4/B5: Autor, Veröffentlicht … Aktualisiert, Teilen nur LinkedIn, WhatsApp, Link kopieren
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 16\.08\.2026.*Aktualisiert 09\.12\.2026/);
    const teilen = c.querySelector('[data-vorlage="teilen"]')!;
    expect([...teilen.querySelectorAll("a, button")].map((x) => x.getAttribute("aria-label"))).toEqual(["Auf LinkedIn teilen", "Auf WhatsApp teilen", "Auf Facebook teilen", "Link kopieren"]);
    expect(c.textContent).not.toMatch(/Folgen/);
    // B8: erste Zeile fett mit Link; D2: das Ziel ist der Depot-Vergleich, dort steht die Nummer 1 aus den Daten vorn
    const erster = c.querySelector('[data-vorlage="beitragstext"] p strong')!.closest("p")!;
    expect(erster.querySelector("strong")?.textContent).toBe("Willst du gleich die sieben Halal ETFs sehen? Zur Liste der besten Halal ETFs →");
    expect(erster.querySelector("a")?.getAttribute("href")).toBe("#die-besten-halal-etfs");
    // B17, R5: Inhalt mit allen H2 und den acht Einträgen (H3), so lang wie bei Base44, kein Ring
    const inhalt = c.querySelector('[data-vorlage="inhalt"]')!;
    // Runde 5: das Verzeichnis klebt immer und scrollt in sich (immerKleben)
    expect(inhalt.className).toContain("sticky top-[100px]");
    expect(inhalt.querySelector('[data-vorlage="toc-kasten"]')!.className).toContain("max-h-[calc(100vh-116px)]");
    for (const h of c.querySelectorAll("h2[id]")) expect(inhalt.querySelector(`a[href="#${h.id}"]`), h.id).not.toBeNull();
    etfListe.forEach((e) => expect(inhalt.querySelector(`a[href="#${anker(e)}"]`), e.name).not.toBeNull());
    // SEO116: dazu die H3 „SPUS aus den USA“ eingerückt
    expect(inhalt.querySelectorAll("li").length).toBe(c.querySelectorAll("h2[id]").length + 3 + etfListe.length);
    etfListe.forEach((e) => expect(c.querySelector(`[data-liste="nummeriert"] a[href="#${anker(e)}"]`)).not.toBeNull());
    expect(c.querySelector('[data-vorlage="lese-ring"]')).toBeNull();
    // B21: H2 „Häufige Fragen zu Halal ETFs“, offen
    expect(c.querySelector("h2#haeufige-fragen")!.textContent).toBe("Häufige Fragen zu Halal ETFs");
    expect(c.querySelector("details")).toBeNull();
    // B23: Schluss über die ganze Breite mit gelbem Knopf zur Nr. 1
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(schluss.className).toContain("min-h-[100svh]");
    expect(schluss.className).toContain("md:min-h-[690px]");
    // R1.64, R1.46 (M11): kein „Das beste Depot“ als Urteil, der Titel nennt den Platz aus den Daten; der Knopf führt zur Nr. 1, nicht in den Depot-Vergleich
    expect(schluss.textContent).toContain(`Platz ${topDrei()[0].platz} von ${depotAnzahl} in unserem Depot-Vergleich: ${topDrei()[0].anbieter.name}`);
    expect(schluss.textContent).not.toMatch(/Das beste Depot/);
    expect(schluss.querySelector("a")?.getAttribute("href")).toBe(topDrei()[0].anbieter.link);
    expect(schluss.querySelector("a")?.getAttribute("rel")).toBe("sponsored nofollow");
    // Runde 5: kurzer Knopf ohne Sternchen, der Name der Nr. 1 steht im zugänglichen Namen; keine Zeile „Unsere Nr. 1“, keine Ziffer, dafür das Bild der Nr. 1
    expect(schluss.querySelector("a")?.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("a")?.getAttribute("aria-label")).toBe(`Ich möchte starten bei ${topDrei()[0].anbieter.name}`);
    expect(schluss.querySelector("[data-nr-eins-zeile]")).toBeNull();
    expect(schluss.textContent).not.toMatch(/Unsere Nr\./);
    expect(schluss.querySelector("img[data-schluss-bild]")).not.toBeNull();
  });

  // Prüfer SEO103-8 M3: die Frage zu Trade Republic gehört dem Versus, der ESG-Satz hat keinen Beleg
  it("SEO103-8: H3 „Bekomme ich diese ETFs bei Trade Republic?“ statt der Frage des Versus, kein ESG-Satz ohne Beleg", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(h3).toContain("Bekomme ich diese ETFs bei Trade Republic?");
    expect(h3).not.toContain("Welche Halal ETFs gibt es bei Trade Republic?");
    expect(c.textContent).not.toMatch(/Nachhaltigkeitsfonds|Nachhaltige Fonds/);
  });

  // N8: die Zahl „in Deutschland“ ist überall dieselbe und kommt aus den Daten (Liste plus „Weitere“), der Einstieg sagt nicht „alle acht“
  it("N8: Einstieg, Frage und Meta nennen dieselbe Zahl aus den Daten; „alle acht, die du in Deutschland kaufen kannst“ steht nicht mehr da", () => {
    const c = zeige();
    const t = c.textContent ?? "";
    expect(t).not.toMatch(/Hier sind alle acht/);
    expect(GESAMT_DE).toBe(etfListe.length + 3);
    expect(c.querySelector('[data-vorlage="beitragstext"]')!.textContent).toContain(`In unserer Datenbank stehen ${GESAMT_DE} Halal ETFs auf Aktien, die du in Deutschland kaufen kannst. Hier stehen die sieben aus unserer Liste.`);
    expect(t).toContain(`In unserer Datenbank stehen ${GESAMT_DE} Aktien-ETFs, die du in Deutschland kaufen kannst, sieben davon stehen hier.`);
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "").toContain(`Halal ETF Vergleich 2026: ${etfListe.length} Islamic ETFs`); // SEO106 K4: Meta nach Umbau-Karte halal-etf
    expect(c.querySelectorAll("#weitere-halal-etfs ~ div a, section:has(#weitere-halal-etfs) a").length).toBe(3);
  });

  // N9: unter „Wo kaufst du diese ETFs?“ steht, wie viele ETFs der Liste die gezeigte Nr. 1 führt (anlagenKaufbar.ts), nichts Falsches schwingt mit
  it("N9: der Aufruf nennt, wie viele der sieben ETFs die Nr. 1 des Depot-Vergleichs führt", () => {
    const c = zeige();
    const vorn = topDrei()[0].anbieter.name;
    const n = etfsBei(vorn, etfListe);
    expect(n).toBeGreaterThan(0);
    expect(VORN_SATZ).toBe(`${vorn} führt ${n === etfListe.length ? `alle ${n}` : `${n} der ${etfListe.length}`} ETFs dieser Liste.`);
    // Elias SEO103-05: „S Broker führt 6 der 7 ETFs“ nur hier im Halal-ETF-Beitrag; SEO118-09: als Satz vor dem Top-3-Block nach der Liste, nicht mehr im Block zu Platz 1; der Top-3-Block bleibt ohne Zeile
    const aufruf = c.querySelector('[data-vorlage="aufruf-block"][data-form="top3"]')!;
    expect(aufruf.previousElementSibling!.textContent).toBe(`Wo du sie kaufst: ${VORN_SATZ}`);
    const top3 = c.querySelector('[data-vorlage="aufruf-block"][data-form="top3"]')!;
    expect(top3.querySelectorAll("p").length).toBe(1);
    expect(top3.textContent).toContain(DEPOT_TOP3_AUFRUF.titel);
  });

  // N11: die Fußnote unter der Tabelle ist „¹“, kein Sternchen, damit sie nicht wie ein Partnerlink wirkt
  it("N11: Fußnote der Kosten mit „¹“ statt Sternchen", () => {
    const c = zeige();
    const tabelle = c.querySelector("#vergleichstabelle")!.nextElementSibling!;
    expect(tabelle.textContent).toContain("Kosten¹");
    expect(tabelle.textContent).toContain("¹ Die Kosten gelten im Jahr, in Prozent und in Euro bei 10.000 €.");
    expect(c.textContent).not.toMatch(/\*Die Kosten/);
  });

  // M5 (Nacharbeit): die Vergleichstabelle hat vier Merkmale aus den Daten (Kosten, Größe, Zahl der Aktien, Am besten für), wischbar am Handy, am Laptop kompakt
  it("M5: Vergleichstabelle mit Kosten, Größe, Aktien und „Am besten für“ aus den Daten", () => {
    const c = zeige();
    const tabelle = c.querySelector("#vergleichstabelle")!.nextElementSibling!;
    // SEO117 Runde 3 (wettbewerb-runde3.md, halal etf Punkt 1): Ertrag, Sparplan, Shariah-Prüfung, Domizil und ISIN dazu.
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual([
      "Name",
      "Kosten¹",
      "Ertrag",
      "Sparplan bei²",
      "Shariah-Prüfung",
      "Größe",
      "Aktien",
      "Domizil",
      "ISIN",
      "Am besten für",
    ]);
    const zeilen = [...tabelle.querySelectorAll("tbody tr")];
    expect(zeilen.length).toBe(etfListe.length);
    zeilen.forEach((z, i) => {
      const td = [...z.querySelectorAll("td")].map((x) => x.textContent ?? "");
      expect(td[5], etfListe[i].name).toBe(etfListe[i].positionen.toLocaleString("de-DE"));
      expect(td[7], etfListe[i].name).toBe(etfListe[i].isin);
      expect(td[8], etfListe[i].name).toBe(etfListe[i].amBestenFuer);
      expect(td[1], etfListe[i].name).toMatch(/^(ausschüttend|thesaurierend)$/);
    });
    // SEO103 Nacht Schritt 2: am Handy echte Tabelle im eigenen Rahmen (overflow-x), Mindestbreite je Wertespalte 140 px, damit die nächste Spalte rechts angeschnitten beginnt; erste Spalte klebt
    expect(tabelle.querySelector("div")!.className).toContain("overflow-x-auto");
    expect(tabelle.querySelector("td")!.className).toContain("min-w-[140px]");
    expect(tabelle.querySelector("tbody th")!.className).toContain("sticky");
    expect(tabelle.querySelector("tbody th")!.className).toContain("left-0");
    expect(tabelle.querySelector("td")!.className).toContain("px-3");
    expect(tabelle.querySelector("td")!.className).toContain("py-2");
    expect(tabelle.querySelector("td")!.className).toContain("text-[16px]");
  });

  // M9 (Nacharbeit, SEO104 nachgezogen): Teilen- und Schema-Bild ist das Titelbild; seit SEO103-01/02 ist das das F-Bild als JPG (vorher „7 Halal ETFs“), die Datei liegt im Repo, das alte Bild mit „8“ und das mit „7 Halal ETFs“ sind nicht mehr verlinkt
  it("M9: og:image und Schema-Bild zeigen das Titelbild (F-Bild), nicht das alte mit 8 und Sukuk und nicht „7 Halal ETFs“", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((sk) => {
      const j = JSON.parse(sk.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const bild = knoten.find((k) => k["@type"] === "BlogPosting").image as string;
    expect(bild).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
    expect(bild).not.toMatch(/beste-halal-etfs-2026(-7-halal-etfs)?\.jpg$/);
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe(bild);
    expect(existsSync(path.join(process.cwd(), "public", new URL(bild).pathname))).toBe(true);
  });

  // M3 (Nacharbeit): Schema „geordnet“, weil die Plätze bleiben
  it("M3: ItemList im Schema ist geordnet (Plätze bleiben)", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((sk) => {
      const j = JSON.parse(sk.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    expect(knoten.find((k) => k["@type"] === "ItemList").itemListOrder).toBe("https://schema.org/ItemListOrderAscending");
  });

  // N12: Blöcke am Handy höchstens sechs Zeilen (rund 240 Zeichen), keine Befehlsform, „Banken und Versicherungen“ höchstens zweimal, Preis bei Platz 7 mit Zahl
  it("N12: Absätze höchstens 240 Zeichen, „Platz 1 passt, wenn …“, Banken und Versicherungen höchstens zweimal, Preis bei Platz 7 mit Zahl, erste Frage ohne doppelten Absatz", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li')) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 50)}`);
    }
    expect(zuLang, zuLang.join(" | ")).toEqual([]);
    const t = c.textContent ?? "";
    expect(t).not.toMatch(/Nimm Platz/);
    expect(t).toMatch(/Platz 1 \(iShares MSCI World Islamic\) passt, wenn du mit einem Sparplan anfängst\./);
    expect((t.match(/Banken und Versicherungen/g) ?? []).length).toBeLessThanOrEqual(2);
    const sieben = c.querySelector(`article#${anker(etfListe[6])}`)!.textContent ?? "";
    expect(sieben).toMatch(/Das hat seinen Preis: \d,\d\d\u00a0% im Jahr\. Mit .* ist er außerdem der kleinste Fonds der Liste\./);
    const erste = c.querySelector('[data-vorlage="fragen-offen"] > div')!;
    const [a, b] = [...erste.querySelectorAll("p")].map((p) => p.textContent ?? "");
    expect(a).not.toMatch(/Banken und Versicherungen.*Banken und Versicherungen/);
    expect(b).not.toMatch(/Banken und Versicherungen/);
    expect(b).not.toContain(a.slice(0, 30));
  });
  // O4 (Prüfer Halal ETF Fund 19, ~/.claude/CLAUDE.md §5): „spendet der Fonds“ steht nur bei ETFs mit Beleg im Datenfeld `spendeBeleg`.
  it("O4: jeder ETF, über den der Beitrag „spendet der Fonds“ sagt, hat im Datenfeld den Prospekt-Beleg mit Zitat, und die Datei mit dem Beleg liegt im Repo", () => {
    const c = zeige();
    const mitBeleg = etfsMitSpendeBeleg(etfListe);
    expect(mitBeleg.length).toBeGreaterThan(0);
    // das Datenfeld ist vollständig: Anbieter-Adresse, Fundstelle, wörtliches Zitat mit „purified“ und „donation“
    for (const e of mitBeleg) {
      const b = e.spendeBeleg!;
      expect(b, e.name).toBe(SPENDE_BELEG_ISHARES);
      expect(b.url).toMatch(/^https:\/\/www\.blackrock\.com\/.*prospectus.*\.pdf$/);
      expect(b.stelle).toMatch(/Verkaufsprospekt iShares II plc/);
      expect(b.zitat).toMatch(/purified/);
      expect(b.zitat).toMatch(/donation/);
    }
    // der Beleg steht in der Prüfdatei im Repo, mit derselben Adresse und demselben Zitat
    const belegDatei = path.resolve(__dirname, "../..", SPENDE_BELEG_ISHARES.belegDatei);
    expect(existsSync(belegDatei)).toBe(true);
    const beleg = readFileSync(belegDatei, "utf8").replace(/[“”"]/g, '"').replace(/[’']/g, "'");
    expect(beleg).toContain(SPENDE_BELEG_ISHARES.url);
    expect(beleg).toContain(SPENDE_BELEG_ISHARES.zitat.replace(/[“”"]/g, '"').replace(/[’']/g, "'"));
    // kein ETF ohne Beleg wird mit einer Spende des Fonds beschrieben: weder im Eintrag noch in den Daten
    for (const e of etfListe) {
      const eintrag = (c.querySelector(`article#${anker(e)}`)!.textContent ?? "").replace(/\u00a0/g, " ");
      const daten = [...e.absaetze, ...e.dafuer, ...e.dagegen].join(" ");
      if (/spendet/i.test(eintrag) || /spendet/i.test(daten)) expect(e.spendeBeleg, `Platz ${e.platz} (${e.name}) spendet ohne Beleg`).toBeDefined();
    }
    // die Aussage in der Frage nennt genau die ETFs mit Beleg, und das sind nur iShares-ETFs
    const frage = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Muss ich die Erträge eines Halal ETFs reinigen?")!;
    const antwort = frage.nextElementSibling!.textContent ?? "";
    expect(antwort).toContain("spendet ihn der Fonds selbst, das steht im Verkaufsprospekt.");
    const zahlWort = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht"][mitBeleg.length];
    expect(antwort).toContain(`Bei den ${zahlWort} iShares-ETFs dieser Liste`);
    expect(mitBeleg.every((e) => e.name.startsWith("iShares"))).toBe(true);
    expect(mitBeleg.length).toBe(etfListe.filter((e) => e.name.startsWith("iShares")).length);
    // Platz 1: der Satz mit der Spende steht, weil der Beleg da ist
    expect(c.querySelector(`article#${anker(etfListe[0])}`)!.textContent).toContain("den kleinen unreinen Anteil spendet der Fonds selbst");
  });

  // SEO107 L03: dieselbe Zahl in Titel, H1, Title-Tag, Meta, Text, Schema (live stand 8, im Zweig zählt die Liste ohne den Sukuk-ETF sieben).
  it("SEO107 L03: Titel, H1, Title-Tag, Meta, Text und Schema nennen dieselbe Zahl wie die Liste der Einträge", () => {
    const c = zeige();
    const n = etfListe.length;
    expect(n).toBe(c.querySelectorAll("article[id]").length);
    expect(n).toBe(c.querySelector("table")!.querySelectorAll("tbody tr").length);
    expect(TITEL).toBe(`Halal ETF: die ${n} besten Islamic ETFs in 2026, der komplette Vergleich`);
    expect(TITLE_TAG).toBe(`Halal ETF 2026: die ${n} besten Islamic ETFs im Vergleich`);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector("h2#die-besten-halal-etfs")!.textContent).toBe(`Die ${n} besten Halal ETFs`);
    const meta = document.head.querySelector('meta[name="description"]')!.getAttribute("content")!;
    expect(meta).toContain(`${n} Islamic ETFs`);
    expect(meta.length).toBeGreaterThanOrEqual(150);
    expect(meta.length).toBeLessThanOrEqual(160);
    // keine andere Zahl als Zahl der Liste vor „besten“ oder „ETFs im Vergleich“
    const text = (c.textContent ?? "").replace(/\u00a0/g, " ");
    for (const m of text.matchAll(/\b(\d+) besten/g)) expect(Number(m[1]), m[0]).toBe(n);
    // Antwort zuerst (Regel 5): erster Absatz, Hauptwort vorn, Name und Zahl aus den Daten, unter 300 Zeichen
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort ohne „Halal ETF:“ vorn
    const hook = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(hook.hasAttribute("data-hook")).toBe(true);
    expect(hook.textContent).toMatch(/^Viele Muslime wollen mit 100 € im Monat anfangen und wissen nicht, in welchen ETF\. Hier siehst du \w+ Halal ETFs mit Shariah-Prüfung/);
    expect(hook.textContent!.length).toBeLessThanOrEqual(240);
    const erster = c.querySelector('[data-vorlage="beitragstext"] p[data-antwort-zuerst]')!;
    expect(hook.nextElementSibling).toBe(erster);
    expect(erster.textContent).toBe(ANTWORT_ZUERST.replace(/\u00a0/g, "\u00a0"));
    expect(ANTWORT_ZUERST.startsWith("Ein Halal ETF kauft nur")).toBe(true);
    expect(ANTWORT_ZUERST).toContain(etfListe[0].name);
    expect(ANTWORT_ZUERST).toContain(zahlWortTest(n));
    expect(ANTWORT_ZUERST.length).toBeLessThan(300);
    // Money Page im ersten Drittel des Textes
    const gesamt = (c.querySelector('[data-vorlage="beitragstext"]')!.textContent ?? "").length;
    const link = c.querySelector('[data-vorlage="beitragstext"] a[href="/vergleich/depot"]')!;
    const davor = (() => {
      const r = document.createRange();
      r.setStart(c.querySelector('[data-vorlage="beitragstext"]')!, 0);
      r.setEndBefore(link);
      return r.toString().length;
    })();
    expect(davor / gesamt).toBeLessThan(1 / 3);
    // KI-Fragen der Bauliste als Fragen im FAQ, Antwort im ersten Satz unter 300 Zeichen
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')];
    for (const f of [
      "Welche Halal ETFs kann ich in Deutschland kaufen und bei welchem Broker?",
      "Sind ETFs haram?",
      "Ich habe 100 Euro im Monat übrig. Wo kann ich das als Muslim halal anlegen?",
    ]) {
      const h = fragen.find((x) => x.textContent === f);
      expect(h, f).toBeDefined();
      expect((/^.+?[.?!](?=\s|$)/.exec(h!.nextElementSibling!.textContent ?? "")?.[0] ?? "").length, f).toBeLessThan(300);
    }
    // Brotkrumen im Schema tragen dieselbe Rubrik wie der Pfad
    const stufen = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "BreadcrumbList")!.itemListElement.map((i: { name: string }) => i.name);
    expect(stufen).toEqual(["Start", "Blog", "Halal ETF", TITEL]);
  });

  // SEO117 Runde 5 (Vault data/seo/seo117/messung-runde3.md, ChatGPT P1): ISIN-Broker-Matrix nur aus belegten Daten.
  it("Runde 5: Matrix ETF und Depot mit ISIN, jede Zelle aus anlagenKaufbar.ts oder sparplanBei, Antwort im ersten Satz", () => {
    const c = zeige();
    const tabelle = c.querySelector("[data-matrix] table")!;
    expect(tabelle).not.toBeNull();
    const kopf = [...tabelle.querySelectorAll("thead th")].map((th) => th.textContent?.trim());
    expect(kopf.slice(1)).toEqual(MATRIX_DEPOTS);
    expect(MATRIX_DEPOTS).toContain("Trade Republic");
    const zeilen = [...tabelle.querySelectorAll("tbody tr")];
    expect(zeilen.length).toBe(etfListe.length);
    etfListe.forEach((e, i) => {
      const zellen = [...zeilen[i].querySelectorAll("td")].map((td) => td.textContent?.trim());
      expect(zeilen[i].textContent).toContain(e.isin);
      MATRIX_DEPOTS.forEach((d, j) => {
        const z = matrixZelle(e, d);
        expect(zellen[j]).toBe(z);
        const k = ANLAGEN_KAUFBAR[e.isin];
        if (z === "Kauf") expect(kaufbarBei(e.isin)).toContain(d);
        if (z === "nein") expect(k.nichtImAngebot).toContain(d);
        if (z === "Sparplan") expect(e.sparplanBei.some((s) => s === d || (d === "Scalable Capital" && s.startsWith("Scalable")))).toBe(true);
        if (z === "offen") {
          expect(kaufbarBei(e.isin)).not.toContain(d);
          expect(k?.nichtImAngebot ?? []).not.toContain(d);
        }
      });
    });
    const antwort = c.querySelector("[data-matrix-antwort]")!.textContent ?? "";
    expect(antwort).toMatch(/führ(t|en) alle sieben ETFs dieser Liste\./);
    // memory kein-laut-anbieter (SEO113-01): kein „laut“ im sichtbaren Text dieses Beitrags
    expect(c.textContent).not.toMatch(/\blaut\b/i);
  });

  // SEO118 R11 A2: KI-Frage „Woher weiß ich, ob ein Halal-ETF auch halal bleibt?“ (ai-visibility.md Abschnitt 4) wortgleich, Antwort zuerst, nur aus den Datenfeldern
  it("SEO118 R11 A2: FAQ „halal bleibt“ wortgleich, erster Satz die Antwort, Prüfrhythmus aus zertifizierer, Datum aus zertifikatHinweis, kein eigenes Urteil, kein Halal ETF mehr", () => {
    const c = zeige();
    const h = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((x) => x.textContent === "Woher weiß ich, ob ein Halal-ETF auch halal bleibt?")!;
    expect(h).toBeDefined();
    const [a, b] = [...h.nextElementSibling!.querySelectorAll("p")].map((p) => p.textContent ?? "");
    expect(a.startsWith("Daran, dass er regelmäßig neu geprüft wird.")).toBe(true);
    expect(BLEIBT_HALAL_DATEN.MSCI_VIERTELJAEHRLICH).toBe(true);
    expect(etfListe.some((e) => /vierteljährlich bescheinigt/.test(anlageVon(e.isin).zertifizierer))).toBe(true);
    expect(a).toContain("Die Firmenlisten der MSCI Islamic Indizes werden vierteljährlich bescheinigt");
    expect(a).toContain(`bei den drei iShares-ETFs und beim HSBC-ETF prüft ein Shariah-Gremium den Fonds selbst jedes Jahr.`);
    expect(BLEIBT_HALAL_DATEN.BEISPIEL).not.toBeNull();
    const bsp = BLEIBT_HALAL_DATEN.BEISPIEL!;
    const hinweis = etfListe.map((e) => anlageVon(e.isin)).find((x) => x.name === bsp.name)!.zertifikatHinweis!;
    expect(hinweis).toContain(`Geschäftsjahr ${bsp.jahr}, ausgestellt am ${bsp.am}`);
    expect(b).toContain(`Beim ${bsp.name} gilt es für ${bsp.jahr} und wurde am ${bsp.am} ausgestellt.`);
    expect(`${a} ${b}`).not.toMatch(/bleibt immer|ist halal|sind halal|Halal ETF|\blaut\b/i);
    expect(c.querySelector("table")!.textContent).toContain("Shariah-Prüfung");
  });

  // SEO118 R10 B5: Sparplan-Abschnitt führt nach Österreich, im selben Absatz wie der ETF-Sparplan-Vergleich (kein eigener Link-Absatz, Prüfung 8b)
  it("SEO118 R10 B5: Link auf den ETF-Sparplan-Vergleich Österreich mit dem Namen der Seite, im Absatz des deutschen Vergleichs", () => {
    const c = zeige();
    const a = c.querySelector('a[href="/at/vergleich/etf-sparplan"]')!;
    expect(a.textContent).toBe(ANKER_OESTERREICH["/at/vergleich/etf-sparplan"]);
    expect(a.closest("p")!.querySelector('a[href="/vergleich/etf-sparplan"]')).not.toBeNull();
  });
});
