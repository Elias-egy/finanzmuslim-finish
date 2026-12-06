import { VergleichsSeite, registerKarten } from "@/components/vergleich/VergleichsSeite";
import { GIRO_ZEILEN, GIRO_FINANZ_MAX } from "@/data/girokontoVergleich";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { BESONDERS_JE_PRODUKT } from "@/data/girokontoBesondersDaten";
import { GiroRatgeber } from "@/components/vergleich/GiroRatgeber";
import { giroFragen, giroOhneDispo, giroOhneZinsen } from "@/data/giroRatgeber";
import { UPDATE_MONAT, UPDATE_TAG } from "@/data/vergleichUpdate";
import { Link } from "react-router-dom";
import { ISLAMIC_KONTO_FILTER } from "@/data/islamicKonto";
import { sortiertSatz } from "@/data/reihenfolgeText";
import { vornGirokonto } from "@/data/antwortZuerst";

const AUSZEICHNUNGEN = { nummerEins: "Bestes Halal-Girokonto" };

/**
 * Tag und Monat des Updates aller Vergleiche, eine Stelle (src/data/vergleichUpdate.ts). PH2-01, 15.11.2026: Unterzeile „Das beste
 * Girokonto für Muslime MM/JJJJ“ wie bei Finanzfluss; SEO93-04 (Elias 01.12.2026): Dezember-Update, kein „Aktualisiert am“ mehr auf der Seite.
 * Der Tag steht nur noch in der Fußnote „Stand“ und als dateModified im Schema.
 */
const AKTUALISIERT = UPDATE_TAG;

/**
 * SEO106 (Beitragsplan Gruppe 1, Vault data/seo/quellen/semrush-2026-12/beitragsplan/): Title, H1 und Meta beginnen mit dem Zielwort „halal girokonto“
 * (20 Suchen, keine Google-Liste); das große Wort „girokonto vergleich“ (14.800, KD 65, oben Finanzfluss, Finanztip, Check24) steht weiter wortgleich
 * darin. Elias SEO105-13: „uns ganz klar in die Nische gehen“. „Halal“ benennt das Thema der Seite (Auszeichnung „Bestes Halal-Girokonto“, Kriterien),
 * kein Urteil über einzelne Banken. Vorher SEO90 G2: „Girokonto Vergleich 2026 für Muslime“. Title unter 60 Zeichen, Meta 150 bis 160 mit den Zahlen
 * aus derselben Quelle wie die Kennzahl im Kopf und der Text.
 */
const SEO_TITEL = "Halal Girokonto Vergleich 2026: die besten Banken";
/* K-Korr4 (Prüfung 5, S4): „Halal“ und „für Muslime“ standen doppelt; der angehängte Zusatz ist raus (Elias SEO106-15). */
const SEO_TEXT = `Halal Girokonto Vergleich 2026: ${girokontoAnzeige.length} Konten geprüft, ${giroOhneZinsen} ohne Zinsen nutzbar, ${giroOhneDispo} ohne Dispo ab Start. Finde dein Konto für den Alltag und sieh die Kosten in Euro.`;

/** „Besonders“ je Konto: nur, was Finanzfluss unter „Besondere Eigenschaften“ nennt (`girokontoBesondersDaten.ts`). */
const BESONDERS: Record<string, string[]> = Object.fromEntries(
  girokontoAnzeige.flatMap((a) => {
    const b = a.finanzfluss ? BESONDERS_JE_PRODUKT[a.finanzfluss.produkt] : undefined;
    return b ? [[a.id, b]] : [];
  }),
);

const ReihenfolgeSatz = () => (
  <>
    {sortiertSatz("Girokonto")}{" "}
    <Link to="/vergleiche/methodik" className="font-semibold text-primary hover:underline">
      So bewerten wir
    </Link>
  </>
);

/* Filter wie bei Finanzfluss („Eigenschaften“), nur mit Werten, die in den Daten belegt stehen (RN1, 12.11.2026). */
const FILTER = [
  { key: "keinDispoAbStart", label: "Kein Dispo ab Start" },
  { key: "kontofuehrung", label: "Kontoführung ohne Bedingung kostenlos", erlaubt: ["0 €", "0€"] },
  { key: "applePay", label: "Apple Pay oder Google Pay", erlaubt: ["true"] },
  { key: "filialen", label: "Mit Filialen", erlaubt: ["true"] },
  ISLAMIC_KONTO_FILTER,
];

const KRITERIEN = [
  {
    titel: "Ohne Zinsen nutzbar",
    text: "Kein Guthabenzins und kein verzinstes Unterkonto, oder lässt sich beides abschalten? Schreibt der Anbieter dazu nichts Ausdrückliches, steht „Offen“, das ist kein Urteil. Geht das nicht, steht das Konto ganz hinten.",
  },
  {
    titel: "Kein Dispo ab Start",
    text: "Wird dir nach der Eröffnung kein Dispokredit eingeräumt?",
  },
  {
    titel: "Karte ohne Kredit",
    text: "Ist die Standardkarte ohne Kreditrahmen und ohne Teilzahlung?",
  },
];

/* VG22 (SEO99): zwei neue Fragen in `giroFragen()`, höchstens 10 Fragen je Seite. „Muss ich das Tagesgeld nutzen …?“ (Kasten „Ein Tagesgeld kommt oft dazu:
   ignoriere es“ und Abschnitt „Guthaben ohne Zinsen“) und „Wie entsteht die Reihenfolge?“ („So vergleichen wir“, Methodik-Seite) fielen als Frage weg. */
const FAQ = [
  ...giroFragen(),
  // SEO86 (A14, höchstens 10 Fragen): „Was ist an einem normalen Girokonto problematisch?“ fiel weg (doppelt zu „Was ist ein halal Girokonto?“ und zu den
  // Abschnitten „Zinsen und Dispo“); „Reicht es, den Dispo nicht zu nutzen?“ steht jetzt in „Ist ein Dispokredit haram?“ (giroRatgeber.ts, mit Quelle).
  // SEO86 Beleg-Kommentar (MUSS 8): OFFEN, Halal-Prüfer entscheidet. Gefunden ist nur das Verwandte: Für Dividenden von Firmen mit kleinem Zinsanteil nennt MSCI
  // „given to charity“ (MSCI Islamic Index Series Methodology, Dezember 2025, Abschnitt 2.3, im Repo docs/blog/halal-etf-seo45-entwurf.txt.belege.md Z. 126).
  // Für Zinsen auf einem Girokonto liegt keine eigene Fundstelle vor. Hourani, ~/hourani/positionen/bankkonten.md, ilmCast Ep. 13, 00:11:33 („dass du das Geld
  // weggibst, erlaubt dir nicht, das Konto zu haben“) sagt: Weggeben macht ein verzinstes Konto nicht erlaubt.
  // SEO87 Halal-Prüfer (~/.claude/handoffs/seo87-pruefberichte/halal-spenden-hebel.md): Hourani riba.md Ep. 13, 00:11:02 „Man nimmt das und man gibt das weiter.“,
  // 00:11:05/00:11:11 (nicht Moschee oder Masahif, sondern Essen und Trinken an Arme), 00:11:27 „es gilt nicht als Sadaka“; bankkonten.md Ep. 13, 00:11:33;
  // letzter Satz: Elias 24.11. raw/2026-11-24-elias-vg4-03 Z. 8 „Zinsen ist sowieso Ausschlusskriterium.“
  {
    frage: "Was mache ich mit Zinsen, die trotzdem anfallen?",
    antwort:
      "Du behältst sie nicht, sondern gibst sie weg. Das zählt nicht als Sadaqa, und das Geld gehört nicht in den Bau einer Moschee oder in Koranausgaben, sondern zum Beispiel in Essen und Trinken für Arme. Wichtig: Das Weggeben macht ein verzinstes Konto nicht erlaubt. Deshalb zählt in unserem Vergleich, ob das Konto von Anfang an ohne Zinsen läuft.",
  },
];

const VergleichGirokonto = () => (
  <VergleichsSeite
    pfad="/vergleich/girokonto"
    brotkrumen="Girokonto-Vergleich"
    titel="Halal Girokonto Vergleich 2026"
    untertitel={`Das beste Girokonto für Muslime ${UPDATE_MONAT}`}
    seoTitel={SEO_TITEL}
    auszeichnungen={AUSZEICHNUNGEN}
    seoText={SEO_TEXT}
    einheit="Konten"
    vorn={vornGirokonto}
    einleitung={(vorn) => (
      <p>
        Über dein Girokonto kommt das Gehalt und geht die Miete. Ich habe {girokontoAnzeige.length} Konten nach{" "}
        {GIRO_ZEILEN.length - 1} Kriterien verglichen, vor allem nach dem, was in normalen Vergleichen fehlt: ob dein Geld ab
        Start ohne Zinsen liegt, ob dir kein Dispo eingeräumt wird und ob die Karte ohne Kreditrahmen kommt.
        {vorn ? ` ${vorn}` : ""}
      </p>
    )}
    zeilen={GIRO_ZEILEN}
    anbieter={girokontoAnzeige}
    sortiertNach={<ReihenfolgeSatz />}
    weiterlesen={[
      /* SEO107 (05-system.md Regel 26): die wichtigsten Beiträge des Bündels „Konto“ zuerst, Name und Satz aus dem Beitragsregister (Linktext = Titel der Zielseite).
         Die KT-Bank-Seite heißt künftig /blog/kt-bank-erfahrungen; die Hauptsitzung zieht die Adresse hier und im Register um. */
      ...registerKarten("/blog/girokonto-ohne-zinsen", "/blog/islamische-bank-deutschland", "/blog/kt-bank-erfahrungen"),
      { to: "/blog/kreditkarte-halal", name: "Kreditkarte oder Debitkarte", text: "Was gilt islamisch, und was reicht im Alltag." },
      { to: "/blog/dispo-und-schulden", name: "Dispo und Schulden", text: "Zwei Wege aus dem Minus." },
      { to: "/blog/zinsen-im-islam", name: "Zinsen im Islam", text: "Warum Geld gegen mehr Geld verboten ist." },
      // SEO106 (Linkplan): Zubringer für schwache Beiträge, Sätze aus dem Beitragsregister (wissenBeitraege).
      { to: "/blog/ratenzahlung-haram", name: "Ist Ratenzahlung haram?", text: "Prüf an der Kasse, wann Raten zur Zinsfalle werden." },
      { to: "/blog/halal-kredit", name: "Halal Kredit", text: "Sieh, was statt Kredit erlaubt ist, und rechne, was Sparen bringt." },
    ]}
    giro={{ besonders: BESONDERS }}
    kategorie="girokonto"
    finanzMax={GIRO_FINANZ_MAX}
    filter={FILTER}
    stand={AKTUALISIERT}
    quellenHinweis="Kosten und Konditionen: Finanzfluss-Vergleich (Daten: Biallo), Stand 14.09.2026, Gebühren im Ausland und „Besonders“ Stand 19.09.2026. Kontoführung beim Anbieter geprüft, Stand 27.09.2026. Halal-Merkmale: beim Anbieter geprüft."
    kriterien={KRITERIEN}
    faq={FAQ}
    ratgeber={<GiroRatgeber auszeichnung={AUSZEICHNUNGEN.nummerEins} kriterien={KRITERIEN} faq={FAQ} />}
    schluss="Diese Seite ist keine Anlageberatung und keine Empfehlung für eine bestimmte Bank. Über die Zulässigkeit eines Vertrags entscheidest du selbst, im Zweifel mit einem Gelehrten."
  />
);

export default VergleichGirokonto;
