import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import GiroKnopfHinweis from "@/components/GiroKnopfHinweis";
import { NurDeutschlandZeile } from "@/components/land/LandKnopf";
import { Sterne } from "@/components/vergleich/VergleichsBausteine";
import { noteWort, noteZahl } from "@/components/vergleich/vergleichTypen";
import { anbieterSeiten } from "@/data/anbieterSeiten";
import type { AnbieterSeite, Weg } from "@/data/anbieterSeiten/typ";
import { zinsHinweis } from "@/data/zinsHinweise";
import { vergleichPfad, vergleichStand } from "@/lib/platzImVergleich";
import { aufzaehlung, anbieterDerSeite, kriterienGruppen, mitFestemLeerzeichen, type KriterienZeile } from "./kriterien";
import { platzDerSeite, platzZeileDerSeite, seiteAufPlatz2, titelDerSeite } from "./logik";

/**
 * Verkaufsseite eines Anbieters für die DMs (LGA6, Elias LGA-10, 23.12.2026). Aufbau und Look wie /norisbank
 * (src/pages/NorisbankNummerEins.tsx): Titel mit Platz, Logo-Pille, Platzzeile mit Note, Kurzpunkte, Knopf, „Dein Check“,
 * Schritte, letzter Knopf, klein die Nummer 2 (nur auf Platz 1), Pflichthinweis. Alle Inhalte stehen in einer Datei
 * `src/data/anbieterSeiten/seiten/<land>-<anbieter>.ts`; Platz, Note und Kriterien rechnet diese Datei aus dem Vergleich.
 * Der Beleg zu jeder Kriterienzeile ist `quellen[key]` des Anbieters im Vergleich (Attribut `data-zeile`).
 */

const Haken = ({ className = "h-5 w-5" }: { className?: string }) => (
  <Check className={`${className} shrink-0 text-gain`} strokeWidth={3} aria-label="ja" />
);

const VERGLEICH_WORT = { girokonto: "Girokonto", depot: "Depot", geschaeftskonto: "Geschäftskonto" } as const;
const LAND_WORT = { de: "", at: " Österreich", ch: " Schweiz" } as const;

type ZinsInfo = { satz: string; titel?: string };

const zielKnopf = (out: string, src: string) => `/out/${out}?src=${src}`;

const ZeileAnsicht = ({ zeile }: { zeile: KriterienZeile }) => (
  <div className="flex items-start justify-between gap-4 border-b border-border py-3 last:border-b-0" data-zeile={zeile.key}>
    <div className="min-w-0">
      <p className="text-[15px] font-medium leading-snug text-foreground">{zeile.titel}</p>
      {zeile.zusatz && <p className="mt-0.5 text-[14px] leading-snug text-foreground/75">{zeile.zusatz}</p>}
    </div>
    <span className="shrink-0 text-right text-[15px] font-semibold">
      {zeile.haken ? (
        <Haken />
      ) : zeile.wert !== null ? (
        <span className={`whitespace-nowrap ${/^0\s?(€|%)$/.test(zeile.wert) ? "text-gain" : "text-foreground"}`}>{zeile.wert}</span>
      ) : null}
    </span>
  </div>
);

const KNOPF_KLASSE =
  "inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-8 py-4 text-[17px] font-bold tracking-normal text-primary-foreground transition-colors hover:bg-primary-hover md:text-[18px]";

/** Ein Knopf: Partnerlink über /out/<kurzname> mit Werbehinweis davor, oder bei `ohnePartner` direkt zur Seite des Anbieters, ohne Hinweis. */
const Knopf = ({ s, out, src, stelle }: { s: AnbieterSeite; out?: string; src?: string; stelle: string }) =>
  s.ohnePartner || !out || !src ? (
    <a href={`https://${s.domain}`} rel="nofollow noopener" target="_blank" className={KNOPF_KLASSE} data-anbieter-knopf={stelle}>
      {s.knopf} →
    </a>
  ) : (
    <>
      <p className="text-[14px] leading-tight text-muted-foreground">Werbung/Affiliate-Link. Gleiche Konditionen, keine Mehrkosten.</p>
      <Link to={zielKnopf(out, src)} rel="sponsored" className={KNOPF_KLASSE} data-anbieter-knopf={stelle}>
        {s.knopf} →<sup className="ml-0.5 text-[12px]">*</sup>
      </Link>
    </>
  );

const ZinsMeldung = ({ satz, titel, className = "" }: { satz: string; titel?: string; className?: string }) => (
  <div className={`flex items-start gap-2.5 rounded-xl border border-success/30 bg-success/10 px-3.5 py-3 text-left ${className}`} data-zins-hinweis>
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground">
      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
    </span>
    <p className="m-0 text-[15px] leading-snug text-foreground">
      {titel && (
        <>
          <strong className="font-bold text-success dark:text-emerald-400">{titel}</strong>
          <br />
        </>
      )}
      {satz}
    </p>
  </div>
);

/**
 * Einzelknopf mit grüner Meldung (Girokonto Deutschland, RN21). Die Meldung steht nur oben, unter dem Knopf, damit der Knopf im ersten
 * Bildschirm bleibt: Sie erwähnt Tagesgeld oder Zinskonto des Anbieters, und das Regelbuch sagt „Kein Text zu Zinskonten unten auf der Seite“.
 */
const Angebot = ({ s, stelle, id, zins }: { s: AnbieterSeite; stelle: "oben" | "mitte" | "ende"; id?: string; zins?: ZinsInfo }) => {
  const hinweis = stelle === "oben" && s.art === "girokonto" && s.land === "de" && !s.ohnePartner ? <GiroKnopfHinweis anbieter={s.out} className="w-full" /> : null;
  const zinsSatz = stelle === "oben" && zins ? <ZinsMeldung satz={zins.satz} titel={zins.titel} className="w-full" /> : null;
  return (
    <div id={id} className="mx-auto flex w-full max-w-[460px] flex-col items-center gap-3 scroll-mt-24" data-anbieter-block={stelle}>
      <Knopf s={s} out={s.out} src={s.src?.[stelle]} stelle={stelle} />
      {hinweis}
      {zinsSatz}
    </div>
  );
};

/** Ein Weg bei mehreren Knöpfen: Name, für wen, Kontoführung, Knopf. */
const WegKarte = ({ s, w, stelle }: { s: AnbieterSeite; w: Weg; stelle: "oben" | "ende" }) => {
  const a = anbieterDerSeite(s, w.id);
  const fuerWen = w.fuerWen ?? (a && typeof a.werte.fuerWen === "string" ? `Für ${aufzaehlung(a.werte.fuerWen)}.` : undefined);
  const kosten = a && typeof a.werte.kontofuehrung === "string" ? a.werte.kontofuehrung : undefined;
  return (
    <li className="flex flex-col rounded-lg border border-border bg-card p-5 text-left" data-weg={w.id}>
      <p className="text-[18px] font-bold leading-snug text-foreground">{w.titel}</p>
      {fuerWen && <p className="mt-1.5 text-[15px] leading-snug text-foreground/80">{fuerWen}</p>}
      {a && kosten && (
        <p className="mt-1 text-[14px] leading-snug text-muted-foreground">
          {s.logoName} {a.produkt}: <span className="font-semibold text-gain">{mitFestemLeerzeichen(kosten)}</span> Kontoführung
        </p>
      )}
      <div className="mt-4 flex flex-col gap-2">
        <Knopf s={s} out={w.out} src={w.src[stelle]} stelle={`${w.id}-${stelle}`} />
      </div>
    </li>
  );
};

const Wege = ({ s, stelle, id, zins }: { s: AnbieterSeite; stelle: "oben" | "ende"; id?: string; zins?: ZinsInfo }) => (
  <div id={id} className="mx-auto w-full max-w-[760px] scroll-mt-24" data-anbieter-block={stelle}>
    <ul className="grid gap-3 sm:grid-cols-2">
      {s.wege!.map((w) => (
        <WegKarte key={w.id} s={s} w={w} stelle={stelle} />
      ))}
    </ul>
    {zins && stelle === "oben" && <ZinsMeldung satz={zins.satz} titel={zins.titel} className="mx-auto mt-3 max-w-[520px]" />}
  </div>
);

const AnbieterVerkaufsseite = ({ seite: s, liste = anbieterSeiten }: { seite: AnbieterSeite; liste?: AnbieterSeite[] }) => {
  const stand = vergleichStand(s.art, s.land);
  const anbieter = anbieterDerSeite(s);
  const platz = platzDerSeite(s);
  const note = stand.note.get(s.id);
  const mitWegen = Boolean(s.wege?.length);
  const partner = !s.ohnePartner;
  const gruppen = anbieter ? kriterienGruppen(s, anbieter) : [];
  const zinsSatz = s.zinsHinweis && anbieter ? zinsHinweis(s.art, anbieter) : undefined;
  // Der Titel „komplett zinsfrei“ nur, wo der Vergleich den Anbieter grün führt.
  const zins: ZinsInfo | undefined = zinsSatz
    ? { satz: zinsSatz, titel: anbieter?.werte.zinsfreiAbStart === "gut" ? `${VERGLEICH_WORT[s.art]} komplett zinsfrei` : undefined }
    : undefined;
  const nr2Seite = platz === 1 ? seiteAufPlatz2(s, liste) : undefined;
  const nr2 = nr2Seite ? anbieterDerSeite(nr2Seite) : undefined;
  const nr2Note = nr2Seite ? stand.note.get(nr2Seite.id) : undefined;
  const nurDe = s.land === "de" && (s.art === "girokonto" || s.art === "depot") ? s.art : null;
  const [titelEins, titelZwei] = (() => {
    const t = titelDerSeite(s);
    const m = t.match(/^(Warum .*?)( meine Nummer .*| zu dir passt\.)$/);
    return m ? [m[1], m[2].trim()] : [t, ""];
  })();
  const vergleichName = `${VERGLEICH_WORT[s.art]}-Vergleich${LAND_WORT[s.land]}`;
  const platzInReihe = platzZeileDerSeite(s);
  const platzZeile = !s.ohnePlatz && platz > 0 && platzInReihe > 0;

  return (
    <>
      <Seo
        title={`${titelDerSeite(s).replace(/\.$/, "")} | finanzmuslim`}
        description={s.seoBeschreibung}
        path={s.pfad}
        noindex
      />
      <main className="bg-background" data-seite={`anbieter-${s.pfad.slice(1).replace(/\//g, "-")}`}>
        {nurDe && (
          <div className="container pt-4 empty:hidden">
            <NurDeutschlandZeile kategorie={nurDe} />
          </div>
        )}
        {/* S1: Titel mit Anbieter, Kurzpunkte, erster Knopf */}
        <section className="bg-background text-foreground" data-anbieter-kopf>
          <div className="container pb-10 pt-6 md:pb-14 md:pt-8">
            <div className="mx-auto max-w-[820px] text-center">
              <h1 className="headline text-[30px] leading-[1.06] text-foreground sm:text-[38px] md:text-[46px]">
                {titelEins} <br className="hidden sm:block" />
                <span className="text-primary">{titelZwei}</span>
              </h1>
              <div className="mt-4 flex items-center justify-center">
                <p className="inline-flex items-center gap-2 rounded-lg border border-border bg-card py-1 pl-1 pr-4 text-[14px] font-semibold text-foreground md:text-[15px]">
                  <span className="-m-1 scale-[0.8]">
                    <AnbieterLogo name={s.logoName} domain={s.domain} />
                  </span>
                  {s.pille}
                </p>
              </div>
              {platzZeile && (
                <p className="mt-3 text-[15px] leading-snug text-foreground md:text-[16px]" data-platzzeile>
                  Platz {platzInReihe} von {stand.anzahl} im {vergleichName}
                  {note !== undefined && (
                    <>
                      ,{" "}
                      <span className="inline-flex items-center gap-2 whitespace-nowrap align-middle">
                        <b>
                          {noteWort(note)} ({noteZahl(note)})
                        </b>
                        <Sterne note={note} />
                      </span>
                    </>
                  )}
                </p>
              )}
            </div>

            <ul className="mx-auto mt-5 max-w-[460px] space-y-2 md:mt-6 md:space-y-2.5" data-anbieter-punkte>
              {s.kurz.map((p) => (
                <li key={p.text} className="flex items-start gap-2.5 rounded-lg border border-border bg-card px-4 py-2.5 text-[16px] font-semibold leading-snug text-foreground md:py-3">
                  <Haken className="mt-0.5 h-5 w-5" />
                  {p.text}
                </li>
              ))}
            </ul>
            {s.unterKurz && (
              <p className="mx-auto mt-2 max-w-[460px] text-center text-[13px] leading-snug text-muted-foreground md:mt-3" data-unter-kurz>
                {s.unterKurz}
              </p>
            )}

            {mitWegen ? (
              <>
                <p className="mx-auto mt-5 max-w-[460px] text-center text-[16px] font-semibold leading-snug text-foreground md:mt-6">Welches {s.logoName} passt zu dir?</p>
                <div className="mt-3">
                  <Wege s={s} stelle="oben" zins={zins} />
                </div>
              </>
            ) : (
              <div className="mt-5 md:mt-6">
                <Angebot s={s} stelle="oben" zins={zins} />
              </div>
            )}
          </div>
        </section>

        {/* S2: Das passt zu dir, wenn */}
        {s.passt && s.passt.length > 0 && (
          <section className="border-t border-border bg-background py-12 md:py-16" data-anbieter-passt>
            <div className="container max-w-[960px]">
              <div className="text-center">
                <span className="eyebrow">Für wen</span>
                <h2 className="headline mt-3 text-3xl md:text-4xl">Das passt zu dir, wenn</h2>
              </div>
              <ul className="mx-auto mt-8 grid max-w-[760px] gap-3 sm:grid-cols-2">
                {s.passt.map((p) => (
                  <li key={p.wenn} className="card-surface flex items-start gap-3 p-5 text-left">
                    <Haken className="mt-0.5 h-5 w-5" />
                    <span>
                      <span className="block text-[16px] font-bold leading-snug text-foreground">{p.wenn}</span>
                      <span className="mt-1 block text-[15px] leading-snug text-foreground/80">{p.dann}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* S3: Alle Kriterien, Form von „Dein Check“ (Werte aus dem Vergleich, Beleg je Zeile: quellen[key]) */}
        <section className="border-t border-border bg-background py-12 md:py-16" data-anbieter-kriterien>
          <div className="container max-w-[960px]">
            <div className="text-center">
              <span className="eyebrow">Dein Check</span>
              <h2 className="headline mt-3 text-3xl md:text-4xl">Alle Kriterien im Check</h2>
              {s.kriterienText && <p className="mx-auto mt-3 max-w-xl text-[16px] text-foreground md:text-[17px]">{s.kriterienText}</p>}
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {gruppen.map((g) => (
                <div key={g.titel} className="card-surface p-5 md:p-6" data-anbieter-gruppe={g.titel}>
                  <h3 className="text-[17px] font-bold text-foreground">{g.titel}</h3>
                  <div className="mt-2">
                    {g.zeilen.map((z) => (
                      <ZeileAnsicht key={z.key} zeile={z} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {!mitWegen && (
              <div className="mt-10">
                <Angebot s={s} stelle="mitte" />
              </div>
            )}
          </div>
        </section>

        {/* S4: Checkliste (Depot), wortgleich aus investmentStart.ts */}
        {s.checkliste && (
          <section className="border-t border-border bg-background py-12 md:py-16" data-anbieter-checkliste>
            <div className="container max-w-3xl">
              <h2 className="headline text-center text-3xl text-foreground md:text-4xl">
                {s.checkliste.titel[0]} <span className="text-primary">{s.checkliste.titel.slice(1).join(" ")}</span>
              </h2>
              <div className="mt-8 space-y-3">
                {s.checkliste.punkte.map((p, i) => (
                  <div key={p.titel} className="flex gap-4 rounded-lg border border-border bg-card p-5">
                    <span className="headline shrink-0 text-xl text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-[16px] font-bold text-foreground">{p.titel}</h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* S5: Schritte, dann der letzte Knopf */}
        <section className="border-t border-border bg-background py-14 md:py-20" data-anbieter-schritte>
          <div className="container max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-1.5 text-[12px] font-semibold tracking-wide text-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Bereit?
            </span>
            <h2 className="headline mt-5 text-3xl leading-[1.05] text-foreground md:text-5xl">
              In ein paar Minuten <span className="text-primary">eröffnet.</span>
            </h2>
            <ol className="mx-auto mt-8 grid max-w-[760px] gap-3 sm:grid-cols-3">
              {s.schritte.map((st, i) => (
                <li key={st.titel} className="rounded-lg border border-border bg-card p-5 text-left">
                  <span className="text-[13px] font-semibold text-muted-foreground">Schritt {i + 1}</span>
                  <p className="mt-1 text-[16px] font-bold text-foreground">{st.titel}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{st.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              {mitWegen ? <Wege s={s} stelle="ende" id="eroeffnen" zins={zins} /> : <Angebot s={s} stelle="ende" id="eroeffnen" />}
            </div>
          </div>
        </section>

        {/* S6: Nummer 2, klein, nur auf Platz 1 und nur mit eigener Seite, ein interner Link ohne Partnerlink */}
        {nr2Seite && nr2 && (
          <section className="border-t border-border bg-background py-10 md:py-14" data-anbieter-nr2>
            <div className="container max-w-[560px]">
              <p className="text-center text-[15px] font-semibold text-muted-foreground">Meine Nummer 2</p>
              <div className="mt-3 rounded-lg border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                  <AnbieterLogo name={nr2.name} domain={nr2.domain} gross />
                  {nr2Note !== undefined && (
                    <span className="ml-auto flex shrink-0 flex-col items-end gap-1 text-[14px] font-semibold text-foreground">
                      {noteWort(nr2Note)} ({noteZahl(nr2Note)})
                      <Sterne note={nr2Note} />
                    </span>
                  )}
                </div>
                <p className="mt-2 text-[15px] font-bold text-foreground">
                  {nr2.name} {nr2.produkt}
                </p>
                <Link
                  to={nr2Seite.pfad}
                  className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-5 text-[15px] font-semibold text-primary transition-colors hover:border-primary"
                >
                  Zur Seite von {nr2.name} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* S7: Pflichthinweise, Werbehinweis nur mit Partnerlink */}
        <section className="border-t border-border/60 bg-surface py-8">
          <div className="container max-w-3xl text-center">
            {partner && (
              <p className="text-[13px] leading-relaxed text-foreground/80" data-werbehinweis>
                * Werbung/Affiliate-Link: Eröffnest du über meinen Link, bekomme ich eine Provision. Für dich kostet es nichts extra.{" "}
                <Link to="/wie-ich-geld-verdiene" className="underline underline-offset-2">
                  Wie ich Geld verdiene
                </Link>
              </p>
            )}
            <p className={partner ? "mt-3" : ""}>
              <Link to={vergleichPfad(s.art, s.land)} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline">
                Alle {stand.anzahl} {s.art === "geschaeftskonto" ? "Geschäftskonten" : s.art === "depot" ? "Depots" : "Girokonten"} im Vergleich <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default AnbieterVerkaufsseite;
