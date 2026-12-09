import { Link } from "react-router-dom";
import { VergleichsSeite, registerKarten } from "@/components/vergleich/VergleichsSeite";
import { DEPOT_ZEILEN, DEPOT_FINANZ_MAX, brokerVergleich } from "@/data/brokerVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { juengsterStand } from "@/lib/juengsterStand";
import { DepotRatgeber } from "@/components/vergleich/DepotRatgeber";
import { depotFragen, depotOhneZinsen } from "@/data/depotRatgeber";
import { UPDATE_MONAT } from "@/data/vergleichUpdate";
import { reihenfolgeAntwort, sortiertSatz } from "@/data/reihenfolgeText";
import { vornDepot, einleitungAbsaetze } from "@/data/antwortZuerst";
import { einleitungDepot } from "@/data/vergleichEinleitung";
import { beitragName } from "@/data/wissenBeitraege";

/* Seit 15.11.2026 eine Nummer 1 (Elias, RN3-07: „Flatex als einzige Nummer 1 benutzen ist gut. Smartbroker als Nummer 2.“).
   Der Doppel-Kasten „Unsere zwei Nummer 1“ (A11) ist abgelöst; `meisteHalal` bleibt, greift aber nur, wenn ein anderer als
   Platz 1 die meisten Halal-Anlagen hat. */
const AUSZEICHNUNGEN = { nummerEins: "Bestes Halal-Depot", meisteHalal: "Meiste Halal-Anlagen" };

/** Datenstand der Anbieter (Fußnote „Stand“, dateModified) aus den Daten. Der Monat der Unterzeile ist der Monat des Updates aller Vergleiche
    (SEO93-04, Elias 01.12.2026: „warum November?“), eine Stelle: src/data/vergleichUpdate.ts. */
const STAND = juengsterStand(depotAnzeige, "23.11.2026");

/**
 * SEO106 (Beitragsplan Gruppe 1, Vault data/seo/quellen/semrush-2026-12/beitragsplan/): Title, H1 und Meta beginnen mit dem Zielwort „halal depot“
 * (20 Suchen, ChatGPT nennt diese Seite auf Platz 1 für „Welches Depot ist halal in Deutschland?“). Das große Wort „depot vergleich“ (3.600, KD 48)
 * steht weiter wortgleich darin: „Halal Depot Vergleich“. Elias SEO105-13: „uns ganz klar in die Nische gehen“. „Halal“ benennt das Thema der Seite
 * (Auszeichnung „Bestes Halal-Depot“, Kriterien), kein Urteil über einzelne Anbieter. Vorher SEO90 D1: „Depot Vergleich 2026 für Muslime“.
 * Die Zahlen kommen aus den Daten. Title unter 60, Meta 150 bis 160 Zeichen (Tests vergleichDepotKopf, vergleichTitelZielwort).
 */
const SEO_TITEL = "Halal Depot Vergleich 2026: die besten Broker";
const H1 = "Halal Depot Vergleich 2026";
/* K-Korr4 (Prüfung 5, S4): „Halal“ und „für Muslime“ standen doppelt; der angehängte Zusatz ist raus (Elias SEO106-15). */
const SEO_TEXT = `Halal Depot Vergleich 2026: ${depotAnzeige.length} Depots geprüft, ${depotOhneZinsen} ohne Zinsen nutzbar. Finde dein Depot für Halal-ETFs und Sukuk und sieh vorher, was es dich in Euro kostet.`;

const ReihenfolgeSatz = () => (
  <>
    {sortiertSatz("Depot")}{" "}
    <Link to="/vergleiche/methodik#tabelle-depot" className="font-semibold text-primary hover:underline">
      So bewerten wir
    </Link>
  </>
);


/* VG24-04 (Elias 03.12.2026: „Der deutsche Depot-Vergleich kann Filter bekommen“, wie der Österreich-Depot-Vergleich, Optik wie der Filter beim
   Girokonto): Filter nur aus Werten, die in den Daten der deutschen Depots belegt stehen, `erlaubt` ist der genaue Datenwert. Der Filter blendet nur
   aus, Rangfolge, Plätze und Inhalte bleiben. „Ohne Zinsen nutzbar“ ist bewusst kein Filter (Regelbuch vergleiche-und-rangfolge.md, Nie: „Der Knopf
   ohne Zins nutzbar macht keinen Sinn“, Elias 06.10.2026). Werte wie „0€ bei den meisten Wertpapieren, sonst 1€“ oder „mind. 5 von 12“ zählen nicht,
   nur der volle Wert. */
const FILTER = [
  { key: "depotgebuehr", label: "Ohne Depotgebühr", erlaubt: ["0€"] },
  { key: "etfSparplanKosten", label: "ETF-Sparplan kostenlos", erlaubt: ["0€"] },
  { key: "halalEtfsFonds", label: "Alle 12 Halal-ETFs und Fonds kaufbar", erlaubt: ["12 von 12"] },
  { key: "halalEdelmetalle", label: "Alle 7 Gold- und Silber-ETCs kaufbar", erlaubt: ["7 von 7"] },
  { key: "kapest", label: "Steuereinfach (Abgeltungsteuer wird abgeführt)", erlaubt: ["true"] },
];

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
        Wie viele Halal-ETFs und Fonds, Sukuk und Edelmetalle aus unserem Halal-Anlagen-Vergleich kannst du dort kaufen? Jede Anlage zählt einen Punkt,{" "}
        <Link to="/halal-anlagen/royal-mint-responsibly-sourced-physical-gold" className="font-semibold text-primary hover:underline">
          Royal Mint Gold
        </Link>{" "}
        1,75 Punkte.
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
      `Gib sie weg, das macht das Konto aber nicht erlaubt, darum zählt bei uns, ob es ab Start ohne Zinsen läuft. Was du mit Zinsen und Erträgen machst: [${beitragName("/blog/ertraege-reinigen")}](/blog/ertraege-reinigen).`,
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
    titel={H1}
    untertitel={`Das beste Depot für Muslime ${UPDATE_MONAT}`}
    seoTitel={SEO_TITEL}
    schemaHeadline={H1}
    auszeichnungen={AUSZEICHNUNGEN}
    seoText={SEO_TEXT}
    einheit="Depots"
    vorn={vornDepot}
    einleitung={(vorn) => <>{einleitungAbsaetze(einleitungDepot(), vorn).map((t) => <p key={t}>{t}</p>)}</>}
    depot
    zeilen={DEPOT_ZEILEN}
    anbieter={depotAnzeige}
    ansichtAlle={brokerVergleich}
    sortiertNach={<ReihenfolgeSatz />}
    kategorie="depot"
    finanzMax={DEPOT_FINANZ_MAX}
    filter={FILTER}
    stand={STAND}
    aktualisiert="09.12.2026"
    quellenHinweis="Kosten und Konditionen: Finanzfluss-Vergleich (Daten: Biallo), Stand 14.09.2026, die 19 neuen Tarife Stand 23.11.2026. Halal-Merkmale: beim Anbieter geprüft."
    kriterien={KRITERIEN}
    faq={FAQ}
    weiterlesen={[
      /* SEO107 (05-system.md Regel 26): die wichtigsten Beiträge des Bündels „Depot“ zuerst, Name und Satz aus dem Beitragsregister (Linktext = Titel der Zielseite).
         SEO108: /blog/traders-place-erfahrungen geht nicht live (Elias SEO108-01, w4), darum keine Karte dorthin. */
      ...registerKarten("/blog/halal-investieren", "/blog/halal-etf", "/blog/trade-republic-halal", "/blog/halal-aktien"),
      /* SEO117 Runde 8 (interne Links): Kinderdepot, bisher nur von zwei Seiten verlinkt. */
      ...registerKarten("/blog/kinderdepot"),
      { to: "/blog/sind-aktien-haram", name: beitragName("/blog/sind-aktien-haram"), text: "Wann eine Aktie halal ist und wer das prüft." },
      { to: "/blog/sukuk", name: beitragName("/blog/sukuk"), text: "Was hinter islamischen Anleihen steckt." },
      { to: "/halal-anlagen", name: "Halal-Anlagen-Datenbank", text: "Jede Anlage mit ISIN, Kosten und dem Nachweis der Prüfstelle." },
      // SEO106 (Linkplan): Zubringer für den Zakat-Beitrag, Satz aus dem Beitragsregister (wissenBeitraege).
      { to: "/blog/zakat-auf-aktien-etf-krypto", name: beitragName("/blog/zakat-auf-aktien-etf-krypto"), text: "Rechne aus, was dein Depot an Zakat kostet." },
    ]}
    ratgeber={<DepotRatgeber auszeichnungen={AUSZEICHNUNGEN} kriterien={KRITERIEN} faq={FAQ} />}
    schluss="Diese Seite ist keine Anlageberatung und keine Anlageempfehlung. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust."
  />
);

export default VergleichDepot;
