import { kostenKurz } from "@/data/kostenKurz";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { kreditKurz } from "@/data/zinsHinweise";
import {
  altersGrenze,
  giroAnzahl,
  giroMerkmale,
  giroOhneDispo,
  giroOhneEinzahlen,
  giroOhneZinsen,
  giroReihe,
  giroSiegerId,
  giroVorn,
  kontofuehrung,
  kontofuehrungGratis,
  mindestEingang,
} from "@/data/giroRatgeber";
import {
  anzahl,
  depotAnzahl,
  depotGebuehrFrei,
  depotOhneZinsen,
  depotReihe,
  depotSiegerGruende,
  depotSparplanAb,
  depotSparplanFrei,
} from "@/data/depotRatgeber";

/**
 * SEO115, Upgrade 1 (Vault data/seo/seo115/80-20-upgrades.md, Abschnitt 3 U1): Depot, Girokonto, ETF-Sparplan und Edelmetalle nach dem Vorbild
 * des Geschäftskonto-Vergleichs (`GeschaeftsRatgeber`) zitierbar machen: „Kurz gesagt“ mit je einer Zahl, Spalte „Passt zu“, Tabelle
 * „Wenn du …, nimm …“. Alles hier entsteht aus denselben Daten wie die Tabellen der Seiten; nichts ist neu gerechnet, kein Platz genannt, kein
 * Halal-Urteil. „Passt zu“ beschreibt ein Merkmal aus den Daten, kein Urteil über den Anbieter.
 */

export type Punkt = { titel: string; text: string };
export type Lage = { wenn: string; a: RohAnbieter };

const w = (a: RohAnbieter, k: string) => String(a.werte[k] ?? "").trim();
const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const reihe = (namen: string[]) => (namen.length < 2 ? (namen[0] ?? "") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`);

/** Erste Euro-Zahl aus „1€ bis 5.000€“ oder „0,95€ je Order“, sonst null. */
export const erstesEuro = (text: string): number | null => {
  const m = /(\d+(?:,\d+)?)\s?€/.exec(text);
  return m ? Number(m[1].replace(",", ".")) : null;
};
/** Sparrate ab, als Zahl; „0€ bis unbegrenzt“ ist keine Rate. */
export const sparrateAbZahl = (a: RohAnbieter): number | null => {
  const n = erstesEuro(w(a, "sparrate"));
  return n !== null && n > 0 ? n : null;
};
export const euroText = (n: number) => `${String(n).replace(".", ",")} €`;

/** Je Lage das erste Konto oder Depot der Liste, das dazu passt. Fehlt eines, fällt die Zeile weg. */
export const lagen = (liste: readonly RohAnbieter[], regeln: { wenn: string; pass: (a: RohAnbieter) => boolean }[]): Lage[] =>
  regeln.flatMap((r) => {
    const a = liste.find(r.pass);
    return a ? [{ wenn: r.wenn, a }] : [];
  });

/* ------------------------------------------------------------------------------------------------ Girokonto */

const giroZinsfreiOhneDispo = (a: RohAnbieter) =>
  a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut" && a.werte.karteOhneKredit === "gut";
const giroBargeldKostenlos = (a: RohAnbieter) => /^Kostenlos/i.test(w(a, "bargeldEinzahlen"));

/** „Kurz gesagt“ des Girokonto-Vergleichs: fünf Punkte, je eine Zahl aus den Daten der Seite. */
export const giroKurzGesagt = (): Punkt[] => {
  const punkte: Punkt[] = [];
  const sieger = giroVorn.find((a) => a.id === giroSiegerId);
  if (sieger) {
    // Norisbank ist seit 01.12.2026 bedingungslos kostenlos (Elias DM3-03): Gratis-Kontoführung steht bei der Nummer 1 zuerst, wenn die Daten sie tragen.
    const m = [...(kontofuehrungGratis(sieger) ? ["Kontoführung 0 € ohne Bedingung"] : []), ...giroMerkmale(sieger)];
    punkte.push({ titel: "Vorn", text: `${sieger.name}.${m.length ? ` ${gross(reihe(m))}.` : ""}` });
  }
  punkte.push({ titel: "Ohne Zinsen", text: `${giroOhneZinsen} von ${giroAnzahl} Girokonten lassen sich ohne Zinsen nutzen.` });
  punkte.push({ titel: "Ohne Dispo", text: `Bei ${giroOhneDispo} von ${giroAnzahl} Girokonten wird dir nach der Eröffnung kein Dispo eingeräumt.` });
  const gratis = giroVorn.filter(kontofuehrungGratis).length;
  if (gratis > 0) punkte.push({ titel: "Kosten", text: `Bei ${gratis} der ${giroVorn.length} Girokonten vorn kostet die Kontoführung immer 0 €.` });
  punkte.push({ titel: "Bargeld", text: `Bei ${giroOhneEinzahlen} von ${giroAnzahl} Girokonten kannst du kein Bargeld einzahlen.` });
  return punkte;
};

/** Was zu einem Girokonto passt, nach Gewicht geordnet (kein Urteil, nur Merkmale der Daten). */
const giroKandidaten = (a: RohAnbieter): string[] => {
  const k: string[] = [];
  // Kostenlose Kontoführung ohne Bedingung zuerst: Das stärkste Merkmal gehört der Nummer 1 (Norisbank, Elias DM3-03), nicht dem Konto, das es zufällig später zugeteilt bekommt.
  if (kontofuehrungGratis(a)) k.push("wer die Kontoführung ohne Bedingung für 0 € will");
  if (a.werte.filialen === true) k.push("wer eine Filiale in der Nähe will");
  if (giroBargeldKostenlos(a)) k.push("wer Bargeld kostenlos einzahlen will");
  const alter = altersGrenze(a);
  const ein = mindestEingang(a);
  if (alter !== null && ein) k.push(`wer unter ${alter} ist oder ab ${ein} Geldeingang hat`);
  else if (alter !== null) k.push(`wer unter ${alter} ist`);
  else if (ein) k.push(`wer ab ${ein} Geldeingang hat`);
  if (giroZinsfreiOhneDispo(a)) k.push("wer ein Girokonto ohne Zinsen und ohne Dispo will");
  return k;
};

/**
 * „Passt zu“ je Zeile: jede Zeile bekommt das erste Merkmal, das zutrifft und in der Tabelle noch nicht vorkam, damit die Spalte unterscheidet.
 * Trifft nur Schon-Genanntes zu, steht das erste zutreffende.
 */
export const verteilePasstZu = (liste: readonly RohAnbieter[], kandidaten: (a: RohAnbieter) => string[]): string[] => {
  const benutzt = new Set<string>();
  return liste.map((a) => {
    const k = kandidaten(a);
    const wahl = k.find((t) => !benutzt.has(t)) ?? k[0] ?? "–";
    benutzt.add(wahl);
    return wahl;
  });
};
export const giroPasstZuReihe = (liste: readonly RohAnbieter[]): string[] => verteilePasstZu(liste, giroKandidaten);

/** Für die Zeile „unter 30“: die Kontoführung für diese Leser (0 € unter der Grenze), nicht die Kurzform mit dem Geldeingang einer anderen Gruppe. */
const jungFuehrung = (a: RohAnbieter): string => {
  const alter = altersGrenze(a);
  return alter === null ? kontofuehrung(a) || "–" : `0 € unter ${alter}${/e-Postfach/.test(w(a, "kontofuehrung")) ? ", mit e-Postfach" : ""}`;
};

/** Tabelle „Wenn du …, nimm …“ des Girokonto-Vergleichs. Nur Konten ohne Guthabenzins, ohne Dispo und mit Karte ohne Kredit. */
export const giroWasPasst = (): (Lage & { fuehrung: string })[] => {
  const kandidaten = giroReihe.filter(giroZinsfreiOhneDispo);
  const jung = kandidaten.find((a) => altersGrenze(a) !== null);
  return lagen(kandidaten, [
    { wenn: "Bargeld kostenlos einzahlen willst", pass: giroBargeldKostenlos },
    { wenn: "eine Filiale in der Nähe willst", pass: (a) => a.werte.filialen === true },
    ...(jung ? [{ wenn: `unter ${altersGrenze(jung)} Jahre alt bist`, pass: (a: RohAnbieter) => altersGrenze(a) !== null }] : []),
    { wenn: "die Kontoführung ohne Bedingung für 0 € willst", pass: kontofuehrungGratis },
  ]).map((l) => ({ ...l, fuehrung: l.wenn.startsWith("unter ") ? jungFuehrung(l.a) : kontofuehrung(l.a) || "–" }));
};

/* ------------------------------------------------------------------------------------------------ Depot */

const depotOhneKredit = (a: RohAnbieter) => a.werte.zinsfreiAbStart === "gut" && !kreditKurz("depot", a);
const orderNull = (a: RohAnbieter) => w(a, "orderkosten") === "0€";
const halalAlle = (a: RohAnbieter, key: "halalEtfsFonds" | "halalSukuk") => {
  const n = anzahl(a, key);
  return n !== null && n.x === n.y;
};
const sparWoechentlich = (a: RohAnbieter) => /Woche/.test(w(a, "intervalle"));
const auslandBoerse = (a: RohAnbieter) => /USA/.test(w(a, "handelsplaetze"));
/** Der Rückfall-Satz „ohne Zinsen und ohne Depotgebühr“ steht nur, wenn die Daten beides tragen. */
const zinsfreiOhneGebuehr = (a: RohAnbieter) => a.werte.zinsfreiAbStart === "gut" && w(a, "depotgebuehr") === "0€";
/** Ab 10 Halal-ETFs und Fonds, aber nicht alle: die Zahl aus den Daten als Merkmal (gleiche Schwelle wie bei Edelmetalle). */
const fastAlleEtfs = (a: RohAnbieter): string | null => {
  const e = anzahl(a, "halalEtfsFonds");
  return e && e.x >= 10 && e.x < e.y ? `wer ${e.x} von ${e.y} Halal-ETFs und Fonds in einem Depot will` : null;
};
/** Kurzform der Order wie in den Tabellen der Seiten. */
export const orderText = (a: RohAnbieter): string => kostenKurz(a.id, "orderkosten") ?? (w(a, "orderkosten") || "–");

/** „Kurz gesagt“ des Depot-Vergleichs. */
export const depotKurzGesagt = (): Punkt[] => {
  const punkte: Punkt[] = [];
  const s = depotSiegerGruende();
  if (s) punkte.push({ titel: "Vorn", text: `${s.name}.${s.gruende.length ? ` ${gross(s.gruende.join(", "))}.` : ""}` });
  punkte.push({ titel: "Ohne Zinsen", text: `${depotOhneZinsen} von ${depotAnzahl} Depots lassen sich ohne Zinsen nutzen.` });
  punkte.push({ titel: "Depotführung", text: `Bei ${depotGebuehrFrei} von ${depotAnzahl} Depots kostet die Depotführung 0 €.` });
  punkte.push({ titel: "Sparplan", text: `Bei ${depotSparplanFrei} von ${depotAnzahl} Depots kostet die Ausführung des ETF-Sparplans 0 €.` });
  const ab = depotSparplanAb();
  if (ab !== null) punkte.push({ titel: "Start", text: `Ein ETF-Sparplan startet schon ab ${euroText(ab)} im Monat.` });
  return punkte;
};

const depotKandidaten = (a: RohAnbieter): string[] => {
  const k: string[] = [];
  if (orderNull(a)) k.push("wer ohne Ordergebühr kaufen will");
  if (halalAlle(a, "halalEtfsFonds")) k.push("wer alle Halal-ETFs und Fonds in einem Depot will");
  const fast = fastAlleEtfs(a);
  if (fast) k.push(fast);
  if (sparWoechentlich(a)) k.push("wer öfter als monatlich sparen will");
  const ab = sparrateAbZahl(a);
  if (ab !== null && ab <= 1) k.push(`wer schon mit ${euroText(ab)} im Monat sparen will`);
  if (auslandBoerse(a)) k.push("wer auch an Börsen im Ausland kaufen will");
  if (zinsfreiOhneGebuehr(a)) k.push("wer ein Depot ohne Zinsen und ohne Depotgebühr will");
  return k;
};
export const depotPasstZuReihe = (liste: readonly RohAnbieter[]): string[] => verteilePasstZu(liste, depotKandidaten);

/** Tabelle „Wenn du …, nimm …“ des Depot-Vergleichs. Nur Depots ohne Guthabenzins und ohne Kredit-Hinweis. */
export const depotWasPasst = (): (Lage & { order: string })[] =>
  lagen(depotReihe.filter(depotOhneKredit), [
    { wenn: "ohne Ordergebühr kaufen willst", pass: orderNull },
    { wenn: "alle Halal-ETFs und Fonds in einem Depot willst", pass: (a) => halalAlle(a, "halalEtfsFonds") },
    { wenn: "jede Woche sparen willst", pass: sparWoechentlich },
    { wenn: "mit 1 € im Monat starten willst", pass: (a) => sparrateAbZahl(a) === 1 },
  ]).map((l) => ({ ...l, order: orderText(l.a) }));

/* ------------------------------------------------------------------------------------------------ ETF-Sparplan und Edelmetalle */

const sparplanKandidaten = (a: RohAnbieter): string[] => {
  const k: string[] = [];
  const ab = sparrateAbZahl(a);
  if (ab !== null && ab <= 1) k.push(`wer schon mit ${euroText(ab)} im Monat sparen will`);
  if (sparWoechentlich(a)) k.push("wer öfter als monatlich sparen will");
  if (orderNull(a)) k.push("wer ohne Ordergebühr kaufen will");
  if (halalAlle(a, "halalEtfsFonds")) k.push("wer alle Halal-ETFs und Fonds in einem Depot will");
  const fast = fastAlleEtfs(a);
  if (fast) k.push(fast);
  if (zinsfreiOhneGebuehr(a)) k.push("wer ein Depot ohne Zinsen und ohne Depotgebühr will");
  return k;
};
export const sparplanPasstZuReihe = (liste: readonly RohAnbieter[]): string[] => verteilePasstZu(liste, sparplanKandidaten);

const goldKandidaten = (a: RohAnbieter): string[] => {
  const k: string[] = [];
  if (orderNull(a)) k.push("wer ohne Ordergebühr kaufen will");
  if (halalAlle(a, "halalEtfsFonds")) k.push("wer alle Halal-ETFs und Fonds im selben Depot will");
  if (halalAlle(a, "halalSukuk")) k.push("wer alle Sukuk im selben Depot will");
  const e = anzahl(a, "halalEtfsFonds");
  if (e && e.x >= 10) k.push(`wer ${e.x} von ${e.y} Halal-ETFs und Fonds im selben Depot will`);
  k.push("wer Gold im selben Depot wie seine Halal-ETFs will");
  return k;
};
export const goldPasstZuReihe = (liste: readonly RohAnbieter[]): string[] => verteilePasstZu(liste, goldKandidaten);

/** Tabelle „Wenn du …, nimm …“ des ETF-Sparplan-Vergleichs aus den Depots der Liste (Reihenfolge wie die Seite). */
export const sparplanWasPasst = (liste: readonly RohAnbieter[]): (Lage & { ab: string })[] => {
  const kandidaten = liste.filter(depotOhneKredit);
  const meiste = Math.max(0, ...kandidaten.map((a) => anzahl(a, "halalEtfsFonds")?.x ?? 0));
  return lagen(kandidaten, [
    { wenn: "schon mit 1 € im Monat starten willst", pass: (a) => sparrateAbZahl(a) === 1 },
    { wenn: "jede Woche sparen willst", pass: sparWoechentlich },
    { wenn: "ohne Ordergebühr kaufen willst", pass: orderNull },
    { wenn: "die meisten Halal-ETFs und Fonds in einem Depot ohne Kredit ab Start willst", pass: (a) => meiste > 0 && anzahl(a, "halalEtfsFonds")?.x === meiste },
  ]).map((l) => ({ ...l, ab: sparrateAbZahl(l.a) !== null ? euroText(sparrateAbZahl(l.a) as number) : "–" }));
};

/** Tabelle „Wenn du …, nimm …“ des Edelmetalle-Vergleichs aus den Depots der Liste mit dem Royal-Mint-ETC. */
export const goldWasPasst = (liste: readonly RohAnbieter[]): (Lage & { order: string })[] => {
  const kandidaten = liste.filter((a) => depotOhneKredit(a) && String(a.werte.royalMint ?? "").startsWith("ja"));
  return lagen(kandidaten, [
    { wenn: "den Royal-Mint-ETC ohne Ordergebühr kaufen willst", pass: orderNull },
    { wenn: "im selben Depot alle Halal-ETFs und Fonds willst", pass: (a) => halalAlle(a, "halalEtfsFonds") },
    { wenn: "im selben Depot alle Sukuk willst", pass: (a) => halalAlle(a, "halalSukuk") },
  ]).map((l) => ({ ...l, order: orderText(l.a) }));
};
