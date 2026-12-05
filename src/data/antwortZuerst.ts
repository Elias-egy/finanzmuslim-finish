/**
 * B4b „Antwort zuerst“ (SEO106, Plan v3 Abschnitt 9 K1, K2, K4, K10, K11; Vault data/seo/quellen/semrush-2026-12/stufe2/top-level-plan-v3.md):
 * Direkt unter der H1 jedes Vergleichs steht die Antwort auf die Frage der Seite, mit Name und Zahl. Der Name ist der erste Platz der Liste
 * (`VergleichsSeite` gibt ihn hinein: die Nummer 1 des Kastens oder, ohne Kasten, Platz 1 der Rangfolge), die Zahlen sind seine Werte aus den
 * angezeigten Daten. So weicht die Antwort nie von der Liste ab.
 *
 * Regeln (Regelbuch woerter-und-ton.md, startseite-und-navigation.md Nie; memory halal-plus-leistung-und-niedrige-kosten): eine Zins-Aussage nur,
 * wenn die Daten „gut“ führen (Beleg vom Anbieter in `quellen.zinsfreiAbStart`), immer mit „laut Anbieter“; daneben Leistung und Kosten; kein
 * Link, kein Kleingedrucktes, kein „der beste“, kein eigenes Halal-Urteil. Höchstens zwei Sätze.
 */
import type { RohAnbieter } from "./vergleichHelfer";
import { kostenKurz } from "./kostenKurz";
import { FLATEX_SPARPLAN_KOSTEN, istFlatexDepot } from "./flatexHinweise";

const text = (a: RohAnbieter, key: string) => (typeof a.werte[key] === "string" ? String(a.werte[key]).trim() : "");

/** „0,95€“ wird „0,95 €“ (wie die Fließtexte der Seite). */
const euro = (s: string) => s.replace(/(\d)\s?€/g, "$1 €");

/** „9 von 12“ als Zahlpaar, sonst null. */
const zaehlung = (a: RohAnbieter, key: string) => {
  const m = /^(\d+) von (\d+)$/.exec(text(a, key));
  return m ? { x: Number(m[1]), y: Number(m[2]) } : null;
};

/** „11 der 12 Halal-ETFs und Fonds“ oder „alle 12 Halal-ETFs und Fonds“. */
const zahlText = (a: RohAnbieter, key: string, was: string) => {
  const z = zaehlung(a, key);
  if (!z) return null;
  return z.x === z.y ? `alle ${z.y} ${was}` : `${z.x} der ${z.y} ${was}`;
};

/** Was eine Order mindestens kostet, wie in Karte und Ratgeber (`kostenKurz` vor dem Rohwert); nur ein reiner Euro-Betrag. */
const order = (a: RohAnbieter) => {
  const k = kostenKurz(a.id, "orderkosten") ?? text(a, "orderkosten");
  return /^(ab )?[\d,]+\s?€$/.test(k) ? euro(k) : null;
};

const ohneZinsen = (a: RohAnbieter) => a.werte.zinsfreiAbStart === "gut";
const ohneDispo = (a: RohAnbieter) => a.werte.keinDispoAbStart === "gut";

/** Kontoführung: genau „0 €“ steht im Girokonto-Vergleich für „ohne Bedingung kostenlos“ (Filter `kontofuehrung`, erlaubt „0 €“). */
const kontofuehrungGiro = (a: RohAnbieter) => {
  const k = text(a, "kontofuehrung");
  if (/^0\s?€$/.test(k)) return "0 € ohne Bedingung";
  return /^[\d,]+\s?€$/.test(k) ? `${euro(k)} im Monat` : null;
};

/** Girokonto-Vergleich (K1), lange Fassung für die KI-Frage im Ratgeber (`kiFragen.ts`): „Girokonto ohne Zinsen“ als Kaufwort im ersten Satz, Dispo, Kontoführung. */
export const antwortGirokonto = (a: RohAnbieter): string => {
  const merkmale = ohneZinsen(a)
    ? `ein Girokonto ohne Zinsen aufs Guthaben${ohneDispo(a) ? " und ohne Dispo ab Start" : ""}, laut Anbieter.`
    : "";
  const kf = kontofuehrungGiro(a);
  return [`Auf Platz 1 liegt ${a.name}:${merkmale ? ` ${merkmale}` : ""}`, kf ? `Die Kontoführung kostet ${kf}.` : ""]
    .filter(Boolean)
    .join(" ")
    .replace(/:$/, ".");
};

/** Geschäftskonto-Vergleich (K11), lange Fassung für die KI-Frage im Ratgeber. Der Tarifname nur, wenn er mehr sagt als „Geschäftskonto“. */
export const antwortGeschaeftskonto = (a: RohAnbieter): string => {
  const name = a.produkt && !/gesch(ä|ae)ftskonto/i.test(a.produkt) ? `${a.name} ${a.produkt}` : a.name;
  const merkmale = ohneZinsen(a)
    ? `ein Geschäftskonto ohne Zinsen aufs Guthaben${ohneDispo(a) ? " und ohne Dispo ab Start" : ""}, laut Anbieter.`
    : "";
  const k = text(a, "kontofuehrung");
  const kf = /^[\d,]+\s?€$/.test(k) ? `${euro(k)} im Monat` : null;
  return [`Auf Platz 1 liegt ${name}:${merkmale ? ` ${merkmale}` : ""}`, kf ? `Die Kontoführung kostet ${kf}.` : ""]
    .filter(Boolean)
    .join(" ")
    .replace(/:$/, ".");
};

/** Gold und Silber im Depot (K10), lange Fassung für die KI-Frage im Ratgeber: Royal Mint und die weiteren Gold-ETCs, Kosten einer Order, Zinsen. */
export const antwortEdelmetalle = (a: RohAnbieter): string => {
  const rm = text(a, "royalMint") === "ja";
  const gold = zahlText(a, "gold", rm ? "weiteren Gold-ETCs" : "Gold-ETCs");
  const was = [rm ? "den Gold-ETC der Royal Mint" : "", gold ?? ""].filter(Boolean).join(" und ");
  const o = order(a);
  // Prüfung 10 H5: „ab 9,90 €“ ohne „für“ davor.
  const kosten = o ? (o.startsWith("ab ") ? ` ${o} je Order` : ` für ${o} je Order`) : "";
  const satz1 = `Auf Platz 1 liegt ${a.name}${was ? `: Dort kaufst du ${was}${kosten}.` : "."}`;
  return [satz1, ohneZinsen(a) ? "Dein Guthaben bleibt dort laut Anbieter ohne Zinsen." : ""].filter(Boolean).join(" ");
};

/** ETF-Sparplan (K4), lange Fassung für die KI-Frage im Ratgeber: Kosten des Sparplans, Halal-ETFs, Zinsen. flatex nur mit seinem Kostenhinweis (financeAds-Auflage). */
export const antwortEtfSparplan = (a: RohAnbieter): string => {
  const k = text(a, "etfSparplanKosten");
  const kosten = /^[\d,]+\s?€$/.test(k) ? `${euro(k)}${istFlatexDepot(a.id) ? ` ${FLATEX_SPARPLAN_KOSTEN}` : ""}` : null;
  const etf = zahlText(a, "halalEtfsFonds", "Halal-ETFs und Fonds");
  const teil = [kosten ? `Der ETF-Sparplan kostet ${kosten}` : "", etf ? `du kaufst dort ${etf}` : ""].filter(Boolean).join(", und ");
  const satz1 = `Auf Platz 1 liegt ${a.name}${teil ? `: ${teil}.` : "."}`;
  return [satz1, ohneZinsen(a) ? "Dein Guthaben bleibt laut Anbieter ohne Zinsen." : ""].filter(Boolean).join(" ");
};

/* ---------- Kurze Antwort unter der H1 (B6, 05.12.2026; B7 Prüfung 10 M1, S1, S2) ----------
 * Am Handy (390 px) soll die Antwort höchstens drei Zeilen füllen, damit die erste Anbieterkarte oben bleibt (Schwelle in CLAUDE.md: unter 650 px).
 * Darum ein Satz, höchstens `ANTWORT_MAX_ZEICHEN` Zeichen, gleicher Bau wie oben, nur kürzer: „Platz 1: Name. Merkmale, laut Anbieter.“
 * Jede Teilaussage kommt aus einem Datenfeld mit Beleg und sagt beim Kürzen nicht mehr als das Feld (Prüfung 10 M1):
 * - Zinsen: `zinsfreiAbStart` „gut“ → „Guthaben ohne Zinsen“ (Girokonto: „Girokonto ohne Zinsen“, das Kaufwort; gemeint ist das Guthaben wie in der langen Fassung).
 * - Dispo: `keinDispoAbStart` „gut“ → „kein Dispo ab Start“, wörtlich wie das Feld. Nie „ohne Dispo“: das Feld sagt nur, dass zum Start keiner eingeräumt
 *   ist; auf Antrag gibt es bei vielen einen (Norisbank, Vertragsbedingungen PDF 150).
 * - Halal-ETFs: `halalEtfsFonds` „x von y“ → „x von y Halal-ETFs und Fonds“ (die Spalte zählt ETFs und Fonds, Prüfung 10 S1).
 * - Kosten: der reine Euro-Betrag aus `orderkosten` (über `kostenKurz`), `kontofuehrung` oder `etfSparplanKosten`.
 * Grenze 105 Zeichen (B7, Prüfung 10 S2: so passen alle ersten sechs jeder Rangfolge, nicht nur der heutige erste Platz). flatex beim ETF-Sparplan trägt
 * den Pflichtsatz der financeAds-Auflage und hat darum eine eigene Grenze; der Test rechnet die ersten sechs jedes Vergleichs durch. */
export const ANTWORT_MAX_ZEICHEN = 105;
/** flatex beim ETF-Sparplan mit „zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten“ (financeAds-Auflage, `FLATEX_SPARPLAN_KOSTEN`). */
export const ANTWORT_MAX_ZEICHEN_FLATEX = 170;

/** „11 von 12 Halal-ETFs und Fonds“ oder „alle 12 Halal-ETFs und Fonds“. */
const kurzZahl = (a: RohAnbieter, key: string, was: string) => {
  const z = zaehlung(a, key);
  if (!z) return null;
  return z.x === z.y ? `alle ${z.y} ${was}` : `${z.x} von ${z.y} ${was}`;
};

/** „Platz 1: Name.“ plus Merkmale, durch Komma getrennt; „laut Anbieter“ am Ende, wenn eine Zins- oder Dispo-Aussage dabei ist. */
const kurz = (name: string, merkmale: Array<string | null | false>, mitQuelle: boolean) => {
  const m = merkmale.filter((x): x is string => Boolean(x));
  if (mitQuelle) m.push("laut Anbieter");
  return `Platz 1: ${name}.${m.length ? ` ${m.join(", ")}.` : ""}`;
};

/** Die erste Fassung, die unter die Grenze passt; die vorderen sagen mehr. Passt keine, die kürzeste (der Test fängt das). */
const passend = (fassungen: string[], grenze = ANTWORT_MAX_ZEICHEN) =>
  fassungen.find((f) => f.length <= grenze) ?? fassungen.reduce((a, b) => (b.length < a.length ? b : a));

/** Der Euro-Betrag, den die kurze Antwort als Kosten nennt, je Vergleich aus seinem Datenfeld (für Satz und Test). */
export const kurzKosten = {
  depot: (a: RohAnbieter) => order(a),
  edelmetalle: (a: RohAnbieter) => order(a),
  girokonto: (a: RohAnbieter) => (/^[\d,]+\s?€$/.test(text(a, "kontofuehrung")) ? euro(text(a, "kontofuehrung")) : null),
  geschaeftskonto: (a: RohAnbieter) => (/^[\d,]+\s?€$/.test(text(a, "kontofuehrung")) ? euro(text(a, "kontofuehrung")) : null),
  etfSparplan: (a: RohAnbieter) => (/^[\d,]+\s?€$/.test(text(a, "etfSparplanKosten")) ? euro(text(a, "etfSparplanKosten")) : null),
};

/** Halal-ETFs und Fonds wie die Spalte des Vergleichs. */
const HALAL_ETFS_FONDS = "Halal-ETFs und Fonds";

/** Depot-Vergleich (K2): Zinsen, Halal-ETFs und Fonds, Kosten einer Order. */
export const kurzDepot = (a: RohAnbieter): string => {
  const o = kurzKosten.depot(a);
  return kurz(a.name, [ohneZinsen(a) && "Guthaben ohne Zinsen", kurzZahl(a, "halalEtfsFonds", HALAL_ETFS_FONDS), o && `${o} je Order`], ohneZinsen(a));
};

/** Girokonto-Vergleich (K1): „Girokonto ohne Zinsen“ als Kaufwort, Dispo wie das Feld, Kontoführung. */
export const kurzGirokonto = (a: RohAnbieter): string => {
  const k = kurzKosten.girokonto(a);
  return kurz(
    a.name,
    [ohneZinsen(a) && "Girokonto ohne Zinsen", ohneZinsen(a) && ohneDispo(a) && "kein Dispo ab Start", k && `${k} Kontoführung`],
    ohneZinsen(a),
  );
};

/** Geschäftskonto-Vergleich (K11). Der Tarifname nur, wenn er mehr sagt als „Geschäftskonto“. */
export const kurzGeschaeftskonto = (a: RohAnbieter): string => {
  const name = a.produkt && !/gesch(ä|ae)ftskonto/i.test(a.produkt) ? `${a.name} ${a.produkt}` : a.name;
  const k = kurzKosten.geschaeftskonto(a);
  /* Tarifnamen sind hier lang („Vivid Business Free Start“): Passt der Satz mit Dispo nicht unter die Grenze, steht der Dispo nur in der langen Fassung (KF 20). */
  return passend([
    kurz(name, [ohneZinsen(a) && "Geschäftskonto ohne Zinsen", ohneZinsen(a) && ohneDispo(a) && "kein Dispo ab Start", k && `${k} Kontoführung`], ohneZinsen(a)),
    kurz(name, [ohneZinsen(a) && "Geschäftskonto ohne Zinsen", k && `${k} Kontoführung`], ohneZinsen(a)),
  ]);
};

/** Gold und Silber im Depot (K10): Royal Mint oder Gold-ETCs, Kosten einer Order, Zinsen aufs Guthaben. */
export const kurzEdelmetalle = (a: RohAnbieter): string => {
  const o = kurzKosten.edelmetalle(a);
  const gold = text(a, "royalMint") === "ja" ? "Gold-ETC der Royal Mint" : kurzZahl(a, "gold", "Gold-ETCs");
  return kurz(a.name, [gold, o && `${o} je Order`, ohneZinsen(a) && "Guthaben ohne Zinsen"], ohneZinsen(a));
};

/** ETF-Sparplan (K4): Kosten des Sparplans, Halal-ETFs und Fonds, Zinsen. Kommt flatex auf Platz 1, steht zusätzlich der Kostenhinweis (financeAds-Auflage) und der Satz wird länger. */
export const kurzEtfSparplan = (a: RohAnbieter): string => {
  const k = kurzKosten.etfSparplan(a);
  const kosten = k ? `ETF-Sparplan ${k}${istFlatexDepot(a.id) ? ` ${FLATEX_SPARPLAN_KOSTEN}` : ""}` : null;
  /* Lange Namen („Scalable Capital“): sonst „Halal-Fonds“, auch die ETFs sind Fonds; die lange Fassung (KF 26) sagt „Halal-ETFs und Fonds“. */
  return passend(
    [HALAL_ETFS_FONDS, "Halal-Fonds"].map((was) => kurz(a.name, [kosten, kurzZahl(a, "halalEtfsFonds", was), ohneZinsen(a) && "Guthaben ohne Zinsen"], ohneZinsen(a))),
    istFlatexDepot(a.id) ? ANTWORT_MAX_ZEICHEN_FLATEX : ANTWORT_MAX_ZEICHEN,
  );
};
