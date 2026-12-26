import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import AnbieterLogo from "@/components/AnbieterLogo";
import KursZeile from "@/components/vorlagen/KursZeile";
import { alleBoykottfrei, BF_STAND } from "@/data/boykottfreieAktien";
import { WELT_ETF, WELT_ETF_SUMME } from "@/data/boykottListePlus";
import { TOP3 } from "@/data/depotTop3";
import { FLATEX_RISIKO, FLATEX_VERWAHR, istFlatexDepot } from "@/data/flatexHinweise";
import { ereignis } from "@/lib/messung";

/**
 * BK8 (26.12.2026): der große Schluss der Boykott-Liste statt „Selbsttest starten“ (Elias: „Unten die Selbsttest starten ist nicht so
 * gut. Vielleicht investiere ohne Boykott als große Session und dann halt Werbung für wo du am besten“). Erst das Problem im
 * Welt-ETF, dann die geprüften Aktien, dann das Depot. Reihenfolge der Depots wie im Depot-Vergleich, nie nach Provision.
 * Kennung: g0bkinvest1 (Nummer 1), g0bkinvest2 (die zwei anderen), g0bkinvestalle (Vergleich).
 */
const ZUERST = ["ADBE", "TSM", "ZAL", "GRMN", "RBLX", "CROX"];
const oben = ZUERST.map((t) => alleBoykottfrei.find((a) => a.ticker === t)).filter((a) => a !== undefined);
const rest = alleBoykottfrei.filter((a) => !ZUERST.includes(a.ticker));

const komma = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const mitSrc = (ziel: string, src: string) => `${ziel}${ziel.includes("?") ? "&" : "?"}src=${src}`;
const klick = (stelle: string, anbieter: string) => ereignis("vergleich_klick", { im: "boykottliste", stelle, anbieter });

const InvestierenOhneBoykott = () => {
  const [alle, setAlle] = useState(false);
  const kasten = useRef<HTMLElement>(null);
  // Dieselbe Messung wie NaechsterTeil (CV4), damit die Quote mit der alten Fassung vergleichbar bleibt.
  useEffect(() => {
    const el = kasten.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (e) => {
        if (!e.some((x) => x.isIntersecting)) return;
        ereignis("freebie_ende", { wort: "boykott", seite: window.location.pathname, fassung: "bk9" });
        io.disconnect();
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [nr1, ...andere] = TOP3;
  return (
    <section ref={kasten} id="investieren" aria-labelledby="investieren-titel" className="scroll-mt-20" data-investieren-ohne-boykott>
      <h2 id="investieren-titel" className="text-[30px] font-extrabold leading-[1.1] text-foreground md:text-[38px]">
        Investieren ohne Boykott
      </h2>
      <p className="mt-3 text-[17px] leading-snug text-foreground/80">
        Von 100 € in einem normalen Welt-ETF gehen über {Math.floor(WELT_ETF_SUMME)} € allein an diese drei Firmen von der Liste:
      </p>
      <ul className="mt-4 grid grid-cols-3 gap-2">
        {WELT_ETF.map((w) => (
          <li key={w.name} className="rounded-lg bg-loss-soft p-3 text-center ring-1 ring-loss/20">
            <span className="flex justify-center">
              <AnbieterLogo name={w.name} domain={`${w.name.toLowerCase()}.com`} />
            </span>
            <p className="mt-2 text-[20px] font-extrabold tabular-nums leading-none text-loss">{komma(w.prozent)} €</p>
            <p className="mt-1 text-[13px] text-foreground/80">{w.name}</p>
          </li>
        ))}
      </ul>

      <h3 id="halal-aktien" className="mt-10 scroll-mt-24 text-[24px] font-extrabold leading-tight text-foreground">
        {alleBoykottfrei.length} Halal-Aktien ohne Boykott-Befund
      </h3>
      <p className="mt-2 text-[16px] leading-snug text-foreground/80">Alle einzeln geprüft: halal bei Musaffa, keine eigene Firma in Israel.</p>
      <div className="card-surface mt-4 overflow-hidden p-0">
        {[...oben, ...(alle ? rest : [])].map((z) => (
          <KursZeile key={z.ticker} name={z.name} ticker={z.ticker} bekanntFuer={z.text} />
        ))}
      </div>
      {!alle && (
        <button
          type="button"
          onClick={() => setAlle(true)}
          className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-lg border border-border bg-card text-[16px] font-bold text-primary hover:bg-accent"
        >
          Alle {alleBoykottfrei.length} Aktien zeigen
        </button>
      )}

      <div className="mt-10 rounded-2xl border-2 border-primary bg-card p-5 md:p-8" data-depot-nr1>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[24px] font-extrabold leading-tight text-foreground">Hier kaufst du sie</h3>
          <span className="shrink-0 text-[12px] text-muted-foreground">Werbung</span>
        </div>
        <p className="mt-2 text-[16px] leading-snug text-foreground/80">
          {nr1.name} ist die Nummer 1 in meinem Depot-Vergleich für Muslime.
        </p>
        <div className="mt-5 flex h-[72px] items-center justify-center rounded-lg border border-border bg-white px-4">
          <img src={`/guides/assets/logos/${nr1.domain}.wortmarke.svg`} alt={nr1.name} className="max-h-9 w-auto max-w-full object-contain" />
        </div>
        <ul className="mt-5 space-y-2.5">
          {nr1.punkte
            .filter((p) => !p.text.startsWith("Gold") && !p.text.startsWith("Islamic"))
            .map((p) => (
              <li key={p.text} className="flex items-start gap-3 text-[17px] leading-snug text-foreground">
                <span className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gain text-white dark:text-[#0B0D12]">
                  <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                </span>
                <span>
                  {p.text} {p.wert}
                  {istFlatexDepot(nr1.id) && p.text.startsWith("Depotgebühr") && <span className="block text-[15px]">{FLATEX_VERWAHR}</span>}
                </span>
              </li>
            ))}
        </ul>
        <Link
          to={mitSrc(nr1.link, "g0bkinvest1")}
          rel={nr1.partner ? "sponsored" : undefined}
          onClick={() => klick("nr1", nr1.name)}
          className="mt-6 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-primary text-[18px] font-bold text-primary-foreground hover:bg-primary/90"
        >
          Depot bei {nr1.name} öffnen{nr1.partner && "*"}
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
        {istFlatexDepot(nr1.id) && <p className="mt-2 text-center text-[17px]">{FLATEX_RISIKO}</p>}

        <p className="mt-6 text-[16px] font-bold text-foreground">Oder eins von diesen:</p>
        <ul className="mt-2 divide-y divide-border">
          {andere.map((d) => (
            <li key={d.id} className="py-3">
              <Link to={mitSrc(d.link, "g0bkinvest2")} rel={d.partner ? "sponsored" : undefined} onClick={() => klick("nr2", d.name)} className="flex min-h-[44px] items-center gap-3">
                <AnbieterLogo name={d.name} domain={d.domain} rand />
                <span className="min-w-0 flex-1 text-[16px] leading-tight">
                  <span className="font-bold text-foreground">{d.name}{d.partner && "*"}</span>
                  <span className="block text-[14px] text-muted-foreground">Order {d.punkte.find((p) => p.text.startsWith("Kosten"))?.wert}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              </Link>
              {istFlatexDepot(d.id) && <p className="text-[16px] leading-snug text-foreground">{FLATEX_RISIKO}</p>}
            </li>
          ))}
        </ul>
        <Link
          to={mitSrc("/vergleich/depot", "g0bkinvestalle")}
          onClick={() => klick("alle", "vergleich")}
          className="mt-1 inline-flex min-h-[44px] items-center gap-1 text-[16px] font-semibold text-primary hover:underline"
        >
          Alle Depots im Vergleich <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <p className="mt-2 text-[12px] leading-snug text-muted-foreground">
          * Werbung: Eröffnest du über meinen Link ein Depot, bekomme ich eine Provision, ohne Mehrkosten für dich.
        </p>
      </div>
      <p className="mt-3 text-[12px] leading-snug text-muted-foreground">
        Aktien geprüft am {BF_STAND.nach}. Einzelne Aktien schwanken stark. Der Boykott-Befund gilt für die Aktien, nicht für die Depot-Anbieter.
      </p>
    </section>
  );
};

export default InvestierenOhneBoykott;
