/**
 * Was in Österreich und der Schweiz anders geschrieben oder gerechnet wird (DACH1, 23.11.2026, Elias: „Abgeltungssteuer
 * wird in Österreich zu KESt, steuereinfach“, Schweiz in CHF). Nur Wörter und Zeilen, keine Zahlen.
 *
 * Quellen: Finanzfluss Depot-Vergleich Österreich und Broker-Vergleich Schweiz, gelesen am 23.11.2026
 * (finanzfluss.de/vergleich/depot-oesterreich/, /vergleich/broker-schweiz/): Österreich „Steuereinfach in Österreich“, die
 * Bank führt die Kapitalertragsteuer (KESt) ab; Schweiz: Beträge in CHF, keine Kapitalertragsteuer auf Kursgewinne im
 * Privatvermögen. Die Rechtslage prüft Elias vor dem Livegang einer Länderversion.
 */
import type { VergleichsZeile } from "@/components/vergleich/vergleichTypen";
import type { Land } from "@/lib/land";
import { GIRO_FINANZ_MAX } from "@/data/finanzMax";

/** Andere Beschriftung einer Zeile je Land (Schlüssel der Zeile zu neuem Wort). */
const ZEILEN_WORT: Record<Land, Record<string, string>> = {
  de: {},
  /* „Dispo“ heißt in Österreich Überziehung oder Überziehungsrahmen (Prüfung DACH1 S-9; N26 Österreich sagt selbst
     „Überziehungsrahmen“, n26.com/de-at/ueberziehungsrahmen). */
  at: { kapest: "Steuereinfach (KESt wird abgeführt)", appIos: "App-Bewertung", keinDispoAbStart: "Keine Überziehung möglich" },
  /* VG27-01 (Elias 06.12.2026): „Dispo“ passt in der Schweiz nicht, dort heißt es Überzug (Kontoüberzug). Das Kriterium ist positiv benannt, das Gute ist „nicht möglich“. */
  ch: { appIos: "App-Bewertung", keinDispoAbStart: "Kein Überzug möglich" },
};

/**
 * Das Wort für den Kredit auf dem Girokonto je Land (VG27-01, Elias 06.12.2026): Deutschland „Dispo“, Österreich „Überziehung“, Schweiz
 * „Überzug“. Eine Stelle für alle sichtbaren Sätze zum Konto (Karten, Tabelle, Beschreibung), damit nirgends „Dispo“ in eine Länderseite rutscht.
 */
export const KREDIT_WORT: Record<Land, string> = { de: "Dispo", at: "Überziehung", ch: "Überzug" };

/**
 * Die Sätze der Karte zur Ampel „Keine Überziehung möglich“ (Elias VG27-01: „Überschreitung möglich, aber bei anderen nicht. Du willst ja,
 * dass Überschreitung nicht möglich ist.“). Grün: Der Anbieter belegt, dass das Konto nicht ins Minus gehen kann. Gelb: Es wird kein Rahmen
 * eingeräumt, ein Minus schließt der Anbieter aber nicht aus (Überschreitung mit Sollzins als Preisposition, oder nur mit Einverständnis).
 * Rot: Ein Rahmen wird bei der Eröffnung automatisch eingeräumt. Deutschland behält seine Sätze (`zinsDispoZeile`).
 */
export const GIRO_AMPEL_TEXT: Record<Exclude<Land, "de">, { gut: string; teils: string; schlecht: string }> = {
  at: { gut: "keine Überziehung möglich", teils: "ungeplantes Minus möglich", schlecht: "Überziehungsrahmen ab Start" },
  ch: { gut: "kein Überzug möglich", teils: "ungeplantes Minus möglich", schlecht: "Überzug ab Start" },
};

/**
 * Wort der gelben Ampel je Zeile und Land (Elias VG20-01, 01.12.2026): In Österreich und der Schweiz ist bei Gelb nichts eingeräumt, das Preisblatt nennt
 * nur den Zins bei einer Überschreitung. „abschaltbar“ passt dort nicht. Seit VG27-01 (06.12.2026) statt „Überschreitung möglich“ der Alltagssatz
 * „ungeplantes Minus möglich“. Deutschland behält das Standardwort.
 */
const ZEILEN_TEILS: Record<Land, Record<string, string>> = {
  de: {},
  at: { keinDispoAbStart: "ungeplantes Minus möglich" },
  ch: { keinDispoAbStart: "ungeplantes Minus möglich" },
};

/**
 * Zeilen, die es im Land nicht gibt. Schweiz: keine Kapitalertragsteuer, also auch kein Abführen. Beide Länder: eine
 * App-Bewertung statt zwei, weil Finanzfluss Österreich und Schweiz nur eine Zahl je Anbieter nennen (`appIos` trägt
 * sie, beim Girokonto aus deutschen Belegen beide Zahlen in einem Wert). Finanzfluss Österreich und Schweiz zeigen keine
 * Kosten für Aktien-Sparpläne und keine depotführende Bank. Girocard, die Zahl der Geldautomaten in Deutschland, der
 * deutsche Kontowechsel-Service und das Ident-Verfahren haben dort keine Entsprechung oder keinen Beleg; ohne Zeile
 * zählen sie auch nicht in die Höchstpunkte (`finanzMaxFuerLand`).
 */
const ZEILEN_WEG: Record<Land, string[]> = {
  de: [],
  at: ["appAndroid", "aktienSparplanKosten", "bank", "girocard", "geldautomaten", "kontowechsel", "ident", "gold", "silber"],
  /* VG27-01 (Elias 06.12.2026: Royal Mint „eine eigene Zeile? Nee, brauchen wir nicht“): In der Schweiz keine Zeile „Royal Mint“; gezählt wird er weiter in der Zeile der Halal-Edelmetalle. */
  ch: ["kapest", "appAndroid", "aktienSparplanKosten", "bank", "girocard", "geldautomaten", "kontowechsel", "ident", "gold", "silber", "royalMint"],
};

/**
 * Erklärung einer Zeile, die in Deutschland ein deutsches Steuerrecht nennt. Royal Mint: „nach einem Jahr steuerfrei“ gilt
 * in Österreich und der Schweiz nicht belegt (recherche-at.md Abschnitt 5) und steht dort nie.
 */
const ZEILEN_HINWEIS: Record<Land, Record<string, string>> = {
  de: {},
  at: {
    royalMint: "Unsere Nummer 1 bei Gold: Barren und Münzen lassen sich ausliefern, und ein jährliches Shariah-Zertifikat liegt vor.",
    /* Prüfung 2: nur mit positivem Beleg des Emittenten. Dass justETF keine Warnung zeigt, ist kein Beleg. */
    halalEtfsFonds: "Wie viele der 6 Halal-ETFs und Fonds mit Zulassung für Österreich (FMA-Register) dort kaufbar sind: iShares MSCI World Islamic, Invesco Dow Jones Islamic, Invesco MSCI ACWI Islamic, Saturna Al-Kawthar, Comgest Growth Europe S und Franklin Shariah Technology Fund.",
    halalSukuk: "Gezählt wird der iShares USD Sukuk, den BlackRock und das FMA-Register für Österreich zugelassen nennen.",
    halalEdelmetalle: "Wie viele der 8 Edelmetall-ETCs dort kaufbar sind, die ihr Emittent für Österreich nennt: 7 ETCs von Invesco und WisdomTree und der Royal Mint Gold.",
    keinDispoAbStart: "Kann dein Konto nicht ins Minus gehen? Grün: Die Bank belegt, dass keine Überziehung möglich ist. Gelb: Es wird kein Überziehungsrahmen eingeräumt, ein ungeplantes Minus ist aber möglich. Rot: Ein Rahmen wird bei der Eröffnung eingeräumt.",
  },
  ch: {
    keinDispoAbStart: "Kann dein Konto nicht ins Minus gehen? Grün: Die Bank belegt, dass kein Überzug möglich ist. Gelb: Es wird kein Überzug eingeräumt, ein ungeplantes Minus ist aber möglich. Rot: Ein Überzug wird bei der Eröffnung eingeräumt.",
    halalEtfsFonds: "Gezählt werden nur Halal-ETFs aus unserem Vergleich, die in der Schweiz zum Vertrieb zugelassen sind.",
    halalEdelmetalle: "Gezählt wird nur der Royal Mint Gold-ETC: HANetf nennt die Schweiz bei den Registrierungen.",
    halalSukuk: "Gezählt wird nur der iShares USD Sukuk, der in der Schweiz zum Vertrieb zugelassen ist.",
    /* LG3 CH (Elias 25.12.2026): Ausland in der Schweiz gestuft, Gebühr und genannter Kursaufschlag zusammen. */
    auslandAbheben: "Gebühr pro Bargeldbezug im Euro-Ausland, mit genanntem Kursaufschlag. Wichtig für Umrah, Urlaub und Heimatbesuch: Je kleiner Gebühr und Aufschlag, desto mehr Punkte.",
    auslandFremdAbheben: "Gebühr pro Bargeldbezug in anderer Fremdwährung, etwa in der Türkei, mit genanntem Kursaufschlag. Je kleiner, desto mehr Punkte.",
    auslandFremdZahlen: "Gebühr und genannter Kursaufschlag für das Bezahlen mit der Karte in Fremdwährung. Je kleiner, desto mehr Punkte.",
  },
};

/**
 * Kosten des Schweizer Privatkontos (LG3 CH, Elias 25.12.2026, raw/2026-12-25-elias-lg3-ch-03-kriterien-wie-schweizer-portale-yuh-neon-top3.md im Vault:
 * „mach mal den Vergleich so von den Kriterien, dass es passt, wie es bei denen ist … deren Kriterien werden schon mehr Sinn machen“). Die Schweizer Portale
 * (Moneyland, liebefinanzen, getrates, investinghero, gelesen 21. und 25.12.2026) werten zuerst die Jahreskosten für Konto und Karte, dann den Aufschlag im
 * Ausland und die App; Bargeld, Überweisung und Handyzahlung sind bei fast allen Schweizer Konten gleich und zählen dort kaum. Darum hier: Kosten wie
 * Deutschland (Kontoführung 15, ohne Bedingung 4, Karte 10 + 5), Ausland 22 gestuft (Kartenzahlung 14, Bezug im Euro-Ausland 4, Bezug in Fremdwährung 4),
 * App 6, Bargeld abheben 4, einzahlen 1, Handyzahlung 4, Überweisung 4, Service 4. Die Halal-Hälfte bleibt unverändert. Die Punkte je Konto stehen in
 * `schweiz.ts` auf dieser Skala.
 */
export const GIRO_FINANZ_MAX_CH: Record<string, number> = {
  kontofuehrung: 15, bankkarte: 10, debitkarte: 5, abheben: 4, einzahlen: 1, mobilesBezahlen: 4, sepa: 4, support: 4, app: 6, ohneBedingung: 4, ausland: 22,
};

/** Die Zeilen eines Vergleichs für ein Land: gleiche Reihenfolge, andere Wörter, fehlende Zeilen raus. */
export const zeilenFuerLand = (zeilen: VergleichsZeile[], land: Land): VergleichsZeile[] =>
  zeilen
    .filter((z) => !ZEILEN_WEG[land].includes(z.key))
    .map((z) => (ZEILEN_WORT[land][z.key] ? { ...z, label: ZEILEN_WORT[land][z.key] } : z))
    .map((z) => (ZEILEN_TEILS[land][z.key] ? { ...z, teilsText: ZEILEN_TEILS[land][z.key] } : z))
    .map((z) => (ZEILEN_HINWEIS[land][z.key] ? { ...z, hinweis: ZEILEN_HINWEIS[land][z.key] } : z));

/**
 * Filter mit den Wörtern des Landes („Keine Überziehung möglich“ statt „Kein Dispo ab Start“, Schweiz „Kein Überzug möglich“). Filter auf Zeilen, die es im
 * Land nicht gibt (Edelmetalle Österreich: Gold- und Silber-ETCs außer Royal Mint), fallen weg.
 */
export const filterFuerLand = <F extends { key: string; label: string }>(filter: F[], land: Land): F[] =>
  filter
    .filter((f) => !ZEILEN_WEG[land].includes(f.key))
    .map((f) => (ZEILEN_WORT[land][f.key] ? { ...f, label: ZEILEN_WORT[land][f.key] } : f));

/**
 * Girokonto-Skala am Inhalt erkannt, nicht am Objekt: Die Vergleichsseite nimmt `GIRO_FINANZ_MAX` aus `girokontoVergleich.ts`, der Rest aus `finanzMax.ts`.
 * Mit `===` rechnete die Seite /ch/vergleich/girokonto mit der deutschen Skala und zeigte Clientis auf 2 (LG3b, 27.12.2026).
 */
const istGiroSkala = (m: Record<string, number>): boolean => {
  const k = Object.keys(GIRO_FINANZ_MAX);
  return Object.keys(m).length === k.length && k.every((x) => m[x] === GIRO_FINANZ_MAX[x]);
};

/** Höchstpunkte ohne die Zeilen, die es im Land nicht gibt, damit kein Anbieter dort Punkte „verliert“. */
export const finanzMaxFuerLand = (finanzMax: Record<string, number>, land: Land): Record<string, number> =>
  land === "ch" && istGiroSkala(finanzMax) ? GIRO_FINANZ_MAX_CH : Object.fromEntries(Object.entries(finanzMax).filter(([k]) => !ZEILEN_WEG[land].includes(k)));

export type LandSprache = {
  /** Zusatz im Seitentitel und in der Beschreibung für Suchmaschinen. */
  seoZusatz: string;
  /** Satz oben auf der Länderseite. */
  einleitung: string;
  /** Satz unter dem Vergleich zur Rangfolge im Land. */
  rangHinweis: string;
};

export const LAND_SPRACHE: Record<Exclude<Land, "de">, LandSprache> = {
  at: {
    seoZusatz: "Österreich",
    einleitung: "Hier steht die Auswahl für Österreich: Anbieter, die du dort nutzen kannst, mit eigener Rangfolge und eigenen Links.",
    rangHinweis:
      `Unsere Rangfolge für Österreich: Zuerst zählt, was beim Anbieter belegt ohne Zinsen nutzbar ist. Die Note besteht je zur Hälfte aus dem Halal-Teil (kaufbare Halal-Anlagen, beim Girokonto keine Überziehung möglich und Karte ohne Kredit) und aus den Kosten.`,
  },
  ch: {
    seoZusatz: "Schweiz",
    einleitung: "Hier steht die Auswahl für die Schweiz: Anbieter, die du dort nutzen kannst, mit eigener Rangfolge, eigenen Links und Preisen in CHF.",
    rangHinweis:
      `Unsere Rangfolge für die Schweiz: Zuerst zählt, was beim Anbieter belegt ohne Zinsen nutzbar ist. Die Note besteht je zur Hälfte aus dem Halal-Teil und aus den Kosten.`,
  },
};
