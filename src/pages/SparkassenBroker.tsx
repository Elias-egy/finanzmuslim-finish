import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import { DEPOTS_IM_VERGLEICH, NR1, NR2, SB_PFAD, SB_SRC, sbLink, type DepotSeite, type Merkmal } from "@/data/sparkassenBroker";
import { ereignis } from "@/lib/messung";

/**
 * /sparkassen-broker: kleine Brücken-Unterseite zum Verschicken, „Meine Nummer 1: Sparkassen Broker“, darunter
 * Smartbroker+ als Nummer 2. Nicht im Hauptsystem: kein Link von der Seite, nicht in der Sitemap, noindex.
 * Elias, 30.11.2026 (DM2): „Mach es doch wie meine alten Unterseiten. … das sieht ja Katastrophe aus mit dem Bild vorne.
 * Das sieht ja aus wie meine Hauptseite. … eine kleine Unterseite wieder … was eigentlich die Brücke war, dass wir sie
 * trotzdem haben zum Verschicken, auch wenn sie nicht im Hauptsystem ist. Aber dass man sie so formuliert, dass sie den
 * Vorverkauf anständig macht, und dann halt die Nummer 2 noch zeigt.“
 * Form wie die alte Brücke /dein-investmentstart/s-broker (Kopf mittig, Titel mit blauer zweiter Zeile, Anbieter-Schild,
 * Knopf mit Werbe- und Risikozeile, Check-Karten), kein Foto, kein Video. Werte aus `src/data/sparkassenBroker.ts`.
 */

const klick = (d: DepotSeite, stelle: string) =>
  ereignis("partner_klick", { anbieter: d.out, knopf: stelle, weg: "out", von: "sparkassen-broker" });

/** Knopf wie der CtaBlock der alten Brücke: Werbezeile darüber, Risikozeile darunter. */
const Knopf = ({ d, stelle, text, zeilen = true }: { d: DepotSeite; stelle: string; text: string; zeilen?: boolean }) => (
  <div className="flex flex-col items-center gap-3">
    {zeilen && <p className="text-[14px] leading-tight text-muted-foreground">Werbung/Affiliate-Link. Gleiche Konditionen, keine Mehrkosten.</p>}
    <a
      href={sbLink(d.out, stelle)}
      rel="sponsored noopener"
      onClick={() => klick(d, stelle)}
      className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-8 py-4 text-[17px] font-bold text-primary-foreground transition-colors hover:bg-primary-hover sm:w-auto sm:min-w-[380px] md:text-[18px]"
      data-sb-knopf={stelle}
    >
      {text} →
    </a>
    {zeilen && <p className="text-[14px] leading-tight text-muted-foreground">Kapitalanlagen bergen Risiken.</p>}
  </div>
);

/** Eine Karte mit Haken je Zeile, Wert fett rechts. */
const Karte = ({ titel, zeilen }: { titel: string; zeilen: Merkmal[] }) => (
  <div className="card-surface p-5 md:p-6">
    <h3 className="text-[17px] font-bold text-foreground">{titel}</h3>
    <ul className="mt-2">
      {zeilen.map((z) => (
        <li key={z.titel} className="flex items-start gap-3 border-b border-border py-3 last:border-b-0">
          <Check className="mt-0.5 h-5 w-5 shrink-0 text-gain" strokeWidth={3} aria-hidden />
          <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 text-[16px] leading-snug text-foreground">
            <span>{z.titel}</span>
            <b className="text-right font-bold">{z.wert}</b>
          </span>
        </li>
      ))}
    </ul>
  </div>
);

const SparkassenBroker = () => (
  <>
    <Seo
      title="Meine Nummer 1: Sparkassen Broker | finanzmuslim"
      description={`Warum der S Broker meine Nummer 1 ist: ohne Zinsen, ${NR1.halal[0].wert} Islamic ETFs und Fonds, Depot ${NR1.kosten[0].wert}, Order ${NR1.order}. Dazu Smartbroker+ als Nummer 2.`}
      path={SB_PFAD}
      noindex
    />
    <main className="bg-background" data-seite="sparkassen-broker">
      {/* Kopf wie die alte Brücke: mittig, Titel, Anbieter-Schild, Knopf. */}
      <section className="container pb-8 pt-8 md:pb-12 md:pt-12" data-sb-kopf>
        <div className="mx-auto max-w-[820px] text-center">
          <h1 className="headline text-[30px] leading-[1.06] text-foreground sm:text-[38px] md:text-[46px]">
            Meine Nummer 1:<br />
            <span className="text-primary">der Sparkassen Broker.</span>
          </h1>
          <div className="mt-4 flex justify-center">
            <p className="inline-flex items-center gap-2 rounded-lg border border-border bg-card py-1 pl-1 pr-4 text-[14px] font-semibold text-foreground md:text-[15px]">
              <span className="-m-1 scale-[0.8]">
                <AnbieterLogo name={NR1.name} domain={NR1.domain} />
              </span>
              bei {NR1.name}
            </p>
          </div>
          <p className="mx-auto mt-5 max-w-[560px] text-[17px] leading-snug text-foreground md:text-[19px]">
            Ohne Zinsen, Islamic ETFs, Sukuk und Gold, Depot und Sparplan für {NR1.kosten[0].wert}. Gerade für kleine Beträge: Sparplan
            ab {NR1.sparplanAb}, eine Order kostet {NR1.order}.
          </p>
          <div className="mt-6">
            <Knopf d={NR1} stelle={SB_SRC.kopf} text="Beim S Broker eröffnen" />
          </div>
        </div>
      </section>

      {/* Vorverkauf: die Kriterien des Depot-Vergleichs mit Haken. */}
      <section className="bg-background py-10 md:py-14" data-sb-warum>
        <div className="container max-w-[960px]">
          <div className="text-center">
            <h2 className="headline text-3xl md:text-4xl">Warum der S Broker meine Nummer 1 ist</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] text-muted-foreground md:text-[17px]">
              Dieselben Kriterien wie in meinem Vergleich von {DEPOTS_IM_VERGLEICH} Depots.
            </p>
          </div>

          <div className="mx-auto mt-8 max-w-[720px] rounded-lg border-2 border-gain/40 bg-gain-soft p-5" data-sb-zinsen>
            <p className="flex items-center gap-2 text-[17px] font-bold text-foreground">
              <Check className="h-5 w-5 shrink-0 text-gain" strokeWidth={3} aria-hidden />
              Ohne Zinsen nutzbar
            </p>
            <p className="mt-1 text-[16px] leading-snug text-foreground">{NR1.zinsen}</p>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <Karte titel="Halal-Anlagen" zeilen={NR1.halal} />
            <Karte titel="Kosten" zeilen={NR1.kosten} />
          </div>
          <div className="mt-4">
            <Karte titel="Alltag" zeilen={NR1.alltag} />
          </div>

          <p className="mx-auto mt-6 max-w-[720px] text-center text-[16px] leading-snug text-foreground">
            <b>Schon ein Depot?</b> Der Depotübertrag innerhalb Deutschlands kostet nichts. Deine Anlagen ziehen um, wie sie sind.
          </p>

          <div className="mt-8">
            <Knopf d={NR1} stelle={SB_SRC.warum} text="Beim S Broker eröffnen" />
          </div>

          {/* Für alle, die es genau wissen wollen: unscheinbar, ein Klick führt zur Datenbank. */}
          <details className="group mx-auto mt-8 max-w-[720px] card-surface p-5 md:p-6" data-sb-anlagen>
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 text-[17px] font-bold text-foreground">
              Diese {NR1.anlagen.length} Halal-Anlagen gibt es beim S Broker
              <span className="text-primary transition-transform group-open:rotate-180" aria-hidden>
                ↓
              </span>
            </summary>
            <div className="mt-3 flex flex-wrap gap-2">
              {NR1.anlagen.map((a) => (
                <Link
                  key={a.slug}
                  to={`/halal-anlagen/${a.slug}`}
                  className="rounded-lg border border-border bg-card px-3 py-1.5 text-[14px] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {a.name}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* Die Nummer 2, klein. */}
      <section className="bg-background pb-10 md:pb-14" data-sb-nr2>
        <div className="container max-w-[720px]">
          <div className="card-surface p-5 md:p-6">
            <div className="flex items-center gap-3">
              <AnbieterLogo name={NR2.name} domain={NR2.domain} />
              <h2 className="text-[20px] font-bold leading-tight text-foreground md:text-[22px]">Meine Nummer 2: {NR2.name}</h2>
            </div>
            <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-[15px] leading-snug text-foreground sm:grid-cols-2">
              {[...NR2.halal, ...NR2.kosten].map((z) => (
                <li key={z.titel} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gain" strokeWidth={3} aria-hidden />
                  <span>
                    {z.titel}: <b>{z.wert}</b>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[15px] leading-snug text-foreground">{NR2.zinsen}</p>
            <div className="mt-4">
              <Knopf d={NR2} stelle={SB_SRC.nr2} text="Bei Smartbroker+ eröffnen" zeilen={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Schluss wie die alte Brücke: noch einmal der Knopf, dann der Hinweis. */}
      <section className="border-t border-border bg-background py-10 md:py-14" data-sb-ende>
        <div className="container max-w-2xl text-center">
          <h2 className="headline text-2xl md:text-3xl">Bereit? Dann jetzt, in einem Rutsch.</h2>
          <div className="mt-6">
            <Knopf d={NR1} stelle={SB_SRC.ende} text="Beim S Broker eröffnen" />
          </div>
          <p className="mt-8 text-[13px] leading-relaxed text-muted-foreground" data-werbehinweis>
            Keine Anlageberatung. Diese Seite enthält Werbung/Affiliate-Links zu S Broker und Smartbroker+. Zahlen aus meinem
            Depot-Vergleich. <Link to="/wie-ich-geld-verdiene" className="underline underline-offset-2">Wie ich Geld verdiene</Link>
          </p>
        </div>
      </section>
    </main>
  </>
);

export default SparkassenBroker;
