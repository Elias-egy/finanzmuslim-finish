import { Link } from "react-router-dom";
import { VergleichsSeite } from "@/components/vergleich/VergleichsSeite";
import { BeschreibungsBlock } from "@/components/vergleich/BeschreibungsBlock";
import { RListe, RText } from "@/components/vergleich/VergleichsRatgeber";
import { STEUER_ZEILEN, STEUER_FILTER } from "@/data/steuersoftwareVergleich";
import { steuerAnzeige } from "@/data/anzeige/steuer";
import { zahlwort } from "@/data/anzahlen";

/**
 * Vergleich der Programme für die Steuererklärung.
 *
 * Die Seite ist die erste ohne Halal-Frage. Ein Steuerprogramm rechnet nach dem
 * Gesetz, daran ist nichts auszulegen. Deshalb übernimmt sie vom gemeinsamen
 * Baustein zwar die Tabelle, setzt aber eigene Kennzahlen, eine eigene
 * Überschrift über den Kriterien und einen eigenen Hinweis zur Reihenfolge.
 *
 * Sortiert wird nach der Rangfolge aus `src/lib/rangfolge.ts`: Leistung und Preis je zur
 * Hälfte, jede Spalte trägt ihren Platz (Elias, 08.10.2026: „mindestens ein Ranking haben“).
 * Das stellt die zwei kostenlosen Programme nach oben, die uns nichts einbringen. Genau so
 * gehört es sich. Einen Kasten „Nummer 1“ gibt es nicht, vorn liegen zwei gleichauf.
 */

const ANZAHL = steuerAnzeige.length;
const ERST_BEI_ABGABE = steuerAnzeige.filter((a) => a.werte.zahlung === "erst bei Abgabe").length;
const KOSTENLOS = steuerAnzeige.filter((a) => a.preisEinzel === 0).length;
const PARTNER_NAMEN = (() => {
  const n = steuerAnzeige.filter((a) => a.link).map((a) => a.name);
  return n.length > 1 ? `${n.slice(0, -1).join(", ")} und ${n[n.length - 1]}` : n.join("");
})();
const NUR_WINDOWS = steuerAnzeige.filter((a) => a.werte.plattform === "nur Windows").length;
/* SEO117 Runde 2, P14: „steuererklärung app“ 2.900, „steuer app“ 3.600 (Karte vergleich-steuersoftware). Zahl und Namen aus der Zeile „Läuft auf“. */
const MIT_APP = steuerAnzeige.filter((a) => /iOS|App/.test(String(a.werte.plattform ?? "")));
const APP_KOSTENLOS = MIT_APP.filter((a) => a.preisEinzel === 0 && /iOS/.test(String(a.werte.plattform ?? ""))).map((a) => a.name);

/**
 * SEO106: Title und H1 beginnen wortgleich mit der Adresse /vergleich/steuersoftware (Regelbuch seo-und-blog, Nie: „Titel und Link nie mit
 * abweichendem Namen „Großer Fehler.““, SEO69, 07.11.). Der Zwischenstand „Vergleich Steuerprogramme 2026“ brach diese Regel und las sich nicht
 * als deutscher Ausdruck (Prüfung SEO106 Fund 3). Das gemessene Wort „steuerprogramme“ (Semrush „vergleich steuerprogramme“, 140 Suchen) steht in
 * der Meta und einmal im sichtbaren Text (Schluss). Der Doppelpunkt im Title ist erlaubt (Elias SEO99-17, 02.12.).
 */
const SEO_TITEL = "Steuersoftware Vergleich 2026: die besten Steuerprogramme";
const H1 = "Steuersoftware Vergleich 2026";
/* K-Korr4 (Prüfung 5, S10): höchstens zwei Sätze je Beschreibung (CLAUDE.md, Sprache Regel 1), Inhalt gleich. */
const SEO_TEXT = `Steuersoftware Vergleich 2026: ${zahlwort(ANZAHL, true)} Steuerprogramme von ELSTER bis WISO, ${zahlwort(KOSTENLOS)} davon kostenlos. Finde das passende für deine Kapitalerträge und sieh den Preis.`;

const Reihenfolge = () => (
  <section className="mt-4 rounded-lg border border-border px-4 py-3 lg:mt-10 lg:px-6 lg:py-5">
    <p className="text-[14px] leading-snug text-muted-foreground lg:hidden">
      Sortiert nach Leistung und Preis, je zur Hälfte.
    </p>
    <p className="hidden text-[16px] font-bold text-foreground lg:block">
      Sortiert nach Leistung und Preis
    </p>
    <p className="mt-1 hidden text-[15px] leading-[24px] text-muted-foreground lg:block">
      Leistung und Preis zählen je zur Hälfte. Zur Leistung gehören die Daten vom Finanzamt,
      Vermietung, Selbstständige und worauf das Programm läuft. Oben stehen die beiden
      kostenlosen Programme.
    </p>
  </section>
);

/* VG23-02 (Elias 03.12.2026: „links das Inhaltsverzeichnis ist perfekt. Das kannst du überall machen … das Beispiel für alle anderen
   Vergleichsseiten“): der Text unter der Tabelle steht als Beschreibungsblock mit dem Verzeichnis links (`BeschreibungsBlock`), Wortlaut wie
   vorher im Kasten „Wozu“, Kriterien und Fragen darin wie bei Krypto und Edelmetallen. */
const GeldanlageText = () => (
  <>
    <RText>
      Wer anlegt, bekommt Erträge, und Erträge gehören in die Steuererklärung. Bei einem
      deutschen Broker zieht die Bank die Steuer meist schon ab. Sobald du im Ausland anlegst
      oder Krypto hältst, machst du es selbst.
    </RText>
    <RListe
      punkte={[
        {
          titel: "Dein Depot liegt im Ausland",
          text: "Ausländische Broker führen keine deutsche Abgeltungsteuer ab. Zinsen, Dividenden und Verkaufsgewinne trägst du selbst ein, in die Anlage KAP. Ein Programm ohne diese Anlage hilft dir dann nicht.",
        },
        {
          titel: "Du hältst Krypto",
          text: "Gewinne aus Krypto sind keine Kapitalerträge, sondern private Veräusserungsgeschäfte. Nach einem Jahr Haltedauer sind sie steuerfrei, davor nicht. Prüfe vor dem Kauf, ob dein Programm diesen Fall annimmt.",
        },
        {
          titel: "Du hast gereinigt oder gespendet",
          text: "Was du wegen unerlaubter Erträge gespendet hast, kannst du unter Umständen als Spende absetzen, wenn der Empfänger gemeinnützig ist. Wie du den Anteil ausrechnest, zeigt unser Bereinigungsrechner.",
        },
      ]}
    />
  </>
);

const KostenlosText = () => (
  <>
    <RText>
      Mein ELSTER ist das Portal der Steuerverwaltung selbst. Es kostet nichts, kann jeden Fall
      und führt dich nicht an die Hand. Wer schon einmal eine Erklärung gemacht hat, kommt damit
      zurecht.
    </RText>
    <RText>
      CHECK24 Steuer ist ebenfalls kostenlos und fragt dich wie die Bezahlprogramme Schritt für
      Schritt ab. Bezahlt wird das über das übrige Geschäft des Hauses. Wer dafür kein Konto bei
      einem Vergleichsportal anlegen will, hat mit ELSTER den Weg ohne Firma dazwischen.
    </RText>
    {/* SEO117 Runde 2, P14: Semrush-Checker „günstige steuererklärung“, „einfache steuerfälle“; Aussage wie in der Frage „Welche Steuersoftware ist die beste?“. */}
    <RText>
      Für eine günstige Steuererklärung bei einfachen Steuerfällen, etwa wenn du nur Lohn hast, reichen diese beiden.
    </RText>
    <RText>
      Wo deine Erträge überhaupt herkommen, klärt der{" "}
      <Link to="/vergleich/depot" className="font-semibold text-primary hover:underline">
        Depot-Vergleich
      </Link>
      , und was du wegen unerlaubter Erträge abgeben musst, rechnet der{" "}
      <Link to="/bereinigungsrechner" className="font-semibold text-primary hover:underline">
        Bereinigungsrechner
      </Link>
      .
    </RText>
    {/* SEO106 (Linkplan): die Seite spricht Selbstständige an, der Geschäftskonto-Vergleich bekommt hier einen Zubringer. */}
    <RText>
      Bist du selbstständig, findest du Konten für dein Gewerbe unter{" "}
      <Link to="/vergleich/geschaeftskonto" className="font-semibold text-primary hover:underline">
        Geschäftskonten für Selbstständige im Vergleich
      </Link>
      .
    </RText>
  </>
);

const KRITERIEN = [
  {
    titel: "Kapitalerträge",
    text: "Nimmt das Programm die Anlage KAP an? Das brauchst du, sobald Zinsen, Dividenden oder Verkaufsgewinne nicht schon von der Bank versteuert wurden. Für Anleger ist das die wichtigste Frage überhaupt.",
  },
  {
    titel: "Wann du zahlst",
    text: "Erst bei Abgabe heisst: Du siehst deine Erstattung, bevor du dich entscheidest. Wer vorher kauft, zahlt auch dann, wenn am Ende nichts zurückkommt.",
  },
  {
    titel: "Erklärungen je Kauf",
    text: "Manche Lizenzen decken bis zu fünf Erklärungen ab. Mit der Familie geteilt kostet dieselbe Software dann ein Fünftel.",
  },
  {
    titel: "Läuft auf",
    text: `${zahlwort(NUR_WINDOWS, true)} Programme laufen nur unter Windows. Wer einen Mac hat oder am Handy arbeitet, fällt damit raus, egal wie günstig sie sind.`,
  },
];

const FAQ = [
  {
    frage: "Welche Steuersoftware ist die beste?",
    antwort:
      "Das hängt an deinen Einkünften. Wer nur Lohn hat, kommt mit jedem Programm zurecht, auch mit den kostenlosen. Wer Kapitalerträge, Vermietung oder ein Gewerbe hat, braucht ein Programm, das diese Anlagen annimmt. Das steht in den Zeilen Kapitalerträge, Selbstständige und Vermietung.",
  },
  {
    frage: "Gibt es eine kostenlose Steuersoftware?",
    antwort:
      "Ja, zwei. Mein ELSTER ist das amtliche Portal und kostet nichts, führt dich aber nicht durch die Erklärung. CHECK24 Steuer ist ebenfalls kostenlos und fragt dich Schritt für Schritt ab. Beide decken auch Kapitalerträge, Vermietung und Selbstständigkeit ab.",
  },
  {
    frage: "Brauche ich als Anleger eine besondere Software?",
    antwort:
      "Du brauchst eine, die die Anlage KAP kann. Bei einem deutschen Broker führt die Bank die Abgeltungsteuer meist schon ab, dann steht die Erklärung nur zur Kontrolle an. Bei einem ausländischen Broker trägst du die Erträge selbst ein.",
  },
  {
    frage: "Wie versteuere ich Krypto?",
    antwort:
      "Gewinne aus Krypto zählen nicht als Kapitalerträge, sondern als private Veräusserungsgeschäfte. Wer länger als ein Jahr hält, zahlt darauf keine Steuer. Wer früher verkauft, gibt den Gewinn an, sobald er über der Freigrenze liegt. Prüfe vor dem Kauf, ob dein Programm diesen Fall annimmt.",
  },
  {
    frage: "Kann ich die Steuererklärung per App machen?",
    antwort: `Ja. ${zahlwort(MIT_APP.length, true)} der ${zahlwort(ANZAHL)} Programme gibt es auch als Steuer-App fürs Handy${APP_KOSTENLOS.length ? `, darunter kostenlos ${APP_KOSTENLOS.join(" und ")}` : ""}. ${zahlwort(NUR_WINDOWS, true)} laufen nur unter Windows.`,
  },
  {
    frage: "Was heisst erst bei Abgabe zahlen?",
    antwort:
      `Du füllst die Erklärung vollständig aus und siehst, wie viel du zurückbekommst. Erst wenn du sie ans Finanzamt schickst, wird die Gebühr fällig. ${zahlwort(ERST_BEI_ABGABE, true)} der ${zahlwort(ANZAHL)} Programme machen das so, die reinen Windows-Programme nicht: Die kaufst du vorher.`,
  },
  {
    frage: "Lohnt sich die Steuererklärung überhaupt?",
    antwort:
      "Meistens ja. Wer sie nicht abgeben muss, aber abgibt, bekommt im Schnitt eine vierstellige Erstattung. Bei den Programmen, die erst bei der Abgabe kosten, siehst du das Ergebnis vorher und kannst immer noch abbrechen.",
  },
];

const VergleichSteuersoftware = () => (
  <VergleichsSeite
    pfad="/vergleich/steuersoftware"
    brotkrumen="Steuersoftware"
    titel={H1}
    untertitel={`${zahlwort(ANZAHL, true)} Programme für die Steuererklärung: was sie kosten, wann du zahlst und welche Einkünfte sie annehmen`}
    seoTitel={SEO_TITEL}
    seoText={SEO_TEXT}
    einheit="Programme"
    einleitung={
      <>
        <p>
          Ein Steuerprogramm rechnet nach demselben Gesetz wie jedes andere. Der Unterschied
          liegt woanders: welche Einkünfte es überhaupt annimmt, was es kostet und ob du erst
          zahlst, wenn du weisst, was zurückkommt.
        </p>
        <p>
          Für dich zählt vor allem eine Zeile. Wenn du anlegst, brauchst du ein Programm, das
          Kapitalerträge kann. Alle {zahlwort(ANZAHL)} nehmen sie an.
        </p>
      </>
    }
    zeilen={STEUER_ZEILEN}
    anbieter={steuerAnzeige}
    kategorie="steuer"
    finanzMax={{}}
    ohneNummerEins
    filter={STEUER_FILTER}
    kennzahlen={[
      { zahl: ANZAHL, text: "Programme im Vergleich" },
      { zahl: KOSTENLOS, text: "davon kostenlos" },
      { zahl: ERST_BEI_ABGABE, text: "zahlen erst bei Abgabe" },
    ]}
    reihenfolge={<Reihenfolge />}
    stand="19.09.2026"
    standHinweis="Alle Preise beim Anbieter geprüft"
    quellenHinweis={`Alle Angaben stammen von den Seiten der Hersteller, geprüft am 19.09.2026, Steuerjahr 2025. Preise aus Vergleichsportalen haben wir bewusst nicht übernommen, sie widersprachen sich. Bei ${PARTNER_NAMEN} erhalten wir eine Vergütung, wenn du über unseren Link startest (Werbung). Die übrigen Programme sind keine Partner von uns.`}
    kriterienTitel="Worauf wir hier achten"
    kriterien={KRITERIEN}
    faq={FAQ}
    ratgeber={
      <BeschreibungsBlock
        abschnitte={[
          { id: "geldanlage-und-steuer", titel: "Was das mit deiner Geldanlage zu tun hat", inhalt: <GeldanlageText /> },
          { id: "kostenlose-programme", titel: "Zwei Programme kosten nichts", inhalt: <KostenlosText /> },
        ]}
        kriterienTitel="Worauf wir hier achten"
        kriterien={KRITERIEN}
        faq={FAQ}
      />
    }
    schluss="Diese Seite ist keine Steuerberatung. Wir vergleichen, was die Hersteller über ihre Steuerprogramme angeben, und prüfen das auf ihren Seiten nach. Welche Anlagen du abgeben musst und wie du sie ausfüllst, klärt im Zweifel ein Steuerberater oder ein Lohnsteuerhilfeverein. Preise und Leistungen können sich ändern."
  />
);

export default VergleichSteuersoftware;
