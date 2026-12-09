import { Link } from "react-router-dom";
import { VergleichsSeite } from "@/components/vergleich/VergleichsSeite";
import { KRYPTO_ZEILEN, KRYPTO_FILTER, KRYPTO_FINANZ_MAX } from "@/data/kryptoVergleich";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { juengsterStand } from "@/lib/juengsterStand";
import { BeschreibungsBlock } from "@/components/vergleich/BeschreibungsBlock";
import { RH3, RKurzGesagt, RListe, RTabelle, RText } from "@/components/vergleich/VergleichsRatgeber";
import { UPDATE_MONAT } from "@/data/vergleichUpdate";
import { UNABHAENGIG_SATZ } from "@/data/reihenfolgeText";
import { beitragName } from "@/data/wissenBeitraege";
import { zahlwort } from "@/data/anzahlen";
import { KRYPTO_REIHE, KRYPTO_VORN, euroKurz, kryptoName, kryptoPasstZuReihe, kryptoWasPasst } from "@/data/zitierbarKryptoScreener";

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
        {beitragName("/blog/ist-bitcoin-halal")}
      </Link>
      .
    </RText>
    {/* SEO117 Runde 3 (wettbewerb-runde3.md, halal krypto Punkt 4): „Halal Krypto kaufen“ mit Link auf die Coin-Tabelle; kein Urteil, nur wer geprüft hat. */}
    <RText>
      Willst du Halal Krypto kaufen, schau zuerst, welche Coins eine Shariah-Prüfung haben:{" "}
      <Link to="/blog/ist-bitcoin-halal#welche-coins-sind-geprueft" className="font-semibold text-primary hover:underline">
        Welche Coins sind geprüft?
      </Link>
    </RText>
  </>
);

/* ------------------------------------------------------------------------------------------------------------------------------------
 * H9 (01.12.2026), Elias VG19-01: „guck auch nochmal den Blogbeitrag darunter von Finanzfluss an … Da gibt es auch da ist so viel“. Neue Abschnitte:
 * Was ist eine Krypto-Börse?, Börse, Broker oder App?, Wie sicher sind deine Coins?, Kosten beim Krypto-Kauf. Keine Werbung, kein Kasten der
 * Nummer 1, kein Partnerlink (Regelbuch seo-und-blog, Nie: keine Werbung für Krypto), kein Gelehrten-Hinweis (Regelbuch woerter-und-ton, Nie).
 * „schwankt am stärksten … freiwillig und mit Vorsicht“ nach Elias (woerter-und-ton, Gilt, 28.10.). Zahlen aus `kryptoAnzeige`.
 * ------------------------------------------------------------------------------------------------------------------------------------ */
const N = kryptoAnzeige.length;
const zaehl = (pruef: (a: (typeof kryptoAnzeige)[number]) => boolean) => kryptoAnzeige.filter(pruef).length;
const w = (a: (typeof kryptoAnzeige)[number], k: string) => String(a.werte[k] ?? "");
const ECHTE_COINS = zaehl((a) => a.werte.echteCoins === "gut");
const EIGENE_WALLET = zaehl((a) => a.werte.eigeneWallet === "gut");
const MIT_BROKERN = ["Trade Republic", "Scalable Capital"].every((n) => kryptoAnzeige.some((a) => a.name === n));
const MICA = zaehl((a) => w(a, "regulierung").startsWith("MiCA-Lizenz"));
const TOTP = zaehl((a) => w(a, "sicherheit").includes("TOTP"));
const KOSTEN_SICHTBAR = zaehl((a) => w(a, "transparenteKosten") === "ja");
const MIT_SPARPLAN = zaehl((a) => a.werte.sparplan === true);
const NUR_EIN_COIN = zaehl((a) => w(a, "anzahlCoins") === "1");
const euro = (s: string) => {
  const m = /(\d+(?:,\d+)?)\s?€/.exec(s);
  return m ? Number(m[1].replace(",", ".")) : null;
};
const alsEuro = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
const spanne = (k: string) => {
  const v = kryptoAnzeige.map((a) => euro(w(a, k))).filter((x): x is number => x !== null);
  return v.length ? { von: alsEuro(Math.min(...v)), bis: alsEuro(Math.max(...v)) } : null;
};
const KOSTEN_500 = spanne("gesamtkosten");
const AUSZAHLUNG = spanne("auszahlungBitcoin");
const MEISTE_COINS = Math.max(0, ...kryptoAnzeige.map((a) => Number(/^(\d+)/.exec(w(a, "anzahlCoins"))?.[1] ?? 0)));

const BoerseText = () => (
  <>
    <RText>
      Auf einer Krypto-Börse treffen sich Käufer und Verkäufer von Coins. Du zahlst Euro ein und kaufst dafür Bitcoin, Ether
      oder andere Münzen.
    </RText>
    <RText>
      Daneben gibt es Anbieter, die dir Coins direkt verkaufen, statt dich mit anderen Käufern zusammenzubringen. In der App
      sieht das für dich fast gleich aus.
    </RText>
    <RText>
      In unserem Krypto-Börsen-Vergleich stehen {N} Angebote. Bei {ECHTE_COINS} davon kaufst du echte Coins statt eines Zertifikats auf den
      Kurs.
    </RText>
    <RText>Krypto schwankt am stärksten. Darum kaufst du sie nur freiwillig und mit Vorsicht.</RText>
  </>
);

const ArtText = () => (
  <>
    <RText>Krypto kaufst du heute an drei Arten von Orten. Sie unterscheiden sich bei Auswahl und Bedienung.</RText>
    <RH3 id="krypto-boerse">Krypto-Börse</RH3>
    <RText>
      Eine reine Krypto-Börse hat die größte Auswahl, in unserem Vergleich bis zu {MEISTE_COINS} Coins und mehr. Für
      Einsteiger wirkt die Oberfläche dafür oft unübersichtlich.
    </RText>
    <RH3 id="broker-mit-krypto">Broker mit Krypto</RH3>
    <RText>
      Manche Broker bieten Krypto neben Aktien und ETFs an. Dann hast du alles in einer App. Schau dort genau hin, ob du
      echte Coins bekommst oder nur ein Wertpapier auf den Kurs.
    </RText>
    {/* SEO117 Runde 2, P13: „krypto broker vergleich“ (Semrush-Checker /vergleich/krypto). Namen nur, wenn beide in den Daten stehen. */}
    {MIT_BROKERN && (
      <RText>Darum stehen in unserem Krypto-Broker-Vergleich auch Broker wie Trade Republic und Scalable Capital.</RText>
    )}
    <RH3 id="krypto-app">Krypto-App</RH3>
    <RText>
      Manche Apps beschränken sich auf wenige Coins. {NUR_EIN_COIN > 0 && `${NUR_EIN_COIN} Angebote in unserem Vergleich führen nur einen einzigen Coin. `}
      Sie sind einfach zu bedienen und oft für Sparpläne gemacht.
    </RText>
  </>
);

/* Quellen, gelesen 01.12.2026: Einlagensicherung gilt für Guthaben auf Konten, https://www.gesetze-im-internet.de/einsig/__2.html (§ 2 Abs. 3
   EinSiG); MiCA, Verordnung (EU) 2023/1114, https://eur-lex.europa.eu/eli/reg/2023/1114/oj (Zulassung von Krypto-Dienstleistern durch eine
   Behörde eines EU-Landes). Zahlen aus den Zeilen „Auszahlung auf eigene Wallet“, „Regulierung“, „Sicherheitsfeatures“. */
const SicherText = () => (
  <>
    <RText>
      Kaufst du bei einer Börse, verwahrt sie deine Coins für dich. Das ist bequem, aber du vertraust ihr dein Geld an.
    </RText>
    <RText>
      Mehr Kontrolle hast du mit einer eigenen Wallet, etwa einer Hardware-Wallet. Den Schlüssel dazu hast nur du. Verlierst du ihn, kommst du an deine
      Coins nicht mehr heran.
    </RText>
    {/* SEO117 Runde 2, P13: Semrush-Checker „not your keys not your coins“. Inhalt wie die Frage „Was heißt Auszahlung auf die eigene Wallet?“. */}
    <RText>
      Unter Krypto-Anlegern heißt das „Not your keys, not your coins“: Ohne eigenen Schlüssel hast du nur einen Anspruch gegen die Börse.
    </RText>
    <RText>
      Bei {EIGENE_WALLET} der {N} Angebote kannst du deine Coins auf eine eigene Wallet übertragen.
    </RText>
    <RText>
      Eine Zulassung nach der MiCA-Verordnung der EU haben {MICA} Anbieter. Damit steht der Anbieter unter der Aufsicht einer
      Behörde in der EU.
    </RText>
    <RText>
      Die gesetzliche Einlagensicherung bis 100.000 € gilt für Euro-Guthaben auf dem Konto einer Bank, nicht für Coins. Fällt
      der Kurs, schützt dich keine Behörde.
    </RText>
    <RText>
      Schütze dein Konto mit Zwei-Faktor-Authentifizierung (2FA), also einer Bestätigung per App. Bei {TOTP} Angeboten geht das mit einer Authenticator-App, das ist
      sicherer als ein Code per SMS.
    </RText>
  </>
);

const KostenText = () => (
  <>
    {KOSTEN_500 && (
      <RText>
        Ein Kauf über 500 € kostet in unserem Vergleich zwischen {KOSTEN_500.von} und {KOSTEN_500.bis}. Der Unterschied
        zwischen zwei Anbietern ist also groß.
      </RText>
    )}
    <RText>
      Dazu zählen Gebühren und der Spread, also der Unterschied zwischen Kauf- und Verkaufskurs. Bei manchen Apps steckt der
      größte Teil der Kosten im Spread.
    </RText>
    {/* SEO117 Runde 9 (Semrush On Page SEO Checker: „limit order“, „taker gebühr“): wie eine Börse mit Orderbuch abrechnet, ohne Anbieter. */}
    <RText>
      An Börsen mit Orderbuch legst du mit einer Limit-Order deinen Preis selbst fest. Die Gebühr heißt dort oft Maker- oder Taker-Gebühr: Wartet deine Order
      im Orderbuch, zahlst du die Maker-Gebühr. Wird sie sofort ausgeführt, zahlst du die Taker-Gebühr.
    </RText>
    <RText>
      Nur bei {KOSTEN_SICHTBAR} der {N} Angebote siehst du die Kosten schon vor der Anmeldung.
    </RText>
    {AUSZAHLUNG && (
      <RText>
        Willst du Bitcoin auf deine eigene Wallet holen, kostet das je nach Anbieter zwischen {AUSZAHLUNG.von} und{" "}
        {AUSZAHLUNG.bis}.
      </RText>
    )}
    <RText>Einen Sparplan auf Krypto bieten {MIT_SPARPLAN} der {N} Angebote.</RText>
  </>
);

/**
 * SEO116 Hebel 6 (Vault data/seo/seo116/maximum-urteil.md): dieselben Bausteine wie bei Depot, Girokonto, ETF-Sparplan und Edelmetallen seit Release 1:
 * Tabelle der fünf Börsen vorn mit der Spalte „Passt zu“, „Kurz gesagt“ mit je einer Zahl, Tabelle „Wenn du …, nimm …“. Alle Werte aus den Daten der
 * Seite (`kryptoAnzeige`, Helfer in `zitierbarKryptoScreener.ts`). Keine Werbung für Krypto (Regelbuch seo-und-blog, Nie): kein Partnerlink, kein Aufruf,
 * nur Namen im Text.
 */
const AnbieterTabelle = () => (
  <>
    <RText>Die {zahlwort(KRYPTO_VORN.length)} Börsen vorn im Vergleich, mit dem, was beim Krypto-Kauf zählt.</RText>
    <RTabelle
      unterschrift="Die Krypto-Börsen vorn im Vergleich: echte Coins, Auszahlung auf die eigene Wallet, Kosten je 500 €"
      kopf={["Börse", "Echte Coins", "Eigene Wallet", "Kosten je 500 €", "Passt zu"]}
      zeilen={KRYPTO_VORN.map((a, i) => [
        kryptoName(a),
        a.werte.echteCoins === "gut" ? "ja" : "nein",
        a.werte.eigeneWallet === "gut" ? "ja" : "nein",
        euroKurz(w(a, "gesamtkosten")),
        kryptoPasstZuReihe(KRYPTO_VORN)[i],
      ])}
    />
  </>
);

const kurzGesagt = () => {
  const s = KRYPTO_REIHE[0];
  const gruende = s
    ? [s.werte.zinsfreiAbStart === "gut" ? "ohne Zinsen nutzbar" : "", s.werte.echteCoins === "gut" ? "echte Coins" : "", s.werte.eigeneWallet === "gut" ? "Auszahlung auf die eigene Wallet" : ""].filter(Boolean)
    : [];
  return [
    ...(s ? [{ titel: "Vorn", text: `${kryptoName(s)}.${gruende.length ? ` ${gruende.join(", ").replace(/^./, (c) => c.toUpperCase())}.` : ""}` }] : []),
    { titel: "Echte Coins", text: `Bei ${ECHTE_COINS} von ${N} Angeboten kaufst du echte Coins statt eines Zertifikats.` },
    { titel: "Eigene Wallet", text: `Bei ${EIGENE_WALLET} von ${N} Angeboten kannst du deine Coins auf eine eigene Wallet übertragen.` },
    ...(KOSTEN_500 ? [{ titel: "Kosten", text: `Ein Kauf über 500 € kostet zwischen ${KOSTEN_500.von} und ${KOSTEN_500.bis}.` }] : []),
    { titel: "Zulassung", text: `${MICA} von ${N} Angeboten haben eine Zulassung nach der MiCA-Verordnung der EU.` },
  ];
};

const WasPasstText = () => {
  const zeilen = kryptoWasPasst();
  return (
    <>
      <RText>
        Welche Börse passt, hängt davon ab, was dir wichtig ist. Je Lage steht hier die erste Börse der Liste, die ab Start ohne Zinsen läuft, echte Coins verkauft
        und kein zinsgebundenes Bezahlmodell hat, dazu passt und in keiner Zeile darüber steht.
      </RText>
      {zeilen.length > 0 && (
        <RTabelle
          unterschrift="Die Krypto-Börse ohne Zinsen ab Start, die je Lage vorn liegt, mit den Kosten je 500 €"
          kopf={["Wenn du …", "Nimm", "Kosten je 500 €"]}
          zeilen={zeilen.map(({ wenn, a, kosten }) => [wenn, kryptoName(a), kosten])}
        />
      )}
    </>
  );
};

/**
 * SEO93-04 (Elias 01.12.2026, „wie bei Finanzfluss“): H1 mit Jahr, darunter die Unterzeile mit dem Monat des Updates. Keine Krypto-Werbung
 * (Regelbuch seo-und-blog, Nie: keine Werbung für Krypto), darum kein Kasten der Nummer 1 im Beschreibungsblock.
 * SEO106: Der Beitragsplan schlug „halal krypto“ vorn vor. Zurückgenommen (Hauptsitzung SEO106, Frage an Elias): Die FAQ sagt selbst, dass
 * Gelehrte bei Krypto unterschiedlicher Auffassung sind, „Halal Krypto Börsen Vergleich“ wäre ein Urteil ohne Beleg. Title bleibt wie vorher,
 * „krypto börse vergleich“ (720) steht als „Krypto Börsen Vergleich“ vorn. H1 ohne Bindestriche, damit sie wortgleich mit dem Title beginnt
 * (Kopfblatt SEO, Prüfzeilen). Meta 150 bis 160 Zeichen, sagt nur, was die Seite belegt (ohne Zinsen nutzbar).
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
      "Weil sein kostenpflichtiges Modell am Zins hängt: Es verlangt gebundene Token oder es rechnet sich über die Verzinsung deines Guthabens. Solche Anbieter stehen bei uns nie auf Platz 1. Kaufen kannst du dort trotzdem zinsfrei, deshalb stehen sie in der Liste.",
  },
  {
    frage: "Wie entsteht die Reihenfolge?",
    antwort:
      `Halal-Merkmale und Kosten zählen je zur Hälfte zur Note. Jedes Halal-Merkmal belegen wir beim Anbieter. Es zählt die Note, die du siehst; bei gleicher angezeigter Note entscheidet die genaue Note. Platz 1 bekommt nur eine Börse ohne Zinsen ab Start und ohne zinsgebundenes Bezahlmodell. ${UNABHAENGIG_SATZ}`,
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
    titel="Krypto Börsen Vergleich 2026"
    untertitel={`Die besten Krypto-Börsen für Muslime ${UPDATE_MONAT}`}
    seoTitel={SEO_TITEL}
    seoText={`Krypto Börsen Vergleich 2026 für Muslime: ${kryptoAnzeige.length} Angebote ohne Zinsen nutzbar. Finde die Börse, bei der du echte Coins bekommst und sie auf deine Wallet holst.`}
    einheit="Börsen"
    einleitung={
      <p>
        Eine Krypto-Börse ist der Ort, an dem du Kryptowährungen wie Bitcoin kaufst. Ich habe {kryptoAnzeige.length} Börsen
        verglichen, vor allem danach, ob du ab dem ersten Tag zinsfrei kaufst, ob du echte Coins statt eines Zertifikats
        bekommst und ob du sie auf deine eigene Wallet holen kannst.
      </p>
    }
    zeilen={KRYPTO_ZEILEN}
    anbieter={kryptoAnzeige}
    sortiertNach={`Sortiert nach unserer Note: Halal-Merkmale und Kosten zählen je zur Hälfte.`}
    kategorie="krypto"
    finanzMax={KRYPTO_FINANZ_MAX}
    filter={KRYPTO_FILTER}
    stand={juengsterStand(kryptoAnzeige, "16.09.2026")}
    standHinweis="Halal-Merkmale geprüft, Konditionen vom 14.09.2026"
    aktualisiert="09.12.2026"
    quellenHinweis="Kosten und Konditionen: Finanzfluss-Vergleich (Daten: Biallo), Stand 14.09.2026. Halal-Merkmale: beim Anbieter geprüft."
    kriterien={KRITERIEN}
    faq={FAQ}
    ratgeber={
      <BeschreibungsBlock
        abschnitte={[
          {
            id: "was-ist-eine-krypto-boerse",
            titel: "Was ist eine Krypto-Börse?",
            inhalt: (
              <>
                <BoerseText />
                <AnbieterTabelle />
                <RKurzGesagt punkte={kurzGesagt()} />
              </>
            ),
          },
          { id: "boerse-broker-app", titel: "Börse, Broker oder App?", inhalt: <ArtText /> },
          { id: "coins-sicher", titel: "Wie sicher sind deine Coins?", inhalt: <SicherText /> },
          { id: "krypto-kosten", titel: "Kosten", ueberschrift: "Kosten beim Krypto-Kauf", inhalt: <KostenText /> },
          { id: "welche-boerse-passt", titel: "Welche Börse passt?", ueberschrift: "Welche Krypto-Börse passt zu dir?", inhalt: <WasPasstText /> },
          { id: "krypto-arten", titel: "Welche Arten von Krypto ausfallen", inhalt: <ArtenText /> },
        ]}
        kriterienTitel="So vergleichen wir die Krypto-Börsen"
        kriterien={KRITERIEN}
        faq={FAQ}
      />
    }
    weiterlesen={[
      { to: "/blog/ist-bitcoin-halal", name: beitragName("/blog/ist-bitcoin-halal"), text: "Die drei Kategorien und der echte Streitpunkt." },
      { to: "/blog/zakat-auf-aktien-etf-krypto", name: beitragName("/blog/zakat-auf-aktien-etf-krypto"), text: "Was von Depot und Krypto in die Zakat-Rechnung geht." },
      { to: "/halal-anlagen", name: "Halal-Anlagen-Datenbank", text: "Jede Anlage mit ISIN, Kosten und dem Nachweis der Prüfstelle." },
      // SEO106 (Linkplan): Zubringer für Maysir und Trading, Sätze aus dem Beitragsregister (wissenBeitraege).
      { to: "/blog/maysir", name: beitragName("/blog/maysir"), text: "Sieh, wo Investieren zur Wette wird." },
      { to: "/blog/ist-trading-haram", name: beitragName("/blog/ist-trading-haram"), text: "Sieh, warum Hebel, Swap und Short kein Handel sind." },
    ]}
    schluss="Diese Seite ist keine Anlageberatung und keine Empfehlung für eine bestimmte Börse. Kryptowährungen schwanken stark, ein Totalverlust ist möglich."
  />
);

export default VergleichKrypto;
