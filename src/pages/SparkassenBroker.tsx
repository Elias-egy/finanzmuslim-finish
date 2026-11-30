import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Seo from "@/components/Seo";
import eliasCutout from "@/assets/elias-freigestellt.webp";
import { DEPOTS_IM_VERGLEICH, NR1, NR2, SB_PFAD, SB_SRC, sbLink, type DepotSeite, type Merkmal } from "@/data/sparkassenBroker";
import { ereignis } from "@/lib/messung";

/**
 * /sparkassen-broker: „Meine Nummer 1: Sparkassen Broker“, darunter Smartbroker+ als Nummer 2 (Elias, DM2 30.11.2026,
 * Vault raw/2026-11-30-elias-dm2-02-antworten-runde1-und-unterseiten.md). Für DMs statt des ganzen Depot-Vergleichs.
 * Erster Schirm wie die Startseite („Es soll wie die Hauptseite aussehen, wo jetzt ein Broker“): Platte mit Titel,
 * Unterzeile, Foto von Elias, Knopf. Darunter die Gründe nach den Kriterien des Vergleichs (Halal, Kosten, Alltag), der
 * Knopf ein zweites Mal, die Anlagen als unscheinbare blaue Links zur Datenbank, dann die Nummer 2. Keine andere
 * Konkurrenz neben dem Knopf. Alle Werte aus `src/data/sparkassenBroker.ts`.
 */

const klick = (d: DepotSeite, stelle: string) =>
  ereignis("partner_klick", { anbieter: d.out, knopf: stelle, weg: "out", von: "sparkassen-broker" });

const Knopf = ({ d, stelle, text }: { d: DepotSeite; stelle: string; text: string }) => (
  <a
    href={sbLink(d.out, stelle)}
    rel="sponsored noopener"
    onClick={() => klick(d, stelle)}
    className="btn-spark h-14 w-full text-[18px] sm:w-full"
    data-sb-knopf={stelle}
  >
    {text}*
    <ArrowRight className="h-5 w-5" aria-hidden />
  </a>
);

/** Eine Gruppe von Gründen: Überschrift, darunter Zeilen mit grünem Haken, Wert fett rechts. */
const Gruppe = ({ titel, zeilen }: { titel: string; zeilen: Merkmal[] }) => (
  <div>
    <h3 className="text-[18px] font-extrabold text-foreground">{titel}</h3>
    <ul className="mt-2 divide-y divide-border rounded-lg border border-border bg-card">
      {zeilen.map((z) => (
        <li key={z.titel} className="flex items-start gap-3 px-4 py-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gain text-white dark:text-[#0B0D12]">
            <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
          </span>
          <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 text-[17px] leading-snug text-foreground">
            <span>{z.titel}</span>
            <b className="text-right font-extrabold">{z.wert}</b>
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
      description={`Warum der S Broker meine Nummer 1 für Muslime ist: ${NR1.halal[0].wert} Islamic ETFs und Fonds, Sukuk, Gold, Depot ${NR1.kosten[0].wert}, Order ${NR1.order}. Dazu Smartbroker+ als Nummer 2.`}
      path={SB_PFAD}
      brotkrumen={[{ name: "Sparkassen Broker", path: SB_PFAD }]}
    />
    <main className="bg-background" data-seite="sparkassen-broker">
      <div className="container space-y-10 py-4 md:space-y-14 md:py-6">
        {/* 1. Erster Schirm wie die Startseite: Platte, Titel, Unterzeile, Foto, Knopf. */}
        <section
          className="relative flex flex-col overflow-hidden rounded-2xl bg-hero px-4 pb-6 pt-8 kurz:pt-6 md:rounded-lg md:bg-card md:px-10 md:py-12 lg:min-h-[480px] lg:justify-center lg:px-12"
          data-sb-kopf
        >
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="max-w-[600px]">
              <h1 className="text-[34px] font-bold leading-[1.1] tracking-tight text-foreground [text-wrap:balance] md:text-[56px] md:leading-[64px]">
                Meine Nummer 1:
                <br /> Sparkassen Broker
              </h1>
              <p className="mt-3 text-[17px] leading-[26px] text-muted-foreground [text-wrap:balance] md:mt-5 md:text-[22px] md:leading-[32px]">
                Islamic ETFs, Sukuk und Gold, dein Guthaben ohne Zinsen. Depot und Sparplan kosten {NR1.kosten[0].wert}.
              </p>
              <div className="mt-4 flex items-end gap-3 md:mt-6">
                <span className="pb-px text-[16px] font-semibold leading-none text-muted-foreground">bei</span>
                <img src="/logos/sbroker.de.png" alt="S Broker" width={180} height={30} className="h-[26px] w-auto rounded dark:bg-white dark:px-1.5 md:h-[32px]" />
              </div>

              {/* Handy: Foto zwischen Logo und Knopf wie auf der Startseite, Name leise daneben. */}
              <div className="relative mt-2 h-[200px] overflow-hidden kurz:h-[150px] [@media(max-height:600px)]:h-[110px] lg:hidden" aria-hidden>
                <img src={eliasCutout} alt="" className="absolute left-[30%] top-[-12%] h-[230%] w-auto max-w-none -translate-x-1/2" loading="eager" />
                <div className="absolute right-1 top-[42%] whitespace-nowrap">
                  <p className="text-[14px] font-bold leading-5 text-foreground">Elias El-Gendy</p>
                  <p className="text-[12px] leading-4 text-muted-foreground">{DEPOTS_IM_VERGLEICH} Depots verglichen</p>
                </div>
              </div>

              <div className="relative z-10 mt-0 lg:mt-8 lg:max-w-[420px]">
                <Knopf d={NR1} stelle={SB_SRC.kopf} text="Beim S Broker eröffnen" />
              </div>
            </div>
          </div>

          {/* Laptop: freigestelltes Foto rechts, bündig auf der Unterkante, Schild wie auf der Startseite. */}
          <div className="pointer-events-none absolute bottom-0 right-6 hidden h-[calc(100%-32px)] max-h-[505px] w-[440px] max-w-[48%] lg:block xl:right-[calc((100%-1200px)/2)] xl:w-[500px]">
            <div className="h-full w-full overflow-hidden">
              <img src={eliasCutout} alt="" className="h-[calc(100%*1.45)] w-full object-cover object-top" loading="eager" />
            </div>
            <div className="absolute bottom-10 right-0 rounded-lg border border-border bg-card px-4 py-3">
              <p className="text-[15px] font-bold text-foreground">Elias El-Gendy</p>
              <p className="text-[13px] text-muted-foreground">{DEPOTS_IM_VERGLEICH} Depots verglichen</p>
            </div>
          </div>
        </section>

        {/* 2. Warum die Nummer 1: die Kriterien des Depot-Vergleichs. */}
        <section className="mx-auto w-full max-w-[720px]" data-sb-warum>
          <h2 className="text-[28px] font-extrabold leading-tight text-foreground md:text-[36px]">Warum der S Broker meine Nummer 1 ist</h2>
          <p className="mt-2 text-[18px] leading-snug text-foreground">
            Gerade für kleine Beträge: Sparplan ab {NR1.sparplanAb} ohne Kosten, eine Order kostet {NR1.order}.
          </p>

          <div className="mt-5 rounded-lg border-2 border-gain/40 bg-gain-soft p-4" data-sb-zinsen>
            <p className="text-[18px] font-extrabold text-foreground">Ohne Zinsen</p>
            <p className="mt-1 text-[17px] leading-snug text-foreground">{NR1.zinsen}</p>
          </div>

          <div className="mt-6 grid gap-6">
            <Gruppe titel="Halal-Anlagen" zeilen={NR1.halal} />
            <Gruppe titel="Kosten" zeilen={NR1.kosten} />
            <Gruppe titel="Alltag" zeilen={NR1.alltag} />
          </div>

          <p className="mt-6 text-[17px] leading-snug text-foreground">
            <b>Schon ein Depot?</b> Der Depotübertrag innerhalb Deutschlands kostet nichts. Deine Anlagen ziehen um, wie sie sind.
          </p>

          <div className="mt-6">
            <Knopf d={NR1} stelle={SB_SRC.warum} text="Beim S Broker eröffnen" />
          </div>

          {/* Für alle, die es genau wissen wollen: die Anlagen unscheinbar als blaue Links zur Datenbank. */}
          <details className="group mt-6" data-sb-anlagen>
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-1 text-[16px] font-semibold text-primary">
              Alle {NR1.anlagen.length} Halal-Anlagen beim S Broker
              <ArrowRight className="h-4 w-4 transition-transform group-open:rotate-90" aria-hidden />
            </summary>
            <ul className="mt-2 space-y-1.5 text-[15px] leading-snug">
              {NR1.anlagen.map((a) => (
                <li key={a.slug}>
                  <Link to={`/halal-anlagen/${a.slug}`} className="text-primary underline-offset-4 hover:underline">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </section>

        {/* 3. Die Nummer 2. */}
        <section className="mx-auto w-full max-w-[720px]" data-sb-nr2>
          <h2 className="text-[26px] font-extrabold leading-tight text-foreground md:text-[32px]">Meine Nummer 2: Smartbroker+</h2>
          <div className="mt-4 rounded-lg border border-border bg-card p-4 md:p-6">
            <img
              src="/bilder/logos/smartbroker-plus-wortmarke.svg"
              alt="Smartbroker+"
              width={210}
              height={25}
              className="h-[22px] w-auto rounded dark:box-content dark:bg-white dark:px-1.5 dark:py-1"
            />
            <p className="mt-3 text-[17px] leading-snug text-foreground">
              Alle {NR2.halal[1].wert.split(" von ")[1]} Sukuk, Sparplan schon ab {NR2.sparplanAb}.
            </p>
            <ul className="mt-3 grid gap-x-6 gap-y-2 text-[16px] leading-snug text-foreground sm:grid-cols-2">
              {[...NR2.halal, ...NR2.kosten].map((z) => (
                <li key={z.titel} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gain" strokeWidth={3} aria-hidden />
                  <span>
                    {z.titel}: <b>{z.wert}</b>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[16px] leading-snug text-foreground">{NR2.zinsen}</p>
            <div className="mt-4">
              <Knopf d={NR2} stelle={SB_SRC.nr2} text="Bei Smartbroker+ eröffnen" />
            </div>
          </div>
        </section>

        {/* 4. Wer alles sehen will, und der Hinweis zu den Links. */}
        <section className="mx-auto w-full max-w-[720px] pb-8" data-sb-ende>
          <Link
            to={`/vergleich/depot?src=${SB_SRC.vergleich}`}
            className="inline-flex min-h-[44px] items-center gap-1 text-[16px] font-semibold text-primary hover:underline"
          >
            Alle {DEPOTS_IM_VERGLEICH} Depots im Vergleich
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <p className="mt-4 text-[14px] leading-snug text-foreground/80" data-werbehinweis>
            * Werbung: Eröffnest du über meinen Link ein Depot, bekomme ich eine Provision, für dich ohne Mehrkosten. Keine
            Anlageberatung. Zahlen aus meinem Depot-Vergleich. Investieren birgt Verlustrisiken.
          </p>
        </section>
      </div>
    </main>
  </>
);

export default SparkassenBroker;
