import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import { ANBIETER_LOGOS } from "@/data/anbieterLogos";
import { LandWahl } from "@/components/land/LandWahl";
import eliasAutor from "@/assets/elias-autor.webp";
import { AT_GIRO_STAND, AT_GIRO_VERGLEICH_PFAD, AT_KONTEN, AT_KONTEN_VERGLICHEN, AT_SRC, type AtKonto } from "@/data/land/freebieAt";
import { ereignis } from "@/lib/messung";

/**
 * /at/vorlagen/girokonto-bonus: Österreich-Fassung des KONTO-Freebies (VG26, Elias 06.12.2026: „das Österreich-Freebie, aber in 1:1 im
 * gleichen Stil, nur natürlich mit den anderen Konten … Aber finde dein Match gibt es da erstmal nicht.“).
 *
 * Aufbau wie /vorlagen/girokonto-bonus (Fassung VK1): Versprechen, Top 3 als Tabelle, woran ich messe, Nummer 1 mit einem Hauptknopf,
 * „Du musst nichts wechseln“, Alternativen. Ohne Selbsttest (in Österreich gibt es ihn noch nicht). Konten und Werte aus dem
 * Österreich-Vergleich (`freebieAt.ts`), nichts von Hand. Ein Konto ohne eigenen Partnerweg bekommt keinen Anbieter-Knopf.
 */

const FASSUNG = "vg26at";
const VERGLICHEN = AT_KONTEN_VERGLICHEN;

const link = (out: string, stelle: string) => `/out/${out}?src=${stelle}`;

const HAUPT = "btn-spark w-full";
const ZWEIT =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-primary bg-background px-6 text-[17px] font-bold text-primary transition-colors hover:bg-accent";

const AnbieterKnopf = ({ k, stelle, rang = "haupt" }: { k: AtKonto; stelle: string; rang?: "haupt" | "zweit" }) =>
  k.out ? (
    <a
      href={link(k.out, stelle)}
      rel="sponsored noopener"
      className={rang === "haupt" ? HAUPT : ZWEIT}
      onClick={() => ereignis("partner_klick", { anbieter: k.out!, knopf: stelle, weg: "out", von: "girokonto-bonus-at", fassung: FASSUNG })}
    >
      Bei {k.name} eröffnen*
      <ArrowRight className="h-5 w-5" aria-hidden />
    </a>
  ) : (
    <Link to={AT_GIRO_VERGLEICH_PFAD} className={ZWEIT}>
      {k.name} im Vergleich ansehen
      <ArrowRight className="h-5 w-5" aria-hidden />
    </Link>
  );

const Ja = () => <Check className="mx-auto h-5 w-5 text-gain" strokeWidth={3} aria-label="ja" />;

const Haken = ({ children }: { children: ReactNode }) => (
  <li className="flex items-start gap-3">
    <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gain-soft text-gain">
      <Check className="h-3.5 w-3.5" strokeWidth={3.2} aria-hidden />
    </span>
    <span>{children}</span>
  </li>
);

const nummerEins = AT_KONTEN[0];
const alternativen = AT_KONTEN.slice(1);

const ZEILEN: [string, (k: AtKonto) => ReactNode][] = [
  ["Keine Zinsen", (k) => (k.zinsfrei ? <Ja /> : "offen")],
  ["Kein Dispo ab Start", (k) => (k.keinDispo ? <Ja /> : "offen")],
  ["Kontoführung", (k) => k.kosten],
  ["Abheben im Ausland", (k) => k.auslandAbheben],
  ["Bargeld einzahlen", (k) => k.bargeld],
];

/** Ein Satz je Alternative, nur aus den Werten des Vergleichs. */
const grund = (k: AtKonto) =>
  k.kosten === "Immer 0 €" ? `Kontoführung immer 0 €, ohne Bedingung. ${k.karte.split(",")[0]} kostenlos.` : `Kontoführung ${k.kosten}.`;

const Ueberschrift = ({ children }: { children: ReactNode }) => (
  <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-tight text-foreground">{children}</h2>
);

const GirokontoBonusAt = () => {
  const ende = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ende.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const b = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      ereignis("freebie_ende", { wort: "girokonto", seite: window.location.pathname, fassung: FASSUNG });
      b.disconnect();
    }, { threshold: 0.3 });
    b.observe(el);
    return () => b.disconnect();
  }, []);

  if (!nummerEins) return null;

  return (
    <>
      <Seo
        noindex
        noindexFolgen
        title="Das beste Konto für Muslime in Österreich | finanzmuslim"
        description={`Aus ${VERGLICHEN} Konten in Österreich verglichen: ${AT_KONTEN.map((k) => k.name).join(", ")} ohne Zinsen, mit Kosten und Bargeld.`}
        path="/at/vorlagen/girokonto-bonus"
        brotkrumen={[{ name: "Top 3 Girokonten Österreich", path: "/at/vorlagen/girokonto-bonus" }]}
      />
      <main className="bg-background" data-vorlage="girokonto-bonus-at" data-fassung={FASSUNG}>
        <div className="mx-auto w-full max-w-[640px] px-5 pb-20 pt-8 md:pt-12">
          {/* 1. Vertrauen und Versprechen, noch kein Knopf; oben rechts die Länderwahl wie auf den Vergleichen */}
          <header data-gb-versprechen>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={eliasAutor} alt="Elias El-Gendy" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                <p className="text-[15px] leading-tight text-foreground">
                  <b>Elias El-Gendy</b>
                  <br />
                  {VERGLICHEN} Konten verglichen
                </p>
              </div>
              <LandWahl />
            </div>
            <h1 className="mt-6 text-[34px] font-extrabold leading-[1.1] tracking-tight text-foreground md:text-[42px]">
              Meine Top 3 Girokonten für Muslime in Österreich
            </h1>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              So schneiden die drei im Vergleich ab. Darunter siehst du, woran ich messe und welches meine Nummer 1 ist.
            </p>
          </header>

          {/* 2. Die Top 3 als Tabelle direkt nach dem Kopf */}
          <section className="mt-8" data-vk1-tabelle>
            <div data-bonus-tabelle>
              <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
                <table className="w-full min-w-[340px] border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="w-[28%] px-2 py-3"><span className="sr-only">Merkmal</span></th>
                      {AT_KONTEN.map((k, i) => (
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
                        {AT_KONTEN.map((k) => (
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

          {/* 3. Woran ich messe */}
          <section className="mt-14" data-vk1-mass>
            <Ueberschrift>Daran messe ich jedes Konto</Ueberschrift>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              Ich habe {VERGLICHEN} Konten in Österreich verglichen. Ein Konto muss diese Dinge können:
            </p>
            <ul className="mt-5 grid gap-3.5 text-[18px] leading-snug text-foreground">
              <Haken>Ohne Zinsen nutzbar</Haken>
              <Haken>Kein Dispo ab Start</Haken>
              <Haken>Kontoführung ohne Kosten</Haken>
              <Haken>Europaweit nutzbar: Bezahlen und Abheben im Ausland</Haken>
              <Haken>Kostenlose Karte</Haken>
            </ul>
          </section>

          {/* 4. Nummer 1 mit dem einen Hauptknopf */}
          <section className="mt-14" data-vk1-nummer-eins data-bonus-karte={nummerEins.out ?? nummerEins.id}>
            <div className="rounded-2xl border-2 border-primary bg-card p-5">
              <p className="inline-block rounded bg-primary px-2.5 py-1 text-[13px] font-extrabold text-primary-foreground">Meine Nummer 1</p>
              <div className="mt-4 flex items-center gap-4">
                <AnbieterLogo name={nummerEins.name} domain={nummerEins.domain} gross />
                {!ANBIETER_LOGOS[nummerEins.domain] && <p className="text-[26px] font-extrabold leading-tight text-foreground">{nummerEins.name}</p>}
              </div>
              <ul className="mt-5 grid gap-3.5 text-[17px] leading-snug text-foreground">
                {nummerEins.zinsfrei && <Haken>Keine Zinsen auf dein Guthaben</Haken>}
                {nummerEins.keinDispo && <Haken>Kein Dispo ab Start</Haken>}
                <Haken>Kontoführung: {nummerEins.kosten.startsWith("ab ") ? `0 € ${nummerEins.kosten}` : nummerEins.kosten}</Haken>
                <Haken>{nummerEins.karte.split(",")[0]} Debitkarte, kostenlos</Haken>
                {nummerEins.auslandAbheben === "0 €" && <Haken>Abheben im Ausland 0 €</Haken>}
              </ul>
              <div className="mt-5" data-vk1-hauptknopf>
                <AnbieterKnopf k={nummerEins} stelle={AT_SRC.kontoNr1} />
              </div>
            </div>
          </section>

          {/* 5. Einwand „Wechseln dauert lange“ */}
          <section className="mt-14" data-vk1-wechsel>
            <Ueberschrift>Du musst nichts wechseln</Ueberschrift>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              Du öffnest in 10 Minuten ein neues Konto. Dein altes Konto bleibt, bis du es nicht mehr brauchst.
            </p>
            <div className="mt-6" data-vk1-zweiter-knopf>
              <AnbieterKnopf k={nummerEins} stelle={AT_SRC.kontoNr1b} />
            </div>
          </section>

          {/* 6. Alternativen in zweitem Rang; hier endet die Seite für die Messung */}
          <section ref={ende} className="mt-14" data-vk1-top3>
            <p className="text-[20px] font-extrabold leading-tight text-foreground">Lieber eine Alternative?</p>
            <ul className="mt-4 grid gap-4">
              {alternativen.map((k, i) => (
                <li key={k.id} className="rounded-xl border border-border bg-card p-4" data-bonus-karte={k.out ?? k.id}>
                  <div className="flex items-center gap-3">
                    <AnbieterLogo name={k.name} domain={k.domain} gross />
                    {!ANBIETER_LOGOS[k.domain] && <p className="text-[20px] font-extrabold leading-tight text-foreground">{k.name}</p>}
                    <span className="ml-auto text-[13px] font-bold text-primary">Nr. {i + 2}</span>
                  </div>
                  <p className="mt-2 text-[16px] leading-snug text-foreground">{grund(k)}</p>
                  <div className="mt-3">
                    <AnbieterKnopf k={k} stelle={AT_SRC.kontoAlt} rang="zweit" />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[16px] leading-snug text-foreground" data-bonus-ganzer-vergleich>
              <Link to={AT_GIRO_VERGLEICH_PFAD} className="font-bold text-primary hover:underline">
                Zum ganzen Girokonto-Vergleich Österreich
              </Link>
            </p>
          </section>

          <p className="mt-10 text-[14px] leading-snug text-foreground/80" data-werbehinweis>
            * Werbung: Über meine Links bekomme ich eine Provision, für dich kostet es nichts extra. Angaben aus dem Vergleich
            {AT_GIRO_STAND ? ` vom ${AT_GIRO_STAND}` : ""}, Aktionen können sich ändern.
          </p>
        </div>
      </main>
    </>
  );
};

export default GirokontoBonusAt;
