import { Link } from "react-router-dom";
import { VergleichsSeite, registerKarten } from "@/components/vergleich/VergleichsSeite";
import { GESCHAEFT_ZEILEN, GESCHAEFT_FILTER } from "@/data/geschaeftskontoVergleich";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { GESCHAEFT_FINANZ_MAX } from "@/data/finanzMax";
import { ISLAMIC_KONTO_FILTER } from "@/data/islamicKonto";
import { sortiertSatzGeschaeft } from "@/data/reihenfolgeText";
import { GESCHAEFT_FAQ } from "@/data/geschaeftskontoFaq";
import { GeschaeftsRatgeber } from "@/components/vergleich/GeschaeftsRatgeber";
import { fuerWen, geschaeftsFragen, geschaeftsName, geschaeftsTop } from "@/data/geschaeftsRatgeber";
import { UPDATE_MONAT, UPDATE_TAG } from "@/data/vergleichUpdate";
import { anzahlOhneZinsen } from "@/data/vergleichHelfer";
import { vornGeschaeftskonto, einleitungAbsaetze } from "@/data/antwortZuerst";
import { einleitungGeschaeftskonto } from "@/data/vergleichEinleitung";

/**
 * Geschäftskonto-Vergleich (VG2, 23.11.2026, Elias: „Geschäftskonto könnte aber noch ganz oben sein.“). Aufbau wie
 * Finanzfluss /vergleich/geschaeftskonto/: Titel mit Jahr, Unterzeile mit Monat, Filter, Karten am Handy, Tabelle am Laptop,
 * Kriterien, Fragen. Seit VG2-04 (Elias, 23.11.2026: „ich möchte, dass du erstmal alle Anbieter reinlegst … Ich will jeden einzelnen
 * Anbieter ranken“) stehen alle 71 Tarife der 23 Anbieter von Finanzfluss drin; seit VG22-04 (Elias, 02.12.2026: „jedes einzelne Tarif sollte reinkommen“) steht wieder jeder Tarif auf eigenem Platz (VG21-03 hatte einen Platz je Haus) (seit VG3 KT Bank, 23.11.2026, zusätzlich das KT GeschäftsKonto), gerankt in drei Stufen (`src/lib/rangfolge.ts`, Regel 9):
 * belegt ohne Guthabenzins, offen (der Anbieter schreibt nichts Ausdrückliches), belegt mit Zins.
 *
 * Der Kasten „Nummer 1“ gehört seit 07.12.2026 (Regel 20 in `src/lib/rangfolge.ts`, Elias SEO115-07) immer dem Konto auf Platz 1 der Formel. Hat es keinen
 * Partnerlink, führt sein Knopf als normaler Link auf die Seite des Anbieters, ohne Stern (vorher gab es den Kasten nur mit Partnerlink, Elias 08.11.2026).
 */
/** Tag und Monat des Updates aller Vergleiche (src/data/vergleichUpdate.ts). SEO93-04 (Elias 01.12.2026): Dezember-Update, kein Autor, kein
    „Veröffentlicht“ oder „Aktualisiert“ auf Vergleichsseiten. Der Tag steht nur noch in der Fußnote „Stand“ und als dateModified. */
const AKTUALISIERT = UPDATE_TAG;

const ANZAHL = geschaeftskontoAnzeige.length;
const ANBIETER = new Set(geschaeftskontoAnzeige.map((a) => a.haus ?? a.id)).size;
/** Eine Zählung für Kopf, Meta und Kennzahlen (SEO90): dieselbe Funktion wie in VergleichsSeite. */
const OHNE_ZINSEN = anzahlOhneZinsen(geschaeftskontoAnzeige);
const OFFEN = geschaeftskontoAnzeige.filter((a) => a.werte.zinsfreiAbStart === "unbekannt").length;

/**
 * SEO90 K2: Title und Meta nach einer Regel: Hauptwort „Geschäftskonto Vergleich“ (15.000 Suchen, Ahrefs 25.11.) plus Jahr plus „für Muslime“, kein
 * Doppelpunkt, Title unter 60 Zeichen. Meta mit Hauptwort, Zahl der Konten und Anbieter, wie viele ohne Zinsen nutzbar (nur die, bei denen der Anbieter
 * es schreibt, nicht die offenen) und dem Nutzen, 150 bis 160 Zeichen. Alle Zahlen kommen aus den Daten.
 */
const SEO_TITEL = "Geschäftskonto Vergleich 2026: bestes kostenloses Konto";
/* K-Korr4 (Prüfung 5, S4): ohne angehängtes „für Muslime“ (Elias SEO106-15); Länge mit „Finde“ und „Geschäftskonten“ wieder 150 bis 160, drei Glieder (Prüfung 6, H6). */
const SEO_TEXT = `Geschäftskonto Vergleich 2026: ${ANBIETER} Anbieter, ${ANZAHL} Tarife, ${OHNE_ZINSEN} ohne Zinsen nutzbar. Finde kostenlose Geschäftskonten für Selbstständige, Freiberufler und GmbH.`;

/** Der Vergütungshinweis steht nur, wenn ein Konto einen Partnerlink hat. */
const MIT_PARTNER = geschaeftskontoAnzeige.some((a) => a.link);

const ReihenfolgeSatz = () => (
  <>
    {sortiertSatzGeschaeft()}{" "}
    <Link to="/vergleiche/methodik#tabelle-geschaeftskonto" className="font-semibold text-primary hover:underline">
      So bewerten wir
    </Link>
  </>
);

/** Nur sichtbar, solange kein Kasten „Nummer 1“ steht: sagt, wonach die Liste geordnet ist. */
const Reihenfolge = () => (
  <section className="mt-4 rounded-lg border border-border px-4 py-3 lg:mt-10 lg:px-6 lg:py-5">
    <p className="text-[14px] leading-snug text-muted-foreground lg:hidden">
      Zuerst Konten mit zinsfreiem Hauptkonto, dann Konten mit offener Zins-Frage. Dazu zählen Halal-Merkmale und Kosten je zur Hälfte, plus Halal-Extra.
    </p>
    <p className="hidden text-[16px] font-bold text-foreground lg:block">Sortiert nach Zins, dann nach Halal-Merkmalen und Kosten</p>
    <p className="mt-1 hidden text-[15px] leading-[24px] text-muted-foreground lg:block">
      Zuerst stehen Konten, bei denen wir beim Anbieter geprüft haben, dass das Hauptkonto keinen Guthabenzins zahlt. Danach folgen die Konten, bei denen
      das noch offen ist, ganz hinten, wer Zinsen zahlt. In jeder Gruppe zählen Halal-Merkmale (Zinsen, Dispo, Karte ohne Kredit) und Kosten
      (Kontoführung, Buchungen, Bargeld, Karte, Unterkonten, Buchhaltung, Einlagensicherung) je zur Hälfte. Dazu kommen 0,5 Punkte Halal-Extra
      für ein Halal-Angebot, das es höchstens bei zwei Anbietern gibt, heute die KT Bank mit Islamic Banking.{" "}
      <Link to="/vergleiche/methodik#tabelle-geschaeftskonto" className="font-semibold text-primary hover:underline">
        So bewerten wir
      </Link>
    </p>
  </section>
);

/* „Islamic-Konto“ (VG8-04) ist kein Tabellenkriterium, deshalb hier und nicht in GESCHAEFT_FILTER (jeder Filter dort braucht eine Zeile). */
const FILTER = [...GESCHAEFT_FILTER, { key: "kontofuehrung", label: "Kontoführung kostenlos", erlaubt: ["0 €"] }, ISLAMIC_KONTO_FILTER];

const KRITERIEN = [
  {
    titel: "Ohne Zinsen nutzbar",
    text: "Zahlt das Hauptkonto keinen Guthabenzins? Zinsen gibt es höchstens auf einem eigenen Konto, das du selbst eröffnen müsstest. Schreibt der Anbieter dazu nichts Ausdrückliches, steht „Offen“, das ist kein Urteil. Zahlt er Zinsen auf das Guthaben, steht das Konto ganz hinten.",
  },
  { titel: "Kein Dispo ab Start", text: "Wird dir nach der Eröffnung kein Dispokredit eingeräumt? Ein Kredit nur auf deinen Antrag zählt als erfüllt." },
  { titel: "Karte ohne Kredit", text: "Gibt es eine Debitkarte ohne Kreditrahmen? Gibt es nur eine Kreditkarte, ist das Merkmal nicht erfüllt." },
  {
    titel: "Kosten",
    text: "Kontoführung, Buchungen, Bargeld, Debitkarte, Unterkonten, Buchhaltung und Einlagensicherung, gewichtet wie bei Finanzfluss. Ein Tagesgeld zählt nie.",
  },
];

const AUSZEICHNUNGEN = { nummerEins: "Bestes Geschäftskonto" };

/**
 * SEO107 (06.12.2026, Bauliste L05): „kontist alternative“ (140) und „qonto alternative“ (110) als eine Frage, Antwort nur aus den Daten des Vergleichs:
 * Zahl der Tarife je Haus, ab wie viel Euro, und wer vorn liegt. Zinsen nur, wenn die Daten „gut“ führen; kein Halal-Urteil.
 * Die zwei vordersten Häuser nehmen weder Kontist noch Qonto selbst.
 */
const alternativenFrage = () => {
  const tarife = (haus: string) => geschaeftskontoAnzeige.filter((a) => a.haus === haus);
  const ab0 = (haus: string) => tarife(haus).some((a) => a.werte.kontofuehrung === "0 €");
  const vorn = geschaeftsTop.filter((a) => a.haus !== "kontist" && a.haus !== "qonto").slice(0, 2);
  if (tarife("kontist").length === 0 || tarife("qonto").length === 0 || vorn.length < 2) return null;
  const [eins, zwei] = vorn;
  const zinsfrei = vorn.every((a) => a.werte.zinsfreiAbStart === "gut");
  const gratis = vorn.every((a) => a.werte.kontofuehrung === "0 €");
  return {
    frage: "Welche Alternativen gibt es zu Kontist und Qonto?",
    // SEO117 Runde 6 (Semrush On Page SEO Checker, vergleich-geschaeftskonto: „qonto alternative“ und „kontist alternative“ fehlten wortgleich im Text):
    // beide Wörter im ersten Satz der Antwort, Zahlen weiter aus den Daten.
    antwort: `Als Kontist Alternative oder Qonto Alternative liegen in unserem Vergleich ${geschaeftsName(eins)} und ${geschaeftsName(zwei)} vorn${gratis ? ", beide mit 0 € Kontoführung" : ""}${zinsfrei ? ", ohne Zinsen aufs Guthaben" : ""}. ${geschaeftsName(eins)} ist für ${fuerWen(eins)}, ${geschaeftsName(zwei)} für ${fuerWen(zwei)}. Daneben stehen ${tarife("kontist").length} Tarife von Kontist und ${tarife("qonto").length} von Qonto im Vergleich${ab0("kontist") && ab0("qonto") ? ", jeweils der kleinste für 0 € im Monat" : ""}.`,
  };
};

/**
 * Fragen des Vergleichs: die aus dem Beitrag „Geschäftskonto für Muslime“ zuerst, dann die des Vergleichs (ohne Doppel). Höchstens 10 Fragen je Seite
 * (Test vergleichDepotKopf): Die Kontist-und-Qonto-Frage steht an der Stelle von „Ist ein Geschäftskonto ein Girokonto?“, die Daten behalten sie
 * (`geschaeftsFragen`, Test geschaeftskonto.test.ts), nur die Seite zeigt sie nicht mehr. Grund: „kontist alternative“ und „qonto alternative“ sind gemessen
 * (140 und 110 Suchen, Bauliste L05), die Girokonto-Frage nicht.
 */
const KONTIST_QONTO = alternativenFrage();
const FAQ = [
  ...geschaeftsFragen().filter((f) => !KONTIST_QONTO || f.frage !== "Ist ein Geschäftskonto ein Girokonto?"),
  ...(KONTIST_QONTO ? [KONTIST_QONTO] : []),
  ...GESCHAEFT_FAQ,
];

const VergleichGeschaeftskonto = () => (
  <VergleichsSeite
    pfad="/vergleich/geschaeftskonto"
    brotkrumen="Geschäftskonto-Vergleich"
    titel="Geschäftskonto Vergleich 2026"
    untertitel={`Die besten Geschäftskonten für Muslime ${UPDATE_MONAT}`}
    seoTitel={SEO_TITEL}
    seoText={SEO_TEXT}
    einheit="Konten"
    vorn={vornGeschaeftskonto}
    auszeichnungen={AUSZEICHNUNGEN}
    einleitung={(vorn) => <>{einleitungAbsaetze(einleitungGeschaeftskonto(), vorn).map((t) => <p key={t}>{t}</p>)}</>}
    zeilen={GESCHAEFT_ZEILEN}
    anbieter={geschaeftskontoAnzeige}
    kategorie="geschaeftskonto"
    finanzMax={GESCHAEFT_FINANZ_MAX}
    giro={{ besonders: {} }}
    reihenfolge={<Reihenfolge />}
    kennzahlenMax={4}
    kennzahlen={[
      { zahl: ANBIETER, text: "Anbieter im Vergleich" },
      { zahl: ANZAHL, text: "Tarife geprüft" },
      { zahl: OHNE_ZINSEN, text: "Tarife ohne Zinsen nutzbar" },
      { zahl: OFFEN, text: "Tarife mit offener Zins-Frage" },
    ]}
    filter={FILTER}
    stand={AKTUALISIERT}
    /* SEO117 Runde 5: neue Ratgeber-Abschnitte (Kleinunternehmer, GmbH Konto, Konto je Suche), darum zeigt die Seite den Tag dieser Änderung. */
    aktualisiert="09.12.2026"
    quellenHinweis={`Kosten und Konditionen: Finanzfluss-Vergleich Geschäftskonto, Stand 11.11.2026. Zinsen, Dispo und Karte: beim Anbieter geprüft, Stand 23.11.2026. Aufgenommen sind alle Tarife des Finanzfluss-Vergleichs. Zusätzlich ist die KT Bank drin (Angaben von kt-bank.de, Stand 23.11.2026).${MIT_PARTNER ? " Bei einigen Anbietern erhalten wir eine Vergütung, wenn du über unseren Link ein Konto eröffnest (Werbung)." : ""}`}
    kriterienTitel="Worauf wir bei Geschäftskonten achten"
    kriterien={KRITERIEN}
    faq={FAQ}
    ratgeber={<GeschaeftsRatgeber auszeichnung={AUSZEICHNUNGEN.nummerEins} kriterien={KRITERIEN} faq={FAQ} />}
    weiterlesen={[
      /* SEO107 (05-system.md Regel 26): die Beiträge des Bündels „Konto“, Name und Satz aus dem Beitragsregister (Linktext = Titel der Zielseite).
         SEO108: /blog/kt-bank-erfahrungen geht erst mit Elias' eigenem Test live (raw/2026-12-06-elias-seo108-01-…), darum hier keine Karte dorthin. */
      ...registerKarten("/blog/islamische-bank-deutschland"),
      { to: "/vergleiche/methodik", name: "So bewerten wir", text: "Wie aus den Merkmalen eine Note wird." },
    ]}
    schluss="Diese Seite ist keine Anlageberatung und keine Empfehlung für eine bestimmte Bank. Über die Zulässigkeit eines Vertrags entscheidest du selbst, im Zweifel mit einem Gelehrten."
  />
);

export default VergleichGeschaeftskonto;
