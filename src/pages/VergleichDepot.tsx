import { Link } from "react-router-dom";
import { VergleichsSeite } from "@/components/vergleich/VergleichsSeite";
import { DEPOT_ZEILEN, DEPOT_FILTER, DEPOT_FINANZ_MAX, brokerVergleich } from "@/data/brokerVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { juengsterStand } from "@/lib/juengsterStand";
import { DepotRatgeber } from "@/components/vergleich/DepotRatgeber";
import { depotFragen, depotOhneZinsen, depotSparplanAb, depotWichtigstes } from "@/data/depotRatgeber";
import { reihenfolgeAntwort, sortiertSatz } from "@/data/reihenfolgeText";
import { ReihenfolgeGeaendert } from "@/components/vergleich/VergleichsBausteine";

/* Seit 15.11.2026 eine Nummer 1 (Elias, RN3-07: „Flatex als einzige Nummer 1 benutzen ist gut. Smartbroker als Nummer 2.“).
   Der Doppel-Kasten „Unsere zwei Nummer 1“ (A11) ist abgelöst; `meisteHalal` bleibt, greift aber nur, wenn ein anderer als
   Platz 1 die meisten Halal-Anlagen hat. */
const AUSZEICHNUNGEN = { nummerEins: "Bestes Halal-Depot", meisteHalal: "Meiste Halal-Anlagen" };

/** Datenstand und Monatsstempel der Unterzeile („Das beste Depot für Muslime 11/2026“) aus derselben Stelle, nie von Hand (SEO90, D6). */
const STAND = juengsterStand(depotAnzeige, "23.11.2026");
const MONAT_JAHR = STAND.slice(3).replace(".", "/");
/** Erster Commit der Seite (11.08.2026), sichtbar als „Veröffentlicht am“ und als datePublished (SEO90, D4; Checkliste A5). */
const VEROEFFENTLICHT = "11.08.2026";

/**
 * SEO90 D1: Title, H1 und Meta beginnen mit dem Hauptwort „Depot Vergleich“ (3.700 Suchen gegen 700 bei „bestes depot“, Ahrefs 26.11., KEYWORD-LANDKARTE
 * Regel 1: der Titel nimmt die Schreibweise mit den meisten Suchen). „Das beste Depot für Muslime“ steht in der Unterzeile. Kein Doppelpunkt
 * (Regelbuch seo-und-blog, Nie). Die Zahlen kommen aus den Daten. Title unter 60, Meta 150 bis 160 Zeichen (Test vergleichDepotKopf).
 */
const SEO_TITEL = "Depot Vergleich 2026 für Muslime | finanzmuslim";
const sparplanAb = depotSparplanAb();
const SEO_TEXT = `Depot Vergleich 2026 für Muslime: ${depotAnzeige.length} Depots geprüft, ${depotOhneZinsen} davon ohne Zinsen nutzbar. Dazu Halal-ETFs, Sukuk, Gold, Kosten in Euro${
  sparplanAb !== null ? ` und Sparplan ab ${String(sparplanAb).replace(".", ",")} €` : ""
} im Blick.`;

const ReihenfolgeSatz = () => (
  <>
    {sortiertSatz("Depot")}{" "}
    <Link to="/vergleiche/methodik" className="font-semibold text-primary hover:underline">
      So bewerten wir
    </Link>
  </>
);


const KRITERIEN = [
  {
    titel: "Ohne Zinsen nutzbar",
    text: "Liegt dein Guthaben ohne Zins, oder lassen sich die Zinsen abschalten? Schreibt der Anbieter dazu nichts Ausdrückliches, steht „Offen“, das ist kein Urteil. Geht beides nicht, steht das Depot ganz hinten.",
  },
  {
    titel: "Halal-Anlagen",
    // SEO92, Plan 3.4: die Anlage, die hier als Beispiel steht, ist mit Namen verlinkt (Text unverändert).
    text: (
      <>
        Wie viele Halal-ETFs und Fonds, Sukuk und Edelmetalle aus unserem Halal-Anlagen-Vergleich kannst du dort kaufen? Ein Halal-ETF zählt doppelt,{" "}
        <Link to="/halal-anlagen/royal-mint-responsibly-sourced-physical-gold" className="font-semibold text-primary hover:underline">
          Royal Mint Gold
        </Link>{" "}
        wie ein ETF.
      </>
    ),
  },
  {
    titel: "Kein Kredit ab Start",
    text: "Räumt dir das Depot ab der Eröffnung einen Kredit ein, zählen die Halal-Merkmale 10 % weniger.",
  },
];

const FAQ = [
  ...depotFragen(),
  // „Was ist ein Depot?“ fiel mit SEO86 weg (höchstens 10 Fragen): Der Hinweiskasten „Depot und Broker meinen hier dasselbe“ erklärt es im Ratgeber.
  // SEO86 Beleg-Kommentare (MUSS 8): Der Satz zu den Hebelprodukten ist unser Rangfolge-Kriterium (Regelbuch vergleiche-und-rangfolge.md, „Haram-Angebote
  // sind kein Minuspunkt“, Elias 14.09.2026, Mitschrift, kein Wortlaut), nicht ein Gelehrten-Urteil. Dass Hebel zu benutzen haram ist, steht bei Hourani,
  // ~/hourani/positionen/forex-trading.md, ilmCast Ep. 17, 00:16:02. Ein Beleg für „solange du sie nicht nutzen musst“ als Halal-Aussage liegt nicht vor:
  // SEO87 Halal-Prüfer: Satz ersetzt; Hourani forex-trading.md Ep. 17, 00:16:02 (Hebel), 00:18:13 (CFD); aktien.md Ep. 18, 01:18:56 (Margin), 01:15:04 (Derivate,
  // Optionen). SEO89: Satz „Hebelprodukte zählen nicht als Minuspunkt“ entfernt, Elias 30.11.2026: „Das sollte nicht im öffentlichen Vergleich sein.“ (Vault raw/2026-11-30-elias-seo89-01-antworten-wartet-auf-dich.md); die Regel gilt intern weiter.
  {
    frage: "Woran erkenne ich, ob ein Broker für Muslime geeignet ist?",
    antwort:
      "Entscheidend ist, ob du das Depot ohne Zinsen nutzen kannst, also ohne Zins auf dem Guthaben. Dazu zählt, wie viele Halal-Anlagen du dort kaufen kannst. Hebelprodukte solltest du nicht nutzen, denn Hebel, Margin, CFDs und Derivate wie Optionen gelten als haram.",
  },
  // SEO86 Beleg-Kommentar (MUSS 8): OFFEN, Halal-Prüfer entscheidet. Gefunden ist nur das Verwandte: Für Dividenden von Firmen mit kleinem Zinsanteil nennt MSCI
  // „given to charity“ (MSCI Islamic Index Series Methodology, Dezember 2025, Abschnitt 2.3, im Repo docs/blog/halal-etf-seo45-entwurf.txt.belege.md Z. 126).
  // Für Zinsen, die auf ein Konto beim Broker fallen, liegt keine eigene Fundstelle vor. Hourani, ~/hourani/positionen/bankkonten.md, ilmCast Ep. 13, 00:11:33
  // („dass du das Geld weggibst, erlaubt dir nicht, das Konto zu haben“) sagt: Weggeben macht ein verzinstes Konto nicht erlaubt.
  // SEO87 Halal-Prüfer (~/.claude/handoffs/seo87-pruefberichte/halal-spenden-hebel.md): Hourani riba.md Ep. 13, 00:11:02 „Man nimmt das und man gibt das weiter.“,
  // 00:11:05/00:11:11 (nicht Moschee oder Masahif, sondern Essen und Trinken an Arme), 00:11:27 „es gilt nicht als Sadaka“; bankkonten.md Ep. 13, 00:11:33;
  // letzter Satz: Elias 24.11. raw/2026-11-24-elias-vg4-03 Z. 8 „Zinsen ist sowieso Ausschlusskriterium.“
  {
    frage: "Was mache ich mit Zinsen, die trotzdem anfallen?",
    antwort:
      "Du behältst sie nicht, sondern gibst sie weg. Das zählt nicht als Sadaqa, und das Geld gehört nicht in den Bau einer Moschee oder in Koranausgaben, sondern zum Beispiel in Essen und Trinken für Arme. Wichtig: Das Weggeben macht ein verzinstes Konto nicht erlaubt. Deshalb zählt in unserem Vergleich, ob das Konto von Anfang an ohne Zinsen läuft.",
  },
  {
    frage: "Wie entsteht die Reihenfolge?",
    antwort: reihenfolgeAntwort("Depot"),
  },
  {
    frage: "Kann ich mehrere Depots haben?",
    antwort:
      "Ja. Du kannst bei mehreren Anbietern gleichzeitig ein Depot führen, etwa um Sparpläne und Einzelkäufe zu trennen. Ein Depotwechsel oder Übertrag ist ebenfalls möglich, die Wertpapiere bleiben dabei deine.",
  },
];

const VergleichDepot = () => (
  <VergleichsSeite
    pfad="/vergleich/depot"
    brotkrumen="Depot-Vergleich"
    titel="Depot-Vergleich 2026"
    untertitel={`Das beste Depot für Muslime ${MONAT_JAHR}`}
    seoTitel={SEO_TITEL}
    schemaHeadline="Depot-Vergleich 2026"
    auszeichnungen={AUSZEICHNUNGEN}
    seoText={SEO_TEXT}
    einheit="Depots"
    einleitung={
      <>
        <p>
          Ein Depot verwahrt deine Aktien und ETFs. Ohne Depot geht beim Vermögensaufbau nichts.
        </p>
        <p>
          Für Muslime entscheiden zwei Punkte, die in normalen Vergleichen fehlen: Liegt dein Geld
          dort ohne Zinsen, und welche Halal-ETFs,{" "}
          <Link to="/blog/sukuk" className="font-semibold text-primary hover:underline">
            Sukuk
          </Link>{" "}
          (islamische Anleihen) und Edelmetalle kannst du dort kaufen?
        </p>
        <p>
          Welche Halal ETFs es gibt und was sie gebracht haben, siehst du im Beitrag{" "}
          <Link to="/blog/halal-etf" className="font-semibold text-primary hover:underline">
            Beste Halal ETFs 2026
          </Link>
          .
        </p>
      </>
    }
    depot
    vorneweg={<ReihenfolgeGeaendert />}
    zeilen={DEPOT_ZEILEN}
    anbieter={depotAnzeige}
    ansichtAlle={brokerVergleich}
    sortiertNach={<ReihenfolgeSatz />}
    kategorie="depot"
    finanzMax={DEPOT_FINANZ_MAX}
    filter={DEPOT_FILTER}
    stand={STAND}
    veroeffentlicht={VEROEFFENTLICHT}
    wichtigstes={depotWichtigstes()}
    quellenHinweis="Kosten und Konditionen: Finanzfluss-Vergleich (Daten: Biallo), Stand 14.09.2026, die 19 neuen Tarife Stand 23.11.2026. Halal-Merkmale: beim Anbieter geprüft."
    kriterien={KRITERIEN}
    faq={FAQ}
    weiterlesen={[
      { to: "/blog/halal-etf", name: "Beste Halal ETFs 2026", text: "Acht Halal ETFs mit Kosten und Rendite." },
      { to: "/blog/sind-aktien-haram", name: "Sind Aktien haram?", text: "Wann eine Aktie halal ist und wer das prüft." },
      { to: "/blog/sukuk", name: "Sukuk", text: "Was hinter islamischen Anleihen steckt." },
      { to: "/halal-anlagen", name: "Halal-Anlagen-Datenbank", text: "Jede Anlage mit ISIN, Kosten und dem Nachweis der Prüfstelle." },
    ]}
    ratgeber={<DepotRatgeber auszeichnungen={AUSZEICHNUNGEN} kriterien={KRITERIEN} faq={FAQ} />}
    schluss="Diese Seite ist keine Anlageberatung und keine Anlageempfehlung. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust."
  />
);

export default VergleichDepot;
