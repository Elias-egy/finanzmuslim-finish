import { Link } from "react-router-dom";
import { VergleichsSeite } from "@/components/vergleich/VergleichsSeite";
import { KRYPTO_ZEILEN, KRYPTO_FILTER, KRYPTO_FINANZ_MAX } from "@/data/kryptoVergleich";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { juengsterStand } from "@/lib/juengsterStand";
import { BeschreibungsBlock } from "@/components/vergleich/BeschreibungsBlock";
import { RListe, RText } from "@/components/vergleich/VergleichsRatgeber";
import { UPDATE_MONAT } from "@/data/vergleichUpdate";

/**
 * Krypto-Vergleich.
 *
 * Bis zum 16.09.2026 stand hier eine Zeile "Halal-Coins: 4 von 4". Sie ist raus,
 * und zwar aus einem inhaltlichen Grund (Elias): Fast jede Börse führt Bitcoin,
 * Ether, XRP und Chainlink, die Zahl trennt also nichts. Und sie erweckt den
 * Eindruck, es gäbe genau vier zulässige Münzen, was nicht stimmt. Die richtige
 * Frage ist nicht, wie viele Münzen einer Liste ein Anbieter führt, sondern ob
 * du dort echte Coins bekommst, ob du sie herausbekommst und ob du das Konto
 * ohne Zins nutzen kannst. Welche Arten von Krypto ausfallen, ist eine Frage an
 * die Münze, nicht an die Börse; sie steht unter der Tabelle und ausführlich im
 * Beitrag "Ist Bitcoin halal?".
 */

/* SEO93-04 (Elias 01.12.2026): Was früher als freier Abschnitt unter der Tabelle stand, steht jetzt im Beschreibungsblock wie bei Finanzfluss,
   mit Inhaltsverzeichnis. Text unverändert. */
const ARTEN = [
  {
    titel: "Token, die einen verbotenen Zweck finanzieren",
    text: "Gehört der Token zu einer Zins-, Wett- oder Glücksspielplattform, ändert die Technik daran nichts. Du finanzierst das Geschäft, das dahintersteht.",
  },
  {
    titel: "Token, deren Ertrag ein Zinsversprechen ist",
    text: "Wenn dir jemand zusagt, aus hundert Einheiten würden in einem Jahr hundertfünf, ist das ein Zins. Lending, feste Erträge und garantiertes Staking fallen darunter, egal wie sie heißen.",
  },
  {
    titel: "Münzen ohne Zweck",
    text: "Ein Token ohne Projekt und ohne Nutzen. Der Preis hängt allein daran, ob nach dir noch jemand kauft. Darüber sind sich Gelehrte weitgehend einig.",
  },
  {
    titel: "Hebel, Futures und CFDs auf Krypto",
    text: "Wer mit geliehenem Geld auf eine Kursrichtung wettet, hat die Diskussion über die Münze längst verlassen. Das ist ein verzinstes Darlehen und eine Wette in einem.",
  },
  {
    titel: "Zertifikate auf den Kurs statt echter Coins",
    text: "ETP, ETN und Zertifikate bilden den Preis nach. Der Coin gehört dir nie, du hast eine Forderung gegen den Herausgeber. In der Tabelle steht das in der Zeile „Echte Coins statt Zertifikat“.",
  },
];

const ArtenText = () => (
  <>
    <RText>
      Die Frage ist nicht, wie viele Münzen einer Liste eine Börse führt. Fast alle führen dieselben
      großen Münzen. Die Frage ist, was du dort kaufst. Ausgeschlossen ist nicht eine bestimmte
      Anzahl, sondern eine Art.
    </RText>
    <RListe punkte={ARTEN} />
    <RText>
      Umgekehrt heißt das: Eine Münze mit einem echten Nutzen, ohne festen Ertrag und ohne
      verbotenes Geschäft dahinter ist nicht deshalb ausgeschlossen, weil sie bei uns nicht steht.
      Wir führen in der{" "}
      <Link to="/halal-anlagen" className="font-semibold text-primary hover:underline">
        Anlagen-Datenbank
      </Link>{" "}
      nur Münzen, zu denen ein Gutachten einer Prüfstelle vorliegt, das wir selbst gelesen haben.
      Die Datenbank ist keine Liste aller zulässigen Münzen. Die Begründungen im Einzelnen stehen
      in{" "}
      <Link to="/blog/ist-bitcoin-halal" className="font-semibold text-primary hover:underline">
        Ist Bitcoin halal?
      </Link>
      .
    </RText>
  </>
);

/**
 * SEO93-04 (Elias 01.12.2026, „wie bei Finanzfluss“): H1 „<Name>-Vergleich 2026“, darunter die Unterzeile mit dem Monat des Updates. Title ohne
 * Doppelpunkt (Regelbuch seo-und-blog, Nie: „Titel nie mit Doppelpunkt“). Kein SEO-Ausbau und keine Krypto-Werbung (h4-chance-je-seite: Chance nein;
 * Regelbuch seo-und-blog, Nie: keine Werbung für Krypto), darum kein Kasten der Nummer 1 im Beschreibungsblock.
 */
const SEO_TITEL = "Krypto Börsen Vergleich 2026 für Muslime | finanzmuslim";

const KRITERIEN = [
  {
    titel: "Ohne Zinsen nutzbar",
    text: "Bleiben Guthaben und Coins ohne Zins, Earn oder Lending, oder lässt sich das abschalten? Geht das nicht, gibt es keine Note.",
  },
  {
    titel: "Echte Coins statt Zertifikat",
    text: "Kaufst du die Münze selbst, oder nur ein Wertpapier auf ihren Kurs? Bei einem ETP oder Zertifikat gehört dir nie ein Coin, sondern eine Forderung gegen den Herausgeber.",
  },
  {
    titel: "Auszahlung auf eigene Wallet",
    text: "Kannst du deine Coins auf eine Wallet übertragen, die nur dir gehört?",
  },
  {
    titel: "Bezahlmodell ohne Zinsbindung",
    text: "Verlangt die kostenpflichtige Stufe gebundene Token, oder rechnet sie sich über Zinsen auf dein Guthaben? Solche Modelle empfehlen wir nicht, auch dann nicht, wenn das Grundkonto sauber ist.",
  },
];

const FAQ = [
  {
    frage: "Ist Krypto halal?",
    antwort:
      "Darüber sind Gelehrte unterschiedlicher Auffassung. Viele halten Münzen mit echtem Nutzen für zulässig, solange keine Zinsen, kein Hebel und kein Glücksspiel im Spiel sind. Ausgeschlossen sind Token mit verbotenem Zweck, Token mit festem Ertragsversprechen und Münzen ohne jeden Nutzen. Eine verbindliche Antwort gibt dir ein Gelehrter deines Vertrauens.",
  },
  {
    frage: "Warum zählt ihr nicht, wie viele Halal-Coins eine Börse hat?",
    antwort:
      "Weil die Zahl nichts trennt. Fast jede Börse führt Bitcoin, Ether, XRP und Chainlink, und es gibt weit mehr Münzen, die nach denselben Maßstäben zulässig wären. Eine Zahl wie vier von vier würde den Eindruck erwecken, es gäbe genau vier erlaubte Münzen. Wir prüfen stattdessen, ob du dort echte Coins bekommst.",
  },
  {
    frage: "Was heißt Auszahlung auf die eigene Wallet?",
    antwort:
      "Du überträgst deine Coins von der Börse auf eine Wallet, deren Schlüssel nur du hast. Damit gehört dir der Coin tatsächlich, und nicht nur ein Anspruch gegenüber der Börse. Manche Anbieter im Vergleich lassen das nicht zu, sie halten die Coins für dich in Verwahrung.",
  },
  {
    frage: "Warum ist ein Anbieter mit rotem Bezahlmodell nie die Nummer 1?",
    antwort:
      "Weil sein kostenpflichtiges Modell am Zins hängt: Es verlangt gebundene Token oder es rechnet sich über die Verzinsung deines Guthabens. Solche Anbieter stehen bei uns nie auf Platz 1, auch wenn wir daran verdienen könnten. Kaufen kannst du dort trotzdem zinsfrei, deshalb stehen sie in der Liste.",
  },
  {
    frage: "Wie entsteht die Reihenfolge?",
    antwort:
      "Halal-Merkmale und Kosten zählen je zur Hälfte zur Note. Jedes Halal-Merkmal belegen wir beim Anbieter, eine Partnerschaft ändert keine Note. Haben mehrere Börsen gleich viele Sterne, steht zuerst, was du über unseren Link eröffnen kannst. Danach entscheidet die Note.",
  },
  {
    frage: "Was ist mit Krypto-ETPs, etwa bei Scalable Capital?",
    antwort:
      "Ein ETP bildet den Kurs ab, du kaufst ein Wertpapier und keinen Coin. Wer den Coin selbst besitzen will, findet dort nicht, was er sucht. Das steht in der Zeile „Echte Coins statt Zertifikat“ und ist unabhängig davon, wie gut der Anbieter sonst ist.",
  },
];

const VergleichKrypto = () => (
  <VergleichsSeite
    pfad="/vergleich/krypto"
    brotkrumen="Krypto-Vergleich"
    titel="Krypto-Börsen-Vergleich 2026"
    untertitel={`Die besten Krypto-Börsen für Muslime ${UPDATE_MONAT}`}
    seoTitel={SEO_TITEL}
    seoText={`Krypto Börsen Vergleich 2026 für Muslime: ${kryptoAnzeige.length} Angebote ohne Zinsen nutzbar, mit echten Coins, Auszahlung auf die eigene Wallet und den Kosten je Kauf in Euro.`}
    einheit="Börsen"
    einleitung={
      <>
        <p>
          Eine Krypto-Börse ist der Ort, an dem du Bitcoin und andere Coins kaufst. Viele bieten
          daneben Hebel, Futures und Zinsprodukte an.
        </p>
        <p>
          Das zählt hier nicht gegen eine Börse. Wir prüfen, ob du ab dem ersten Tag zinsfrei
          kaufst, ob du echte Coins bekommst statt eines Zertifikats auf den Kurs und ob du sie auf
          deine eigene Wallet holen kannst. Dazu kommt eine vierte Frage: Hängt das
          kostenpflichtige Modell des Anbieters am Zins?
        </p>
      </>
    }
    zeilen={KRYPTO_ZEILEN}
    anbieter={kryptoAnzeige}
    sortiertNach="Sortiert nach unserer Note: Halal-Merkmale und Kosten zählen je zur Hälfte."
    kategorie="krypto"
    finanzMax={KRYPTO_FINANZ_MAX}
    filter={KRYPTO_FILTER}
    stand={juengsterStand(kryptoAnzeige, "16.09.2026")}
    standHinweis="Halal-Merkmale geprüft, Konditionen vom 14.09.2026"
    quellenHinweis="Kosten und Konditionen: Finanzfluss-Vergleich (Daten: Biallo), Stand 14.09.2026. Halal-Merkmale: beim Anbieter geprüft."
    kriterien={KRITERIEN}
    faq={FAQ}
    ratgeber={
      <BeschreibungsBlock
        abschnitte={[{ id: "krypto-arten", titel: "Welche Arten von Krypto ausfallen", inhalt: <ArtenText /> }]}
        kriterienTitel="So vergleichen wir die Krypto-Börsen"
        kriterien={KRITERIEN}
        faq={FAQ}
      />
    }
    weiterlesen={[
      { to: "/blog/ist-bitcoin-halal", name: "Ist Bitcoin halal?", text: "Die drei Kategorien und der echte Streitpunkt." },
      { to: "/blog/zakat-auf-aktien-etf-krypto", name: "Zakat auf Aktien und ETFs", text: "Was von Depot und Krypto in die Zakat-Rechnung geht." },
      { to: "/halal-anlagen", name: "Halal-Anlagen-Datenbank", text: "Jede Anlage mit ISIN, Kosten und dem Nachweis der Prüfstelle." },
    ]}
    schluss="Diese Seite ist keine Anlageberatung und keine Empfehlung für eine bestimmte Börse. Kryptowährungen schwanken stark, ein Totalverlust ist möglich."
  />
);

export default VergleichKrypto;
