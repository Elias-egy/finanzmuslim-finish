import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import { NurDeutschlandZeile } from "@/components/land/LandKnopf";
import { Sterne } from "@/components/vergleich/VergleichsBausteine";
import {
  DEPOTS_IM_VERGLEICH,
  NR1,
  NR1_KURZ,
  NR1_SCHRITTE,
  NR2,
  SB_PFAD,
  SB_SRC,
  sbLink,
  type Merkmal,
} from "@/data/sparkassenBroker";
import { ereignis } from "@/lib/messung";

/**
 * /sparkassen-broker: „Warum der S Broker meine Nummer 1 ist“ (DM2, Elias 30.11.2026), eine kleine Brücke zum Verschicken,
 * nicht im Hauptsystem (noindex, nicht in der Sitemap). Aufbau wie die Schwesterseite /norisbank, die Elias gut findet
 * („Das passt mit Norris Bank … der S-Broker sieht viel unübersichtlicher aus“): Titel mittig, Anbieter-Schild, Platz und
 * Note mit Sternen wie im Vergleich („die Sterne immer dazu packen“), vier Punkte mit Haken, Knopf, „Alle Kriterien im
 * Check“, Knopf, „Bereit?“ mit drei Schritten, Knopf, darunter klein die Nummer 2. Werte aus src/data/sparkassenBroker.ts.
 */

const Haken = ({ className = "h-5 w-5" }: { className?: string }) => (
  <Check className={`${className} shrink-0 text-gain`} strokeWidth={3} aria-label="ja" />
);

const STELLE = { oben: SB_SRC.kopf, mitte: SB_SRC.warum, ende: SB_SRC.ende } as const;

/** Knopf zum Angebot wie auf der Norisbank-Seite, Ziel /out/s-broker wie im Depot-Vergleich. */
const Angebot = ({ stelle }: { stelle: keyof typeof STELLE }) => (
  <div className="mx-auto flex w-full max-w-[460px] flex-col items-center gap-3" data-sb-knopf={STELLE[stelle]}>
    <p className="text-[14px] leading-tight text-muted-foreground">Werbung/Affiliate-Link. Gleiche Konditionen, keine Mehrkosten.</p>
    <a
      href={sbLink(NR1.out, STELLE[stelle])}
      rel="sponsored noopener"
      onClick={() => ereignis("partner_klick", { anbieter: NR1.out, knopf: STELLE[stelle], weg: "out", von: "sparkassen-broker" })}
      className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-8 py-4 text-[17px] font-bold tracking-normal text-primary-foreground transition-colors hover:bg-primary-hover md:text-[18px]"
    >
      Beim S Broker eröffnen →<sup className="ml-0.5 text-[12px]">*</sup>
    </a>
    <p className="text-[14px] leading-tight text-muted-foreground">Kapitalanlagen bergen Risiken.</p>
  </div>
);

/** Zeile wie in „Dein Check“ (src/components/AnbieterCheck.tsx): Name links, Wert grün rechts. */
const ZeileAnsicht = ({ zeile }: { zeile: Merkmal }) => (
  <div className="flex items-start justify-between gap-4 border-b border-border py-3 last:border-b-0">
    <p className="min-w-0 text-[15px] font-medium leading-snug text-foreground">{zeile.titel}</p>
    <span className="shrink-0 text-right text-[15px] font-semibold text-gain">{zeile.wert}</span>
  </div>
);

const GRUPPEN: { titel: string; zeilen: Merkmal[] }[] = [
  { titel: "Halal-Anlagen", zeilen: NR1.halal },
  { titel: "Kosten", zeilen: NR1.kosten },
  { titel: "Ohne Zinsen", zeilen: [] },
  { titel: "Alltag", zeilen: NR1.alltag },
];

const SparkassenBroker = () => (
  <>
    <Seo
      title="Warum der S Broker meine Nummer 1 ist | finanzmuslim"
      description={`Ohne Zinsen nutzbar, ${NR1.halal[0].wert} Islamic ETFs und Fonds, Depot ${NR1.kosten[0].wert}, Order ${NR1.order}. Dazu Smartbroker+ als Nummer 2.`}
      path={SB_PFAD}
      noindex
    />
    <main className="bg-background" data-seite="sparkassen-broker">
      {/* VG21: Besucher aus Österreich sehen oben, dass das Angebot nur für Deutschland gilt, und den Weg zu ihren Depots. */}
      <div className="container pt-4 empty:hidden">
        <NurDeutschlandZeile kategorie="depot" />
      </div>
      {/* S1: Titel mit Anbieter, Platz und Note mit Sternen, vier Punkte, erster Knopf */}
      <section className="bg-background text-foreground" data-sb-kopf>
        <div className="container pb-10 pt-8 md:pb-14 md:pt-12">
          <div className="mx-auto max-w-[820px] text-center">
            <h1 className="headline text-[30px] leading-[1.06] text-foreground sm:text-[38px] md:text-[46px]">
              Warum der S Broker <br className="hidden sm:block" />
              <span className="text-primary">meine Nummer 1 ist.</span>
            </h1>
            <div className="mt-4 flex items-center justify-center">
              {/* Wortmarke statt rundem Zeichen: das runde S-Broker-Logo war im Schild zu klein (Elias, 30.11.2026). */}
              <p className="inline-flex min-h-[42px] items-center gap-2.5 rounded-lg border border-border bg-card py-1.5 pl-3 pr-4 text-[14px] font-semibold text-foreground md:text-[15px]">
                <img src="/logos/sbroker.de.png" alt="S Broker" width={120} height={21} className="h-[20px] w-auto dark:rounded dark:bg-white dark:px-1" />
                Direkt-Depot
              </p>
            </div>
            <p className="mt-3 text-[15px] leading-snug text-foreground md:text-[16px]">
              Platz {NR1.platz} von {DEPOTS_IM_VERGLEICH} im Depot-Vergleich,{" "}
              <span className="inline-flex items-center gap-2 whitespace-nowrap align-middle">
                <b>{NR1.note}</b>
                <Sterne note={NR1.noteWert} />
              </span>
            </p>
          </div>

          <ul className="mx-auto mt-6 max-w-[460px] space-y-2.5" data-sb-punkte>
            {NR1_KURZ.map((p) => (
              <li key={p} className="flex items-start gap-2.5 rounded-lg border border-border bg-card px-4 py-3 text-[16px] font-semibold leading-snug text-foreground">
                <Haken className="mt-0.5 h-5 w-5" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Angebot stelle="oben" />
          </div>
        </div>
      </section>

      {/* S2: Alle Kriterien, Form von „Dein Check“ */}
      <section className="border-t border-border bg-background py-12 md:py-16" data-sb-kriterien>
        <div className="container max-w-[960px]">
          <div className="text-center">
            <h2 className="headline text-3xl md:text-4xl">Alle Kriterien im Check</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px]">
              Dieselben Kriterien wie in meinem Vergleich von {DEPOTS_IM_VERGLEICH} Depots. Gerade für kleine Beträge: Sparplan ab{" "}
              {NR1.sparplanAb} ohne Kosten, eine Order kostet {NR1.order}.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {GRUPPEN.map((g) => (
              <div key={g.titel} className="card-surface p-5 md:p-6" data-sb-gruppe={g.titel}>
                <h3 className="text-[17px] font-bold text-foreground">{g.titel}</h3>
                {g.zeilen.length > 0 ? (
                  <div className="mt-2">
                    {g.zeilen.map((z) => (
                      <ZeileAnsicht key={z.titel} zeile={z} />
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 flex items-start gap-2.5 text-[15px] leading-snug text-foreground">
                    <Haken className="mt-0.5 h-5 w-5" />
                    {NR1.zinsen}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Für alle, die es genau wissen wollen: unscheinbar, ein Klick führt zur Datenbank. */}
          <details className="group card-surface mt-4 p-5 md:p-6" data-sb-anlagen>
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

          <div className="mt-10">
            <Angebot stelle="mitte" />
          </div>
        </div>
      </section>

      {/* S3: Schritte, dann der letzte Knopf */}
      <section className="border-t border-border bg-background py-14 md:py-20" data-sb-schritte>
        <div className="container max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-1.5 text-[11px] font-semibold tracking-wide text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Bereit?
          </span>
          <h2 className="headline mt-5 text-3xl leading-[1.05] text-foreground md:text-5xl">
            In 10 Minuten steht <span className="text-primary">dein Halal-Depot.</span>
          </h2>
          <ol className="mx-auto mt-8 grid max-w-[760px] gap-3 sm:grid-cols-3">
            {NR1_SCHRITTE.map((s, i) => (
              <li key={s.titel} className="rounded-lg border border-border bg-card p-5 text-left">
                <span className="text-[13px] font-semibold text-muted-foreground">Schritt {i + 1}</span>
                <p className="mt-1 text-[16px] font-bold text-foreground">{s.titel}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-snug text-foreground">
            Schon ein Depot? Der Depotübertrag innerhalb Deutschlands kostet nichts.
          </p>
          <div className="mt-8">
            <Angebot stelle="ende" />
          </div>
        </div>
      </section>

      {/* S4: Die Nummer 2, klein */}
      <section className="border-t border-border bg-background py-10 md:py-14" data-sb-nr2>
        <div className="container max-w-[560px]">
          <p className="text-center text-[15px] font-semibold text-muted-foreground">Meine Nummer 2</p>
          <div className="mt-3 rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <AnbieterLogo name={NR2.name} domain={NR2.domain} gross />
              <span className="ml-auto flex shrink-0 flex-col items-end gap-1 text-[14px] font-semibold text-foreground">
                {NR2.note}
                <Sterne note={NR2.noteWert} />
              </span>
            </div>
            <p className="mt-2 text-[15px] font-bold text-foreground">{NR2.name} Depot</p>
            <ul className="mt-2 space-y-1.5">
              {[...NR2.halal, ...NR2.kosten].map((z) => (
                <li key={z.titel} className="flex items-start gap-2 text-[15px] leading-snug text-foreground">
                  <Haken className="mt-0.5 h-4 w-4" />
                  <span>
                    {z.titel}: {z.wert}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[14px] leading-snug text-foreground/80">{NR2.zinsen}</p>
            <p className="mt-4 text-[13px] leading-tight text-muted-foreground">Werbung/Affiliate-Link.</p>
            <a
              href={sbLink(NR2.out, SB_SRC.nr2)}
              rel="sponsored noopener"
              onClick={() => ereignis("partner_klick", { anbieter: NR2.out, knopf: SB_SRC.nr2, weg: "out", von: "sparkassen-broker" })}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-5 text-[15px] font-semibold text-primary transition-colors hover:border-primary"
              data-sb-knopf={SB_SRC.nr2}
            >
              Zu {NR2.name}* <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* S5: Pflichthinweise wie auf der Brückenseite */}
      <section className="border-t border-border/60 bg-surface py-8">
        <div className="container max-w-3xl text-center">
          <p className="text-[13px] leading-relaxed text-foreground/80" data-werbehinweis>
            * Werbung/Affiliate-Link: Eröffnest du über meinen Link, bekomme ich eine Provision. Für dich kostet es nichts extra. Keine
            Anlageberatung.{" "}
            <Link to="/wie-ich-geld-verdiene" className="underline underline-offset-2">
              Wie ich Geld verdiene
            </Link>
          </p>
          <p className="mt-3">
            <Link to="/vergleich/depot" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline">
              Alle {DEPOTS_IM_VERGLEICH} Depots im Vergleich <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </p>
        </div>
      </section>
    </main>
  </>
);

export default SparkassenBroker;
