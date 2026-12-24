import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, type ReactNode } from "react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import { ANBIETER_LOGOS } from "@/data/anbieterLogos";
import eliasAutor from "@/assets/elias-autor.webp";
import { geschaeftsAnzahl, bestFuer, fuerWenSatz, geschaeftsName, kontofuehrung } from "@/data/geschaeftsRatgeber";
import { GESCHAEFT_CHECK_PFAD } from "@/data/geschaeftskontoCheckPfad";
import { GESCHAEFT_GMBH, GESCHAEFT_PLAETZE, GESCHAEFT_VERGLEICH_PFAD, GK_STELLE, gkSrc, partnerVon } from "@/data/geschaeftskontoFreebie";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { zinsHinweis } from "@/data/zinsHinweise";
import { ereignis } from "@/lib/messung";

/**
 * /vorlagen/geschaeftskonto-vergleich: Ziel des DM-Worts BUSINESS (Elias 03.12.2026: „Freebie Top 3 Geschäftskonten im Vergleich
 * als Freebie“).
 *
 * BF1 (Elias 23.12.2026, Vault raw/2026-12-23-elias-bf1-01-business-freebie-top3-wie-konto-freebie.md: „Aktualisiere das Business Freebie,
 * dass das die momentane Top 3 anzeigt und im guten Format ist. Also, dass es gut konvertet. So wie zum Beispiel … der Giro-Konto-Freebie“):
 * Aufbau wie das KONTO-Freebie nach VK1 (`GirokontoBonus.tsx`): Versprechen ohne Knopf, Top 3 als Tabelle, woran ich messe, Nummer 1 mit
 * einem Hauptknopf, Einwand „Du musst nichts wechseln“ mit zweitem Knopf, Alternativen im zweiten Rang, ganzer Vergleich, Selbsttest.
 * Vorher (VG24-02): Tabelle, zwei Regeln und drei gleich große Knöpfe in der „freien Wahl“.
 * Platz 1 bis 3 in der Reihenfolge des Geschäftskonto-Vergleichs (`geschaeftskontoFreebie.ts`), jede Zeile aus dessen Daten, keine eigenen
 * Urteile; Zinssätze je Konto aus `zinsHinweise.ts` (Beleg je Anbieter dort). Messung: jedes Ereignis trägt `fassung: "bf1"`.
 */

const FASSUNG = "bf1";
const DREI = GESCHAEFT_PLAETZE;
const EINS = DREI[0];
const ALTERNATIVEN = DREI.slice(1);

/** Wert einer Zeile des Geschäftskonto-Vergleichs, wortgleich aus den Daten (`geschaeftskontoVergleich.ts`, Quelle je Wert dort). */
const w = (a: RohAnbieter, k: string) => String(a.werte[k] ?? "").trim();

/** Betrag und Euro-Zeichen bleiben auf einer Zeile („0 €“ bricht sonst am Handy um). */
const nbsp = (t: string) => t.replace(/(\d) €/g, "$1\u00a0€");

/** Marken in Großbuchstaben („VISA“) wie im Fließtext üblich („Visa“), Repo-Regel: keine ganzen Wörter groß. */
const marke = (m: string) => (/^[A-Z]{3,}$/.test(m) ? m[0] + m.slice(1).toLowerCase() : m);

/** „Du hast eine GbR, UG oder GmbH?“: die Rechtsformen aus der Zeile „Für wen“ des Kontos, nur GbR, UG und GmbH (die häufigsten). */
const gesellschaften = (a: RohAnbieter) =>
  ["GbR", "UG", "GmbH"].filter((f) => w(a, "fuerWen").split(/,\s*/).includes(f)).join(", ").replace(/, ([^,]*)$/, " oder $1");

/** Unterkonten als Grund in der Karte der Alternative, nur wenn der Vergleich welche nennt. */
const unterkontenKurz = (a: RohAnbieter) => {
  const u = w(a, "unterkonten");
  return u === "Unbegrenzt" ? ", Unterkonten so viele du willst" : u && u !== "Keine" && u !== "Nicht angegeben" ? `, ${u} Unterkonten` : "";
};

const Ja = () => <Check className="mx-auto h-5 w-5 text-gain" strokeWidth={3} aria-label="ja" />;

/**
 * Zeilen wie im KONTO-Freebie: erst „Keine Zinsen“ und „Kein Dispo ab Start“ (bei allen drei grün, nur solche nimmt `GESCHAEFT_PLAETZE`), dann die Kosten, dann was du bekommst. Jede Zelle ist ein Wert aus dem Vergleich, nur
 * kürzer gesetzt („Unbegrenzt kostenlos“ unter „Kostenlose Buchungen“ als „Unbegrenzt“, bei der Karte nur der Preis).
 */
const ZEILEN: [string, (a: RohAnbieter) => ReactNode][] = [
  ["Keine Zinsen", () => <Ja />],
  ["Kein Dispo ab Start", () => <Ja />],
  ["Kontoführung im Monat", (a) => w(a, "kontofuehrung")],
  ["Kostenlose Buchungen", (a) => (w(a, "buchungen") === "Unbegrenzt kostenlos" ? "Unbegrenzt" : w(a, "buchungen"))],
  // „Mastercard, 0 €“: die Marke steht beim Logo des Hauses, hier nur der Preis im Monat.
  ["Debitkarte im Monat", (a) => w(a, "debitkarte").replace(/^[^,]*,\s*/, "")],
  ["Bargeld abheben", (a) => w(a, "abheben")],
  ["Unterkonten", (a) => w(a, "unterkonten")],
];

/** Lange Werte (die Rechtsformen) dürfen umbrechen, kurze bleiben auf einer Zeile. */
const kurz = (v: ReactNode) => typeof v === "string" && v.length <= 8;

const HAUPT = "btn-spark w-full";
/** Zweiter Rang: weiß mit blauem Rand, damit der Hauptknopf der einzige gefüllte bleibt (wie im KONTO-Freebie). */
const ZWEIT =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-primary bg-background px-6 py-2.5 text-center text-[17px] font-bold leading-tight text-primary transition-colors hover:bg-accent";

const Partnerknopf = ({ a, stelle, rang = "haupt", children }: { a: RohAnbieter; stelle: string; rang?: "haupt" | "zweit"; children: ReactNode }) => (
  <a
    href={`${a.link}?src=${stelle}`}
    rel="sponsored noopener"
    className={rang === "haupt" ? HAUPT : ZWEIT}
    onClick={() =>
      ereignis("partner_klick", { anbieter: partnerVon(a), knopf: stelle, weg: "out", von: "geschaeftskonto-vergleich", fassung: FASSUNG })
    }
  >
    {children}
    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
  </a>
);

/** Haken vor einer Zeile (Liste „woran ich messe“ und Karte der Nummer 1), wie im KONTO-Freebie. */
const Haken = ({ children }: { children: ReactNode }) => (
  <li className="flex items-start gap-3">
    <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gain-soft text-gain">
      <Check className="h-3.5 w-3.5" strokeWidth={3.2} aria-hidden />
    </span>
    <span>{children}</span>
  </li>
);

/** Grüne Meldung über dem Knopf wie `GiroKnopfHinweis`: der belegte Zinssatz des Kontos aus `zinsHinweise.ts`, ohne Satz keine Meldung. */
const ZinsHinweis = ({ a, className = "" }: { a: RohAnbieter; className?: string }) => {
  const satz = zinsHinweis("geschaeftskonto", a);
  if (!satz) return null;
  return (
    <div className={`flex items-start gap-2.5 rounded-xl border border-success/30 bg-success/10 px-3.5 py-3 text-left ${className}`} data-gk-zins={a.id}>
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-success-foreground">
        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
      </span>
      <p className="m-0 text-[15px] leading-snug text-foreground">
        <strong className="font-bold text-success dark:text-emerald-400">Konto ohne Zinsen</strong>
        <br />
        {satz}
      </p>
    </div>
  );
};

/** Haken der Nummer 1, jeder nur, wenn die Zeile des Vergleichs ihn trägt. */
const einsHaken = (a: RohAnbieter): string[] =>
  [
    a.werte.zinsfreiAbStart === "gut" ? "Keine Zinsen auf dein Guthaben" : "",
    a.werte.keinDispoAbStart === "gut" ? "Kein Dispo nach der Eröffnung" : "",
    w(a, "kontofuehrung") === "0 €" ? "0 € Kontoführung im Monat" : `Kontoführung ${kontofuehrung(a)}`,
    w(a, "buchungen") === "Unbegrenzt kostenlos" ? "Alle Buchungen kostenlos" : "",
    w(a, "unterkonten") === "Unbegrenzt" ? "Unterkonten, so viele du willst" : w(a, "unterkonten") && w(a, "unterkonten") !== "Keine" ? `${w(a, "unterkonten")} Unterkonten` : "",
    /^[^,]*,\s*0 €$/.test(w(a, "debitkarte")) ? `Kostenlose ${marke(w(a, "debitkarte").split(",")[0])} Debitkarte` : "",
  ].filter(Boolean);

const Ueberschrift = ({ children }: { children: ReactNode }) => (
  <h2 className="text-[26px] font-extrabold leading-[1.15] tracking-tight text-foreground">{children}</h2>
);

const GeschaeftskontoVergleich = () => {
  const ende = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ende.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const b = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      ereignis("freebie_ende", { wort: "geschaeftskonto-vergleich", seite: window.location.pathname, fassung: FASSUNG });
      b.disconnect();
    }, { threshold: 0.3 });
    b.observe(el);
    return () => b.disconnect();
  }, []);

  const namen = DREI.map((a) => a.name).join(", ").replace(/, ([^,]*)$/, " und $1");

  return (
    <>
      <Seo
        /* SEO92: Freebie bei Google aus (Regelbuch seo-und-blog „Freebies bei Google aus“, 31.10.; Elias 30.11. zum Guide); Links zählen weiter. */
        noindex
        noindexFolgen
        title="Meine Top 3 Geschäftskonten für Muslime | finanzmuslim"
        description={`Aus ${geschaeftsAnzahl} Geschäftskonten verglichen: ${namen} ohne Guthabenzins, ohne Dispo ab Start und mit Karte ohne Kredit.`}
        path="/vorlagen/geschaeftskonto-vergleich"
        brotkrumen={[{ name: "Top 3 Geschäftskonten", path: "/vorlagen/geschaeftskonto-vergleich" }]}
      />
      <main className="bg-background" data-vorlage="geschaeftskonto-vergleich" data-fassung={FASSUNG}>
        <div className="mx-auto w-full max-w-[640px] px-5 pb-20 pt-8 md:pt-12">
          {/* 1. Vertrauen und Versprechen, noch kein Knopf */}
          <header data-gk-versprechen>
            <div className="flex items-center gap-3">
              <img src={eliasAutor} alt="Elias El-Gendy" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              <p className="text-[15px] leading-tight text-foreground">
                <b>Elias El-Gendy</b>
                <br />
                {geschaeftsAnzahl} Geschäftskonten verglichen
              </p>
            </div>
            <h1 className="mt-6 text-[34px] font-extrabold leading-[1.1] tracking-tight text-foreground md:text-[42px]">
              Meine Top 3 Geschäftskonten für Muslime
            </h1>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              So schneiden die drei im Vergleich ab. Darunter siehst du, woran ich messe und welches meine Nummer 1 ist.
            </p>
          </header>

          {/* 2. Die Top 3 als Tabelle direkt nach dem Kopf */}
          <section className="mt-8" data-gk-tabelle>
            <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
              <table className="w-full min-w-[340px] border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="w-[26%] px-2 py-3"><span className="sr-only">Merkmal</span></th>
                    {DREI.map((a, i) => (
                      <th key={a.id} scope="col" className="px-1 pb-3 pt-2 text-center align-top">
                        <span className={`mb-2 flex min-h-[36px] items-center justify-center rounded px-1.5 py-0.5 text-[12px] font-bold leading-tight ${i === 0 ? "bg-primary text-primary-foreground" : "bg-accent text-primary"}`}>
                          Nr. {i + 1}
                        </span>
                        <span className="mx-auto flex w-fit flex-col items-center gap-1.5">
                          <AnbieterLogo name={a.name} domain={a.domain ?? ""} rand />
                          <span className="text-[14px] font-extrabold leading-tight text-foreground">{a.name}</span>
                          {a.produkt && <span className="text-[12px] font-medium leading-tight text-foreground">{a.produkt}</span>}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="[&>tr]:border-b [&>tr]:border-border [&>tr:nth-child(even)]:bg-accent/40 last:[&>tr]:border-0">
                  {ZEILEN.map(([titel, wert], z) => (
                    <tr key={titel}>
                      <th scope="row" className="px-2 py-3 text-left text-[14px] font-semibold leading-tight text-foreground">{titel}</th>
                      {DREI.map((a) => (
                        <td
                          key={a.id}
                          className={`px-1.5 py-3 text-center align-middle leading-tight text-foreground ${kurz(wert(a)) ? "whitespace-nowrap text-[15px]" : "text-[12.5px]"} ${z === 2 ? "font-extrabold" : ""}`}
                        >
                          {wert(a)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 text-[17px] leading-snug text-foreground" data-gk-regeln>
              Ein Zinskonto daneben eröffnest du nicht. Einen Dispo beantragst du nicht.
            </p>
          </section>

          {/* 3. Woran ich messe, wie der Geschäftskonto-Vergleich auf finanzmuslim.com rechnet */}
          <section className="mt-14" data-gk-mass>
            <Ueberschrift>Daran messe ich jedes Geschäftskonto</Ueberschrift>
            <p className="mt-4 text-[18px] leading-snug text-foreground">
              Ich habe {geschaeftsAnzahl} Geschäftskonten verglichen. Ein Konto muss diese Dinge können:
            </p>
            <ul className="mt-5 grid gap-3.5 text-[18px] leading-snug text-foreground">
              <Haken>Ohne Zinsen nutzbar</Haken>
              <Haken>Kein Dispo ab Start und eine Karte ohne Kredit</Haken>
              <Haken>Wenig Kosten für Kontoführung und Buchungen</Haken>
              <Haken>Unterkonten, damit du dein Geld trennen kannst</Haken>
              <Haken>Anschluss an deine Buchhaltung</Haken>
            </ul>
          </section>

          {/* 4. Nummer 1 mit dem einen Hauptknopf */}
          {EINS && (
            <section className="mt-14" data-gk-nummer-eins data-gk-karte={EINS.link ? partnerVon(EINS) : EINS.id}>
              <div className="rounded-2xl border-2 border-primary bg-card p-5">
                <p className="inline-block rounded bg-primary px-2.5 py-1 text-[13px] font-extrabold text-primary-foreground">Meine Nummer 1</p>
                <div className="mt-4 flex items-center gap-4">
                  <AnbieterLogo name={EINS.name} domain={EINS.domain ?? ""} gross />
                  {!ANBIETER_LOGOS[EINS.domain ?? ""] && <p className="text-[26px] font-extrabold leading-tight text-foreground">{EINS.name}</p>}
                </div>
                <p className="mt-3 text-[17px] leading-snug text-foreground">
                  {EINS.produkt ? `Tarif ${EINS.produkt}, für ${fuerWenSatz(EINS)}` : `Für ${fuerWenSatz(EINS)}`}
                </p>
                <ul className="mt-4 grid gap-3.5 text-[17px] leading-snug text-foreground">
                  {einsHaken(EINS).map((h) => (
                    <Haken key={h}>{h}</Haken>
                  ))}
                </ul>
                <ZinsHinweis a={EINS} className="mt-5" />
                <div className="mt-4" data-gk-hauptknopf>
                  {EINS.link ? (
                    <Partnerknopf a={EINS} stelle={gkSrc(EINS)}>
                      Bei {EINS.name} eröffnen*
                    </Partnerknopf>
                  ) : (
                    <Link to={GESCHAEFT_VERGLEICH_PFAD} className={HAUPT}>
                      Im Vergleich ansehen
                      <ArrowRight className="h-5 w-5" aria-hidden />
                    </Link>
                  )}
                </div>
                {GESCHAEFT_GMBH && (
                  <div className="mt-5 border-t border-border pt-4" data-gk-gmbh>
                    <p className="text-[16px] leading-snug text-foreground">
                      Du hast eine {gesellschaften(GESCHAEFT_GMBH)}? Dann nimm <b>{geschaeftsName(GESCHAEFT_GMBH)}</b>, Kontoführung {nbsp(kontofuehrung(GESCHAEFT_GMBH))}.
                    </p>
                    <div className="mt-3">
                      <Partnerknopf a={GESCHAEFT_GMBH} stelle={GK_STELLE.gmbh} rang="zweit">
                        Für {gesellschaften(GESCHAEFT_GMBH)} eröffnen*
                      </Partnerknopf>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 5. Einwand „Ich habe schon ein Konto“ */}
          {EINS?.link && (
            <section className="mt-14" data-gk-wechsel>
              <Ueberschrift>Du musst nichts wechseln</Ueberschrift>
              <p className="mt-4 text-[18px] leading-snug text-foreground">
                Du eröffnest das neue Konto online. Dein altes Konto bleibt, bis du es nicht mehr brauchst.
              </p>
              {w(EINS, "kontowechsel") === "Ja" && (
                <p className="mt-4 text-[18px] leading-snug text-foreground">
                  Willst du später ganz umziehen, hilft dir der Kontowechsel-Service von {EINS.name}.
                </p>
              )}
              <div className="mt-6" data-gk-zweiter-knopf>
                <Partnerknopf a={EINS} stelle={GK_STELLE.einsZwei}>
                  Bei {EINS.name} eröffnen*
                </Partnerknopf>
              </div>
            </section>
          )}

          {/* 6. Alternativen im zweiten Rang; hier endet die Seite für die Messung (freebie_ende) */}
          <section ref={ende} className="mt-14" data-gk-wahl>
            <p className="text-[20px] font-extrabold leading-tight text-foreground">Lieber eine Alternative?</p>
            <ul className="mt-4 grid gap-4">
              {ALTERNATIVEN.map((a, i) => (
                <li key={a.id} className="rounded-xl border border-border bg-card p-4" data-gk-karte={a.link ? partnerVon(a) : a.id}>
                  <div className="flex items-center gap-3">
                    <AnbieterLogo name={a.name} domain={a.domain ?? ""} gross />
                    {!ANBIETER_LOGOS[a.domain ?? ""] && <p className="text-[20px] font-extrabold leading-tight text-foreground">{a.name}</p>}
                    <span className="ml-auto text-[13px] font-bold text-primary">Nr. {i + 2}</span>
                  </div>
                  <p className="mt-2 text-[16px] leading-snug text-foreground">
                    {`${geschaeftsName(a)}: am besten für ${bestFuer(a)}. ${nbsp(kontofuehrung(a)).replace(/^./, (c) => c.toUpperCase())}${unterkontenKurz(a)}.`}
                  </p>
                  <ZinsHinweis a={a} className="mt-3" />
                  <div className="mt-3">
                    {a.link ? (
                      <Partnerknopf a={a} stelle={gkSrc(a)} rang="zweit">
                        Bei {a.name} eröffnen*
                      </Partnerknopf>
                    ) : (
                      /* Ohne Partnerlink kein Anbieter-Knopf, sondern der Weg in den Vergleich (Regelbuch freebies-und-guides, VG26-02; LG3d). */
                      <Link to={GESCHAEFT_VERGLEICH_PFAD} className={ZWEIT}>
                        Im Vergleich ansehen
                        <ArrowRight className="h-5 w-5" aria-hidden />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[16px] leading-snug text-foreground" data-gk-ganzer-vergleich>
              <Link to={GESCHAEFT_VERGLEICH_PFAD} className="font-bold text-primary hover:underline">
                Zum ganzen Geschäftskonto-Vergleich
              </Link>
            </p>
          </section>

          {/* 7. Für Unsichere: der Selbsttest */}
          <aside className="mt-12 rounded-xl border border-border bg-card p-4" data-gk-test>
            <h2 className="text-[22px] font-extrabold leading-tight text-foreground">
              Noch unsicher, welches?{" "}
              <span className="block">
                Mach den Selbsttest: <span className="text-primary">{geschaeftsAnzahl}</span>{" "}
                <span className="text-primary">Geschäftskonten</span> verglichen, in 3 Fragen siehst du, welches zu dir passt.
              </span>
            </h2>
            <Link
              to={GESCHAEFT_CHECK_PFAD}
              onClick={() =>
                ereignis("freebie_check_klick", { check: true, quelle: "geschaeftskonto-vergleich", im: "freebie", stelle: "ende", fassung: FASSUNG })
              }
              className="btn-spark mt-4 w-full"
            >
              Selbsttest starten
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </aside>

          <p className="mt-10 text-[14px] leading-snug text-foreground/80" data-werbehinweis>
            * Werbung: Über meine Links bekomme ich eine Provision, für dich kostet es nichts extra.
          </p>
        </div>
      </main>
    </>
  );
};

export default GeschaeftskontoVergleich;
