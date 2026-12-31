/**
 * Der große persönliche Vergleich hinter dem Selbsttest (/check/vergleich, Elias 31.12.2026: „du willst das Ganze als mit jedem Kriterium verglichen …
 * richtig geil dargestellt, dass die Leute richtigen Mehrwert sehen“). Reine Rechnung im Browser aus den Antworten, nichts davon geht an einen Server.
 *
 * - Die Empfehlung ist immer dieselbe wie im kleinen Ergebnis (`ergebnisAus`), Prozent inklusive.
 * - Die weiteren Spalten folgen der Rangfolge des Vergleichs (`werteAus`), ohne eigene Sortierung. Weggelassen wird nur, was der Antwort widerspricht
 *   (viel Bargeld: kein Konto, bei dem man nichts einzahlen kann; Gold: kein Depot ohne Edelmetalle).
 * - Jeder Wert kommt aus `girokontoAnzeige` oder `depotAnzeige`. Hier wird nur gekürzt, nie ergänzt: Was fehlt, steht als „–“ da.
 * - Die Spalte „heute“ nimmt nur Werte des eigenen Hauses. Bei der Sparkasse ist es das Konto HaspaJoker der Hamburger Sparkasse, und genau das steht darüber.
 */
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { GIRO_FINANZ_MAX, girokontoVergleich } from "@/data/girokontoVergleich";
import { bankNachId, KEINE_BANK, type BankWahl } from "@/data/bankSuche";
import { depotNachId } from "@/data/depotSuche";
import { FLATEX_RISIKO, flatexWertHinweis, istFlatexDepot } from "@/data/flatexHinweise";
import { artVon, ergebnisAus, outLink, type Anbieter, type Antworten } from "@/data/halalFinanzCheck";
import { KONTOPREISE } from "@/data/kontopreise";
import { kostenKurz } from "@/data/kostenKurz";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { anzeigeNote } from "@/lib/anzeigeNote";
import { werteAus } from "@/lib/vergleichAssistent";
import { NORIS_EIGNUNG } from "@/data/norisEignung";

/** `warn`: Zinsen oder Dispo der Bank, wie im kleinen Ergebnis mit rotem Kreuz. Alles andere bleibt ohne Farbe. */
export type DZelle = { art: "ja" | "nein" | "wert" | "leer"; text: string; klein?: string; warn?: boolean };
export type DZeile = { key: string; label: string; wichtig: boolean; zellen: DZelle[] };
export type DGruppe = { titel: string; zeilen: DZeile[] };
export type DSpalte = {
  id: string;
  name: string;
  domain?: string;
  rolle: "heute" | "match" | "weitere";
  /** Unter dem Namen: das Konto, aus dem die Werte der heutigen Bank stammen. */
  unter?: string;
  note?: number;
};
/** Wie im Chat des Selbsttests: `du` ist die eigene Antwort, `darum` die Antwort von Elias. */
export type DGrund = { du: string; darum: string };
export type DAnders = { wenn: string; name: string; domain?: string; text: string; link: string; partner: boolean; risiko?: string };
export type DSchritt = { id: string; titel: string; text: string };
export type VergleichsDokument = {
  art: "konto" | "depot";
  /** Ob die Bank oder das Depot von heute schon die Empfehlung ist. */
  schonDa: boolean;
  match: { id: string; name: string; domain?: string; passung: number; knopf: string; link: string; partner: boolean; preis: string; hinweis?: string; risiko?: string };
  antworten: string[];
  gruende: DGrund[];
  spalten: DSpalte[];
  gruppen: DGruppe[];
  /** Anzahl der Kriterien in der Tabelle, gezählt. */
  punkte: number;
  /** Zahl der Konten oder Depots im Vergleich, aus denen gewählt wurde. */
  imVergleich: number;
  anders: DAnders[];
  schritte: DSchritt[];
  /** Nur Konto mit bekannter Bank: Startwert des Gebührenrechners. */
  heute?: { name: string; dativ: string; gebuehr: number | null; beispiel?: string };
};

const nbsp = (s: string) => s.replace(/(\d)\s?€/g, "$1\u00a0€").replace(/(\d)\s?%/g, "$1\u00a0%");
const LEER: DZelle = { art: "leer", text: "–" };
const wert = (text: string, klein?: string): DZelle => ({ art: "wert", text: nbsp(text), ...(klein ? { klein: nbsp(klein) } : {}) });
const JA: DZelle = { art: "ja", text: "Ja" };
const NEIN: DZelle = { art: "nein", text: "Nein" };
const fehlt = (v: unknown) => v === undefined || v === null || v === "" || v === "unbekannt";
const euro = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}\u00a0€`;

type Kuerzer = (v: unknown, id: string, alle: Record<string, unknown>) => DZelle;
const jaNein: Kuerzer = (v) => (fehlt(v) ? LEER : v === true || v === "gut" ? JA : v === false || v === "schlecht" ? NEIN : wert(String(v)));
const roh: Kuerzer = (v) => (fehlt(v) ? LEER : wert(String(v)));
const stern: Kuerzer = (v) => (fehlt(v) ? LEER : wert(String(v).replace(" / 5", ""), "von 5"));

const KUERZEN: Record<string, Kuerzer> = {
  zinsfreiAbStart: (v) => (v === "teils" ? wert("abschaltbar") : jaNein(v, "", {})),
  keinDispoAbStart: (v) => (v === "teils" ? { art: "nein", text: "Dispo an" } : jaNein(v, "", {})),
  kontofuehrung: (v, id) => {
    const p = KONTOPREISE[id];
    if (!p) return roh(v, id, {});
    return wert(euro(p.aktiv), p.bedingung ? `${p.bedingung.replace(/, jeweils mit e-Postfach/, "")}, sonst ${euro(p.grundpreis)}` : p.aktiv === 0 ? "ohne Bedingung" : undefined);
  },
  girocard: (v) => (fehlt(v) ? LEER : /^keine/i.test(String(v)) ? { art: "nein", text: "Keine" } : wert(String(v))),
  debitkarte: (v) => {
    const m = String(v ?? "").match(/^([A-Za-z]+),\s*(.+)$/);
    return fehlt(v) ? LEER : m ? wert(m[2], m[1] === "VISA" ? "Visa" : m[1]) : wert(String(v));
  },
  abhebungen: (v) => (fehlt(v) ? LEER : /unbegrenzt/i.test(String(v)) ? wert("Unbegrenzt") : roh(String(v).replace(/\s*\(/, ", ").replace(")", ""), "", {})),
  bargeldEinzahlen: (v) => {
    const t = String(v ?? "");
    if (fehlt(v)) return LEER;
    if (/nicht möglich/i.test(t)) return NEIN;
    if (/Automaten der Deutschen Bank/i.test(t)) return wert("0 €", "am Automaten der Deutschen Bank");
    const filiale = t.match(/^Kostenlose Bargeldeinzahlungen nur bei (\S+) Filialen/i);
    if (filiale) return wert("0 €", `in der ${filiale[1]} Filiale`);
    if (/^möglich$/i.test(t)) return wert("Möglich");
    const shop = t.match(/^([\d,]+\s?%)\s+per Cash im Shop$/);
    if (shop) return wert(shop[1], "im Shop");
    const partner = t.match(/^(3x pro Jahr) kostenlos bei teilnehmenden Handelspartnern/) ?? t.match(/^([\d,]+\s?%).*bei teilnehmenden Handelspartnern/);
    return partner ? wert(partner[1], partner[1].startsWith("3x") ? "kostenlos im Handel" : "im Handel") : wert(t);
  },
  geldautomaten: roh,
  auslandAbheben: roh,
  auslandFremdAbheben: roh,
  auslandFremdZahlen: (v) => (/^0\s?%$/.test(String(v)) ? wert("0 €") : roh(v, "", {})),
  appIos: stern,
  appAndroid: stern,
  orderkosten: (v, id) => {
    const t = (kostenKurz(id, "orderkosten") ?? String(v ?? "")).trim();
    if (!t) return LEER;
    const m = t.match(/^([^,]*?(?:\d,\d+|\d+)\s?€)(?:,\s*(.+)|\s*\+\s*(.+))?$/);
    return m ? wert(m[1], m[2] ?? (m[3] ? `plus ${m[3]}` : undefined)) : wert(t);
  },
  etfSparplanKosten: (v) => {
    const m = String(v ?? "").match(/^(0\s?€) bei .*, sonst (.+)$/);
    return fehlt(v) ? LEER : m ? wert(m[1], `je nach ETF, sonst ${m[2]}`) : wert(String(v));
  },
  sparrate: (v) => {
    const m = String(v ?? "").match(/^([\d.,]+\s?€)/);
    return fehlt(v) ? LEER : wert(m ? m[1] : String(v));
  },
  intervalle: (v) => (fehlt(v) ? LEER : wert(/^Woche/.test(String(v)) ? "Jede Woche" : /^Zweiw/.test(String(v)) ? "Alle 2 Wochen" : /^Monat/.test(String(v)) ? "Jeden Monat" : String(v))),
  handelsplaetze: (v) => {
    const t = String(v ?? "");
    if (fehlt(v)) return LEER;
    const welt = [/\bDE\b/.test(t) && "Deutschland", /Europa/.test(t) && "Europa", /USA/.test(t) && "USA"].filter(Boolean) as string[];
    return welt.length ? wert(welt.join(", ")) : wert(t);
  },
};
const HALAL = new Set(["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit"]);
const FALLBACK_JANEIN = new Set(["karteOhneKredit", "applePay", "sepaKostenlos", "filialen", "kontowechsel", "kapest"]);

const zelle = (key: string, a: { id: string; werte: Record<string, unknown> }): DZelle => {
  const v = a.werte[key];
  const z = KUERZEN[key] ? KUERZEN[key](v, a.id, a.werte) : FALLBACK_JANEIN.has(key) ? jaNein(v, a.id, a.werte) : roh(v, a.id, a.werte);
  if (z.art === "nein" && HALAL.has(key)) return { ...z, warn: true };
  const pflicht = flatexWertHinweis(a.id, key);
  return pflicht && z.art === "wert" ? { ...z, klein: pflicht } : z;
};

type Plan = { titel: string; zeilen: [string, string][] }[];
/** Alle Kriterien des Girokonto-Vergleichs, in Alltagswörtern; ein Test hält fest, dass keins fehlt. */
export const KONTO_PLAN: Plan = [
  { titel: "Ohne Zinsen", zeilen: [["zinsfreiAbStart", "Keine Zinsen auf dein Guthaben"], ["keinDispoAbStart", "Kein Dispo ab Start"], ["karteOhneKredit", "Karte ohne Kredit"]] },
  {
    titel: "Was es kostet",
    zeilen: [
      ["kontofuehrung", "Kontoführung im Monat"],
      ["girocard", "Girocard im Monat"],
      ["debitkarte", "Debitkarte im Monat"],
      ["sepaKostenlos", "Überweisungen kostenlos"],
      ["auslandFremdZahlen", "Zahlen in fremder Währung"],
      ["auslandAbheben", "Abheben im Euro-Ausland"],
      ["auslandFremdAbheben", "Abheben in fremder Währung"],
    ],
  },
  { titel: "Bargeld", zeilen: [["abhebungen", "Kostenlos abheben im Monat"], ["bargeldEinzahlen", "Bargeld einzahlen"], ["geldautomaten", "Geldautomaten"], ["filialen", "Filialen"]] },
  {
    titel: "Im Alltag",
    zeilen: [
      ["applePay", "Apple Pay oder Google Pay"],
      ["appIos", "App auf dem iPhone"],
      ["appAndroid", "App auf Android"],
      ["kundenservice", "So erreichst du die Bank"],
      ["ident", "So weist du dich aus"],
      ["kontowechsel", "Bank zieht alles für dich um"],
    ],
  },
];
/** Alle Kriterien des Depot-Vergleichs. */
export const DEPOT_PLAN: Plan = [
  {
    titel: "Halal anlegen",
    zeilen: [["zinsfreiAbStart", "Keine Zinsen auf dein Guthaben"], ["halalEtfsFonds", "Halal-ETFs und Fonds"], ["halalSukuk", "Sukuk"], ["halalEdelmetalle", "Gold und Silber"]],
  },
  {
    titel: "Was es kostet",
    zeilen: [["depotgebuehr", "Depot im Jahr"], ["etfSparplanKosten", "ETF-Sparplan, je Rate"], ["aktienSparplanKosten", "Aktien-Sparplan, je Rate"], ["orderkosten", "Einzelner Kauf"]],
  },
  {
    titel: "Sparen und handeln",
    zeilen: [["sparrate", "Kleinste Rate"], ["intervalle", "Sparplan höchstens"], ["handelsplaetze", "Börsen"], ["kapest", "Steuer führt die Bank ab"]],
  },
  { titel: "Im Alltag", zeilen: [["appIos", "App auf dem iPhone"], ["appAndroid", "App auf Android"], ["kundenservice", "So erreichst du das Depot"], ["bank", "Bank dahinter"]] },
];

const WICHTIG_ZAHLUNG: Record<string, string[]> = {
  karte: ["debitkarte", "applePay", "keinDispoAbStart"],
  "karte-bar": ["debitkarte", "abhebungen", "bargeldEinzahlen"],
  bar: ["bargeldEinzahlen", "filialen", "abhebungen"],
};
const WICHTIG_ANLAGE: Record<string, string[]> = {
  etf: ["halalEtfsFonds", "etfSparplanKosten"],
  aktien: ["orderkosten", "aktienSparplanKosten"],
  gold: ["halalEdelmetalle", "orderkosten"],
  offen: ["halalEtfsFonds"],
};

const text = (a: RohAnbieter, k: string) => String((a.werte as Record<string, unknown>)[k] ?? "");
const partnerKurz: Record<string, Anbieter["kurz"]> = { norisbank: "no", "bbbank-bettersmart": "bb", flatex: "fl", smartbroker: "sb", "traders-place": "tp", "s-broker": "sd", scalable: "sc" };
const wegZu = (a: RohAnbieter, zusatz?: "z" | "x"): { link: string; partner: boolean } => {
  const out = a.link?.match(/^\/out\/([^/?]+)/)?.[1];
  if (!out) return { link: "", partner: false };
  return { link: outLink("vergleich", { kurz: partnerKurz[out] ?? "pt", out, name: a.name, domain: a.domain ?? "", produkt: "" }, "a", zusatz), partner: true };
};
const name = (a: RohAnbieter) => (a.id === "norisbank-top-girokonto" ? "norisbank" : a.name);

const SPALTEN = 5;

const gruppenAus = (plan: Plan, spalten: { id: string; werte: Record<string, unknown> }[], wichtig: string[]): DGruppe[] =>
  plan.map((g) => ({
    titel: g.titel,
    zeilen: g.zeilen.map(([key, label]) => ({ key, label, wichtig: wichtig.includes(key), zellen: spalten.map((s) => zelle(key, s)) })),
  }));

/** Welche Konten des Vergleichs die Werte der heutigen Bank tragen. Die Gruppe Sparkasse steht am Beispiel der Hamburger Sparkasse, wie im kleinen Ergebnis. */
const heuteKonto = (w: BankWahl | undefined): { a: RohAnbieter; beispiel?: string } | null => {
  if (!w || w.kind !== "bank") return null;
  const haus = w.id === "grp-sparkasse" ? "haspa" : w.id;
  const konten = (girokontoVergleich as unknown as (RohAnbieter & { haus: string })[]).filter((x) => x.haus === haus);
  if (konten.length === 0) return null;
  const a = [...konten].sort((x, y) => (KONTOPREISE[x.id]?.aktiv ?? 99) - (KONTOPREISE[y.id]?.aktiv ?? 99))[0];
  // „Filialen“ sagt beim Beispiel nichts über die eigene Sparkasse; was Einzahlen kostet, legt jede selbst fest (gleiches Wort wie im kleinen Ergebnis).
  if (w.id === "grp-sparkasse") return { a: { ...a, werte: { ...a.werte, filialen: null, bargeldEinzahlen: "je nach Sparkasse" } } as RohAnbieter, beispiel: "HaspaJoker, Hamburg" };
  return { a };
};

const kontoDokument = (a: Antworten): VergleichsDokument | null => {
  const antworten: Antworten = { ...a, bank: a.bank ?? KEINE_BANK };
  const e = ergebnisAus(antworten, "vergleich");
  if (!e || e.art !== "konto") return null;
  const rang = werteAus(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX, { wuensche: [], gewichte: [] }).passt;
  const matchId = e.anbieter.kurz === "bb" ? "bbbank-bettersmart" : "norisbank-top-girokonto";
  const match = rang.find((t) => t.anbieter.id === matchId)!;
  const brauchtBar = a.zahlung === "bar";
  const heute = heuteKonto(a.bank);
  const weitere = rang
    .filter((t) => t.anbieter.id !== matchId && t.anbieter.id !== heute?.a.id && !t.kredit)
    .filter((t) => !brauchtBar || !/nicht möglich/i.test(text(t.anbieter, "bargeldEinzahlen")))
    .slice(0, SPALTEN - 1);
  const schonDa = e.schonDa || heute?.a.id === matchId;
  const reihe = [match, ...weitere];
  const spalten: DSpalte[] = [
    ...(heute && !schonDa ? [{ id: heute.a.id, name: a.bank!.name, domain: a.bank!.domain, rolle: "heute" as const, unter: heute.beispiel ?? heute.a.produkt }] : []),
    ...reihe.map((t, i) => ({
      id: t.anbieter.id,
      name: name(t.anbieter),
      domain: t.anbieter.domain ?? undefined,
      rolle: i === 0 ? ("match" as const) : ("weitere" as const),
      ...(t.note ? { note: anzeigeNote(t.note.gesamt) } : {}),
    })),
  ];
  const quellen = [...(heute && !schonDa ? [heute.a] : []), ...reihe.map((t) => t.anbieter)] as { id: string; werte: Record<string, unknown> }[];
  const gruppen = gruppenAus(KONTO_PLAN, quellen, WICHTIG_ZAHLUNG[a.zahlung ?? "karte"]);
  const bb = matchId === "bbbank-bettersmart";
  const bankName = a.bank?.kind === "bank" ? a.bank.name : null;
  const dispoAn = heute && (heute.a.werte as Record<string, unknown>).keinDispoAbStart !== "gut";

  const gruende: DGrund[] = [];
  if (a.zahlung === "bar")
    gruende.push({ du: "Ich zahle viel bar und will in eine Filiale.", darum: "Bei der BBBank zahlst du Bargeld in der Filiale kostenlos ein und hebst so oft ab, wie du willst." });
  else if (a.zahlung === "karte-bar")
    gruende.push({ du: "Ich zahle mit Karte und ab und zu bar.", darum: "Abheben kostet dich 0\u00a0€, einzahlen auch: am Automaten der Deutschen Bank." });
  else gruende.push({ du: "Ich zahle fast nur mit Karte.", darum: "Girocard und Mastercard kosten dich 0\u00a0€, und dein Handy zahlt mit Apple Pay oder Google Pay." });
  if (bankName && !schonDa)
    gruende.push({
      du: `Ich bin heute bei ${a.bank!.dativ || bankName}.`,
      darum: dispoAn ? `Die ${name(match.anbieter)} richtet dir beim Start keinen Dispo ein. So rutschst du nicht aus Versehen in Zinsen.` : `Der Umzug ist leicht: Die ${name(match.anbieter)} holt Lastschriften und Daueraufträge für dich rüber.`,
    });
  gruende.push(
    bb
      ? { du: "Und Zinsen und Gebühren?", darum: "Keine Zinsen auf dein Guthaben. Die Kontoführung kostet 0\u00a0€, wenn 1.000\u00a0€ im Monat eingehen oder du unter 30 bist." }
      : { du: "Und Zinsen und Gebühren?", darum: "Keine Zinsen auf dein Guthaben, 0\u00a0€ Kontoführung. Ohne Mindestbetrag und in jedem Alter." },
  );

  const anders: DAnders[] = [];
  const suche = (id: string) => girokontoAnzeige.find((x) => x.id === id);
  const andere = suche(bb ? "norisbank-top-girokonto" : "bbbank-bettersmart");
  if (andere)
    anders.push({
      wenn: bb ? "Du brauchst doch keine Filiale" : "Du willst eine Filiale",
      name: name(andere),
      domain: andere.domain ?? undefined,
      text: bb ? "0\u00a0€ Kontoführung ohne Bedingung, für jedes Alter." : "Bargeld zahlst du in der Filiale kostenlos ein, und es gibt Beratung vor Ort.",
      ...wegZu(andere, "x"),
    });
  const consors = suche("consorsbank-girokonto");
  if (consors && !brauchtBar)
    anders.push({ wenn: "Du willst Hilfe im Chat", name: consors.name, domain: consors.domain ?? undefined, text: "Telefon und Chat. 0\u00a0€ ab 700\u00a0€ Geldeingang im Monat oder unter 31.", ...wegZu(consors, "x") });
  anders.push({
    wenn: "Du bist selbstständig",
    name: "Geschäftskonten",
    text: bb ? "Dafür gibt es eigene Konten. Ich habe sie getrennt verglichen." : "Die norisbank nimmt nur Privatpersonen. Geschäftskonten habe ich getrennt verglichen.",
    link: NORIS_EIGNUNG.ziel,
    partner: false,
  });

  const schritte: DSchritt[] = [
    { id: "ausweis", titel: "Ausweis bereitlegen", text: "Personalausweis oder Reisepass. Du brauchst eine Meldeadresse in Deutschland." },
    bb
      ? { id: "antrag", titel: "Antrag ausfüllen", text: "Tippe auf „Jetzt Konto eröffnen“. Das Tagesgeld, das dabei ist, lässt du leer." }
      : { id: "antrag", titel: "Antrag ausfüllen", text: "Tippe auf „Girokonto eröffnen“. Das Angebot fürs Tagesgeld oben auf der Seite kannst du ignorieren." },
    { id: "ident", titel: "Ausweisen", text: bb ? "Per Video oder mit dem Online-Ausweis." : "Per Video am Handy oder in der Postfiliale." },
    {
      id: "umzug",
      titel: "Umziehen lassen",
      text: bankName ? `Der Wechselservice holt Gehalt, Lastschriften und Daueraufträge von ${a.bank!.dativ || bankName}.` : "Der Wechselservice holt Gehalt, Lastschriften und Daueraufträge von deinem alten Konto.",
    },
    { id: "alt", titel: "Altes Konto schließen", text: "Erst wenn alles umgezogen ist. Du kannst es auch behalten." },
  ];
  const zahlungText = { karte: "Fast nur Karte", "karte-bar": "Karte und Bargeld", bar: "Viel Bargeld" }[a.zahlung ?? "karte"];
  return {
    art: "konto",
    schonDa,
    match: {
      id: matchId,
      name: name(match.anbieter),
      domain: match.anbieter.domain ?? undefined,
      passung: e.passung,
      knopf: "Girokonto eröffnen",
      preis: "0\u00a0€ im Monat",
      hinweis: bb ? undefined : NORIS_EIGNUNG.titel,
      ...wegZu(match.anbieter),
    },
    antworten: ["Girokonto", zahlungText, ...(bankName ? [`Heute: ${bankName}`] : [])],
    gruende,
    spalten,
    gruppen,
    punkte: gruppen.reduce((n, g) => n + g.zeilen.length, 0),
    imVergleich: girokontoAnzeige.length,
    anders,
    schritte,
    ...(bankName && !schonDa
      ? { heute: { name: bankName, dativ: a.bank!.dativ || bankName, gebuehr: heute ? (KONTOPREISE[heute.a.id]?.aktiv ?? null) : null, beispiel: heute?.beispiel ? "HaspaJoker bei der Hamburger Sparkasse" : undefined } }
      : {}),
  };
};

/** Kosten eines ETF-Sparplans im Jahr bei monatlicher Rate, nur aus dem Vergleich; null, wenn der Wert nicht eindeutig ist. */
export const sparplanImJahr = (v: string, rate: number): { von: number; bis: number } | null => {
  const t = v.replace(/\u00a0/g, " ").trim();
  const je = (n: string) => Number(n.replace(",", "."));
  const einzeln = t.match(/^([\d,]+)\s?€$/);
  if (einzeln) return { von: 12 * je(einzeln[1]), bis: 12 * je(einzeln[1]) };
  const prozent = t.match(/^([\d,]+)\s?%$/);
  if (prozent) return { von: (12 * rate * je(prozent[1])) / 100, bis: (12 * rate * je(prozent[1])) / 100 };
  const jeNach = t.match(/^([\d,]+)\s?€ bei .*, sonst ([\d,]+)\s?€$/);
  return jeNach ? { von: 12 * je(jeNach[1]), bis: 12 * je(jeNach[2]) } : null;
};

const kleinsteRate = (a: RohAnbieter) => Number((text(a, "sparrate").match(/^([\d.,]+)/)?.[1] ?? "0").replace(/\./g, "").replace(",", "."));

const depotDokument = (a: Antworten): VergleichsDokument | null => {
  const e = ergebnisAus({ ...a, hatDepot: a.depotHeute ? a.hatDepot : "nein" }, "vergleich");
  if (!e || e.art !== "depot") return null;
  const rang = werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] }).passt.filter((t) => !t.kredit);
  const heuteId = a.depotHeute ? depotNachId(a.depotHeute.id)?.vergleichId : undefined;
  // Bleibt jemand schon beim Match, ist das eigene Depot die Empfehlung.
  const matchT = rang.find((t) => t.anbieter.name === e.anbieter.name && t.anbieter.domain === e.anbieter.domain);
  if (!matchT) return null;
  const match = matchT.anbieter;
  const schonDa = e.schonDa || heuteId === match.id;
  const gold = a.anlage === "gold";
  const weitere = rang
    .filter((t) => t.anbieter.id !== match.id && t.anbieter.id !== heuteId)
    .filter((t) => !gold || !/^0 /.test(text(t.anbieter, "halalEdelmetalle")))
    .slice(0, SPALTEN - 1);
  const heuteA = heuteId && !schonDa ? depotAnzeige.find((x) => x.id === heuteId) : undefined;
  const reihe = [matchT, ...weitere];
  const spalten: DSpalte[] = [
    ...(heuteA ? [{ id: heuteA.id, name: heuteA.name, domain: heuteA.domain ?? undefined, rolle: "heute" as const, unter: heuteA.produkt }] : []),
    ...reihe.map((t, i) => ({
      id: t.anbieter.id,
      name: t.anbieter.name,
      domain: t.anbieter.domain ?? undefined,
      rolle: i === 0 ? ("match" as const) : ("weitere" as const),
      ...(t.note ? { note: anzeigeNote(t.note.gesamt) } : {}),
    })),
  ];
  const quellen = [...(heuteA ? [heuteA] : []), ...reihe.map((t) => t.anbieter)] as { id: string; werte: Record<string, unknown> }[];
  const wichtig = [...WICHTIG_ANLAGE[a.anlage ?? "offen"], ...(a.praef === "kosten" || a.praef === "mix" ? ["depotgebuehr"] : [])];
  const gruppen = gruppenAus(DEPOT_PLAN, quellen, wichtig);
  const rate = nbsp(text(match, "sparrate").match(/^([\d.,]+\s?€)/)?.[1] ?? "");

  /** Bei flatex gehört zu jeder 0-€-Angabe der vorgeschriebene Zusatz (flatexHinweise.ts). */
  const mitPflicht = (key: string, t: string) => (flatexWertHinweis(match.id, key) ? `${t} (${flatexWertHinweis(match.id, key)})` : t);
  const sparplan = mitPflicht("etfSparplanKosten", zelle("etfSparplanKosten", match as never).text);
  const auswahl = `Dort gibt es ${text(match, "halalEdelmetalle")} Anlagen in Gold und Silber und ${text(match, "halalSukuk")} Sukuk aus meinem Vergleich`;
  const gruende: DGrund[] = [
    a.hatDepot === "ja" && a.depotHeute
      ? { du: `Ich habe schon ein Depot bei ${a.depotHeute.name}.`, darum: schonDa ? "Damit bist du richtig. Du brauchst kein neues." : "Das kannst du behalten. Ein zweites Depot daneben ist kein Problem." }
      : { du: "Das wird mein erstes Depot.", darum: `Es kostet ${mitPflicht("depotgebuehr", "0\u00a0€ im Jahr")}, du startest ab ${rate}, und die Steuer führt die Bank für dich ab.` },
  ];
  if (a.anlage === "etf") gruende.push({ du: "Ich will in ETFs anlegen.", darum: `${text(match, "halalEtfsFonds")} Halal-ETFs und Fonds aus meinem Vergleich kaufst du dort.` });
  if (a.anlage === "gold") gruende.push({ du: "Ich will Gold und Silber.", darum: `${text(match, "halalEdelmetalle")} Edelmetalle aus meinem Vergleich kaufst du dort, eine Order kostet ${zelle("orderkosten", match as never).text}.` });
  if (a.anlage === "aktien") gruende.push({ du: "Ich will einzelne Aktien.", darum: `Eine Order kostet ${zelle("orderkosten", match as never).text}, ein Aktien-Sparplan ${nbsp(text(match, "aktienSparplanKosten"))} je Rate.` });
  gruende.push(
    a.praef === "kosten"
      ? { du: "Mir sind niedrige Kosten wichtig.", darum: `Der ETF-Sparplan kostet dich ${sparplan}, ein einzelner Kauf ${zelle("orderkosten", match as never).text}.` }
      : a.praef === "halal"
        ? { du: "Ich will viele Halal-Anlagen.", darum: `${auswahl}.` }
        : { du: "Ich will Auswahl und kleine Kosten.", darum: `${auswahl}. Der ETF-Sparplan kostet dich ${sparplan}.` },
  );

  const anders: DAnders[] = [];
  const dazu = (id: string, wenn: string, t: string) => {
    const x = depotAnzeige.find((d) => d.id === id);
    if (x && x.id !== match.id && x.id !== heuteId && anders.length < 3)
      anders.push({ wenn, name: x.name, domain: x.domain ?? undefined, text: t, ...wegZu(x, "x"), ...(istFlatexDepot(id) ? { risiko: FLATEX_RISIKO } : {}) });
  };
  const w = (id: string, k: string) => text(depotAnzeige.find((d) => d.id === id)!, k);
  dazu("flatex-depot", "Du willst die größte Auswahl", `Alle Anlagen aus meinem Vergleich: ${w("flatex-depot", "halalEtfsFonds")} ETFs und Fonds, ${w("flatex-depot", "halalSukuk")} Sukuk.`);
  if (kleinsteRate(match) > 1) dazu("smartbroker-plus-depot", "Du willst mit 1\u00a0€ anfangen", `Sparplan ab 1\u00a0€ im Monat, ETFs und Aktien für 0\u00a0€ je Rate.`);
  dazu("traders-place-depot", "Du willst jede Woche sparen", "Der Sparplan läuft dort auch wöchentlich, ab 1\u00a0€.");
  dazu("s-broker-direkt-depot", "Du kaufst öfter einzeln", `Ein einzelner Kauf kostet dort ${nbsp(w("s-broker-direkt-depot", "orderkosten"))}.`);

  const schritte: DSchritt[] = [
    { id: "ausweis", titel: "Alles bereitlegen", text: "Ausweis, Steuer-ID und dein Girokonto. Von dort kommt das Geld." },
    { id: "antrag", titel: "Antrag ausfüllen", text: "Online, mit Name, Adresse und Steuer-ID." },
    { id: "ident", titel: "Ausweisen", text: "Mit deinem Ausweis, direkt am Handy." },
    {
      id: "geld",
      titel: "Geld einzahlen",
      text: match.id === "s-broker-direkt-depot" ? "Aufs Verrechnungskonto, das hat keine Zinsen. Das Tagesgeldkonto KontoPlus lässt du leer." : "Aufs Verrechnungskonto deines Depots.",
    },
    { id: "sparplan", titel: "Ersten Sparplan anlegen", text: "Such den ETF über seine ISIN, gib deine Rate ein, fertig." },
  ];
  const praefText = { halal: "Viele Halal-Anlagen", kosten: "Niedrige Kosten", mix: "Auswahl und Kosten" }[a.praef ?? "mix"];
  const anlageText = { etf: "ETFs", aktien: "Einzelne Aktien", gold: "Gold und Silber", offen: "Anlage noch offen" }[a.anlage ?? "offen"];
  const weg = wegZu(match);
  return {
    art: "depot",
    schonDa,
    match: {
      id: match.id,
      name: match.name,
      domain: match.domain ?? undefined,
      passung: e.passung,
      knopf: "Depot eröffnen",
      preis: mitPflicht("depotgebuehr", `${nbsp(text(match, "depotgebuehr"))} Depotgebühr`),
      ...(istFlatexDepot(match.id) ? { risiko: FLATEX_RISIKO } : {}),
      link: weg.link || e.link || "/vergleich/depot",
      partner: weg.partner,
    },
    antworten: [a.depotHeute ? `Heute: ${a.depotHeute.name}` : "Erstes Depot", anlageText, praefText],
    gruende,
    spalten,
    gruppen,
    punkte: gruppen.reduce((n, g) => n + g.zeilen.length, 0),
    imVergleich: depotAnzeige.length,
    anders,
    schritte,
  };
};

export const dokumentAus = (a: Antworten | null): VergleichsDokument | null => {
  if (!a || a.ziel === "geschaeft") return null;
  const art = artVon(a);
  return art === "konto" ? kontoDokument(a) : art === "depot" ? depotDokument(a) : null;
};

/** Startwert der Rate im Dokument: Mitte der eigenen Antwort, ohne Antwort 50 €. */
export const startRate = (a: Antworten | null): number => ({ unter50: 25, "50bis200": 50, ueber200: 250 })[a?.betrag ?? "50bis200"];

export const bankBekannt = (w: BankWahl | undefined): boolean => Boolean(w && w.kind === "bank" && bankNachId(w.id));
