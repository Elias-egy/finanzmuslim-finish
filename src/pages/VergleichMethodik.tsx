import { Link } from "react-router-dom";
import { Fragment, useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import Seo from "@/components/Seo";
import { FINANZ_MAX_SUMME, GEWICHT_FINANZ, GEWICHT_HALAL } from "@/lib/bewertung";
import { AMPEL_GEWICHTE, geschaeftStufe, nurKosten, stufe } from "@/lib/rangfolge";
import { KOSTEN_GEWICHT, METHODIK_DEPOT_STAND, ORDER_MAX, ORDER_STUFEN, ORDER_UEBER, ZUSATZ_GEWICHT, GEWICHT_ROYAL_MINT_DEPOT } from "@/lib/depotMethodik";
import { csvText, vergleichTabelle, VERGLEICHE_DE, zahlDe, type AnbieterTabelle, type Quelle } from "@/lib/methodikTabellen";
import { VL_PUNKTE } from "@/data/vlAngebot";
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
 * Stand Dezember 2026 (Release 2, Elias SEO115-16): je Vergleich und je Anbieter eine Punkte-Tabelle mit Wert, Punkten und Quelle, der Rechenweg zur Note
 * und eine CSV zum Herunterladen (`src/lib/methodikTabellen.ts`). Stand 07.12.2026 (Elias SEO115-09): kurz und ruhig. Kriterien, Bewertung, Gewichte, die Reihenfolge nach der gerechneten Note und ein Satz, dass die
 * Provision weder Note noch Platz ändert (`UNABHAENGIG_SATZ`, steht nur hier und in der Frage „Wie entsteht die Reihenfolge?“). Jeder Satz hat eine Regel in
 * `src/lib/rangfolge.ts`. Kein Abschnitt über Abweichungen, Handarbeit oder Partnerlinks, kein Änderungsprotokoll der Rechenregeln.
 */

/** Stand der Methodik, steht klein unter der Einleitung. Bei jeder Änderung der Regeln neu setzen. */
export const METHODIK_STAND = METHODIK_DEPOT_STAND;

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

/** Depot Deutschland (Release 2, Regel 22): Gewichte der Kostenmerkmale plus Handelsplätze, Kundenservice und Sitz. Edelmetalle zählen nur Kostenmerkmale (Regel 21). */
export const KOSTEN_MAX_DEPOT = summe(KOSTEN_GEWICHT) + summe(ZUSATZ_GEWICHT);
export const KOSTEN_MAX_EDELMETALL = summe(nurKosten(EDELMETALL_FINANZ_MAX));

const kategorien = [
  {
    titel: "Depot",
    to: "/vergleich/depot",
    halal: [
      `Halal-Anlagen: wie viele der 22 Anlagen aus unserem Halal-Anlagen-Vergleich kaufbar sind, getrennt nach 12 ETFs und Fonds, 3 Sukuk und 7 Edelmetallen, je 1 Punkt, dazu der Royal Mint Gold-ETC mit ${zahlDe(GEWICHT_ROYAL_MINT_DEPOT)} Punkten, 100 %`,
    ],
    finanz: `Depotgebühr ${KOSTEN_GEWICHT.depotgebuehr}, Orderkosten ${zahlDe(KOSTEN_GEWICHT.orderPauschal + KOSTEN_GEWICHT.orderProzent, 1)} (feste Gebühr ${zahlDe(KOSTEN_GEWICHT.orderPauschal, 1)}, Prozent ${KOSTEN_GEWICHT.orderProzent}), Sparplankosten ${KOSTEN_GEWICHT.etfSparplanPauschal + KOSTEN_GEWICHT.etfSparplanProzent} (feste Gebühr ${KOSTEN_GEWICHT.etfSparplanPauschal}, Prozent ${KOSTEN_GEWICHT.etfSparplanProzent}), Steuer wird abgeführt ${KOSTEN_GEWICHT.kapest}, Handelsplätze ${ZUSATZ_GEWICHT.handelsplaetze}, Kundenservice-Wege ${ZUSATZ_GEWICHT.kundenservice}, Sitz der depotführenden Bank in Deutschland ${ZUSATZ_GEWICHT.sitz}. Die feste Orderkostenstufe: ${ORDER_STUFEN.map(([bis, p]) => (bis === 0 ? `0 € ${p} Punkte` : `bis ${bis} € ${p}`)).join(", ")}, darüber ${ORDER_UEBER} (von höchstens ${ORDER_MAX}). Für kleine Orders zählt eine Mindestgebühr oder ein Zuschlag unter 500 € wie eine feste Gebühr. Versteckte Gebühren kosten Punkte. Gilt auch für den ETF-Sparplan-Vergleich.`,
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


/* ------------------------------------------------------------------------- Punkte-Tabellen je Anbieter */

/** Gedankenstriche stehen nirgends auf der Seite, auch nicht in Werten aus den Daten. */
const rein = (s: string) => s.replace(/\s*[–—]\s*/g, " bis ").replace(/\s+/g, " ").trim();

const host = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
};

const QuelleZelle = ({ q }: { q: Quelle | null }) => {
  if (!q || (!q.url && !q.text)) return <>kein Beleg, zählt 0 Punkte</>;
  const stand = q.stand ? `, Stand ${q.stand}` : "";
  return q.url ? (
    <>
      <a href={q.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all">
        {host(q.url)}
      </a>
      {stand}
    </>
  ) : (
    <>
      {rein(q.text ?? "")}
      {stand}
    </>
  );
};

/** Zahl mit höchstens zwei Nachkommastellen, ohne überflüssige Nullen: 12, 7,5, 10,25. */
const kurz = (x: number) => zahlDe(x).replace(/,00$/, "").replace(/(,\d)0$/, "$1");
const punkteText = (punkte: number, max: number) => (max > 0 ? `${kurz(punkte)} von ${kurz(max)}` : kurz(punkte));

const AnbieterKarte = ({ a, vergleich }: { a: AnbieterTabelle; vergleich: string }) => {
  // Die Tabelle entsteht erst beim Öffnen: Die Seite führt rund 250 Anbieter und bleibt so leicht.
  const [offen, setOffen] = useState(false);
  const gruppen = [
    { id: "halal", titel: "Halal-Teil" },
    { id: "kosten", titel: "Kosten-Teil" },
  ] as const;
  return (
    <details
      id={`${vergleich}-${a.id}`}
      className="rounded-lg border border-border bg-background px-4 py-3"
      onToggle={(e) => setOffen((e.currentTarget as HTMLDetailsElement).open)}
    >
      <summary className="cursor-pointer text-[15px] font-semibold text-foreground">
        Platz {a.platz}: {rein(`${a.name} ${a.produkt}`)}, Note {zahlDe(a.note)}
      </summary>
      {offen && (
      <>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
          <caption className="pb-2 text-left text-[13px] text-muted-foreground">
            Punkte von {rein(`${a.name} ${a.produkt}`)}
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="py-2 pr-3 font-semibold text-foreground">Kriterium</th>
              <th scope="col" className="py-2 pr-3 font-semibold text-foreground">Wert</th>
              <th scope="col" className="py-2 pr-3 font-semibold text-foreground">Punkte</th>
              <th scope="col" className="py-2 font-semibold text-foreground">Quelle</th>
            </tr>
          </thead>
          <tbody>
            {gruppen.map((g) => {
              const zeilen = a.zeilen.filter((z) => z.gruppe === g.id);
              return zeilen.length === 0 ? null : (
                <Fragment key={g.id}>
                  <tr className="bg-accent/40">
                    <th scope="colgroup" colSpan={4} className="py-1.5 pr-3 text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {g.titel}
                    </th>
                  </tr>
                  {zeilen.map((z) => (
                    <tr key={`${g.id}-${z.kriterium}`} className="border-b border-border align-top">
                      <th scope="row" className="py-1.5 pr-3 font-normal text-foreground">{z.kriterium}</th>
                      <td className="py-1.5 pr-3">{rein(z.wert)}</td>
                      <td className="py-1.5 pr-3 whitespace-nowrap">{punkteText(z.punkte, z.max)}</td>
                      <td className="py-1.5"><QuelleZelle q={z.quelle} /></td>
                    </tr>
                  ))}
                </Fragment>
              );
            })}
            <tr className="border-b border-border">
              <th scope="row" className="py-1.5 pr-3 font-semibold text-foreground">Halal-Teil</th>
              <td className="py-1.5 pr-3" />
              <td className="py-1.5 pr-3 whitespace-nowrap font-semibold">{punkteText(a.halal, 5)}</td>
              <td className="py-1.5" />
            </tr>
            <tr className="border-b border-border">
              <th scope="row" className="py-1.5 pr-3 font-semibold text-foreground">Kosten-Teil</th>
              <td className="py-1.5 pr-3" />
              <td className="py-1.5 pr-3 whitespace-nowrap font-semibold">{punkteText(a.kosten, 5)}</td>
              <td className="py-1.5" />
            </tr>
            <tr>
              <th scope="row" className="py-1.5 pr-3 font-semibold text-foreground">Note</th>
              <td className="py-1.5 pr-3" />
              <td className="py-1.5 pr-3 whitespace-nowrap font-semibold">{punkteText(a.note, 5)}</td>
              <td className="py-1.5" />
            </tr>
          </tbody>
        </table>
      </div>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-[14px] text-foreground/90">
        {a.schritte.map((s) => (
          <li key={s}>{rein(s)}</li>
        ))}
      </ol>
      </>
      )}
    </details>
  );
};

/** CSV zum Herunterladen: Die Datei entsteht erst beim Klick aus denselben Zahlen wie die Tabellen. */
const CsvKnopf = ({ id, text }: { id: string; text: () => string }) => (
  <button
    type="button"
    className="text-[15px] font-semibold text-primary hover:underline"
    onClick={() => {
      const url = URL.createObjectURL(new Blob([text()], { type: "text/csv;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `finanzmuslim-methodik-${id}-2026-12.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }}
  >
    CSV herunterladen
  </button>
);

const TabellenAbschnitt = () => {
  const tabellen = useMemo(() => VERGLEICHE_DE.map((v) => vergleichTabelle(v, DATENSTAND)), []);
  return (
    <section className="mt-10 space-y-8" id="punkte-je-anbieter">
      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-foreground">Die Punkte je Anbieter</h2>
        <p className="text-[16px] leading-[26px] text-foreground/90">
          Jede Tabelle zeigt, wie die Note eines Anbieters entsteht: Kriterium, Wert, Punkte und Quelle mit Link und Stand, darunter der Rechenweg.
        </p>
      </div>
      {tabellen.map((t, i) => (
        <div key={t.id} id={`tabelle-${t.id}`} className="space-y-3 scroll-mt-24">
          <h3 className="text-lg font-bold text-foreground">
            <Link to={t.to} className="hover:text-primary">{t.titel}</Link>
            <span className="ml-2 text-[14px] font-normal text-muted-foreground">{t.anbieter.length} Anbieter</span>
          </h3>
          <p className="text-[15px]">
            <CsvKnopf id={t.id} text={() => csvText(t)} />
          </p>
          <div className="space-y-2">
            {t.anbieter.map((a) => (
              <AnbieterKarte key={a.id} a={a} vergleich={VERGLEICHE_DE[i].id} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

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
          nach festen Regeln. Alle Anbieter bewerten wir nach denselben festen Kriterien, jede Zahl mit Quelle, nachrechenbar.
          Die Note wird gerechnet, die Liste ordnet nach der Note. {UNABHAENGIG_SATZ}{" "}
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
          <strong>Drittens: feste Gewichte.</strong> Im Depot-Vergleich zählt jede kaufbare Anlage einen Punkt, der Royal Mint
          Gold-ETC {zahlDe(GEWICHT_ROYAL_MINT_DEPOT)} Punkte. Im Edelmetall-Vergleich und in den Listen für Österreich und die Schweiz
          zählt ein Halal-ETF oder Fonds doppelt so viel wie ein Sukuk oder ein Edelmetall, der Royal Mint Gold-ETC wie ein ETF.
          Räumt dir ein Depot ab Start einen Kredit ein oder ein Girokonto einen Dispo, den du abschalten kannst, zählen die
          Halal-Merkmale 10 % weniger.
        </p>
        <p>
          <strong>Dazu das Halal-Extra (seit 06.12.2026).</strong> Wer ein Halal-Angebot hat, das es in einem Vergleich
          höchstens bei zwei Anbietern gibt, bekommt 0,5 Punkte auf die Note, höchstens bis 5. Heute ist das die KT Bank im
          Girokonto- und Geschäftskonto-Vergleich mit Islamic Banking.
        </p>
        <p>
          <strong>Vermögenswirksame Leistungen.</strong> Hat ein Depot belegt vermögenswirksame Leistungen, steht seine Note
          {" "}{zahlDe(VL_PUNKTE, 1)} Punkte höher, angezeigt höchstens 5,0.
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

      <TabellenAbschnitt />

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
          Edelmetallen zählt nur, was dich Geld kostet: App-Bewertung, Handelsplätze
          und Service-Wege fließen dort nicht in die Note. Im Depot-Vergleich und im ETF-Sparplan-Vergleich kommen Handelsplätze,
          Kundenservice-Wege und der Sitz der depotführenden Bank dazu, die App-Bewertung zählt dort nicht.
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
          Die Liste ordnet nach der Note. Im Depot-Vergleich und im ETF-Sparplan-Vergleich entscheidet die genaue Note mit allen Nachkommastellen.
          In Girokonto und Krypto zählt die Note, die du siehst: eine Stelle nach dem Komma, abgerundet. Bei gleicher angezeigter Note entscheidet dort die genaue Note.
          In den übrigen Vergleichen entscheidet gleich die genaue Note. Ist sie gleich, folgt im Depot-Vergleich und im ETF-Sparplan-Vergleich der Name, sonst folgen Kosten, Halal-Teil, bei Konten und Krypto Kleinigkeiten wie die App-Bewertung, und zuletzt der Name.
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
