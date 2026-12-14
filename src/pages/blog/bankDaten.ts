import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { giroAnzahl, giroReihe, giroTop3, kontofuehrung } from "@/data/giroRatgeber";
import { GIRO_FINANZ_MAX } from "@/data/finanzMax";
import { rangfolge } from "@/lib/rangfolge";
import { anzeigeNote } from "@/lib/anzeigeNote";

/**
 * Gemeinsame Daten der Bank-Seite (/blog/islamische-bank-deutschland) und der KT-Bank-Seite (/blog/kt-bank-erfahrungen), SEO106 B4a (05.12.2026).
 * Jede Zahl und jeder Platz kommt aus dem Girokonto-Vergleich (`girokontoAnzeige`, `giroReihe`), nie von Hand. Die kurzen Zellen der Tabellen
 * (Bargeld einzahlen, Zinsen laut Anbieter) stehen hier wörtlich; ein Test prüft sie gegen die Felder der Daten, damit sie nicht still veralten.
 * Ersetzt kontoAlternative.tsx (Vorlage der Seiten Revolut-, N26-, Sparkasse-Alternative, die nie live waren und weggefallen sind).
 */

export const GIRO = "/vergleich/girokonto";
/** Linktext zum Girokonto-Vergleich wie überall auf der Seite (ankertexte.ts, „Halal Girokonto Vergleich“). */
export const ANKER_GIRO = ANKER_VERGLEICH[GIRO];
export const MATCH_ZIEL_KONTO = "/check?art=konto";

export type Anzeige = (typeof girokontoAnzeige)[number];
export const daten = (id: string): Anzeige => {
  const a = girokontoAnzeige.find((x) => x.id === id);
  if (!a) throw new Error(`${id} fehlt im Girokonto-Vergleich`);
  return a;
};
export const w = (a: Anzeige, feld: string) => String((a.werte as Record<string, unknown>)[feld] ?? "");
/** „2,50€“ aus den Daten als „2,50 €“ mit festem Leerzeichen. */
export const geld = (s: unknown) => String(s ?? "").replace(/\s?€/g, "\u00a0€");
/** „0 €“ oder „0€“: kostet nichts, ohne Bedingung. */
export const istNull = (s: unknown) => /^0\s?€$/.test(String(s ?? "").replace(/\u00a0/g, " "));
export const kontoGratis = (id: string) => istNull(w(daten(id), "kontofuehrung"));
export const platzVon = (id: string) => giroReihe.findIndex((a) => a.id === id) + 1;

/**
 * SEO118 R14a (09.12.2026, Elias SEO118-07: „Keine Gesamtnote“, „0,5 Prozentpunkte Extras … schiebt das KT Bank nur vom Platz … auf Platz …“):
 * unsere Note und unser Platz aus derselben Rangfolge wie der Girokonto-Vergleich (`rangfolge`, `GIRO_FINANZ_MAX`), angezeigt wie dort (`anzeigeNote`,
 * abgerundet). `ohneHalalExtra` rechnet dieselbe Note ohne das Halal-Extra (Regel 19, `src/data/halalExtra.ts`) und zählt, wie viele Konten dann davor stünden.
 */
const GIRO_RANG = rangfolge(girokontoAnzeige, "girokonto", { finanzMax: GIRO_FINANZ_MAX });
const komma = (n: number) => n.toFixed(1).replace(".", ",");
const bewertetVon = (id: string) => {
  const b = GIRO_RANG.gerankt.find((x) => x.anbieter.id === id);
  if (!b) throw new Error(`${id} ist im Girokonto-Vergleich nicht bewertet`);
  return b;
};
/** Note wie im Girokonto-Vergleich, etwa „5,0“. */
export const noteVon = (id: string) => komma(anzeigeNote(bewertetVon(id).note));
/** Note und Platz ohne das Halal-Extra; `extra` ist 0, wenn das Konto keins hat. */
export const ohneHalalExtra = (id: string) => {
  const b = bewertetVon(id);
  const extra = b.halalExtra ?? 0;
  const exakt = b.noteExakt - extra;
  return {
    extra,
    note: komma(anzeigeNote(Math.round(exakt * 100) / 100)),
    platz: 1 + GIRO_RANG.gerankt.filter((x) => x.anbieter.id !== id && x.noteExakt > exakt).length,
  };
};

export const KT_ID = "kt-bank-girokonto";
export const NR_EINS = giroReihe[0];
export const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
export const GIRO_LOGOS = giroTop3.map(({ id, name, domain }) => ({ id, name, domain }));
export { giroAnzahl, giroReihe };

/** Bargeld einzahlen in kurzen Worten (die Daten haben dort lange Sätze); Test: „nicht möglich“ steht nur, wo die Daten es sagen. */
export const EINZAHLEN_KURZ: Record<string, string> = {
  "kt-bank-girokonto": "nicht möglich, nur per Überweisung",
  "norisbank-top-girokonto": "kostenlos an Automaten der Deutschen Bank",
  "bbbank-bettersmart": "kostenlos in BBBank-Filialen",
  "consorsbank-girokonto": "nicht möglich",
  "trade-republic-girokonto": "nicht möglich",
  "dkb-girokonto": "1,5 % per Cash im Shop",
  "meine-bank-mein-girokonto": "nicht möglich",
  "revolut-standard": "nicht möglich",
  "n26-standard": "1,5 % bei Handelspartnern",
  "hamburger-sparkasse-haspajoker": "möglich",
};

/**
 * Zinsen aufs Guthaben, wie der Anbieter es schreibt, kurz für die Tabelle. Steht nur bei Konten, deren Feld `zinsfreiAbStart` im Vergleich „gut“
 * ist (Beleg je Konto in `quellen.zinsfreiAbStart`, Sätze in zinsHinweise.ts); sonst wirft `zinsKurz`, damit nie „keine“ an einem Konto mit Zinsen steht.
 */
const ZINSEN_KURZ: Record<string, string> = {
  "kt-bank-girokonto": "keine",
  "norisbank-top-girokonto": "keine, Tagesgeld leer lassen",
  "bbbank-bettersmart": "keine",
  "consorsbank-girokonto": "keine",
  "trade-republic-girokonto": "nur, wenn du sie einschaltest",
  "dkb-girokonto": "0 %",
  "revolut-standard": "keine, Tagesgeld leer lassen",
};
export const zinsKurz = (id: string) => {
  const a = daten(id);
  if (a.werte.zinsfreiAbStart !== "gut" || !ZINSEN_KURZ[id]) throw new Error(`${id}: keine Zinsangabe`);
  return ZINSEN_KURZ[id];
};

/** 0 nicht möglich, 1 gegen Gebühr, 2 kostenlos oder möglich. */
export const einzahlenStufe = (id: string) => {
  const k = EINZAHLEN_KURZ[id] ?? "";
  return !k || /nicht möglich/.test(k) ? 0 : /%/.test(k) ? 1 : 2;
};
export const hatGirocard = (id: string) => /^\d/.test(w(daten(id), "girocard"));

/**
 * KT Bank, Mastercard-Seite der Bank (https://www.kt-bank.de/privatkunden/konten-karten/mastercard/, per curl gelesen am 05.12.2026): „Virtuelle Karte“
 * „0 €“ „kostenlos“, „Physische Karte“ „30 €“ „pro Jahr“; „Mit der physischen Karte heben Sie dreimal im Monat an jedem Geldautomaten weltweit kostenlos
 * Euro ab.“ und Fußnote „Bargeldabhebungen sind nur bei Abhebungen in Euro bis zu dreimal im Monat gebührenfrei.“ Unser Vergleich führt nur die Karte aus
 * Plastik („Mastercard, 2,50€“ im Monat, Finanzfluss 09/2026) und „3“ Abhebungen; ob die virtuelle Karte in die Note zählt, entscheidet Elias (Prüfung 9,
 * Notiz pruefung9-bau.md). Die Zellen hier sagen beides, ein Test hält sie an den Daten (2,50 € im Monat = 30 € im Jahr, 3 Abhebungen).
 */
export const KT_KARTE_ZELLE = "Mastercard virtuell 0 €, als Plastikkarte 2,50 €";
export const KT_ABHEBEN_ZELLE = "3 im Monat in Euro, mit der Plastikkarte";
export const KT_MASTERCARD_QUELLE = "https://www.kt-bank.de/privatkunden/konten-karten/mastercard/";
/** KT Bank, Filial-Seite der Bank (https://www.kt-bank.de/kundenservice/filialen/, gelesen 06.12.2026, Quellenblatt 08): Berlin, Frankfurt, Köln, München. Die FAQ Allgemeines (05.12.2026) nennt zusätzlich Mannheim; die Filial-Seite gilt (Elias-Auftrag E1, 06.12.2026). */
export const KT_FILIAL_STAEDTE = ["Berlin", "Frankfurt", "Köln", "München"] as const;
export const KT_FAQ_ALLGEMEIN = "https://www.kt-bank.de/kundenservice/faq/allgemeines/";
/**
 * KT Bank über sich auf der Seite ihres Geschäftskontos (https://www.kt-bank.de/firmenkunden/konten/geschaeftskonto/, per curl gelesen am 05.12.2026):
 * „Als erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell unterstützen wir Ihr Unternehmen …“.
 */
export const KT_EINZIGE_QUELLE = "https://www.kt-bank.de/firmenkunden/konten/geschaeftskonto/";

/** Eine Zeile der Kontentabelle: Kontoführung mit Bedingung, Karte, Bargeld abheben, Bargeld einzahlen, Zinsen laut Anbieter. */
export const tabellenZeile = (id: string) => {
  const a = daten(id);
  const girocard = hatGirocard(id) ? `Girocard ${geld(w(a, "girocard"))}` : "";
  const debit = /^(\w+),\s*(.+)$/.exec(w(a, "debitkarte"));
  const marke = debit ? debit[1].replace(/^VISA$/, "Visa") : "";
  const debitText = debit ? `${marke} ${geld(debit[2])}` : "";
  const abheben = w(a, "abhebungen");
  return {
    kosten: geld(kontofuehrung(a)),
    karte: id === KT_ID ? KT_KARTE_ZELLE : [girocard, debitText].filter(Boolean).join(", "),
    abheben: id === KT_ID ? KT_ABHEBEN_ZELLE : /^Unbegrenzt$/i.test(abheben)
      ? "unbegrenzt"
      : /^(\d+) \(max\. ([\d.]+)\s?€\)$/.test(abheben)
        ? abheben.replace(/^(\d+) \(max\. ([\d.]+)\s?€\)$/, "$1 im Monat, bis $2\u00a0€")
        : `${abheben} im Monat`,
    einzahlen: EINZAHLEN_KURZ[id] ?? "",
  };
};

/** „die Norisbank“, „die KT Bank“, aber „Trade Republic“, „Revolut“: der Name mit Artikel im Satz. */
export const artikel = (name: string) => (["KT Bank", "Norisbank", "BBBank", "Consorsbank", "DKB"].includes(name) ? `die ${name}` : name);
export const nennen = (namen: string[]) => (namen.length > 1 ? `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}` : (namen[0] ?? ""));
