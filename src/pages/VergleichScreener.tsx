import { Link } from "react-router-dom";
import { VergleichsSeite } from "@/components/vergleich/VergleichsSeite";
import { BeschreibungsBlock } from "@/components/vergleich/BeschreibungsBlock";
import { RKurzGesagt, RListe, RTabelle, RText } from "@/components/vergleich/VergleichsRatgeber";
import { SCREENER_ZEILEN, SCREENER_FILTER } from "@/data/screenerVergleich";
import { screenerAnzeige } from "@/data/anzeige/screener";
import { zahlwort } from "@/data/anzahlen";
import { beitragName } from "@/data/wissenBeitraege";
import {
  SCREENER_REIHE,
  namenReihe,
  screenerJaNein,
  screenerMassstab,
  screenerPasstZuReihe,
  screenerWasPasst,
  screenerZaehl,
} from "@/data/zitierbarKryptoScreener";

/**
 * Vergleich der Apps, die einzelne Aktien auf Halal prüfen.
 *
 * Diese Seite hat eine Eigenheit, die keine andere Vergleichsseite hat: Sie
 * vergleicht Werkzeuge, die dieselbe Arbeit machen wie wir. Deshalb steht unter
 * der Tabelle offen, wofür man sie überhaupt braucht und wo unsere eigene Liste
 * aufhört. Wer nur die geprüften ETFs kaufen will, braucht keine App.
 *
 * SEO106: Der Beitragsplan schlug das Zielwort „zoya“ (720 Suchen) vorn vor. Zurückgenommen (Hauptsitzung SEO106, Frage an Elias): Regelbuch
 * seo-und-blog, Nie: „Keine Werbung für Krypto und Prüf-Apps“, und Zoya zahlt uns eine Vergütung; ein Markenname vorn im Title nur mit Elias' Wort.
 * Title und H1 wie vorher; die Meta nennt die vier Apps in der Reihenfolge der alten Meta und hebt keine hervor, 150 bis 160 Zeichen.
 */

/* VG23-02 (Elias 03.12.2026: „links das Inhaltsverzeichnis ist perfekt. Das kannst du überall machen … das Beispiel für alle anderen
   Vergleichsseiten“): der Text unter der Tabelle steht als Beschreibungsblock mit dem Verzeichnis links (`BeschreibungsBlock`), Wortlaut wie
   vorher im Kasten „Wozu“, Kriterien und Fragen darin wie bei Krypto und Edelmetallen. */
const BrauchstDuText = () => (
  <>
    <RText>
      Nur, wenn du einzelne Aktien kaufst. Wer über einen geprüften ETF anlegt, hat die Prüfung
      schon bezahlt: Der Indexanbieter macht sie, und ein Gremium bestätigt sie jedes Jahr. Welche
      das sind, steht in unserer{" "}
      <Link to="/halal-anlagen" className="font-semibold text-primary hover:underline">
        Anlagen-Datenbank
      </Link>
      . Eine Screening-App brauchst du in drei Fällen.
    </RText>
    <RListe
      punkte={[
        {
          titel: "Du kaufst einzelne Aktien",
          text: "Dann musst du jede selbst prüfen, und zwar nicht einmal, sondern laufend. Ein Unternehmen kann durch eine Übernahme oder neue Schulden aus der Zulässigkeit fallen.",
        },
        {
          titel: "Du hast schon ein Depot und weißt nicht, was drin ist",
          text: "Die meisten Apps lesen dein Depot ein und sagen dir je Position, woran es liegt. Das ist der ehrlichste Einstieg, auch wenn das Ergebnis unangenehm ausfällt.",
        },
        {
          titel: "Du musst reinigen",
          text: "Wenn ein Teil der Erträge aus unerlaubten Quellen stammt, ist dieser Anteil zu spenden. Ausrechnen kannst du das mit unserem Bereinigungsrechner oder mit einer App, die es je Aktie ausweist.",
        },
      ]}
    />
  </>
);

/**
 * SEO116 Hebel 6 (Vault data/seo/seo116/maximum-urteil.md): dieselben Bausteine wie bei Depot, Girokonto, ETF-Sparplan und Edelmetallen seit Release 1:
 * Tabelle der Apps mit der Spalte „Passt zu“, „Kurz gesagt“ mit je einer Zahl, Tabelle „Wenn du …, nimm …“. Alle Werte aus `screenerAnzeige` (Helfer in
 * `zitierbarKryptoScreener.ts`). Die Seite hat keine Nummer 1 (`ohneNummerEins`), darum kein „Vorn“ und in „Nimm“ alle Apps, die zur Lage passen. Keine Werbung
 * für Prüf-Apps (Regelbuch seo-und-blog, Nie): kein Link, nur Namen.
 */
const AnbieterTabelle = () => (
  <>
    <RText>Die {zahlwort(SCREENER_REIHE.length)} Apps im Vergleich, mit dem, was beim Prüfen einer Aktie zählt.</RText>
    <RTabelle
      unterschrift="Die Screening-Apps im Vergleich: Maßstab, Depot verbinden, Zakat Rechner und wozu sie passen"
      kopf={["App", "Maßstab", "Depot verbinden", "Zakat Rechner", "Passt zu"]}
      zeilen={SCREENER_REIHE.map((a, i) => [
        a.name,
        screenerMassstab(a),
        screenerJaNein(a, "depot"),
        screenerJaNein(a, "zakat"),
        screenerPasstZuReihe(SCREENER_REIHE)[i],
      ])}
    />
  </>
);

const kurzGesagt = () => {
  const z = screenerZaehl;
  return [
    { titel: "Maßstab", text: `${z.aaoifi} von ${z.alle} Apps prüfen nach AAOIFI, die vierte lässt dich unter fünf Regelwerken wählen.` },
    { titel: "Gremium", text: `Bei ${z.gremium} von ${z.alle} Apps ist das Prüfgremium mit Namen genannt.` },
    { titel: "Reinigung", text: `${z.reinigung} von ${z.alle} Apps rechnen den Betrag zum Reinigen aus.` },
    { titel: "Zakat", text: `${z.zakat} von ${z.alle} Apps haben einen Zakat Rechner.` },
    { titel: "Deutsche Aktien", text: `${z.deutsch} von ${z.alle} Apps führen Deutschland unter ihren Märkten, alle ${z.englisch} sind auf Englisch.` },
  ];
};

const WasPasstText = () => {
  const zeilen = screenerWasPasst();
  return (
    <>
      <RText>
        Welche App passt, hängt davon ab, was dir wichtig ist. Je Lage stehen hier alle Apps der Liste, die dazu passen.
      </RText>
      {zeilen.length > 0 && (
        <RTabelle
          unterschrift="Die Screening-Apps, die je Lage passen"
          kopf={["Wenn du …", "Nimm"]}
          zeilen={zeilen.map(({ wenn, apps }) => [wenn, namenReihe(apps)])}
        />
      )}
    </>
  );
};

const UrteileText = () => (
  <>
    <RText>
      Das ist der häufigste Schreckmoment: Eine App sagt halal, die andere nicht. Meistens liegt es
      nicht an einem Fehler, sondern am Maßstab. Geprüft wird immer zweistufig, und beide Stufen
      sind auslegbar.
    </RText>
    <RListe
      punkte={[
        {
          titel: "Das Geschäft",
          text: "Verdient das Unternehmen an Zinsen, Alkohol, Glücksspiel, Schweinefleisch, Waffen oder Erwachsenenfilmen? Darüber sind sich fast alle einig, nur nicht über die erlaubte Restschwelle.",
        },
        {
          titel: "Die Bilanz",
          text: "Wie hoch dürfen verzinste Schulden und Zinserträge sein, und woran werden sie gemessen? AAOIFI nimmt den Marktwert, andere Regelwerke den Gesamtwert der Bilanz. Dasselbe Unternehmen fällt damit mal über, mal unter die Grenze.",
        },
        {
          titel: "Der Zeitpunkt",
          text: "Die Zahlen stammen aus dem letzten Geschäftsbericht. Wer quartalsweise aktualisiert, urteilt früher anders als wer jährlich aktualisiert.",
        },
      ]}
    />
    <RText>
      Die drei Grenzwerte, um die es geht, stehen im Beitrag{" "}
      <Link to="/blog/sind-aktien-haram" className="font-semibold text-primary hover:underline">
        {beitragName("/blog/sind-aktien-haram")}
      </Link>
      , und wie man den zu spendenden Anteil ausrechnet, zeigt der{" "}
      <Link to="/bereinigungsrechner" className="font-semibold text-primary hover:underline">
        Bereinigungsrechner
      </Link>
      . Wer die Regel kennt, braucht keine App mehr für jede einzelne Aktie.
    </RText>
  </>
);

const Reihenfolge = () => (
  <section className="mt-4 rounded-lg border border-border px-4 py-3 lg:mt-10 lg:px-6 lg:py-5">
    <p className="text-[14px] leading-snug text-muted-foreground lg:hidden">
      Sortiert nach Nachvollziehbarkeit und Nutzen, je zur Hälfte.
    </p>
    <p className="hidden text-[16px] font-bold text-foreground lg:block">
      Sortiert nach Nachvollziehbarkeit und Nutzen
    </p>
    <p className="mt-1 hidden text-[15px] leading-[24px] text-muted-foreground lg:block">
      Beides zählt je zur Hälfte. Nachvollziehbar heißt: Prüfgremium mit Namen, Zahlen hinter dem
      Urteil und Reinigungsbetrag. Zum Nutzen zählen die kostenlose Fassung, ETFs und Fonds, das
      Verbinden des Depots und der Zakat Rechner.
    </p>
  </section>
);

const KRITERIEN = [
  {
    titel: "Maßstab",
    text: "Nach welchem Regelwerk wird geprüft? AAOIFI, Dow Jones, MSCI, S&P und FTSE rechnen Schulden und Zinserträge unterschiedlich, deshalb kann dieselbe Aktie unterschiedlich ausfallen.",
  },
  {
    titel: "Prüfgremium namentlich",
    text: "Stehen die Gelehrten mit Namen hinter dem Urteil, oder heißt es nur, es gebe Berater? Ein Urteil ohne Absender lässt sich nicht nachprüfen.",
  },
  {
    titel: "Zahlen hinter dem Urteil",
    text: "Zeigt die App die Kennzahlen, aus denen das Ergebnis folgt? Sonst musst du glauben statt prüfen, und du merkst nicht, wenn eine Aktie knapp an einer Grenze liegt.",
  },
  {
    titel: "Reinigungsbetrag",
    text: "Rechnet die App aus, welchen Anteil deiner Erträge du spenden musst? Das ist der Teil, den die meisten vergessen, obwohl er zur Prüfung dazugehört.",
  },
];

const FAQ = [
  {
    frage: "Welche Screening-App ist die beste?",
    antwort:
      "Das hängt davon ab, was du brauchst. Wer nur wissen will, ob eine bestimmte Aktie halal ist, kommt mit den kostenlosen Fassungen weit. Wer sein Depot laufend überwachen und reinigen will, braucht ein Bezahlmodell. Wer wissen will, wie stark das Urteil vom Maßstab abhängt, ist bei einer App richtig, die mehrere Regelwerke nebeneinander zeigt.",
  },
  {
    frage: "Warum sagt eine App halal und die andere nicht?",
    antwort:
      "Weil sie nach unterschiedlichen Regelwerken rechnen. Die Frage, ab wann verzinste Schulden zu viel sind und woran man sie misst, wird verschieden beantwortet. AAOIFI misst am Marktwert, andere am Gesamtwert der Bilanz. Bei Unternehmen nahe der Grenze kippt das Ergebnis.",
  },
  {
    frage: "Gibt es eine Screening-App auf Deutsch?",
    antwort:
      "Nach unserem Stand keine. Alle vier Apps im Vergleich sind auf Englisch. Zwei kommen aus den USA, eine aus Indien, eine aus Europa. Die Begriffe, die du dafür brauchst, erklären wir in unseren Beiträgen auf Deutsch.",
  },
  {
    frage: "Findet eine solche App auch deutsche Aktien?",
    antwort:
      "Ja, aber nicht überall gleich gut. Musaffa weist für Deutschland 997 geprüfte Aktien aus, davon 231 halal. Zoya führt Deutschland unter seinen Märkten, am vollständigsten sind dort die USA. Wer deutsche Nebenwerte kauft, sollte vor dem Abo prüfen, ob sein Titel überhaupt drin ist.",
  },
  {
    frage: "Brauche ich eine App, wenn ich nur ETFs kaufe?",
    antwort:
      "Nein. Bei einem geprüften ETF hat der Indexanbieter die Arbeit schon gemacht, und ein Gremium bestätigt sie jährlich. Welche Produkte einen Nachweis haben und von wem, steht in unserer Anlagen-Datenbank.",
  },
  {
    frage: "Ersetzt eine App den Gelehrten?",
    antwort:
      "Nein. Eine App wendet ein Regelwerk auf Zahlen an. Sie entscheidet nicht, welches Regelwerk für dich gilt, und sie kennt deinen Fall nicht. Bei Zweifeln bleibt der Weg zum Gelehrten deines Vertrauens.",
  },
];

/**
 * B15 Paket 1 (S/umstellen.tsv Z. 26): weg vom Markennamen auf „halal aktien check“, ohne Zoya im Titel. Der Plan schreibt „drei Apps“, die Daten
 * führen so viele Apps, wie screenerAnzeige zählt (Musaffa, Zoya, Islamicly, Finispia): die Zahl kommt aus den Daten.
 */
/* SEO112 (Prüfer B 24): „halal check“ (880 Suchen, KD 7) gehört dieser Seite, „halal aktien“ der Seite /blog/halal-aktien; darum „Halal Check für Aktien“ statt „Halal Aktien Check“. */
export const SCREENER_TITEL = `Halal Check für Aktien: ${zahlwort(screenerAnzeige.length)} Apps im Vergleich`;
/** Title-Tag (SEO117 R2 P6): beginnt mit dem Zielwort „halal check“ (880 Suchen, KD 7, SEO112 Prüfer B 24, neuer als titel.tsv 05.12.; Test vergleichTitelZielwort), danach „Aktien prüfen“ aus titel.tsv, unterscheidet sich von der H1 (SCREENER_TITEL), unter 60 Zeichen. */
export const SCREENER_TITLE_TAG = `Halal Check: Aktien prüfen mit ${zahlwort(screenerAnzeige.length)} Apps im Vergleich`;

const VergleichScreener = () => (
  <VergleichsSeite
    pfad="/vergleich/screening-apps"
    brotkrumen="Screening-Apps"
    titel={SCREENER_TITEL}
    untertitel={`${zahlwort(screenerAnzeige.length, true)} Werkzeuge, die dir sagen, ob eine Aktie halal ist, und worin sie sich unterscheiden`}
    seoTitel={SCREENER_TITLE_TAG}
    /* K-Korr4 (Prüfung 5, S10): höchstens zwei Sätze je Beschreibung (CLAUDE.md, Sprache Regel 1), Inhalt gleich. */
    seoText="Halal Check für Aktien: Musaffa, Zoya, Islamicly und Finispia im Vergleich, mit Maßstab, Prüfgremium, deutschen Aktien und Preis je App. So prüfst du Aktien."
    einheit="Apps"
    reihenfolge={<Reihenfolge />}
    einleitung={
      <>
        <p>
          Eine Screening-App beantwortet eine Frage: Ist diese Aktie halal? Sie prüft dafür das
          Geschäft des Unternehmens und seine Bilanz, und sie tut das nach einem Regelwerk, das sie
          sich nicht selbst ausgedacht hat.
        </p>
        <p>
          Genau darin liegt der Unterschied zwischen den Apps. Nicht in der Oberfläche, sondern in
          der Frage, nach welchem Maßstab geurteilt wird, wer diesen Maßstab verantwortet und ob du
          die Zahlen hinter dem Urteil siehst. Dazu kommt für uns eine Frage, die in keiner
          internationalen Übersicht steht: Findet die App überhaupt deutsche Aktien?
        </p>
      </>
    }
    weiterlesen={[
      { to: "/blog/sind-aktien-haram", name: beitragName("/blog/sind-aktien-haram"), text: "Die Grenzwerte hinter dem Urteil einer App." },
      { to: "/blog/ertraege-reinigen", name: beitragName("/blog/ertraege-reinigen"), text: "Was mit dem unreinen Anteil der Dividende geschieht." },
    ]}
    zeilen={SCREENER_ZEILEN}
    anbieter={screenerAnzeige}
    kategorie="screener"
    finanzMax={{}}
    ohneNummerEins
    filter={SCREENER_FILTER}
    stand="16.09.2026"
    standHinweis="Alle Angaben beim Anbieter geprüft"
    aktualisiert="08.12.2026"
    quellenHinweis="Alle Angaben stammen von den Seiten der Anbieter und aus dem App Store, geprüft zwischen dem 16.09. und dem 21.10.2026. Bei Zoya erhalten wir eine Vergütung, wenn du über unseren Link startest (Werbung). Die übrigen Apps sind keine Partner von uns, und keine bezahlt für die Aufnahme."
    kriterien={KRITERIEN}
    faq={FAQ}
    ratgeber={
      <BeschreibungsBlock
        abschnitte={[
          {
            id: "brauchst-du-eine-app",
            titel: "Brauchst du so eine App?",
            ueberschrift: "Brauchst du so eine App überhaupt?",
            inhalt: (
              <>
                <BrauchstDuText />
                <AnbieterTabelle />
                <RKurzGesagt punkte={kurzGesagt()} />
              </>
            ),
          },
          { id: "verschiedene-urteile", titel: "Warum zwei Apps verschiedene Urteile fällen", inhalt: <UrteileText /> },
          { id: "welche-app-passt", titel: "Welche App passt?", ueberschrift: "Welche Screening-App passt zu dir?", inhalt: <WasPasstText /> },
        ]}
        kriterienTitel="Worauf wir bei Halal achten"
        kriterien={KRITERIEN}
        faq={FAQ}
      />
    }
    schluss="Diese Seite ist keine Anlageberatung und keine Empfehlung für eine bestimmte App. Die Urteile der Apps sind Ergebnisse eines Regelwerks, keine Fatwa. Angaben zu Preisen und Umfang stammen von den Anbietern und können sich ändern."
  />
);

export default VergleichScreener;
