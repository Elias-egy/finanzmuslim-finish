import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, type ReactNode } from "react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import { ANBIETER_LOGOS } from "@/data/anbieterLogos";
import eliasAutor from "@/assets/elias-autor.webp";
import { geschaeftsAnzahl, bestFuer } from "@/data/geschaeftsRatgeber";
import { GESCHAEFT_CHECK_PFAD } from "@/data/geschaeftskontoCheckPfad";
import { GESCHAEFT_PLAETZE, GESCHAEFT_VERGLEICH_PFAD, gkLink, gkSrc, partnerVon } from "@/data/geschaeftskontoFreebie";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { ereignis } from "@/lib/messung";

/**
 * /vorlagen/geschaeftskonto-vergleich: Ziel des DM-Worts BUSINESS (Elias 03.12.2026: „Freebie Top 3 Geschäftskonten im Vergleich
 * als Freebie“). Aufbau wie das Broker-Freebie (`BrokerVergleich.tsx`) und das Girokonto-Freebie (`GirokontoBonus.tsx`), GB1 (Elias
 * 20.11.2026, Vault raw/2026-11-20-elias-gb1-girokonto-broker-freebie-reihenfolge-codex-psychologie.md): Versprechen zuerst, dann ein
 * sauberer Vergleich, „am Ende, hey, hier hast du die freie Wahl“, ganz unten der Test für Unsichere. Platz 1 bis 3 in der
 * Reihenfolge des Geschäftskonto-Vergleichs (`geschaeftskontoFreebie.ts`), jede Zeile aus dessen Daten, keine eigenen Urteile.
 */

const PLATZ = (i: number) => `Nr. ${i + 1}`;
const DREI = GESCHAEFT_PLAETZE;

/** Wert einer Zeile des Geschäftskonto-Vergleichs, wortgleich aus den Daten (`geschaeftskontoVergleich.ts`, Quelle je Wert dort). */
const w = (a: RohAnbieter, k: string) => String(a.werte[k] ?? "").trim();

/**
 * VG24-02 (Elias 03.12.2026: „Und bei Accountable und so viel zu wenig Details … zu wenig Vergleichsoptionen … meine Top 3. So bleibt
 * ein Depot ohne Zinsen … ist relativ clean. Ist relativ gut. Aber … diese Geschäftskonten muss dann auch so angepasst werden“):
 * sechs Zeilen wie im Broker-Freebie (`BrokerVergleich.tsx`), erst die Kosten, dann was du bekommst. Jede Zelle ist ein Wert aus dem
 * Vergleich, nur kürzer gesetzt („Unbegrenzt kostenlos“ unter „Kostenlose Buchungen“ als „Unbegrenzt“, bei der Karte nur der Preis).
 * Die drei Halal-Merkmale sind bei allen drei grün (nur solche Konten nimmt `GESCHAEFT_PLAETZE`, seit VW6D auch ohne Partnerlink); sie stehen darum einmal im Satz
 * über der Tabelle statt dreimal als Haken, wie „Alle drei zahlen keine Zinsen“ beim Broker.
 */
const ZEILEN: [string, (a: RohAnbieter) => ReactNode][] = [
  ["Kontoführung im Monat", (a) => w(a, "kontofuehrung")],
  ["Kostenlose Buchungen", (a) => (w(a, "buchungen") === "Unbegrenzt kostenlos" ? "Unbegrenzt" : w(a, "buchungen"))],
  // „Mastercard, 0 €“: die Marke steht beim Logo des Hauses, hier nur der Preis im Monat.
  ["Debitkarte im Monat", (a) => w(a, "debitkarte").replace(/^[^,]*,\s*/, "")],
  ["Bargeld abheben", (a) => w(a, "abheben")],
  ["Unterkonten", (a) => w(a, "unterkonten")],
  ["Für wen", (a) => w(a, "fuerWen")],
];

/** Lange Werte (die Rechtsformen) dürfen umbrechen, kurze bleiben auf einer Zeile. */
const kurz = (v: ReactNode) => typeof v === "string" && v.length <= 8;

const klick = (a: RohAnbieter) =>
  ereignis("partner_klick", { anbieter: partnerVon(a), knopf: gkSrc(a), weg: "out", von: "geschaeftskonto-vergleich" });

const GeschaeftskontoVergleich = () => {
  const ende = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ende.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const b = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      ereignis("freebie_ende", { wort: "geschaeftskonto-vergleich", seite: window.location.pathname });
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
        title="Meine Top 3 Geschäftskonten im Vergleich | finanzmuslim"
        description={`Aus ${geschaeftsAnzahl} Geschäftskonten verglichen: ${namen} ohne Guthabenzins, ohne Dispo ab Start und mit Karte ohne Kredit.`}
        path="/vorlagen/geschaeftskonto-vergleich"
        brotkrumen={[{ name: "Top 3 Geschäftskonten", path: "/vorlagen/geschaeftskonto-vergleich" }]}
      />
      <main className="bg-background" data-vorlage="geschaeftskonto-vergleich">
        <div className="mx-auto w-full max-w-[640px] px-4 pb-16 pt-8 md:pt-12">
          {/* 1. Versprechen aus dem Video */}
          <header data-gk-versprechen>
            <div className="flex items-center gap-3">
              <img src={eliasAutor} alt="Elias El-Gendy" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
              <p className="text-[15px] leading-tight text-foreground">
                <b>Elias El-Gendy</b>
                <br />
                {geschaeftsAnzahl} Geschäftskonten verglichen
              </p>
            </div>
            <h1 className="mt-5 text-[32px] font-extrabold leading-[1.1] tracking-tight text-foreground md:text-[40px]">
              Das sind meine Top 3 Geschäftskonten
            </h1>
            <p className="mt-3 text-[18px] leading-snug text-foreground">
              Alle drei zahlen keine Zinsen auf dein Guthaben, geben dir ab Start keinen Dispo und eine Karte ohne Kredit.
            </p>
          </header>

          {/* 2. Der Vergleich */}
          <section className="mt-8" data-gk-tabelle>
            <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
              <table className="w-full min-w-[340px] border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="w-[26%] px-2 py-3"><span className="sr-only">Merkmal</span></th>
                    {DREI.map((a, i) => (
                      <th key={a.id} scope="col" className="px-1 pb-3 pt-2 text-center align-top">
                        <span className={`mb-2 flex min-h-[36px] items-center justify-center rounded px-1.5 py-0.5 text-[12px] font-bold leading-tight ${i < 1 ? "bg-primary text-primary-foreground" : "bg-accent text-primary"}`}>
                          {PLATZ(i)}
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
                          className={`px-1.5 py-3 text-center align-middle leading-tight text-foreground ${kurz(wert(a)) ? "whitespace-nowrap text-[15px]" : "text-[12.5px]"} ${z === 0 ? "font-extrabold" : ""}`}
                        >
                          {wert(a)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Zwei Regeln */}
          <section className="mt-8 rounded-xl border border-border bg-card p-4" data-gk-regeln>
            <p className="text-[17px] font-extrabold text-foreground">So bleibt dein Konto ohne Zinsen</p>
            <ul className="mt-2 space-y-1.5 text-[16px] leading-snug text-foreground">
              <li>Ein Zinskonto, Tagesgeld oder Geldmarktfonds daneben eröffnest du nicht.</li>
              <li>Einen Dispo beantragst du nicht.</li>
            </ul>
          </section>

          {/* 4. Freie Wahl */}
          <section ref={ende} className="mt-12" data-gk-wahl>
            <h2 className="text-[26px] font-extrabold leading-tight text-foreground">Du hast die freie Wahl</h2>
            <p className="mt-1 text-[15px] leading-snug text-foreground">Werbung: Über meine Links bekomme ich eine Provision, für dich kostet es nichts extra.</p>
            <ul className="mt-4 grid gap-4">
              {DREI.map((a, i) => (
                <li key={a.id} className={`rounded-xl bg-card p-4 ${i < 1 ? "border-2 border-primary" : "border border-border"}`} data-gk-karte={a.link ? partnerVon(a) : a.id}>
                  <div className="flex items-center gap-3">
                    <AnbieterLogo name={a.name} domain={a.domain ?? ""} gross />
                    {!ANBIETER_LOGOS[a.domain ?? ""] && <p className="text-[20px] font-extrabold leading-tight text-foreground">{a.name}</p>}
                    <span className="ml-auto text-[13px] font-bold text-primary">{PLATZ(i)}</span>
                  </div>
                  <p className="mt-2 text-[16px] leading-snug text-foreground">{`Am besten für ${bestFuer(a)}.`}</p>
                  {a.link ? (
                    <a href={gkLink(a)} rel="sponsored noopener" onClick={() => klick(a)} className="btn-spark mt-3 w-full">
                      Bei {a.name} eröffnen*
                      <ArrowRight className="h-5 w-5" aria-hidden />
                    </a>
                  ) : (
                    /* Ohne Partnerlink kein Anbieter-Knopf, sondern der Weg in den Vergleich (Regelbuch freebies-und-guides, VG26-02). */
                    <Link to={GESCHAEFT_VERGLEICH_PFAD} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-primary px-4 py-3 text-[17px] font-bold text-primary">
                      Im Vergleich ansehen
                      <ArrowRight className="h-5 w-5" aria-hidden />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[16px] leading-snug text-foreground" data-gk-ganzer-vergleich>
              <Link to={GESCHAEFT_VERGLEICH_PFAD} className="font-bold text-primary hover:underline">
                Zum ganzen Geschäftskonto-Vergleich
              </Link>
            </p>
          </section>

          {/* 5. Für Unsichere: der Test */}
          <aside className="mt-10 rounded-xl border border-border bg-card p-4" data-gk-test>
            <h2 className="text-[22px] font-extrabold leading-tight text-foreground">
              Noch unsicher, welches?{" "}
              <span className="block">
                Mach den Selbsttest: <span className="text-primary">{geschaeftsAnzahl}</span>{" "}
                <span className="text-primary">Geschäftskonten</span> verglichen, in 3 Fragen siehst du, welches zu dir passt.
              </span>
            </h2>
            <Link
              to={GESCHAEFT_CHECK_PFAD}
              onClick={() => ereignis("freebie_check_klick", { check: true, quelle: "geschaeftskonto-vergleich", im: "freebie", stelle: "ende" })}
              className="btn-spark mt-4 w-full"
            >
              Selbsttest starten
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </aside>
        </div>
      </main>
    </>
  );
};

export default GeschaeftskontoVergleich;
