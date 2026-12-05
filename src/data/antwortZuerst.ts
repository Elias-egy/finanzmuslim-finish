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
  const satz1 = `Auf Platz 1 liegt ${a.name}${was ? `: Dort kaufst du ${was}${o ? ` für ${o} je Order` : ""}.` : "."}`;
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

/* ---------- Kurze Antwort unter der H1 (B6, 05.12.2026) ----------
 * Am Handy (390 px) soll die Antwort höchstens drei Zeilen füllen, damit die erste Anbieterkarte oben bleibt (Schwelle in CLAUDE.md: unter 650 px).
 * Darum ein Satz, höchstens `ANTWORT_MAX_ZEICHEN` Zeichen, gleicher Bau wie oben, nur kürzer: „Platz 1: Name. Merkmale, laut Anbieter.“
 * Zahlen und Zins-Aussage kommen aus denselben Werten wie die lange Fassung; die lange Fassung steht weiter in den Fragen des Ratgebers. */
export const ANTWORT_MAX_ZEICHEN = 95;

/** „11 von 12 Halal-ETFs“ oder „alle 12 Halal-ETFs“. */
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

/** Depot-Vergleich (K2): Zinsen, Halal-ETFs, Kosten einer Order. */
export const kurzDepot = (a: RohAnbieter): string => {
  const o = order(a);
  return kurz(a.name, [ohneZinsen(a) && "Guthaben ohne Zinsen", kurzZahl(a, "halalEtfsFonds", "Halal-ETFs"), o && `${o} je Order`], ohneZinsen(a));
};

/** Girokonto-Vergleich (K1): „Girokonto ohne Zinsen“ als Kaufwort, Dispo, Kontoführung. */
export const kurzGirokonto = (a: RohAnbieter): string => {
  const k = text(a, "kontofuehrung");
  return kurz(
    a.name,
    [ohneZinsen(a) && `Girokonto ohne Zinsen${ohneDispo(a) ? " und Dispo" : ""}`, /^[\d,]+\s?€$/.test(k) && `${euro(k)} Kontoführung`],
    ohneZinsen(a),
  );
};

/** Geschäftskonto-Vergleich (K11). Der Tarifname nur, wenn er mehr sagt als „Geschäftskonto“. */
export const kurzGeschaeftskonto = (a: RohAnbieter): string => {
  const name = a.produkt && !/gesch(ä|ae)ftskonto/i.test(a.produkt) ? `${a.name} ${a.produkt}` : a.name;
  const k = text(a, "kontofuehrung");
  return kurz(
    name,
    [ohneZinsen(a) && `Geschäftskonto ohne Zinsen${ohneDispo(a) ? " und Dispo" : ""}`, /^[\d,]+\s?€$/.test(k) && `${euro(k)} Kontoführung`],
    ohneZinsen(a),
  );
};

/** Gold und Silber im Depot (K10): Royal Mint oder Gold-ETCs, Kosten einer Order, Zinsen. */
export const kurzEdelmetalle = (a: RohAnbieter): string => {
  const o = order(a);
  const gold = text(a, "royalMint") === "ja" ? "Gold-ETC der Royal Mint" : kurzZahl(a, "gold", "Gold-ETCs");
  return kurz(a.name, [gold, o && `${o} je Order`, ohneZinsen(a) && "keine Zinsen"], ohneZinsen(a));
};

/** ETF-Sparplan (K4): Kosten des Sparplans, Halal-ETFs, Zinsen. Kommt flatex auf Platz 1, steht zusätzlich der Kostenhinweis (financeAds-Auflage) und der Satz wird länger. */
export const kurzEtfSparplan = (a: RohAnbieter): string => {
  const k = text(a, "etfSparplanKosten");
  const kosten = /^[\d,]+\s?€$/.test(k) ? `ETF-Sparplan ${euro(k)}${istFlatexDepot(a.id) ? ` ${FLATEX_SPARPLAN_KOSTEN}` : ""}` : null;
  return kurz(a.name, [kosten, kurzZahl(a, "halalEtfsFonds", "Halal-ETFs"), ohneZinsen(a) && "Guthaben ohne Zinsen"], ohneZinsen(a));
};
