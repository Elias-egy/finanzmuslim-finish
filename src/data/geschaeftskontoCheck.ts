/**
 * Geschäftskonto-Check (/check/geschaeftskonto?quelle=…), SEO89 30.11.2026.
 *
 * Auftrag Elias SEO89-01 (Vault raw/2026-11-30-elias-seo89-01-antworten-wartet-auf-dich.md): „Ja, ich würde das Match, also diese
 * Fragerunde, eine ganz neue machen. Das heißt, dass die Normalos nicht von Geschäftskonten mitbekommen und die Leute, die
 * Geschäftskonten wollen, nur das bekommen. Nur diesen Funnel.“ Plan im Vault data/seo/plan/2026-11-30-seo89-geschaeftskonto-fragerunde.md.
 *
 * Vorbild ist der Halal-Finanz-Check (/check, halalFinanzCheck.ts): dieselbe Chat-Ansicht, derselbe Ladescreen, dasselbe Ergebnis mit
 * einem Knopf. Die Fragen stellen genau die Bedarfe der Ratgeber-Tabelle „Welches Geschäftskonto ohne Zinsen passt zu dir?“
 * (geschaeftsRatgeber.ts geschaeftsWasPasst): Rechtsform, Bargeld einzahlen, Unterkonten oder nichts zahlen.
 *
 * Das Match ist nie von Hand gesetzt: das erste Konto in der Reihenfolge des Geschäftskonto-Vergleichs (geschaeftsReihe), das laut
 * Anbieter ohne Zinsen nutzbar ist, keinen Dispo ab Start hat, eine Karte ohne Kredit hat und zu den Antworten passt. Seit Variante A (Elias,
 * 07.12.2026, Regel 20: „Provision kauft keinen Platz“) zählt der Partnerlink nicht mehr: Auch ein Konto ohne Partnerlink kann das Match sein und
 * bekommt einen normalen Link zur Website des Anbieters (`normalerLink`, ohne /out/, ohne Stern). Alle Werte kommen aus
 * geschaeftskontoVergleich.ts (Linie VG12, hier nur gelesen).
 */
import { GESCHAEFT_FINANZ_MAX } from "@/data/finanzMax";
import { normalerLink } from "@/lib/anbieterZiel";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { zinsHinweis } from "@/data/zinsHinweise";
import { G_EINSTIEGE, type GEinstieg } from "@/data/geschaeftskontoCheckPfad";
import { geschaeftsAnzahl, geschaeftsName, geschaeftsReihe, kontofuehrung, unterkonten, vorteile } from "@/data/geschaeftsRatgeber";

export { GESCHAEFT_CHECK_PFAD, geschaeftCheckLink, istGeschaeftskontoSeite } from "@/data/geschaeftskontoCheckPfad";

/**
 * Woher jemand kommt: Kopfknopf, Handy-Menü, Geschäftskonto-Beitrag, Freebie „Top 3 Geschäftskonten“, ManyChat-Stichwort Business,
 * alles andere. Ohne ?quelle= „homepage“.
 */
export type GQuelle = GEinstieg | "homepage";
export const gQuelleAus = (wert: string | null | undefined): GQuelle => G_EINSTIEGE.find((q) => q === wert) ?? "homepage";

/**
 * Das orange Etikett der Geschäftskonto-Runde (Elias VG23-09: „Dann steht da ja passt zu deiner Anfrage. Das erkennt die Kennung. Abhängig
 * davon, wovon die Leute kommen.“): jeder, der über einen Einstieg kommt (Vergleich, Beitrag, Freebie, Stichwort), hat nach einem
 * Geschäftskonto gefragt; nur ohne Herkunft („homepage“) steht keins.
 */
export const ANFRAGE_HINWEIS = "passt zu deiner Anfrage";
export const gHinweis = (quelle: GQuelle): string | undefined => (quelle === "homepage" ? undefined : ANFRAGE_HINWEIS);

export type GRechtsform = "freiberufler" | "gewerbe" | "gesellschaft";
export type GBargeld = "ja" | "nein";
export type GWichtig = "unterkonten" | "kosten";
export type GAntworten = { rechtsform?: GRechtsform; bargeld?: GBargeld; wichtig?: GWichtig };
export type GFrageId = keyof GAntworten;

export type GOption = { wert: string; titel: string };
/** Wie im Check: `warum` ist die erste Sprechblase, `titel` die Frage selbst. */
export type GFrage = { id: GFrageId; warum: string; titel: string; optionen: GOption[] };

/** Zeile im Kopf des Chats (im Check: „Hat 35 Depots und 54 Konten getestet“). */
export const KOPF_ZEILE = `Hat ${geschaeftsAnzahl} Geschäftskonten verglichen`;

export const G_FRAGEN: Record<GFrageId, GFrage> = {
  rechtsform: {
    id: "rechtsform",
    // Satz aus dem Geschäftskonto-Beitrag (SEO84, AutorAufruf), Anrede „Assalamu alaikum“ (woerter-und-ton, 23.11.).
    warum: `Assalamu alaikum! Ich habe ${geschaeftsAnzahl} Geschäftskonten verglichen und bei jedem auf Zinsen, Dispo, Karte und Kosten geachtet.`,
    titel: "Was für ein Geschäft hast du?",
    optionen: [
      { wert: "freiberufler", titel: "Freiberufler" },
      { wert: "gewerbe", titel: "Gewerbe" },
      { wert: "gesellschaft", titel: "GbR, UG oder GmbH" },
    ],
  },
  bargeld: {
    id: "bargeld",
    warum: "Nicht jedes Geschäftskonto nimmt Bargeld an.",
    titel: "Zahlst du Bargeld auf das Konto ein?",
    optionen: [
      { wert: "ja", titel: "Ja, regelmäßig" },
      { wert: "nein", titel: "Selten oder nie" },
    ],
  },
  wichtig: {
    id: "wichtig",
    // Elias RN13-03 zum Depot: „Jedes Depot hat andere Stärken. Deshalb frage ich, was für dich zählt.“
    warum: "Jedes Konto hat andere Stärken. Deshalb frage ich, was für dich zählt.",
    titel: "Was ist dir wichtiger?",
    optionen: [
      { wert: "unterkonten", titel: "Unterkonten für die Steuer" },
      { wert: "kosten", titel: "Im Monat nichts zahlen" },
    ],
  },
};

/** Welche Frage als Nächstes kommt; null, wenn das Match feststeht. „Was ist dir wichtiger?“ nur nach „Selten oder nie“. */
export const gNaechsteFrage = (a: GAntworten): GFrageId | null => {
  if (!a.rechtsform) return "rechtsform";
  if (!a.bargeld) return "bargeld";
  if (a.bargeld === "nein" && !a.wichtig) return "wichtig";
  return null;
};

/** Zahl der Fragen auf dem Weg, den die Antworten bisher nehmen (für die Striche oben). */
export const gFragenGesamt = (a: GAntworten): number => (a.bargeld === "ja" ? 2 : 3);

// ---------------------------------------------------------------------------
// Match aus den Daten des Vergleichs

const w = (a: RohAnbieter, k: string) => String(a.werte[k] ?? "").trim();
const gruen = (a: RohAnbieter) =>
  a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut" && a.werte.karteOhneKredit === "gut";
const fuerWenHat = (a: RohAnbieter, form: string) => w(a, "fuerWen").split(/,\s*/).includes(form);

/** Darf das Konto diese Rechtsform eröffnen? „GbR, UG oder GmbH“ verlangt alle drei, damit jede dieser Rechtsformen bedient ist. */
export const passtRechtsform = (a: RohAnbieter, r: GRechtsform): boolean => {
  if (r === "freiberufler") return a.werte.freiberufler === true;
  if (r === "gewerbe") return a.werte.gewerbe === true;
  return a.werte.kapitalgesellschaft === true && fuerWenHat(a, "GbR");
};
const bargeldFrei = (a: RohAnbieter) => w(a, "einzahlen") === "0 €";
/** Bargeld einzahlen geht überhaupt (mit oder ohne Gebühr); „Nicht möglich“ und „Nicht angegeben“ nicht. */
const bargeldMoeglich = (a: RohAnbieter) => !["", "Nicht möglich", "Nicht angegeben"].includes(w(a, "einzahlen"));
/** Kontoführung im Monat als Zahl („7,99 €“ → 7,99), für die Kosten bei „Bargeld ja“. */
const monatlich = (a: RohAnbieter) => Number(w(a, "kontofuehrung").replace(/\./g, "").replace(",", ".").match(/[\d.]+/)?.[0] ?? Infinity);
const hatUnterkonten = (a: RohAnbieter) => Boolean(w(a, "unterkonten")) && w(a, "unterkonten") !== "Keine";
const ohneGrundgebuehr = (a: RohAnbieter) => w(a, "kontofuehrung") === "0 €";

/** Hat das Konto einen Knopf: einen Partnerlink oder (Regel 20) eine Website für den normalen Link? */
const hatKnopf = (a: RohAnbieter) => Boolean(a.link) || normalerLink({ name: a.name, domain: a.domain }) !== null;

/** Konten, die als Match in Frage kommen: alle drei Halal-Merkmale grün und ein Knopf (Partnerlink oder normaler Link, Regel 20). Reihenfolge wie im Vergleich. */
export const gKandidaten = (reihe: RohAnbieter[] = geschaeftsReihe): RohAnbieter[] => reihe.filter((a) => gruen(a) && hatKnopf(a));

/**
 * Das Match: das erste Konto der Vergleichs-Reihenfolge, das zu allen Antworten passt. Passt keins, fällt zuerst „Was ist dir wichtiger?“
 * weg, dann das Bargeld; die Rechtsform bleibt immer (bei „GbR, UG oder GmbH“ zuletzt: UG und GmbH ohne GbR).
 *
 * Bargeld ja (VG24-05, Elias 03.12.: „8 Euro im Monat bei Bonk. Ist das nicht viel? … der Vergleich muss wirklich stimmig sein“): Accountable und
 * Vivid vorn nehmen kein Bargeld an. Dann zählt jedes Konto, bei dem Einzahlen überhaupt geht, das mit der niedrigsten Kontoführung zuerst, bei
 * gleichem Preis der Platz im Vergleich. Vorher galt nur „Einzahlen 0 €“, und das traf bunq Core nach einem Finanzfluss-Wert, den bunq selbst
 * nicht nennt (2,5 %, 100 € im Monat frei).
 */
export const gMatch = (a: GAntworten, reihe: RohAnbieter[] = geschaeftsReihe): RohAnbieter | null => {
  const r = a.rechtsform;
  if (!r) return null;
  const alle = gKandidaten(reihe);
  const k = a.bargeld === "ja" ? alle.map((x, i) => ({ x, i })).sort((p, q) => monatlich(p.x) - monatlich(q.x) || p.i - q.i).map((z) => z.x) : alle;
  const wichtig = (x: RohAnbieter) => (a.wichtig === "unterkonten" ? hatUnterkonten(x) : a.wichtig === "kosten" ? ohneGrundgebuehr(x) : true);
  const bar = (x: RohAnbieter) => (a.bargeld === "ja" ? bargeldMoeglich(x) : true);
  const stufen: ((x: RohAnbieter) => boolean)[] = [
    (x) => passtRechtsform(x, r) && bar(x) && wichtig(x),
    (x) => passtRechtsform(x, r) && bar(x),
    (x) => passtRechtsform(x, r),
    (x) => r === "gesellschaft" && x.werte.kapitalgesellschaft === true,
  ];
  for (const s of stufen) {
    const treffer = k.find(s);
    if (treffer) return treffer;
  }
  return null;
};

// ---------------------------------------------------------------------------
// Passung in Prozent, gerechnet wie die Konto-Passung des Checks (kontoPassung): Merkmale mal Gewicht, nie eine feste Zahl, höchstens 98.

export const G_PASSUNG_MAX = 98;
const ampel = (v: unknown) => (v === "gut" ? 1 : v === "teils" ? 0.5 : 0);
const summe = (r: Record<string, number> | undefined) => Object.values(r ?? {}).reduce((x, y) => x + y, 0);
/** Kostenanteil aus den Kostenpunkten des Vergleichs (finanzPunkte gegen GESCHAEFT_FINANZ_MAX, wie die Rangfolge rechnet). */
export const gKostenAnteil = (a: RohAnbieter): number => Math.min(1, summe(a.finanzPunkte) / summe(GESCHAEFT_FINANZ_MAX));
const unterkontenAnteil = (a: RohAnbieter) => {
  const u = w(a, "unterkonten");
  if (u === "Unbegrenzt") return 1;
  const n = Number(u.match(/\d+/)?.[0] ?? 0);
  return Math.min(1, n / 10);
};
const einzahlenAnteil = (a: RohAnbieter) => {
  const e = w(a, "einzahlen");
  if (e === "0 €") return 1;
  if (/nicht möglich/i.test(e) || !e) return 0;
  return 0.5;
};

/**
 * Gewichte: Ohne Zinsen 25, Kein Dispo ab Start 20, Karte ohne Kredit 10 (wie beim Konto im Check), Kosten 20 (Kostenpunkte des Vergleichs),
 * Rechtsform 10 (passt genau 1, nur UG und GmbH 0,5), dazu je Antwort: Bargeld 20 (Einzahlen 0 € voll, mit Gebühr halb, nicht möglich null),
 * Unterkonten 15 (zehn und mehr voll), nichts zahlen 15 (Kontoführung 0 € voll).
 */
export const gPassung = (k: RohAnbieter, a: GAntworten): number => {
  const teile: [number, number][] = [
    [25, ampel(k.werte.zinsfreiAbStart)],
    [20, ampel(k.werte.keinDispoAbStart)],
    [10, ampel(k.werte.karteOhneKredit)],
    [20, gKostenAnteil(k)],
    [10, a.rechtsform && passtRechtsform(k, a.rechtsform) ? 1 : 0.5],
  ];
  if (a.bargeld === "ja") teile.push([20, einzahlenAnteil(k)]);
  if (a.wichtig === "unterkonten") teile.push([15, unterkontenAnteil(k)]);
  if (a.wichtig === "kosten") teile.push([15, ohneGrundgebuehr(k) ? 1 : 0]);
  const g = teile.reduce((x, [gewicht]) => x + gewicht, 0);
  const p = teile.reduce((x, [gewicht, anteil]) => x + gewicht * anteil, 0);
  return Math.min(G_PASSUNG_MAX, Math.round((100 * p) / g));
};

// ---------------------------------------------------------------------------
// Kennung am Knopf: fg, Einstieg, Anbieter (src/lib/attribution.ts GESCHAEFT_STELLE, gleiche Form wie fc im Check, ohne Test-Fassung).

const QUELLE_KURZ: Record<GQuelle, string> = { kopf: "ko", menue: "me", blog: "bl", freebie: "fr", business: "bu", homepage: "hp" };
const PARTNER_KURZ: Record<string, string> = { "n26-business": "nb", "vivid-business": "vb", "vivid-freelance": "vb", accountable: "ac", bunq: "bq", tide: "td" };
export const GESCHAEFT_SRC = /^fg(ko|me|hp|bl|fr|bu)(nb|vb|ac|bq|td|gk)$/;
const partnerVon = (a: RohAnbieter) => (a.link ?? "").replace(/^\/out\//, "").split("?")[0];
export const gSrc = (quelle: GQuelle, a: RohAnbieter): string => `fg${QUELLE_KURZ[quelle]}${PARTNER_KURZ[partnerVon(a)] ?? "gk"}`;
export const gOutLink = (quelle: GQuelle, a: RohAnbieter): string => `${a.link}?src=${gSrc(quelle, a)}`;

// ---------------------------------------------------------------------------
// Ergebnis

export type GErgebnis = {
  anbieter: RohAnbieter;
  /** „Dein Match: ein Geschäftskonto bei N26“ wie „Dein Match: ein kostenloses Girokonto bei norisbank“ im Check. */
  ueberschrift: string;
  /** Ein, zwei Sätze, in denen sich der Leser aus seinen Antworten wiederfindet (wie matchSatz im Check). */
  satz: string;
  kartenTitel: string;
  preis: string;
  vorteile: string[];
  /** Was du für null Zinsen tust, Satz des Vergleichs (zinsHinweise.ts), nur wenn es einen gibt. */
  pflicht?: string;
  knopf: string;
  /** Mit Partnerlink der Weg über /out, sonst (Regel 20) der normale Link zur Website des Anbieters. */
  link: string;
  /** Falsch bei einem Konto ohne Partnerlink: kein Stern, kein „Werbung“, `rel="nofollow noopener"`. */
  partner: boolean;
  passung: number;
  /** Orange Etikett „passt zu deiner Anfrage“, je nach Herkunft (gHinweis). */
  hinweis?: string;
};

const RECHTSFORM_SATZ: Record<GRechtsform, string> = {
  freiberufler: "Du bist Freiberufler",
  gewerbe: "Du hast ein Gewerbe",
  gesellschaft: "Du führst eine GbR, UG oder GmbH",
};

/** Der Haken zur eigenen Antwort steht zuerst, dann die Häkchen des Vergleichs (geschaeftsRatgeber.ts vorteile), höchstens vier. */
const gVorteile = (k: RohAnbieter, a: GAntworten): string[] => {
  const vorn: string[] = [];
  // SEO89 Seiten-Prüfer S4: nie ein grüner Haken auf „Bargeld einzahlen: Nicht möglich“
  if (a.bargeld === "ja" && bargeldFrei(k)) vorn.push("Bargeld einzahlen ohne Gebühr");
  else if (a.bargeld === "ja" && bargeldMoeglich(k)) vorn.push(`Bargeld einzahlen: ${w(k, "einzahlen")}`);
  if (a.wichtig === "unterkonten" && hatUnterkonten(k)) vorn.push(`Unterkonten: ${unterkonten(k)}`);
  if (a.wichtig === "kosten" && ohneGrundgebuehr(k)) vorn.push("Kostenlose Kontoführung");
  // SEO89 Seiten-Prüfer S2: Halal als ein Haken, danach Leistung und Kosten (woerter-und-ton Z. 41)
  const halal = k.werte.zinsfreiAbStart === "gut" && k.werte.keinDispoAbStart === "gut" ? ["Ohne Zinsen und ohne Dispo"] : [];
  const rest = vorteile(k).map((v) => v.text).filter((t) => !["Ohne Zinsen nutzbar", "Kein Dispo ab Start"].includes(t));
  const alle = [...vorn, ...halal, ...rest];
  return alle.filter((v, i) => alle.indexOf(v) === i).slice(0, 4);
};

export const gErgebnisAus = (a: GAntworten, quelle: GQuelle, reiheDaten: RohAnbieter[] = geschaeftsReihe): GErgebnis | null => {
  if (gNaechsteFrage(a) !== null) return null;
  const k = gMatch(a, reiheDaten);
  if (!k || !a.rechtsform) return null;
  const partner = Boolean(k.link);
  const normal = normalerLink({ name: k.name, domain: k.domain });
  if (!partner && !normal) return null;
  const wunsch =
    a.bargeld === "ja"
      ? bargeldMoeglich(k)
        ? " und zahlst Bargeld ein"
        : ""
      : a.wichtig === "unterkonten"
        ? " und willst Unterkonten für die Steuer"
        : a.wichtig === "kosten"
          ? " und willst im Monat nichts zahlen"
          : "";
  return {
    anbieter: k,
    ueberschrift: `Dein Ergebnis: ein ${ohneGrundgebuehr(k) ? "kostenloses " : ""}Geschäftskonto bei ${k.name}`,
    // SEO89 Seiten-Prüfer S1: ein Satz, in dem sich der Leser wiederfindet, ohne die Haken darunter zu wiederholen
    satz: `${RECHTSFORM_SATZ[a.rechtsform]}${wunsch}. Dafür passt ${geschaeftsName(k)}.`,
    kartenTitel: geschaeftsName(k),
    preis: kontofuehrung(k),
    vorteile: gVorteile(k, a),
    // SEO89 Seiten-Prüfer S3: keine graue Zeile ohne Handlung; „Eröffne es nicht.“ (Tagesgeld) bleibt
    pflicht: ((p) => (p && !p.includes("Du musst nichts einstellen") ? p : undefined))(zinsHinweis("geschaeftskonto", k)),
    knopf: "Konto eröffnen",
    link: partner ? gOutLink(quelle, k) : normal!.href,
    partner,
    passung: gPassung(k, a),
    hinweis: gHinweis(quelle),
  };
};

/** Texte des Ladescreens (CheckLaden.tsx), genau vier Zeilen, die dritte zählt bis zur Zahl der Geschäftskonten im Vergleich. */
export const gLadenTexte = (a: GAntworten) => ({
  oben: "Danke für deine Antworten!",
  titel: "Dein passendes Geschäftskonto wird gesucht",
  schritte: [
    "Geschäftskonten ohne Zinsen auf dein Guthaben filtern",
    a.bargeld === "ja"
      ? "Bargeld einzahlen je Konto prüfen"
      : a.rechtsform === "gesellschaft"
        ? "Konten für GbR, UG und GmbH prüfen"
        : a.rechtsform === "gewerbe"
          ? "Konten für dein Gewerbe prüfen"
          : "Konten für Freiberufler prüfen",
    "{n} von {max} Geschäftskonten verglichen",
    "Dein Ergebnis berechnen",
  ] as [string, string, string, string],
  zaehlerMax: geschaeftsAnzahl,
});
