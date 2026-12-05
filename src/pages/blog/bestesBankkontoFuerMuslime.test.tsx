import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import BestesBankkontoFuerMuslime, { META, TITEL, TITLE_TAG } from "./BestesBankkontoFuerMuslime";
import { existsSync } from "fs";
import path from "path";
import { giroAnzahl, giroOhneZinsen, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { norisMitBedingung } from "@/data/norisbankBedingung";

/** Linktext zum Girokonto-Vergleich im Beitrag (steht wortgleich in BestesBankkontoFuerMuslime.tsx). */
const ANKER_BANKKONTO = "Die besten Bankkonten für Muslime im Vergleich";

/** Liegt das Foto wirklich im Ordner public? (D11: ein Foto greift nur, wenn die Datei da ist.) */
const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../../public", src.replace(/^\//, "")));

/**
 * SEO100: /blog/bestes-bankkonto-fuer-muslime (vorher /blog/islamische-bank), die Bestenliste eins zu eins nach base44.com/guides/best-ai-website-builders
 * (Prüfliste B1 bis B24), gleicher Aufbau wie /blog/halal-etf. Runde 2 (Elias SEO100-06): Titel „Bestes Bankkonto für Muslime“, nur die KT Bank
 * heißt „islamische Bank“, Stelle 01 ist die KT Bank, danach die sechs Konten in der Reihenfolge des Girokonto-Vergleichs, Liste und Tabelle gleich
 * geordnet; zwei blaue Blöcke und zwei Satz-Aufrufe im Text (R6, Runde 5); Fotos nur von Bankseiten (R8, R10).
 */
describe("/blog/bestes-bankkonto-fuer-muslime", () => {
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
      <MemoryRouter initialEntries={["/blog/bestes-bankkonto-fuer-muslime"]}>
        <BestesBankkontoFuerMuslime />
      </MemoryRouter>,
    ).container;

  const NAMEN = ["KT Bank", "Norisbank", "BBBank", "Consorsbank", "Trade Republic", "DKB", "Revolut"];

  it("B1, B2, A1: Pfad „Blog / Titel“, Rubrik „Bankkonto“, ein H1 „N beste Konten für Muslime in 2026: der komplette Vergleich“, Title-Tag unter 60 Zeichen", () => {
    const c = zeige();
    // Durchgang 2 (R5, Elias VG24-05: „ohne Zinsen, ohne Dispo“): Hauptwort vorn, die KT Bank steht nur im Text, nicht im Titel
    // SEO103 Nacht Schritt 2 (titel-korrektur.tsv, Karte A1): H1 wörtlich, N aus der Liste; Title-Tag kürzer
    expect(TITEL).toBe(`${NAMEN.length} beste Konten für Muslime in 2026: der komplette Vergleich`);
    expect(TITLE_TAG).toBe(`Bestes Konto für Muslime 2026: die ${NAMEN.length} besten im Vergleich`);
    expect(TITEL).not.toMatch(/KT Bank/);
    expect(TITLE_TAG).not.toMatch(/KT Bank/);
    expect(META).not.toMatch(/Girokonto/);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    // Elias SEO100-06: „Man darf nicht die anderen als islamische Bank bezeichnen. Es gibt nur eine islamische Bank.“
    expect(TITEL).not.toMatch(/islamisch/i);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    const pfad = c.querySelector('nav[aria-label="Brotkrumen"]')!;
    expect(pfad.querySelector('a[href="/blog"]')!.textContent).toBe("Blog");
    // SEO103-04: Rubrik über dem Titel wie „Website Creation“ bei Base44, eckig, im Pfad als zweite Stufe
    expect(pfad.textContent).toBe(`Blog / Bankkonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Bankkonto");
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 03\.12\.2026.*Aktualisiert 04\.12\.2026/);
    // SEO104 (Elias SEO103-01: F-Bild bei Bestenlisten, SEO102-18: „dieses 57 Bankkontenbild ist Katastrophe“): das F-Bild im Kopf, keine Zahl, kein Podest; Teilen-Bild ist das F-Bild als JPG
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.querySelector('[data-vorlage="titelbild-zahl"]')).toBeNull();
    expect(kopf.querySelector('[data-vorlage="titelbild-startseiten"]')).toBeNull();
    expect(kopf.querySelector('[data-vorlage="titelbild-illustration"]')!.getAttribute("aria-label")).toBe("Das Zeichen von finanzmuslim auf blauer Fläche");
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
  });

  it("R10: nur die KT Bank heißt „islamische Bank“, kein anderes Konto", () => {
    const c = zeige();
    for (const absatz of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li')) {
      const t = absatz.textContent ?? "";
      if (!/islamisch(?:e|en|er) Bank/.test(t)) continue;
      // Wo „islamische Bank“ steht, geht es um die KT Bank, nie um eines der sechs anderen Konten (die Zeile der KT Bank selbst ausgenommen).
      // Der Satz „… liegt bei uns die Norisbank vorn. Wer sein Geld zusätzlich bei einer islamischen Bank haben will, nimmt die KT Bank dazu“ nennt die Norisbank nur als Hauptkonto, nicht als islamische Bank.
      const andere = t.replace(/^KT Bank:/, "").replace(/bei uns liegt die Norisbank vorn\. /i, "");
      expect(andere, t).not.toMatch(/Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut/);
    }
    expect(c.querySelector("article#norisbank")!.textContent).not.toMatch(/islamisch/i);
  });

  it("B13: Liste, Tabelle und Einträge stehen in derselben Reihenfolge, 01 ist die KT Bank", () => {
    const c = zeige();
    const liste = [...c.querySelectorAll('ol[data-liste="nummeriert"] li')].map((l) => l.textContent);
    expect(liste).toEqual(NAMEN);
    const tabelle = [...c.querySelectorAll("table tbody tr")].map((r) => r.querySelector("th, td")!.textContent);
    expect(tabelle).toEqual(NAMEN);
    const h3 = [...c.querySelectorAll("article h3")].map((h) => h.textContent);
    expect(h3).toEqual(NAMEN.map((n, i) => `${String(i + 1).padStart(2, "0")}. ${n}`));
    const kurz = [...c.querySelectorAll('ul[data-liste="kurz-ueberblick"] li a')].map((a) => a.textContent);
    expect(kurz).toEqual(NAMEN.map((n) => `${n}:`));
    // B4 (Runde 4, Elias SEO102-02): Je Konto „liegt in unserem Vergleich auf Platz N“ aus giroReihe, die Norisbank auf Platz 1, die KT Bank mit ihrem Platz
    const ids: Record<string, string> = { "kt-bank": "kt-bank-girokonto", norisbank: "norisbank-top-girokonto", bbbank: "bbbank-bettersmart", consorsbank: "consorsbank-girokonto", "trade-republic": "trade-republic-girokonto", dkb: "dkb-girokonto", revolut: "revolut-standard" };
    for (const [artikel, datenId] of Object.entries(ids)) {
      const platz = giroReihe.findIndex((a) => a.id === datenId) + 1;
      expect(platz, artikel).toBeGreaterThan(0);
      expect((c.querySelector(`article#${artikel}`)!.textContent ?? "").replace(/\u00a0/g, " "), artikel).toContain(`liegt in unserem Vergleich auf Platz ${platz} von ${giroAnzahl}`);
    }
    expect(giroReihe[0].id).toBe("norisbank-top-girokonto");
    expect(c.querySelector("article#norisbank")!.textContent).toContain(`Norisbank* liegt in unserem Vergleich auf Platz 1 von ${giroAnzahl} und ist damit unsere Nr. 1.`);
    // KT Bank: Platz und direkt die Minuspunkte, nur aus den Daten
    const ktDaten = girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto")!.werte;
    expect(ktDaten.applePay).toBe(false);
    expect(ktDaten.bargeldEinzahlen).toBe("nicht möglich");
    const ktText = (c.querySelector("article#kt-bank")!.textContent ?? "").replace(/\u00a0/g, " ");
    expect(ktText).toMatch(/liegt in unserem Vergleich auf Platz 40 von 57\. Das Bankkonto kostet 0 €/);
    // SEO106 K-Korr3: ohne die veralteten App-Sterne (neue App seit 05.11.2026, belege/kt-bank-erfahrungen.md Nr. 27)
    expect(ktText).toContain("Minus: kein Apple Pay, Bargeld einzahlen geht nicht. Darum taugt sie für viele nicht als Hauptkonto, wohl aber als Zweitkonto.");
    expect(ktText).not.toMatch(/Sternen|Virtuelle Mastercard 0/);
    // SEO106 K-Korr3: nur der Wortlaut der Bank, kein „ganz ohne Zinsen“, Ethikrat als Angabe der Bank
    expect(c.textContent).not.toMatch(/ganz ohne Zinsen|Gutachten dazu|ihre Produkte prüft/);
    expect(ktText).toContain("Die KT Bank verzichtet nach eigener Angabe auf verzinslichen Geldverleih.");
    expect(ktText).toContain("Mastercard 30 € im Jahr");
    // die Kurzliste trägt den Platz hinter jedem Namen
    const kurzListe = [...c.querySelectorAll('ul[data-liste="kurz-ueberblick"] li')].map((li) => li.textContent ?? "");
    NAMEN.forEach((n, i) => expect(kurzListe[i].startsWith(`${n}: Platz ${giroReihe.findIndex((a) => a.id === ids[["kt-bank", "norisbank", "bbbank", "consorsbank", "trade-republic", "dkb", "revolut"][i]]) + 1}, `), kurzListe[i]).toBe(true));
  });

  it("B14, R8, R10, D11: ein Foto je Eintrag mit eigener Datei, ohne Unterzeile, Consorsbank nur, wenn die Datei liegt, Trade Republic mit Elias' Foto aus dem Versus, Norisbank ohne Zins-Werbung", () => {
    const c = zeige();
    const bilder = [...c.querySelectorAll("article img")].map((b) => b.getAttribute("src"));
    const consors = dateiDa("/blog/islamische-bank/consorsbank.jpg");
    expect(bilder).toEqual([
      "/blog/islamische-bank/kt-bank.jpg",
      "/blog/islamische-bank/norisbank-ohne-zins.jpg",
      "/blog/islamische-bank/bbbank-girokonto.jpg",
      ...(consors ? ["/blog/islamische-bank/consorsbank.jpg"] : []),
      "/blog/versus/trade-republic-startseite.jpg",
      "/blog/islamische-bank/dkb-girokonto.jpg",
      "/blog/islamische-bank/revolut-girokonto.jpg",
    ]);
    expect(c.querySelectorAll("article figcaption").length).toBe(0);
    expect(c.querySelector("article#consorsbank img") !== null).toBe(consors);
    for (const img of c.querySelectorAll("article img")) {
      expect(img.getAttribute("alt")!.length).toBeGreaterThan(20);
      expect(img.className).toContain("rounded-[16px]");
    }
  });

  it("B15: je Eintrag „Passt zu“, „Das Wichtigste“ mit drei bis vier Punkten, „Kosten“, und kein Halal-Urteil an einer Bank", () => {
    const c = zeige();
    for (const a of c.querySelectorAll("article")) {
      const t = a.textContent ?? "";
      expect(t).toMatch(/Passt zu:/);
      expect(t).toMatch(/Kosten:/);
      const punkte = a.querySelectorAll("ul li").length;
      // R9: höchstens zwei kurze Absätze, drei Punkte
      expect(punkte).toBe(3);
      expect(a.querySelectorAll(":scope > div:first-of-type > p").length).toBeLessThanOrEqual(6);
      expect(t).not.toMatch(/halal|haram|scharia|shariah/i);
    }
    expect(c.querySelector("table")!.textContent).not.toMatch(/halal|haram/i);
  });

  it("B2, B8, R6, A2, A4, D9, D7: erste Zeile „Top 3 Bankkonten“ bleibt, kein Google-Kasten, drei blaue Blöcke (Top 3 nach dem Einstieg, Selbsttest nach „Kurz gesagt“, Nr. 1 nach der Liste) und ein Satz-Aufruf im Text, Karte rechts und Schluss führen mit kurzem Knopf zur Nr. 1 (Norisbank), kein „Werbung“", () => {
    const c = zeige();
    const erste = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(erste.querySelector("strong")).toBeTruthy();
    // B2: der frühe Aufruf passt hier (gleiches Thema) und bleibt, mit dem Wort „Bankkonten“
    expect(erste.querySelector("strong")!.textContent).toBe("Willst du gleich die Top 3 Bankkonten für Muslime sehen? Zu den Top 3 →");
    expect(erste.querySelector('a[href="/vergleich/girokonto"]')!.textContent).toBe("Zu den Top 3 →");
    expect(erste.querySelector('[data-etikett="werbung"]')).toBeNull();
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(c.querySelector('[data-vorlage="aufruf-block"][data-form="top3-zwei"]')).toBeNull();
    expect(bloecke[0].textContent).toContain(`Die besten 3 Konten für Muslime aus ${giroAnzahl}`);
    // R1.43: der Top-3-Aufruf führt zum Top-3-Freebie der Konten
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(bloecke[0].querySelector('a[href="/vorlagen/girokonto-bonus"]')!.textContent).toBe("Zeig mir den Vergleich");
    // „match“ ist der Selbsttest: goldene Pille mit Text und Unterzeile, Ziel der Check Bankkonto
    expect(bloecke[1].textContent).toContain(selbsttestTitel("konto", giroAnzahl));
    const test = bloecke[1].querySelector('a[href="/check?art=konto"]')!;
    expect(test.textContent).toBe(SELBSTTEST_TEXT);
    for (const k of ["bg-spark", "text-spark-foreground", "rounded-full"]) expect(test.className).toContain(k);
    expect(bloecke[1].getAttribute("data-erster")).toBeNull();
    expect(bloecke[1].textContent).not.toContain("60 Sekunden");
    expect(bloecke[1].textContent).not.toMatch(/Finde dein Match/);
    // VG24-08: nach der Liste die Nr. 1 des Vergleichs mit Platz und Zahl aus den Daten, Partnerlink, ein Logo
    expect(bloecke[2].textContent).toContain(`Platz 1 von ${giroAnzahl} Konten: ${giroReihe[0].name}`);
    expect(bloecke[2].textContent).toContain("Ohne Zinsen, ohne Dispo.");
    expect(giroReihe[0].werte.zinsfreiAbStart).toBe("gut");
    expect(giroReihe[0].werte.keinDispoAbStart).toBe("gut");
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    expect(c.textContent).not.toContain("Welches Konto liegt im Vergleich vorn?");
    expect(c.textContent).not.toContain("Unterschiede ansehen");
    expect(c.querySelector('[data-etikett="werbung"]')).toBeNull();
    expect(c.textContent).not.toMatch(/Werbung/);
    const hinweise = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweise.length).toBe(1);
    expect(hinweise[0].nextElementSibling!.contains(c.querySelector("#haeufige-fragen"))).toBe(true);
    // VG24-08 (Elias: „nimm dieses bevorzugte Quelle raus“): kein Google-Kasten; Top 3 nach dem Einstieg vor dem ersten Abschnitt
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(c.querySelectorAll('a[href*="google.com/preferences/source"]').length).toBe(0);
    expect(folgt(erste, bloecke[0])).toBe(true);
    // SEO103-04 (Elias: der erste Aufruf „ein bisschen später“ wie bei Base44): Top 3 nach „So haben wir verglichen“, vor „Kurz gesagt“
    expect(folgt(c.querySelector("#so-haben-wir-verglichen")!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector("#kurz-gesagt")!)).toBe(true);
    // der Selbsttest steht nach „Kurz gesagt“ und vor der Liste der Konten, die Nr. 1 nach dem letzten Eintrag
    expect(folgt(c.querySelector("#kurz-gesagt")!.closest("section")!, bloecke[1])).toBe(true);
    expect(folgt(bloecke[1], c.querySelector("#die-konten-ohne-zinsen")!)).toBe(true);
    expect(folgt(c.querySelector("article#revolut")!, bloecke[2])).toBe(true);
    expect(folgt(bloecke[2], c.querySelector("#weitere-konten-ohne-zinsen")!)).toBe(true);
    // ein Satz-Aufruf nach dem Eintrag der BBBank; nach der Nr. 1 bis zum Schluss keiner (VG24-08: „komm für eine Zeit nichts und dann noch einer ganz unten“)
    const saetze = [...c.querySelectorAll('[data-vorlage="beitragstext"] p[data-vorlage="aufruf-satz"]')];
    expect(saetze.length).toBe(1);
    expect(saetze[0].textContent).toBe(`Willst du alle ${giroAnzahl} Konten nebeneinander sehen? ${ANKER_BANKKONTO} →`);
    expect(saetze[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/girokonto");
    expect(folgt(c.querySelector("article#bbbank")!, saetze[0])).toBe(true);
    expect(folgt(saetze[0], c.querySelector("article#consorsbank")!)).toBe(true);
    expect(c.querySelector("h2#welches-konto-passt")!.closest("section")!.querySelector('[data-vorlage="aufruf-satz"]')).toBeNull();
    // D9: kein Block wiederholt Knopftext oder Titel eines anderen; Karte rechts und Schluss wiederholen sich bewusst (Base44: Seitenkarte = Schluss)
    const rechtsAlle = c.querySelectorAll('[data-vorlage="aufruf-rechts"]');
    expect(rechtsAlle.length).toBe(1);
    expect(c.querySelector("[data-im-fluss]")).toBeNull();
    const knoepfe = bloecke.map((w) => w.querySelector("a")!.textContent);
    expect(new Set(knoepfe).size).toBe(knoepfe.length);
    const karte = rechtsAlle[0];
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    // Durchgang 2 (R1): die Karte läuft am Laptop mit
    expect(karte.className).toContain("sticky");
    expect(karte.getAttribute("aria-label")).toBe(schluss.querySelector("p")!.textContent);
    expect(karte.textContent).not.toMatch(/Unsere Nr\.|Platz \d+ von/);
    expect(karte.querySelectorAll("ol li, b").length).toBe(0);
    // der gelbe Block C3 mit dunklem Rand ist weg
    expect(c.querySelector('[data-variante="c3"]')).toBeNull();
    // A4: direkt zur Nr. 1 des Vergleichs (Norisbank, Partnerlink aus den Daten, rel sponsored nofollow, ohne Sternchen), Schluss und Karte mit demselben kurzen Knopf
    const nr1 = giroReihe[0].link!;
    expect(nr1).toBe("/out/norisbank");
    const rechts = karte.querySelector("a")!;
    expect(rechts.getAttribute("href")).toBe(nr1);
    expect(rechts.getAttribute("rel")).toBe("sponsored nofollow");
    expect(rechts.textContent).toBe("Ich möchte starten");
    expect(rechts.getAttribute("aria-label")).toBe(`Ich möchte starten bei ${giroReihe[0].name}`);
    // Runde 5: keine Platz-Ziffern in Block, Karte rechts und Schluss (das Podest im Titelbild ist etwas anderes)
    expect(c.querySelectorAll('[data-vorlage="aufruf-block"] [data-platz], [data-vorlage="aufruf-rechts"] [data-platz], [data-vorlage="schluss-aufruf"] [data-platz]').length).toBe(0);
    expect(schluss.querySelector("a")!.getAttribute("href")).toBe(nr1);
    expect(schluss.querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    expect(schluss.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("a")!.getAttribute("aria-label")).toBe(`Ich möchte starten bei ${giroReihe[0].name}`);
    expect(schluss.querySelector("[data-nr-eins-zeile]")).toBeNull();
    expect(schluss.textContent).not.toMatch(/Unsere Nr\./);
    expect(schluss.className).toContain("md:min-h-[690px]");
    // M2: kein Urteil „Das beste Bankkonto“
    expect(schluss.textContent).toContain("Ein Bankkonto für Muslime, ohne Zinsen und ohne Dispo");
    expect(schluss.textContent).not.toMatch(/Das beste Bankkonto/);
    expect(c.textContent).not.toMatch(/Das beste Bankkonto/);
    // keine Knöpfe mit Sternchen; der Textlink zur Norisbank im Eintrag behält es
    for (const k of c.querySelectorAll("aside a")) expect(k.textContent).not.toContain("*");
  });

  it("B10, B11, B16, B21, B22: Abschnitte wie Base44, Fragen offen, kein Autorkasten", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([
      "So haben wir verglichen",
      "Kurz gesagt: die 7 Konten ohne Zinsen",
      "Die 7 Konten ohne Zinsen",
      "Weitere Konten ohne Zinsen",
      "Welches Konto passt zu dir?",
      "Was ein gutes Konto für Muslime ausmacht",
      "Was ist eine islamische Bank?",
      "Häufige Fragen zum Bankkonto für Muslime",
    ]);
    expect(c.querySelector("#das-wichtigste")).toBeNull();
    expect(c.querySelector('[data-vorlage="autor-kasten"], [data-vorlage="autorkasten"]')).toBeNull();
    expect(c.querySelectorAll('[data-vorlage="fragen-offen"] h3').length).toBe(6);
    // R7: Namen in der ersten Spalte der Tabelle fett und dunkel
    expect(c.querySelector("table")!.closest('[data-vorlage="ruhige-tabelle"]')!.parentElement!.className).toContain("[&_tbody_th]:font-extrabold");
    expect(c.querySelector("details")).toBeNull();
  });

  it("Schema: BlogPosting, ItemList in der Reihenfolge, FAQPage mit sechs Fragen, BreadcrumbList „Blog“ und Titel", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const typ = (t: string) => knoten.find((k) => k["@type"] === t);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(typ("ItemList").itemListElement.map((e: { name: string }) => e.name)).toEqual(NAMEN);
    expect(typ("FAQPage").mainEntity.length).toBe(6);
    const krumen = typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name);
    expect(krumen).toEqual(["Start", "Blog", TITEL]);
  });

  // Prüfer-Funde 1, 2: Block und Schluss zeigen die Top 3 des Girokonto-Vergleichs (nicht die Depots), Ziel ist der Girokonto-Vergleich.
  it("Block, Karte rechts und Schluss: der Block zeigt dieselben drei Girokonten wie der Girokonto-Vergleich, Karte und Schluss nur das Logo der Nr. 1, keine Depot-Logos", () => {
    const c = zeige();
    const erwartet = giroTop3.map((a) => a.name);
    expect(erwartet.length).toBe(3);
    for (const stelle of ['[data-vorlage="aufruf-block"]']) {
      const namen = [...c.querySelectorAll(`${stelle} ol img, ${stelle} ol [title]`)].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "");
      const text = namen.join(" | ");
      for (const n of erwartet) expect(text, `${stelle}: ${n}`).toContain(n);
      expect(text).not.toMatch(/flatex|Smartbroker|Traders Place|S Broker/);
    }
    // Runde 5: die Karte rechts zeigt nur das Logo der Nr. 1 des Girokonto-Vergleichs
    const karteNamen = [...c.querySelectorAll('[data-vorlage="aufruf-rechts"] [data-ein-logo] img, [data-vorlage="aufruf-rechts"] [data-ein-logo] [title]')].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "");
    expect(karteNamen.join(" | ")).toContain(giroReihe[0].name);
    expect(karteNamen.join(" | ")).not.toMatch(/flatex|Smartbroker|Traders Place|S Broker|BBBank|Consorsbank/);
    // Runde 5: der Schluss zeigt nur das Logo der Norisbank (ein Logo, kein Bildschirmfoto, keine Liste, keine Ziffer)
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(schluss.querySelector("img[data-schluss-bild]")).toBeNull();
    const schlussNamen = [...schluss.querySelectorAll("[data-ein-logo] img, [data-ein-logo] [title]")].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "");
    expect(schluss.querySelectorAll("[data-ein-logo]").length).toBe(1);
    expect(schlussNamen.join(" | ")).toContain(giroReihe[0].name);
    expect(schlussNamen.join(" | ")).not.toMatch(/flatex|Smartbroker|Traders Place|S Broker|BBBank|Consorsbank/);
    expect(schluss.querySelectorAll("ol, ol li, b, [data-platz]").length).toBe(0);
    expect(schluss.textContent).not.toMatch(/flatex|Smartbroker|Traders Place|S Broker/);
  });

  // Prüfer-Funde 3, 8, 9: nur Absätze unter „Welches Konto passt zu dir?“, Anker der Vergleiche, „Werbung“ an jedem Satz mit Partnerlink.
  it("Welches Konto passt: nur Absätze; Vergleichs-Links tragen den Ankertext, kein Etikett", () => {
    const c = zeige();
    const welches = c.querySelector("h2#welches-konto-passt")!.closest("section")!;
    expect([...welches.querySelectorAll("h3, ul, ol")].filter((x) => !x.closest('[data-vorlage="aufruf-block"]')).length).toBe(0);
    expect(welches.querySelectorAll("p").length).toBeGreaterThanOrEqual(2);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (const a of text.querySelectorAll('a[href="/vergleich/girokonto"]')) {
      if (a.closest('[data-vorlage="aufruf-block"]')) continue;
      // Runde 5: der Satz-Aufruf nach der BBBank trägt den Ankertext mit Pfeil
      expect(["Zu den Top 3 →", ANKER_BANKKONTO, `${ANKER_BANKKONTO} →`]).toContain(a.textContent);
    }
    for (const a of text.querySelectorAll('a[href="/vergleich/depot"]')) expect(a.textContent).toBe("Die besten Halal-Depots im Vergleich");
    expect(text.querySelector('[data-etikett="werbung"]')).toBeNull();
    // Der Hinweis steht nicht in der Antwort des FAQ-Schemas
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => {
        const j = JSON.parse(s.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "FAQPage");
    expect(JSON.stringify(faq)).not.toContain("Werbung");
  });

  it("alle Zahlen aus den Daten: die Zahl der Konten in Aufrufen und Sätzen ist giroAnzahl", () => {
    const c = zeige();
    expect(c.textContent).toContain(`aus ${giroAnzahl}`);
    expect(c.textContent).toContain(`Welches der ${giroAnzahl} Konten passt zu dir?`);
    expect(c.textContent).toContain(`alle ${giroAnzahl} Konten nebeneinander`);
    expect(c.textContent).not.toMatch(/Fünf der sieben/);
  });

  // N13: KT Bank: keine Euronet-Zahl ohne Datenquelle, Abheben im Ausland wie in den Vergleichsdaten, das Warum „Zweitkonto“ aus den Daten, Liste nicht als Rangliste ausgezeichnet
  it("N13: KT Bank mit Datenwerten (Abheben, Warum Zweitkonto), kein Euronet, ItemList nicht aufsteigend", () => {
    const c = zeige();
    const kt = (c.querySelector("article#kt-bank")!.textContent ?? "").replace(/\u00a0/g, " ");
    expect(kt).not.toMatch(/Euronet|weltweit/);
    expect(kt).toContain("3 kostenlose Abhebungen im Monat, im Euro-Raum 0 €, in Fremdwährung 3 € plus 1,5 %");
    expect(kt).toContain("Minus: kein Apple Pay, Bargeld einzahlen geht nicht.");
    expect(c.textContent).not.toMatch(/2\.500/);
    expect(c.querySelector("article h3")!.textContent).toBe("01. KT Bank");
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((sk) => {
      const j = JSON.parse(sk.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const liste = knoten.find((k) => k["@type"] === "ItemList");
    expect(liste.itemListOrder).not.toMatch(/Ascending/);
    expect(JSON.stringify(knoten)).not.toContain("ItemListOrderAscending");
  });

  // N14: die Frage zur KT-Finanzierung führt auf keine Kredit-Beiträge und gibt kein Halal-Urteil ab
  it("N14: Finanzierungs-Frage ohne Links auf Kredit-Beiträge, nur mit der Angabe der Bank", () => {
    const c = zeige();
    const h = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((x) => x.textContent === "Gibt es bei der KT Bank eine Finanzierung ohne Zinsen?")!;
    const antwort = h.nextElementSibling!;
    expect(antwort.querySelectorAll("a").length).toBe(0);
    expect(antwort.textContent).toContain("nach eigener Angabe über Kauf und Weiterverkauf statt über Zinsen");
    expect(antwort.textContent).not.toMatch(/halal|haram|erlaubt|verboten/i);
    expect(c.querySelector('a[href="/blog/haus-kaufen-ohne-zinsen"], a[href="/blog/auto-kaufen-ohne-zinsen"], a[href="/blog/halal-kredit"]')).toBeNull();
  });

  // N11: Fußnote der Tabelle mit „¹“, kein Sternchen (das Sternchen gehört den Partnerlinks)
  it("N11: Tabelle trägt „Kontoführung¹“ und die Fußnote mit „¹“", () => {
    const c = zeige();
    const tabelle = c.querySelector("table")!.closest("figure")!;
    expect(tabelle.textContent).toContain("Kontoführung¹");
    expect(tabelle.textContent).toContain("¹ Preise im Monat.");
    expect(tabelle.textContent).not.toContain("*");
  });
  // O1: kein Absatz und kein Listenpunkt ist am Handy (390 px, Text 358 px breit, rund 40 Zeichen je Zeile) länger als sechs Zeilen, grob 240 Zeichen.
  it("O1: jeder Absatz und jeder Listenpunkt im Text hat höchstens 240 Zeichen (höchstens sechs Zeilen am Handy)", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li')) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 50)}`);
    }
    expect(zuLang).toEqual([]);
  });

  // O1 (Prüfer-Fund 10): keine Schablone. Kein Satz zum Dispo steht in zwei Einträgen gleich, die Revolut-Abhebung steht nur einmal.
  it("O1: der Dispo-Satz der Einträge ist je Konto eigen, kein Absatz kommt in zwei Einträgen vor, die Revolut-Abhebung steht nur einmal", () => {
    const c = zeige();
    const artikel = [...c.querySelectorAll("article")];
    expect(artikel.length).toBe(7);
    const saetze = artikel.flatMap((a) => (a.textContent ?? "").replace(/\u00a0/g, " ").split(/(?<=[.!?])\s+/).filter((x) => /Dispo/.test(x)));
    expect(new Set(saetze).size).toBe(saetze.length);
    const absaetze = artikel.flatMap((a) => [...a.querySelectorAll("p")].map((p) => (p.textContent ?? "").trim()).filter((t) => !/^(Passt zu:|Das Wichtigste:|Kosten:)/.test(t)));
    expect(new Set(absaetze).size).toBe(absaetze.length);
    const revolut = (c.querySelector("article#revolut")!.textContent ?? "").replace(/\u00a0/g, " ");
    expect((revolut.match(/5 × im Monat|5 kostenlose Abhebungen im Monat/g) ?? []).length).toBe(1);
  });

  // O2: der Aufruf in der Mitte trägt nicht den Titel einer Überschrift (Elias SEO100-09: „dass man nicht immer den gleichen Call to Action liest“)
  it("O2: kein Titel eines Aufrufs ist gleich einer Überschrift, der Match-Aufruf heißt „Noch unsicher, welches der n Konten passt?“", () => {
    const c = zeige();
    const ueberschriften = new Set([...c.querySelectorAll("h1, h2, h3, h4")].map((h) => (h.textContent ?? "").trim()));
    // Runde 5: zwei Blöcke und die Karte rechts tragen den Titel als aria-label, der Schluss als erster Absatz
    const titel = [
      ...[...c.querySelectorAll('[data-vorlage="aufruf-block"], [data-vorlage="aufruf-rechts"]')].map((b) => (b.getAttribute("aria-label") ?? "").trim()),
      (c.querySelector('[data-vorlage="schluss-aufruf"] p')!.textContent ?? "").trim(),
    ].filter(Boolean);
    expect(titel.length).toBeGreaterThanOrEqual(4);
    for (const t of titel) expect(ueberschriften.has(t), t).toBe(false);
    const match = c.querySelector('[data-vorlage="aufruf-block"][data-form="match"]')!;
    expect(match.textContent).toContain(selbsttestTitel("konto", giroAnzahl));
    expect(ueberschriften.has("Welches Konto passt zu dir?")).toBe(true);
  });

  // B2 (Runde 4, Elias SEO102-02: „Sag erstmal Bankkonten … Überall das gleiche benutzen … Wenn du schon Bankkonto-Titel benutzt, dann benutzt Bankkonto unten“)
  it("B2: im ganzen Beitrag, in Titel, Meta, Bildbeschreibungen und Schema steht Bankkonto, nie Girokonto", () => {
    const c = zeige();
    expect(c.textContent ?? "").not.toMatch(/Girokont/i);
    expect(document.title).not.toMatch(/Girokont/i);
    expect(META).not.toMatch(/Girokont/i);
    for (const img of c.querySelectorAll("img")) expect(img.getAttribute("alt") ?? "").not.toMatch(/Girokont/i);
    const knoten = JSON.stringify([...document.head.querySelectorAll('script[type="application/ld+json"]')].map((sk) => sk.textContent));
    expect(knoten).not.toMatch(/Girokont/i);
    expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Bankkonto");
  });

  // B3 (Runde 4, Elias SEO102-02: „Warum sind da nur 2 Vergleiche? … die man einfach dann auf dem Handy swipen kann“)
  it("B3: die Vergleichstabelle hat fünf Merkmale (Kontoführung mit Bedingung, Karte, Bargeld abheben, Bargeld einzahlen, Apple Pay), Zellen aus den Daten, wischbar", () => {
    const c = zeige();
    const tabelle = c.querySelector("#vergleichstabelle")!.nextElementSibling!.querySelector("table")!;
    const kopf = [...tabelle.querySelectorAll("thead th")].map((th) => th.textContent ?? "");
    expect(kopf.slice(1)).toEqual(["Kontoführung¹", "Karte¹", "Bargeld abheben", "Bargeld einzahlen", "Apple Pay, Google Pay"]);
    expect(kopf.length - 1).toBeGreaterThan(2);
    const wrapper = tabelle.closest("figure")!.querySelector("div")!;
    expect(wrapper.className).toContain("overflow-x-auto");
    const zeilen = [...tabelle.querySelectorAll("tbody tr")].map((r) => [...r.querySelectorAll("td")].map((td) => (td.textContent ?? "").replace(/\u00a0/g, " ")));
    const ids = ["kt-bank-girokonto", "norisbank-top-girokonto", "bbbank-bettersmart", "consorsbank-girokonto", "trade-republic-girokonto", "dkb-girokonto", "revolut-standard"];
    ids.forEach((id, i) => {
      const w = girokontoAnzeige.find((a) => a.id === id)!.werte;
      const z = zeilen[i];
      expect(z.length).toBe(5);
      // Apple Pay aus dem Datenfeld
      expect(z[4], id).toBe(w.applePay === true ? "ja" : "nein");
      // „nicht möglich“ beim Bargeld einzahlen steht nur, wo die Daten es sagen
      expect(z[3].startsWith("nicht möglich"), id).toBe(w.bargeldEinzahlen === "nicht möglich");
      // Kontoführung beginnt mit dem Preis der Daten
      expect(z[0].startsWith("0 €"), id).toBe(String(w.kontofuehrung).startsWith("0"));
      // Karte: Preis der Debitkarte aus den Daten
      expect(z[1], id).toContain(String(w.debitkarte).split(", ")[1].replace(/\s?€/, " €"));
    });
    expect(zeilen[0][1]).toBe("Mastercard 2,50 €");
    expect(zeilen[1][0]).toBe("0 €");
    // DM5 (main 61a54e48): Norisbank ohne Bedingung, darum keine Bedingung in der Zelle
    expect(zeilen[1][0]).not.toMatch(/Geldeingang|unter \d/);
    expect(zeilen[6][2]).toBe("5 im Monat, bis 200 €");
    expect(zeilen[1][2]).toBe("unbegrenzt");
  });

  // A5 (Runde 4): unsere Nr. 1 leise vorn halten, die Norisbank steht vorn in „Welches Konto passt zu dir?“ und trägt den Partnerlink mit Sternchen im Eintrag
  it("A5: die Norisbank als Nr. 1 im Eintrag mit Partnerlink und Sternchen und in „Welches Konto passt“ als die Vorn-Liegende", () => {
    const c = zeige();
    const link = c.querySelector('article#norisbank a[rel~="sponsored"]')!;
    expect(link.getAttribute("href")).toBe("/out/norisbank");
    expect(link.textContent).toBe("Norisbank*");
    expect(c.querySelector("h2#welches-konto-passt")!.closest("section")!.textContent).toContain("Bei uns liegt die Norisbank vorn.");
  });

  // SEO103-8 Seiten-Prüfung: Gold ist laut Hourani Sparen, nicht Vermehren; kein „reicht“-Urteil; Tor S-KLEINGEDRUCKT im Fließtext
  it("Prüfung SEO103-8: kein Gold als Vermehren, kein „reicht“-Urteil, kein Kleingedrucktes im Fließtext außerhalb der Tabelle", () => {
    const c = zeige();
    const ohneTabelle = c.cloneNode(true) as HTMLElement;
    ohneTabelle.querySelectorAll("table").forEach((t) => t.remove());
    const fliess = (ohneTabelle.textContent ?? "").replace(/\u00a0/g, " ");
    expect(fliess).not.toMatch(/sonst \d|\bab [\d.]+ ?€|geordnet nach/i);
    expect(fliess).toContain("Vermehren kannst du dein Geld zum Beispiel mit einem Halal ETF in einem Depot.");
    expect(fliess).toContain("Ersparnisse in Gold findest du unter Gold kaufen halal.");
    expect(fliess).not.toMatch(/mit Gold, siehe/);
    expect(fliess).not.toContain("reicht ein Hauptkonto");
    expect(fliess).toContain("0 € im Monat, ohne Bedingung und für jedes Alter.");
    expect(fliess).not.toMatch(/500 € Geldeingang|3,90/);
    // Prüfung 8 M1: kein Satz über die Norisbank mit einer Bedingung (Gehalt, Geldeingang, Alter, 3,90 €), auch nicht in der Tabelle
    const alleSaetze = [...c.querySelectorAll("p, li, td, th, h2, h3")].flatMap((e) => (e.textContent ?? "").split(/(?<=[.!?])\s+/));
    expect(alleSaetze.filter(norisMitBedingung)).toEqual([]);
    expect(fliess).toContain("Die Norisbank kostet 0 € im Monat, egal wie viel Geld eingeht und wie alt du bist.");
  });

  // M6 (Nacharbeit): am Laptop nichts abgeschnitten (kompakte Tabelle ohne 136-px-Mindestbreite ab md), am Handy wischbar
  it("M6: die Vergleichstabelle ist kompakt (passt am Laptop in die Textspalte) und am Handy wischbar mit stehender ersten Spalte", () => {
    const c = zeige();
    const t = c.querySelector("#vergleichstabelle")!.nextElementSibling!;
    expect(t.querySelector("td")!.className).toContain("md:min-w-[84px]");
    expect(t.querySelector("td")!.className).not.toContain("md:min-w-[136px]");
    // SEO103 Nacht Schritt 2: am Handy echte Tabelle, Mindestbreite 140 px je Wertespalte (nächste Spalte rechts angeschnitten), erste Spalte klebt
    expect(t.querySelector("td")!.className).toContain("min-w-[140px]");
    expect(t.querySelector("tbody th")!.className).toContain("sticky");
    expect(t.querySelector("div")!.className).toContain("overflow-x-auto");
  });
});
