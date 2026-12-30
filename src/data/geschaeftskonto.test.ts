import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { geschaeftskontoVergleich, GESCHAEFT_FILTER, GESCHAEFT_ZEILEN } from "./geschaeftskontoVergleich";
import { geschaeftskontoAnzeige } from "./anzeige/geschaeftskonto";
import { GESCHAEFT_FINANZ_MAX } from "./finanzMax";
import { partnerLinks } from "./partnerLinks";
import { START_LINKS } from "./startLinks";
import { findStartPartner } from "./investmentStart";
import { ALLE_ACHTUNG_SAETZE, ALLE_OFFENEN_SAETZE, ALLE_ZINS_SAETZE, verwahrAchtung, zinsHinweis } from "./zinsHinweise";
import { baueSpalten, type RohAnbieter } from "./vergleichHelfer";
import { reihenfolgeAntwortGeschaeft, sortiertSatzGeschaeft } from "./reihenfolgeText";
import { GESCHAEFT_FAQ } from "./geschaeftskontoFaq";
import { geschaeftsFragen } from "./geschaeftsRatgeber";
import { PRODUKT_UNTERSCHIEDE } from "./produktUnterschiede";
import { zahlwort } from "./anzahlen";
import { ANZEIGE_REIHENFOLGE, geschaeftStufe, nummerEins, rangfolge } from "@/lib/rangfolge";
import { siegerDerSeite } from "@/lib/vergleichAssistent";
import { luecken } from "@/lib/vollstaendig";
import VergleichGeschaeftskonto from "@/pages/VergleichGeschaeftskonto";

const mitLink = (liste: RohAnbieter[], haus: string): RohAnbieter[] => liste.map((a) => (a.haus === haus ? { ...a, link: `/out/${haus}` } : a));
/** Die Daten ohne jeden Partnerlink, für Fälle „noch kein Link“. */
const ohneLinks = (liste: RohAnbieter[]): RohAnbieter[] => liste.map((a) => ({ ...a, link: undefined }));
const rang = (liste: RohAnbieter[]) => rangfolge(liste, "geschaeftskonto", { finanzMax: GESCHAEFT_FINANZ_MAX });
const HAEUSER = ["accountable", "dkb", "ethikbank", "grenke", "ing", "lexware", "n26", "revolut", "tide", "vivid"];
/** Die 13 Häuser, die seit VG2-04 (Elias, 23.11.2026) dazukommen, mit der Zahl ihrer Tarife bei Finanzfluss. */
const NEU: Record<string, number> = {
  bunq: 4, commerzbank: 4, "deutsche-bank": 4, finom: 3, fyrst: 3, gls: 1, holvi: 4, hvb: 1, kontist: 3, postbank: 4, qonto: 7, targobank: 3, wise: 1,
};
/** Zins offen: Der Anbieter schreibt nichts Ausdrückliches. Wise ist belegt mit Zins. */
/** VG12 (25.11.2026): bunq und Finom schriftlich ohne Zins aufs Geschäftskonto (Mailrunde VG10). */
/** VG14 (26.11.2026): Holvi und Postbank schriftlich ohne Zins aufs Geschäftskonto. VG16 (30.11.2026): Deutsche Bank (Mail 27.11.). */
const MAILRUNDE_GRUEN = ["bunq", "finom", "holvi", "postbank", "deutsche-bank"];
/** VG16 (30.11.2026): Kontist grün (Hilfe-Artikel vom 11.02.2026, Elias: „Der Beleg reicht“), Qonto je Plan (VG18, 01.12.2026, Elias: „Grün“ ab Tarif Smart, Zinsen nur nach Einschalten in der App: alle sieben Pläne grün). */
const OFFENE = Object.keys(NEU).filter((h) => h !== "wise" && h !== "kontist" && h !== "qonto" && !MAILRUNDE_GRUEN.includes(h));
/** VG17 (30.11.2026): Commerzbank nennt in der Mitteilung an Partner vom 20.11.2026 für Klassik und Premium 3,75 % p.a. Guthabenverzinsung: rot. Premium Plus und GründerAngebot bleiben offen. */
const COMMERZ_ROT = ["commerzbank-klassikgeschaeftskonto", "commerzbank-premiumgeschaeftskonto"];
const QONTO_GRUEN = ["qonto-starter", "qonto-basic", "qonto-smart", "qonto-premium", "qonto-essential", "qonto-business", "qonto-enterprise"];
/** VG3 KT Bank (23.11.2026): kein Tarif aus dem Finanzfluss-Vergleich, Werte von kt-bank.de. */
const KT_HAUS = "kt-bank";
const ausFinanzfluss = (liste: RohAnbieter[]) => liste.filter((a) => a.haus !== KT_HAUS);

describe("Geschäftskonto: Daten", () => {
  it("führt alle 71 Tarife von 23 Anbietern von Finanzfluss und dazu das KT GeschäftsKonto (VG3 KT Bank: 72 Tarife, 24 Anbieter), jede ID einmal, alphabetisch", () => {
    expect(geschaeftskontoVergleich).toHaveLength(72);
    expect(new Set(geschaeftskontoVergleich.map((a) => a.id)).size).toBe(72);
    expect([...new Set(geschaeftskontoVergleich.map((a) => a.haus))].sort()).toEqual([...HAEUSER, ...Object.keys(NEU), KT_HAUS].sort());
    const ist = geschaeftskontoVergleich.map((a) => `${a.name} ${a.produkt}`);
    expect(ist).toEqual([...ist].sort((a, b) => a.localeCompare(b, "de")));
  });

  it("hat von Tide 2, Vivid 9, N26 4, Lexware 2, Accountable 1, DKB 1, Grenke 3, EthikBank 1, ING 3 und Revolut 3 Tarifen", () => {
    const je = (h: string) => geschaeftskontoVergleich.filter((a) => a.haus === h).length;
    expect(HAEUSER.map(je)).toEqual([1, 1, 1, 3, 3, 2, 4, 3, 2, 9]);
  });

  it("hat von den 13 neuen Häusern genau die Zahl der Tarife von Finanzfluss (42), keiner der 71 Tarife fehlt", () => {
    const je = (h: string) => geschaeftskontoVergleich.filter((a) => a.haus === h).length;
    for (const [h, n] of Object.entries(NEU)) expect(je(h), h).toBe(n);
    expect(Object.values(NEU).reduce((s, n) => s + n, 0)).toBe(42);
    // VG3 KT Bank: Das KT GeschäftsKonto hat keine Finanzfluss-Zeile.
    expect(new Set(ausFinanzfluss(geschaeftskontoVergleich).map((a) => a.finanzfluss!.produkt)).size).toBe(71);
    expect(geschaeftskontoVergleich.find((a) => a.haus === KT_HAUS)!.finanzfluss).toBeUndefined();
  });

  it("belegt Zinsen, Dispo und Karte, wo ein Wert steht, mit Zitat und Adresse, die 29 ersten Zinsen nur auf der Domain des Anbieters", () => {
    // Accountable führt das Konto bei Swan und verweist in den AGB darauf („den Vertrag direkt mit Swan“).
    // Grenke: Das Preis- und Leistungsverzeichnis liegt bei Atruvia und ist von grenkebank.de/firmenkunden/geschaeftskonto.html verlinkt.
    const BANK: Record<string, string[]> = { "accountable.de": ["swan.io"], "grenkebank.de": ["atruvia.scene7.com"], "kontist.com": ["intercom.help"] };
    for (const a of geschaeftskontoVergleich) {
      for (const k of ["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit"]) {
        const q = a.quellen?.[k];
        expect(q?.url, `${a.id} ${k}`).toMatch(/^https:\/\//);
        // VG12 (25.11.2026): Antworten aus der Mailrunde tragen ihr Datum.
        // VG17: Commerzbank-Mitteilung an Partner vom 20.11.2026.
        // SEO118 R12: GLS-Preisaushang gültig ab 01.12.2026, gelesen 09.12.2026.
        expect(["20.11.2026", "23.11.2026", "25.11.2026", "26.11.2026", "27.11.2026", "30.11.2026", "09.12.2026"], `${a.id} ${k}`).toContain(q?.stand);
        // Ein gesetzter Wert (grün, rot) trägt ein wörtliches Zitat. Ein offener Wert nur, wo es etwas Wörtliches gibt.
        if (a.werte[k] !== "unbekannt") expect(q?.hinweis, `${a.id} ${k}`).toContain("„");
      }
      if (a.werte.zinsfreiAbStart === "gut") {
        const host = new URL(a.quellen!.zinsfreiAbStart.url!).hostname.replace(/^www\./, "");
        const domains = [a.domain!, ...(BANK[a.domain!] ?? [])];
        expect(domains.some((d) => host === d || host.endsWith(`.${d}`)), `${a.id}: Zins belegt mit ${host}`).toBe(true);
      }
    }
  });

  it("nennt als Kostenquelle den Finanzfluss-Vergleich mit Stand 11.11.2026, Vivid seit VW6D mit Vivids eigener Tarifseite", () => {
    for (const a of ausFinanzfluss(geschaeftskontoVergleich)) {
      if (a.haus === "vivid") {
        expect(a.quellen!.kontofuehrung.url, a.id).toContain("help-business.vivid.money");
        expect(a.quellen!.abheben.url, a.id).toContain("help-business.vivid.money");
        continue;
      }
      // DR31: FYRST BASE kostet laut eigenem Preisverzeichnis Freiberuflern und Gewerbe 0 €, die Quelle ist FYRST selbst.
      if (a.id === "fyrst-base") {
        expect(a.quellen!.kontofuehrung.url).toContain("fyrst.de");
        continue;
      }
      expect(a.quellen!.kontofuehrung.url).toBe("https://www.finanzfluss.de/vergleich/geschaeftskonto/");
      expect(a.quellen!.kontofuehrung.stand).toBe("11.11.2026");
    }
  });

  it("wertet bei den 29 ersten Tarifen Zinsen und Dispo grün und die Karte grün, nur Grenke Business (ohne Girocard, nur Kreditkarte) rot", () => {
    for (const a of geschaeftskontoVergleich.filter((x) => HAEUSER.includes(x.haus!))) {
      expect(a.werte.zinsfreiAbStart, a.id).toBe("gut");
      // DR33 (Elias DR33-02, 22.12.2026): Dispo nur auf Antrag zählt bei allen gleich, auch bei N26 Business (VW6D zurückgenommen).
      expect(a.werte.keinDispoAbStart, a.id).toBe("gut");
      expect(a.werte.karteOhneKredit, a.id).toBe(a.id === "grenke-business" ? "schlecht" : "gut");
    }
  });

  it("stellt den Zins bei den 5 offenen Häusern auf offen (kein Urteil), bei Wise auf rot, bei allen sieben Qonto-Plänen auf grün (Zinsen nur nach Einschalten in der App)", () => {
    for (const a of geschaeftskontoVergleich.filter((x) => OFFENE.includes(x.haus!))) {
      expect(a.werte.zinsfreiAbStart, a.id).toBe(COMMERZ_ROT.includes(a.id) ? "schlecht" : "unbekannt");
    }
    // VG17: Commerzbank Klassik und Premium rot, Beleg ist die Mitteilung des Anbieters an Partner vom 20.11.2026 (financeAds).
    for (const id of COMMERZ_ROT) {
      const q = geschaeftskontoVergleich.find((x) => x.id === id)!.quellen!.zinsfreiAbStart;
      expect(q.stand, id).toBe("20.11.2026");
      expect(q.hinweis, id).toContain("„Geschäftskonto Klassik, sowie Geschäftskonto Premium mit 3,75% p.a. Guthabenverzinsung (bisher 2,75% p.a. Guthabenverzinsung) - Aktionszeitraum/Laufzeit bis auf weiteres.“");
    }
    for (const a of geschaeftskontoVergleich.filter((x) => x.haus === "wise")) expect(a.werte.zinsfreiAbStart, a.id).toBe("schlecht");
    // VG18 (01.12.2026): Qonto Preisseite, Guthabenzinsen ab Smart nur nach Einschalten in der App (Elias: „Grün“), Starter und Basic ohne; am 30.11. war es rot, ersetzt.
    for (const a of geschaeftskontoVergleich.filter((x) => x.haus === "qonto")) expect(a.werte.zinsfreiAbStart, a.id).toBe("gut");
    // VG16: Kontist grün mit dem Hilfe-Artikel vom 11.02.2026, Dispo über das Hilfe-Center.
    for (const a of geschaeftskontoVergleich.filter((x) => x.haus === "kontist")) {
      expect(a.werte.zinsfreiAbStart, a.id).toBe("gut");
      expect(a.werte.keinDispoAbStart, a.id).toBe("gut");
      expect(a.quellen!.zinsfreiAbStart.hinweis, a.id).toContain("„Da bei Kontist by Shine keine Zinsen oder andere Kapitalerträge anfallen, ist ein Freistellungsauftrag bei uns nicht notwendig.“");
    }
    // VG3 KT Bank: 29 erste Tarife plus das KT GeschäftsKonto (Zins im Antrag wörtlich belegt).
    // VG12: dazu 4 Tarife bunq und 3 Tarife Finom, schriftlich belegt.
    for (const a of geschaeftskontoVergleich.filter((x) => MAILRUNDE_GRUEN.includes(x.haus!))) expect(a.werte.zinsfreiAbStart, a.id).toBe("gut");
    // VG14: dazu 4 Tarife Holvi und 4 Tarife Postbank. VG18: dazu die fünf Qonto-Pläne ab Smart (grün, Zinsen nur nach Einschalten in der App).
    expect(geschaeftskontoVergleich.filter((a) => a.werte.zinsfreiAbStart === "gut")).toHaveLength(59);
    // Wo der Bericht Dispo oder Karte nicht belegt, steht „offen“, nirgends rot.
    const offen = geschaeftskontoVergleich.filter((a) => !HAEUSER.includes(a.haus!) && (a.werte.keinDispoAbStart === "unbekannt" || a.werte.karteOhneKredit === "unbekannt")).map((a) => a.haus);
    // VG3 KT Bank: Auch beim KT GeschäftsKonto steht die Karte auf offen (die Bedingungen der Bank widersprechen sich).
    expect([...new Set(offen)].sort()).toEqual(["commerzbank", "hvb", "kt-bank"]);
    for (const a of geschaeftskontoVergleich.filter((x) => !HAEUSER.includes(x.haus!))) {
      expect(a.werte.keinDispoAbStart, a.id).not.toBe("schlecht");
      expect(a.werte.karteOhneKredit, a.id).not.toBe("schlecht");
    }
  });

  it("zeigt „Offen“ in der Zelle der offenen Konten, nie ein Wort wie haram oder unerlaubt", () => {
    const spalten = baueSpalten(geschaeftskontoAnzeige, GESCHAEFT_ZEILEN, "geschaeftskonto");
    for (const s of spalten) {
      const roh = geschaeftskontoVergleich.find((a) => a.id === s.id)!;
      for (const k of ["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit"])
        if (roh.werte[k] === "unbekannt") expect(s.werte[k].text, `${s.id} ${k}`).toBe("Offen");
    }
    expect(JSON.stringify(ALLE_ZINS_SAETZE)).not.toMatch(/haram|unerlaubt|verboten/i);
  });

  it("zeigt keinen Zinssatz, keine Rendite und kein Tagesgeld als Wert, Etikett oder Bonus", () => {
    for (const a of geschaeftskontoVergleich) {
      expect(a.etikett ?? null, a.id).toBeNull();
      for (const [k, w] of Object.entries(a.werte)) {
        if (typeof w === "string" && !["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit"].includes(k))
          expect(w, `${a.id} ${k}`).not.toMatch(/Zins|Rendite|p\.\s?a\.|Tagesgeld|Geldmarkt|Bonus|Prämie|Cashback/i);
      }
    }
    expect(JSON.stringify(GESCHAEFT_ZEILEN)).not.toMatch(/Rendite|Bonus|Prämie/i);
  });

  it("nennt Tides 150-Euro-Bonus nicht: die Bedingungen sind nicht belegt", () => {
    const text = JSON.stringify(geschaeftskontoVergleich.filter((a) => a.haus === "tide").map((a) => a.werte));
    expect(text).not.toMatch(/150/);
  });

  it("zeigt alle 72 Tarife (71 von Finanzfluss und das KT GeschäftsKonto, VG3 KT Bank): jede Zeile hat einen Wert, jeder Wert der Note ist belegt oder ausdrücklich offen", () => {
    expect(geschaeftskontoAnzeige).toHaveLength(72); // VG3 KT Bank: 71 von Finanzfluss plus KT GeschäftsKonto
    for (const a of geschaeftskontoVergleich) expect(luecken(a, "geschaeftskonto", GESCHAEFT_ZEILEN), a.id).toEqual([]);
  });

  it("lässt einen Tarif ohne Beleg aus der Anzeige fallen, nichts wird geschätzt", () => {
    const ohne = { ...geschaeftskontoVergleich[0], werte: { ...geschaeftskontoVergleich[0].werte, keinDispoAbStart: null } };
    expect(luecken(ohne, "geschaeftskonto", GESCHAEFT_ZEILEN)).toContain("keinDispoAbStart");
  });

  it("hat Kostenpunkte je Kriterium, nie über dem Höchstwert", () => {
    for (const a of geschaeftskontoVergleich) {
      expect(Object.keys(a.finanzPunkte!).sort(), a.id).toEqual(Object.keys(GESCHAEFT_FINANZ_MAX).sort());
      for (const [k, p] of Object.entries(a.finanzPunkte!)) {
        expect(p, `${a.id} ${k}`).toBeGreaterThanOrEqual(0);
        expect(p, `${a.id} ${k}`).toBeLessThanOrEqual(GESCHAEFT_FINANZ_MAX[k]);
      }
    }
  });

  it("rechnet die Kostenpunkte von Tide Lite wie in der Hand nach", () => {
    const tide = geschaeftskontoVergleich.find((a) => a.id === "tide-lite")!;
    // Kontoführung 0 € 60, Buchung 0,20 € 10, 5 frei 4, Fremdwährung 1 % 6, Abheben 2 € 0, Einzahlen nicht möglich 0, Debitkarte 14 und 6,
    // Apple und Google Pay 6, Unterkonten keine 0, DATEV 2, eigenes Tool 2, zwei Ident-Verfahren 4, Telefon und Chat 5, App 4,1 4, Niederlande AAA 18.
    expect(Object.values(tide.finanzPunkte!).reduce((s, x) => s + x, 0)).toBeCloseTo(141, 5);
  });

  it("nimmt bei widersprüchlichen Angaben den niedrigeren Wert (Lexware Solo 2 statt 4, Accountable 1 statt 10 Unterkonten)", () => {
    const u = (id: string) => geschaeftskontoVergleich.find((a) => a.id === id)!.werte.unterkonten;
    expect([u("lexware-solo"), u("lexware-plus"), u("accountable-geschaeftskonto")]).toEqual(["2", "4", "1"]);
  });

  it("hat zu jedem Filter eine Zeile", () => {
    for (const f of GESCHAEFT_FILTER) expect(GESCHAEFT_ZEILEN.some((z) => z.key === f.key), f.key).toBe(true);
  });
});

describe("Geschäftskonto: KT Bank (VG3 KT Bank, 23.11.2026)", () => {
  const kt = geschaeftskontoVergleich.find((a) => a.id === "kt-bank-geschaeftskonto")!;

  it("führt das KT GeschäftsKonto mit den belegten Werten von kt-bank.de und ohne Partnerlink", () => {
    expect(kt.name).toBe("KT Bank");
    expect(kt.produkt).toBe("GeschäftsKonto");
    expect(kt.domain).toBe("kt-bank.de");
    expect(kt.link).toBeUndefined();
    expect(partnerLinks.some((p) => p.kurzname === "kt-bank" && p.aktiv)).toBe(false);
    expect(kt.werte).toMatchObject({
      zinsfreiAbStart: "gut",
      keinDispoAbStart: "gut",
      karteOhneKredit: "unbekannt",
      kontofuehrung: "0 €",
      buchungen: "Unbegrenzt kostenlos",
      debitkarte: "Mastercard, 50 € im Jahr",
      einzahlen: "Nicht möglich",
      einlagensicherung: "Ja (Deutschland)",
    });
  });

  it("belegt Zins und Dispo wörtlich im Antrag auf kt-bank.de, die Karte bleibt offen und nie rot", () => {
    expect(kt.quellen!.zinsfreiAbStart.url).toBe("https://www.kt-bank.de/dokumente/antrag-geschaeftskonto/");
    expect(kt.quellen!.zinsfreiAbStart.hinweis).toContain("„Die Kontoführung erfolgt unverzinslich.“");
    expect(kt.quellen!.keinDispoAbStart.hinweis).toContain("„Ein Dispositionskredit wird nicht eingeräumt.“");
    expect(kt.quellen!.keinDispoAbStart.url).toBe("https://www.kt-bank.de/dokumente/antrag-geschaeftskonto/");
    expect(kt.werte.karteOhneKredit).toBe("unbekannt");
    expect(kt.quellen!.karteOhneKredit.hinweis).toMatch(/Antwort der KT Bank steht aus/);
    expect(kt.quellen!.karteOhneKredit.hinweis).not.toMatch(/widerspr/i);
  });

  it("nimmt alle Kosten von kt-bank.de statt von Finanzfluss und schreibt nichts hin, was die Bank nicht eindeutig sagt", () => {
    for (const k of ["kontofuehrung", "buchungen", "debitkarte", "abheben", "einzahlen", "unterkonten", "buchhaltung", "einlagensicherung", "fuerWen"]) {
      const q = kt.quellen![k];
      expect(q.url, k).toMatch(/^https:\/\/www\.kt-bank\.de\//);
      expect(q.stand, k).toBe("23.11.2026");
    }
    // Abheben (Produktseite dreimal, Verzeichnis einmal frei) und Unterkonten sind leer, die Rechtsformen offen.
    expect(kt.werte.abheben).toBe("Nicht eindeutig angegeben");
    expect(kt.werte.unterkonten).toBe("Nicht angegeben");
    expect([kt.werte.freiberufler, kt.werte.gewerbe, kt.werte.kapitalgesellschaft]).toEqual(["unbekannt", "unbekannt", "unbekannt"]);
    expect(kt.finanzPunkte!.abheben).toBe(0);
    expect(kt.finanzPunkte!.unterkonten).toBe(0);
  });

  it("ist belegt ohne Zins, ohne Abzug (Karte offen zieht nichts ab), mit Halal-Extra 0,5, nicht auf Platz 1", () => {
    const r = rang(geschaeftskontoAnzeige);
    const b = r.gerankt.find((x) => x.anbieter.id === "kt-bank-geschaeftskonto")!;
    expect(geschaeftStufe(b.anbieter)).toBe(0);
    expect(b.halal).toBe(5);
    expect(b.halalExtra).toBe(0.5);
    expect(b.platz).toBeGreaterThan(1);
    expect(zinsHinweis("geschaeftskonto", kt)).toMatch(/unverzinslich/);
  });
});

describe("Geschäftskonto: Partnerlinks", () => {
  it("setzt einen Link nur für einen aktiven Partner und sonst keinen", () => {
    for (const a of geschaeftskontoVergleich) {
      if (a.link) {
        const kurz = a.link.replace("/out/", "");
        expect(partnerLinks.some((p) => p.kurzname === kurz && p.aktiv), a.id).toBe(true);
      }
    }
    // Ein Tarif hat genau dann einen Link, wenn sein Partner aktiv ist (Tide: "tide", Vivid: "vivid-business" und "vivid-freelance", Accountable: "accountable").
    const aktiv = new Set(partnerLinks.filter((p) => p.aktiv).map((p) => p.kurzname));
    const partner: Record<string, string> = { tide: "tide", vivid: "vivid-business", accountable: "accountable", n26: "n26-business", bunq: "bunq", postbank: "postbank-business", "deutsche-bank": "deutsche-bank-business", finom: "finom" };
    // DR33: Die Freelance-Tarife von Vivid laufen über den Freelancer-Textlink („vivid-freelance“).
    const partnerVon = (a: (typeof geschaeftskontoVergleich)[number]) => (a.haus === "vivid" && a.produkt?.startsWith("Freelance") ? "vivid-freelance" : partner[a.haus!]);
    for (const a of geschaeftskontoVergleich) expect(Boolean(a.link), a.id).toBe(Boolean(partnerVon(a)) && aktiv.has(partnerVon(a)));
  });

  it("führt FINOM (financeAds 3542, Solo-Textlink, ohne Sub-ID) auf die eigene Startseite (LGB9, 30.12.2026)", () => {
    expect(partnerLinks.find((x) => x.kurzname === "finom")?.ziel).toBe("/dein-investmentstart/finom");
    expect(START_LINKS.finom).toBe("https://www.financeads.net/tc.php?t=87591C354266780T");
    expect(findStartPartner("finom")?.link).toBe(START_LINKS.finom);
    const finom = geschaeftskontoVergleich.filter((x) => x.haus === "finom");
    expect(finom.length).toBe(3);
    for (const a of finom) expect(a.link, a.id).toBe("/out/finom");
  });

  it("gibt Grenke, Lexware, EthikBank und ING nie einen Link", () => {
    for (const a of geschaeftskontoVergleich.filter((x) => ["grenke", "lexware", "ethikbank", "ing"].includes(x.haus!))) expect(a.link, a.id).toBeUndefined();
  });

  it("führt N26 Business über FinanceQuality 1782 (Werbemittel 24750) auf die Startseite (VG6-04, 25.11.2026)", () => {
    expect(partnerLinks.find((x) => x.kurzname === "n26-business")?.aktiv).toBe(true);
    expect(START_LINKS["n26-business"]).toBe("https://c.neqty.net/trck/eclick/d7289e91a9dbd18913cb4e1ded7f4674?subid={SUBID}");
    for (const a of geschaeftskontoVergleich.filter((x) => x.haus === "n26")) expect(a.link, a.id).toBe("/out/n26-business");
  });

  it("führt Tide (FinanceQuality 2001, Werbemittel 24773) und Vivid Business (financeAds 3448, Textlink 120568, seit VG20 01.12.2026) auf ihre Startseiten", () => {
    expect(partnerLinks.find((x) => x.kurzname === "tide")?.aktiv).toBe(true);
    expect(partnerLinks.find((x) => x.kurzname === "vivid-business")?.aktiv).toBe(true);
    expect(START_LINKS["tide"]).toBe("https://c.neqty.net/trck/eclick/c08c6723e82961bd3f02ae4edc5abe59?subid={SUBID}");
    expect(START_LINKS["vivid-business"]).toBe("https://www.financeads.net/tc.php?t=87591C3448120568T");
    for (const a of geschaeftskontoVergleich.filter((x) => x.haus === "tide")) expect(a.link, a.id).toBe("/out/tide");
    for (const a of geschaeftskontoVergleich.filter((x) => x.haus === "vivid")) expect(a.link, a.id).toBe(a.produkt?.startsWith("Freelance") ? "/out/vivid-freelance" : "/out/vivid-business");
  });

  it("führt die vier Freelance-Tarife von Vivid über financeAds 3448, Textlink Freelancer-Konto 120606, auf ihre eigene Startseite (DR33, 22.12.2026)", () => {
    const p = partnerLinks.find((x) => x.kurzname === "vivid-freelance")!;
    expect(p.aktiv).toBe(true);
    expect(p.ziel).toBe("/dein-investmentstart/vivid-freelance");
    expect(START_LINKS["vivid-freelance"]).toBe("https://www.financeads.net/tc.php?t=87591C3448120606T");
    const freelance = geschaeftskontoVergleich.filter((x) => x.haus === "vivid" && x.produkt?.startsWith("Freelance"));
    expect(freelance.map((a) => a.id).sort()).toEqual(["vivid-freelance-prime", "vivid-freelance-pro", "vivid-freelance-pro-plus", "vivid-freelance-standard"]);
    for (const a of freelance) expect(a.link, a.id).toBe("/out/vivid-freelance");
  });

  it("führt Accountable über financeAds ohne Sub-ID, Programm 3654, auf die Startseite", () => {
    const p = partnerLinks.find((x) => x.kurzname === "accountable")!;
    expect(p.aktiv).toBe(true);
    expect(p.ziel).toBe("/dein-investmentstart/accountable");
    expect(START_LINKS.accountable).toBe("https://www.financeads.net/tc.php?t=87591C3654128646T");
    expect(START_LINKS.accountable).not.toMatch(/SUBID|subid/i);
    expect(findStartPartner("accountable")?.link).toBe(START_LINKS.accountable);
    expect(geschaeftskontoVergleich.find((a) => a.id === "accountable-geschaeftskonto")!.link).toBe("/out/accountable");
  });
});

describe("Geschäftskonto: Rangfolge", () => {
  const stufe = geschaeftStufe;

  it("ordnet alle 72 Tarife (VG3 KT Bank: 71 plus KT GeschäftsKonto) mit Plätzen, keiner fällt heraus, keiner ist abgeraten", () => {
    const r = rang(geschaeftskontoAnzeige);
    expect(r.gerankt).toHaveLength(72);
    expect(r.nichtBewertet).toEqual([]);
    expect(r.abgeraten).toEqual([]);
    for (const b of r.gerankt) expect(b.note, b.anbieter.id).toBeGreaterThan(0);
  });

  it("ordnet nur nach der Note (Regel 25): 59 belegt ohne Zins, 10 offen, 3 belegt mit Zins (Wise, Commerzbank Klassik und Premium)", () => {
    const r = rang(geschaeftskontoAnzeige);
    const stufen = r.gerankt.map((b) => stufe(b.anbieter));
    expect(stufen.filter((x) => x === 0)).toHaveLength(59);
    expect(stufen.filter((x) => x === 1)).toHaveLength(10);
    expect(stufen.filter((x) => x === 2)).toHaveLength(3);
    // Ab Platz 2 fällt die angezeigte Note (Platz 1 darf nach Regel 6 vorgezogen sein).
    const noten = r.gerankt.slice(1).map((b) => b.note);
    expect(noten).toEqual([...noten].sort((x, y) => y - x));
  });

  it("macht nie einen offenen oder verzinsten Tarif zur Nummer 1 und rechnet sie ohne Urteil, nur mit belegten Punkten", () => {
    const r = rang(geschaeftskontoAnzeige);
    for (const b of r.gerankt.filter((x) => stufe(x.anbieter) > 0)) expect(b.uneingeschraenkt, b.anbieter.id).toBe(false);
    expect(r.gerankt[0].anbieter.werte.zinsfreiAbStart).toBe("gut");
    // Wise zahlt laut Anbieter Zinsen: 1,5 Abzug, die Kosten zählen weiter.
    const wise = r.gerankt.find((x) => x.anbieter.haus === "wise")!;
    expect(wise.halal).toBe(3.5);
    expect(wise.kosten).toBeGreaterThan(0);
    for (const b of r.gerankt.filter((x) => x.anbieter.haus === "qonto")) expect(b.halal, b.anbieter.id).toBe(5);
    for (const b of r.gerankt.filter((x) => x.anbieter.haus === "kontist")) expect(b.halal, b.anbieter.id).toBe(5);
    // DR34: Eine offene Zins-Frage zieht nichts ab, für alle gleich: fyrst-base hat 5, bleibt aber ohne Platz 1.
    const fyrst = r.gerankt.find((x) => x.anbieter.id === "fyrst-base")!;
    expect(fyrst.halal).toBe(5);
    expect(fyrst.uneingeschraenkt).toBe(false);
  });

  it("stellt Grenke Business wegen fehlender Girocard (nur Kreditkarte) ans Ende der belegten Stufe, nie auf Platz 1; Professional und Premium haben laut Preisverzeichnis eine Girocard", () => {
    const r = rang(geschaeftskontoAnzeige);
    const grenke = r.gerankt.filter((b) => b.anbieter.haus === "grenke");
    expect(grenke).toHaveLength(3);
    const business = grenke.find((b) => b.anbieter.id === "grenke-business")!;
    expect(business.uneingeschraenkt).toBe(false);
    expect(business.halal).toBe(4.75);
    for (const b of grenke.filter((x) => x.anbieter.id !== "grenke-business")) {
      expect(b.anbieter.werte.karteOhneKredit, b.anbieter.id).toBe("gut");
      expect(b.halal, b.anbieter.id).toBe(5);
      expect(b.anbieter.quellen!.karteOhneKredit.hinweis, b.anbieter.id).toContain("„Girocard – 0,00 Euro 0,00 Euro“");
      expect(b.anbieter.quellen!.debitkarte.url, b.anbieter.id).toContain("grenke_bank_PLV");
    }
    // Auch mit Partnerlink bleibt Grenke von Platz 1 weg.
    expect(rang(mitLink(geschaeftskontoAnzeige, "grenke")).gerankt[0].anbieter.haus).not.toBe("grenke");
  });

  it("gibt auch ohne Partnerlink die Nummer 1 nach Formel: Kasten und Liste folgen derselben Rechnung (Regel 20, 07.12.2026)", () => {
    const basis = ohneLinks(geschaeftskontoAnzeige);
    const sieger = siegerDerSeite(basis, "geschaeftskonto", GESCHAEFT_FINANZ_MAX);
    const r = rang(basis);
    // Platz 1 der Liste ist ein Konto ohne Einschränkung und derselbe Eintrag wie im Kasten, mit oder ohne Link.
    expect(r.gerankt[0].uneingeschraenkt).toBe(true);
    expect(sieger?.id).toBe(r.gerankt[0].anbieter.id);
    expect(r.gerankt[0].platz).toBe(1);
    expect(siegerDerSeite(geschaeftskontoAnzeige, "geschaeftskonto", GESCHAEFT_FINANZ_MAX)?.id).toBe(sieger?.id);
  });

  it("rankt unabhängig vom Link (Elias VG2-04, Regel 20 vom 07.12.2026): gleiche Reihenfolge und Noten mit und ohne Link, keine feste Spitze, keine Deckel", () => {
    const mit = rang(geschaeftskontoAnzeige);
    const ohne = rang(ohneLinks(geschaeftskontoAnzeige));
    expect(mit.gerankt.map((b) => b.anbieter.id)).toEqual(ohne.gerankt.map((b) => b.anbieter.id));
    expect(mit.gerankt.map((b) => b.note)).toEqual(ohne.gerankt.map((b) => b.note));
    // Jede Note ist die gerechnete (Regel 25): 5 × Punkte ÷ 238 + 0,5 − Kontoführung ÷ 1000 − Abzüge + Halal-Extra, höchstens 5.
    for (const b of mit.gerankt) {
      expect("noteGerechnet" in b, b.anbieter.id).toBe(false);
      const punkte = Object.keys(GESCHAEFT_FINANZ_MAX).reduce((s, k) => s + (b.anbieter.finanzPunkte?.[k] ?? 0), 0);
      const roh = Math.max(0, (punkte / 238) * 5 + 0.5 - (b.anbieter.monatspreis ?? 0) / 1000 - (5 - b.halal)) + (b.halalExtra ?? 0);
      expect(b.note, b.anbieter.id).toBeCloseTo(Math.min(5, roh), 2);
    }
    expect(nummerEins(mit).map((b) => b.anbieter.id)).toEqual(nummerEins(ohne).map((b) => b.anbieter.id));
    // Nummer 1 mit einem Link: Der Kasten der Seite hat dann einen Partnerlink, sonst einen normalen Link zur Seite des Anbieters.
    expect(siegerDerSeite(geschaeftskontoAnzeige, "geschaeftskonto", GESCHAEFT_FINANZ_MAX)?.link).toMatch(/^\/out\//);
  });

  it("zeigt den Kasten immer für Platz 1 und ändert die Reihenfolge nie, wenn ein Haus einen Link bekommt oder verliert", () => {
    const basis = rang(ohneLinks(geschaeftskontoAnzeige)).gerankt.map((b) => b.anbieter.id);
    const ersterId = siegerDerSeite(ohneLinks(geschaeftskontoAnzeige), "geschaeftskonto", GESCHAEFT_FINANZ_MAX)?.id;
    for (const haus of ["tide", "vivid", "n26", "accountable"]) {
      const liste = mitLink(ohneLinks(geschaeftskontoAnzeige), haus);
      expect(rang(liste).gerankt.map((b) => b.anbieter.id), haus).toEqual(basis);
      expect(siegerDerSeite(liste, "geschaeftskonto", GESCHAEFT_FINANZ_MAX)?.id, haus).toBe(ersterId);
    }
  });

  it("ändert die Note nie durch einen Link", () => {
    const ohne = new Map(rang(geschaeftskontoAnzeige).gerankt.map((b) => [b.anbieter.id, b.note]));
    for (const b of rang(mitLink(mitLink(geschaeftskontoAnzeige, "tide"), "vivid")).gerankt) expect(b.note, b.anbieter.id).toBe(ohne.get(b.anbieter.id));
  });

  it("liest in keinem Vergleich einen Link (Regel 20, 07.12.2026): `ANZEIGE_REIHENFOLGE` ordnet nach angezeigter Note, nie nach Link", () => {
    expect(ANZEIGE_REIHENFOLGE.has("geschaeftskonto")).toBe(false);
    for (const k of ["depot", "girokonto", "krypto"] as const) expect(ANZEIGE_REIHENFOLGE.has(k), k).toBe(true);
    const ohne = rang(geschaeftskontoAnzeige).gerankt.map((b) => b.anbieter.id);
    const mit = rang(mitLink(mitLink(geschaeftskontoAnzeige, "tide"), "vivid")).gerankt.map((b) => b.anbieter.id);
    expect(mit).toEqual(ohne);
  });
});

describe("Geschäftskonto: Sätze zu Zinsen", () => {
  const spalten = baueSpalten(geschaeftskontoAnzeige, GESCHAEFT_ZEILEN, "geschaeftskonto");

  it("gibt jedem Tarif einen Satz, der dem Beleg folgt", () => {
    for (const a of geschaeftskontoAnzeige) expect(zinsHinweis("geschaeftskonto", a), a.id).toBeTruthy();
    const satz = (id: string) => zinsHinweis("geschaeftskonto", geschaeftskontoAnzeige.find((a) => a.id === id)!);
    expect(satz("tide-lite")).toBe("Das Tagesgeldkonto wird automatisch mit eröffnet. Zahle dort nichts ein, dann fallen keine Zinsen an.");
    expect(satz("vivid-business-basic")).toBe("Zinsen gibt es nur auf dem Zinskonto, das du selbst eröffnen müsstest. Eröffne es nicht.");
    expect(satz("n26-business-go")).toMatch(/nicht verzinst/);
    expect(satz("ing-geschaeftskonto-m")).toMatch(/Business Extra-Konto/);
  });

  it("zeigt den Satz beim aufgeklappten Angebot", () => {
    for (const s of spalten) expect(s.werte.zinsfreiAbStart.zusatz, s.id).toBeTruthy();
  });

  it("verwechselt die Sätze der anderen Vergleiche nicht mit denen des Geschäftskontos", () => {
    expect(zinsHinweis("girokonto", { id: "n26-flex", haus: "n26", werte: { zinsfreiAbStart: "gut" } })).toMatch(/Tagesgeldkonto/);
    expect(zinsHinweis("girokonto", { id: "vivid-plus", haus: "vivid", werte: { zinsfreiAbStart: "gut" } })).toMatch(/Interest Rate Pocket/);
    expect(zinsHinweis("depot", { id: "n26-depot", haus: "n26", werte: { zinsfreiAbStart: "gut" } })).toMatch(/Tagesgeldkonto/);
    // Ein Haus, das nur in anderen Vergleichen einen Satz hat, bekommt im Geschäftskonto keinen.
    expect(zinsHinweis("geschaeftskonto", { id: "bbbank-konto", haus: "bbbank", werte: { zinsfreiAbStart: "gut" } })).toBeUndefined();
    expect(zinsHinweis("geschaeftskonto", { id: "n26-business-go", haus: "n26", werte: { zinsfreiAbStart: "teils" } })).toBeUndefined();
  });

  it("enthält bei den grünen Tarifen keinen Zinssatz und keine Prozentzahl, außer 0 % bei Grenke und EthikBank", () => {
    for (const a of geschaeftskontoAnzeige.filter((x) => x.werte.zinsfreiAbStart === "gut")) {
      const s = zinsHinweis("geschaeftskonto", a)!;
      const prozent = s.match(/\d[\d,.]*\s*%/g) ?? [];
      expect(prozent.every((p) => p.startsWith("0 %")), `${a.id}: ${s}`).toBe(true);
    }
    for (const s of ALLE_ZINS_SAETZE) expect(s).not.toMatch(/[–—]/);
  });

  it("sagt bei den 10 offenen Tarifen neutral „Noch offen“ und nennt den Anbieter, ohne Urteil und ohne Gedankenstrich", () => {
    const offene = geschaeftskontoAnzeige.filter((x) => x.werte.zinsfreiAbStart === "unbekannt");
    expect(offene).toHaveLength(10);
    for (const a of offene) {
      const s = zinsHinweis("geschaeftskonto", a)!;
      expect(s, a.id).toMatch(/^Noch offen: Wir fragen bei .+ nach, ob das Konto ohne Zinsen läuft\./);
      expect(s, a.id).toMatch(/Der Platz kann sich nach der Antwort ändern\.$/);
      expect(s, a.id).not.toMatch(/haram|halal|unerlaubt|verboten|[–—]/i);
    }
    for (const s of ALLE_OFFENEN_SAETZE) expect(s).not.toMatch(/[–—!]|Ticket|Gegenprobe|Chrome/i);
    // Commerzbank Premium Plus (offen): die Landingpage wirbt groß mit dem Tagesgeld, das steht im Satz, im Wortlaut.
    const comm = zinsHinweis("geschaeftskonto", geschaeftskontoAnzeige.find((x) => x.id === "commerzbank-premiumgeschaeftskonto-plus")!)!;
    expect(comm).toContain("„3,75% p.a. Guthabenszins“");
    expect(comm).toContain("Tagesgeldkonto");
    // VG17: Commerzbank Klassik und Premium sind rot, der Satz nennt die Mitteilung vom 20.11.2026 und das Ende ganz hinten.
    for (const id of COMMERZ_ROT) {
      const rot = zinsHinweis("geschaeftskonto", geschaeftskontoAnzeige.find((x) => x.id === id)!)!;
      expect(rot, id).toContain("3,75 % p.a. Guthabenverzinsung");
      expect(rot, id).toContain("20.11.2026");
    }
    // Postbank: seit VG14 schriftlich ohne Zins, das Zitat der Mail steht im Beleg.
    const pb = geschaeftskontoAnzeige.find((x) => x.id === "postbank-business-giro")!;
    expect(zinsHinweis("geschaeftskonto", pb)).toContain("verzinst dein Geschäftskonto nicht");
    expect(pb.quellen!.zinsfreiAbStart.hinweis).toContain("„Guthaben auf Geschäftskonten wird nicht verzinst.“");
  });

  it("sagt bei Wise, dass Cashback auf das Guthaben läuft und die Abmeldung jederzeit geht", () => {
    const wise = geschaeftskontoAnzeige.find((x) => x.id === "wise-business")!;
    const satz = zinsHinweis("geschaeftskonto", wise)!;
    expect(satz).toMatch(/Cashback/);
    expect(satz).toMatch(/Abmelden geht jederzeit/);
    expect(wise.quellen!.zinsfreiAbStart.hinweis).toContain("„Wise pays cashback each month based on the EUR, GBP and USD you hold in your Wise account.“");
    expect(wise.quellen!.zinsfreiAbStart.url).toBe("https://wise.com/help/articles/b8sVSdAzytqVamfajSirb/how-does-balance-cashback-work");
    // Die Sätze zu den anderen Vergleichen bleiben.
    expect(zinsHinweis("depot", { id: "wise-x", haus: "wise", werte: { zinsfreiAbStart: "teils" } })).toMatch(/Melde dich davon ab/);
  });

  it("nennt das Verwahrentgelt nur bei N26 und Lexware, nur im Geschäftskonto, ohne Gedankenstrich", () => {
    expect(verwahrAchtung("geschaeftskonto", { haus: "n26" })).toMatch(/50\.000 €/);
    expect(verwahrAchtung("geschaeftskonto", { haus: "lexware" })).toMatch(/100\.000 €/);
    expect(verwahrAchtung("geschaeftskonto", { haus: "tide" })).toBeUndefined();
    expect(verwahrAchtung("girokonto", { haus: "n26" })).toBeUndefined();
    for (const s of ALLE_ACHTUNG_SAETZE) expect(s).not.toMatch(/[–—]/);
    const n26 = spalten.find((s) => s.id === "n26-business-go")!;
    expect(n26.werte.zinsfreiAbStart.achtung).toMatch(/Verwahrentgelt/);
    expect(spalten.find((s) => s.id === "tide-lite")!.werte.zinsfreiAbStart.achtung).toBeUndefined();
  });
});

describe("Geschäftskonto: Texte", () => {
  it("sagt wahr, wie die Note entsteht: Punkte, Teiler 238, Abzug bei Zinsen, Halal-Extra, ohne „beliebt“ und ohne Änderungshinweis (Elias DR34-01)", () => {
    for (const t of [sortiertSatzGeschaeft(), reihenfolgeAntwortGeschaeft()]) {
      expect(t).not.toMatch(/beliebt|Lesern/i);
      expect(t).not.toMatch(/zur Hälfte|drei Gruppen|ganz hinten/);
      expect(t).not.toMatch(/geändert|aufgehoben|neu gewichtet|früher|bisher|seit dem/i);
      expect(t).not.toMatch(/[–—]/);
    }
    expect(reihenfolgeAntwortGeschaeft()).toMatch(/60 Punkte.*33.*248 Punkte/);
    expect(reihenfolgeAntwortGeschaeft()).toMatch(/÷ 238/);
    expect(reihenfolgeAntwortGeschaeft()).toMatch(/1,5 Punkte/);
  });
});

describe("Geschäftskonto: Seite", () => {
  // Der Server-Render meldet useLayoutEffect, das im Browser läuft. Die Meldung ist hier ohne Belang.
  const leise = vi.spyOn(console, "error").mockImplementation(() => undefined);
  const html = renderToString(createElement(MemoryRouter, { initialEntries: ["/vergleich/geschaeftskonto"] }, createElement(VergleichGeschaeftskonto)));
  leise.mockRestore();

  it("trägt Titel und Unterzeile wie Finanzfluss", () => {
    expect(html).toContain("Geschäftskonto Vergleich 2026");
    expect(html).toContain("Die besten Geschäftskonten für Muslime 12/2026");
  });

  it("zeigt mit Link an Platz 1 (N26 Business, VG6-04) den Kasten und trägt alle Konten mit den Kennzahlen 72, 59 und 12 (VG3 KT Bank, VG14, VG16, VG18) und „Offen“ in den Zellen", () => {
    expect(html).toContain('aria-label="Bestes Geschäftskonto"');
    expect(html).toContain("Offen");
    expect(html).toContain("Wise");
    expect(html).toContain("Qonto Enterprise");
    expect(html).not.toMatch(/Aktion: \d/);
    expect(html).not.toMatch(/Geldmarktfonds-Rendite/);
    const text = html.replace(/<svg.*?<\/svg>/gs, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    // Mit Kasten zeigt die Seite die Kennzahlen im Kopf wie die anderen Vergleiche (72 überprüft, 45 ohne Zinsen nutzbar).
    expect(text).toMatch(/72 Überprüfte Konten/);
    expect(text).toMatch(/59 Ohne Zinsen nutzbar/);
    expect(text).toContain("Zusätzlich ist die KT Bank drin (Angaben von kt-bank.de, Stand 23.11.2026)");
  });

  it("hat fünf Fragen, darunter die zu Zinskonten ohne Urteil eines Gelehrten (VG22: höchstens 10 Fragen je Seite, zwei neue Fragen stehen in geschaeftsFragen)", () => {
    expect(GESCHAEFT_FAQ).toHaveLength(5);
    const fragen = GESCHAEFT_FAQ.map((f) => f.frage);
    for (const f of ["Ist ein Geschäftskonto Pflicht?", "Welche Rechtsform passt zu welchem Konto?", "Sind Zinskonten und Geldmarktfonds bei Geschäftskonten erlaubt?", "Was kostet ein Geschäftskonto?", "Wie entsteht die Reihenfolge?"])
      expect(fragen).toContain(f);
    const zins = GESCHAEFT_FAQ.find((f) => f.frage.startsWith("Sind Zinskonten"))!;
    expect(zins.antwort).toMatch(/^Das sind Zinsprodukte\. Wir empfehlen sie nicht/);
    const alles = JSON.stringify(GESCHAEFT_FAQ);
    expect(alles).not.toMatch(/Sheikh|Fatwa|Hourani|ist haram|ist halal|Gedankenstrich|[–—]/i);
    expect(GESCHAEFT_FAQ.find((f) => f.frage === "Wie entsteht die Reihenfolge?")!.antwort).toBe(reihenfolgeAntwortGeschaeft());
  });

  it("VG22: die Seite fragt „Welches Geschäftskonto ist halal?“ und „Ist ein Geschäftskonto ein Girokonto?“, Antworten nur aus den Daten, höchstens 10 Fragen", () => {
    const alle = [...geschaeftsFragen(), ...GESCHAEFT_FAQ];
    expect(alle.length).toBeLessThanOrEqual(10);
    const halal = alle.find((f) => f.frage === "Welches Geschäftskonto ist halal?")!;
    expect(halal.antwort).toContain(`Von den ${geschaeftskontoAnzeige.length} Konten`);
    expect(halal.antwort).toContain(`zahlen ${geschaeftskontoAnzeige.filter((a) => a.werte.zinsfreiAbStart === "gut").length} keinen Guthabenzins auf das Hauptkonto`);
    expect(halal.antwort).toContain(`Bei ${geschaeftskontoAnzeige.filter((a) => a.werte.keinDispoAbStart === "gut").length} wird kein Dispo eingeräumt`);
    expect(alle.find((f) => f.frage === "Ist ein Geschäftskonto ein Girokonto?")!.antwort).toMatch(/^Ja, im Kern ist ein Geschäftskonto ein Girokonto für geschäftliche Zahlungen/);
    expect(alle.some((f) => /Schufa/i.test(f.frage))).toBe(false);
    expect(JSON.stringify(alle)).not.toMatch(/[–—]/);
  });

  it("nennt in der Kostenfrage die Spanne aus den Daten", () => {
    const k = GESCHAEFT_FAQ.find((f) => f.frage === "Was kostet ein Geschäftskonto?")!.antwort;
    expect(k).toContain("von 0 € bis 319 €"); // VW6D: Vivid Enterprise+ 319 € laut Vivid (vorher Finanzfluss 296,31 €)
    const kostenlos = geschaeftskontoAnzeige.filter((a) => a.werte.kontofuehrung === "0 €").length;
    expect(k).toContain(`${zahlwort(kostenlos, true)} Konten in dieser Liste haben keine Kontoführung`);
  });
});

describe("Geschäftskonto: Reihenfolge nach VG16 (Elias, 30.11.2026: „erstmal alle Anbieter geordnet sortiert und anständig begründet“)", () => {
  it("Qonto: Starter und Basic ohne Guthabenzinsen (Qonto-Seite), ab Smart grün mit der Zeile der Preisseite und dem Satz zur Aktivierung in der App, Karte als Debit Mastercard belegt", () => {
    const qonto = geschaeftskontoVergleich.filter((a) => a.haus === "qonto");
    expect(qonto).toHaveLength(7);
    for (const a of qonto) {
      expect(a.werte.karteOhneKredit, a.id).toBe("gut");
      expect(a.quellen!.karteOhneKredit.hinweis, a.id).toContain("„Qonto bietet physische und virtuelle Debit Mastercard Karten an.“");
      expect(a.quellen!.zinsfreiAbStart.stand, a.id).toBe("30.11.2026");
    }
    for (const id of QONTO_GRUEN.slice(0, 2)) {
      const q = qonto.find((a) => a.id === id)!.quellen!.zinsfreiAbStart;
      expect(q.hinweis).toContain("„Guthabenzinsen gibt es ab dem Smart Plan für berechtigte Kund:innen.“");
    }
    const smart = qonto.find((a) => a.id === "qonto-smart")!.quellen!.zinsfreiAbStart;
    expect(smart.url).toBe("https://qonto.com/de/pricing");
    expect(smart.hinweis).toContain("„Bis zu 50.000 €: 5 % Zinsen p.a. für Neukund:innen für 2 Monate, danach 1,5 % p.a. variabel“");
    expect(zinsHinweis("geschaeftskonto", geschaeftskontoAnzeige.find((a) => a.id === "qonto-starter")!)).toMatch(/Starter zahlt Qonto keine Guthabenzinsen/);
    expect(smart.hinweis).toContain("Aktivierung in der App erforderlich");
    for (const a of qonto) expect(a.werte.zinsfreiAbStart, a.id).toBe("gut");
    expect(zinsHinweis("geschaeftskonto", geschaeftskontoAnzeige.find((a) => a.id === "qonto-smart")!)).toMatch(/nur, wenn du sie in der App einschaltest/);
  });

  it("Lesertexte nennen keinen Widerspruch zwischen Quellen, nur das Ergebnis (Elias 30.11.2026), die Zitate bleiben", () => {
    for (const a of geschaeftskontoVergleich) {
      for (const [k, q] of Object.entries(a.quellen ?? {})) expect(q?.hinweis ?? "", `${a.id} ${k}`).not.toMatch(/widerspr|sagt dagegen|Dagegen /i);
    }
    const wise = geschaeftskontoVergleich.find((a) => a.id === "wise-business")!.quellen!.zinsfreiAbStart.hinweis!;
    expect(wise).toContain("„Wise pays cashback each month based on the EUR, GBP and USD you hold in your Wise account.“");
    expect(wise).toContain("personal and business customers in Europe");
    expect(wise).not.toContain("will not earn any interest");
    const kt = geschaeftskontoVergleich.find((a) => a.id === "kt-bank-geschaeftskonto")!.quellen!;
    expect(kt.karteOhneKredit.hinweis).toBe("Karte offen, Antwort der KT Bank steht aus. Der Platz kann sich danach ändern.");
    expect(kt.abheben.hinweis).not.toMatch(/Mastercard-Business-Seite|Verzeichnis/);
  });

  it("jeder Tarif eines Hauses mit mehreren Tarifen trägt einen Satz, was ihn von den anderen unterscheidet (65 Tarife, 17 Häuser)", () => {
    const mehrfach = geschaeftskontoVergleich.filter((a) => geschaeftskontoVergleich.filter((x) => x.haus === a.haus).length > 1);
    expect(mehrfach).toHaveLength(65);
    expect(new Set(mehrfach.map((a) => a.haus)).size).toBe(17);
    for (const a of mehrfach) expect(PRODUKT_UNTERSCHIEDE.geschaeftskonto[a.id], a.id).toBeDefined();
    expect(Object.keys(PRODUKT_UNTERSCHIEDE.geschaeftskonto)).toHaveLength(65);
    const spalten = baueSpalten(geschaeftskontoAnzeige, GESCHAEFT_ZEILEN, "geschaeftskonto");
    for (const s of spalten) expect(Boolean(s.unterschied), s.id).toBe(Boolean(PRODUKT_UNTERSCHIEDE.geschaeftskonto[s.id]));
  });

  it("Unterschied-Sätze nennen echte Unterschiede: N26 Smart, Go und Metal die 10 Unterkonten und die freien Abhebungen, teurere Tarife ohne Mehrwert sagen das ehrlich", () => {
    const u = PRODUKT_UNTERSCHIEDE.geschaeftskonto;
    for (const id of ["n26-business-smart", "n26-business-go", "n26-business-metal"]) expect(u[id].satz, id).toContain("10 Unterkonten");
    expect(u["n26-business-metal"].satz).toContain("8 Bargeldabhebungen");
    expect(u["vivid-freelance-pro-plus"].satz).toMatch(/[Ii]n den Kriterien dieses Vergleichs bietet es nicht mehr als Freelance Pro\./);
    for (const x of Object.values(u)) expect(x.satz).not.toMatch(/dieselben wie bei den anderen/);
  });

  it("die Reihenfolge ist stabil: Platz folgt aus Stufe, Note und den Kriterien, nie von Hand, und mit Platz 1 auch ohne Link (Regel 20, 07.12.2026)", () => {
    const r = rang(geschaeftskontoAnzeige);
    // Regel 25: die angezeigte Note ordnet, keine Stufe; Platz 1 darf vorgezogen sein (Regel 6).
    r.gerankt.slice(2).forEach((b, i) => {
      const p = r.gerankt[i + 1];
      expect(b.note, `${b.anbieter.id} nach ${p.anbieter.id}`).toBeLessThanOrEqual(p.note);
    });
    // VG17: Commerzbank Klassik und Premium zahlen laut Anbieter Zinsen (3,75 % p.a., Mitteilung vom 20.11.2026), dazu Wise: alle drei unter den letzten vier.
    expect(r.gerankt.slice(68).filter((b) => b.anbieter.werte.zinsfreiAbStart === "schlecht")).toHaveLength(3);
  });
});
