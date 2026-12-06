import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Star, X } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import { NurDeutschlandZeile } from "@/components/land/LandKnopf";
import { Sterne } from "@/components/vergleich/VergleichsBausteine";
import { kontoDetail, knopfSrc, type DetailSlug, type DetailZeile } from "@/data/kontoDetail";
import { HALAL_EXTRA } from "@/data/halalExtra";

/**
 * Detailseite eines Girokontos (YT13, 06.12.2026): KT Bank, Consorsbank, BBBank BetterSmart, Trade Republic. Gleiche Form wie
 * /norisbank (DM2): Titel mit Konto, Platz und Note aus dem Vergleich, die Kriterien als Check, ein Knopf nur mit Partnerlink.
 * Alle Zahlen liest `src/data/kontoDetail.ts` aus dem Girokonto-Vergleich. Keine Fatwa, kein Halal-Urteil.
 * Wie /norisbank: noindex und nicht in der Sitemap, die Suchen gehören dem Girokonto-Vergleich.
 */

const Haken = ({ className = "h-5 w-5" }: { className?: string }) => (
  <Check className={`${className} shrink-0 text-gain`} strokeWidth={3} aria-label="ja" />
);

const ZeileAnsicht = ({ zeile }: { zeile: DetailZeile }) => (
  <div className="flex items-start justify-between gap-3 border-b border-border py-2 last:border-b-0">
    <div className="min-w-0">
      <p className={`text-[15px] font-medium leading-snug ${zeile.minus ? "text-loss" : "text-foreground"}`}>{zeile.titel}</p>
      {zeile.zusatz && <p className="text-[13px] leading-snug text-foreground/70">{zeile.zusatz}</p>}
    </div>
    <span className="shrink-0 text-right text-[15px] font-semibold" data-rot={zeile.minus ? "ja" : undefined}>
      {zeile.wert === null ? (
        zeile.minus ? <X className="h-5 w-5 text-loss" strokeWidth={3} aria-label="schwach" /> : <Haken />
      ) : zeile.minus ? (
        <span className="inline-flex items-center gap-1 whitespace-nowrap text-loss">
          <X className="h-4 w-4" strokeWidth={3} aria-hidden />
          {zeile.wert}
        </span>
      ) : (
        <span className="whitespace-nowrap text-foreground">{zeile.wert}</span>
      )}
    </span>
  </div>
);

/** Große Sterne für den Abschnitt „Deine Note in Sternen“ (YT13-02): gut lesbar im Video, Anteil je Stern in halben Schritten. */
const GrossSterne = ({ wert, anzahl = 5, groesse = 30 }: { wert: number; anzahl?: number; groesse?: number }) => {
  const halb = Math.round(wert * 2) / 2;
  return (
    <span className="inline-flex items-center gap-1" aria-hidden data-gross-sterne={halb}>
      {Array.from({ length: anzahl }, (_, i) => {
        const anteil = Math.min(1, Math.max(0, halb - i));
        return (
          <span key={i} className="relative inline-block" style={{ width: groesse, height: groesse }}>
            <Star className="absolute inset-0 text-muted-foreground/30" style={{ width: groesse, height: groesse }} strokeWidth={1.6} />
            {anteil > 0 && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${anteil * 100}%` }}>
                <Star className="fill-warning text-warning" style={{ width: groesse, height: groesse }} strokeWidth={1.6} />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
};

const SternZeile = ({ titel, text, kind }: { titel: string; text: string; kind: ReactNode }) => (
  <div className="flex flex-col gap-2 border-b border-border py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
    <div className="min-w-0">
      <p className="text-[18px] font-bold leading-snug text-foreground">{titel}</p>
      <p className="mt-0.5 text-[15px] leading-snug text-foreground/75">{text}</p>
    </div>
    <div className="shrink-0">{kind}</div>
  </div>
);

const eigeneNamen: Record<DetailSlug, string> = {
  "kt-bank": "KT Bank",
  consorsbank: "Consorsbank",
  bbbank: "BBBank",
  "trade-republic": "Trade Republic",
};

const KontoDetail = ({ slug }: { slug: DetailSlug }) => {
  const d = kontoDetail(slug);
  const kostenSterne = d.kostenMax ? (d.kostenPunkte / d.kostenMax) * 5 : 0;
  const extra = d.halalExtra ? HALAL_EXTRA[d.id] : undefined;
  const kurzname = d.link?.replace("/out/", "") ?? null;
  const knopf = (stelle: "oben" | "mitte" | "ende") =>
    kurzname ? (
      <div className="mx-auto flex w-full max-w-[460px] flex-col items-center gap-3" data-konto-knopf={stelle}>
        <p className="text-[14px] leading-tight text-muted-foreground">Werbung/Affiliate-Link. Gleiche Konditionen, keine Mehrkosten.</p>
        <Link
          to={`${d.link}?src=${knopfSrc(slug, stelle)}`}
          rel="sponsored"
          className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-8 py-4 text-[17px] font-bold tracking-normal text-primary-foreground transition-colors hover:bg-primary-hover md:text-[18px]"
        >
          Bei {d.name} eröffnen →<sup className="ml-0.5 text-[12px]">*</sup>
        </Link>
      </div>
    ) : (
      <div className="mx-auto flex w-full max-w-[460px] flex-col items-center gap-3" data-konto-knopf={stelle}>
        <p className="text-center text-[15px] leading-snug text-foreground/80">
          {d.name} {d.produkt} kannst du direkt beim Anbieter abschließen. Wir haben dafür keinen Partnerlink.
        </p>
        <Link
          to="/vergleich/girokonto"
          className="inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-8 py-4 text-[17px] font-bold tracking-normal text-primary-foreground transition-colors hover:bg-primary-hover md:text-[18px]"
        >
          Alle {d.von} Girokonten ansehen →
        </Link>
      </div>
    );

  return (
    <>
      <Seo
        title={`${d.name} ${d.produkt} im Check | finanzmuslim`}
        description={`${d.name} ${d.produkt}: Platz ${d.platz} von ${d.von} im Girokonto-Vergleich, ${d.note}. Zinsen, Dispo, Karte und Kosten im Check.`}
        path={`/${slug}`}
        noindex
      />
      <main className="bg-background" data-seite={`konto-detail-${slug}`} data-platz={d.platz} data-von={d.von}>
        <div className="container pt-4 empty:hidden">
          <NurDeutschlandZeile kategorie="girokonto" />
        </div>

        <section className="bg-background text-foreground" data-konto-kopf>
          <div className="container pb-10 pt-8 md:pb-14 md:pt-12">
            <div className="mx-auto max-w-[820px] text-center">
              <h1 className="headline text-[30px] leading-[1.06] text-foreground sm:text-[38px] md:text-[46px]">
                {eigeneNamen[slug]} {d.produkt} <br className="hidden sm:block" />
                <span className="text-primary">im Check.</span>
              </h1>
              <div className="mt-4 flex items-center justify-center">
                <p className="inline-flex items-center gap-2 rounded-lg border border-border bg-card py-1 pl-1 pr-4 text-[14px] font-semibold text-foreground md:text-[15px]">
                  <span className="-m-1 scale-[0.8]">
                    <AnbieterLogo name={d.name} domain={d.domain} />
                  </span>
                  {d.produkt} bei {d.name}
                </p>
              </div>
              <p className="mt-3 text-[15px] leading-snug text-foreground md:text-[16px]" data-konto-platz>
                Platz {d.platz} von {d.von} im Girokonto-Vergleich,{" "}
                <span className="inline-flex items-center gap-2 whitespace-nowrap align-middle">
                  <b>{d.note}</b>
                  <Sterne note={d.noteWert} />
                </span>
              </p>
            </div>

            <ul className="mx-auto mt-6 max-w-[460px] space-y-2.5" data-konto-punkte>
              {d.kurz.map((p) => (
                <li key={p} className="flex items-start gap-2.5 rounded-lg border border-border bg-card px-4 py-3 text-[16px] font-semibold leading-snug text-foreground">
                  <Haken className="mt-0.5 h-5 w-5" />
                  {p}
                </li>
              ))}
            </ul>

            {d.praemie && (
              <div className="mx-auto mt-4 max-w-[460px] rounded-lg border border-border bg-accent/50 px-4 py-3 text-left" data-konto-praemie>
                <p className="text-[16px] font-bold leading-snug text-foreground">{d.praemie.titel}</p>
                <p className="mt-1 text-[14px] leading-snug text-foreground/80">{d.praemie.bedingungen}</p>
                <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
                  <a href={d.praemie.url} rel="noopener noreferrer" target="_blank" className="underline underline-offset-2">
                    Beim Anbieter gelesen am {d.praemie.stand}
                  </a>
                </p>
              </div>
            )}

            <div className="mt-6">{knopf("oben")}</div>
          </div>
        </section>

        <section className="border-t border-border bg-background py-12 md:py-16" data-konto-sterne>
          <div className="container max-w-[760px]">
            <div className="text-center">
              <span className="eyebrow">Die Note</span>
              <h2 className="headline mt-3 text-3xl md:text-4xl">So entsteht die Note</h2>
              <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px]">Halal und Kosten zählen je zur Hälfte.</p>
            </div>
            <div className="card-surface mt-8 px-5 md:px-7">
              <SternZeile titel="Halal" text="Zinsen, Dispo und Karte" kind={<GrossSterne wert={d.halalNote} />} />
              <SternZeile titel="Kosten" text="Kontoführung, Karten, Abheben und mehr" kind={<GrossSterne wert={kostenSterne} />} />
              {extra && (
                <SternZeile
                  titel="Halal-Extra"
                  text={extra.angebot}
                  kind={
                    <span className="inline-flex items-center gap-2" data-halal-extra>
                      <span className="text-[20px] font-extrabold text-primary">+</span>
                      <GrossSterne wert={0.5} anzahl={1} />
                      <span className="text-[16px] font-bold text-foreground">halber Stern</span>
                    </span>
                  }
                />
              )}
            </div>
            <div className="mt-6 flex flex-col items-center gap-2 text-center" data-konto-ergebnis>
              <p className="text-[15px] font-semibold uppercase tracking-wide text-muted-foreground">Ergebnis</p>
              <GrossSterne wert={d.noteWert} groesse={44} />
              <p className="text-[20px] font-bold text-foreground">
                {d.note}, Platz {d.platz} von {d.von}
              </p>
            </div>
          </div>
        </section>

        {d.verluste.length > 0 && (
          <section className="border-t border-border bg-background py-12 md:py-16" data-konto-verluste>
            <div className="container max-w-[760px]">
              <div className="text-center">
                <span className="eyebrow">Im Detail</span>
                <h2 className="headline mt-3 text-3xl md:text-4xl">Wo Punkte fehlen</h2>
              </div>
              <ul className="mt-8 space-y-2.5">
                {d.verluste.map((v) => (
                  <li key={v.titel} className="rounded-lg border border-border bg-card px-4 py-3" data-konto-verlust={v.titel}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-[16px] font-bold text-foreground">{v.titel}</p>
                      <p className="shrink-0 text-[15px] font-semibold text-foreground">
                        {String(v.punkte).replace(".", ",")} von {String(v.max).replace(".", ",")}
                      </p>
                    </div>
                    <p className="mt-0.5 text-[14px] leading-snug text-foreground/75">{v.grund}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {slug === "kt-bank" && (
          <section className="border-t border-border bg-background py-10 md:py-14" data-konto-islamic>
            <div className="container max-w-[680px]">
              <h2 className="headline text-2xl md:text-3xl">Und ist die KT Bank halal?</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-foreground">
                Die KT Bank schreibt über sich, sie sei die „erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem
                Geschäftsmodell“. In unserem Vergleich ist ihr {d.produkt} als Islamic-Konto markiert. Das ist nur die Bezeichnung der Kontoart.
              </p>
              <p className="mt-3 text-[16px] leading-relaxed text-foreground">
                Ein Halal-Urteil gebe ich hier nicht ab. Ob die Bank zu dir passt, entscheidest du selbst, im Zweifel mit einem Gelehrten.
              </p>
            </div>
          </section>
        )}

        {/* YT13-03 (Elias 07.12.2026: „Alle Kriterien im Check, die 5 Stück … dass man es in einem Frame … auf einer Seite“): am Laptop
            drei Spalten, enge Zeilen, alles in einem Bild; was Punkte kostet, steht rot. */}
        <section className="border-t border-border bg-background py-10 lg:py-8" data-konto-kriterien>
          <div className="container max-w-[1180px]">
            <div className="text-center">
              <h2 className="headline text-3xl md:text-[34px]">Alle Kriterien im Check</h2>
              <p className="mx-auto mt-2 max-w-xl text-[15px] text-foreground/80">
                <span className="font-semibold text-loss">Rot</span> heißt: Hier verliert das Konto Punkte.
              </p>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {d.gruppen.map((g) => (
                <div key={g.titel} className="card-surface px-4 py-3" data-konto-gruppe={g.titel}>
                  <h3 className="text-[16px] font-bold text-foreground">{g.titel}</h3>
                  <div className="mt-1">
                    {g.zeilen.map((z) => (
                      <ZeileAnsicht key={z.titel} zeile={z} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-background py-12 md:py-16" data-konto-ende>
          <div className="container max-w-3xl text-center">
            <h2 className="headline text-3xl leading-[1.05] text-foreground md:text-4xl">
              {kurzname ? (
                <>
                  Bereit? <span className="text-primary">Eröffne es online.</span>
                </>
              ) : (
                <>
                  Und die <span className="text-primary">anderen Konten?</span>
                </>
              )}
            </h2>
            <div className="mt-8">{knopf("ende")}</div>
            <p className="mt-6">
              <Link to="/vergleich/girokonto" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline">
                Alle {d.von} Girokonten im Vergleich <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </p>
          </div>
        </section>

        {d.belege.length > 0 && (
          <section className="border-t border-border bg-background py-8" data-konto-belege>
            <div className="container max-w-[760px]">
              <details className="group">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between text-[15px] font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  Woher die Angaben kommen
                  <span className="text-muted-foreground group-open:rotate-180">⌄</span>
                </summary>
                <ul className="mt-3 space-y-3">
                  {d.belege.map((b) => (
                    <li key={b.titel} className="text-[14px] leading-snug text-foreground/80">
                      <b className="text-foreground">{b.titel}</b>, Stand {b.stand}.{" "}
                      {b.url && (
                        <a href={b.url} rel="noopener noreferrer" target="_blank" className="underline underline-offset-2">
                          Quelle
                        </a>
                      )}
                      <br />
                      {b.text}
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </section>
        )}

        <section className="border-t border-border/60 bg-surface py-8">
          <div className="container max-w-3xl text-center">
            {kurzname && (
              <p className="text-[13px] leading-relaxed text-foreground/80" data-werbehinweis>
                * Werbung/Affiliate-Link: Eröffnest du über meinen Link, bekomme ich eine Provision. Für dich kostet es nichts extra.{" "}
                <Link to="/wie-ich-geld-verdiene" className="underline underline-offset-2">
                  Wie ich Geld verdiene
                </Link>
              </p>
            )}
            <p className="mt-3 text-[13px] leading-relaxed text-foreground/80">
              Diese Seite ist keine Anlageberatung und keine Empfehlung für eine bestimmte Bank. Über die Zulässigkeit eines Vertrags entscheidest du
              selbst, im Zweifel mit einem Gelehrten.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default KontoDetail;
