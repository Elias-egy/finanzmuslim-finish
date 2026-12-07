import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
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
  <div className="flex items-start justify-between gap-4 border-b border-border py-3 last:border-b-0 lg:gap-2 lg:py-1.5">
    <div className="min-w-0">
      <p className="text-[15px] font-medium leading-snug text-foreground lg:text-[14px]">{zeile.titel}</p>
      {zeile.zusatz && <p className="mt-0.5 text-[14px] leading-snug text-foreground/75 lg:text-[12px]">{zeile.zusatz}</p>}
    </div>
    <span className="shrink-0 text-right text-[15px] font-semibold lg:text-[14px]">
      {zeile.wert === null ? <Haken /> : <span className="whitespace-nowrap text-gain">{zeile.wert}</span>}
    </span>
  </div>
);

const NorisbankNummerEins = () => (
  <>
    <Seo
      title="Warum die Norisbank meine Nummer 1 ist | finanzmuslim"
      description={`Komplett zinsfrei, kein Dispo ab Start und 0 € fürs Abheben, Einzahlen und Bezahlen in Fremdwährung: Platz ${NORIS_PLATZ} von ${KONTEN_IM_VERGLEICH} Girokonten.`}
      path="/norisbank"
      noindex
    />
    <main className="bg-background" data-seite="norisbank-nummer-1">
      {/* VG21: Besucher aus Österreich sehen oben, dass das Angebot nur für Deutschland gilt, und den Weg zu ihren Konten. */}
      <div className="container pt-4 empty:hidden">
        <NurDeutschlandZeile kategorie="girokonto" />
      </div>
      {/* S1: Titel mit Anbieter, die vier Kriterien, erster Knopf */}
      <section className="bg-background text-foreground" data-noris-kopf>
        {/* YT13-04 (07.12.2026): am Laptop zwei Spalten, damit Titel, Note, Haken und Knopf in einem Bild stehen (Bildschirm 1.176 × 593 Pixel). */}
        <div className="container pb-10 pt-8 md:pb-14 md:pt-12 lg:pb-6 lg:pt-5">
          <div className="mx-auto lg:grid lg:max-w-[1080px] lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-x-10 lg:gap-y-3">
            <div className="mx-auto max-w-[820px] text-center lg:col-start-1 lg:row-start-1 lg:mx-0 lg:max-w-none lg:pt-4 lg:text-left">
              <h1 className="headline text-[30px] leading-[1.06] text-foreground sm:text-[38px] md:text-[46px] lg:text-[40px]">
                Warum die Norisbank <br className="hidden sm:block" />
                <span className="text-primary">meine Nummer 1 ist.</span>
              </h1>
              <div className="mt-4 flex items-center justify-center lg:justify-start">
                <p className="inline-flex items-center gap-2 rounded-lg border border-border bg-card py-1 pl-1 pr-4 text-[14px] font-semibold text-foreground md:text-[15px]">
                  <span className="-m-1 scale-[0.8]">
                    <AnbieterLogo name="norisbank" domain="norisbank.de" />
                  </span>
                  Top-Girokonto bei norisbank
                </p>
              </div>
              <p className="mt-3 text-[15px] leading-snug text-foreground md:text-[16px] lg:text-[17px]">
                Platz {NORIS_PLATZ} von {KONTEN_IM_VERGLEICH} im Girokonto-Vergleich,{" "}
                <span className="inline-flex items-center gap-2 whitespace-nowrap align-middle">
                  <b>{NORIS_NOTE}</b>
                  <Sterne note={NORIS_NOTE_WERT} />
                </span>
              </p>
            </div>

            <ul className="mx-auto mt-6 max-w-[460px] space-y-2.5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-2 lg:max-w-none lg:space-y-2" data-noris-punkte>
              {NORIS_KURZ.map((p) => (
                <li key={p} className="flex items-start gap-2.5 rounded-lg border border-border bg-card px-4 py-3 text-[16px] font-semibold leading-snug text-foreground lg:py-2.5">
                  <Haken className="mt-0.5 h-5 w-5" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-6 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:self-start">
              <Angebot stelle="oben" />
            </div>
          </div>
        </div>
      </section>

      {/* YT13-04: So entsteht die 4,8, Halal und Kosten in Sternen */}
      <NoteAufbau aufbau={NORIS_AUFBAU} name="die Norisbank" kostenGrund={NORIS_KOSTEN_GRUND} />

      {/* S2: Alle Kriterien, Form von „Dein Check“ */}
      <section className="border-t border-border bg-background py-12 md:py-16 lg:py-6" data-noris-kriterien>
        <div className="container max-w-[960px] lg:max-w-[1240px]">
          <div className="text-center">
            <span className="eyebrow lg:hidden">Dein Check</span>
            <h2 className="headline mt-3 text-3xl md:text-4xl lg:mt-0 lg:text-[32px]">Alle Kriterien im Check</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px] lg:mt-2 lg:text-[15px]">
              Das ist meine Nummer 1 für Muslime, weil sie komplett zinsfrei ist. Und im Alltag ist sie das flexibelste Konto.
              {NORIS_AUFBAU.verluste.length === 0 && " Keine Zeile ist rot: Hier verliert das Konto keinen Punkt."}
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-4 lg:grid-cols-5 lg:gap-2.5">
            {NORIS_GRUPPEN.map((g) => (
              <div key={g.titel} className="card-surface p-5 md:p-6 lg:px-3 lg:py-3" data-noris-gruppe={g.titel}>
                <h3 className="text-[17px] font-bold text-foreground lg:text-[16px]">{g.titel}</h3>
                <div className="mt-2">
                  {g.zeilen.map((z) => (
                    <ZeileAnsicht key={z.titel} zeile={z} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Angebot stelle="mitte" />
          </div>
        </div>
      </section>

      {/* YT13 (06.12.2026): Top-Girokonto und Girokonto Plus getrennt, jeweils mit der Angabe zu den Zinsen (Skript 1, Teil 3). */}
      {NORIS_PLUS.vorhanden && (
        <section className="border-t border-border bg-background py-12 md:py-16 lg:py-6" data-noris-zwei-konten>
          <div className="container max-w-[960px]">
            <div className="text-center">
              <span className="eyebrow lg:hidden">Gleiche Bank, zwei Konten</span>
              <h2 className="headline mt-3 text-3xl md:text-4xl lg:mt-0 lg:text-[32px]">Top-Girokonto oder Girokonto Plus?</h2>
              <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px] lg:mt-2 lg:text-[15px]">
                Die Norisbank hat zwei Girokonten. Nur eins ist meine Nummer 1. Achte beim Eröffnen auf den Namen.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-4">
              <div className="card-surface p-5 md:p-6 lg:py-4" data-noris-top>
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
              <div className="card-surface p-5 md:p-6 lg:py-4" data-noris-plus>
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
