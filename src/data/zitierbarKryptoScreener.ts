import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { screenerAnzeige } from "@/data/anzeige/screener";
import { KRYPTO_FINANZ_MAX } from "@/data/kryptoVergleich";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { euroText, verteilePasstZu } from "@/data/zitierbar";
import { rangfolge } from "@/lib/rangfolge";
import { siegerDerSeite } from "@/lib/vergleichAssistent";

/**
 * SEO116 Hebel 6 (Vault data/seo/seo116/maximum-urteil.md): Krypto- und Screening-Vergleich bekommen dieselben Bausteine wie Depot, Girokonto,
 * ETF-Sparplan und Edelmetalle seit Release 1 (`zitierbar.ts`): eine Tabelle mit der Spalte „Passt zu“, „Kurz gesagt“ mit je einer Zahl, die Tabelle
 * „Wenn du …, nimm …“. Alles entsteht aus den Daten, die die Seiten schon zeigen. Nichts ist neu gerechnet, kein Halal-Urteil, kein Partnerlink
 * (Regelbuch seo-und-blog, Nie: keine Werbung für Krypto und Prüf-Apps), die Reihenfolge liest nur `rangfolge`, sie ändert nichts daran.
 */

const w = (a: RohAnbieter, k: string) => String(a.werte[k] ?? "").trim();
/** Erste Euro-Zahl aus „0,75€“ oder „3,50 €“, sonst null. */
const euroZahl = (text: string): number | null => {
  const m = /(\d+(?:,\d+)?)\s?€/.exec(text);
  return m ? Number(m[1].replace(",", ".")) : null;
};
/** „0,75€“ als „0,75 €“. */
export const euroKurz = (text: string): string => (text ? text.replace(/\s?€/, " €") : "–");
const reihe = (namen: string[]) => (namen.length < 2 ? (namen[0] ?? "") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`);

/* ------------------------------------------------------------------------------------------------ Krypto */

const MEHRFACH = new Set(kryptoAnzeige.map((a) => a.name).filter((n, i, alle) => alle.indexOf(n) !== i));
/** Name wie auf der Karte: bei Anbietern mit zwei Angeboten (Binance, Bitpanda, Coinbase, Kraken) mit dem Produkt. */
export const kryptoName = (a: RohAnbieter): string => (MEHRFACH.has(a.name) && a.produkt ? `${a.name} ${a.produkt}` : a.name);

const kryptoSieger = siegerDerSeite(kryptoAnzeige, "krypto", KRYPTO_FINANZ_MAX);
/** Die Liste in der Reihenfolge der Seite: die Nummer 1 zuerst, dann nach Platz (nur gelesen, `rangfolge.ts` bleibt unberührt). */
export const KRYPTO_REIHE: RohAnbieter[] = [
  ...(kryptoSieger ? [kryptoSieger] : []),
  ...rangfolge(kryptoAnzeige, "krypto", { finanzMax: KRYPTO_FINANZ_MAX })
    .gerankt.map((b) => b.anbieter)
    .filter((a) => a.id !== kryptoSieger?.id),
];
export const KRYPTO_VORN = KRYPTO_REIHE.slice(0, 5);

const coinsZahl = (a: RohAnbieter) => Number(/^(\d+)/.exec(w(a, "anzahlCoins"))?.[1] ?? 0);
const auszahlungKostenlos = (a: RohAnbieter) => euroZahl(w(a, "auszahlungBitcoin")) === 0;
const kostenSichtbar = (a: RohAnbieter) => w(a, "transparenteKosten") === "ja";
const mica = (a: RohAnbieter) => /^MiCA-Lizenz \(([^)]+)\)/.exec(w(a, "regulierung"))?.[1] ?? null;
const kleinsterBetrag = (a: RohAnbieter) => euroZahl(w(a, "mindestbetrag"));
/** Ohne Zinsen ab Start, echte Coins, Bezahlmodell ohne Zinsbindung: nur diese Börsen stehen in „Wenn du …, nimm …“. */
const kryptoBasis = (a: RohAnbieter) => a.werte.zinsfreiAbStart === "gut" && a.werte.echteCoins === "gut" && a.werte.zinsfreiesModell === "gut";

/** Was zu einer Börse passt, nach Gewicht geordnet (Merkmal aus den Daten, kein Urteil). */
const kryptoKandidaten = (a: RohAnbieter): string[] => {
  const k: string[] = [];
  if (auszahlungKostenlos(a)) k.push("wer Bitcoin kostenlos auf die eigene Wallet holen will");
  if (kostenSichtbar(a)) k.push("wer die Kosten schon vor der Anmeldung sehen will");
  if (coinsZahl(a) >= 400) k.push(`wer aus ${w(a, "anzahlCoins")} Coins wählen will`);
  if (a.werte.sparplan === true) k.push("wer einen Sparplan auf Krypto will");
  const klein = kleinsterBetrag(a);
  if (klein !== null && klein <= 1) k.push(`wer schon ab ${euroText(klein)} kaufen will`);
  const land = mica(a);
  if (land) k.push(`wer einen Anbieter mit MiCA-Lizenz aus ${land} will`);
  return k;
};
export const kryptoPasstZuReihe = (liste: readonly RohAnbieter[]): string[] => verteilePasstZu(liste, kryptoKandidaten);

export type KryptoLage = { wenn: string; a: RohAnbieter; kosten: string };

/**
 * Je Lage die erste Börse der Liste, die dazu passt und in keiner Zeile darüber steht (damit die Tabelle nicht fünfmal denselben Namen zeigt);
 * trifft nur Schon-Genanntes zu, steht die erste, die passt. Fehlt eine, fällt die Zeile weg.
 */
export const kryptoWasPasst = (liste: readonly RohAnbieter[] = KRYPTO_REIHE): KryptoLage[] => {
  const kandidaten = liste.filter(kryptoBasis);
  const meiste = Math.max(0, ...kandidaten.map(coinsZahl));
  const regeln: { wenn: string; pass: (a: RohAnbieter) => boolean }[] = [
    { wenn: "Bitcoin kostenlos auf deine eigene Wallet holen willst", pass: auszahlungKostenlos },
    { wenn: "die Kosten schon vor der Anmeldung sehen willst", pass: kostenSichtbar },
    { wenn: "aus den meisten Coins wählen willst", pass: (a) => meiste > 0 && coinsZahl(a) === meiste },
    { wenn: "einen Sparplan auf Krypto willst", pass: (a) => a.werte.sparplan === true },
  ];
  const benutzt = new Set<string>();
  return regeln.flatMap((r) => {
    const passend = kandidaten.filter(r.pass);
    const a = passend.find((x) => !benutzt.has(x.id)) ?? passend[0];
    if (!a) return [];
    benutzt.add(a.id);
    return [{ wenn: r.wenn, a, kosten: euroKurz(w(a, "gesamtkosten")) }];
  });
};

/* ------------------------------------------------------------------------------------------------ Screening-Apps */

/** Maßstab kurz: „AAOIFI“ oder „fünf zur Wahl“ (der Teil vor dem Doppelpunkt). */
export const screenerMassstab = (a: RohAnbieter): string => w(a, "standard").split(":")[0] || "–";
const janein = (a: RohAnbieter, k: string) => (a.werte[k] === true ? "ja" : "nein");
export const screenerJaNein = janein;
const mehrereMassstaebe = (a: RohAnbieter) => /^fünf zur Wahl/.test(w(a, "standard"));
const gremiumNamentlich = (a: RohAnbieter) => a.werte.gremium === "gut";
const reinigungAusgewiesen = (a: RohAnbieter) => a.werte.reinigung === "gut";
const zahlenZeigen = (a: RohAnbieter) => a.werte.begruendung === "gut";
const zakatRechner = (a: RohAnbieter) => a.werte.zakat === true;
const statusUnbegrenztKostenlos = (a: RohAnbieter) => /^unbegrenzt/i.test(w(a, "kostenlos"));

/** Die Reihenfolge der Seite (Rangfolge des Vergleichs, ohne Nummer 1); nur gelesen. */
export const SCREENER_REIHE: RohAnbieter[] = rangfolge(screenerAnzeige, "screener", { finanzMax: {} }).gerankt.map((b) => b.anbieter);

const screenerKandidaten = (a: RohAnbieter): string[] => {
  const k: string[] = [];
  if (mehrereMassstaebe(a)) k.push("wer mehrere Regelwerke zur Wahl haben will");
  if (statusUnbegrenztKostenlos(a)) k.push("wer den Halal-Status unbegrenzt ohne Bezahlung abrufen will");
  if (reinigungAusgewiesen(a) && gremiumNamentlich(a) && zahlenZeigen(a)) k.push("wer Gremium, Zahlen und Reinigungsbetrag in einer App will");
  if (zakatRechner(a)) k.push("wer die Zakat gleich in der App rechnen will");
  if (reinigungAusgewiesen(a)) k.push("wer den Reinigungsbetrag ausgewiesen haben will");
  if (gremiumNamentlich(a)) k.push("wer das Prüfgremium mit Namen sehen will");
  return k;
};
export const screenerPasstZuReihe = (liste: readonly RohAnbieter[]): string[] => verteilePasstZu(liste, screenerKandidaten);

export type ScreenerLage = { wenn: string; apps: RohAnbieter[] };

/** Je Lage alle Apps der Liste, die dazu passen (die Seite hat keine Nummer 1, darum kein „die erste“). Fehlt jede, fällt die Zeile weg. */
export const screenerWasPasst = (liste: readonly RohAnbieter[] = SCREENER_REIHE): ScreenerLage[] =>
  [
    { wenn: "mehrere Regelwerke nebeneinander willst", pass: mehrereMassstaebe },
    { wenn: "den Halal-Status ohne Bezahlung unbegrenzt abrufen willst", pass: statusUnbegrenztKostenlos },
    { wenn: "den Betrag zum Reinigen ausgewiesen haben willst", pass: reinigungAusgewiesen },
    { wenn: "deine Zakat gleich in der App rechnen willst", pass: zakatRechner },
  ].flatMap((r) => {
    const apps = liste.filter(r.pass);
    return apps.length ? [{ wenn: r.wenn, apps }] : [];
  });

/** „Musaffa, Zoya und Islamicly“ für die Spalte „Nimm“. */
export const namenReihe = (apps: readonly RohAnbieter[]): string => reihe(apps.map((a) => a.name));

/** Zahl der Apps, für die `pass` gilt, aus denselben Daten wie die Tabelle. */
export const screenerZaehl = {
  alle: screenerAnzeige.length,
  /** Apps mit dem festen Maßstab AAOIFI (Finispia lässt unter fünf wählen, zählt hier nicht). */
  aaoifi: screenerAnzeige.filter((a) => w(a, "standard") === "AAOIFI").length,
  gremium: screenerAnzeige.filter(gremiumNamentlich).length,
  reinigung: screenerAnzeige.filter(reinigungAusgewiesen).length,
  zakat: screenerAnzeige.filter(zakatRechner).length,
  depot: screenerAnzeige.filter((a) => a.werte.depot === true).length,
  deutsch: screenerAnzeige.filter((a) => /^ja/i.test(w(a, "deutscheAktien"))).length,
  englisch: screenerAnzeige.filter((a) => w(a, "sprache") === "Englisch").length,
};
