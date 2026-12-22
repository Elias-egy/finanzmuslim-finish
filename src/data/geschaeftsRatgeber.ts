import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { GESCHAEFT_FINANZ_MAX } from "@/data/finanzMax";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { zinsHinweis } from "@/data/zinsHinweise";
import { rangfolge } from "@/lib/rangfolge";
import { siegerDerSeite } from "@/lib/vergleichAssistent";

/**
 * Der Blogteil unter dem Geschäftskonto-Vergleich, gebaut wie der Girokonto-Teil (`giroRatgeber.ts`). Der Inhalt stammt aus dem
 * Beitrag „Bestes Geschäftskonto für Muslime“ (SEO84, 25.11.2026), den Elias unter den Vergleich legen ließ (SEO84-03: „Das musst
 * du eher unter den neuen Geschäftskonto-Vergleich packen“). Jede Zahl und jede Reihenfolge kommt aus denselben Daten wie die
 * Tabelle, nichts ist abgetippt. Jede Halal-Aussage steht so, wie sie im Beitrag mit Beleg stand.
 */

const rang = rangfolge(geschaeftskontoAnzeige, "geschaeftskonto", { finanzMax: GESCHAEFT_FINANZ_MAX });
/** Die Nummer 1 der Seite, auch wenn sie keinen Partnerlink hat (der Kasten und die Auszeichnung hängen am Link, die Liste nicht). */
export const geschaeftsSieger = siegerDerSeite(geschaeftskontoAnzeige, "geschaeftskonto", GESCHAEFT_FINANZ_MAX);
export const geschaeftsSiegerId = geschaeftsSieger?.id ?? null;

/** Reihenfolge wie in der Tabelle: die Nummer 1 zuerst, dann nach Platz. */
export const geschaeftsReihe: RohAnbieter[] = [
  ...(geschaeftsSieger ? [geschaeftsSieger] : []),
  ...rang.gerankt.map((b) => b.anbieter).filter((a) => a.id !== geschaeftsSieger?.id),
];

export const geschaeftsAnzahl = geschaeftskontoAnzeige.length;
export const geschaeftsAnbieter = new Set(geschaeftskontoAnzeige.map((a) => a.haus ?? a.id)).size;
export const geschaeftsOhneZinsen = geschaeftskontoAnzeige.filter((a) => a.werte.zinsfreiAbStart === "gut").length;
/** Konten, bei denen der Anbieter zum Zins auf dem Hauptkonto nichts Ausdrückliches schreibt (Zeile „Offen“, kein Urteil). */
export const geschaeftsOffen = geschaeftskontoAnzeige.filter((a) => a.werte.zinsfreiAbStart === "unbekannt").length;

/**
 * Je Haus das erste Konto der Rangfolge (zwei N26-Tarife nebeneinander helfen dem Leser nicht, SEO84), nur Konten ohne
 * Guthabenzins, ohne Dispo ab Start und mit Karte ohne Kredit. Die fünf vorn sind „Konten im Test“.
 */
export const geschaeftsTop: RohAnbieter[] = (() => {
  const gesehen = new Set<string>();
  const aus: RohAnbieter[] = [];
  for (const a of geschaeftsReihe) {
    const haus = a.haus ?? a.id;
    if (gesehen.has(haus)) continue;
    gesehen.add(haus);
    if (a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut" && a.werte.karteOhneKredit === "gut") aus.push(a);
  }
  return aus.slice(0, 5);
})();

/**
 * „Kostenloses Geschäftskonto“ (SEO90, K4; „kostenloses geschäftskonto“ 2.400 Suchen): Konten ohne Guthabenzins, deren Kontoführung 0 € im Monat
 * kostet, in der Reihenfolge der Tabelle. Nur Konten mit „ohne Zinsen nutzbar“, wie beim Girokonto („Bei … Konten ohne Zinsen kostet die
 * Kontoführung 0 €“), nicht die offenen und nicht Wise.
 */
export const geschaeftsKostenlos: RohAnbieter[] = geschaeftsReihe.filter(
  (a) => a.werte.kontofuehrung === "0 €" && a.werte.zinsfreiAbStart === "gut",
);

/* H9 (01.12.2026), Elias VG19-01 („guck auch nochmal den Blogbeitrag darunter von Finanzfluss an … Da gibt es auch da ist so viel“): Zahlen für die
   neuen Abschnitte „Was ist ein Geschäftskonto?“, „Brauchst du ein Geschäftskonto?“ und „Bargeld, Buchungen und Unterkonten“, aus derselben Liste. */
export const geschaeftsFuerFreiberufler = geschaeftskontoAnzeige.filter((a) => a.werte.freiberufler === true).length;
export const geschaeftsFuerGewerbe = geschaeftskontoAnzeige.filter((a) => a.werte.gewerbe === true).length;
export const geschaeftsFuerKapital = geschaeftskontoAnzeige.filter((a) => a.werte.kapitalgesellschaft === true).length;
export const geschaeftsFuerGbr = geschaeftskontoAnzeige.filter((a) => String(a.werte.fuerWen ?? "").includes("GbR")).length;
export const geschaeftsOhneEinzahlen = geschaeftskontoAnzeige.filter((a) => a.werte.einzahlen === "Nicht möglich").length;
export const geschaeftsBuchungenFrei = geschaeftskontoAnzeige.filter((a) => a.werte.buchungen === "Unbegrenzt kostenlos").length;

/** Konten, bei denen nach der Eröffnung kein Dispo eingeräumt wird (Zeile „Kein Dispo ab Start“). */
export const geschaeftsOhneDispo = geschaeftskontoAnzeige.filter((a) => a.werte.keinDispoAbStart === "gut").length;
/** Konten mit Karte ohne Kredit (Zeile „Karte ohne Kredit“). */
export const geschaeftsKarteOhneKredit = geschaeftskontoAnzeige.filter((a) => a.werte.karteOhneKredit === "gut").length;

export const geschaeftsKt = geschaeftskontoAnzeige.find((a) => a.haus === "kt-bank") ?? null;
export const geschaeftsKonto = (id: string) => geschaeftskontoAnzeige.find((a) => a.id === id);

const w = (a: RohAnbieter, k: string) => String(a.werte[k] ?? "").trim();

export const geschaeftsName = (a: RohAnbieter) => `${a.name} ${a.produkt ?? ""}`.trim();
export const fuerWen = (a: RohAnbieter) => w(a, "fuerWen");
/** „Für wen“ als Satzteil: das letzte Glied mit „und“ („Freiberufler und Gewerbe“), für Fließtext statt Tabellenzelle. */
export const fuerWenSatz = (a: RohAnbieter) => fuerWen(a).replace(/,\s*([^,]+)$/, " und $1");
export const kontofuehrung = (a: RohAnbieter) => (w(a, "kontofuehrung") === "0 €" ? "0 € im Monat" : `${w(a, "kontofuehrung")} im Monat`);
export const unterkonten = (a: RohAnbieter) => {
  const u = w(a, "unterkonten");
  return u === "Unbegrenzt" ? "beliebig viele" : u === "Keine" ? "keine" : u;
};

/** „Am besten für“ je Haus (höchstens sechs Wörter), aus Rechtsform und Kosten der Daten; ohne Eintrag die Zeile „Für wen“. */
const BEST_FUER: Record<string, (a: RohAnbieter) => string> = {
  n26: () => "Freiberufler mit Unterkonten",
  // DR35: Vivids bester Tarif ist je nach Rangfolge ein Freelance-Konto (nur Freiberufler und Gewerbe) oder ein Business-Konto (GmbH, UG); Rechtsform aus den Daten.
  vivid: (a) => vividBestFuer(a),
  accountable: () => "Freiberufler, Gewerbe und GbR",
  // VG24-05: bunq nennt 2,5 % fürs Einzahlen (100 € im Monat frei), „ohne Gebühr“ stimmte nicht; für GbR, UG und GmbH ist es das günstigste Konto mit Bargeld.
  bunq: () => "GbR, UG und GmbH mit Bargeld",
  ing: () => "OHG und KG mit Bargeld",
};
/** Vivid: Rechtsform aus den Daten, „ohne Grundgebühr“ nur bei 0 € Kontoführung. */
export const vividBestFuer = (a: RohAnbieter) =>
  `${a.werte.kapitalgesellschaft === true ? "GmbH und UG" : fuerWenSatz(a)}${w(a, "kontofuehrung") === "0 €" ? " ohne Grundgebühr" : ""}`;
export const bestFuer = (a: RohAnbieter) => BEST_FUER[a.haus ?? ""]?.(a) ?? fuerWenSatz(a);

/** Häkchen je Konto, nur Werte aus der Tabelle des Vergleichs. */
export const vorteile = (a: RohAnbieter): Array<{ text: string }> => {
  const p: string[] = [];
  if (a.werte.zinsfreiAbStart === "gut") p.push("Ohne Zinsen nutzbar");
  if (a.werte.keinDispoAbStart === "gut") p.push("Kein Dispo ab Start");
  if (a.werte.karteOhneKredit === "gut") p.push("Karte ohne Kredit");
  p.push(w(a, "kontofuehrung") === "0 €" ? "Kostenlose Kontoführung" : `Kontoführung: ${kontofuehrung(a)}`);
  if (w(a, "unterkonten") && w(a, "unterkonten") !== "Keine") p.push(`Unterkonten: ${unterkonten(a)}`);
  if (fuerWen(a)) p.push(`Für: ${fuerWen(a)}`);
  return p.map((text) => ({ text }));
};

/** Höchstens ein Kreuz: Bargeld einzahlen geht nicht. Ohne Treffer keins. */
export const nachteil = (a: RohAnbieter): { text: string } | null =>
  w(a, "einzahlen") === "Nicht möglich" ? { text: "Bargeld einzahlen nicht möglich" } : null;

/** Der Text je Konto: für wen, was du für null Zinsen tust, Dispo. */
export const kontoText = (a: RohAnbieter): string[] =>
  [
    `Am besten für ${bestFuer(a)}.`,
    zinsHinweis("geschaeftskonto", a) ?? "",
    a.werte.keinDispoAbStart === "gut" ? "Ein Dispo wird dir nach der Eröffnung nicht eingeräumt." : "",
  ].filter(Boolean);

/**
 * Zeilen der Tabelle „Was passt zu wem“: je Bedarf das Konto mit dem besten Platz der Rangfolge, das laut Daten dazu passt (ohne Zinsen, kein Dispo ab Start, Karte ohne
 * Kredit, Rechtsform aus den Daten, Kosten aus `kontofuehrung`, Bargeld aus `einzahlen`). Seit 07.12.2026 (Regel 20 in `rangfolge.ts`) steht hier kein Kontoname mehr
 * von Hand: Die Konten kommen aus `geschaeftsReihe`, die allein der Formel folgt. Fehlt ein Konto, fällt die Zeile weg.
 */
const gruenFuerAlle = (a: RohAnbieter) => a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut" && a.werte.karteOhneKredit === "gut";
const freiGewerbe = (a: RohAnbieter) => a.werte.freiberufler === true && a.werte.gewerbe === true;
const gesellschaft = (a: RohAnbieter) => a.werte.kapitalgesellschaft === true && String(a.werte.fuerWen ?? "").split(/,\s*/).includes("GbR");
const bargeldMoeglich = (a: RohAnbieter) => !["", "Nicht möglich", "Nicht angegeben"].includes(w(a, "einzahlen"));
const monatlich = (a: RohAnbieter) => Number(w(a, "kontofuehrung").replace(/\./g, "").replace(",", ".").match(/[\d.]+/)?.[0] ?? Infinity);
const mitUnterkonten = (a: RohAnbieter) => Boolean(w(a, "unterkonten")) && w(a, "unterkonten") !== "Keine";

/** Das erste Konto der Rangfolge, das passt. Mit `guenstigstes` das mit der niedrigsten Kontoführung im Monat, bei gleichem Preis der bessere Platz. */
export const geschaeftsErsterFuer = (passt: (a: RohAnbieter) => boolean, guenstigstes = false): RohAnbieter | undefined => {
  const treffer = geschaeftsReihe.filter((a) => gruenFuerAlle(a) && passt(a));
  return guenstigstes ? treffer.map((a, i) => ({ a, i })).sort((p, q) => monatlich(p.a) - monatlich(q.a) || p.i - q.i)[0]?.a : treffer[0];
};

/** Das beste Konto der Rangfolge, bei dem Bargeld einzahlen nichts kostet (Zeile „Bargeld einzahlen willst, ohne dafür zu zahlen“ im Beitrag). */
export const geschaeftsBargeldFrei = (): RohAnbieter | undefined => geschaeftsErsterFuer((a) => w(a, "einzahlen") === "0 €");

export const geschaeftsWasPasst: { wenn: string; a: RohAnbieter }[] = (
  [
    { wenn: "Freiberufler oder Gewerbe bist und Unterkonten für die Steuer willst", a: geschaeftsErsterFuer((a) => freiGewerbe(a) && mitUnterkonten(a)) },
    { wenn: "Freiberufler oder Gewerbe bist und im Monat nichts zahlen willst", a: geschaeftsErsterFuer((a) => freiGewerbe(a) && w(a, "kontofuehrung") === "0 €") },
    { wenn: "eine GbR, UG oder GmbH führst", a: geschaeftsErsterFuer(gesellschaft) },
    // VG24-05: wie der Selbsttest bei „Bargeld ja“: das günstigste Konto, das Bargeld annimmt.
    { wenn: "Freiberufler oder Gewerbe bist und Bargeld einzahlen willst", a: geschaeftsErsterFuer((a) => freiGewerbe(a) && bargeldMoeglich(a), true) },
    { wenn: "eine GbR, UG oder GmbH führst und Bargeld einzahlen willst", a: geschaeftsErsterFuer((a) => gesellschaft(a) && bargeldMoeglich(a), true) },
  ] as { wenn: string; a: RohAnbieter | undefined }[]
).filter((z): z is { wenn: string; a: RohAnbieter } => Boolean(z.a));

/* SEO117 Runde 5 (Semrush Growth Actions, Update content 13, Vault data/seo/seo117/semrush-growth-actions.md): die Suchen „kostenloses geschäftskonto
   kleinunternehmer“ (480), „kostenloses geschäftskonto gmbh“ (170), „kostenloses geschäftskonto gbr“ (140), „kostenloses online geschäftskonto“ (90),
   „kostenloses geschäftskonto freiberufler“ (140), „bestes geschäftskonto für selbstständige“ (110) je als Zeile mit dem ersten passenden Konto der Rangfolge.
   Nur Konten ohne Guthabenzins, ohne Dispo ab Start und mit Karte ohne Kredit (`geschaeftsErsterFuer`). Fehlt ein Konto, fällt die Zeile weg. */
const nullEuro = (a: RohAnbieter) => w(a, "kontofuehrung") === "0 €";
const rechtsform = (a: RohAnbieter, form: string) => String(a.werte.fuerWen ?? "").split(/,\s*/).includes(form);
export const geschaeftsJeSuche: { suche: string; a: RohAnbieter }[] = (
  [
    { suche: "Bestes Geschäftskonto für Selbstständige", a: geschaeftsErsterFuer(freiGewerbe) },
    { suche: "Kostenloses Geschäftskonto Freiberufler", a: geschaeftsErsterFuer((a) => a.werte.freiberufler === true && nullEuro(a)) },
    { suche: "Kostenloses Geschäftskonto Kleinunternehmer", a: geschaeftsErsterFuer((a) => freiGewerbe(a) && nullEuro(a)) },
    { suche: "Kostenloses Geschäftskonto GbR", a: geschaeftsErsterFuer((a) => rechtsform(a, "GbR") && nullEuro(a)) },
    { suche: "Kostenloses Geschäftskonto GmbH", a: geschaeftsErsterFuer((a) => rechtsform(a, "GmbH") && nullEuro(a)) },
    // Das KT Bank Geschäftskonto eröffnest du nur in einer Filiale (Antrag, siehe Abschnitt „kt-bank“), darum nicht in der Online-Zeile.
    { suche: "Kostenloses Online Geschäftskonto", a: geschaeftsErsterFuer((a) => nullEuro(a) && a.haus !== "kt-bank") },
  ] as { suche: string; a: RohAnbieter | undefined }[]
).filter((z): z is { suche: string; a: RohAnbieter } => Boolean(z.a));

/** Konten für GmbH ohne Guthabenzins, ohne Dispo ab Start, mit Karte ohne Kredit und 0 € Kontoführung (Satz „kostenloses GmbH Konto“). */
export const geschaeftsGmbhKostenlos = geschaeftsReihe.filter((a) => gruenFuerAlle(a) && rechtsform(a, "GmbH") && nullEuro(a));

/** Merkmale des Siegers als „ohne Zinsen nutzbar, kein Dispo ab Start, die Karte ohne Kredit“. */
export const siegerMerkmale = (a: RohAnbieter): string[] =>
  [
    a.werte.zinsfreiAbStart === "gut" ? "ohne Zinsen nutzbar" : "",
    a.werte.keinDispoAbStart === "gut" ? "kein Dispo ab Start" : "",
    a.werte.karteOhneKredit === "gut" ? "die Karte ohne Kredit" : "",
  ].filter(Boolean);

/**
 * Fragen aus dem Beitrag, die `GESCHAEFT_FAQ` nicht schon beantwortet (nicht doppelt: Ist ein Geschäftskonto Pflicht, Rechtsform,
 * Zinskonten, Kosten, Reihenfolge stehen dort).
 */
export const geschaeftsFragen = (): Array<{ frage: string; antwort: string }> => {
  const eins = geschaeftsTop[0];
  const vivid = geschaeftsErsterFuer(gesellschaft);
  const f: Array<{ frage: string; antwort: string }> = [];
  f.push({
    frage: "Welches ist das beste Geschäftskonto für Muslime?",
    antwort: `In unserem Vergleich steht ${eins ? geschaeftsName(eins) : "ein Konto ohne Zinsen"} vorn. Es ist für ${eins ? fuerWenSatz(eins) : "Selbstständige"}. Für eine GbR, UG oder GmbH steht ${vivid ? geschaeftsName(vivid) : "ein anderes Konto"} am weitesten vorn.`,
  });
  /* VG22 (SEO99, vg22/seo-vergleiche.md 1.3, Elias SEO99-14 „Geschäftskonto halal definitiv gefunden werden“): Antwort nur aus den Vergleichsdaten,
     kein eigenes Halal-Urteil. Muster wie „Was ist ein halal Girokonto?“ in giroRatgeber.ts. */
  const platzEins = geschaeftsSieger ?? geschaeftsReihe[0];
  f.push({
    frage: "Welches Geschäftskonto ist halal?",
    /* SEO118 Runde 10, A5a: „halal Geschäftskonto“ wortgleich im ersten Satz, mit der Zahl aus der Zeile „Ohne Zinsen nutzbar“ (Muslim-Form, Elias SEO117-14;
       Bing Platz 1 bei „geschäftskonto für muslime“). Kein eigenes Halal-Urteil: der zweite Satz sagt, dass kein Konto von sich aus halal ist. */
    antwort: `Ein halal Geschäftskonto fängt beim Guthaben an: Von den ${geschaeftsAnzahl} Konten in unserem Vergleich zahlen ${geschaeftsOhneZinsen} keinen Guthabenzins auf das Hauptkonto. Von sich aus halal ist kein Geschäftskonto, es zählt auch, ob dir kein Dispo ab Start eingeräumt wird und ob die Karte ohne Kredit kommt. Bei ${geschaeftsOhneDispo} wird kein Dispo eingeräumt, bei ${geschaeftsKarteOhneKredit} kommt die Karte ohne Kredit.${platzEins ? ` Vorn steht ${geschaeftsName(platzEins)}.` : ""}`,
  });
  f.push({
    frage: "Ist ein Geschäftskonto ein Girokonto?",
    antwort:
      "Ja, im Kern ist ein Geschäftskonto ein Girokonto für geschäftliche Zahlungen. Darüber laufen die Zahlungen deiner Kunden und deine Ausgaben für das Geschäft. Dazu kommen je nach Konto Unterkonten für die Steuer und eine Verbindung zur Buchhaltung.",
  });
  f.push({
    frage: "Gibt es ein islamisches Geschäftskonto in Deutschland?",
    antwort:
      "Die KT Bank schreibt über sich, sie sei die „erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell“. Ihr Geschäftskonto wird unverzinslich und ohne Dispo geführt, eröffnen kannst du es in einer Filiale. Daneben gibt es Konten anderer Banken, die ohne Zinsen und ohne Dispo laufen.",
  });
  f.push({
    frage: "Ist ein Geschäftskonto mit Zinsen haram?",
    antwort:
      "Zinsen sind Riba, und Riba ist im Islam verboten. Darum zählen Zinsen in unserem Vergleich nie als Vorteil: Zahlt ein Anbieter Zinsen auf das Guthaben, verliert sein Konto 1,5 Punkte und kommt nie auf Platz 1.",
  });
  // SEO90 (K6, höchstens 10 Fragen): „Wie kann ich ein KT Bank Geschäftskonto eröffnen?“ fiel weg. Die Antwort (nur persönlich in einer Filiale) steht im Abschnitt
  // „Das KT Bank Geschäftskonto als Islamic-Konto“ und in Schritt 3 von „So eröffnest du dein Geschäftskonto“.
  return f;
};
