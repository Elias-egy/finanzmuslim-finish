/**
 * B4b „Antwort zuerst“ (SEO106, Plan v3 Abschnitt 9 K1, K2, K4, K10, K11; Vault data/seo/quellen/semrush-2026-12/stufe2/top-level-plan-v3.md):
 * Direkt unter der H1 jedes Vergleichs steht die Antwort auf die Frage der Seite, mit Name und Zahl. Der Name ist der erste Platz der Liste
 * (`VergleichsSeite` gibt ihn hinein: die Nummer 1 des Kastens oder, ohne Kasten, Platz 1 der Rangfolge), die Zahlen sind seine Werte aus den
 * angezeigten Daten. So weicht die Antwort nie von der Liste ab.
 *
 * SEO107 (06.12.2026): Die eigene Zeile „Platz 1: …“ unter der H1 gibt es nicht mehr (Elias: „Warum klatschst du den da oben rein, obwohl man direkt
 * unten sieht?“). Die Seiten zeigen stattdessen `vorn*` (ganz unten) als letzten Satz der Einleitung. Die `kurz*`-Fassungen bleiben für die
 * KI-Frage im Ratgeber (`kiFragen.ts`) und deren Tests.
 *
 * Regeln (Regelbuch woerter-und-ton.md, startseite-und-navigation.md Nie; memory halal-plus-leistung-und-niedrige-kosten): eine Zins-Aussage nur,
 * wenn die Daten „gut“ führen (Beleg vom Anbieter in `quellen.zinsfreiAbStart`), ohne den Zusatz „laut Anbieter“ (Elias 07.12.2026); daneben Leistung und Kosten; kein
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
    ? `ein Girokonto ohne Zinsen aufs Guthaben${ohneDispo(a) ? " und ohne Dispo ab Start" : ""}.`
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
    ? `ein Geschäftskonto ohne Zinsen aufs Guthaben${ohneDispo(a) ? " und ohne Dispo ab Start" : ""}.`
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
  return [satz1, ohneZinsen(a) ? "Dein Guthaben bleibt dort ohne Zinsen." : ""].filter(Boolean).join(" ");
};

/** ETF-Sparplan (K4), lange Fassung für die KI-Frage im Ratgeber: Kosten des Sparplans, Halal-ETFs, Zinsen. flatex nur mit seinem Kostenhinweis (financeAds-Auflage). */
export const antwortEtfSparplan = (a: RohAnbieter): string => {
  const k = text(a, "etfSparplanKosten");
  const kosten = /^[\d,]+\s?€$/.test(k) ? `${euro(k)}${istFlatexDepot(a.id) ? ` ${FLATEX_SPARPLAN_KOSTEN}` : ""}` : null;
  const etf = zahlText(a, "halalEtfsFonds", "Halal-ETFs und Fonds");
  const teil = [kosten ? `Der ETF-Sparplan kostet ${kosten}` : "", etf ? `du kaufst dort ${etf}` : ""].filter(Boolean).join(", und ");
  const satz1 = `Auf Platz 1 liegt ${a.name}${teil ? `: ${teil}.` : "."}`;
  return [satz1, ohneZinsen(a) ? "Dein Guthaben bleibt ohne Zinsen." : ""].filter(Boolean).join(" ");
};

/* ---------- Kurze Antwort unter der H1 (B6, 05.12.2026; B7 Prüfung 10 M1, S1, S2) ----------
 * Am Handy (390 px) soll die Antwort höchstens drei Zeilen füllen, damit die erste Anbieterkarte oben bleibt (Schwelle in CLAUDE.md: unter 650 px).
 * Darum ein Satz, höchstens `ANTWORT_MAX_ZEICHEN` Zeichen, gleicher Bau wie oben, nur kürzer: „Platz 1: Name. Merkmale.“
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

/** „Platz 1: Name.“ plus Merkmale, durch Komma getrennt. */
const kurz = (name: string, merkmale: Array<string | null | false>) => {
  const m = merkmale.filter((x): x is string => Boolean(x));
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
  return kurz(a.name, [ohneZinsen(a) && "Guthaben ohne Zinsen", kurzZahl(a, "halalEtfsFonds", HALAL_ETFS_FONDS), o && `${o} je Order`]);
};

/** Girokonto-Vergleich (K1): „Girokonto ohne Zinsen“ als Kaufwort, Dispo wie das Feld, Kontoführung. */
export const kurzGirokonto = (a: RohAnbieter): string => {
  const k = kurzKosten.girokonto(a);
  return kurz(
    a.name,
    [ohneZinsen(a) && "Girokonto ohne Zinsen", ohneZinsen(a) && ohneDispo(a) && "kein Dispo ab Start", k && `${k} Kontoführung`],
  );
};

/** Geschäftskonto-Vergleich (K11). Der Tarifname nur, wenn er mehr sagt als „Geschäftskonto“. */
export const kurzGeschaeftskonto = (a: RohAnbieter): string => {
  const name = a.produkt && !/gesch(ä|ae)ftskonto/i.test(a.produkt) ? `${a.name} ${a.produkt}` : a.name;
  const k = kurzKosten.geschaeftskonto(a);
  /* DR34: Gilt der Preis nur für Freiberufler und Gewerbe (FYRST BASE: „0 € (UG, GmbH und andere Rechtsformen: …)“), sagt der Satz das dazu. */
  const nurFg = /^([\d,]+\s?€) \(UG, GmbH/.exec(text(a, "kontofuehrung"));
  const kosten = k ? `${k} Kontoführung` : nurFg ? `${euro(nurFg[1])} Kontoführung für Freiberufler und Gewerbe` : null;
  /* Tarifnamen sind hier lang („Vivid Business Free Start“): Passt der Satz mit Dispo nicht unter die Grenze, steht der Dispo nur in der langen Fassung (KF 20). */
  return passend([
    kurz(name, [ohneZinsen(a) && "Geschäftskonto ohne Zinsen", ohneZinsen(a) && ohneDispo(a) && "kein Dispo ab Start", kosten]),
    kurz(name, [ohneZinsen(a) && "Geschäftskonto ohne Zinsen", kosten]),
  ]);
};

/** Gold und Silber im Depot (K10): Royal Mint oder Gold-ETCs, Kosten einer Order, Zinsen aufs Guthaben. */
export const kurzEdelmetalle = (a: RohAnbieter): string => {
  const o = kurzKosten.edelmetalle(a);
  const gold = text(a, "royalMint") === "ja" ? "Gold-ETC der Royal Mint" : kurzZahl(a, "gold", "Gold-ETCs");
  return kurz(a.name, [gold, o && `${o} je Order`, ohneZinsen(a) && "Guthaben ohne Zinsen"]);
};

/** ETF-Sparplan (K4): Kosten des Sparplans, Halal-ETFs und Fonds, Zinsen. Kommt flatex auf Platz 1, steht zusätzlich der Kostenhinweis (financeAds-Auflage) und der Satz wird länger. */
export const kurzEtfSparplan = (a: RohAnbieter): string => {
  const k = kurzKosten.etfSparplan(a);
  const kosten = k ? `ETF-Sparplan ${k}${istFlatexDepot(a.id) ? ` ${FLATEX_SPARPLAN_KOSTEN}` : ""}` : null;
  /* Lange Namen („Scalable Capital“): sonst „Halal-Fonds“, auch die ETFs sind Fonds; die lange Fassung (KF 26) sagt „Halal-ETFs und Fonds“. */
  return passend(
    [HALAL_ETFS_FONDS, "Halal-Fonds"].map((was) => kurz(a.name, [kosten, kurzZahl(a, "halalEtfsFonds", was), ohneZinsen(a) && "Guthaben ohne Zinsen"])),
    istFlatexDepot(a.id) ? ANTWORT_MAX_ZEICHEN_FLATEX : ANTWORT_MAX_ZEICHEN,
  );
};

/* ---------- Letzter Satz der Einleitung: „Vorn liegt …“ (SEO107, 06.12.2026) ----------
 * Elias 06.12.: „Warum hast du den Platz 1 aber da reingeklatscht? … Warum klatschst du den da oben rein, obwohl man direkt unten sieht? Ich glaube,
 * das hat nicht mal Finanzfluss.“ Die eigene Zeile „Platz 1: …“ unter der H1 ist weg. Der Name des ersten Platzes und seine Zahlen stehen als letzter Satz
 * in der Einleitung (Finanzfluss: erst die Methode, dann das Ergebnis; Vault data/seo/nacht-2026-12-06/07-vergleiche-platz1.md). Gleiche Quelle wie
 * vorher: `VergleichsSeite` gibt den ersten Platz der Liste hinein, die Zahlen sind seine angezeigten Werte, nichts ist abgetippt.
 *
 * Regeln wie oben: eine Zins- oder Dispo-Aussage nur, wenn die Daten „gut“ führen, ohne „laut Anbieter“; Dispo nur als „kein Dispo ab Start“;
 * kein „beste“, kein Link, kein eigenes Halal-Urteil. Die Länderseiten (`/at/`, `/ch/`) rufen diese Sätze nie auf: `VergleichsSeite` baut sie nur für
 * Deutschland, sonst stünde dort eine deutsche Nummer 1. */
export const VORN_MAX_ZEICHEN = 200;
/** flatex beim ETF-Sparplan trägt den Pflichtsatz der financeAds-Auflage und darf länger sein. */
export const VORN_MAX_ZEICHEN_FLATEX = 280;

/** „Vorn liegt Name: …“; ohne Teilaussage nur „Vorn liegt Name.“ */
/** Banken tragen im Satz den Artikel („die Norisbank“), Marken wie S Broker, N26 oder Accountable nicht (Prüfung P1, Fund 16). */
const mitArtikel = (name: string) => (/(bank|Bank|Sparkasse)\b/.test(name) || /^(DKB|ING)\b/.test(name) ? `die ${name}` : name);
const vornSatz = (name: string, rest: string | null) => `Vorn liegt ${mitArtikel(name)}${rest ? `: ${rest}.` : "."}`;

/** Nach dem Doppelpunkt beginnt ein ganzer Satz groß („Dort kaufst du …“), ein Satzteil klein („ein Girokonto ohne Zinsen …“). */
const grossAnfang = (t: string | null) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : null);

/** Der Tarifname nur, wenn er mehr sagt als „Geschäftskonto“. */
const geschaeftsName = (a: RohAnbieter) => (a.produkt && !/gesch(ä|ae)ftskonto/i.test(a.produkt) ? `${a.name} ${a.produkt}` : a.name);

/** „A“, „A und B“, „A, B und C“ (nur Aussagen, die es gibt). */
const aufzaehlung = (teile: Array<string | null | false>) => {
  const t = teile.filter((x): x is string => Boolean(x));
  return t.length <= 1 ? (t[0] ?? null) : `${t.slice(0, -1).join(", ")} und ${t[t.length - 1]}`;
};

/** Girokonto: „ein Girokonto ohne Zinsen aufs Guthaben, kein Dispo ab Start und 0 € Kontoführung“. */
export const vornGirokonto = (a: RohAnbieter): string => {
  const k = kurzKosten.girokonto(a);
  const quelle = ohneZinsen(a);
  return vornSatz(
    a.name,
    aufzaehlung([quelle && "ein Girokonto ohne Zinsen aufs Guthaben", quelle && ohneDispo(a) && "kein Dispo ab Start", k && `${k} Kontoführung`]),
  );
};

/** Geschäftskonto wie das Girokonto, die Kontoführung „im Monat“. */
export const vornGeschaeftskonto = (a: RohAnbieter): string => {
  const k = kurzKosten.geschaeftskonto(a);
  const quelle = ohneZinsen(a);
  /* DR34: Preis nur für Freiberufler und Gewerbe (FYRST BASE), dann sagt der Satz das dazu. */
  const nurFg = /^([\d,]+\s?€) \(UG, GmbH/.exec(text(a, "kontofuehrung"));
  const kosten = k ? `${k} Kontoführung im Monat` : nurFg ? `${euro(nurFg[1])} Kontoführung im Monat für Freiberufler und Gewerbe` : null;
  return vornSatz(
    geschaeftsName(a),
    aufzaehlung([quelle && "ein Geschäftskonto ohne Zinsen aufs Guthaben", quelle && ohneDispo(a) && "kein Dispo ab Start", kosten]),
  );
};

/** Depot: „keine Zinsen aufs Guthaben, 11 von 12 Halal-ETFs und Fonds und 0,95 € je Order“. */
export const vornDepot = (a: RohAnbieter): string => {
  const o = kurzKosten.depot(a);
  return vornSatz(
    a.name,
    aufzaehlung([ohneZinsen(a) && "keine Zinsen aufs Guthaben", kurzZahl(a, "halalEtfsFonds", HALAL_ETFS_FONDS), o && `${o} je Order`]),
  );
};

/** Edelmetalle: „Dort kaufst du den Gold-ETC der Royal Mint und alle 4 weiteren Gold-ETCs für 0,95 € je Order, dein Guthaben bleibt ohne Zinsen.“ */
export const vornEdelmetalle = (a: RohAnbieter): string => {
  const rm = text(a, "royalMint") === "ja";
  const gold = zahlText(a, "gold", rm ? "weiteren Gold-ETCs" : "Gold-ETCs");
  const was = [rm ? "den Gold-ETC der Royal Mint" : "", gold ?? ""].filter(Boolean).join(" und ");
  const o = order(a);
  const kosten = o ? (o.startsWith("ab ") ? ` ${o} je Order` : ` für ${o} je Order`) : "";
  const kauf = was ? `Dort kaufst du ${was}${kosten}` : null;
  const zins = ohneZinsen(a) ? "dein Guthaben bleibt ohne Zinsen" : null;
  return vornSatz(a.name, grossAnfang([kauf, zins].filter(Boolean).join(", ")));
};

/** ETF-Sparplan: „Der ETF-Sparplan kostet 0 €, du kaufst dort 11 von 12 Halal-ETFs und Fonds, und dein Guthaben bleibt ohne Zinsen.“ flatex mit dem Kostenhinweis der financeAds-Auflage. */
export const vornEtfSparplan = (a: RohAnbieter): string => {
  const k = kurzKosten.etfSparplan(a);
  const kosten = k ? `Der ETF-Sparplan kostet ${k}${istFlatexDepot(a.id) ? ` ${FLATEX_SPARPLAN_KOSTEN}` : ""}` : null;
  const etf = kurzZahl(a, "halalEtfsFonds", HALAL_ETFS_FONDS);
  const zins = ohneZinsen(a) ? "dein Guthaben bleibt ohne Zinsen" : null;
  const teile = [kosten, etf && `du kaufst dort ${etf}`, zins].filter((x): x is string => Boolean(x));
  /* Drei Teilsätze, darum „, und“ vor dem letzten. */
  const rest = teile.length > 1 ? `${teile.slice(0, -1).join(", ")}, und ${teile[teile.length - 1]}` : (teile[0] ?? null);
  return vornSatz(a.name, rest && grossAnfang(rest));
};

/* ---------- Einleitung in zwei Absätze (SEO107 Nacharbeit, 05-system Regel 5) ----------
 * Der erste Absatz unter der H1 bleibt unter 300 Zeichen, damit die KI-Suche ihn als Antwort nimmt. Absatz 1 ist der Satz mit der Methode („Ich habe … verglichen“)
 * und direkt dahinter „Vorn liegt …“. Passt das nicht unter die Grenze, steht „Vorn liegt …“ allein. Alle übrigen Sätze der Einleitung stehen unverändert und
 * in ihrer Reihenfolge im zweiten Absatz; kein Satz wird umformuliert, nur verschoben. */
export const ERSTER_ABSATZ_MAX = 300;

/** Die Absätze der Einleitung: der erste unter `ERSTER_ABSATZ_MAX` Zeichen (ohne „Vorn liegt …“, etwa in den Länderfassungen, bleibt alles ein Absatz). */
export const einleitungAbsaetze = (saetze: string[], vorn: string | null): string[] => {
  if (!vorn) return [saetze.join(" ")];
  const methode = saetze.filter((s) => /\bIch habe\b/.test(s) && `${s} ${vorn}`.length < ERSTER_ABSATZ_MAX).sort((a, b) => a.length - b.length)[0];
  const rest = saetze.filter((s) => s !== methode);
  return [methode ? `${methode} ${vorn}` : vorn, ...(rest.length ? [rest.join(" ")] : [])];
};
