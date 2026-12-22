import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import { Sterne } from "@/components/vergleich/VergleichsBausteine";
import {
  KONTEN_IM_VERGLEICH,
  VIVID_GRUPPEN,
  VIVID_KURZ,
  VIVID_NOTE,
  VIVID_NOTE_WERT,
  VIVID_PLATZ,
  VIVID_ZINSSATZ,
  WAHLEN,
  vividKnopf,
  type Wahl,
  type Zeile,
} from "@/data/vividNummerEins";

/**
 * /vivid: „Warum Vivid meine Nummer 1 ist“ (LGA-04, Elias 22.12.2026), eine kleine Brücke zum Verschicken in DMs, mit zwei
 * Knöpfen: Vivid für GmbH und UG, Vivid für Freelancer, je mit „für wen“. Gleiche Form und gleicher Look wie /norisbank
 * (src/pages/NorisbankNummerEins.tsx). Kein Foto, keine Animation. Werte und Belege: src/data/vividNummerEins.ts.
 */

const Haken = ({ className = "h-5 w-5" }: { className?: string }) => (
  <Check className={`${className} shrink-0 text-gain`} strokeWidth={3} aria-label="ja" />
);

/** Grüne Meldung zum Zinskonto direkt am Knopf (Form wie GiroKnopfHinweis, RN21), Satz aus src/data/zinsHinweise.ts. */
const ZinsMeldung = ({ className = "" }: { className?: string }) =>
  VIVID_ZINSSATZ ? (
    <div className={`flex items-start gap-2.5 rounded-xl border border-success/30 bg-success/10 px-3.5 py-3 text-left ${className}`} data-vivid-hinweis>
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground">
        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
      </span>
      <p className="m-0 text-[15px] leading-snug text-foreground">
        <strong className="font-bold text-success dark:text-emerald-400">Geschäftskonto komplett zinsfrei</strong>
        <br />
        {VIVID_ZINSSATZ}
      </p>
    </div>
  ) : null;

/** Eine Wahl: Name, für wen, Kontoführung, Knopf. Werbekennzeichnung vor dem Knopf wie auf /norisbank. */
const WahlKarte = ({ w, stelle }: { w: Wahl; stelle: "oben" | "ende" }) => (
  <li className="flex flex-col rounded-lg border border-border bg-card p-5 text-left" data-vivid-wahl={w.art}>
    <p className="text-[18px] font-bold leading-snug text-foreground">{w.titel}</p>
    <p className="mt-1.5 text-[15px] leading-snug text-foreground/80">{w.fuerWen}</p>
    <p className="mt-1 text-[14px] leading-snug text-muted-foreground">
      {w.tarif}: <span className="font-semibold text-gain">{w.kontofuehrung}</span> Kontoführung
    </p>
    <p className="mt-4 text-[14px] leading-tight text-muted-foreground">Werbung/Affiliate-Link. Gleiche Konditionen, keine Mehrkosten.</p>
    <Link
      to={vividKnopf(w.art, stelle)}
      rel="sponsored"
      className="mt-2 inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-6 py-3 text-[16px] font-bold tracking-normal text-primary-foreground transition-colors hover:bg-primary-hover md:text-[17px]"
      data-vivid-knopf={`${w.art}-${stelle}`}
    >
      Konto eröffnen →<sup className="ml-0.5 text-[12px]">*</sup>
    </Link>
  </li>
);

/** Die zwei Wege. Vor den Knöpfen die Zeile, wofür die Wahl da ist. */
const Wahl2 = ({ stelle, id }: { stelle: "oben" | "ende"; id?: string }) => (
  <div id={id} className="mx-auto w-full max-w-[760px] scroll-mt-24" data-vivid-wahlen={stelle}>
    <ul className="grid gap-3 sm:grid-cols-2">
      {WAHLEN.map((w) => (
        <WahlKarte key={w.art} w={w} stelle={stelle} />
      ))}
    </ul>
    <ZinsMeldung className="mx-auto mt-3 max-w-[520px]" />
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

const VividNummerEins = () => (
  <>
    <Seo
      title="Warum Vivid meine Nummer 1 ist | finanzmuslim"
      description={`Geschäftskonto ohne Zinsen, 0 € Kontoführung im Start-Tarif und unbegrenzte Unterkonten: Platz ${VIVID_PLATZ} von ${KONTEN_IM_VERGLEICH} Geschäftskonten.`}
      path="/vivid"
      noindex
    />
    <main className="bg-background" data-seite="vivid-nummer-1">
      {/* S1: Titel mit Anbieter, Sterne, die Kurzpunkte, die zwei Wege */}
      <section className="bg-background text-foreground" data-vivid-kopf>
        <div className="container pb-10 pt-8 md:pb-14 md:pt-12">
          <div className="mx-auto max-w-[820px] text-center">
            <h1 className="headline text-[30px] leading-[1.06] text-foreground sm:text-[38px] md:text-[46px]">
              Warum Vivid <br className="hidden sm:block" />
              <span className="text-primary">meine Nummer {VIVID_PLATZ} ist.</span>
            </h1>
            <div className="mt-4 flex items-center justify-center">
              <p className="inline-flex items-center gap-2 rounded-lg border border-border bg-card py-1 pl-1 pr-4 text-[14px] font-semibold text-foreground md:text-[15px]">
                <span className="-m-1 scale-[0.8]">
                  <AnbieterLogo name="Vivid" domain="vivid.money" />
                </span>
                Geschäftskonto bei Vivid
              </p>
            </div>
            <p className="mt-3 text-[15px] leading-snug text-foreground md:text-[16px]">
              Platz {VIVID_PLATZ} von {KONTEN_IM_VERGLEICH} im Geschäftskonto-Vergleich,{" "}
              <span className="inline-flex items-center gap-2 whitespace-nowrap align-middle">
                <b>{VIVID_NOTE}</b>
                <Sterne note={VIVID_NOTE_WERT} />
              </span>
            </p>
          </div>

          <ul className="mx-auto mt-6 max-w-[460px] space-y-2.5" data-vivid-punkte>
            {VIVID_KURZ.map((p) => (
              <li key={p} className="flex items-start gap-2.5 rounded-lg border border-border bg-card px-4 py-3 text-[16px] font-semibold leading-snug text-foreground">
                <Haken className="mt-0.5 h-5 w-5" />
                {p}
              </li>
            ))}
          </ul>

          <p className="mx-auto mt-6 max-w-[460px] text-center text-[16px] font-semibold leading-snug text-foreground">Welches Vivid passt zu dir?</p>
          <div className="mt-3">
            <Wahl2 stelle="oben" />
          </div>
        </div>
      </section>

      {/* S2: Alle Kriterien, Form von „Dein Check“ */}
      <section className="border-t border-border bg-background py-12 md:py-16" data-vivid-kriterien>
        <div className="container max-w-[960px]">
          <div className="text-center">
            <span className="eyebrow">Dein Check</span>
            <h2 className="headline mt-3 text-3xl md:text-4xl">Alle Kriterien im Check</h2>
            <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px]">
              Das ist meine Nummer 1 für Muslime mit eigenem Geschäft: ohne Zinsen, ohne Grundgebühr zum Start.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {VIVID_GRUPPEN.map((g) => (
              <div key={g.titel} className="card-surface p-5 md:p-6" data-vivid-gruppe={g.titel}>
                <h3 className="text-[17px] font-bold text-foreground">{g.titel}</h3>
                <div className="mt-2">
                  {g.zeilen.map((z) => (
                    <ZeileAnsicht key={z.titel} zeile={z} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S3: unten wieder die zwei Wege, mit „für wen“ */}
      <section className="border-t border-border bg-background py-14 md:py-20" data-vivid-ende>
        <div className="container max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-1.5 text-[11px] font-semibold tracking-wide text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Bereit?
          </span>
          <h2 className="headline mt-5 text-3xl leading-[1.05] text-foreground md:text-5xl">
            Wähle dein <span className="text-primary">Vivid.</span>
          </h2>
          <div className="mt-8">
            <Wahl2 stelle="ende" id="eroeffnen" />
          </div>
        </div>
      </section>

      {/* S4: Pflichthinweise wie auf /norisbank */}
      <section className="border-t border-border/60 bg-surface py-8">
        <div className="container max-w-3xl text-center">
          <p className="text-[13px] leading-relaxed text-foreground/80" data-werbehinweis>
            * Werbung/Affiliate-Link: Eröffnest du über meinen Link, bekomme ich eine Provision. Für dich kostet es nichts extra.{" "}
            <Link to="/wie-ich-geld-verdiene" className="underline underline-offset-2">
              Wie ich Geld verdiene
            </Link>
          </p>
          <p className="mt-3">
            <Link to="/vergleich/geschaeftskonto" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline">
              Alle {KONTEN_IM_VERGLEICH} Geschäftskonten im Vergleich <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </p>
        </div>
      </section>
    </main>
  </>
);

export default VividNummerEins;
