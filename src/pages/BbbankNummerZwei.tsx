import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import GiroKnopfHinweis from "@/components/GiroKnopfHinweis";
import { NurDeutschlandZeile } from "@/components/land/LandKnopf";
import { Sterne } from "@/components/vergleich/VergleichsBausteine";
import {
  BB_GRUPPEN,
  BB_KURZ,
  BB_NOTE,
  BB_NOTE_WERT,
  BB_NR1_PFAD,
  BB_OUT,
  BB_PASST,
  BB_PASST_NICHT,
  BB_PLATZ,
  BB_PRAEMIE_ZEILE,
  BB_SCHRITTE,
  KONTEN_IM_VERGLEICH,
  bbKnopf,
  type Zeile,
} from "@/data/bbbankNummerZwei";

/**
 * /bbbank: „Warum die BBBank meine Nummer 2 ist“ (LGA-04, Elias 22.12.2026), eine kleine Brücke zum Verschicken in DMs,
 * statt der Top 3. Gleiche Form und gleicher Look wie /norisbank (src/pages/NorisbankNummerEins.tsx): Titel mit Anbieter,
 * Sterne, Kurzpunkte, Knopf, dazu „Das passt zu dir, wenn“ (Filiale), alle Kriterien, Schritte, letzter Knopf.
 * Kein Foto, keine Animation. Werte und Belege: src/data/bbbankNummerZwei.ts.
 */

const Haken = ({ className = "h-5 w-5" }: { className?: string }) => (
  <Check className={`${className} shrink-0 text-gain`} strokeWidth={3} aria-label="ja" />
);

/** Knopf zum Angebot wie auf /norisbank, Ziel /out/bbbank-bettersmart wie im Vergleich. Grüne Meldung zum Tagesgeld (RN21). */
const Angebot = ({ stelle, id }: { stelle: "oben" | "mitte" | "ende"; id?: string }) => (
  <div id={id} className="mx-auto flex w-full max-w-[460px] flex-col items-center gap-3 scroll-mt-24" data-bb-knopf={stelle}>
    {stelle !== "oben" && <GiroKnopfHinweis anbieter={BB_OUT} className="w-full" />}
    <p className="text-[14px] leading-tight text-muted-foreground">Werbung/Affiliate-Link. Gleiche Konditionen, keine Mehrkosten.</p>
    <Link
      to={bbKnopf(stelle)}
      rel="sponsored"
      className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-8 py-4 text-[17px] font-bold tracking-normal text-primary-foreground transition-colors hover:bg-primary-hover md:text-[18px]"
    >
      Bei der BBBank eröffnen →<sup className="ml-0.5 text-[12px]">*</sup>
    </Link>
    {stelle === "oben" && <GiroKnopfHinweis anbieter={BB_OUT} className="mt-1 w-full" />}
  </div>
);

/** Zeile wie in „Dein Check“ (src/components/AnbieterCheck.tsx), mit einer kurzen Zeile darunter, wo sie etwas sagt. */
const ZeileAnsicht = ({ zeile }: { zeile: Zeile }) => (
  <div className="flex items-start justify-between gap-4 border-b border-border py-3 last:border-b-0">
    <div className="min-w-0">
      <p className="text-[15px] font-medium leading-snug text-foreground">{zeile.titel}</p>
      {zeile.zusatz && <p className="mt-0.5 text-[14px] leading-snug text-foreground/75">{zeile.zusatz}</p>}
    </div>
    <span className="shrink-0 text-right text-[15px] font-semibold">
      {zeile.wert === null ? <Haken /> : <span className="whitespace-nowrap text-gain">{zeile.wert}</span>}
    </span>
  </div>
);

const BbbankNummerZwei = () => (
  <>
    <Seo
      title="Warum die BBBank meine Nummer 2 ist | finanzmuslim"
      description={`Komplett zinsfrei, kein Dispo ab Start, kostenlos Bargeld einzahlen in der Filiale: Platz ${BB_PLATZ} von ${KONTEN_IM_VERGLEICH} Girokonten.`}
      path="/bbbank"
      noindex
    />
    <main className="bg-background" data-seite="bbbank-nummer-2">
      {/* VG21: Besucher aus Österreich sehen oben, dass das Angebot nur für Deutschland gilt, und den Weg zu ihren Konten. */}
      <div className="container pt-4 empty:hidden">
        <NurDeutschlandZeile kategorie="girokonto" />
      </div>
      {/* S1: Titel mit Anbieter, Sterne, die Kurzpunkte, erster Knopf */}
      <section className="bg-background text-foreground" data-bb-kopf>
        <div className="container pb-10 pt-8 md:pb-14 md:pt-12">
          <div className="mx-auto max-w-[820px] text-center">
            <h1 className="headline text-[30px] leading-[1.06] text-foreground sm:text-[38px] md:text-[46px]">
              Warum die BBBank <br className="hidden sm:block" />
              <span className="text-primary">meine Nummer {BB_PLATZ} ist.</span>
            </h1>
            <div className="mt-4 flex items-center justify-center">
              <p className="inline-flex items-center gap-2 rounded-lg border border-border bg-card py-1 pl-1 pr-4 text-[14px] font-semibold text-foreground md:text-[15px]">
                <span className="-m-1 scale-[0.8]">
                  <AnbieterLogo name="BBBank" domain="bbbank.de" />
                </span>
                BetterSmart Konto bei der BBBank
              </p>
            </div>
            <p className="mt-3 text-[15px] leading-snug text-foreground md:text-[16px]">
              Platz {BB_PLATZ} von {KONTEN_IM_VERGLEICH} im Girokonto-Vergleich,{" "}
              <span className="inline-flex items-center gap-2 whitespace-nowrap align-middle">
                <b>{BB_NOTE}</b>
                <Sterne note={BB_NOTE_WERT} />
              </span>
            </p>
          </div>

          <ul className="mx-auto mt-6 max-w-[460px] space-y-2.5" data-bb-punkte>
            {BB_KURZ.map((p) => (
              <li key={p} className="flex items-start gap-2.5 rounded-lg border border-border bg-card px-4 py-3 text-[16px] font-semibold leading-snug text-foreground">
                <Haken className="mt-0.5 h-5 w-5" />
                {p}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-3 max-w-[460px] text-center text-[13px] leading-snug text-muted-foreground" data-bb-praemie>
            {BB_PRAEMIE_ZEILE}
          </p>

          <div className="mt-6">
            <Angebot stelle="oben" />
          </div>
        </div>
      </section>

      {/* S2: Das passt zu dir, wenn … (Filiale) */}
      <section className="border-t border-border bg-background py-12 md:py-16" data-bb-passt>
        <div className="container max-w-[960px]">
          <div className="text-center">
            <span className="eyebrow">Für wen</span>
            <h2 className="headline mt-3 text-3xl md:text-4xl">Passt vor allem zu dir, wenn</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px]">
              Von allen Konten mit Filialen steht die BBBank bei mir ganz vorn.
            </p>
          </div>
          <ul className="mx-auto mt-8 grid max-w-[760px] gap-3 sm:grid-cols-2">
            {BB_PASST.map((p) => (
              <li key={p.wenn} className="card-surface flex items-start gap-3 p-5 text-left">
                <Haken className="mt-0.5 h-5 w-5" />
                <span>
                  <span className="block text-[16px] font-bold leading-snug text-foreground">{p.wenn}</span>
                  <span className="mt-1 block text-[15px] leading-snug text-foreground/80">{p.dann}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-[560px] text-center text-[15px] leading-snug text-foreground" data-bb-nr1>
            {BB_PASST_NICHT}{" "}
            <Link to={BB_NR1_PFAD} className="font-semibold text-primary underline underline-offset-2">
              Zur Norisbank
            </Link>
          </p>
        </div>
      </section>

      {/* S3: Alle Kriterien, Form von „Dein Check“ */}
      <section className="border-t border-border bg-background py-12 md:py-16" data-bb-kriterien>
        <div className="container max-w-[960px]">
          <div className="text-center">
            <span className="eyebrow">Dein Check</span>
            <h2 className="headline mt-3 text-3xl md:text-4xl">Alle Kriterien im Check</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px]">
              Komplett zinsfrei, dazu Filialen: Das ist das Konto, wenn du vor Ort jemanden brauchst.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {BB_GRUPPEN.map((g) => (
              <div key={g.titel} className="card-surface p-5 md:p-6" data-bb-gruppe={g.titel}>
                <h3 className="text-[17px] font-bold text-foreground">{g.titel}</h3>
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

      {/* S4: Schritte wie auf der Brückenseite, dann der letzte Knopf */}
      <section className="border-t border-border bg-background py-14 md:py-20" data-bb-schritte>
        <div className="container max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-1.5 text-[11px] font-semibold tracking-wide text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Bereit?
          </span>
          <h2 className="headline mt-5 text-3xl leading-[1.05] text-foreground md:text-5xl">
            In ein paar Minuten <span className="text-primary">eröffnet.</span>
          </h2>
          <ol className="mx-auto mt-8 grid max-w-[760px] gap-3 sm:grid-cols-3">
            {BB_SCHRITTE.map((s, i) => (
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

export default BbbankNummerZwei;
