import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Seo from "@/components/Seo";
import { MatchUnten } from "@/components/CheckEinstieg";
import AnbieterLogo from "@/components/AnbieterLogo";
import { ANBIETER_LOGOS } from "@/data/anbieterLogos";
import GiroKnopfHinweis from "@/components/GiroKnopfHinweis";
import eliasAutor from "@/assets/elias-autor.webp";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { BONUS_KONTEN, BBBANK_PRAEMIE, GIRO_BONUS_FASSUNG, GIRO_BONUS_SRC, GIRO_BONUS_STAND, euro, type BonusKonto } from "@/data/girokontoBonus";
import { findStartPartner } from "@/data/investmentStart";
import { blockerFest, direktLink } from "@/lib/direktLink";
import { ereignis } from "@/lib/messung";

/**
 * /vorlagen/girokonto-bonus: Ziel des DM-Worts KONTO (Ablauf „Konto“ in ManyChat, Link /vorlagen/girokonto-bonus?src=dmkonto).
 *
 * VK1 (Elias 05.12.2026, Vault raw/2026-12-05-elias-vk1-01-konto-video-viral-conversion-maximum.md): Das Reel „10 Girokonten für
 * Muslime gerankt“ ging viral, 96 % der Zuschauer folgen nicht. „Das Freebie. Keine Ablenkung. … Auch Leute, die sich wenig mit
 * Investment auskennen. Das heißt richtig grundlegend bauen. Und richtig Vertrauen gewinnen. Also die Conversion auf Maximum heben.
 * … Wir wollen den Fokus rein auf die Konten machen.“ Darum: oben keine Guide-Leiste (SiteHeader), Reihenfolge Versprechen,
 * warum nicht jedes Konto passt, woran ich messe, Nummer 1 mit einem Hauptknopf, Einwand „Wechseln dauert lange“, Top 3 kurz,
 * Test für Unsichere. Vorher (GB1, 20.11.2026): Vergleich zuerst und drei gleich große Knöpfe in der „freien Wahl“.
 * Bleibt von GB1: Vergleich vor dem ersten Knopf („Am Anfang muss erstmal das Versprechen eingehalten werden“).
 * Zahlen und Belege: `src/data/girokontoBonus.ts` und `girokontoAnzeige` (dieselben Daten wie /vergleich/girokonto).
 * Messung: jedes Ereignis trägt `fassung: "vk1"`.
 */

/** Seite der ganzen Rangliste, direkt, ohne Umweg (wie `DEPOT_VERGLEICH_PFAD` im Broker-Freebie). */
const GIRO_VERGLEICH_PFAD = "/vergleich/girokonto";

/** Wie viele Konten der Vergleich auf finanzmuslim.com führt (gleiche Zahl wie dort, nicht von Hand). */
const KONTEN_VERGLICHEN = girokontoAnzeige.length;

const link = (out: string, stelle: string) => {
  const start = findStartPartner(out);
  return start ? direktLink(start, `?src=${stelle}`) : `/out/${out}?src=${stelle}`;
};

const HAUPT = "btn-spark w-full";
/** Zweiter Rang: weiß mit blauem Rand, damit der Hauptknopf der einzige gefüllte bleibt. */
const ZWEIT =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-primary bg-background px-6 text-[17px] font-bold text-primary transition-colors hover:bg-accent";

const Knopf = ({
  to,
  anbieter,
  stelle,
  rang = "haupt",
  children,
}: {
  to: string;
  anbieter: string;
  stelle: string;
  rang?: "haupt" | "zweit";
  children: ReactNode;
}) =>
  to.startsWith("http") ? (
    <a
      href={blockerFest(anbieter, to, false).href}
      rel="sponsored noopener"
      className={rang === "haupt" ? HAUPT : ZWEIT}
      onClick={(e) => {
        ereignis("partner_klick", { anbieter, knopf: stelle, weg: "direkt", von: "girokonto-bonus", fassung: GIRO_BONUS_FASSUNG });
        blockerFest(anbieter, to, false).oeffnen?.(e);
      }}
    >
      {children}
    </a>
  ) : (
    <Link to={to} className={rang === "haupt" ? HAUPT : ZWEIT}>
      {children}
    </Link>
  );

const Ja = () => <Check className="mx-auto h-5 w-5 text-gain" strokeWidth={3} aria-label="ja" />;

/** Haken vor einer Zeile (Liste „woran ich messe“ und Karte der Nummer 1). */
const Haken = ({ children }: { children: ReactNode }) => (
  <li className="flex items-start gap-3">
    <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gain-soft text-gain">
      <Check className="h-3.5 w-3.5" strokeWidth={3.2} aria-hidden />
    </span>
    <span>{children}</span>
  </li>
);

/** Die drei Stellen, an denen ein normales Konto Zinsen bringen kann: Titel und ein Satz, ohne Fachwort. */
const PROBLEME: { titel: string; text: string }[] = [
  { titel: "Zinsen auf dein Guthaben", text: "Manche Banken zahlen dir Zinsen, ohne dass du etwas tust." },
  { titel: "Ein Dispo, den du nie wolltest", text: "Manche Banken räumen dir automatisch einen Dispo ein. Das ist ein Kredit, und Kredite kosten Zinsen." },
  { titel: "Ein Sparkonto, das mitkommt", text: "Manche Banken eröffnen gleich ein Tagesgeldkonto dazu. Es zahlt Zinsen, sobald Geld darauf liegt." },
];

const norisbank = BONUS_KONTEN[0];
const alternativen = BONUS_KONTEN.slice(1);

/** Ein Grund je Alternative, nur aus den Werten in girokontoBonus.ts. */
const GRUND: Record<string, (k: BonusKonto) => string> = {
  "bbbank-bettersmart": () => `Wenn du Bargeld in der Filiale einzahlst. Dazu ${euro(BBBANK_PRAEMIE.betrag)} Startprämie für Neukunden.`,
  "consorsbank-girokonto": (k) => `Wenn du kein Bargeld einzahlst: bis ${k.gratisUnter} Jahre immer kostenlos.`,
};

const STELLE: Record<string, string> = {
  "bbbank-bettersmart": GIRO_BONUS_SRC.vk1Bb,
  "consorsbank-girokonto": GIRO_BONUS_SRC.vk1Cons,
};

const ZEILEN: [string, (k: BonusKonto) => ReactNode][] = [
  ["Keine Zinsen", () => <Ja />],
  ["Kostenlos unter", (k) => (k.ohneBedingung ? "Keine Grenze" : `${k.gratisUnter} Jahren`)],
  ["Sonst kostenlos ab", (k) => (k.ohneBedingung ? "Kein Eingang nötig" : `${euro(k.gratisAb)} Eingang`)],
  ["Startprämie", (k) => (k.id === "bbbank-bettersmart" ? <b className="text-primary">{euro(BBBANK_PRAEMIE.betrag)}</b> : "keine")],
  ["Bargeld einzahlen", (k) => k.bargeld],
];

const Ueberschrift = ({ children }: { children: ReactNode }) => (
  <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-tight text-foreground">{children}</h2>
);

const GirokontoBonus = () => {
  const ende = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ende.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const b = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      ereignis("freebie_ende", { wort: "girokonto", seite: window.location.pathname, fassung: GIRO_BONUS_FASSUNG });
      b.disconnect();
    }, { threshold: 0.3 });
    b.observe(el);
    return () => b.disconnect();
  }, []);

  const norisKnopf = (stelle: string) => (
    <Knopf to={link(norisbank.out, stelle)} anbieter={norisbank.out} stelle={stelle}>
      Bei {norisbank.name} eröffnen*
      <ArrowRight className="h-5 w-5" aria-hidden />
    </Knopf>
  );

  return (
    <>
      <Seo
        /* SEO92: Freebie bei Google aus (Regelbuch seo-und-blog „Freebies bei Google aus“, 31.10.; Elias 30.11. zum Guide); Links zählen weiter. */
        noindex
        noindexFolgen
        title="Das beste Konto für Muslime | finanzmuslim"
        description={`Aus ${KONTEN_VERGLICHEN} Konten verglichen: norisbank, BBBank und Consorsbank ohne Zinsen, mit Kosten, Bargeld und 50 € Startprämie bei der BBBank.`}
        path="/vorlagen/girokonto-bonus"
        brotkrumen={[{ name: "Top 3 Girokonten", path: "/vorlagen/girokonto-bonus" }]}
      />
      <main className="bg-background" data-vorlage="girokonto-bonus" data-fassung={GIRO_BONUS_FASSUNG}>
        <div className="mx-auto w-full max-w-[640px] px-5 pb-20 pt-8 md:pt-12">
          {/* 1. Vertrauen und Versprechen, noch kein Knopf */}
          <header data-gb-versprechen>
            <div className="flex items-center gap-3">
              <img src={eliasAutor} alt="Elias El-Gendy" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              <p className="text-[15px] leading-tight text-foreground">
                <b>Elias El-Gendy</b>
                <br />
                {KONTEN_VERGLICHEN} Konten verglichen
              </p>
            </div>
            <h1 className="mt-6 text-[34px] font-extrabold leading-[1.1] tracking-tight text-foreground md:text-[42px]">
              Meine Top 3 Girokonten für Muslime
            </h1>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              So schneiden die drei im Vergleich ab. Darunter siehst du, woran ich messe und welches meine Nummer 1 ist.
            </p>
          </header>

          {/* 2. Die Top 3, wie sie auf der Seite waren: Tabelle direkt nach dem Kopf */}
          <section className="mt-8" data-vk1-tabelle>
            <div data-bonus-tabelle>
              <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
                <table className="w-full min-w-[340px] border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="w-[28%] px-2 py-3"><span className="sr-only">Merkmal</span></th>
                      {BONUS_KONTEN.map((k, i) => (
                        <th key={k.id} scope="col" className="px-1 pb-3 pt-2 text-center align-top">
                          <span className={`mb-2 flex min-h-[36px] items-center justify-center rounded px-1.5 py-0.5 text-[12px] font-bold leading-tight ${i === 0 ? "bg-primary text-primary-foreground" : "bg-accent text-primary"}`}>
                            Nr. {i + 1}
                          </span>
                          <span className="mx-auto flex w-fit flex-col items-center gap-1.5">
                            <AnbieterLogo name={k.name} domain={k.domain} rand />
                            <span className="text-[14px] font-extrabold leading-tight text-foreground">{k.name}</span>
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="[&>tr]:border-b [&>tr]:border-border [&>tr:nth-child(even)]:bg-accent/40 last:[&>tr]:border-0">
                    {ZEILEN.map(([titel, wert]) => (
                      <tr key={titel}>
                        <th scope="row" className="px-2 py-3 text-left text-[14px] font-semibold leading-tight text-foreground">{titel}</th>
                        {BONUS_KONTEN.map((k) => (
                          <td key={k.id} className="px-1.5 py-3 text-center align-middle text-[15px] leading-tight text-foreground">
                            {wert(k)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-6 text-[17px] leading-snug text-foreground">
              Kommt ein Tagesgeldkonto mit, lässt du es leer. Einen Dispo beantragst du nicht.
            </p>
          </section>

          {/* 3. Woran ich messe, wie der Vergleich auf finanzmuslim.com */}
          <section className="mt-14" data-vk1-mass>
            <Ueberschrift>Daran messe ich jedes Konto</Ueberschrift>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              Ich habe {KONTEN_VERGLICHEN} Konten verglichen. Ein Konto muss vier Dinge können:
            </p>
            <ul className="mt-5 grid gap-3.5 text-[18px] leading-snug text-foreground">
              <Haken>Keine Zinsen ab dem ersten Tag</Haken>
              <Haken>Kein Dispo, den du nicht beantragt hast</Haken>
              <Haken>Eine Karte ohne Kredit</Haken>
              <Haken>Kontoführung und Karte ohne Kosten</Haken>
            </ul>
          </section>

          {/* 4. Nummer 1 mit dem einen Hauptknopf */}
          <section className="mt-14" data-vk1-nummer-eins data-bonus-karte={norisbank.out}>
            <div className="rounded-2xl border-2 border-primary bg-card p-5">
              <p className="inline-block rounded bg-primary px-2.5 py-1 text-[13px] font-extrabold text-primary-foreground">Meine Nummer 1</p>
              <div className="mt-4 flex items-center gap-4">
                <AnbieterLogo name={norisbank.name} domain={norisbank.domain} gross />
                {!ANBIETER_LOGOS[norisbank.domain] && <p className="text-[26px] font-extrabold leading-tight text-foreground">{norisbank.name}</p>}
              </div>
              <ul className="mt-5 grid gap-3.5 text-[17px] leading-snug text-foreground">
                <Haken>Keine Zinsen auf dein Guthaben</Haken>
                <Haken>Ein Dispo nur, wenn du ihn beantragst</Haken>
                <Haken>0 € Kontoführung, seit dem 1. Dezember für jeden und ohne Bedingung</Haken>
                <Haken>Kostenlose Mastercard Debitkarte</Haken>
              </ul>
              <GiroKnopfHinweis anbieter={norisbank.out} className="mt-5" />
              <div className="mt-4" data-vk1-hauptknopf>
                {norisKnopf(GIRO_BONUS_SRC.vk1Noris)}
              </div>
            </div>
          </section>

          {/* 5. Warum nicht jedes Konto passt, für Leute ohne Vorwissen */}
          <section className="mt-14" data-vk1-warum>
            <Ueberschrift>Darum passt nicht jedes Konto</Ueberschrift>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              Als Muslim musst du Zinsen meiden. Viele Muslime wissen nicht, dass sie bei einem Konto an drei Stellen stecken können.
            </p>
            <ol className="mt-6 grid gap-4">
              {PROBLEME.map((p, i) => (
                <li key={p.titel} className="flex gap-4 rounded-xl border border-border bg-card p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-[15px] font-extrabold text-primary-foreground">
                    {i + 1}
                  </span>
                  <p className="text-[17px] leading-snug text-foreground">
                    <b className="block text-[18px] leading-tight">{p.titel}</b>
                    <span className="mt-1.5 block">{p.text}</span>
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 6. Einwand „Wechseln dauert lange“ */}
          <section className="mt-14" data-vk1-wechsel>
            <Ueberschrift>Du musst nichts wechseln</Ueberschrift>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              Du eröffnest nur ein neues Konto, online per Video-Ident oder Post-Ident. Dein altes Konto bleibt, bis du es nicht mehr brauchst.
            </p>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              Willst du später ganz umziehen, hilft der Kontowechsel-Service: Er meldet Arbeitgeber, Lastschriften und Daueraufträge für dich um.
            </p>
            <div className="mt-6" data-vk1-zweiter-knopf>
              {norisKnopf(GIRO_BONUS_SRC.vk1Noris2)}
            </div>
          </section>

          {/* 7. Alternativen in zweitem Rang; hier endet die Seite für die Messung (freebie_ende) */}
          <section ref={ende} className="mt-14" data-vk1-top3>
            <p className="text-[20px] font-extrabold leading-tight text-foreground">Lieber eine Alternative?</p>
            <ul className="mt-4 grid gap-4">
              {alternativen.map((k, i) => (
                <li key={k.id} className="rounded-xl border border-border bg-card p-4" data-bonus-karte={k.out}>
                  <div className="flex items-center gap-3">
                    <AnbieterLogo name={k.name} domain={k.domain} gross />
                    {!ANBIETER_LOGOS[k.domain] && <p className="text-[20px] font-extrabold leading-tight text-foreground">{k.name}</p>}
                    <span className="ml-auto text-[13px] font-bold text-primary">Nr. {i + 2}</span>
                  </div>
                  <p className="mt-2 text-[16px] leading-snug text-foreground">{GRUND[k.id](k)}</p>
                  <GiroKnopfHinweis anbieter={k.out} className="mt-3" />
                  <div className="mt-3">
                    <Knopf to={link(k.out, STELLE[k.id])} anbieter={k.out} stelle={STELLE[k.id]} rang="zweit">
                      Bei {k.name} eröffnen*
                      <ArrowRight className="h-5 w-5" aria-hidden />
                    </Knopf>
                  </div>
                </li>
              ))}
            </ul>
            {/* Wie im Broker- und Geschäftskonto-Freebie: direkter Link auf die ganze Rangliste. */}
            <p className="mt-6 text-[16px] leading-snug text-foreground" data-bonus-ganzer-vergleich>
              <Link to={GIRO_VERGLEICH_PFAD} className="font-bold text-primary hover:underline">
                Zum ganzen Girokonto-Vergleich
              </Link>
            </p>
          </section>

          {/* 8. Für Unsichere: der Test */}
          <MatchUnten
            data-bonus-test
            className="mt-12"
            frage="Noch unsicher, welches?"
            match={
              <>
                Mach den Selbsttest: <span className="text-primary">{KONTEN_VERGLICHEN}</span>{" "}
                <span className="text-primary">Konten</span> verglichen, in 3 Fragen siehst du, welches zu dir passt.
              </>
            }
            art="konto"
            quelle="homepage"
            to={`/check?start=2&a1=konto&src=${GIRO_BONUS_SRC.vk1Alle}test`}
            onClick={() => ereignis("freebie_check_klick", { check: true, quelle: "girokonto-bonus", im: "freebie", stelle: "ende", wort: "konto", fassung: GIRO_BONUS_FASSUNG })}
          />

          <p className="mt-10 text-[14px] leading-snug text-foreground/80" data-werbehinweis>
            * Werbung: Über meine Links bekomme ich eine Provision, für dich kostet es nichts extra. Angaben am {GIRO_BONUS_STAND} bei den Banken gelesen, Aktionen können sich ändern.
          </p>
        </div>
      </main>
    </>
  );
};

export default GirokontoBonus;
