import { render } from "@testing-library/react";
import { existsSync } from "fs";
import path from "path";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { giroAnzahl, giroReihe } from "@/data/giroRatgeber";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { TITELBILD } from "@/data/titelbilder";
import KtBankAlternative, { AKTUALISIERT, BOX, META, N, PFAD, TITEL, TITLE_TAG, VEROEFFENTLICHT, alternativen, andersAlsKt, platzVon } from "./KtBankAlternative";
import { ANKER_BANKKONTO, KT_ID } from "./kontoAlternative";

/** Wie das Tor (tor.py, norm): klein, ß zu ss, alles außer Buchstaben und Ziffern zu Leerzeichen. */
const norm = (s: string) =>
  (s || "")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[^\wäöü]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const nbsp = (s: string | null) => (s ?? "").replace(/\u00a0/g, " ");
const werte = (id: string) => girokontoAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;
const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

describe("Daten tragen die Sätze der KT-Bank-Seite", () => {
  it("KT Bank: keine Girocard, Bargeld einzahlen nicht möglich, kein Apple Pay, 3 Abhebungen, Kontoführung 0 €, Mastercard 2,50 €, kein Dispo, ohne Zinsen", () => {
    const k = werte(KT_ID);
    expect(k.girocard).toBe("keine Girocard");
    expect(k.bargeldEinzahlen).toBe("nicht möglich");
    expect(k.applePay).toBe(false);
    expect(k.abhebungen).toBe("3");
    expect(k.kontofuehrung).toBe("0 €");
    expect(k.debitkarte).toBe("Mastercard, 2,50€");
    expect(k.zinsfreiAbStart).toBe("gut");
    expect(k.keinDispoAbStart).toBe("gut");
    expect(k.auslandAbheben).toBe("0 €");
    expect(k.auslandFremdAbheben).toBe("3 € + 1,5 %");
    expect(k.appAndroid).toBe("2,7 / 5");
    expect(k.appIos).toBe("3,8 / 5");
    expect(k.islamicKonto).toBe(true);
    expect(platzVon(KT_ID)).toBeGreaterThan(0);
  });

  it("die Liste: vorderste Konten des Vergleichs ohne die KT Bank, lückenlos, jedes mit Foto, alle ohne Zinsen und ohne Dispo ab Start", () => {
    const liste = alternativen();
    expect(liste.length).toBe(N);
    expect(N).toBeGreaterThanOrEqual(5);
    expect(N).toBeLessThanOrEqual(7);
    expect(liste.map((x) => x.datenId)).toEqual(giroReihe.filter((a) => a.id !== KT_ID).slice(0, N).map((a) => a.id));
    expect(liste.map((x) => x.datenId)).not.toContain(KT_ID);
    for (const x of liste) {
      expect(x.foto, x.id).not.toBeNull();
      expect(werte(x.datenId).zinsfreiAbStart, x.id).toBe("gut");
      expect(werte(x.datenId).keinDispoAbStart, x.id).toBe("gut");
    }
  });

  it("„Anders als bei der KT Bank“: jeder Punkt steht in den Daten, höchstens drei, höchstens 240 Zeichen", () => {
    for (const x of alternativen()) {
      const t = nbsp(andersAlsKt(x.datenId));
      expect(t, x.id).not.toBeNull();
      expect(t.length, t).toBeLessThanOrEqual(240);
      const w = werte(x.datenId);
      if (/Girocard/.test(t)) expect(String(w.girocard), x.id).toMatch(/^\d/);
      if (/Bargeld einzahlen/.test(t)) expect(w.bargeldEinzahlen, x.id).not.toBe("nicht möglich");
      if (/Abheben ohne Grenze/.test(t)) expect(w.abhebungen, x.id).toBe("Unbegrenzt");
      if (/Apple Pay und Google Pay/.test(t)) expect(w.applePay, x.id).toBe(true);
      if (/Debitkarte für 0 €/.test(t)) expect(String(w.debitkarte), x.id).toMatch(/,\s*0\s?€$/);
      if (/im Ausland kostenloses/.test(t)) for (const f of ["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"]) expect(String(w[f]), x.id).toMatch(/^0\s*[€%]$/);
      expect(t.split(", ").length, t).toBeLessThanOrEqual(4);
    }
  });
});

describe("/blog/kt-bank-alternative", () => {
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
      <MemoryRouter initialEntries={[PFAD]}>
        <KtBankAlternative />
      </MemoryRouter>,
    ).container;
  const NAMEN = alternativen().map((x) => x.name);

  it("P1 bis P4: H1 wortgleich Karte E1 mit echtem N, 2026, Title-Tag unter 60 Zeichen mit dem Hauptwort vorn, Meta 150 bis 160, Adresse ohne Jahreszahl", () => {
    const c = zeige();
    expect(TITEL).toBe(`${N} beste KT Bank Alternativen für Muslime, die ich in 2026 verglichen und gerankt habe`);
    expect(TITEL).not.toMatch(/getestet/);
    expect(TITLE_TAG).toBe(`KT Bank Alternative 2026: ${N} beste Konten für Muslime`);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(norm(TITLE_TAG).startsWith("kt bank alternative")).toBe(true);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(norm(META).startsWith("kt bank alternative")).toBe(true);
    expect(PFAD).toBe("/blog/kt-bank-alternative");
    expect(PFAD).not.toMatch(/\d/);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
  });

  it("P7 bis P9: Pfad „Blog / Bankkonto / Titel“, Autorzeile mit Datum, Titelbild der Konto-Alternativen", () => {
    const c = zeige();
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Bankkonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Bankkonto");
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 05\.12\.2026.*Aktualisiert 05\.12\.2026/);
    expect(VEROEFFENTLICHT.iso).toMatch(/^2026-12-05/);
    expect(AKTUALISIERT.iso).toMatch(/^2026-12-05/);
    // P10: Teilen mit LinkedIn, WhatsApp, Facebook, Link kopieren, kein X
    const hrefs = [...c.querySelectorAll('[data-vorlage="beitragskopf"] a')].map((a) => a.getAttribute("href") ?? "");
    expect(hrefs.some((h) => /linkedin\.com/.test(h))).toBe(true);
    expect(hrefs.some((h) => /whatsapp|wa\.me/.test(h))).toBe(true);
    expect(hrefs.some((h) => /facebook\.com/.test(h))).toBe(true);
    expect(hrefs.some((h) => /twitter\.com|x\.com/.test(h))).toBe(false);
    // P8 (Name als LinkedIn-Link, R1.12) liegt im gemeinsamen Kopf Base44Kopf und ist dort noch nicht gebaut; hier nicht geprüft.
    // SEO105: EIN Querformat-Bild aus einer Datei (KT Bank groß, darunter Alternativen), Teilen-Bild dasselbe
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.querySelector('[data-vorlage="titelbild-zahl"]')).toBeNull();
    expect(kopf.querySelector('[data-vorlage="titelbild-startseiten"]')).toBeNull();
    const bild = kopf.querySelector('[data-vorlage="titelbild-foto"]')!;
    expect(bild.getAttribute("src")).toBe("/bilder/blog/kt-bank-alternative/titelbild.jpg");
    expect(bild.getAttribute("src")).toBe(TITELBILD.alternativeKtBank.src);
    expect(bild.getAttribute("alt")).toMatch(/^KT Bank groß, darunter Alternativen/);
    expect(existsSync(path.join(process.cwd(), "public", bild.getAttribute("src")!))).toBe(true);
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe(`https://finanzmuslim.com${TITELBILD.alternativeKtBank.src}`);
  });

  it("Abschnittsfolge 2.6 (c): H2 in der Ordnung, jede H2 beginnt mit einem Satz, der sie allein beantwortet, mit Anbietername und Zahl (R7.8)", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")];
    expect(h2.map((h) => h.textContent)).toEqual([
      `Die ${N} KT Bank Alternativen auf einen Blick`,
      "Warum Leute von der KT Bank wechseln",
      "Welche KT Bank Alternative passt zu dir?",
      `Die ${N} besten Alternativen zur KT Bank`,
      "So habe ich verglichen",
      "Häufige Fragen zur KT Bank Alternative",
    ]);
    for (const h of h2.slice(0, 5)) {
      let n: Element | null = h.nextElementSibling;
      while (n && !n.querySelector("p") && n.tagName !== "P") n = n.nextElementSibling;
      const erster = nbsp((n!.tagName === "P" ? n! : n!.querySelector("p")!).textContent).split(/(?<=[.!?:])\s/)[0];
      expect(erster, h.textContent ?? "").toMatch(/KT Bank|Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|Ich habe/);
      expect(erster, h.textContent ?? "").toMatch(/\d/);
    }
    // FAQ: erste Antwort nennt die Marke und eine Zahl
    const erste = c.querySelector('[data-vorlage="fragen-offen"] h3')!;
    expect(erste.textContent).toContain("KT Bank");
    expect(nbsp(erste.nextElementSibling!.textContent)).toMatch(/Norisbank.*Platz 1 von \d+/);
    expect(c.querySelector("details")).toBeNull();
    expect(c.querySelector('[data-vorlage="autor-kasten"], [data-vorlage="autorkasten"]')).toBeNull();
  });

  it("Liste und Tabelle: die KT Bank nur in der ersten Zeile, die Alternativen mit Platz aus den Daten, mehr als zwei Merkmale, wischbar", () => {
    const c = zeige();
    const liste = [...c.querySelectorAll('ol[data-liste="nummeriert"] li')].map((l) => l.textContent);
    expect(liste).toEqual(NAMEN);
    const kopfNamen = [...c.querySelectorAll("table tbody tr")].map((r) => r.querySelector("th, td")!.textContent);
    expect(kopfNamen).toEqual(["KT BankPlatz " + platzVon(KT_ID), ...alternativen().map((x) => `${x.name}Platz ${platzVon(x.datenId)}`)]);
    expect(c.querySelector("table tbody tr [data-marke-zeile]")).toBeTruthy();
    expect([...c.querySelectorAll("article h3")].map((h) => h.textContent)).toEqual(NAMEN.map((n, i) => `${String(i + 1).padStart(2, "0")}. ${n}`));
    expect(c.querySelector("article#kt-bank")).toBeNull();
    const kopf = [...c.querySelectorAll("table thead th")].map((th) => th.textContent ?? "");
    expect(kopf.slice(1)).toEqual(["Kontoführung¹", "Karte¹", "Bargeld abheben", "Bargeld einzahlen", "Apple Pay, Google Pay"]);
    expect(c.querySelector("table")!.closest("figure")!.querySelector("div")!.className).toContain("overflow-x-auto");
    // Zellen aus den Daten
    const zeilen = [...c.querySelectorAll("table tbody tr")].map((r) => [...r.querySelectorAll("td")].map((td) => nbsp(td.textContent)));
    [KT_ID, ...alternativen().map((x) => x.datenId)].forEach((id, i) => {
      const w = werte(id);
      expect(zeilen[i].length).toBe(5);
      expect(zeilen[i][4], id).toBe(w.applePay === true ? "ja" : "nein");
      expect(zeilen[i][3].startsWith("nicht möglich"), id).toBe(w.bargeldEinzahlen === "nicht möglich");
      expect(zeilen[i][0].startsWith("0 €"), id).toBe(String(w.kontofuehrung).startsWith("0"));
    });
    // Einzahl gleich Mehrzahl: ein Wort durchgängig „Konto“, nie „Girokonto“ im Text
    expect(nbsp(c.querySelector('[data-vorlage="beitragstext"]')!.textContent)).not.toMatch(/Girokont/);
  });

  it("Einträge: Foto, „Am besten für“, drei Punkte, Kosten, Platz aus den Daten, Absatz „Anders als bei der KT Bank“, kein Halal-Urteil an einer Bank", () => {
    const c = zeige();
    const artikel = [...c.querySelectorAll("article")];
    expect(artikel.length).toBe(N);
    for (const a of artikel) {
      const t = nbsp(a.textContent);
      expect(a.querySelector("img"), a.id).toBeTruthy();
      expect(t).toMatch(/Am besten für:/);
      expect(t).toMatch(/Kosten:/);
      expect(a.querySelectorAll("ul li").length).toBe(3);
      expect(t).toMatch(/liegt in unserem Vergleich auf Platz \d+ von \d+\./);
      expect(t).toContain("anders als bei der KT Bank");
      expect(t).not.toMatch(/halal|haram|scharia|shariah|islamisch/i);
    }
    alternativen().forEach((x, i) => expect(nbsp(artikel[i].textContent), x.id).toContain(`Platz ${platzVon(x.datenId)} von ${giroAnzahl}`));
    expect(c.querySelectorAll("article figcaption").length).toBe(0);
  });

  it("nur die KT Bank heißt „islamische Bank“, nie ein Konto der Liste; keine Aussage „ist halal“ über eine Bank", () => {
    const c = zeige();
    for (const absatz of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li, [data-vorlage="fragen-offen"] h3')) {
      const t = absatz.textContent ?? "";
      if (!/islamisch(?:e|en|er) Bank/.test(t)) continue;
      const rest = t.replace(/die KT Bank/g, "").replace(/KT Bank/g, "");
      expect(rest, t).not.toMatch(/Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|meine Bank|Sparkasse/);
    }
    expect(c.querySelector("article#norisbank")!.textContent).not.toMatch(/islamisch/i);
    expect(nbsp(c.textContent)).not.toMatch(/\bist halal\b|\bist haram\b|Fatwa:/);
  });

  it("Die Frage zur normalen Bank: nur die belegte Position von Sheikh Ibrahim Hourani, kein eigenes Urteil, kein „halal“ und „haram“", () => {
    const c = zeige();
    const frage = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => /normalen Bank erlaubt/.test(h.textContent ?? ""))!;
    expect(frage).toBeTruthy();
    const antwort = nbsp(frage.nextElementSibling!.textContent);
    expect(antwort).toContain("Sheikh Ibrahim Hourani sagt im ilmCast");
    expect(antwort).toContain("Das beantwortet ein Gelehrter, nicht dieser Beitrag.");
    expect(antwort).not.toMatch(/halal|haram|erlaubt|verboten|Sünde|makruh/i);
  });

  it("Aufrufe: Top 3 nach dem Einstieg, Selbsttest unter der Tabelle, Nr. 1 nach der Liste, ein Satz in der Mitte, danach nichts; Karte rechts und Schluss zur Nr. 1", () => {
    const c = zeige();
    const erste = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(erste.querySelector("strong")!.textContent).toBe("Willst du gleich die Top 3 Bankkonten für Muslime sehen? Zu den Top 3 →");
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(bloecke[0].textContent).toContain(`Die besten 3 Konten für Muslime aus ${giroAnzahl}`);
    expect(bloecke[0].querySelector('a[href="/vorlagen/girokonto-bonus"]')!.textContent).toBe("Zeig mir den Vergleich");
    expect(bloecke[1].textContent).toContain(selbsttestTitel("konto", giroAnzahl));
    expect(bloecke[1].querySelector('a[href="/check?art=konto"]')!.textContent).toBe(SELBSTTEST_TEXT);
    expect(bloecke[2].textContent).toContain(`Platz 1 von ${giroAnzahl} Konten: ${giroReihe[0].name}`);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    // R1.41: zwischen zwei Blöcken eine H2
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (let i = 0; i < bloecke.length - 1; i++) expect([...text.querySelectorAll("h2")].some((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1]))).toBe(true);
    // Genau ein Block vor der ersten H2 (Block 1), P25: nach Block 3 weder Block noch Satz-Aufruf
    expect([...text.querySelectorAll('[data-vorlage="aufruf-block"]')].filter((b) => !folgt(text.querySelector("h2")!, b)).length).toBe(1);
    expect([...text.querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    const saetze = [...text.querySelectorAll('[data-vorlage="aufruf-satz"]')];
    expect(saetze.length).toBe(1);
    expect(saetze[0].textContent).toBe(`Willst du alle ${giroAnzahl} Konten nebeneinander sehen? ${ANKER_BANKKONTO} →`);
    expect(folgt(c.querySelector(`article#${alternativen()[0].id}`)!, saetze[0])).toBe(true);
    expect(folgt(saetze[0], c.querySelector(`article#${alternativen()[N - 1].id}`)!)).toBe(true);
    // Knopftexte höchstens vier Wörter
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    for (const k of [c.querySelector('[data-vorlage="aufruf-rechts"] a')!, c.querySelector('[data-vorlage="schluss-aufruf"] a')!]) {
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("href")).toBe(giroReihe[0].link);
    }
    expect(c.querySelector('[data-vorlage="aufruf-rechts"]')!.className).toContain("sticky");
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
    expect(nbsp(c.textContent)).not.toMatch(/bevorzugte Quelle|unsere Nummer 1|Unsere Nr\. 1|Öffnet unseren|\(kostenlos\)|Werbung/);
    // jeder /out/-Link ist ein Partnerlink
    for (const a of c.querySelectorAll('a[href^="/out/"]')) expect(a.getAttribute("rel")).toBe("sponsored nofollow");
  });

  it("Text: kein Gedankenstrich, kein „du solltest“, kein „getestet“, kein Prüf-Jargon, jeder Absatz höchstens 240 Zeichen, die Zahlen stimmen mit dem Vergleich", () => {
    const c = zeige();
    const text = nbsp(c.querySelector('[data-vorlage="beitragstext"]')!.textContent);
    expect(text).not.toMatch(/ [–—] |[–—]/);
    expect(text).not.toMatch(/du solltest|das beste für dich|der beste ETF|getestet|\bBeleg|belegt|bestätigt|Polster/i);
    const zuLang: string[] = [];
    for (const e of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li, [data-vorlage="fragen-offen"] p')) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = nbsp(e.textContent).trim();
      if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 50)}`);
    }
    expect(zuLang).toEqual([]);
    expect(text).toContain(`Die KT Bank liegt in unserem Vergleich auf Platz ${platzVon(KT_ID)} von ${giroAnzahl}.`);
    expect(text).toContain(`${N} Bankkonten aus unserem Vergleich mit ${giroAnzahl} Konten`);
    // jede Zahl der KT Bank in „Warum Leute wechseln“ steht in den Daten
    const warum = nbsp(c.querySelector("h2#warum-wechseln")!.closest("section")!.textContent);
    expect(warum).toContain("Bargeld einzahlen geht nicht");
    expect(warum).toContain("Eine Girocard gibt es nicht");
    expect(warum).toContain("Apple Pay und Google Pay fehlen");
    expect(warum).toContain("Abheben ist 3 Mal im Monat kostenlos, in Fremdwährung kostet es 3 € plus 1,5 %.");
    // SEO106 K-Korr3: keine veralteten App-Sterne, Zinsen auf das Konto bezogen, Ethikrat im Wortlaut der Bank
    expect(warum).not.toMatch(/Sternen/);
    expect(warum).toContain("Beim Konto der KT Bank gibt es laut Bank keine Zinsen und keinen Dispo");
    expect(warum).toContain("Laut Bank überprüft und überwacht ihr Ethikrat aus Islamgelehrten");
    expect(warum).not.toMatch(/ihre Produkte von einem Ethikrat/);
    expect(warum).not.toMatch(/kannst du bleiben|behalten/);
  });

  it("Schema: ein @graph, BlogPosting.headline gleich H1, ItemList als Rangliste in der Reihenfolge, FAQPage gleich den sichtbaren Fragen, BreadcrumbList „Blog“", () => {
    const c = zeige();
    const skripte = [...document.head.querySelectorAll('script[type="application/ld+json"]')];
    expect(skripte.length).toBe(1);
    const knoten = skripte.flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((x) => x["@graph"] ?? [x]);
    });
    const typ = (t: string) => knoten.find((x) => x["@type"] === t);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(typ("BlogPosting").dateModified).toBe(AKTUALISIERT.iso);
    expect(typ("ItemList").itemListElement.map((e: { name: string }) => e.name)).toEqual(NAMEN);
    expect(typ("ItemList").itemListOrder).toMatch(/Ascending/);
    const sichtbar = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(typ("FAQPage").mainEntity.map((q: { name: string }) => q.name)).toEqual(sichtbar);
    expect(sichtbar.length).toBe(8);
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
  });

  it("Nebenwörter: 12 bis 20, jedes an seinem Platz (wie das Tor), Ahrefs-Wörter mit Volumen, jedes nennt die KT Bank", () => {
    const c = zeige();
    expect(BOX.length).toBeGreaterThanOrEqual(12);
    expect(BOX.length).toBeLessThanOrEqual(20);
    expect(new Set(BOX.map((b) => b.wort)).size).toBe(BOX.length);
    const h2 = [...c.querySelectorAll("h2")].map((h) => norm(h.textContent ?? ""));
    const h3 = [...c.querySelectorAll("h3")].map((h) => norm(h.textContent ?? ""));
    const faq = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => norm(h.textContent ?? ""));
    const tabellen = norm([...c.querySelectorAll("table")].map((t) => t.textContent).join(" "));
    const alles = norm(c.textContent ?? "");
    for (const b of BOX) {
      const orte = { h2, h3, faq } as Record<string, string[]>;
      // Jedes Wort des Nebenworts steht an seinem Platz (die Wörter müssen nicht nebeneinander stehen, wie bei den anderen Beiträgen die Karte, sondern im Abschnitt).
      const woerter = norm(b.wort).split(" ");
      const ort = b.platz in orte ? orte[b.platz] : b.platz === "tabelle" ? [tabellen] : [alles];
      expect(
        ort.some((t) => woerter.every((x) => t.includes(x))),
        `${b.wort} fehlt in ${b.platz}`,
      ).toBe(true);
      expect(norm(b.wort)).toMatch(/kt bank/);
      expect(alles, b.wort).toContain(norm(b.wortlaut).split(" ").slice(0, 3).join(" "));
      if (b.quelle === "ahrefs") expect(b.volumen).toBeGreaterThanOrEqual(0);
    }
  });

  it("Links: ein Link auf die Money Page mit dem Ankertext, Schwesterseiten und das Muster verlinkt, alle Ziele stehen in den Routen, kein Link auf die eigene Adresse", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    expect(text.querySelector('a[href="/vergleich/girokonto"]')).toBeTruthy();
    for (const a of text.querySelectorAll('a[href="/vergleich/girokonto"]')) {
      if (a.closest('[data-vorlage="aufruf-block"]')) continue;
      expect(["Zu den Top 3 →", ANKER_BANKKONTO, `${ANKER_BANKKONTO} →`]).toContain(a.textContent);
    }
    for (const ziel of ["/blog/bestes-bankkonto-fuer-muslime", "/blog/revolut-alternative", "/blog/n26-alternative", "/blog/sparkasse-alternative", "/blog/zinsen-im-islam"]) {
      expect(text.querySelector(`a[href="${ziel}"]`), ziel).toBeTruthy();
    }
    expect(text.querySelector(`a[href="${PFAD}"]`)).toBeNull();
    // vor dem ersten Partnerlink keine Links auf Beiträge
    const html = text.innerHTML;
    const hrefs = [...html.matchAll(/href="([^"#][^"]*)"/g)].map((m) => ({ pos: m.index ?? 0, url: m[1] }));
    const ersteOut = hrefs.find((h) => h.url.startsWith("/out/"))!;
    for (const h of hrefs.filter((x) => x.pos < ersteOut.pos)) expect(h.url, h.url).not.toMatch(/^\/(blog\/|wissen|vorlagen(?!\/girokonto-bonus$)|freebies|gratis|guides)/);
  });
});
