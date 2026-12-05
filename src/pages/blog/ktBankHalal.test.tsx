import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import KtBankHalal, { BLICK, H, KT_QUELLEN, META, TITEL, TITLE_TAG, andersAlsKt } from "./KtBankHalal";
import { giroAnzahl, giroReihe } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { findPartnerLink } from "@/data/partnerLinks";
import { readFileSync } from "fs";
import path from "path";
import { KT_FILIAL_STAEDTE } from "./bankDaten";

const nb = (s: string | null | undefined) => (s ?? "").replace(/\u00a0/g, " ");
const kt = () => girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto")!.werte as Record<string, unknown>;
/** Alle Pfade, die App.tsx als Route kennt. */
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));

/**
 * SEO106 B4a (05.12.2026): /blog/kt-bank-halal nach Top-Level-Plan v3 Zeile B5 und dem Auftrag der Hauptsitzung: Title und H1 wie im Plan, kein „Erfahrungen“,
 * nur Sachangaben der Bank mit Quelle und Werte aus unserem Vergleich, gemessene Kaufwörter als Zwischentitel, Weg in den Girokonto-Vergleich.
 * Nicht auf der Seite: BaFin-Meldungen, Finanzierungen (Haus, Auto, Kredit), Festgeld, Goldkonto, Ethikrat, Gelehrte.
 * B5 (Prüfung 9, M2, M3, S2 bis S5): kein Grund für den Platz, der nicht aus den Daten folgt; Karte, Abheben und Filialen wie die Bank am 05.12.2026;
 * Tabelle und Sätze gegen die Daten geprüft; Links in den Routen; FAQPage gleich den sichtbaren Fragen.
 */
describe("/blog/kt-bank-halal", () => {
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
      <MemoryRouter initialEntries={["/blog/kt-bank-halal"]}>
        <KtBankHalal />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Titel wie im Plan v3: Title und H1 beginnen mit „KT Bank halal?“, Title unter 60, Meta 150 bis 160, eine H1, kein „Erfahrungen“", () => {
    const c = zeige();
    expect(TITLE_TAG).toBe("KT Bank halal? Was die Bank sagt und welche Konten passen");
    expect(TITEL).toBe("KT Bank halal? Was die Bank selbst sagt");
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(META.startsWith("KT Bank halal?")).toBe(true);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    // Prüfung 9 S3: keine Dreierreihe in der Meta
    expect(META).not.toMatch(/sagt, was .* kostet und wie/);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Bankkonto / ${TITEL}`);
    for (const h of c.querySelectorAll("h1, h2, h3")) expect(h.textContent, h.textContent ?? "").not.toMatch(/Erfahrung/i);
    expect(`${TITLE_TAG} ${META}`).not.toMatch(/Erfahrung/i);
  });

  it("Antwort zuerst: erster Absatz mit Name, Zahl und Link auf die Seite der Bank; Platz ohne Begründung; Top 3 direkt danach, kein Partnerlink der KT Bank", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    expect(nb(erste.textContent)).toMatch(/^KT Bank halal\? Die KT Bank sagt über sich/);
    expect(nb(erste.textContent)).toContain("0 € im Monat");
    expect(erste.querySelector("a")!.getAttribute("href")).toBe(KT_QUELLEN.islamicBanking);
    // Prüfung 9 M2: der Platz steht ohne Grund, der nicht aus den Daten folgt
    const platz = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(nb(erste.nextElementSibling!.textContent)).toBe(`In unserem Halal Girokonto Vergleich liegt sie auf Platz ${platz} von ${giroAnzahl}.`);
    expect(nb(c.textContent)).not.toMatch(/vor allem weil|weil Bargeld einzahlen/);
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto")!.link).toBeUndefined();
    for (const a of c.querySelectorAll('a[rel~="sponsored"]')) expect(a.getAttribute("href")).not.toMatch(/kt-bank/);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
  });

  it("Kaufwörter als Zwischentitel, in fester Folge", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "KT Bank auf einen Blick",
      "Ist die KT Bank halal?",
      "KT Bank Girokonto",
      "KT Bank Kosten und Gebühren",
      "KT Bank Kreditkarte",
      "KT Bank Konto eröffnen",
      "Was bei der KT Bank nicht geht",
      "Für wen die KT Bank passt",
      "Wann ein anderes Konto besser passt",
      "Kuveyt Türk Almanya: wer hinter der KT Bank steht",
      "Häufige Fragen zur KT Bank",
    ]);
    expect(c.querySelector(`#${H.app.id}`)!.textContent).toBe("KT Bank App");
    // Prüfung 9 S4: gemessene Kaufwörter als H3
    expect(c.querySelector(`#${H.abheben.id}`)!.textContent).toBe("KT Bank Geld abheben");
    expect(c.querySelector(`#${H.sicherung.id}`)!.textContent).toBe("KT Bank Einlagensicherung");
    // KI-Frage Nr. 38 wörtlich in den häufigen Fragen
    expect([...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent)).toContain("Wie eröffne ich ein Konto bei der KT Bank und was kostet es?");
  });

  it("Nicht auf der Seite: BaFin-Meldungen, Finanzierung, Festgeld, Goldkonto, Ethikrat, Gelehrte; keine gestrichenen Aufrufe, kein Gedankenstrich, kein Prüf-Jargon", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Bußgeld|Geldwäsche|Mängel|Sonderbeauftragt|Zwangsgeld/);
    expect(t).not.toMatch(/Finanzierung|Immobilie|Hausfinanz|Autofinanz|Murabaha|Tawarruq|Festgeld|Goldkonto|Beteiligungskonto|BeteiligungsKonto/);
    expect(t).not.toMatch(/Ethikrat|Gelehrt|Hourani|Sheikh|Fatwa|AAOIFI/);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt/);
    expect(t).not.toMatch(/[–—]/);
    expect(t).not.toMatch(/Konten ohne Zinsen/);
    expect(nb(text(c).textContent)).not.toMatch(/du solltest|das beste für dich|getestet|\bBeleg|belegt|bestätigt|Polster/i);
    // Prüfung 9 S2: „Ein Urteil … fälle ich hier nicht“ höchstens einmal, „laut unseren Daten“ höchstens dreimal (nur, wo der Wert nicht von der Bank stammt)
    expect((t.match(/Ein Urteil[^.]*fälle ich hier nicht/g) ?? []).length).toBeLessThanOrEqual(1);
    expect((t.match(/laut unseren Daten|In unseren Daten/g) ?? []).length).toBeLessThanOrEqual(3);
  });

  it("Filialen, Karte und Abheben wie die Bank am 05.12.2026 (Prüfung 9 M2, M3); die Daten führen die Filialen, die Karte aus Plastik und 3 Abhebungen", () => {
    const c = zeige();
    const t = nb(c.textContent);
    // M2: Filialen laut FAQ der Bank, in den Daten seit B5 mit Beleg (GIRO_QUELLEN); Bargeld einzahlen bleibt „nicht möglich“
    expect(kt().filialen).toBe(true);
    expect(kt().bargeldEinzahlen).toBe("nicht möglich");
    expect(t).toContain(`Filialen hat die KT Bank in ${KT_FILIAL_STAEDTE.slice(0, -1).join(", ")} und ${KT_FILIAL_STAEDTE.at(-1)}.`);
    // M3: virtuelle Karte 0 €, Plastikkarte 30 € im Jahr (= 2,50 € im Monat in den Daten), kostenlos abheben nur mit der Plastikkarte und nur Euro
    expect(kt().debitkarte).toBe("Mastercard, 2,50€");
    expect(kt().abhebungen).toBe("3");
    expect(t).not.toMatch(/die Mastercard 30 € im Jahr|Mastercard, 30 € im Jahr/);
    expect(t).toContain("Die Mastercard kostet virtuell 0 €, als Plastikkarte 30 € im Jahr.");
    expect(t).toContain("Mit der Plastikkarte hebst du laut Bank 3 Mal im Monat an jedem Geldautomaten weltweit kostenlos Euro ab.");
    expect(t).toContain(`Andere Währungen kosten laut unseren Daten ${String(kt().auslandFremdAbheben).replace(" + ", " plus ")}.`);
    expect(t).not.toMatch(/weltweit kostenlos ab\./);
    expect(c.querySelector('a[href="https://www.kt-bank.de/privatkunden/konten-karten/mastercard/"]')).not.toBeNull();
    expect(c.querySelector('a[href="https://www.kt-bank.de/kundenservice/faq/allgemeines/"]')).not.toBeNull();
  });

  it("Tabelle „auf einen Blick“: Angaben der Bank, Zeilen aus unseren Daten mit ¹, Platz und Girocard aus dem Vergleich", () => {
    const c = zeige();
    const tabelle = c.querySelector(`#${H.blick.id}`)!.nextElementSibling!.querySelector("table")!;
    const zeilen = [...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), nb(r.querySelector("td")!.textContent)]);
    expect(zeilen.map((z) => z[0])).toEqual(BLICK.map((b) => b.merkmal));
    const kt = girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto")!.werte;
    const platz = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(zeilen.find((z) => z[0].startsWith("Platz"))![1]).toBe(`${platz} von ${giroAnzahl}`);
    expect(zeilen.find((z) => z[0].startsWith("Apple Pay"))![1]).toBe(kt.applePay ? "ja" : "nein");
    expect(zeilen.find((z) => z[0] === "Kontoführung")![1]).toBe("0 € im Monat");
    expect(tabelle.closest("figure")!.textContent).toContain("¹ aus unserem Girokonto-Vergleich");
    // Prüfung 9 S5 b: die Zeilen, die nicht aus den Daten gerechnet werden, widersprechen den Daten nicht
    if (!/^\d/.test(String(kt.girocard))) expect(zeilen.find((z) => z[0].startsWith("Girocard"))![1]).toBe("keine");
    expect(zeilen.find((z) => z[0] === "Zinsen aufs Guthaben")![1]).toBe(kt.zinsfreiAbStart === "gut" ? "keine" : "?");
    expect(zeilen.find((z) => z[0] === "Dispo")![1]).toBe(kt.keinDispoAbStart === "gut" ? "keiner" : "?");
    expect(zeilen.find((z) => z[0] === "Kontoführung")![1].startsWith(String(kt.kontofuehrung).replace(/\s?€/, " €"))).toBe(true);
    expect(zeilen.find((z) => z[0] === "Bargeld einzahlen")![1].startsWith("nicht möglich")).toBe(kt.bargeldEinzahlen === "nicht möglich");
    expect(zeilen.find((z) => z[0] === "Karte")![1]).toBe("Mastercard virtuell 0 €, als Plastikkarte 30 € im Jahr, zahlt nur vom Guthaben");
    expect(zeilen.find((z) => z[0] === "Bargeld abheben")![1].startsWith(`mit der Plastikkarte ${kt.abhebungen} Mal im Monat Euro`)).toBe(true);
    expect(zeilen.find((z) => z[0] === "Filialen")![1]).toBe(`${KT_FILIAL_STAEDTE.slice(0, -1).join(", ")} und ${KT_FILIAL_STAEDTE.at(-1)}`);
  });

  it("anderes Konto: die drei vorderen des Vergleichs mit Partnerlink, höchstens zwei Unterschiede je Konto aus den Daten", () => {
    const c = zeige();
    const punkte = [...c.querySelectorAll('ul[data-liste="anders-als-kt"] li')];
    expect(punkte.length).toBe(3);
    giroReihe.slice(0, 3).forEach((a, i) => {
      expect(nb(punkte[i].textContent)).toContain(`${a.name}`);
      expect(nb(punkte[i].textContent)).toContain(`Platz ${i + 1}`);
      expect(andersAlsKt(a.id).length).toBeLessThanOrEqual(2);
      if (a.link) expect(punkte[i].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    });
    expect(c.querySelector('[data-vorlage="aufruf-satz"] a')!.getAttribute("href")).toBe("/vergleich/girokonto");
    // jeder Unterschied steht so in den Daten
    for (const a of giroReihe.slice(0, 3)) {
      const w = a.werte as Record<string, unknown>;
      for (const u of andersAlsKt(a.id)) {
        if (/^Bargeld einzahlen/.test(u)) expect(w.bargeldEinzahlen, a.id).not.toBe("nicht möglich");
        if (/Girocard/.test(u)) expect(String(w.girocard), a.id).toMatch(/^\d/);
        if (/Apple Pay/.test(u)) expect(w.applePay, a.id).toBe(true);
      }
    }
  });

  it("Links: jedes Ziel steht in den Routen, jeder Partnerlink in partnerLinks.ts, kein Link auf die eigene Adresse; die Bank-Seite nur mit ihrem Namen verlinkt (Prüfung 9 M1, S5 a)", () => {
    const c = zeige();
    for (const a of c.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href")!;
      if (/^(https?:|#|mailto:)/.test(href)) continue;
      const pfad = href.split(/[?#]/)[0];
      expect(pfad, href).not.toBe("/blog/kt-bank-halal");
      if (pfad.startsWith("/out/")) {
        expect(findPartnerLink(pfad.slice(5)), href).toBeTruthy();
        expect(a.getAttribute("rel"), href).toBe("sponsored nofollow");
      } else expect(ROUTEN.has(pfad), href).toBe(true);
    }
    for (const a of c.querySelectorAll('a[href="/blog/islamische-bank-deutschland"]')) {
      expect(a.textContent).toBe("Islamische Bank Deutschland");
      // der Satz um den Link nennt keine normalen Konten (Elias SEO100-06: nur die KT Bank heißt islamische Bank)
      expect(nb(a.closest("p, li")!.textContent)).not.toMatch(/Konten, die du sonst|Norisbank|BBBank|Consorsbank|DKB|Revolut|Trade Republic/);
    }
  });

  it("Handy: kein Absatz und kein Listenpunkt über 240 Zeichen; Schema ohne ItemList, mit FAQPage", () => {
    const c = zeige();
    for (const e of text(c).querySelectorAll("p, li")) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      expect((e.textContent ?? "").trim().length, e.textContent ?? "").toBeLessThanOrEqual(240);
    }
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    expect(knoten.find((k) => k["@type"] === "BlogPosting").headline).toBe(TITEL);
    const sichtbar = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(knoten.find((k) => k["@type"] === "FAQPage").mainEntity.map((q: { name: string }) => q.name)).toEqual(sichtbar);
  });
});
