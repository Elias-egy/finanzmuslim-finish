import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Seo from "@/components/Seo";
import { FINANZ_MAX_SUMME, GEWICHT_FINANZ, GEWICHT_HALAL } from "@/lib/bewertung";
import { AMPEL_GEWICHTE, geschaeftStufe, stufe } from "@/lib/rangfolge";
import { KRYPTO_ZEILEN } from "@/data/kryptoVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { UPDATE_TAG } from "@/data/vergleichUpdate";
import { juengsterStand } from "@/lib/juengsterStand";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * Offenlegung der Bewertung. Zwei Gründe: Partner wie Trading 212 fragen
 * danach, und ein Vergleichsportal muss die Hauptkriterien seiner Reihenfolge
 * nennen und sagen, ob Provisionen sie beeinflussen.
 *
 * Zahlen kommen aus bewertung.ts. Ein Test prüft, dass sie zu den
 * Datendateien passen, damit Seite und Rechnung nicht auseinanderlaufen.
 * Vom 15.11. bis 25.11.2026 nannte die Seite das Zusatzkriterium „Bei meinen Lesern beliebt“ (5 %). Seit 25.11.2026 ist es
 * raus (Elias VG5-05: kein faires Kriterium); die Note ist überall Halal und Kosten je zur Hälfte. Seit 06.12.2026 kommt das Halal-Extra dazu
 * (Elias NP3-06, VL1-02: „in der Methodik angeben“, `src/data/halalExtra.ts`); der Satz „Ein weiteres Kriterium gibt es nicht“ steht seitdem danach.
 */

/**
 * SEO115 Variante B (07.12.2026): Die Seite beschreibt genau, was `src/lib/rangfolge.ts` tut (Audit A9, Prompt-Punkt 9). Das Wort „unabhängig“
 * steht für die Rangfolge nirgends, weil der Partnerlink bei gleicher Note, auf Platz 1 und auf Platz 2 wirkt und die ersten Plätze von Hand
 * feststehen. Wer Regeln in `rangfolge.ts` ändert, ändert hier den Text und die Änderungsliste im selben Zug.
 */
export const METHODIK_STAND = "07.12.2026";

const prozent = (x: number) => `${Math.round(x * 100)} %`;

/** Zählung des Zins-Checks je Vergleich aus denselben Daten und derselben Stufe wie die Rangfolge (Stufe 0 gut oder abschaltbar, 1 offen, 2 nicht abschaltbar). */
const zaehle = (liste: readonly RohAnbieter[], stufeVon: (a: RohAnbieter) => number) => {
  const n = [0, 0, 0];
  for (const a of liste) n[stufeVon(a)] += 1;
  return { gesamt: liste.length, ohne: n[0], offen: n[1], nichtAus: n[2] };
};

const tagZahl = (d: string) => Number(d.split(".").reverse().join(""));

/** Jüngster Beleg der drei Listen, mindestens der Update-Tag der Vergleichsseiten (dieselbe Regel wie dort). */
export const ZINS_CHECK_STAND = [depotAnzeige, girokontoAnzeige, geschaeftskontoAnzeige]
  .map((liste) => juengsterStand(liste, UPDATE_TAG))
  .reduce((a, b) => (tagZahl(b) > tagZahl(a) ? b : a), UPDATE_TAG);

export const ZINS_CHECK_ZEILEN = [
  { name: "Girokonten", ...zaehle(girokontoAnzeige, (a) => stufe("girokonto", a)) },
  { name: "Depots", ...zaehle(depotAnzeige, (a) => stufe("depot", a)) },
  { name: "Geschäftskonten (Tarife)", ...zaehle(geschaeftskontoAnzeige, geschaeftStufe) },
];

const kategorien = [
  {
    titel: "Depot",
    to: "/vergleich/depot",
    halal: [
      "Halal-Anlagen: wie viele der 22 Anlagen aus unserem Halal-Anlagen-Vergleich kaufbar sind, getrennt nach 12 ETFs und Fonds, 3 Sukuk und 7 Edelmetallen, 100 %",
    ],
    finanz: "Depotgebühr, Order- und Sparplankosten, Sparrate, Intervalle, Handelsplätze, Steuerabführung, Service, App",
    max: FINANZ_MAX_SUMME.depot,
  },
  {
    titel: "Edelmetalle",
    to: "/vergleich/edelmetalle",
    halal: [
      "Gold und Silber: wie viele der 7 Gold- und Silber-ETCs aus unserem Halal-Anlagen-Vergleich kaufbar sind, 50 %",
      "Alle Halal-Anlagen im selben Depot: wie viele der 22 Anlagen kaufbar sind, wie im Depot-Vergleich, 50 %",
    ],
    finanz: "Depotgebühr, Orderkosten, Handelsplätze, Steuerabführung, Service, App",
    max: FINANZ_MAX_SUMME.edelmetall,
  },
  {
    titel: "Girokonto",
    to: "/vergleich/girokonto",
    halal: [
      "Kein Dispo ab Start: kein Dispokredit nach der Eröffnung, 50 %",
      "Karte ohne Kredit: Girocard oder Debitkarte ohne Kreditrahmen, 50 %",
    ],
    finanz: "Kontoführung (gerechnet mit 1.000 € Geldeingang, Extrapunkte ohne Bedingung), kostenlose Karten, Abheben, Einzahlen, Apple Pay und Google Pay, Überweisung, Support, Kontowechsel, App, Ident-Verfahren, Ausland (Abheben im Euro-Ausland, Abheben und Zahlen in Fremdwährung, je ein Drittel, voller Punkt nur bei 0 €: wichtig für Umrah, Urlaub und Heimatbesuch)",
    max: FINANZ_MAX_SUMME.girokonto,
  },
  {
    titel: "Krypto",
    to: "/vergleich/krypto",
    halal: AMPEL_GEWICHTE.krypto.map(
      ([key, gewicht]) => `${KRYPTO_ZEILEN.find((z) => z.key === key)?.label ?? key}, ${prozent(gewicht)}`,
    ),
    finanz: "Kosten pro 500 €, Kostentransparenz, Kosten der Auszahlung, Sicherheit, Verifizierung, Einzahlungswege, Regulierung, Sparplan, Mindestbetrag",
    max: FINANZ_MAX_SUMME.krypto,
  },
];

const VergleichMethodik = () => (
  <main className="bg-background">
    <Seo
      title="So bewerten wir Anbieter | finanzmuslim"
      description="Lies nach, wie die Vergleiche entstehen: erst der Zins-Check, dann Halal-Merkmale und Kosten. Was von Hand feststeht, nennen wir offen."
      path="/vergleiche/methodik"
      brotkrumen={[
        { name: "Vergleiche", path: "/vergleiche" },
        { name: "Methodik", path: "/vergleiche/methodik" },
      ]}
    />
    <div className="container max-w-[820px] py-10 md:py-14">
      <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-1 text-[13px] text-muted-foreground">
        <Link to="/" className="hover:text-primary">Start</Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <Link to="/vergleiche" className="hover:text-primary">Vergleiche</Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-foreground">Methodik</span>
      </nav>

      <header className="mt-6">
        <h1 className="text-3xl font-bold leading-tight text-foreground md:text-4xl">So bewerten wir</h1>
        <p className="mt-3 text-[17px] text-muted-foreground">
          Prüfe selbst, wie eine Note entsteht: erst die Zinsen, dann Halal-Merkmale und Kosten
          nach festen Regeln.
        </p>
        <p className="mt-2 text-[14px] text-muted-foreground">Stand der Methodik: {METHODIK_STAND}</p>
      </header>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Der Zins-Check zuerst</h2>
        <p>
          <strong>Erstens: der Zins-Check.</strong> Zuerst prüfen wir bei jedem Anbieter selbst, ob dein Guthaben ohne
          Zins liegt oder du die Zinsen abschalten kannst. Das nennen wir den Zins-Check. Startet das Konto mit Zinsen
          und du musst sie selbst abschalten, zählen die Halal-Merkmale nur halb. Schreibt der Anbieter dazu nichts,
          steht er als „Offen“ hinter den geprüften. Zahlt er Zinsen, die sich nicht abschalten lassen, steht er in
          Depot, Girokonto und Geschäftskonto ganz hinten, und sein Halal-Teil zählt 0 Punkte. Im Edelmetall- und im
          Krypto-Vergleich gibt es diese drei Gruppen nicht: Ohne belegten Zins-Check zählt ein Depot im
          Edelmetall-Vergleich 0 Halal-Punkte, eine Börse im Krypto-Vergleich bekommt noch keine Note, und wer Zinsen
          zahlt, die sich nicht abschalten lassen, bekommt dort keinen Platz.
        </p>
        <p>
          <strong>Zweitens: Halal und Kosten zählen gleich.</strong> Die Note setzt sich zu{" "}
          {prozent(GEWICHT_HALAL)} aus den übrigen Halal-Merkmalen und zu {prozent(GEWICHT_FINANZ)} aus
          Kosten und Konditionen zusammen.
        </p>
        <p>
          <strong>Drittens: feste Gewichte.</strong> Im Depot zählt ein Halal-ETF oder Fonds doppelt so viel wie ein
          Sukuk oder ein Edelmetall, der Royal Mint Gold-ETC zählt wie ein ETF. Räumt dir ein Depot ab Start einen Kredit
          ein oder ein Girokonto oder Geschäftskonto einen Dispo, den du abschalten kannst, zählt der Halal-Teil 10 %
          weniger.
        </p>
        <p>
          <strong>Dazu das Halal-Extra (seit 06.12.2026).</strong> Wer ein Halal-Angebot hat, das es in einem Vergleich
          höchstens bei zwei Anbietern gibt, bekommt 0,5 Punkte auf die Note, höchstens bis 5. Heute ist das die KT Bank im
          Girokonto- und Geschäftskonto-Vergleich mit Islamic Banking. Ob ein Anbieter uns Provision zahlt, zählt dafür nicht.
          Ein weiteres Kriterium gibt es nicht.
        </p>
      </section>

      <section className="mt-10 space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Die Merkmale je Vergleich</h2>
        {kategorien.map((k) => (
          <div key={k.titel} className="card-surface p-5 md:p-6">
            <h3 className="text-lg font-bold text-foreground">
              <Link to={k.to} className="hover:text-primary">{k.titel}</Link>
            </h3>
            <p className="mt-3 text-[14px] font-semibold uppercase tracking-wide text-muted-foreground">
              Halal-Merkmale nach dem Türsteher
            </p>
            <ul className="mt-2 space-y-1 text-[15px] text-foreground">
              {k.halal.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] font-semibold uppercase tracking-wide text-muted-foreground">
              Kosten und Konditionen, bis zu {k.max.toLocaleString("de-DE")} Punkte
            </p>
            <p className="mt-2 text-[15px] text-foreground">{k.finanz}</p>
          </div>
        ))}
        {/* SEO106 (Linkplan): ETF-Sparplan und Geschäftskonto fehlten hier als Link. Kein Satz über ihre Merkmale, nur der Weg dorthin. */}
        <p className="text-[16px] leading-[26px] text-foreground/90">
          Weitere Vergleiche:{" "}
          <Link to="/vergleich/etf-sparplan" className="font-semibold text-primary hover:underline">
            ETF Sparplan Vergleich
          </Link>{" "}
          und{" "}
          <Link to="/vergleich/geschaeftskonto" className="font-semibold text-primary hover:underline">
            Geschäftskonto Vergleich
          </Link>
          .
        </p>
      </section>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Steuersoftware und Halal-Aktien-Apps</h2>
        <p>
          <strong>
            <Link to="/vergleich/steuersoftware" className="hover:text-primary">Steuersoftware:</Link>
          </strong>{" "}
          Leistung und Preis zählen je zur Hälfte. Zur Leistung gehören Daten vom Finanzamt mit 35 %,
          Vermietung und Selbstständige mit je 25 % und mit 15 %, dass das Programm nicht nur unter
          Windows läuft. Beim Preis gibt ein kostenloses Programm die volle Punktzahl, ab 60 € für
          eine Erklärung gibt es keine Punkte mehr. Voraussetzung für einen Platz sind Kapitalerträge.
        </p>
        <p>
          <strong>
            <Link to="/vergleich/screening-apps" className="hover:text-primary">Halal-Aktien-Apps:</Link>
          </strong>{" "}
          Nachvollziehbarkeit und Nutzen zählen je zur Hälfte. Nachvollziehbar heißt zu gleichen
          Teilen: Prüfgremium mit Namen, Zahlen hinter dem Urteil und Reinigungsbetrag. Beim Nutzen
          zählt zur Hälfte, ob die kostenlose Fassung zum Prüfen reicht, zur anderen Hälfte ETFs und
          Fonds, das Verbinden des Depots und der Zakat Rechner.
        </p>
      </section>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Woher die Daten kommen</h2>
        <p>
          Kosten und Konditionen übernehmen wir aus dem öffentlichen Vergleich von Finanzfluss (Daten:
          Biallo) und vergeben Punkte nach deren veröffentlichter Punktetabelle. Kriterien, die nur
          für Zinssparer zählen, etwa die Höhe des Guthabenzinses, haben wir gestrichen.
        </p>
        <p>
          Jedes Halal-Merkmal belegen wir beim Anbieter selbst: im Preis- und Leistungsverzeichnis,
          in den Bedingungen oder in der Hilfe. Hat der Anbieter dazu nichts Eindeutiges, nutzen wir
          eine seriöse Finanzredaktion oder einen etablierten Vergleich, etwa Finanzfluss oder extraETF.
        </p>
        <p>
          Bei den Halal-Anlagen suchen wir jede Anlage einzeln in der Wertpapiersuche oder Produktliste
          des Anbieters. Es zählen nur Anlagen mit Beleg. „mind. 3 von 12“ heißt: Für drei Anlagen
          liegt der Beleg vor.
        </p>
        <p>
          Die Reihenfolge folgt der Note, die du siehst. Davon weicht sie an sechs Stellen ab, die wir offen nennen.
          Die Einzelheiten stehen oben und in den Abschnitten darunter:
        </p>
        <ol className="list-decimal space-y-1 pl-6 text-[16px] text-foreground">
          <li>Zins-Check: In Depot, Girokonto und Geschäftskonto stehen erst die Angebote, die sich ohne Zinsen nutzen lassen, dann die offenen, ganz hinten die mit Zinsen, die sich nicht abschalten lassen.</li>
          <li>Gleiche Note: In Depot, Girokonto und Krypto steht zuerst, was du über unseren Partnerlink eröffnen kannst.</li>
          <li>Platz 1: Er geht nur an ein Angebot ohne Zinsen ab Start, in Depot, Girokonto und Krypto wenn möglich nur an eins mit Partnerlink.</li>
          <li>Platz 2: In Depot, ETF-Sparplan, Girokonto, Geschäftskonto, Edelmetall und Krypto steht hier ein Angebot mit Partnerlink, wenn es eins gibt, das ohne Zinsen startet.</li>
          <li>Edelmetall: Depots, bei denen der Royal Mint Gold-ETC belegt kaufbar ist, stehen vor den übrigen Depots, hinter den drei festen ersten Plätzen.</li>
          <li>Von Hand: Die Plätze und Noten, die ich selbst festlege, stehen im Abschnitt „Was ich von Hand festlege“.</li>
        </ol>
      </section>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Was der Zins-Check bisher zeigt</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
            <caption className="pb-2 text-left text-[14px] text-muted-foreground">
              Konten und Depots in Deutschland, die sich ohne Zinsen nutzen lassen, Stand {ZINS_CHECK_STAND}
            </caption>
            <thead>
              <tr className="border-b border-border text-foreground">
                <th scope="col" className="py-2 pr-4 font-semibold">Vergleich</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Im Vergleich</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Ohne Zinsen nutzbar</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Offen</th>
                <th scope="col" className="py-2 font-semibold">Zinsen gehen nicht aus</th>
              </tr>
            </thead>
            <tbody>
              {ZINS_CHECK_ZEILEN.map((z) => (
                <tr key={z.name} className="border-b border-border">
                  <th scope="row" className="py-2 pr-4 font-medium text-foreground">{z.name}</th>
                  <td className="py-2 pr-4">{z.gesamt}</td>
                  <td className="py-2 pr-4">{z.ohne}</td>
                  <td className="py-2 pr-4">{z.offen}</td>
                  <td className="py-2">{z.nichtAus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          „Offen“ heißt: Der Anbieter schreibt zum Zins nichts, wir urteilen nicht darüber. Du darfst diese Zahlen mit
          Quelle nennen: finanzmuslim.com/vergleiche/methodik.
        </p>
      </section>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Bei gleicher Note, auf Platz 1 und auf Platz 2</h2>
        <p>
          <strong>Gleiche Note.</strong> Die Seite vergleicht die Note, wie du sie siehst, mit einer Stelle nach dem
          Komma, abgerundet. Bei gleicher Note steht in Depot, Girokonto und Krypto zuerst, was du über unseren Link
          eröffnen kannst. Im Depot folgt der größere Halal-Teil, dann die Zahl der belegten Halal-ETFs. Danach
          entscheidet die genaue Note vor dem Runden, dann die Kosten, dann der Halal-Teil, dann App-Bewertung,
          Geldautomaten und Support, zuletzt der Name. Im Geschäftskonto spielt der Link beim Gleichstand keine Rolle.
          Im Edelmetall-Vergleich stehen Depots mit Royal Mint Gold-ETC vor allen anderen.
        </p>
        <p>
          <strong>Platz 1.</strong> Platz 1 bekommt nur ein Angebot ohne Zinsen ab Start. Im Girokonto und im
          Geschäftskonto muss es dazu ohne Dispo und ohne Kartenkredit starten, im Edelmetall-Vergleich darf das Depot
          dir keinen Kredit ab Start einräumen. In Depot, Girokonto und Krypto muss das Angebot außerdem einen
          Partnerlink von uns haben. Gibt es keins, das beides erfüllt, entfällt diese Bedingung.
        </p>
        <p>
          <strong>Platz 2.</strong> Auch Platz 2 steht bei einem Angebot mit unserem Link, wenn es eins gibt, bei dem wir
          beim Anbieter belegt haben, dass es von Anfang an ohne Zinsen geht, und keine Grundlage rot ist. Das gilt für Depot, ETF-Sparplan,
          Girokonto, Geschäftskonto, Edelmetall und Krypto. Gibt es keins, bleibt Platz 2 nach Note.
        </p>
      </section>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Was ich von Hand festlege</h2>
        <p>Ein Teil der Reihenfolge entsteht nicht aus der Formel. Diese Plätze und Noten lege ich selbst fest:</p>
        <ul className="list-disc space-y-1 pl-6 text-[16px] text-foreground">
          <li>Depot: die ersten sieben Plätze, bei den ersten sechs auch die Note.</li>
          <li>ETF-Sparplan: die ersten sechs Plätze, mit denselben Noten wie im Depot.</li>
          <li>Girokonto: die ersten drei Plätze (norisbank, BBBank und Consorsbank). Wie ihre Noten entstehen, steht über der Liste im Vergleich.</li>
          <li>Edelmetall: die ersten drei Plätze mit der Note 4,7. Alle anderen Depots zeigen höchstens 4,7.</li>
          <li>Geschäftskonto: die ersten drei Plätze (Accountable, Vivid und N26). Accountable hat die feste Note 4,7, Vivid und N26 zeigen höchstens 4,6.</li>
          <li>Krypto: die Note von Bitvavo.</li>
          <li>
            Österreich und Schweiz: die Reihenfolge der Listen. Die Noten rechnet die Seite nach Halal-Merkmalen und
            Kosten, im Depot Österreich stehen vier Noten von Hand fest. Sie zeigt Noten nur, wenn sie in dieser
            Reihenfolge nie steigen.
          </li>
        </ul>
        <p>
          Alle übrigen Anbieter rechnet die Seite nach den Regeln oben. Steuersoftware und Halal-Aktien-Apps rechnet
          sie ganz.
        </p>
      </section>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Partnerschaften</h2>
        <p>
          Wir bekommen von einigen Anbietern eine Provision, wenn du über unseren Link eröffnest. Diese Links tragen
          einen Stern (*). Kriterien und Gewichte gelten für alle gleich. In die Note geht keine Provision und kein
          Partnerlink ein. Auf die Reihenfolge wirkt der Link an drei Stellen, offen genannt: beim Gleichstand, auf
          Platz 1 und auf Platz 2 (siehe oben). Steht ein Anbieter ohne Partnerlink vorn, führt sein Knopf als normaler
          Link zu seiner Seite, ohne Stern.{" "}
          <Link to="/wie-ich-geld-verdiene" className="font-semibold text-primary hover:underline">
            Wie ich Geld verdiene
          </Link>
        </p>
      </section>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Änderungen der Methodik</h2>
        <ul className="list-disc space-y-1 pl-6 text-[16px] text-foreground">
          <li>07.12.2026: Diese Seite beschreibt genau, wie die Reihenfolge entsteht: Zins-Check, Gleichstand, Platz 1 und 2 mit Partnerlink, Royal Mint im Edelmetall und die Plätze von Hand. Die Regeln selbst blieben gleich.</li>
          <li>06.12.2026: Halal-Extra für Halal-Angebote, die es höchstens bei zwei Anbietern gibt.</li>
          <li>02.12.2026: Feste erste Plätze und Noten in Girokonto, ETF-Sparplan, Edelmetall und Krypto.</li>
          <li>01.12.2026: Platz 2 steht bei einem Angebot mit Partnerlink, wenn es eins gibt. Feste erste drei Plätze im Geschäftskonto.</li>
          <li>25.11.2026: Das Kriterium nach Eröffnungen über unsere Links ist raus, weil es Anbieter benachteiligte, über die noch niemand eröffnet hatte. Feste Noten an der Spitze des Depots.</li>
          <li>24.11.2026: Ein Halal-ETF zählt doppelt, Kredit oder Dispo ab Start kostet 10 % des Halal-Teils. Feste erste Plätze im Depot.</li>
          <li>23.11.2026: Depot, Girokonto und Geschäftskonto zeigen jeden Anbieter, in drei Gruppen nach dem Zins-Check.</li>
          <li>06.10.2026: Bei gleicher Note steht zuerst, was du über unseren Link eröffnen kannst; Platz 1 hat einen Partnerlink.</li>
        </ul>
      </section>
    </div>
  </main>
);

export default VergleichMethodik;
