import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { MatchUnten } from "@/components/CheckEinstieg";
import { DEPOTS_GETESTET } from "@/data/halalFinanzCheckKern";
import AnbieterLogo from "@/components/AnbieterLogo";
import { ANBIETER_LOGOS } from "@/data/anbieterLogos";
import eliasAutor from "@/assets/elias-autor.webp";
import { LandWahl } from "@/components/land/LandWahl";
import { BROKER_SRC, brokerLink, type BrokerKarte } from "@/data/brokerFreebie";
import { BROKER_PLAETZE, DEPOT_VERGLEICH_PFAD } from "@/data/brokerSeitePlaetze";
import { ereignis } from "@/lib/messung";
import { normalerLink } from "@/lib/anbieterZiel";
import { FLATEX_RISIKO, FLATEX_VERWAHR } from "@/data/flatexHinweise";
import { useEffect, useRef } from "react";

/**
 * /vorlagen/broker-vergleich: Ziel der DM-Wörter BROKER und INVEST.
 * GB1 (Elias 20.11.2026, Vault raw/2026-11-20-elias-gb1-girokonto-broker-freebie-reihenfolge-codex-psychologie.md):
 * Versprechen aus dem Video zuerst („über 30 Broker verglichen … meine Top 3“), dann ein sauberer Vergleich, „am Ende, hey,
 * hier hast du die freie Wahl“, ganz unten der Test für Unsichere. Ersetzt für diese Seite RN16-42 (nur der Check-Kasten,
 * keine Anbieter-Knöpfe). Aufbau nach Codex-Gutachten (Vault data/conversion/gb1-codex-gutachten.md); seit VG23 (Elias SEO99-17,
 * 02.12.2026) stehen Platz 1 bis 3 in der Reihenfolge des Depot-Vergleichs (`brokerSeitePlaetze.ts`), nicht mehr von Hand. „Kosten pro
 * Order“ fehlt mit Absicht (Regelbuch freebies-und-guides Nie, 07.11.). Zahlen und Belege: `src/data/brokerFreebie.ts`.
 */

/** Platz 1 bis 3 wie im Depot-Vergleich (VG23, `brokerSeitePlaetze.ts`): in Tabelle und Wahl dieselbe Reihenfolge. */
const DREI = BROKER_PLAETZE;
const PLATZ = (i: number) => `Nr. ${i + 1}`;
const NAMEN = DREI.map((k) => k.name).join(", ").replace(/, ([^,]*)$/, " und $1");

/** „12 von 12“ + „7 von 7“ + „3 von 3“ = „22 von 22“: Summe der Halal-Anlagen aus den Tabellenwerten, nichts von Hand. */
const summe = (k: BrokerKarte) => {
  const paare = [k.etfs, k.gold, k.sukuk].map((t) => t.match(/(\d+)\s*von\s*(\d+)/)).filter((m): m is RegExpMatchArray => !!m);
  if (paare.length !== 3) return null;
  return `${paare.reduce((n, m) => n + Number(m[1]), 0)} von ${paare.reduce((n, m) => n + Number(m[2]), 0)}`;
};

// GB2-06 (Elias 21.11.: „bei Flatex für Profis … 22 von 22 Halal Investments … keine zweite Reihe … Depotgebühr 0 Euro kann dann raus
// bei Traders Place. Dann haben wir nur einen Zeiler“): je Karte eine Zeile.
const grund = (k: BrokerKarte) => {
  if (k.rolle === "profi") {
    const s = summe(k);
    return s ? `Für Profis: ${s} Halal-Investments.` : `Für Profis: ${k.etfs} Islamic ETFs und Fonds.`;
  }
  if (k.rolle === "start")
    return `Für den Start: Sparplan ab ${k.sparplanAb}${k.sparplanKosten === "0 €" ? ", ohne Kosten je Rate" : ""}.`;
  return `${k.etfs} Islamic ETFs und Fonds.`;
};

const klick = (k: BrokerKarte) => ereignis("partner_klick", { anbieter: k.out, knopf: k.src, weg: "out", von: "broker-vergleich" });

const ZEILEN: [string, (k: BrokerKarte) => string][] = [
  ["Islamic ETFs und Fonds", (k) => k.etfs],
  ["Gold und Edelmetalle", (k) => k.gold],
  ["Sukuk", (k) => k.sukuk],
  ["Depotgebühr", (k) => k.depotgebuehr],
  ["Sparplan ab", (k) => k.sparplanAb],
  // GB1-02 (Elias 21.11.: „bei Brokern Order ab … Schreibe auch nicht ab“): nur der Grundpreis je Order, ohne „ab“.
  ["Order ab", (k) => k.order.match(/(\d+(?:,\d+)?)\s?€/)?.[1].concat(" €") ?? k.order],
];

const BrokerVergleich = () => {
  const ende = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ende.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const b = new IntersectionObserver((e) => {
      if (!e.some((x) => x.isIntersecting)) return;
      ereignis("freebie_ende", { wort: "broker-vergleich", seite: window.location.pathname });
      b.disconnect();
    }, { threshold: 0.3 });
    b.observe(el);
    return () => b.disconnect();
  }, []);

  return (
    <>
      <Seo
        /* SEO92: Freebie bei Google aus (Regelbuch seo-und-blog „Freebies bei Google aus“, 31.10.; Elias 30.11. zum Guide); Links zählen weiter. */
        noindex
        noindexFolgen
        title="Meine Top 3 Halal Broker im Vergleich | finanzmuslim"
        description={`Aus über 30 Brokern verglichen: ${NAMEN} mit Islamic ETFs, Gold, Sukuk und Kosten.`}
        path="/vorlagen/broker-vergleich"
        brotkrumen={[{ name: "Top 3 Halal Broker", path: "/vorlagen/broker-vergleich" }]}
      />
      <main className="bg-background" data-vorlage="broker-vergleich">
        <div className="mx-auto w-full max-w-[640px] px-4 pb-16 pt-8 md:pt-12">
          {/* 1. Versprechen aus dem Video */}
          {/* Oben rechts die Länderwahl (VG27, Elias VG26-01: „oben rechts, wie auf meiner Hauptseite“). */}
          <header data-broker-versprechen>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={eliasAutor} alt="Elias El-Gendy" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                <p className="text-[15px] leading-tight text-foreground">
                  <b>Elias El-Gendy</b>
                  <br />
                  Über 30 Broker verglichen
                </p>
              </div>
              <LandWahl />
            </div>
            <h1 className="mt-5 text-[32px] font-extrabold leading-[1.1] tracking-tight text-foreground md:text-[40px]">
              Das sind meine Top 3 Broker
            </h1>
            <p className="mt-3 text-[18px] leading-snug text-foreground">Alle drei zahlen keine Zinsen auf dein Guthaben.</p>
          </header>

          {/* 2. Der Vergleich */}
          <section className="mt-8" data-broker-tabelle>
            <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
              <table className="w-full min-w-[340px] border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="w-[28%] px-2 py-3"><span className="sr-only">Merkmal</span></th>
                    {DREI.map((k, i) => (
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
                      {DREI.map((k) => (
                        <td key={k.id} className={`whitespace-nowrap px-1.5 py-3 text-center align-middle text-[15px] leading-tight text-foreground ${z === 0 ? "font-extrabold" : ""}`}>
                          {wert(k)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* flatex (financeAds, 30.11.2026): Fußnote zur Depotgebühr 0 €, lesbar in Textgröße. */}
            <p className="mt-3 text-[15px] leading-snug text-foreground" data-flatex-fussnote>
              Depotgebühr bei flatex: {FLATEX_VERWAHR}.
            </p>
          </section>

          {/* 3. Zwei Regeln */}
          <section className="mt-8 rounded-xl border border-border bg-card p-4" data-broker-regeln>
            <p className="text-[17px] font-extrabold text-foreground">So bleibt dein Depot ohne Zinsen</p>
            <ul className="mt-2 space-y-1.5 text-[16px] leading-snug text-foreground">
              {/* VG27 (Elias VG26-02, flatex-Mail 03.12.2026): kein automatischer Kredit mehr, der flatex-Satz ist weg. */}
              <li>Einen Wertpapierkredit beantragst du nicht.</li>
              <li>Ein Zinskonto oder Tagesgeld eröffnest du nicht.</li>
            </ul>
          </section>

          {/* 4. Freie Wahl */}
          <section ref={ende} className="mt-12" data-broker-wahl>
            <h2 className="text-[26px] font-extrabold leading-tight text-foreground">Du hast die freie Wahl</h2>
            <p className="mt-1 text-[15px] leading-snug text-foreground">Werbung: Über meine Links bekomme ich eine Provision, für dich kostet es nichts extra.</p>
            <ul className="mt-4 grid gap-4">
              {DREI.map((k, i) => (
                <li key={k.id} className={`rounded-xl bg-card p-4 ${i < 1 ? "border-2 border-primary" : "border border-border"}`} data-broker-karte={k.out || k.id}>
                  <div className="flex items-center gap-3">
                    <AnbieterLogo name={k.name} domain={k.domain} gross />
                    {!ANBIETER_LOGOS[k.domain] && <p className="text-[20px] font-extrabold leading-tight text-foreground">{k.name}</p>}
                    <span className="ml-auto text-[13px] font-bold text-primary">{PLATZ(i)}</span>
                  </div>
                  <p className="mt-2 text-[16px] leading-snug text-foreground">{grund(k)}</p>
                  {k.out ? (
                    <a href={brokerLink(k.out, k.src)} rel="sponsored noopener" onClick={() => klick(k)} className="btn-spark mt-3 w-full">
                      Bei {k.name} eröffnen*
                      <ArrowRight className="h-5 w-5" aria-hidden />
                    </a>
                  ) : (
                    /* Variante A: steht ein Depot ohne Partnerlink auf Platz 1 bis 3, führt sein Knopf als normaler Link auf seine Website (kein /out/, kein Stern, kein sponsored). */
                    normalerLink(k) && (
                      <a href={normalerLink(k)!.href} target="_blank" rel="nofollow noopener" data-normaler-link className="btn-spark mt-3 w-full">
                        Zu {k.name}
                        <ArrowRight className="h-5 w-5" aria-hidden />
                      </a>
                    )
                  )}
                  {/* flatex (financeAds, 30.11.2026): an jedem Knopf der Risikohinweis in Textgröße. */}
                  {k.out === "flatex" && <p className="mt-2 text-[16px] leading-snug text-foreground" data-flatex-risiko>{FLATEX_RISIKO}</p>}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[16px] leading-snug text-foreground" data-broker-ganzer-vergleich>
              <Link to={DEPOT_VERGLEICH_PFAD} className="font-bold text-primary hover:underline">
                Zum ganzen Depot-Vergleich
              </Link>
            </p>
          </section>

          {/* 5. Für Unsichere: der Test */}
          <MatchUnten
            data-broker-test
            className="mt-10"
            frage="Noch unsicher, welcher?"
            match={
              <>
                Mach den Selbsttest: <span className="text-primary">{DEPOTS_GETESTET}</span>{" "}
                <span className="text-primary">Depots</span> verglichen, in 3 Fragen siehst du, welches zu dir passt.
              </>
            }
            art="depot"
            quelle="broker-vergleich"
            to={`/check?quelle=broker-vergleich&src=${BROKER_SRC.vergleich}`}
            onClick={() => ereignis("freebie_check_klick", { check: true, quelle: "broker-vergleich", im: "freebie", stelle: "ende" })}
          />
        </div>
      </main>
    </>
  );
};

export default BrokerVergleich;
