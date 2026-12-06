import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import { ANBIETER_LOGOS } from "@/data/anbieterLogos";
import { LandWahl } from "@/components/land/LandWahl";
import eliasAutor from "@/assets/elias-autor.webp";
import { AT_BROKER, AT_DEPOT_VERGLEICH_PFAD, AT_DEPOTS_VERGLICHEN, AT_SRC, type AtBroker } from "@/data/land/freebieAt";
import { FLATEX_RISIKO, FLATEX_VERWAHR } from "@/data/flatexHinweise";
import { ereignis } from "@/lib/messung";

/**
 * /at/vorlagen/broker-vergleich: Österreich-Fassung des BROKER-Freebies (VG26-01, Elias 06.12.2026: „das Österreich-Freebie, aber in 1:1
 * im gleichen Stil, nur natürlich mit den anderen Konten. Und das kannst du umsetzen für auch bei Broker … Aber finde dein Match gibt es
 * da erstmal nicht.“).
 *
 * Aufbau 1:1 wie /vorlagen/broker-vergleich (GB1): Versprechen, Top 3 als Tabelle, zwei Regeln, „Du hast die freie Wahl“. Ohne Selbsttest.
 * Die drei sind die echte Top 3 des Österreich-Depot-Vergleichs (Elias VG26-02: „meine Top 3 muss nicht die mit dem Partnerlinks sein“),
 * Werte aus `freebieAt.ts`, nichts von Hand. Ohne Partnerweg kein Anbieter-Knopf, sondern der Weg in den Vergleich.
 * Regel-Kasten ohne den flatex-Satz zum Kreditrahmen (flatex-Mail 03.12.2026: kein automatischer Kredit mehr in DE und AT).
 */

const FASSUNG = "vg27at";
const PLATZ = (i: number) => `Nr. ${i + 1}`;
const NAMEN = AT_BROKER.map((k) => k.name).join(", ").replace(/, ([^,]*)$/, " und $1");

/** „5 von 6“ + „8 von 8“ + „1 von 1“ = „14 von 15“: Summe der Halal-Anlagen aus den Tabellenwerten. */
const summe = (k: AtBroker) => {
  const paare = [k.etfs, k.gold, k.sukuk].map((t) => t.match(/(\d+)\s*von\s*(\d+)/)).filter((m): m is RegExpMatchArray => !!m);
  if (paare.length !== 3) return null;
  return [paare.reduce((n, m) => n + Number(m[1]), 0), paare.reduce((n, m) => n + Number(m[2]), 0)] as const;
};

/** Ein Satz je Karte wie im deutschen Freebie (GB2-06), nur aus den Werten des Vergleichs. */
const grund = (k: AtBroker) => {
  const s = summe(k);
  const voll = s && s[0] === s[1];
  const sparplanFrei = k.sparplanKosten === "0 €";
  if (voll && sparplanFrei) return `Alle ${s[0]} Halal-Investments, Sparplan ab ${k.sparplanAb} ohne Kosten je Rate.`;
  if (voll) return `Für Profis: ${s[0]} von ${s[1]} Halal-Investments.`;
  if (sparplanFrei) return `Für den Start: Sparplan ab ${k.sparplanAb}, ohne Kosten je Rate.`;
  return `${k.etfs} Islamic ETFs und Fonds.`;
};

const ZEILEN: [string, (k: AtBroker) => string][] = [
  ["Islamic ETFs und Fonds", (k) => k.etfs],
  ["Gold und Edelmetalle", (k) => k.gold],
  ["Sukuk", (k) => k.sukuk],
  ["Depotgebühr", (k) => k.depotgebuehr],
  ["Sparplan ab", (k) => k.sparplanAb],
  ["Order ab", (k) => k.order],
];

const ZWEIT =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-primary bg-background px-6 text-[17px] font-bold text-primary transition-colors hover:bg-accent";

const Knopf = ({ k, i }: { k: AtBroker; i: number }) => {
  if (!k.out)
    return (
      <Link to={AT_DEPOT_VERGLEICH_PFAD} className={`${ZWEIT} mt-3`}>
        {k.name} im Vergleich ansehen
        <ArrowRight className="h-5 w-5" aria-hidden />
      </Link>
    );
  const stelle = AT_SRC.brokerPlatz[i] ?? AT_SRC.broker;
  return (
    <a
      href={`/out/${k.out}?src=${stelle}`}
      rel="sponsored noopener"
      onClick={() => ereignis("partner_klick", { anbieter: k.out!, knopf: stelle, weg: "out", von: "broker-vergleich-at", fassung: FASSUNG })}
      className="btn-spark mt-3 w-full"
    >
      Bei {k.name} eröffnen*
      <ArrowRight className="h-5 w-5" aria-hidden />
    </a>
  );
};

const BrokerVergleichAt = () => {
  const ende = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ende.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const b = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      ereignis("freebie_ende", { wort: "broker-vergleich", seite: window.location.pathname, fassung: FASSUNG });
      b.disconnect();
    }, { threshold: 0.3 });
    b.observe(el);
    return () => b.disconnect();
  }, []);

  if (AT_BROKER.length === 0) return null;
  const alleZinsfrei = AT_BROKER.every((k) => k.zinsfrei);
  const mitFlatex = AT_BROKER.some((k) => k.id.startsWith("flatex"));

  return (
    <>
      <Seo
        noindex
        noindexFolgen
        title="Meine Top 3 Halal Broker in Österreich | finanzmuslim"
        description={`Aus ${AT_DEPOTS_VERGLICHEN} Depots in Österreich verglichen: ${NAMEN} mit Islamic ETFs, Gold, Sukuk und Kosten.`}
        path="/at/vorlagen/broker-vergleich"
        brotkrumen={[{ name: "Top 3 Halal Broker Österreich", path: "/at/vorlagen/broker-vergleich" }]}
      />
      <main className="bg-background" data-vorlage="broker-vergleich-at" data-fassung={FASSUNG}>
        <div className="mx-auto w-full max-w-[640px] px-4 pb-16 pt-8 md:pt-12">
          {/* 1. Versprechen, oben rechts die Länderwahl wie auf den Vergleichen */}
          <header data-broker-versprechen>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={eliasAutor} alt="Elias El-Gendy" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                <p className="text-[15px] leading-tight text-foreground">
                  <b>Elias El-Gendy</b>
                  <br />
                  {AT_DEPOTS_VERGLICHEN} Depots verglichen
                </p>
              </div>
              <LandWahl />
            </div>
            <h1 className="mt-5 text-[32px] font-extrabold leading-[1.1] tracking-tight text-foreground md:text-[40px]">
              Das sind meine Top 3 Broker in Österreich
            </h1>
            {alleZinsfrei && <p className="mt-3 text-[18px] leading-snug text-foreground">Alle drei zahlen keine Zinsen auf dein Guthaben.</p>}
          </header>

          {/* 2. Der Vergleich */}
          <section className="mt-8" data-broker-tabelle>
            <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
              <table className="w-full min-w-[340px] border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="w-[28%] px-2 py-3"><span className="sr-only">Merkmal</span></th>
                    {AT_BROKER.map((k, i) => (
                      <th key={k.id} scope="col" className="px-1 pb-3 pt-2 text-center align-top">
                        <span className={`mb-2 flex min-h-[36px] items-center justify-center rounded px-1.5 py-0.5 text-[12px] font-bold leading-tight ${i < 1 ? "bg-primary text-primary-foreground" : "bg-accent text-primary"}`}>
                          {PLATZ(i)}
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
                  {ZEILEN.map(([titel, wert], z) => (
                    <tr key={titel}>
                      <th scope="row" className="px-2 py-3 text-left text-[14px] font-semibold leading-tight text-foreground">{titel}</th>
                      {AT_BROKER.map((k) => (
                        <td key={k.id} className={`whitespace-nowrap px-1.5 py-3 text-center align-middle text-[15px] leading-tight text-foreground ${z === 0 ? "font-extrabold" : ""}`}>
                          {wert(k)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {mitFlatex && (
              <p className="mt-3 text-[15px] leading-snug text-foreground" data-flatex-fussnote>
                Depotgebühr bei flatex: {FLATEX_VERWAHR}.
              </p>
            )}
          </section>

          {/* 3. Zwei Regeln, ohne flatex-Satz (flatex-Mail 03.12.2026) */}
          <section className="mt-8 rounded-xl border border-border bg-card p-4" data-broker-regeln>
            <p className="text-[17px] font-extrabold text-foreground">So bleibt dein Depot ohne Zinsen</p>
            <ul className="mt-2 space-y-1.5 text-[16px] leading-snug text-foreground">
              <li>Einen Wertpapierkredit beantragst du nicht.</li>
              <li>Ein Zinskonto oder Tagesgeld eröffnest du nicht.</li>
            </ul>
          </section>

          {/* 4. Freie Wahl; hier endet die Seite für die Messung (kein Selbsttest in Österreich) */}
          <section ref={ende} className="mt-12" data-broker-wahl>
            <h2 className="text-[26px] font-extrabold leading-tight text-foreground">Du hast die freie Wahl</h2>
            <p className="mt-1 text-[15px] leading-snug text-foreground">Werbung: Über meine Links bekomme ich eine Provision, für dich kostet es nichts extra.</p>
            <ul className="mt-4 grid gap-4">
              {AT_BROKER.map((k, i) => (
                <li key={k.id} className={`rounded-xl bg-card p-4 ${i < 1 ? "border-2 border-primary" : "border border-border"}`} data-broker-karte={k.out ?? k.id}>
                  <div className="flex items-center gap-3">
                    <AnbieterLogo name={k.name} domain={k.domain} gross />
                    {!ANBIETER_LOGOS[k.domain] && <p className="text-[20px] font-extrabold leading-tight text-foreground">{k.name}</p>}
                    <span className="ml-auto text-[13px] font-bold text-primary">{PLATZ(i)}</span>
                  </div>
                  <p className="mt-2 text-[16px] leading-snug text-foreground">{grund(k)}</p>
                  <Knopf k={k} i={i} />
                  {k.out?.startsWith("flatex") && <p className="mt-2 text-[16px] leading-snug text-foreground" data-flatex-risiko>{FLATEX_RISIKO}</p>}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[16px] leading-snug text-foreground" data-broker-ganzer-vergleich>
              <Link to={AT_DEPOT_VERGLEICH_PFAD} className="font-bold text-primary hover:underline">
                Zum ganzen Depot-Vergleich Österreich
              </Link>
            </p>
          </section>

        </div>
      </main>
    </>
  );
};

export default BrokerVergleichAt;
