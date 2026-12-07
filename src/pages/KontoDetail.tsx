import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import Seo from "@/components/Seo";
import { NurDeutschlandZeile } from "@/components/land/LandKnopf";
import { Sterne } from "@/components/vergleich/VergleichsBausteine";
import { kontoDetail, knopfSrc, type DetailSlug, type DetailZeile } from "@/data/kontoDetail";
import { HALAL_EXTRA } from "@/data/halalExtra";
import NoteAufbau from "@/components/vergleich/NoteAufbau";
import TitelLogo from "@/components/vergleich/TitelLogo";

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
  <div className="flex items-start justify-between gap-3 border-b border-border/70 py-3 last:border-b-0 lg:flex-wrap lg:gap-x-2 lg:gap-y-0.5 lg:py-3">
    <div className="min-w-0 lg:grow lg:basis-24">
      <p className={`text-[16px] font-medium leading-snug lg:text-[15px] ${zeile.minus ? "text-loss" : "text-foreground"}`}>{zeile.titel}</p>
      {zeile.zusatz && <p className="mt-0.5 text-[14px] leading-snug text-foreground/70 lg:text-[13px]">{zeile.zusatz}</p>}
    </div>
    <span className="shrink-0 text-right text-[16px] font-semibold lg:ml-auto lg:text-[15px]" data-rot={zeile.minus ? "ja" : undefined}>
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

const eigeneNamen: Record<DetailSlug, string> = {
  "kt-bank": "KT Bank",
  consorsbank: "Consorsbank",
  bbbank: "BBBank",
  "trade-republic": "Trade Republic",
};

const KontoDetail = ({ slug }: { slug: DetailSlug }) => {
  const d = kontoDetail(slug);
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
      <div className="mx-auto flex w-full max-w-[460px] flex-col items-center" data-konto-knopf={stelle}>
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

        {/* YT13-09 (Elias 07.12.2026: „warum du so viel auf die Hauptseite getan hast … für einen YouTube-Zuschauer too much“): oben nur der Titel mit
            Platz und Note, direkt darunter „So entsteht die Note“. Haken, Prämie und Knopf stehen weiter unten (Abschnitt „Kurz gesagt“). */}
        <section className="bg-background text-foreground" data-konto-kopf>
          <div className="container pb-8 pt-10 text-center md:pb-10 md:pt-14 lg:pb-6 lg:pt-9">
            {/* YT13-10 (Elias 07.12.2026: „Logos auf jeden Fall rein … mindestens links neben KT Bank“): das Logo steht links neben dem Namen,
                am Handy über dem Titel. */}
            <div className="mx-auto flex max-w-[1040px] flex-col items-center gap-4 lg:flex-row lg:justify-center lg:gap-3">
              <TitelLogo name={d.name} domain={d.domain} faktor={1.7} />
              <h1 className="headline text-[30px] leading-[1.08] text-foreground sm:text-[38px] md:text-[46px] lg:text-left lg:text-[44px]">
                {eigeneNamen[slug]} {d.produkt} <span className="text-primary">im Check.</span>
              </h1>
            </div>
            <p className="mt-5 text-[16px] leading-snug text-foreground lg:text-[18px]" data-konto-platz>
              Platz {d.platz} von {d.von} im Girokonto-Vergleich,{" "}
              <span className="inline-flex items-center gap-2 whitespace-nowrap align-middle">
                <b>{d.note}</b>
                <Sterne note={d.noteWert} />
              </span>
            </p>
          </div>
        </section>

        <NoteAufbau aufbau={d.aufbau} name={d.name} domain={d.domain} extra={extra} />

        {d.verluste.length > 3 && (
          <section className="border-t border-border bg-background py-14 md:py-20 lg:py-12" data-konto-verluste>
            <div className="container max-w-[760px] lg:max-w-[1040px]">
              <div className="text-center">
                <h2 className="headline text-3xl md:text-4xl lg:text-[34px]">Wo Punkte fehlen</h2>
              </div>
              <ul className="mt-9 divide-y divide-border/70 lg:mt-7 lg:grid lg:grid-cols-2 lg:gap-x-14 lg:divide-y-0">
                {d.verluste.map((v) => (
                  <li key={v.titel} className="py-4 lg:border-b lg:border-border/70 lg:py-3.5" data-konto-verlust={v.titel}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-[17px] font-bold text-foreground lg:text-[16px]">{v.titel}</p>
                      <p className="shrink-0 text-[16px] font-semibold text-loss lg:text-[15px]">
                        {String(v.punkte).replace(".", ",")} von {String(v.max).replace(".", ",")}
                      </p>
                    </div>
                    <p className="mt-1 text-[15px] leading-snug text-foreground/75 lg:text-[14px]">{v.grund}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* YT13-03 (Elias 07.12.2026: „Alle Kriterien im Check, die 5 Stück … dass man es in einem Frame … auf einer Seite“): am Laptop
            fünf Spalten (die fünf Gruppen), enge Zeilen, alles in einem Bild; was Punkte kostet, steht rot. */}
        <section className="border-t border-border bg-background py-14 md:py-20 lg:py-12" data-konto-kriterien>
          <div className="container max-w-[1240px]">
            <div className="text-center">
              <h2 className="headline text-3xl md:text-4xl lg:text-[34px]">Alle Kriterien im Check</h2>
              <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground/80">
                <span className="font-semibold text-loss">Rot</span> heißt: Hier verliert das Konto Punkte.
              </p>
            </div>
            <div className="mt-9 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:mt-7 lg:grid-cols-5 lg:gap-x-7 lg:gap-y-0">
              {d.gruppen.map((g) => (
                <div key={g.titel} data-konto-gruppe={g.titel}>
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

        {slug === "kt-bank" && (
          <section className="border-t border-border bg-background py-14 md:py-20" data-konto-islamic>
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

        {/* „Kurz gesagt“: Haken, Prämie und der eine Knopf, bewusst nach der Note und den Kriterien. */}
        <section className="border-t border-border bg-background py-14 md:py-20 lg:py-10" data-konto-ende data-konto-kurz>
          <div className="container max-w-[1040px]">
            <div className="text-center">
              <h2 className="headline text-3xl md:text-4xl lg:text-[34px]">Kurz gesagt</h2>
            </div>
            <div className={`mt-9 grid gap-8 lg:mt-7 lg:gap-12 ${d.praemie ? "lg:grid-cols-2" : "mx-auto max-w-[520px]"}`}>
              <ul className="space-y-3 lg:space-y-2.5" data-konto-punkte>
                {d.kurz.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-lg border border-border bg-card px-4 py-3.5 text-[16px] font-semibold leading-snug text-foreground lg:py-3">
                    <Haken className="mt-0.5 h-5 w-5" />
                    {p}
                  </li>
                ))}
              </ul>
              {d.praemie && (
                <div className="rounded-lg border border-border bg-accent/50 px-5 py-5 text-left" data-konto-praemie>
                  <p className="text-[17px] font-bold leading-snug text-foreground">{d.praemie.titel}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-foreground/80">{d.praemie.bedingungen}</p>
                  <p className="mt-2 text-[13px] leading-snug text-muted-foreground">
                    <a href={d.praemie.url} rel="noopener noreferrer" target="_blank" className="underline underline-offset-2">
                      Beim Anbieter gelesen am {d.praemie.stand}
                    </a>
                  </p>
                </div>
              )}
            </div>
            <div className="mt-10 lg:mt-8">{knopf("oben")}</div>
            {kurzname && (
              <p className="mt-6 text-center">
                <Link to="/vergleich/girokonto" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline">
                  Alle {d.von} Girokonten im Vergleich <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </p>
            )}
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
