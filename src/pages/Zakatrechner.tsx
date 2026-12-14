import { Link } from "react-router-dom";
import ZakatCalculator from "@/components/ZakatCalculator";
import RechnerSeite from "@/components/RechnerSeite";
import Aufruf from "@/components/Aufruf";
import Seo, { calculatorJsonLd, faqJsonLd } from "@/components/Seo";
import nisabDaten from "@/data/nisab.json";
import { nisabEuro } from "@/lib/nisab";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { beitragName } from "@/data/wissenBeitraege";
import { Tabelle } from "@/components/beitrag";
import { ExternLink } from "@/components/blog/bausteine";

const eur = (n: number) =>
  n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

/** Sprechender Link im Fließtext, wie auf den Vergleichsseiten. */
const TextLink = ({ to, children }: { to: string; children: string }) => (
  <Link to={to} className="font-semibold text-primary hover:underline">
    {children}
  </Link>
);

/**
 * /zakat-rechner — nutzt jetzt das einheitliche Rechner-Muster (RechnerSeite).
 * Die Rechenlogik in ZakatCalculator ist unveraendert.
 */

const zakatFaq = [
  {
    // SEO118 R11 B2: KI-Frage wortgleich (Prompt Tracking 08.12., „Wie berechne ich meine Zakat?“ nannte uns nicht; in R4 war sie zur Google-Frage der H2 geworden).
    // Die H2 „Wie rechnet man Zakat aus?“ nennt die Formel, diese Antwort die Schritte im Rechner; der Nisab in Euro kommt wie im Kasten aus nisab.json.
    // Prüfung R11: „sobald es den Nisab erreicht“ ließ das Mondjahr (Hawl) weg; Bedingung wie FAQ „Wie viel Prozent Zakat zahlt man?“ und Kasten (Hourani Ep. 07 00:05:13).
    q: "Wie berechne ich meine Zakat?",
    a: `Du zahlst 2,5 Prozent auf dein zakatpflichtiges Vermögen, wenn es ein volles Mondjahr über dem Nisab liegt: ${eur(nisabEuro("gold"))} beim Gold-Maßstab, ${eur(nisabEuro("silber"))} beim Silber-Maßstab (Preise vom ${nisabDaten.stand}). Im Zakat Rechner trägst du Geld und Gold bei „Dein Geld“ ein, den Depotwert bei „Im Depot angelegt“ und wählst unter „Grenze“ Gold oder Silber. Das Ergebnis zeigt, ob du den Nisab erreichst und wie viel Zakat fällig wird.`,
  },
  {
    // L35 (SEO107): „zekat rechner“ (720, KD 15) und „zakat calculator“ (390) als Nebenwörter, hier in der Fragenliste statt in Titel oder H1.
    q: "Ist der Zakat Rechner auch ein Zakat Calculator oder Zekat Rechner?",
    a: "Ja, das ist dasselbe Werkzeug, manche schreiben es auch Zakatrechner. Zakat Calculator ist die englische Bezeichnung, Zekat Rechner die türkische Schreibweise von Zakat. Du trägst Geld, Gold und Depot ein und siehst, ob du den Nisab erreichst und wie viel Zakat fällig wird.",
  },
  {
    q: "Muss man Zakat auf Aktien und ETFs zahlen?",
    a: "Ja, Aktien und ETF-Anteile gehören zum zakatpflichtigen Vermögen. Umstritten ist die Bemessungsgrundlage: Wer Anteile zum Weiterverkauf hält, zahlt nach verbreiteter Auffassung 2,5 % auf den vollen Marktwert. Wer langfristig investiert bleibt, setzt nach anderer Auffassung nur den Anteil an, der auf zakatpflichtige Vermögenswerte des Unternehmens entfällt.",
  },
  {
    q: "Wie hoch ist der Nisab?",
    a: "Der Nisab entspricht dem Gegenwert von 85 Gramm Gold oder 595 Gramm Silber. Beide Maßstäbe werden vertreten: Drei der vier großen Rechtsschulen nehmen Gold, die Hanbaliten nehmen Silber. Weil Silber deutlich günstiger ist, liegt der Silber-Nisab niedriger und erfasst mehr Menschen; viele Hilfsorganisationen rechnen deshalb mit Silber. Beides ist vertretbar, wichtig ist, den einmal gewählten Maßstab beizubehalten.",
  },
  {
    q: "Wie viel Prozent Zakat zahlt man?",
    a: "Auf Geldvermögen, Gold, Silber und Handelsware beträgt die Zakat 2,5 Prozent. Voraussetzung ist, dass das Vermögen ein volles Mondjahr (Hawl) über dem Nisab lag.",
  },
  {
    // SEO117 R4: Frage wortgleich aus Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4); Inhalt wie „Wie viel Prozent Zakat zahlt man?“ und „Zählt Gold aus einem ETC mit?“.
    q: "Wie viel Zakat für Gold?",
    a: "2,5 Prozent auf den Marktwert am Stichtag, wenn dein Vermögen den Nisab erreicht. Im Zakat Rechner trägst du Gold in Euro bei „Dein Geld“ ein, zusammen mit deinem Guthaben.",
  },
  {
    q: "Werden Schulden abgezogen?",
    a: "Kurzfristig fällige Verbindlichkeiten werden nach verbreiteter Auffassung vom zakatpflichtigen Vermögen abgezogen. Bei langlaufenden Verbindlichkeiten wird üblicherweise nur der Teil abgezogen, der innerhalb des kommenden Jahres fällig wird.",
  },
  {
    q: "Zählt Gold aus einem ETC mit?",
    a: "Physisch hinterlegtes Gold zählt zum zakatpflichtigen Vermögen, unabhängig davon, ob du es als Barren zu Hause hast oder über ein physisch hinterlegtes Wertpapier hältst. Maßgeblich ist der Marktwert am Stichtag.",
  },
  {
    q: "Wann ist der Stichtag?",
    a: "Der Stichtag ist der Tag, an dem dein Vermögen ein volles Mondjahr über dem Nisab lag. Viele wählen einen festen Tag im Ramadan, um ihn nicht zu vergessen. Wichtig ist, dass du den einmal gewählten Tag beibehältst.",
  },
  {
    // SEO106: aus /blog/nisab (src/pages/wissen/Nisab.tsx, Frage „An wen darf ich die Zakat geben?“). K-Korr4 (Prüfung 5, M2): nur der belegte
    // Teil (Hourani Ep. 06, 00:08:30 und 00:08:33 „nicht gezahlt, islamisch gesehen“); „müsste noch einmal gegeben werden“ hat keine Fundstelle.
    q: "An wen darf ich die Zakat geben?",
    a: "Der sichere Weg sind Arme und Bedürftige. Falsch verteilte Zakat gilt als nicht bezahlt.",
  },
];

/**
 * Aktuelle Nisab-Werte direkt unter dem Rechner (SEO106).
 *
 * Semrush (On Page SEO Checker, 05.12.2026) nennt Begriffe, die die Seiten auf Platz 1 bis 10 bei „zakat rechner“
 * und „zakat berechnen“ tragen: Nisab-Werte, Wert für 85 Gramm Gold, aktueller Nisab, Nisab erreicht,
 * zakatpflichtiges Vermögen. Jeder Satz hier steht sinngleich schon in /blog/nisab oder weiter unten auf dieser
 * Seite, keine neue religiöse Aussage. Die Eurobeträge kommen live aus `src/data/nisab.json` wie im Rechner und im
 * Nisab-Beitrag, keine Zahl steht fest im Text.
 */
const NisabWerte = () => (
  <div id="nisab-werte" className="card-surface scroll-mt-24 p-5 md:p-6">
    <h2 className="text-[19px] font-bold text-foreground">Wie hoch ist der Nisab heute?</h2>
    <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
      Der Nisab ist die Grenze, ab der Zakat fällig wird: {nisabDaten.nisabGoldGramm} Gramm Gold oder{" "}
      {nisabDaten.nisabSilberGramm} Gramm Silber, in Euro die beiden Werte hier.
    </p>
    <ul className="mt-3 space-y-1 text-[15px] leading-[24px] text-foreground">
      <li>
        Wert für {nisabDaten.nisabGoldGramm} Gramm Gold: <strong>{eur(nisabEuro("gold"))}</strong>
      </li>
      <li>
        Wert für {nisabDaten.nisabSilberGramm} Gramm Silber: <strong>{eur(nisabEuro("silber"))}</strong>
      </li>
    </ul>
    <Tabelle
      unterschrift={`Nisab in Gramm und Euro: ${nisabDaten.nisabGoldGramm} Gramm Gold und ${nisabDaten.nisabSilberGramm} Gramm Silber, Preise vom ${nisabDaten.stand}`}
      kopf={["Maßstab", "Gramm", "Wert in Euro"]}
      zeilen={[
        ["Gold", `${nisabDaten.nisabGoldGramm} Gramm`, eur(nisabEuro("gold"))],
        ["Silber", `${nisabDaten.nisabSilberGramm} Gramm`, eur(nisabEuro("silber"))],
      ]}
    />
    <p className="text-[14px] leading-5 text-muted-foreground">
      Stand {nisabDaten.stand}. Preise: Terminkurse für{" "}
      <ExternLink href={QUELLE_GOLD}>Gold</ExternLink> und <ExternLink href={QUELLE_SILBER}>Silber</ExternLink>, in Euro umgerechnet.
    </p>
    <p className="mt-3 text-[15px] leading-[24px] text-muted-foreground">
      Gerechnet mit den Preisen vom {nisabDaten.stand}. Der Eurobetrag ändert sich mit dem Gold- und Silberpreis jeden
      Tag.
    </p>
    <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
      {/* K-Korr4 (Prüfung 5, H7): ohne das Muster „X, nicht Y“ (stimme.md Z. 28). */}
      Verglichen wird die Grenze mit deinem zakatpflichtigen Vermögen. Hast du den Nisab
      erreicht und bleibt dein zakatpflichtiges Vermögen ein volles Mondjahr darüber, zahlst du 2,5 Prozent davon als
      Zakat. Liegst du
      darunter, zahlst du keine Zakat.
    </p>
    <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
      Drei der vier großen Rechtsschulen nehmen Gold, die Hanbaliten Silber. Im Zakat Rechner oben schaltest du unter
      „Grenze“ um. Warum es zwei Grenzen gibt, steht in <TextLink to="/blog/nisab">Nisab 2026: ab welchem Vermögen Zakat fällig wird</TextLink>.
    </p>
  </div>
);

/**
 * Formel, Beispiel und zwei Sprungmarken direkt unter dem Rechner.
 *
 * Warum hier und nicht im Reiter "Verstehen": "zakat berechnen formel",
 * "zakat berechnen beispiel", "zakat gold rechner" und "zakat rechner aktien"
 * sind eigene Suchanfragen. Wer danach sucht, will die Antwort neben dem
 * Rechner sehen und nicht hinter einem Reiter suchen.
 */
const QUELLE_GOLD = "https://finance.yahoo.com/quote/GC%3DF/";
const QUELLE_SILBER = "https://finance.yahoo.com/quote/SI%3DF/";
/* Prüfung R6 Teil B: Quelle der Schätzung „ein Viertel“ (National Zakat Foundation, „Zakat on shares“, gelesen 08.12.2026: „we recommend 25% of the market value as a suitable proxy“). */
const QUELLE_NZF = "https://nzf.org.uk/knowledge/zakat-on-shares/";

const UnterDemRechner = () => (
  <>
    {/* SEO115 (zitierbar): „Kurz gesagt“ mit den Zahlen der Seite, alle Euro-Werte aus nisab.json, derselbe Stand wie der Kasten darunter. */}
    <div id="kurz-gesagt" className="card-surface scroll-mt-24 p-5 md:p-6">
      <h2 className="text-[19px] font-bold text-foreground">Kurz gesagt</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-[15px] leading-[24px] text-foreground">
        <li>Die Zakat beträgt 2,5 Prozent auf dein zakatpflichtiges Vermögen.</li>
        <li>
          Sie wird fällig, wenn dein Vermögen den Nisab erreicht und ein volles Mondjahr darüber bleibt.
        </li>
        <li>
          Der Nisab entspricht {nisabDaten.nisabGoldGramm} Gramm Gold, das sind {eur(nisabEuro("gold"))}, oder {nisabDaten.nisabSilberGramm} Gramm Silber, das sind {eur(nisabEuro("silber"))} (Preise vom{" "}
          {nisabDaten.stand}).
        </li>
        <li>Wer unter dem Nisab liegt, zahlt keine Zakat.</li>
        <li>Der Rechner rechnet in Euro und gilt in Deutschland und Österreich gleich.</li>
      </ul>
    </div>

    <div className="rounded-lg border border-border bg-card p-5 md:p-6">
      {/* SEO117 R4: Frage wortgleich wie Googles „Ähnliche Fragen“ (Funnel-Landkarte Abschnitt 4), vorher „Wie berechne ich meine Zakat?“. */}
      <h2 className="text-[19px] font-bold text-foreground">Wie rechnet man Zakat aus?</h2>
      {/* SEO118 R12: Mondjahr (Hawl) ergänzt wie FAQ, Kasten und Fließtext (Hourani Ep. 07 00:05:13 „und ein Mondjahr vergeht, dann ist die Zakat Pflicht.“). */}
      <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
        Zakat berechnen geht so: Du rechnest 2,5 Prozent auf dein zakatpflichtiges Vermögen, wenn es den Nisab erreicht und ein volles Mondjahr darüber bleibt. Das ist die Formel.
      </p>
      {/* Auf dem Handy zweizeilig statt in einem Scrollkasten. Eine Formel,
          von der man die Hälfte wegschieben muss, liest niemand. */}
      <p className="mt-3 rounded-lg border border-border bg-card px-4 py-3 text-[16px] font-semibold leading-[26px] text-foreground md:text-[18px]">
        (Geld + Depotanteil
        <br className="sm:hidden" /> − kurzfristige Schulden) × 0,025
      </p>
      <p className="mt-3 text-[15px] leading-[24px] text-muted-foreground">
        0,025 sind die 2,5 Prozent. Der Depotanteil ist bei langfristig gehaltenen Anteilen ein Viertel
        des Depotwerts, beim Handel der volle Wert. Das Viertel ist eine Schätzung der{" "}
        <ExternLink href={QUELLE_NZF}>National Zakat Foundation</ExternLink> aus Großbritannien.
      </p>

      <h3 className="mt-6 text-[17px] font-bold text-foreground">Ein Beispiel</h3>
      <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
        12.000 € auf dem Konto, 8.000 € im Depot liegen gelassen, 2.000 € Schulden im nächsten Jahr.
      </p>
      <ul className="mt-3 space-y-1 text-[15px] leading-[24px] text-foreground">
        <li>Depotanteil: 8.000 € × 25 % = 2.000 €</li>
        <li>Bemessung: 12.000 € + 2.000 € − 2.000 € = 12.000 €</li>
        <li className="font-semibold">Zakat: 12.000 € × 2,5 % = 300 €</li>
      </ul>
      <p className="mt-3 text-[15px] leading-[24px] text-muted-foreground">
        Ein Depot für dein Vermögen findest du hier: <TextLink to="/vergleich/depot">{ANKER_VERGLEICH["/vergleich/depot"]}</TextLink>.
      </p>
    </div>

    <NisabWerte />

    <div id="zakat-gold" className="card-surface scroll-mt-24 p-5 md:p-6">
      <h2 className="text-[19px] font-bold text-foreground">Zakat auf Gold und Silber</h2>
      <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
        Gold und Silber zählen mit ihrem Marktwert am Stichtag, egal ob Barren, Münze oder physisch
        hinterlegtes Wertpapier. Trag den Wert oben bei „Dein Geld“ ein.
      </p>
      <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
        Zu getragenem Schmuck gibt es unterschiedliche Auffassungen. Die hanafitische Schule zählt
        ihn mit, andere Schulen nehmen ihn aus.
      </p>
      {/* SEO106 (Linkplan): Zubringer für den Gold-Beitrag und den Gold-Vergleich. K-Korr4 (Prüfung 5, S2): Linktext wie der Title
          der Zielseite („Halal Gold kaufen“), ohne die Schablone „wo du es im Depot kaufst“. */}
      <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
        Mehr zu Gold steht in <TextLink to="/blog/halal-gold-kaufen">{beitragName("/blog/halal-gold-kaufen")}</TextLink>, die Depots dafür unter{" "}
        <TextLink to="/vergleich/edelmetalle">Edelmetalle kaufen: Depots im Vergleich</TextLink>.
      </p>
    </div>

    <div id="zakat-aktien" className="card-surface scroll-mt-24 p-5 md:p-6">
      <h2 className="text-[19px] font-bold text-foreground">Zakat auf Aktien und ETFs</h2>
      <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
        Aktien und ETF-Anteile sind zakatpflichtig, strittig ist allein die Bemessung. Wer zum
        Weiterverkauf hält, setzt den vollen Kurswert an, wer langfristig liegen lässt, ein Viertel
        davon.
      </p>
      <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
        Trag den Depotwert oben bei „Im Depot angelegt“ ein und wähl unter „Mehr Angaben“, wie du
        hältst. Mehr dazu steht in{" "}
        <TextLink to="/blog/zakat-auf-aktien-etf-krypto">Zakat auf Aktien, ETFs und Krypto: So rechnest du</TextLink>. Wie du anlegst,
        steht in <TextLink to="/blog/halal-investieren">{beitragName("/blog/halal-investieren")}</TextLink>.
      </p>
      {/* SEO106 Prüfung Fund 1: Hinführung in Elias' freigegebenem Aufruf-Wortlaut (Regelbuch seo-und-blog, Gilt:
          „das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen“, SEO28, 02.11.). Der alte Satz
          „Ob dein Geld im Depot ohne Zinsen liegt …“ war dem Sinn nach der gestrichene Aufruf (Nie: „Wo du ETFs ohne
          Zinsen kaufst, zum Depotvergleich … komplett weg“). */}
      <p className="mt-2 text-[15px] leading-[24px] text-muted-foreground">
        Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen, findest du im Depot-Vergleich.
      </p>
      <Aufruf to="/vergleich/depot" className="mt-4 block sm:inline-block">
        Zum Depot-Vergleich
      </Aufruf>
    </div>
  </>
);

const Zakatrechner = () => (
  <>
    <Seo
      // SEO117 R4 (Funnel-Landkarte Rang 16): „zakat berechnen“ (140) gehört derselben Absicht wie „zakat rechner“ (1.300, Google zeigt dieselben drei Seiten),
      // dazu „zakat rechner euro“ (70) und „zakat rechner gold“ (50). Ohne Dreierreihe und ohne „Aktien“ (gehört /blog/zakat-auf-aktien-etf-krypto), 51 Zeichen.
      // Vorher „Zakat Rechner 2026: Zakat auf Depot, Aktien und Gold“.
      title="Zakat Rechner 2026: Zakat berechnen in Euro und Gold"
      description="Berechne deine Zakat mit dem Zakat Rechner: Konto, Gold, Aktien und ETFs eintragen und sofort sehen, ob du den Nisab erreichst. Mit aktuellen Nisab-Werten."
      path="/zakat-rechner"
      brotkrumen={[{ name: "Rechner", path: "/rechner" }, { name: "Zakat Rechner", path: "/zakat-rechner" }]}
      jsonLd={[
        calculatorJsonLd({
          name: "Zakat Rechner",
          description:
            "Kostenloser Zakat Rechner für Vermögen inklusive Wertpapierdepot, mit Nisab nach Gold oder Silber.",
          path: "/zakat-rechner",
        }),
        faqJsonLd(zakatFaq),
      ]}
    />
    <RechnerSeite
      name="Zakat Rechner"
      // L35 (SEO107): H1 wie titel.tsv („Zakat Rechner“); die Schreibweise „Zekat Rechner“ (720, KD 15) steht seit B16 in der Fragenliste, nicht mehr in Klammern.
      title="Zakat Rechner"
      intro={
        <>
          <p data-antwort-zuerst="">
            Der Zakat Rechner zeigt, wie viel Zakat du zahlst: 2,5 Prozent auf Geld, Gold und Depot,
            sobald dein Vermögen den Nisab erreicht. Trag deine Zahlen ein und sieh, worauf du wirklich zahlst.
          </p>
        </>
      }
      unterRechner={<UnterDemRechner />}
      erklaerung={
        <>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Was Zakat ist</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Zakat ist eine der Säulen des Islam und ein fester Anteil, den du einmal im Jahr von
              deinem Vermögen abgibst. Sie ist kein freiwilliges Almosen, sondern eine Pflicht, und
              sie geht an klar bestimmte Empfängergruppen. Anders als eine Spende richtet sie sich
              nicht nach deinem Einkommen, sondern nach dem Vermögen, das über ein volles Mondjahr
              bei dir liegt.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Wer muss Zakat zahlen?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Zakatpflichtig ist, wer volljährig und zurechnungsfähig ist und dessen Vermögen den
              Nisab überschreitet und ein volles Mondjahr über dieser Schwelle geblieben ist. Wer
              darunter liegt, zahlt keine Zakat. Verbindlichkeiten, die kurzfristig fällig werden,
              werden nach verbreiteter Auffassung vorher abgezogen.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Wer zahlt, wie viel es ist und an wen sie geht, steht in{" "}
              <TextLink to="/blog/zakat">{beitragName("/blog/zakat")}</TextLink>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Was zählt zum zakatpflichtigen Vermögen?</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Dazu gehören Bargeld und Guthaben, Gold und Silber, Handelsware sowie Wertpapiere wie
              Aktien, ETF-Anteile und Sukuk. Nicht dazu zählen üblicherweise Dinge, die du selbst
              nutzt: die eigene Wohnung, das eigene Auto, Möbel oder Arbeitsgeräte. Bei langfristig
              gehaltenen Wertpapieren bestehen unterschiedliche Auffassungen zur Bemessungsgrundlage,
              deshalb bietet der Rechner zwei Methoden an.
            </p>
            {/* SEO117 R4: Brücke zum Girokonto als Satz mit Link (Funnel-Landkarte Abschnitt 5, memory ferne-themen-bruecke-zum-girokonto); kein zweiter Aufruf-Block. */}
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Auch das Guthaben auf deinem Girokonto zählt mit. Ob dein Girokonto dabei ohne Zinsen arbeitet, prüfen die wenigsten. Girokonten ohne Zinsen zeigt der{" "}
              <TextLink to="/vergleich/girokonto">{ANKER_VERGLEICH["/vergleich/girokonto"]}</TextLink>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Was der Nisab ist</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Der Nisab ist die Mindestschwelle, ab der Zakat fällig wird. Er wird über eine feste
              Menge Gold oder Silber bestimmt. Der Betrag in Euro ist deshalb keine feste Größe: er
              richtet sich nach dem aktuellen Gold- oder Silberpreis und muss tagesaktuell geprüft
              werden. Welcher der beiden Maßstäbe herangezogen wird, wird unterschiedlich gehandhabt;
              der Silber-Maßstab liegt niedriger und erfasst dadurch mehr Menschen.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-foreground">Häufige Fragen zur Zakat</h2>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {zakatFaq.map((item) => (
                <div key={item.q} className="py-5">
                  <h3 className="font-semibold text-foreground">{item.q}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      }
      weitereRechner={[
        {
          name: "Renditerechner",
          desc: "wie dein Vermögen mit islamkonformen Anlagen wachsen kann.",
          to: "/renditerechner",
        },
        { name: "Alle Rechner", desc: "Übersicht aller Werkzeuge.", to: "/rechner" },
        {
          name: "Depot-Vergleich",
          desc: "welcher Broker zu islamkonformem Investieren passt.",
          to: "/vergleich/depot",
        },
      ]}
    >
      <ZakatCalculator />
    </RechnerSeite>
  </>
);

export default Zakatrechner;
