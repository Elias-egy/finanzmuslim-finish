import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IslamischeBankDeutschland, { H, KONTEN_IDS, KT_QUELLE, META, NORMALE_IDS, TITEL, TITLE_TAG, unterschiede } from "./IslamischeBankDeutschland";
import { existsSync, readFileSync } from "fs";
import path from "path";
import { giroAnzahl, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { KONTOPREISE } from "@/data/kontopreise";
import { findPartnerLink } from "@/data/partnerLinks";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { norisMitBedingung } from "@/data/norisbankBedingung";
import { zinsHinweis } from "@/data/zinsHinweise";
import { EINZAHLEN_KURZ, KT_ABHEBEN_ZELLE, KT_EINZIGE_QUELLE, KT_FILIAL_STAEDTE, KT_KARTE_ZELLE, zinsKurz } from "./bankDaten";

const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../../public", src.replace(/^\//, "")));
const nb = (s: string | null | undefined) => (s ?? "").replace(/\u00a0/g, " ");
const NAMEN = ["KT Bank", "Norisbank", "BBBank", "Consorsbank", "Trade Republic", "DKB", "Revolut"];
const NORMALE_NAMEN = NAMEN.slice(1);
const ANDERE_BANKEN = /Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse|meine Bank|Haspa/;
const werte = (id: string) => girokontoAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;
/** Alle Pfade, die App.tsx als Route kennt (wie der alte Test der KT-Alternative: kein Link ins Leere). */
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));

/**
 * SEO106 B4a (05.12.2026), nachgezogen in B5 (Prüfung 9, M1 bis M3, S1, S2, S4, S5): /blog/islamische-bank-deutschland nach Top-Level-Plan v3 Zeile B2.
 * Hauptwort vorn, Antwort im ersten Absatz, KI-Fragen wörtlich als H2, echte Tabelle mit Zinsen laut Anbieter, N26, Revolut und Sparkasse als Abschnitte,
 * nur die KT Bank heißt „islamische Bank“ (Elias SEO100-06), keine Bauart „KT Bank und 6 weitere“ (SEO102-02), kein Gelehrter, keine Finanzierung,
 * keine BaFin-Meldung, Norisbank ohne Bedingung. Die von Hand geschriebenen Werte werden gegen die Daten geprüft, damit sie nicht still veralten.
 */
describe("/blog/islamische-bank-deutschland", () => {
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
      <MemoryRouter initialEntries={["/blog/islamische-bank-deutschland"]}>
        <IslamischeBankDeutschland />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Titel: Title und H1 beginnen wortgleich mit dem Hauptwort, H1 nennt nur die eine islamische Bank, Title unter 60, eine H1, Meta 150 bis 160", () => {
    const c = zeige();
    expect(TITLE_TAG.startsWith("Islamische Bank Deutschland")).toBe(true);
    expect(TITEL.startsWith("Islamische Bank Deutschland")).toBe(true);
    expect(META.startsWith("Islamische Bank Deutschland")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(TITEL).toBe("Islamische Bank Deutschland: Es gibt nur eine, die KT Bank");
    for (const t of [TITEL, TITLE_TAG]) {
      expect(t, t).not.toMatch(ANDERE_BANKEN);
      expect(t, t).not.toMatch(/\d+ (weitere|andere|normale)?\s?(Konten|Banken)|Konten|Guthabenzinsen/);
    }
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Bankkonto / ${TITEL}`);
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
  });

  it("Antwort zuerst: der erste Absatz nennt die islamische Bank mit Namen, Zahl und Links auf die Angaben der Bank; danach die Top 3 mit Knopf", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    expect(erste.textContent).toMatch(/islamische Bank/);
    expect(erste.textContent).toMatch(/KT Bank/);
    expect(erste.textContent).toContain(String(giroAnzahl));
    expect(nb(erste.textContent)).not.toMatch(ANDERE_BANKEN);
    const links = [...erste.querySelectorAll("a")];
    expect(links.map((a) => a.getAttribute("href"))).toEqual([KT_QUELLE, KT_EINZIGE_QUELLE]);
    for (const a of links) expect(a.getAttribute("rel")).toBe("noopener noreferrer");
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    // der Block folgt direkt auf den Einstieg, vor der ersten H2
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(folgt(bloecke[0], c.querySelector(`#${H.gibtEs.id}`)!)).toBe(true);
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zeig mir den Vergleich");
    const namen = [...bloecke[0].querySelectorAll("ol img, ol [title]")].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "").join(" | ");
    for (const a of giroTop3) expect(namen).toContain(a.name);
    expect(bloecke[1].querySelector('a[href="/check?art=konto"]')!.textContent).toBe(SELBSTTEST_TEXT);
    expect(bloecke[1].textContent).toContain(selbsttestTitel("konto", giroAnzahl));
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
  });

  it("KI-Fragen wörtlich als H2 mit „?“, der erste Satz darunter unter 300 Zeichen; Nebenwörter als Zwischentitel und Fragen", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([
      "Gibt es in Deutschland eine islamische Bank?",
      "Das Konto der KT Bank",
      "Welche Bank ist halal in Deutschland?",
      "Welches Girokonto ist für Muslime am besten?",
      `${NORMALE_NAMEN.length} normale Konten ohne Guthabenzinsen laut Anbieter`,
      "Ist N26 halal?",
      "N26 Alternative: Konten ohne Guthabenzinsen",
      "Revolut Alternative: Konten ohne Guthabenzinsen",
      "Ich bin bei der Sparkasse. Ist mein Konto haram und wie mache ich es halal?",
      "Sparkasse Alternative",
      "So haben wir verglichen",
      "Häufige Fragen",
    ]);
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      const satz = nb(p.textContent).split(/(?<=[.!?:])\s+/)[0];
      expect(satz.length, satz).toBeLessThan(300);
      // Prüfung 9 S2: die Antwort beginnt mit einer Tatsache, nicht mit einem Satz über den eigenen Text
      expect(satz, satz).not.toMatch(/^Ein Urteil/);
    }
    const h3 = [...c.querySelectorAll("section > h3, h3[id]")].map((h) => h.textContent);
    for (const t of ["Islamic Banking in Deutschland", "Muslimische Bank: nur für Muslime?", "Zinsfreie Bank"]) expect(h3).toContain(t);
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    for (const f of ["Gibt es eine islamische Bank in Frankfurt?", "Gibt es eine islamische Bank in Köln?", "Gibt es mehrere islamische Banken in Deutschland?"]) {
      expect(fragen).toContain(f);
    }
    // Prüfung 9 S2: „Ein Urteil … fälle ich hier nicht“ höchstens einmal auf der Seite
    expect((nb(c.textContent).match(/Ein Urteil[^.]*fälle ich hier nicht/g) ?? []).length).toBeLessThanOrEqual(1);
  });

  it("nur die KT Bank heißt „islamische Bank“: keine normale Bank unter einer Überschrift mit „islamische Bank“, nicht in Text, Tabelle, Bildern und Schema", () => {
    const c = zeige();
    // Jede Zwischenüberschrift mit „islamische Bank“ und alles bis zur nächsten Überschrift gleicher oder höherer Stufe nennt keine andere Bank
    // (die H1 steht über der ganzen Seite; für sie gilt der Titel-Test oben: sie selbst nennt keine andere Bank).
    const alle = [...c.querySelectorAll("*")];
    const stufe = (e: Element) => (/^H[1-4]$/.test(e.tagName) ? Number(e.tagName[1]) : 0);
    for (const h of c.querySelectorAll("h1, h2, h3, h4")) {
      if (!/islamisch\w* Bank/i.test(h.textContent ?? "")) continue;
      if (h.tagName === "H1") {
        expect(nb(h.textContent)).not.toMatch(ANDERE_BANKEN);
        continue;
      }
      expect(nb(h.textContent), "Überschrift").not.toMatch(ANDERE_BANKEN);
      const l = stufe(h);
      const teile: string[] = [];
      for (const e of alle.slice(alle.indexOf(h) + 1)) {
        const s = stufe(e);
        if (s > 0 && s <= l) break;
        if (/^(P|LI|TD|TH)$/.test(e.tagName)) teile.push(nb(e.textContent));
      }
      expect(teile.join(" "), `unter „${h.textContent}“`).not.toMatch(ANDERE_BANKEN);
    }
    for (const e of c.querySelectorAll("p, li, td, th, figcaption")) {
      const t = nb(e.textContent);
      if (!/islamisch\w* Bank|Bank, die sich islamisch/i.test(t) || e.querySelector("p, li")) continue;
      if (e.closest("table")) throw new Error(`Tabelle nennt eine islamische Bank: ${t}`);
      expect(t, t).not.toMatch(ANDERE_BANKEN);
    }
    for (const img of c.querySelectorAll("img")) {
      if (/islamisch/i.test(img.getAttribute("alt") ?? "")) expect(img.getAttribute("alt")).toMatch(/KT Bank/);
    }
    // die normalen Konten stehen unter ihrer eigenen Überschrift, die KT Bank nicht darunter
    const liste = c.querySelector(`#${H.liste.id}`)!.closest("section")!;
    expect([...liste.querySelectorAll("article")].map((a) => a.id)).not.toContain("kt-bank");
    expect(nb(liste.querySelector("p")!.textContent)).toMatch(/^Diese \d+ Banken sind keine islamischen Banken\./);
    for (const id of ["norisbank", "bbbank", "consorsbank", "trade-republic", "dkb", "revolut"]) expect(c.querySelector(`article#${id}`)!.textContent).not.toMatch(/islamisch/i);
  });

  it("Tabelle: echte HTML-Tabelle, wischbar, sieben Konten, Zinsen laut Anbieter nur, wo die Daten „gut“ führen, KT Bank wie die Bank (Karte, Abheben)", () => {
    const c = zeige();
    const tabelle = c.querySelector(`#${H.tabelle.id}`)!.nextElementSibling!.querySelector("table")!;
    const kopf = [...tabelle.querySelectorAll("thead th")].map((th) => th.textContent ?? "");
    expect(kopf.slice(1)).toEqual(["Kontoführung¹", "Karte¹", "Bargeld abheben", "Bargeld einzahlen", "Zinsen laut Anbieter"]);
    expect(tabelle.closest("figure")!.querySelector("div")!.className).toContain("overflow-x-auto");
    expect([...tabelle.querySelectorAll("tbody tr")].map((r) => r.querySelector("th, td")!.textContent)).toEqual(NAMEN);
    const zeilen = [...tabelle.querySelectorAll("tbody tr")].map((r) => [...r.querySelectorAll("td")].map((td) => nb(td.textContent)));
    KONTEN_IDS.forEach((id, i) => {
      const w = werte(id);
      expect(w.zinsfreiAbStart, id).toBe("gut");
      expect(zeilen[i][4], id).toBe(zinsKurz(id));
      expect(zeilen[i][3].startsWith("nicht möglich"), id).toBe(w.bargeldEinzahlen === "nicht möglich");
      expect(zeilen[i][0].startsWith("0 €"), id).toBe(String(w.kontofuehrung).startsWith("0"));
      if (id !== "kt-bank-girokonto") {
        expect(zeilen[i][2].startsWith(w.abhebungen === "Unbegrenzt" ? "unbegrenzt" : String(w.abhebungen).replace(/ \(.*$/, "")), id).toBe(true);
        expect(zeilen[i][1].includes("Girocard"), id).toBe(/^\d/.test(String(w.girocard)));
      }
    });
    // KT Bank (Prüfung 9 M3): Karte und Abheben wie die Mastercard-Seite der Bank; die Daten führen die Plastikkarte mit 2,50 € im Monat (30 € im Jahr) und 3 Abhebungen
    expect(zeilen[0][1]).toBe(nb(KT_KARTE_ZELLE));
    expect(zeilen[0][2]).toBe(nb(KT_ABHEBEN_ZELLE));
    expect(werte("kt-bank-girokonto").debitkarte).toBe("Mastercard, 2,50€");
    expect(werte("kt-bank-girokonto").abhebungen).toBe("3");
    expect(KT_KARTE_ZELLE).toContain("2,50 €");
    expect(KT_ABHEBEN_ZELLE.startsWith("3 ")).toBe(true);
    // Trade Republic: Zinsen nur nach eigenem Einschalten, nie „keine“
    expect(zeilen[NAMEN.indexOf("Trade Republic")][4]).toBe("nur, wenn du sie einschaltest");
    expect(zeilen[1][0]).toBe("0 €");
    for (const [id, kurz] of Object.entries(EINZAHLEN_KURZ)) {
      const w = girokontoAnzeige.find((a) => a.id === id)?.werte;
      if (w) expect(/^nicht möglich/.test(kurz), id).toBe(w.bargeldEinzahlen === "nicht möglich");
    }
  });

  it("Einträge: die von Hand geschriebenen Punkte und Kosten stimmen mit den Daten (Prüfung 9 S5 b)", () => {
    const c = zeige();
    for (const id of NORMALE_IDS) {
      const k = KONTEN_IDS.indexOf(id);
      const art = c.querySelectorAll("article[data-vorlage='eintrag']")[k - 1]!;
      const w = werte(id);
      const t = nb(art.textContent);
      const punkte = [...art.querySelectorAll("li")].map((li) => nb(li.textContent));
      for (const p of punkte) {
        if (/^Girocard und \w+ Debitkarte kosten 0 €/.test(p)) {
          expect(String(w.girocard), id).toMatch(/^0\s?€/);
          expect(String(w.debitkarte), id).toMatch(/,\s*0\s?€$/);
        }
        if (/Debitkarte für 0 €/.test(p) || /Debitkarte 0 €/.test(p)) expect(String(w.debitkarte), id).toMatch(/,\s*0\s?€$/);
        if (/keine Girocard/.test(p)) expect(String(w.girocard), id).not.toMatch(/^\d/);
        if (/Girocard 0,99 €/.test(p)) expect(String(w.girocard), id).toMatch(/^0,99/);
        if (/Bargeld abheben ohne Grenze/.test(p)) expect(w.abhebungen, id).toBe("Unbegrenzt");
        if (/^5 kostenlose Abhebungen im Monat, bis 200 €$/.test(p)) expect(w.abhebungen, id).toBe("5 (max. 200€)");
        if (/^Apple Pay oder Google Pay/.test(p)) expect(w.applePay, id).toBe(true);
        if (/im Ausland kosten Abheben und Bezahlen nichts/.test(p)) {
          for (const f of ["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"]) expect(String(w[f]), `${id} ${f}`).toMatch(/^0\s*[€%]$/);
        }
        if (/Bargeld einzahlen nicht möglich/.test(p)) expect(w.bargeldEinzahlen, id).toBe("nicht möglich");
      }
      const kosten = /Kosten: (.*)$/.exec(t)![1];
      const preis = KONTOPREISE[id];
      if (preis.grundpreis === 0) expect(kosten, id).toMatch(/^0 € im Monat, ohne Bedingung/);
      else {
        expect(kosten, id).toContain(`andernfalls ${String(preis.grundpreis).replace(".", ",")}`);
        for (const z of preis.bedingung!.match(/\d[\d.]*/g)!) expect(kosten, `${id} ${z}`).toContain(z);
      }
    }
    // „Welches Girokonto“: die Altersgrenzen stehen wie in den Daten
    const giro = nb(c.querySelector(`#${H.girokonto.id}`)!.closest("section")!.textContent);
    expect(giro).toContain(`Consorsbank unter ${/unter (\d+)/.exec(KONTOPREISE["consorsbank-girokonto"].bedingung!)![1]} kostenlos`);
    expect(giro).toContain(`DKB unter ${/unter (\d+)/.exec(KONTOPREISE["dkb-girokonto"].bedingung!)![1]}.`);
    expect(giro).not.toMatch(/bis unter/);
  });

  it("KT Bank: eigene Überschrift, Platz ohne Begründung, Karte, Abheben und Filialen wie die Bank (Prüfung 9 M2, M3)", () => {
    const c = zeige();
    const kt = c.querySelector(`#${H.ktKonto.id}`)!.closest("section")!;
    const t = nb(kt.textContent);
    const platz = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(t).toContain(`Die KT Bank liegt in unserem Vergleich auf Platz ${platz} von ${giroAnzahl}.`);
    expect(t).not.toMatch(/vor allem weil|weil Bargeld/);
    expect(t).toContain("Minus: kein Apple Pay, Bargeld einzahlen geht nicht.");
    expect(t).toContain("Mastercard virtuell 0 €, als Plastikkarte 30 € im Jahr");
    expect(t).toContain("Euro kostenlos abheben mit der Plastikkarte");
    expect(t).not.toMatch(/Mastercard 30 € im Jahr|die Karte kostet 30 €/i);
    expect(kt.querySelector('a[href="https://www.kt-bank.de/privatkunden/konten-karten/mastercard/"]')).not.toBeNull();
    // Filialen der KT Bank stehen wie in der FAQ der Bank; die Daten führen sie seit B5 (Beleg in GIRO_QUELLEN)
    expect(werte("kt-bank-girokonto").filialen).toBe(true);
    const gibtEs = nb(c.querySelector(`#${H.gibtEs.id}`)!.closest("section")!.textContent);
    for (const s of KT_FILIAL_STAEDTE) expect(gibtEs).toContain(s);
    // Bargeld einzahlen in der Filiale nur bei der BBBank, die KT Bank nimmt Geld nur per Überweisung (FAQ Girokonto)
    const alt = nb(c.querySelector(`#${H.sparkasseAlt.id}`)!.closest("section")!.textContent);
    expect(alt).toContain("Filialen wie die Sparkasse haben die KT Bank und die BBBank*.");
    expect(alt).toContain("Bargeld zahlst du kostenlos in den Filialen der BBBank* ein, bei der KT Bank geht das nicht.");
    expect(nb(c.textContent)).not.toMatch(/Die Karte kostet 30 € im Jahr/);
  });

  it("N26, Revolut, Sparkasse als Abschnitte: Sätze aus den Daten, Partnerlinks in der vorhandenen Bauart, keine Dreierreihe in den Unterschieden", () => {
    const c = zeige();
    const n26 = c.querySelector(`#${H.n26.id}`)!.closest("section")!;
    const n26Daten = girokontoAnzeige.find((a) => a.id === "n26-standard")!;
    expect(nb(n26.textContent)).toContain(zinsHinweis("girokonto", n26Daten)!);
    expect(nb(n26.querySelector("p")!.textContent).startsWith("N26*:")).toBe(true);
    const n26Link = n26.querySelector('a[rel="sponsored nofollow"]')!;
    expect(n26Link.getAttribute("href")).toBe(n26Daten.link);
    expect(n26Link.textContent).toBe("N26*");
    for (const id of [H.n26Alt.id, H.revolutAlt.id]) {
      const s = c.querySelector(`#${id}`)!.closest("section")!;
      const punkte = [...s.querySelectorAll("li")];
      expect(punkte.length).toBe(3);
      for (const li of punkte) expect(li.querySelector('a[rel="sponsored nofollow"]'), li.textContent ?? "").not.toBeNull();
    }
    for (const id of KONTEN_IDS) expect(unterschiede("revolut-standard", "Revolut", id).length).toBeLessThanOrEqual(2);
    const spk = c.querySelector(`#${H.sparkasse.id}`)!.closest("section")!;
    expect(nb(spk.textContent)).toContain("Hamburger Sparkasse");
    expect(nb(spk.textContent)).toContain("Überziehungssperre");
    expect(nb(spk.textContent)).not.toMatch(/Hourani|Gelehrt|kündigen/);
    const alt = c.querySelector(`#${H.sparkasseAlt.id}`)!.closest("section")!;
    expect(nb(alt.textContent)).toContain("Der HaspaJoker kostet 9,95 € im Monat.");
  });

  it("Regeln: kein Gelehrter, keine Finanzierung, keine BaFin-Meldung, kein Ethikrat, keine gestrichenen Aufrufe, kein Gedankenstrich, kein Prüf-Jargon", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Gelehrt|Hourani|Sheikh|Fatwa|Ethikrat|Islamgelehrt/);
    expect(t).not.toMatch(/Finanzierung|Immobilie|Kredit ohne|Murabaha|Festgeld|Goldkonto/);
    expect(t).not.toMatch(/Bußgeld|Geldwäsche|Mängel|Sonderbeauftragt/);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt|Erfahrung/);
    expect(t).not.toMatch(/[–—]/);
    expect(t).not.toMatch(/Konten ohne Zinsen|Konto ohne Zinsen/);
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/du solltest|das beste für dich|der beste ETF|getestet|\bBeleg|belegt|bestätigt|Polster/i);
    expect(TITLE_TAG.replace(/ \| finanzmuslim$/, "").endsWith("für Muslime")).toBe(false);
    // Norisbank: 0 € ohne Bedingung (Prüfung 8 M1), kein Satz mit Bedingung
    const saetze = [...c.querySelectorAll("p, li, td, th, h2, h3")].flatMap((e) => nb(e.textContent).split(/(?<=[.!?])\s+/));
    expect(saetze.filter(norisMitBedingung)).toEqual([]);
    expect(t).toContain("Die Norisbank kostet 0 € im Monat, egal wie viel Geld eingeht und wie alt du bist.");
  });

  it("Einträge: Liste der sechs normalen Konten, Fotos und Platz aus den Daten, Partnerlink mit Sternchen, wo die Daten einen haben (Prüfung 9 S1)", () => {
    const c = zeige();
    expect([...c.querySelectorAll('ol[data-liste="nummeriert"] li')].map((l) => l.textContent)).toEqual(NORMALE_NAMEN);
    expect([...c.querySelectorAll("article h3")].map((h) => h.textContent)).toEqual(NORMALE_NAMEN.map((n, i) => `${String(i + 1).padStart(2, "0")}. ${n}`));
    // die sechs stehen in der Reihenfolge des Vergleichs, Platz 1 bis 6
    expect(NORMALE_IDS).toEqual(giroReihe.filter((a) => NORMALE_IDS.includes(a.id)).map((a) => a.id));
    NORMALE_IDS.forEach((id, i) => {
      const platz = giroReihe.findIndex((a) => a.id === id) + 1;
      const art = c.querySelectorAll("article[data-vorlage='eintrag']")[i];
      expect(nb(art.textContent), id).toContain(`liegt in unserem Vergleich auf Platz ${platz} von ${giroAnzahl}`);
      const erster = art.querySelector("p")!;
      const link = girokontoAnzeige.find((a) => a.id === id)!.link;
      if (link) {
        const a = erster.querySelector('a[rel="sponsored nofollow"]')!;
        expect(a, id).not.toBeNull();
        expect(a.getAttribute("href"), id).toBe(link);
        expect(a.textContent, id).toBe(`${NORMALE_NAMEN[i]}*`);
      } else expect(erster.querySelector('a[rel~="sponsored"]'), id).toBeNull();
    });
    const consors = dateiDa("/blog/islamische-bank/consorsbank.jpg");
    expect(c.querySelectorAll("article img").length).toBe(consors ? 7 : 6);
    const link = c.querySelector('article#norisbank a[rel~="sponsored"]')!;
    expect(link.getAttribute("href")).toBe("/out/norisbank");
    expect(link.textContent).toBe("Norisbank*");
  });

  it("Links: jedes Ziel steht in den Routen, jeder Partnerlink in partnerLinks.ts, kein Link auf die eigene Adresse (Prüfung 9 S5 a)", () => {
    const c = zeige();
    for (const a of c.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href")!;
      if (/^(https?:|#|mailto:)/.test(href)) continue;
      const pfad = href.split(/[?#]/)[0];
      expect(pfad, href).not.toBe("/blog/islamische-bank-deutschland");
      if (pfad.startsWith("/out/")) {
        expect(findPartnerLink(pfad.slice(5)), href).toBeTruthy();
        expect(a.getAttribute("rel"), href).toBe("sponsored nofollow");
      } else expect(ROUTEN.has(pfad), href).toBe(true);
    }
    for (const a of c.querySelectorAll('a[href^="#"]')) {
      const id = a.getAttribute("href")!.slice(1);
      if (id) expect(c.querySelector(`[id="${id}"]`), id).not.toBeNull();
    }
  });

  it("Handy: kein Absatz und kein Listenpunkt über 240 Zeichen; Schema: BlogPosting, ItemList nur der normalen Konten, FAQPage gleich den sichtbaren Fragen", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of text(c).querySelectorAll("p, li")) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 60)}`);
    }
    expect(zuLang).toEqual([]);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const typ = (x: string) => knoten.find((k) => k["@type"] === x);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(typ("ItemList").name).toBe(H.liste.text);
    expect(typ("ItemList").name).not.toMatch(/islamisch|KT Bank/i);
    expect(typ("ItemList").itemListElement.map((e: { name: string }) => e.name)).toEqual(NORMALE_NAMEN);
    expect(typ("ItemList").itemListOrder).toMatch(/Ascending/);
    const sichtbar = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(typ("FAQPage").mainEntity.map((q: { name: string }) => q.name)).toEqual(sichtbar);
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
  });
});
