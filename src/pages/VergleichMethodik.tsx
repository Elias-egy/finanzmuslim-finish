import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Seo from "@/components/Seo";
import { FINANZ_MAX_SUMME, GEWICHT_FINANZ, GEWICHT_HALAL } from "@/lib/bewertung";
import { AMPEL_GEWICHTE, geschaeftStufe, nurKosten, stufe } from "@/lib/rangfolge";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX } from "@/data/finanzMax";
import { KRYPTO_ZEILEN } from "@/data/kryptoVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { juengsterStand } from "@/lib/juengsterStand";
import { UNABHAENGIG_SATZ } from "@/data/reihenfolgeText";
import { UPDATE_TAG } from "@/data/vergleichUpdate";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * Offenlegung der Bewertung: Ein Vergleichsportal muss die Hauptkriterien seiner Reihenfolge und ihre Gewichte nennen (UWG § 5b Abs. 2).
 *
 * Zahlen kommen aus bewertung.ts. Ein Test prüft, dass sie zu den Datendateien passen, damit Seite und Rechnung nicht auseinanderlaufen.
 * Stand 07.12.2026 (Elias SEO115-09): kurz und ruhig. Kriterien, Bewertung, Gewichte, die Reihenfolge nach der gerechneten Note und ein Satz, dass die
 * Provision weder Note noch Platz ändert (`UNABHAENGIG_SATZ`, steht nur hier und in der Frage „Wie entsteht die Reihenfolge?“). Jeder Satz hat eine Regel in
 * `src/lib/rangfolge.ts`. Kein Abschnitt über Abweichungen, Handarbeit oder Partnerlinks, kein Änderungsprotokoll der Rechenregeln.
 */

/** Stand der Methodik, steht klein unter der Einleitung. Bei jeder Änderung der Regeln neu setzen. */
export const METHODIK_STAND = "07.12.2026";

/**
 * Der Zins-Check in Zahlen, gezählt aus denselben Listen wie die Vergleichsseiten und mit denselben Stufen wie die Rangfolge
 * (`stufe`, `geschaeftStufe`): Stufe 0 ohne Zinsen nutzbar (belegt aus oder abschaltbar), Stufe 1 offen, Stufe 2 Zinsen gehen nicht aus.
 */
const zaehle = (liste: readonly RohAnbieter[], stufeVon: (a: RohAnbieter) => number) => {
  const je = [0, 1, 2].map((n) => liste.filter((a) => stufeVon(a) === n).length);
  return { geprueft: liste.length, ohne: je[0], offen: je[1], nichtAus: je[2] };
};
export const ZINS_CHECK = [
  { name: "Girokonten", ...zaehle(girokontoAnzeige, (a) => stufe("girokonto", a)) },
  { name: "Depots", ...zaehle(depotAnzeige, (a) => stufe("depot", a)) },
  { name: "Geschäftskonten", ...zaehle(geschaeftskontoAnzeige, geschaeftStufe) },
];

const datumZahl = (d: string) => Number(d.split(".").reverse().join(""));
/** Datenstand: der Tag des Updates der Vergleichsseiten oder der jüngste Beleg in den drei Listen, was später liegt (wie `seitenStand` in `VergleichsSeite`). */
export const DATENSTAND = [girokontoAnzeige, depotAnzeige, geschaeftskontoAnzeige]
  .map((l) => juengsterStand(l, UPDATE_TAG))
  .reduce((neu, d) => (datumZahl(d) > datumZahl(neu) ? d : neu), UPDATE_TAG);

const prozent = (x: number) => `${Math.round(x * 100)} %`;
const summe = (m: Record<string, number>) => Object.values(m).reduce((s, x) => s + x, 0);

/** Regel 21 (Methodik 2): Depot und Edelmetalle zählen nur Kostenmerkmale, Höchstpunkte aus derselben Funktion wie die Rechnung. */
export const KOSTEN_MAX_DEPOT = summe(nurKosten(DEPOT_FINANZ_MAX));
export const KOSTEN_MAX_EDELMETALL = summe(nurKosten(EDELMETALL_FINANZ_MAX));

const kategorien = [
  {
    titel: "Depot",
    to: "/vergleich/depot",
    halal: [
      "Halal-Anlagen: wie viele der 22 Anlagen aus unserem Halal-Anlagen-Vergleich kaufbar sind, getrennt nach 12 ETFs und Fonds, 3 Sukuk und 7 Edelmetallen, 100 %",
    ],
    finanz: "Depotgebühr 16, Orderkosten 9 (feste Gebühr 6, Prozent 3), Sparplankosten 10 (feste Gebühr 4, Prozent 6), Steuer wird abgeführt 9. Für kleine Orders zählt eine Mindestgebühr oder ein Zuschlag unter 500 € wie eine feste Gebühr. Versteckte Gebühren kosten Punkte. Gilt auch für den ETF-Sparplan-Vergleich.",
    max: KOSTEN_MAX_DEPOT,
  },
  {
    titel: "Edelmetalle",
    to: "/vergleich/edelmetalle",
    halal: [
      "Gold und Silber: wie viele der 7 Gold- und Silber-ETCs aus unserem Halal-Anlagen-Vergleich kaufbar sind, 50 %",
      "Alle Halal-Anlagen im selben Depot: wie viele der 22 Anlagen kaufbar sind, wie im Depot-Vergleich, 50 %",
    ],
    finanz: "Depotgebühr 16, Orderkosten 9 (feste Gebühr 6, Prozent 3, kleine Orders wie im Depot), Steuer wird abgeführt 9",
    max: KOSTEN_MAX_EDELMETALL,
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
      description="Lies nach, wie die Vergleiche entstehen: erst der Zins-Check, dann Halal-Merkmale und Kosten."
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
          nach festen Regeln. Die Note wird gerechnet, die Liste ordnet nach der Note. {UNABHAENGIG_SATZ}{" "}
          <Link to="/wie-ich-geld-verdiene" className="font-semibold text-primary hover:underline">
            Wie ich Geld verdiene
          </Link>
        </p>
        <p className="mt-2 text-[13px] text-muted-foreground">Stand der Methodik: {METHODIK_STAND}</p>
      </header>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Der Zins-Check zuerst</h2>
        <p>
          <strong>Erstens: der Zins-Check.</strong> Bevor ein Anbieter eine Note bekommt, prüfen wir bei ihm selbst, ob
          dein Guthaben ohne Zins liegt oder du die Zinsen abschalten kannst. Das nennen wir den Zins-Check. Startet das
          Konto mit Zinsen und du musst sie selbst abschalten, zählen die Halal-Merkmale nur halb. Schreibt der Anbieter
          dazu nichts, steht er als „Offen“ hinter den geprüften. Zahlt er Zinsen, die sich nicht abschalten lassen,
          steht er ganz hinten. So steht es in Depot, Girokonto und Geschäftskonto. Bei Krypto und Edelmetallen steht ein
          Anbieter erst in der Liste, wenn sein Zins belegt ist.
        </p>
        <p>
          <strong>Zweitens: Halal und Kosten zählen gleich.</strong> Die Note setzt sich zu{" "}
          {prozent(GEWICHT_HALAL)} aus den übrigen Halal-Merkmalen und zu {prozent(GEWICHT_FINANZ)} aus
          Kosten und Konditionen zusammen.
        </p>
        <p>
          <strong>Drittens: feste Gewichte.</strong> Im Depot zählt ein Halal-ETF oder Fonds doppelt so viel wie ein Sukuk
          oder ein Edelmetall, der Royal Mint Gold-ETC zählt wie ein ETF. Räumt dir ein Depot ab Start einen Kredit ein
          oder ein Girokonto einen Dispo, den du abschalten kannst, zählen die Halal-Merkmale 10 % weniger.
        </p>
        <p>
          <strong>Dazu das Halal-Extra (seit 06.12.2026).</strong> Wer ein Halal-Angebot hat, das es in einem Vergleich
          höchstens bei zwei Anbietern gibt, bekommt 0,5 Punkte auf die Note, höchstens bis 5. Heute ist das die KT Bank im
          Girokonto- und Geschäftskonto-Vergleich mit Islamic Banking. Ein weiteres Kriterium gibt es nicht.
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
          für Zinssparer zählen, etwa die Höhe des Guthabenzinses, haben wir gestrichen. Bei Depots,
          ETF-Sparplänen und Edelmetallen zählt nur, was dich Geld kostet: App-Bewertung, Handelsplätze
          und Service-Wege fließen dort nicht in die Note.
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
      </section>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">Was der Zins-Check bisher zeigt</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
            <caption className="pb-2 text-left text-[14px] text-muted-foreground">
              Konten und Depots in Deutschland, die sich ohne Zinsen nutzen lassen, Stand {DATENSTAND}
            </caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-4 font-semibold text-foreground">Vergleich</th>
                <th scope="col" className="py-2 pr-4 font-semibold text-foreground">Geprüft</th>
                <th scope="col" className="py-2 pr-4 font-semibold text-foreground">Ohne Zinsen nutzbar</th>
                <th scope="col" className="py-2 pr-4 font-semibold text-foreground">Offen</th>
                <th scope="col" className="py-2 font-semibold text-foreground">Zinsen gehen nicht aus</th>
              </tr>
            </thead>
            <tbody>
              {ZINS_CHECK.map((z) => (
                <tr key={z.name} className="border-b border-border">
                  <th scope="row" className="py-2 pr-4 font-normal text-foreground">{z.name}</th>
                  <td className="py-2 pr-4">{z.geprueft}</td>
                  <td className="py-2 pr-4">{z.ohne}</td>
                  <td className="py-2 pr-4">{z.offen}</td>
                  <td className="py-2">{z.nichtAus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Du darfst diese Zahlen mit Quelle nennen: finanzmuslim.com/vergleiche/methodik.</p>
      </section>

      <section className="mt-10 space-y-4 text-[16px] leading-[26px] text-foreground/90">
        <h2 className="text-2xl font-bold text-foreground">So entsteht die Reihenfolge</h2>
        <p>
          Die Liste ordnet nach der Note. In Depot, Girokonto und Krypto zählt die Note, die du siehst: eine Stelle nach dem Komma, abgerundet.
          Bei gleicher angezeigter Note entscheidet die genaue Note, im Depot zuerst der größere Halal-Teil. In den übrigen Vergleichen
          entscheidet gleich die genaue Note. Ist sie gleich, folgen Kosten, Halal-Teil, bei Konten und Krypto Kleinigkeiten wie die App-Bewertung, und zuletzt der Name.
          Im Edelmetall-Vergleich stehen Depots mit Royal Mint Gold-ETC vorn.
        </p>
        <p>
          Platz 1 bekommt nur ein Angebot ohne Zinsen ab Start. Im Girokonto muss es dazu ohne Dispo und ohne Kartenkredit starten.
        </p>
      </section>
    </div>
  </main>
);

export default VergleichMethodik;
