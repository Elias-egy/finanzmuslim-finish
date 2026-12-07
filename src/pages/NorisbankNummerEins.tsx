import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import TitelLogo from "@/components/vergleich/TitelLogo";
import GiroKnopfHinweis from "@/components/GiroKnopfHinweis";
import { NurDeutschlandZeile } from "@/components/land/LandKnopf";
import { Sterne } from "@/components/vergleich/VergleichsBausteine";
import NoteAufbau from "@/components/vergleich/NoteAufbau";
import {
  KONTEN_IM_VERGLEICH,
  NORIS_AUFBAU,
  NORIS_GRUPPEN,
  NORIS_KOSTEN_GRUND,
  NORIS_KURZ,
  NORIS_NOTE,
  NORIS_NOTE_WERT,
  NORIS_OUT,
  NORIS_PLATZ,
  NORIS_PLUS,
  NORIS_SCHRITTE,
  NR2,
  NR2_SRC,
  norisKnopf,
  type Zeile,
} from "@/data/norisbankNummerEins";

/**
 * /norisbank: „Warum die Norisbank meine Nummer 1 ist“ (DM2, Elias 30.11.2026), eine kleine Brücke zum Verschicken.
 * Form der alten Brücken-Unterseiten /dein-investmentstart/<anbieter> (Elias zur Schwesterseite: „Mach es doch wie meine
 * alten Unterseiten … das sieht ja Katastrophe aus mit dem Bild vorne“): Titel mittig mit Anbieter, Kriterien, Knopf,
 * Check-Karten wie „Dein Check“, Schritte, letzter Knopf, darunter klein die Nummer 2. Kein Foto, keine Animation.
 * Werte und Belege: src/data/norisbankNummerEins.ts.
 */

const Haken = ({ className = "h-5 w-5" }: { className?: string }) => (
  <Check className={`${className} shrink-0 text-gain`} strokeWidth={3} aria-label="ja" />
);

/** Knopf zum Angebot wie CtaBlock der Brückenseiten, Ziel /out/norisbank wie im Vergleich. Grüne Meldung zum Tagesgeld (RN21). */
const Angebot = ({ stelle, id }: { stelle: "oben" | "mitte" | "ende"; id?: string }) => (
  <div id={id} className="mx-auto flex w-full max-w-[460px] flex-col items-center gap-3 scroll-mt-24" data-noris-knopf={stelle}>
    {/* Oben steht die grüne Meldung unter dem Knopf, damit der Knopf am Handy im ersten Bildschirm bleibt. */}
    {stelle !== "oben" && <GiroKnopfHinweis anbieter={NORIS_OUT} className="w-full" />}
    <p className="text-[14px] leading-tight text-muted-foreground">Werbung/Affiliate-Link. Gleiche Konditionen, keine Mehrkosten.</p>
    <Link
      to={norisKnopf(stelle)}
      rel="sponsored"
      className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-8 py-4 text-[17px] font-bold tracking-normal text-primary-foreground transition-colors hover:bg-primary-hover md:text-[18px]"
    >
      Bei norisbank eröffnen →<sup className="ml-0.5 text-[12px]">*</sup>
    </Link>
    {stelle === "oben" && <GiroKnopfHinweis anbieter={NORIS_OUT} className="mt-1 w-full" />}
  </div>
);

/** Zeile wie in „Dein Check“ (src/components/AnbieterCheck.tsx), mit einer kurzen Zeile darunter, wo sie etwas sagt. */
const ZeileAnsicht = ({ zeile }: { zeile: Zeile }) => (
  <div className="flex items-start justify-between gap-4 border-b border-border/70 py-3 last:border-b-0 lg:flex-wrap lg:gap-x-2 lg:gap-y-0.5 lg:py-3">
    <div className="min-w-0 lg:grow lg:basis-24">
      <p className="text-[16px] font-medium leading-snug text-foreground lg:text-[15px]">{zeile.titel}</p>
      {zeile.zusatz && <p className="mt-0.5 text-[14px] leading-snug text-foreground/75 lg:text-[13px]">{zeile.zusatz}</p>}
    </div>
    <span className="shrink-0 text-right text-[16px] font-semibold lg:ml-auto lg:text-[15px]">
      {zeile.wert === null ? <Haken /> : <span className="whitespace-nowrap text-gain">{zeile.wert}</span>}
    </span>
  </div>
);

const NorisbankNummerEins = () => (
  <>
    <Seo
      title="Norisbank Girokonto im Check | finanzmuslim"
      description={`Komplett zinsfrei, kein Dispo ab Start und 0 € fürs Abheben, Einzahlen und Bezahlen in Fremdwährung: Platz ${NORIS_PLATZ} von ${KONTEN_IM_VERGLEICH} Girokonten.`}
      path="/norisbank"
      noindex
    />
    <main className="bg-background" data-seite="norisbank-nummer-1">
      {/* VG21: Besucher aus Österreich sehen oben, dass das Angebot nur für Deutschland gilt, und den Weg zu ihren Konten. */}
      <div className="container pt-4 empty:hidden">
        <NurDeutschlandZeile kategorie="girokonto" />
      </div>
      {/* YT13-09 (Elias 07.12.2026): oben nur der Titel mit Platz und Note, direkt darunter „So entsteht die Note“, Haken und Knopf weiter unten. */}
      <section className="bg-background text-foreground" data-noris-kopf>
        <div className="container pb-8 pt-10 text-center md:pb-10 md:pt-14 lg:pb-6 lg:pt-9">
          {/* YT13-10: Logo links neben dem Titel, wie auf den anderen Detailseiten. YT14-03 (Elias 07.12.2026: „mach norisbank auch nur mit so einer
              überschrift Norisbank Girokonto im Check“): Überschrift in derselben Form wie KontoDetail.tsx. */}
          <div className="mx-auto flex max-w-[1040px] flex-col items-center gap-4 lg:flex-row lg:justify-center lg:gap-3">
            <TitelLogo name="Norisbank" domain="norisbank.de" faktor={1.45} />
            <h1 className="headline text-[30px] leading-[1.08] text-foreground sm:text-[38px] md:text-[46px] lg:text-left lg:text-[40px]">
              Norisbank Girokonto <span className="text-primary">im Check.</span>
            </h1>
          </div>
          <p className="mt-5 text-[16px] leading-snug text-foreground lg:text-[18px]">
            Platz {NORIS_PLATZ} von {KONTEN_IM_VERGLEICH} im Girokonto-Vergleich,{" "}
            <span className="inline-flex items-center gap-2 whitespace-nowrap align-middle">
              <b>{NORIS_NOTE}</b>
              <Sterne note={NORIS_NOTE_WERT} />
            </span>
          </p>
        </div>
      </section>

      {/* YT13-04: So entsteht die Note, Halal und Kosten in Sternen */}
      <NoteAufbau aufbau={NORIS_AUFBAU} name="Norisbank" domain="norisbank.de" kostenGrund={NORIS_KOSTEN_GRUND} />

      {/* S2: Alle Kriterien, Form von „Dein Check“ */}
      <section className="border-t border-border bg-background py-14 md:py-20 lg:py-12" data-noris-kriterien>
        <div className="container max-w-[960px] lg:max-w-[1240px]">
          <div className="text-center">
            <h2 className="headline text-3xl md:text-4xl lg:text-[34px]">Alle Kriterien im Check</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px] lg:text-[16px]">
              Das ist meine Nummer 1 für Muslime, weil sie komplett zinsfrei ist. Und im Alltag ist sie das flexibelste Konto.
              {NORIS_AUFBAU.verluste.length === 0 && " Keine Zeile ist rot: Hier verliert das Konto keinen Punkt."}
            </p>
          </div>
          <div className="mt-9 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:mt-7 lg:grid-cols-5 lg:gap-x-7 lg:gap-y-0">
            {NORIS_GRUPPEN.map((g) => (
              <div key={g.titel} data-noris-gruppe={g.titel}>
                <h3 className="border-b-2 border-foreground/15 pb-2.5 text-[17px] font-bold text-foreground">{g.titel}</h3>
                <div>
                  {g.zeilen.map((z) => (
                    <ZeileAnsicht key={z.titel} zeile={z} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Haken und der eine Knopf, bewusst nach der Note und den Kriterien. */}
      <section className="border-t border-border bg-background py-14 md:py-20 lg:py-10" data-noris-kurz>
        <div className="container max-w-[1040px]">
          <div className="text-center">
            <h2 className="headline text-3xl md:text-4xl lg:text-[34px]">Kurz gesagt</h2>
          </div>
          <ul className="mx-auto mt-9 max-w-[520px] space-y-3 lg:mt-7" data-noris-punkte>
            {NORIS_KURZ.map((p) => (
              <li key={p} className="flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3.5 text-[16px] font-semibold leading-snug text-foreground lg:py-3">
                <Haken className="mt-0.5 h-5 w-5" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-10 lg:mt-8">
            <Angebot stelle="oben" />
          </div>
        </div>
      </section>

      {/* YT13 (06.12.2026): Top-Girokonto und Girokonto Plus getrennt, jeweils mit der Angabe zu den Zinsen (Skript 1, Teil 3). */}
      {NORIS_PLUS.vorhanden && (
        <section className="border-t border-border bg-background py-14 md:py-20 lg:py-12" data-noris-zwei-konten>
          <div className="container max-w-[960px]">
            <div className="text-center">
              <h2 className="headline text-3xl md:text-4xl lg:text-[34px]">Top-Girokonto oder Girokonto Plus?</h2>
              <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px] lg:text-[16px]">
                Die Norisbank hat zwei Girokonten. Nur eins ist meine Nummer 1. Achte beim Eröffnen auf den Namen.
              </p>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-2 lg:mt-7 lg:gap-8">
              <div className="card-surface p-6 lg:py-6" data-noris-top>
                <p className="text-[13px] font-semibold uppercase tracking-wide text-gain">Das nehme ich</p>
                <h3 className="mt-1 text-[19px] font-bold text-foreground">Top-Girokonto</h3>
                <p className="mt-1 text-[15px] text-foreground/80">Die drei Halal-Fragen</p>
                <ul className="mt-3 space-y-2">
                  {["Keine Zinsen auf dein Guthaben", "Kein Dispo ab Start", "Karten ohne Kredit"].map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[15px] leading-snug text-foreground">
                      <Haken className="mt-0.5 h-4 w-4" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-surface p-6 lg:py-6" data-noris-plus>
                <p className="text-[13px] font-semibold uppercase tracking-wide text-loss">Davon rate ich ab</p>
                <h3 className="mt-1 text-[19px] font-bold text-foreground">{NORIS_PLUS.produkt}</h3>
                <p className="mt-1 text-[15px] text-foreground/80">Im Vergleich ganz hinten bei den abgeratenen Konten</p>
                <ul className="mt-3 space-y-2">
                  <li className="flex items-start gap-2 text-[15px] leading-snug text-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-loss" strokeWidth={3} aria-hidden />
                    <span>
                      Zinsen auf dein Guthaben{NORIS_PLUS.zinsSatz ? `, ${NORIS_PLUS.zinsSatz} im Jahr` : ""}
                    </span>
                  </li>
                  <li className="flex items-start gap-2 text-[15px] leading-snug text-foreground">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-loss" strokeWidth={3} aria-hidden />
                    <span>Einen Weg, die Zinsen abzuschalten, nennt die Norisbank nicht</span>
                  </li>
                </ul>
                {NORIS_PLUS.belegUrl && (
                  <p className="mt-3 text-[13px] leading-snug text-muted-foreground">
                    <a href={NORIS_PLUS.belegUrl} rel="noopener noreferrer" target="_blank" className="underline underline-offset-2">
                      Preisaushang der Norisbank
                    </a>
                    , im Vergleich gelesen am {NORIS_PLUS.belegStand}.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* S3: Schritte wie auf der Brückenseite, dann der letzte Knopf */}
      <section className="border-t border-border bg-background py-14 md:py-20" data-noris-schritte>
        <div className="container max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-1.5 text-[11px] font-semibold tracking-wide text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Bereit?
          </span>
          <h2 className="headline mt-5 text-3xl leading-[1.05] text-foreground md:text-5xl">
            In ein paar Minuten <span className="text-primary">eröffnet.</span>
          </h2>
          <ol className="mx-auto mt-8 grid max-w-[760px] gap-3 sm:grid-cols-3">
            {NORIS_SCHRITTE.map((s, i) => (
              <li key={s.titel} className="rounded-lg border border-border bg-card p-5 text-left">
                <span className="text-[13px] font-semibold text-muted-foreground">Schritt {i + 1}</span>
                <p className="mt-1 text-[16px] font-bold text-foreground">{s.titel}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-5 max-w-[560px] text-[16px] leading-snug text-foreground">
            Schon ein Konto? Der Kontowechsel-Service zieht alles für dich um.
          </p>
          <div className="mt-8">
            <Angebot stelle="ende" id="eroeffnen" />
          </div>
        </div>
      </section>

      {/* S4: Die Nummer 2, klein */}
      <section className="border-t border-border bg-background py-10 md:py-14" data-noris-nr2>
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
            <p className="mt-2 text-[15px] font-bold text-foreground">
              {NR2.name} {NR2.produkt}
            </p>
            <ul className="mt-2 space-y-1.5">
              {NR2.punkte.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[15px] leading-snug text-foreground">
                  <Haken className="mt-0.5 h-4 w-4" />
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] leading-tight text-muted-foreground">Werbung/Affiliate-Link.</p>
            <Link
              to={`${NR2.link}?src=${NR2_SRC}`}
              rel="sponsored"
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-5 text-[15px] font-semibold text-primary transition-colors hover:border-primary"
            >
              Zur {NR2.name}* <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* S5: Pflichthinweise wie auf der Brückenseite */}
      <section className="border-t border-border/60 bg-surface py-8">
        <div className="container max-w-3xl text-center">
          <p className="text-[13px] leading-relaxed text-foreground/80" data-werbehinweis>
            * Werbung/Affiliate-Link: Eröffnest du über meinen Link, bekomme ich eine Provision. Für dich kostet es nichts extra.{" "}
            <Link to="/wie-ich-geld-verdiene" className="underline underline-offset-2">
              Wie ich Geld verdiene
            </Link>
          </p>
          <p className="mt-3">
            <Link to="/vergleich/girokonto" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline">
              Alle {KONTEN_IM_VERGLEICH} Girokonten im Vergleich <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </p>
        </div>
      </section>
    </main>
  </>
);

export default NorisbankNummerEins;
