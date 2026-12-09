import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { readFileSync } from "fs";
import path from "path";
import GirokontoOhneZinsen, { BANK_ZINS_ZEILEN, FRAGEN, H, H3_BANK_ZINS, HOURANI, KOSTEN_SPALTEN, KURZ_SPALTEN, META, TITEL, TITLE_TAG, kostenWerte, kurzWerte } from "@/pages/wissen/GirokontoOhneZinsen";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { giroOhneZinsen, giroReihe } from "@/data/giroRatgeber";
import { ZINSEN_ABSCHALTEN_FRAGE, zinsenAbschaltenJeBank } from "@/data/kiFragen";
import { zinsHinweis } from "@/data/zinsHinweise";
import { beitragName } from "@/data/wissenBeitraege";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { GIRO, NR_EINS, giroAnzahl, tabellenZeile, zinsKurz } from "@/pages/blog/bankDaten";
import { PASST_ZU_KONTO } from "@/pages/blog/bankZeilen";
import { nb, ohneQuellen, pruefeQuellenGelehrte, pruefeAntwortZuerst, pruefeAufbau, pruefeTop3Rechts, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";
import { GIRO_TOP3_AUFRUF, PLATZ_EINS_GRUND_GIRO } from "./aufrufEnde";
import { OESTERREICH } from "@/data/land/oesterreich";

const ANDERE_BANKEN = /KT Bank|Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse|ING|Commerzbank|S Broker|Scalable/;
/** Seiten, die erst mit Elias' eigenem Test live gehen (KT Bank, Norisbank) oder nie (Traders Place): Elias SEO108-01, w4. */
const NICHT_LIVE = ["/blog/kt-bank-erfahrungen", "/blog/norisbank-erfahrungen", "/blog/traders-place-erfahrungen", "/blog/halal-kredit"];
const QUELLE = readFileSync(path.resolve(__dirname, "../wissen/GirokontoOhneZinsen.tsx"), "utf8");

/**
 * SEO108 (06.12.2026), Bau-Helfer A: /blog/girokonto-ohne-zinsen nach ENDSYSTEM 2.5 Vorlage 2 (BAUPLAN Abschnitt 4) und Elias' Wortlaut
 * (raw/2026-12-06-elias-seo108-01-… Z. 7): Hook mit Islam-Bezug („Viele Muslime fragen sich …“), keine Zählung als Einstieg, Tabelle mit kurzen Werten statt Sätzen,
 * Bild „Im Minus läuft der Zins …“ und die alten Bilder raus, BaFin-Absatz raus (w5), Sheikh Ibrahim Hourani im Satz, wo es passt (w7), Aufruf 1 „für Muslime“.
 */
describe("/blog/girokonto-ohne-zinsen", () => {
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
      <MemoryRouter initialEntries={["/blog/girokonto-ohne-zinsen"]}>
        <GirokontoOhneZinsen />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;
  const abschnitt = (c: HTMLElement, id: string) => c.querySelector(`#${id}`)!.closest("section")!;
  const tabelleZeilen = (t: Element) =>
    new Map([...t.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), [...r.querySelectorAll("td")].map((td) => nb(td.textContent))]));

  it("Kopf: Hauptwort vorn in Title, H1 und Meta, H1 nach der Vorlage „der komplette Guide für Muslime“ ohne Zählung, Title-Tag die gemessene Fassung, Meta ohne „51 von 57“", () => {
    const c = zeige();
    expect(TITEL).toBe("Girokonto ohne Zinsen in 2026: der komplette Guide für Muslime");
    // SEO117 R4 (funnel-landkarte Rang 6): Title-Tag mit Googles Vorschlag „girokonto haram“ als Frage, H1 bleibt
    expect(TITLE_TAG).toBe("Girokonto ohne Zinsen: Ist dein Girokonto haram?");
    pruefeKopf(c, {
      hauptwort: "Girokonto ohne Zinsen",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Girokonto",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "09.12.2026",
      jahrInH1: true,
    });
    for (const t of [TITEL, TITLE_TAG, META]) expect(t, t).not.toMatch(/\d+ von \d+/);
    expect(META).toContain("Viele Muslime fragen sich");
  });

  it("Hook (SEO118-09): „Viele Muslime fragen sich …“, dann die Antwort mit Hauptwort im ersten Satz, Name und Zahl, keine Zählung, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Girokonto ohne Zinsen", namen: [NR_EINS.name], moneyPage: GIRO });
    expect(nb(text(c).querySelector("p[data-hook]")!.textContent)).toBe(
      "Viele Muslime fragen sich, ob ihr Girokonto Zinsen zahlt und was der Dispo damit zu tun hat. Hier siehst du Bank für Bank, wie du die Zinsen abschaltest.",
    );
    const erste = text(c).querySelector("p[data-antwort-zuerst]")!;
    const t = nb(erste.textContent);
    expect(t).toBe(
      `Ein Girokonto ohne Zinsen führst du, wenn du den Dispo kündigst und Tagesgeld, Festgeld und Sparbuch auflöst. Bei der ${NR_EINS.name} zahlt das Konto keine Zinsen und kostet 0 € im Monat.`,
    );
    expect(t.split(/(?<=[.!?])\s+/)[0]).toContain("Girokonto ohne Zinsen");
    expect(t.length).toBeLessThan(240);
    expect(t).not.toMatch(/\d+ von \d+/);
    expect(NR_EINS.werte.zinsfreiAbStart).toBe("gut");
    expect(String(NR_EINS.werte.kontofuehrung)).toMatch(/^0\s?€$/);
    // Money Page im ersten Drittel
    const links = [...text(c).querySelectorAll(`a[href="${GIRO}"]`)];
    expect(links.length).toBeGreaterThan(0);
    const r = document.createRange();
    r.setStart(text(c), 0);
    r.setEndBefore(links[0]);
    expect(nb(r.cloneContents().textContent).length / nb(text(c).textContent).length).toBeLessThan(0.34);
  });

  it("Überschriften nach Vorlage 2: jede H2 eine Frage, die drei KI-Fragen der Zeile wörtlich, Absätze kurz, keine Verbotswörter, keine Überschrift doppelt", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Woran hängt es, ob dein Girokonto Zinsen hat?",
        ZINSEN_ABSCHALTEN_FRAGE,
        "Wie stelle ich mein Girokonto in zehn Minuten um?",
        "Was kostet ein Girokonto ohne Zinsen?",
        "Darf ich bei einer normalen Bank bleiben?",
        "Schützt ein Girokonto ohne Zinsen vor Inflation?",
        "Häufige Fragen zum Girokonto ohne Zinsen",
      ],
      fragenWoertlich: [
        "Wie kann ich bei meinem Girokonto die Zinsen abschalten?",
        "Ich bin bei der Sparkasse. Ist mein Konto haram und wie mache ich es halal?",
        "Ist Tagesgeld oder ein Sparkonto haram, und was ist die Alternative?",
      ],
    });
    // je Weg eine H3 (Vorlage 2)
    const h3 = [...abschnitt(c, H.umstellen.id).querySelectorAll("h3")].map((h) => h.textContent);
    expect(h3).toEqual(["Warum ist der Dispo der wichtigste Handgriff?", "Ist Tagesgeld oder ein Sparkonto haram, und was ist die Alternative?", "Was ist mit dem Neukundenbonus?"]);
    const alle = [...c.querySelectorAll("h2, h3")].map((h) => nb(h.textContent));
    expect(new Set(alle).size).toBe(alle.length);
  });

  it("Tabelle „So bleibt dein Girokonto ohne Zinsen“: kurze Werte statt Sätzen, jeder Wert aus dem Satz der Bank oder dem Feld, keine Links, Quellen klein unter der FAQ", () => {
    const c = zeige();
    const zeilen = zinsenAbschaltenJeBank();
    const tabelle = abschnitt(c, H.abschalten.id).querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => nb(th.textContent))).toEqual(["Bank", ...KURZ_SPALTEN]);
    expect(KURZ_SPALTEN).toEqual(["Guthabenzinsen", "Dispo ab Start", "Zinskonto daneben", "Was du tust"]);
    const z = tabelleZeilen(tabelle);
    expect([...z.keys()]).toEqual(zeilen.map((x) => x.bank));
    expect(tabelle.querySelectorAll("a").length).toBe(0);
    for (const zeile of zeilen) {
      const werte = z.get(zeile.bank)!;
      expect(werte).toEqual(kurzWerte(zeile));
      // kurz: kein Satz, höchstens 18 Zeichen (Elias SEO108-01: „an, aus“)
      for (const w of werte) {
        expect(w.length, `${zeile.bank}: ${w}`).toBeLessThanOrEqual(18);
        expect(w, w).not.toMatch(/\.\s*$/);
      }
      const konto = girokontoAnzeige.find((x) => x.name === zeile.bank && x.werte.zinsfreiAbStart === "gut" && zinsHinweis("girokonto", x))!;
      expect(konto.werte.zinsfreiAbStart).toBe("gut");
      expect(["aus", "0 %"]).toContain(werte[0]);
      if (werte[0] === "0 %") expect(zeile.satz).toMatch(/0 % Zinsen/);
      expect(werte[1]).toBe(konto.werte.keinDispoAbStart === "gut" ? "aus" : "kleiner Puffer");
    }
    // Stichproben gegen den Wortlaut der Bank
    expect(z.get("Norisbank")).toEqual(["aus", "aus", "Top-Zinskonto", "nichts einzahlen"]);
    expect(z.get("N26")).toEqual(["aus", "aus", "nur auf Antrag", "nicht eröffnen"]);
    expect(z.get("Trade Republic")).toEqual(["aus", "aus", "Zinsfunktion", "Funktion auslassen"]);
    expect(z.get("Hamburger Sparkasse")).toEqual(["aus", "kleiner Puffer", "nicht genannt", "Sperre verlangen"]);
    const quellen = c.querySelector("#quellen-zinsen-je-bank")!;
    for (const x of zeilen) expect(quellen.textContent).toContain(`${x.quelle.titel}, ${x.quelle.stand}`);
    expect(c.querySelector("#faq")!.compareDocumentPosition(quellen) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(nb(abschnitt(c, H.abschalten.id).textContent)).toContain(`${giroOhneZinsen} der ${giroAnzahl} Konten in meinem Vergleich für Muslime nutzt du ohne Zinsen.`);
  });

  it("Tabelle „Was kostet ein Girokonto ohne Zinsen?“: Platz 1 bis 3 aus den Daten, „Passt zu“ zuletzt, Nebenwort „zinsfreies Konto“ im Text", () => {
    const c = zeige();
    const s = abschnitt(c, H.kosten.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => nb(th.textContent))).toEqual(["Konto", ...KOSTEN_SPALTEN]);
    expect(KOSTEN_SPALTEN.at(-1)).toBe("Passt zu");
    const z = tabelleZeilen(tabelle);
    const top3 = giroReihe.slice(0, 3);
    expect([...z.keys()]).toEqual(top3.map((a) => a.name));
    for (const a of top3) {
      expect(z.get(a.name)).toEqual(kostenWerte(a.id).map((x) => nb(x)));
      expect(z.get(a.name)![0]).toBe(nb(tabellenZeile(a.id).kosten));
      expect(z.get(a.name)![1]).toBe(zinsKurz(a.id));
      expect(a.werte.keinDispoAbStart).toBe("gut");
      expect(z.get(a.name)![3]).toBe(PASST_ZU_KONTO[a.id]);
    }
    // SEO111 (Elias SEO110-08): keine Zelle „1 von 57“ oder „Platz“, Stand und Quelle unter der Tabelle
    expect(nb(tabelle.textContent)).not.toMatch(/\bvon \d+\b|Platz|meinem Vergleich/);
    expect(nb(tabelle.closest("figure")!.querySelector("figcaption")!.textContent)).toMatch(/^Angaben der Anbieter, gesammelt im Girokonto-Vergleich auf finanzmuslim\.com, Stand \d\d\.\d\d\.\d{4}\.$/);
    expect(nb(s.textContent)).toContain("Ein zinsfreies Konto muss nicht teuer sein");
    expect(nb(s.querySelector("p")!.textContent)).toMatch(/^Oft nichts\. Die Norisbank kostet 0 € im Monat, ohne Bedingung\./);
  });

  it("Elias SEO108-01: kein Bild „Im Minus läuft der Zins“, keine alten Bilder, kein BaFin-Absatz, keine Links auf Seiten, die nicht live gehen", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Im Minus läuft der Zins/);
    expect(QUELLE).not.toMatch(/IlluDispo|IlluDepot|<Bild\b/);
    expect(t).not.toMatch(/BaFin|Bußgeld|Geldwäsche|Mängel/);
    expect(t).not.toMatch(/empfehlen sie nicht|nicht selbst ausprobiert/);
    for (const a of c.querySelectorAll("a[href]")) expect(NICHT_LIVE, a.getAttribute("href")!).not.toContain(a.getAttribute("href")!.split(/[?#]/)[0]);
  });

  it("Religiöse Aussagen: die Sätze der alten Fassung stehen, Hourani mit Namen nur bei klaren Urteilen, ohne Folge und Minuten, ohne Anbieter im Absatz", () => {
    const c = zeige();
    const t = ohneQuellen(text(c) as HTMLElement);
    // alte Fassung (git c9296714), wörtlich oder wie in W1 nach Prüfung P4
    for (const alt of [
      "Gibt es keine ernsthafte Alternative für das, was du brauchst, gilt das Konto nicht als verboten, aber auch nicht als guter Zustand.",
      "Ob man das Girokonto strenger sieht oder milder, in einem Punkt sind sich beide Seiten einig: Was du selbst unterschreibst, verantwortest du. Dafür gilt keine Ausnahme wegen Notwendigkeit.",
      "Die Zinsen wegzugeben macht den Vertrag, den du unterschrieben hast, nicht in Ordnung.",
      "Hast du Rücklagen, Gold oder Geld auf einem anderen Konto, bist du gehalten, das Minus damit auszugleichen. Jeder neue Gang ins Minus zählt für sich.",
      "Eine Weiterempfehlungsprämie ist etwas anderes. Du bekommst sie dafür, dass du jemanden vermittelt hast, also für eine Leistung.",
      "Beim Girokonto kann man sagen, dass du nicht ohne auskommst. Bei diesen Konten kann man das nicht.",
    ])
      expect(t, alt).toContain(alt);
    // Elias SEO110-01: Hourani mit Namen nur bei klaren Urteilen (Tagesgeld, normale Bank, Kreditkarte), keine Folge und keine Minuten im Text
    const neu = [
      "Gelehrte nennen Tagesgeld, Festgeld und Sparbuch klar haram, weil sie dir einen festen Zins auf dein Geld zahlen.",
      "Die große Mehrheit der heutigen Gelehrten sieht dein Girokonto als Darlehen an die Bank: Sie arbeitet mit deinem Geld und schuldet dir den gleichen Betrag zurück.",
      "Sheikh Ibrahim Hourani sagt dazu: „Aber es ist schwer zu sagen, dass ein Girokonto bei einer herkömmlichen Bank haram ist.“ Und: „Vor allem in unserer Situation, wo wir nicht wirklich eine Alternative haben.“",
      "Gäbe es eine Bank ohne Zinsgeschäft, die genauso alles kann, was du brauchst, sähe das anders aus.",
      "Kontoführungsgebühren sind kein Zins, sondern bezahlen Leistungen wie die Karte. Am besten nimmst du trotzdem ein Konto ohne Gebühr.",
    ];
    for (const n of neu) {
      expect(t, n).toContain(n);
      const trager = [...text(c).querySelectorAll("p, li")].filter((e) => nb(e.textContent).includes(n));
      expect(trager.length, n).toBeGreaterThan(0);
      for (const e of trager) expect(nb(e.textContent), `Regel 46: ${n}`).not.toMatch(ANDERE_BANKEN);
    }
    expect(t).not.toContain("daran ist nichts auszusetzen");
    expect(t).not.toContain("fällt der Grund weg, bei der Zinsbank zu bleiben");
    expect(t.indexOf(neu[1])).toBeLessThan(t.indexOf(neu[2]));
    expect(t.indexOf(neu[2])).toBeLessThan(t.indexOf(neu[3]));
    expect(HOURANI).toBe("Sheikh Ibrahim Hourani");
    // SEO110-03: ein wörtliches Zitat mit Namen (normale Bank), sonst „Gelehrte“; der Name steht unten in der Liste Quellen (SEO115-11)
    expect((t.match(/Hourani/g) ?? []).length).toBe(1);
    pruefeQuellenGelehrte(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ilmCast/);
    expect(t).not.toMatch(/\(\s*Sheikh|Hourani\s*\)/);
    for (const p of text(c).querySelectorAll("p, li")) {
      if (/Hourani/.test(p.textContent ?? "")) expect(nb(p.textContent), "Regel 46").not.toMatch(ANDERE_BANKEN);
    }
    // die Fundstellen stehen im Code neben dem Satz
    for (const zeit of ["00:09:55", "00:10:01", "00:14:01"]) expect(QUELLE).toContain(zeit);
    expect(t).not.toMatch(/Pflicht|verpflicht/);
  });

  it("FAQ (SEO109): Kontoführungsgebühren und Kreditkarte nach Houranis Wortlaut, kein Anbieter in diesen Antworten, kein Gedankenstrich", () => {
    const gebuehren = FRAGEN.find((f) => f.frage === "Sind Kontoführungsgebühren erlaubt?")!;
    const karte = FRAGEN.find((f) => f.frage === "Ist eine Kreditkarte erlaubt?")!;
    const liste = (f: (typeof FRAGEN)[number]) => ([] as unknown[]).concat(f.antwort).filter((a): a is string => typeof a === "string");
    const als = (f: (typeof FRAGEN)[number]) => nb(liste(f).join(" "));
    const g = als(gebuehren);
    const k = als(karte);
    // Elias SEO110-01 (w12): kürzer, ohne Namen; Inhalt nach bankkonten.md Z. 76 bis 81, 180
    for (const x of [
      "Als klar haram gelten sie nicht. Die Gebühr ist kein Prozentsatz deines Guthabens, sondern bezahlt Leistungen wie die Karte.",
      "Am besten nimmst du trotzdem ein Konto ohne Kontoführungsgebühr.",
    ]) expect(g, x).toContain(x);
    expect(g).not.toMatch(/kein religiöses Problem|Kostenpunkt|Hourani/);
    // SEO112 (Prüfer B 6): Kreditkarte nur zwei Sätze und der Link auf /blog/kreditkarte-halal (Heimat), die Abwägung steht dort
    expect(k).toContain("Dazu gibt es unter Gelehrten zwei Meinungen.");
    const kz = [...zeige().querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Ist eine Kreditkarte erlaubt?")!.parentElement!;
    expect(nb(kz.textContent)).toContain(`Am einfachsten ist eine Debitkarte, die sofort abbucht: ${beitragName("/blog/kreditkarte-halal")}`);
    expect(kz.querySelector('a[href="/blog/kreditkarte-halal"]')).not.toBeNull();
    expect(kz.querySelectorAll("p").length).toBe(2);
    expect(k).not.toMatch(/unproblematisch/);
    for (const a of [...liste(gebuehren), ...liste(karte)]) {
      expect(a, a).not.toMatch(ANDERE_BANKEN);
      expect(a, a).not.toMatch(/[–—]/);
      expect(a.length, a).toBeLessThan(240);
    }
    expect(g).not.toMatch(ANDERE_BANKEN);
    expect(k).not.toMatch(ANDERE_BANKEN);
  });

  it("SEO112 (Prüfer B, Plan Punkt 2): FAQ „Ist N26 halal?“, „Ist Revolut halal?“, „Ist die Sparkasse halal?“ nur mit Werten aus den Daten, kein Urteil, Link zum Girokonto-Vergleich; kein islamisches Girokonto, Sparkasse verweist auf die Tabelle", () => {
    const c = zeige();
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const frage = (f: string) => [...faq.querySelectorAll("h3")].find((h) => h.textContent === f)!.parentElement!;
    const tabelle = zinsenAbschaltenJeBank();
    for (const [f, bank] of [["Ist N26 halal?", "N26"], ["Ist Revolut halal?", "Revolut"], ["Ist die Sparkasse halal?", "Hamburger Sparkasse"]] as const) {
      const k = frage(f);
      const t = nb(k.textContent);
      const z = tabelle.find((x) => x.bank === bank)!;
      const [guthaben, dispo] = kurzWerte(z);
      expect(t, f).not.toContain("Halal-Urteil gebe ich nicht ab");
      expect(t, f).toContain(z.satz);
      expect(t, f).not.toContain("laut Anbieter");
      expect(t, f).toContain(`Guthabenzinsen ${guthaben}, Dispo ab Start ${dispo}`);
      expect(k.querySelector(`a[href="${GIRO}"]`), f).not.toBeNull();
      expect(t, f).not.toMatch(/ist halal\.|ist haram|erlaubt/);
      for (const p of k.querySelectorAll("p")) expect((p.textContent ?? "").length, f).toBeLessThanOrEqual(240);
    }
    const spar = frage("Ich bin bei der Sparkasse. Ist mein Konto haram und wie mache ich es halal?");
    expect(spar.querySelector(`a[href="/blog/girokonto-ohne-zinsen#${H.abschalten.id}"]`)).not.toBeNull();
    expect(spar.querySelector('a[href="/blog/islamische-bank-deutschland"]')).toBeNull();
    expect([...faq.querySelectorAll("h3")].map((h) => h.textContent)).not.toContain("Gibt es ein islamisches Girokonto in Deutschland?");
    // die KT Bank steht als H3 „Und die KT Bank?“ unter der normalen Bank, mit Link auf die Bank-Seite
    const kt = c.querySelector(`#${H.kt.id}`)!;
    expect(kt.tagName).toBe("H3");
    expect(kt.closest("section")!.querySelector("h2")!.textContent).toBe("Darf ich bei einer normalen Bank bleiben?");
    expect(c.querySelector('a[href="/blog/trade-republic-halal"]')).not.toBeNull();
  });

  it("Kreditkarte-Handgriff (G9): Teilzahlung aus und die Debitkarte der alten Fassung; Inflation (G26): kein „löst das Zinsproblem“", () => {
    const c = zeige();
    const t = nb(text(c).textContent);
    expect(t).toContain("Schalte die Teilzahlung aus, dann bucht die Bank jeden Monat alles ab. Einfacher ist eine Debitkarte mit Visa oder Mastercard, die sofort vom Konto abbucht.");
    expect(t).not.toMatch(/löst das Zinsproblem/);
    expect(t).toContain("Ein Girokonto ohne Zinsen nimmt die Zinsen vom Konto.");
  });

  it("Aufrufe (SEO118-09): ein Aufruf im Text, Top 3 der Girokonten nach „Kurz gesagt“, kein Aufruf direkt zu Platz 1, Karte rechts mit demselben Satz, Schluss mit Platz 1 und dem Grund darüber", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3"]);
    expect(nb(bloecke[0].textContent)).toContain(GIRO_TOP3_AUFRUF.titel);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe(TOP3_ZIEL_KONTO);
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    const h2 = [...text(c).querySelectorAll("h2")];
    expect(h2[0].compareDocumentPosition(bloecke[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(bloecke[0].compareDocumentPosition(h2[1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    pruefeTop3Rechts(c, "giro");
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(nb(schluss.textContent)).toMatch(/Keine\ Zinsen,\ kein\ Dispo,\ für\ jeden\ kostenlos:\ mein\ Platz\ 1\ unter \d+ Girokonten/);
    expect(nb(schluss.querySelector('[data-vorlage="platz-eins-grund"]')?.textContent)).toBe(PLATZ_EINS_GRUND_GIRO);
    expect(schluss.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("a")!.getAttribute("href")).toBe(NR_EINS.link!);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
    expect(nb(c.textContent)).not.toContain("laut Anbieter");
  });

  it("Links: Money Page, Geschäftskonto-Vergleich (Linkplan), Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: [GIRO, "/vergleich/geschaeftskonto", "/vergleich/depot", "/blog/islamische-bank-deutschland", "/blog/dispo-und-schulden", "/inflationsrechner"] });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/girokonto-ohne-zinsen", faqFragen: FRAGEN.map((f) => f.frage) });
    // SEO117 Runde 2 (P13): zwei Fragen dazu, Sparbuch auflösen und Google Pay mit kostenlosen Abhebungen.
    // SEO118 R10 B4a: „Sind Bankkonten halal?“ dazu (Elias SEO117-19).
    expect(FRAGEN.length).toBe(14);
  });

  it("Zahlen: im Fließtext kein Eurobetrag von Hand außer dem Rechenbeispiel der Teuerung und 0 € der Nr. 1 aus den Daten; Länge 1.200 bis 2.000 Wörter", () => {
    const c = zeige();
    const kopie = text(c).cloneNode(true) as Element;
    kopie.querySelectorAll("table").forEach((t) => t.remove());
    const t = nb(kopie.textContent);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?€/g)].map((m) => m[0].replace(/\s/g, ""));
    // SEO112 (Prüfer A M4): dazu das Rechenbeispiel Dispo (500 € im Minus, 40 Tage, 12 %), im Code gerechnet
    // SEO117 Runde 2 (P13): 2.000 € ist die Grenze aus § 21 Abs. 4 Satz 2 RechKredV (Sparbuch ohne Kündigung), kein Preis von Hand.
    const erlaubt = new Set(["10.000€", "8.200€", "0€", "500€", "6,58€", "60,00€", "2.000€"]);
    for (const b of betraege) expect(erlaubt.has(b), `Betrag von Hand: ${b}`).toBe(true);
    const woerter = nb(text(c).textContent).split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1200);
    // SEO118 R10 B4d (bauliste-runde10.md): die Obergrenze 2.000 stammt aus VORLAGEN.md Z. 239 (Claudes Vorlage), nicht von Elias. Mit der belegten Frage
    // „Sind Bankkonten halal?“, dem Sparkonto in der Tagesgeld-Frage und dem Weg nach Österreich liegt die Seite bei rund 2.060 Wörtern, ohne Füllsätze.
    // Elias SEO117-11: „Nichts sollte mich limitieren“ (memory keine-selbstgesetzten-grenzen-endziel-zuerst); Hauptsitzung SEO118-02 „Tor auf für alles“: Grenze 2.300.
    expect(woerter, `Wörter im Text: ${woerter}`).toBeLessThanOrEqual(2300);
  });
  // SEO118 R10 B4: Frage „Sind Bankkonten halal?“ (Konto, nicht Bank), Sparkonto in der Tagesgeld-Frage, Weg nach Österreich mit dem Namen der Zielseite
  it("SEO118 R10 B4: „Sind Bankkonten halal?“ mit Zahl aus den Daten und Link, ohne eigenes Halal-Urteil; Österreich-Link mit Seitennamen", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Sind Bankkonten halal?")!;
    expect(h3).toBeDefined();
    const antwort = nb(h3.parentElement!.textContent).replace("Sind Bankkonten halal?", "");
    expect(antwort.startsWith("Dein Bankkonto nutzt du ohne Zinsen, wenn dein Guthaben keine Zinsen bekommt und dein Dispo auf null steht.")).toBe(true);
    expect(antwort).toContain(`So nutzt du ${giroOhneZinsen} der ${giroAnzahl} Girokonten in meinem Vergleich`);
    expect(antwort).not.toMatch(/ist halal|ist haram|sind halal|sind haram|laut Anbieter/);
    expect(h3.parentElement!.querySelector('a[href="/vergleich/girokonto"]')!.textContent).toBe("Halal Girokonto Vergleich");
    // eine Variante je Satz (SEO117-15): kein Satz mit Bankkonto und Girokonto zugleich
    const saetze = [...h3.parentElement!.querySelectorAll("p")].flatMap((p) => nb(p.textContent).split(/(?<=[.?])\s+/));
    for (const satz of saetze) expect(/Bankkonto/.test(satz) && /Girokont/.test(satz), satz).toBe(false);
    const at = text(c).querySelector('a[href="/at/vergleich/girokonto"]')!;
    expect(at.textContent).toBe(OESTERREICH.girokonto!.titel);
  });

  // SEO117 R4 (funnel-landkarte Rang 6): Bankformen „sparkasse girokonto zinsen“, „dkb zinsen auf girokonto“, „ing girokonto zinsen“, „volksbank girokonto zinsen“
  it("SEO117 R4: H3 „Zahlt meine Bank Zinsen aufs Girokonto?“ unter der Tabelle je Bank, jeder Wert vom Beleg im Girokonto-Vergleich getragen, Antwort im ersten Satz", () => {
    const c = zeige();
    const h3 = c.querySelector(`#${H3_BANK_ZINS.id}`)!;
    expect(h3.tagName).toBe("H3");
    expect(h3.textContent).toBe("Zahlt meine Bank Zinsen aufs Girokonto?");
    expect(h3.closest("section")!.querySelector("h2")!.id).toBe(H.abschalten.id);
    // Die Sätze stehen nur, solange alle fünf Belege tragen (Wortlaut der Banken im Feld hinweis)
    expect(BANK_ZINS_ZEILEN.map((z) => z.bank)).toEqual(["Hamburger Sparkasse", "Berliner Volksbank", "DKB", "ING", "Trade Republic"]);
    const t = nb(h3.closest("section")!.textContent);
    expect(t).toContain("Die Hamburger Sparkasse und die DKB zahlen keine Zinsen aufs Girokonto, die ING nur auf dem Extra-Konto.");
    expect(t).toContain("Bist du über 30, zahlt die Berliner Volksbank keine Guthabenzinsen, von 18 bis 30 nur Mitgliedern.");
    expect(nb(h3.nextElementSibling!.querySelector("p")!.textContent).length).toBeLessThan(300);
    expect(nb(c.textContent)).not.toMatch(/laut (der |den )?(Bank|Banken|Anbieter)/);
  });
});
