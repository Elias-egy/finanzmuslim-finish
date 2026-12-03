import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalEtf from "./blog/HalalEtf";
import { anker, anlageVon, etfListe, kaufbarBei, sparplanAnzahl } from "@/data/halalEtfListe";
import { depotAnzeige } from "@/data/anzeige/depot";
import { MATCH_ZIEL, TOP3_ZIEL } from "@/components/blog/bausteine2";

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

  // Nacharbeit zu B16 (03.12.2026): Base44 hat weder Rechner noch Video, beides ist raus; Rendite und „Wo kaufen“ stehen in Base44s Abschnitten.
  it("kein Rechner, kein Video, kein VideoObject im Schema; Rendite als kleine Tabelle und Werbung-Etikett an den Aufrufen", () => {
    const c = zeige();
    expect(c.querySelector("iframe")).toBeNull();
    expect(c.querySelector("figure button[aria-label^='Video abspielen']")).toBeNull();
    expect(c.querySelector("#rechner")).toBeNull();
    expect(c.querySelector("input")).toBeNull();
    expect(c.querySelector("svg.recharts-surface")).toBeNull();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((sk) => {
      const j = JSON.parse(sk.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    expect(knoten.find((k) => k["@type"] === "VideoObject")).toBeUndefined();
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
    expect(c.querySelector("h2#weitere-halal-etfs")!.textContent).toBe("Weitere Halal ETFs, die man kennen sollte");
    // Pflicht: jeder Aufruf zu den Partnerangeboten trägt das Etikett „Werbung“ (erste Zeile, Satz, Block, Karte, Schluss)
    for (const b of c.querySelectorAll('[data-vorlage="aufruf-block"]')) expect(b.querySelector('[data-etikett="werbung"]')).not.toBeNull();
    expect(c.querySelector('[data-vorlage="aufruf-rechts"] [data-etikett="werbung"]')).not.toBeNull();
    expect(c.querySelector('[data-vorlage="schluss-aufruf"] [data-etikett="werbung"]')).not.toBeNull();
    expect(c.querySelectorAll('[data-vorlage="beitragstext"] > div:first-child [data-etikett="werbung"]').length).toBeGreaterThanOrEqual(1);
  });

  // Prüfer-Funde 5, 9: Block und Schluss zeigen dieselben drei Anbieter wie die Top-3-Seite; jeder Satz mit Link auf einen Vergleich trägt „Werbung“.
  it("Block und Schluss zeigen dieselben Top 3 wie die Zielseite, jeder Satz mit Vergleichs-Link trägt Werbung", () => {
    const c = zeige();
    const logos = (stelle: string) => [...c.querySelectorAll(`${stelle} ol li`)].map((li) => (li.querySelector("img")?.getAttribute("alt") ?? li.querySelector("[title]")?.getAttribute("title") ?? "").replace(/ Logo$/, ""));
    const block = logos('[data-form="top3"]').map((n) => n.replace(/^\d/, ""));
    const schluss = logos('[data-vorlage="schluss-aufruf"]');
    expect(block.length).toBe(3);
    expect(schluss).toEqual(block);
    expect(logos('[data-form="top3-zwei"]').map((n) => n.replace(/^\d/, ""))).toEqual(block);
    expect(logos('[data-vorlage="aufruf-rechts"]').map((n) => n.replace(/^\d/, ""))).toEqual(block);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (const a of text.querySelectorAll('a[href^="/vergleich/"]')) {
      const satz = a.closest("p, li")!;
      expect(satz.querySelector('[data-etikett="werbung"]'), satz.textContent ?? "").not.toBeNull();
    }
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
    expect(c.textContent).toContain("Die acht ETFs hier kaufen nur, was eine Shariah-Prüfung besteht.");
  });

  // Prüfer Muster 3 (02.12.2026): neue Halal-Sätze S4, S5 gestrichen, keine grauen Platzhalter, Fragen in zwei kurzen Absätzen. Seit SEO100
  // (Prüfliste B9, B14, B22): genau ein Aufruf im Text (C3, Top-3-Seite) nach dem Einstieg, Fotos ohne Unterzeile, kein Autorkasten, kein Google-Kasten.
  it("hält die Berichtigungen aus dem Prüfbericht Muster 3 und die Prüfliste B9, B14, B22 fest", () => {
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
      "was-macht-gute-halal-etfs-aus",
      "was-ist-ein-halal-etf",
      "haeufige-fragen",
    ]);
    // R6: drei blaue Blöcke im Text (Top 3 früh, Finde dein Match in der Mitte, Top 3 hinten), der gelbe C3 ist weg
    const bloecke = [...c.querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "top3-zwei"]);
    expect(c.querySelector('[data-variante="c3"]')).toBeNull();
    const aufruf = bloecke[0];
    expect(aufruf.compareDocumentPosition(c.querySelector("h2#so-haben-wir-verglichen")!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(aufruf.textContent).not.toContain("Öffnet unseren");
    expect(aufruf.querySelector("a")?.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(bloecke[1].querySelector("a")?.getAttribute("href")).toBe(MATCH_ZIEL);
    expect(c.querySelector(`article#${anker(etfListe[3])}`)!.compareDocumentPosition(bloecke[1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(bloecke[1].compareDocumentPosition(c.querySelector(`article#${anker(etfListe[4])}`)!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(bloecke[2].querySelector("a")?.getAttribute("href")).toBe(TOP3_ZIEL);
    // Kein Link je Eintrag zum Depot-Vergleich mehr (Base44 hat ihn nicht), keine Partnerlinks
    expect(c.querySelectorAll('[data-aufruf="eintrag-depot-vergleich"]').length).toBe(0);
    expect(c.querySelectorAll('a[href^="/out/"]').length).toBe(0);
    // B22: kein Autorkasten, kein Google-Kasten, kein „Passt dazu“
    expect(c.querySelector('[data-vorlage="autorkasten"]')).toBeNull();
    expect(c.querySelector('a[href*="google.com/preferences/source"]')).toBeNull();
    expect(c.querySelector("#passt-dazu")).toBeNull();
  });

  // Prüfliste B3, B10, B13, B15: Titel wörtlich, „Name: passt zu …“, Einträge wie Base44, Halal-Sätze und Zahlen aus den Daten.
  it("baut Titel, Kurz-Liste und Einträge nach der Prüfliste und hält die Zahlen an den Daten", () => {
    const c = zeige();
    // B3
    expect(c.querySelector("h1")!.textContent).toBe(`Halal ETF 2026: die ${etfListe.length} besten im ganzen Überblick`);
    // B13: H2 „Die 8 besten Halal ETFs“, nummerierte Liste der Namen
    expect(c.querySelector("h2#die-besten-halal-etfs")!.textContent).toBe(`Die ${etfListe.length} besten Halal ETFs`);
    expect(c.querySelectorAll('[data-liste="nummeriert"] li').length).toBe(etfListe.length);
    etfListe.forEach((e) => {
      const art = c.querySelector(`article#${anker(e)}`)!;
      const h3 = (art.querySelector("h3")!.textContent ?? "").replace(/\s+/g, " ").trim();
      // Überschrift nur Nummer und Kurzname, ohne Doppelpunkt und ohne „am besten für“.
      expect(h3).toBe(`${String(e.platz).padStart(2, "0")}. ${e.kurz ?? e.name}`);
      // B15, R9: zwei Absätze, „Passt zu:“, „Das Wichtigste:“ mit genau 3 Punkten, „Kosten:“
      const fett = [...art.querySelectorAll("strong")].map((x) => x.textContent);
      expect(fett, `Platz ${e.platz}`).toEqual(["Passt zu:", "Das Wichtigste:", "Kosten:"]);
      const punkte = art.querySelectorAll("li").length;
      expect(punkte, `Platz ${e.platz}`).toBe(3);
      const absaetze = [...art.querySelectorAll("p")].filter((p) => !p.querySelector("strong"));
      expect(absaetze.length, `Platz ${e.platz}`).toBe(2);
      expect(art.textContent).toContain(`${anlageVon(e.isin).kostenLabel.replace(" %", "\u00a0%")} im Jahr`);
    });
    // B10: je ETF „Kurzname: passt zu …“ in der Reihenfolge der Plätze
    const kurz = [...c.querySelectorAll('[data-liste="kurz-ueberblick"] li')].map((li) => li.textContent ?? "");
    expect(kurz.length).toBe(etfListe.length);
    kurz.forEach((t, i) => expect(t.startsWith(`${etfListe[i].kurz ?? etfListe[i].name}: passt zu`), t).toBe(true));
    // B9: Oberzeile gibt es nicht, der Titel nennt die Zahl der Depots aus dem Depot-Vergleich
    const aufruf = c.querySelector('[data-vorlage="aufruf-block"]')!.textContent ?? "";
    expect(aufruf).toContain(`Die Top 3 Depots für Muslime aus ${depotAnzeige.length}`);
    expect(aufruf).toContain("Zeig mir die Top 3 Depots für Muslime");
    // B14, R8: nur Hauptseiten der Anbieter (iShares), unverändert im Zuschnitt 16:9. Ohne Foto bleiben Invesco (Platz 2, 6), HSBC (5) und HANetf (7):
    // Nutzungsbedingungen bestätigt nur Elias, HSBC ist gesperrt; die justETF-Fotos sind raus.
    const OHNE_FOTO = ["IE000UOXRAM8", "IE000X9FTI22", "IE000LFC57H7", "IE00BMYMHS24"];
    etfListe.forEach((e) => {
      const bild = c.querySelector(`article#${anker(e)} figure img`);
      if (OHNE_FOTO.includes(e.isin)) expect(bild, `Platz ${e.platz}`).toBeNull();
      else expect(bild, `Platz ${e.platz}`).not.toBeNull();
    });
    for (const img of c.querySelectorAll("article figure img")) {
      expect(img.getAttribute("width")).toBe("1280");
      expect(img.getAttribute("height")).toBe("720");
    }
  });

  // Prüfliste B1, B2, B4, B5, B8, B17, B19, B21, B23 an der fertigen Seite.
  it("zeigt Kopf, Einstieg, Inhalt, Fragen und Schluss wie Base44", () => {
    const c = zeige();
    // B1, R2: Pfad „Blog / Titel“, darunter die Rubrik-Pille „Halal ETF“
    const pfad = c.querySelector('nav[aria-label="Brotkrumen"]')!;
    expect(pfad.textContent?.replace(/\s+/g, " ").trim()).toBe(`Blog / Halal ETF 2026: die ${etfListe.length} besten im ganzen Überblick`);
    expect(pfad.querySelector("a")?.getAttribute("href")).toBe("/blog");
    expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Halal ETF");
    // B4/B5: Autor, Veröffentlicht … Aktualisiert, Teilen nur LinkedIn, WhatsApp, Link kopieren
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 16\.08\.2026.*Aktualisiert 02\.12\.2026/);
    const teilen = c.querySelector('[data-vorlage="teilen"]')!;
    expect([...teilen.querySelectorAll("a, button")].map((x) => x.getAttribute("aria-label"))).toEqual(["Auf LinkedIn teilen", "Auf WhatsApp teilen", "Link kopieren"]);
    expect(c.textContent).not.toMatch(/Folgen/);
    // B8: erste Zeile fett mit Link auf die Top-3-Seite
    const erster = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(erster.querySelector("strong")?.textContent).toBe("Willst du gleich die Top 3 Depots für Muslime sehen? Zu den Top 3 →");
    expect(erster.querySelector("a")?.getAttribute("href")).toBe(TOP3_ZIEL);
    // B17, R5: Inhalt mit allen H2 und den acht Einträgen (H3), so lang wie bei Base44, kein Ring
    const inhalt = c.querySelector('[data-vorlage="inhalt"]')!;
    for (const h of c.querySelectorAll("h2[id]")) expect(inhalt.querySelector(`a[href="#${h.id}"]`), h.id).not.toBeNull();
    etfListe.forEach((e) => expect(inhalt.querySelector(`a[href="#${anker(e)}"]`), e.name).not.toBeNull());
    expect(inhalt.querySelectorAll("li").length).toBe(c.querySelectorAll("h2[id]").length + 2 + etfListe.length);
    etfListe.forEach((e) => expect(c.querySelector(`[data-liste="nummeriert"] a[href="#${anker(e)}"]`)).not.toBeNull());
    expect(c.querySelector('[data-vorlage="lese-ring"]')).toBeNull();
    // B21: H2 „Häufige Fragen zu Halal ETFs“, offen
    expect(c.querySelector("h2#haeufige-fragen")!.textContent).toBe("Häufige Fragen zu Halal ETFs");
    expect(c.querySelector("details")).toBeNull();
    // B23: Schluss über die ganze Breite mit gelbem Knopf zum Depot-Vergleich
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(schluss.className).toContain("min-h-[100svh]");
    expect(schluss.querySelector("a")?.getAttribute("href")).toBe("/vergleich/depot");
  });
});
