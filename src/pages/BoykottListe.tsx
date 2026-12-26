import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { ArrowDown, ArrowRight, Search } from "lucide-react";
import Seo from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import InvestierenOhneBoykott from "@/components/vorlagen/InvestierenOhneBoykott";
import { BOYKOTT_PFAD, BOYKOTT_SCHLUESSEL, WARE, artVon, bdsFirmen, listenQuellen, type Alternative, type BoykottFirma } from "@/data/boykottListe";
import { OFT_GEFRAGT, PLUS_STAND, TAUSCH, WELT_ETF_SUMME, alternativenFuer, plusBereiche, plusFirmen, plusQuellen, plusStark } from "@/data/boykottListePlus";
import { ereignis } from "@/lib/messung";

/**
 * /deine-boykottliste/<schluessel>: die Boykott-Liste, das Freebie zum Wort „Boykott“ (BK1), seit BK8 (26.12.2026) länger, mit Suche,
 * Alternative direkt an der Marke und dem großen Schluss „Investieren ohne Boykott“ statt der zwei Kästen „Selbsttest starten“.
 * Versteckt: noindex, nicht in der Sitemap, aber vorgerendert (routen.ts).
 */

/** BK7: „Starker Befund“ für Firmen außerhalb der BDS-Seite, blau und rund wie die Etiketten der Seite (VS5-05). */
const Pille = ({ f }: { f: BoykottFirma }) =>
  artVon(f) === "boykott" ? (
    <span className="rounded bg-loss-soft px-2 py-0.5 text-[12px] font-bold text-loss">Boykott</span>
  ) : artVon(f) === "stark" ? (
    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[12px] font-bold text-primary ring-1 ring-primary/25">Starker Befund</span>
  ) : (
    <span className="rounded bg-amber-50 px-2 py-0.5 text-[12px] font-bold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-500/30">
      Meiden, wo es geht
    </span>
  );

const Karte = ({ f, alternativen }: { f: BoykottFirma; alternativen: Alternative[] }) => (
  <li className="card-surface p-4" data-firma={f.name}>
    <div className="flex items-start gap-3">
      <AnbieterLogo name={f.name} domain={f.domain} />
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[18px] font-extrabold leading-tight text-foreground">
          {f.name}
          <Pille f={f} />
        </p>
        <p className="mt-0.5 text-[14px] leading-snug text-muted-foreground">{f.alltag}</p>
      </div>
    </div>
    <p className="mt-3 text-[16px] leading-snug text-foreground">{f.grund}</p>
    {f.hinweis && <p className="mt-2 rounded-lg bg-accent px-3 py-2 text-[14px] leading-snug text-foreground">{f.hinweis}</p>}
    {alternativen.length > 0 && (
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3" data-alternativen>
        <span className="text-[14px] font-bold text-gain">Nimm stattdessen</span>
        {alternativen.map((a) => (
          <span key={a.name} className="flex items-center gap-2 text-[16px] font-bold text-foreground">
            <AnbieterLogo name={a.name} domain={a.domain} klein rand />
            {a.name}
          </span>
        ))}
      </div>
    )}
  </li>
);

const Gefragt = ({ liste }: { liste: typeof OFT_GEFRAGT }) => (
  <ul className="card-surface mt-4 divide-y divide-border p-0">
    {liste.map((g) => (
      <li key={g.name} className="flex items-start gap-3 p-4">
        <AnbieterLogo name={g.name} domain={g.domain} />
        <p className="min-w-0 text-[16px] leading-snug text-foreground/80">
          <span className="block font-bold text-foreground">{g.name}</span>
          {g.satz}
        </p>
      </li>
    ))}
  </ul>
);

const glatt = (t: string) => t.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");

const BoykottListe = () => {
  const { schluessel } = useParams();
  const [suche, setSuche] = useState("");

  if (schluessel !== BOYKOTT_SCHLUESSEL) return <Navigate to="/check" replace />;

  const q = glatt(suche);
  const passt = (...t: string[]) => t.some((x) => glatt(x).includes(q));
  const treffer = q ? plusBereiche.flatMap((b) => b.firmen.filter((f) => passt(f.name, f.alltag)).map((f) => ({ f, a: alternativenFuer(b, f.name) }))) : [];
  const gefragt = q ? OFT_GEFRAGT.filter((g) => passt(g.name)) : [];

  return (
    <main className="bg-background" data-freebie="boykott-liste" data-fassung="bk8">
      <Seo
        title="Die Boykott-Liste | finanzmuslim"
        description={`Sieh, welche ${plusFirmen.length} Marken aus deinem Alltag auf der Boykott-Liste stehen: mit Grund, Quelle und Alternative.`}
        path={BOYKOTT_PFAD}
        noindex
      />

      <div className="container max-w-2xl py-8 md:py-12">
        <header>
          <h1 className="text-[34px] font-extrabold leading-[1.05] text-foreground md:text-[44px]">Die Boykott-Liste: {plusFirmen.length} Marken aus deinem Alltag</h1>
          <p className="mt-3 text-[17px] leading-snug text-foreground/80">Mit Grund, Quelle und dem, was du stattdessen nimmst. Stand {PLUS_STAND}.</p>
          <label className="relative mt-5 block">
            <span className="sr-only">Marke suchen</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              type="search"
              value={suche}
              onChange={(e) => setSuche(e.target.value)}
              placeholder="Marke suchen, z. B. Coca-Cola"
              className="block h-14 w-full rounded-full border-2 border-border bg-card pl-12 pr-4 text-[17px] text-foreground outline-none focus:border-primary"
            />
          </label>
        </header>

        {q && (
          <section className="mt-6" aria-live="polite" data-suche>
            {treffer.length > 0 && <ul className="grid gap-3">{treffer.map(({ f, a }) => <Karte key={f.name} f={f} alternativen={a} />)}</ul>}
            {gefragt.length > 0 && <Gefragt liste={gefragt} />}
            {treffer.length + gefragt.length === 0 && (
              <p className="card-surface p-4 text-[16px] leading-snug text-foreground">Steht nicht auf dieser Liste. Einzeln geprüft habe ich die Marke aber nicht.</p>
            )}
          </section>
        )}

        <div hidden={Boolean(q)}>
          <section className="mt-10" aria-labelledby="tausch">
            <h2 id="tausch" className="text-[24px] font-extrabold text-foreground">Fang mit diesen fünf an</h2>
            <ul className="card-surface mt-4 divide-y divide-border p-0">
              {TAUSCH.map(({ firma, statt }) => (
                <li key={firma.name} className="grid grid-cols-[1fr_20px_1fr] items-center gap-2 px-4 py-3">
                  <span className="flex min-w-0 items-center gap-2 text-[15px] leading-tight text-muted-foreground line-through decoration-loss decoration-2">
                    <AnbieterLogo name={firma.name} domain={firma.domain} klein rand />
                    {firma.name}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" aria-label="stattdessen" />
                  <span className="flex min-w-0 items-center gap-2 text-[15px] font-bold leading-tight text-foreground">
                    <AnbieterLogo name={statt.name} domain={statt.domain} klein rand />
                    {statt.name}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <ul className="mt-10 space-y-2 text-[14px] leading-snug text-foreground/80">
            {[bdsFirmen[0], bdsFirmen.find((f) => f.gruppe === "druck")!, plusStark[0]].map((f, i) => (
              <li key={f.name} className="flex flex-wrap items-center gap-2">
                <Pille f={f} />
                {["Die BDS-Bewegung ruft zum Boykott auf.", "BDS sagt: meiden, wenn es eine Alternative gibt.", "Nicht auf der BDS-Seite, aber belegt."][i]}
              </li>
            ))}
          </ul>

          {plusBereiche.map((b, i) => (
            <div key={b.id}>
              <section className="mt-10" aria-labelledby={`bereich-${b.id}`}>
                <p className="text-[14px] font-bold text-akzent">{b.firmen.length} Marken</p>
                <h2 id={`bereich-${b.id}`} className="mt-1 text-[26px] font-extrabold leading-tight text-foreground">{b.titel}</h2>
                <ul className="mt-4 grid gap-3">{b.firmen.map((f) => <Karte key={f.name} f={f} alternativen={alternativenFuer(b, f.name)} />)}</ul>
                {i === 0 && (
                  <p className="mt-3 rounded-lg bg-loss-soft p-4 text-[16px] leading-snug text-foreground">
                    <span className="font-bold">{WARE.name}: </span>
                    {WARE.grund}
                  </p>
                )}
              </section>
              {/* Bei etwa 30 % der Seite (RN17-01), jetzt passend zum Thema statt Selbsttest. */}
              {i === 0 && (
                <a
                  href="#investieren"
                  onClick={() => ereignis("vergleich_klick", { im: "boykottliste", stelle: "mitte", anbieter: "anker" })}
                  className="mt-10 block rounded-2xl bg-primary p-6 text-primary-foreground hover:bg-primary/90"
                  data-investieren-mitte
                >
                  <span className="block text-[24px] font-extrabold leading-tight">Und wo steckt dein Geld?</span>
                  <span className="mt-2 block text-[17px] leading-snug">
                    Von 100 € im normalen Welt-ETF gehen fast {Math.round(WELT_ETF_SUMME)} € an Microsoft, Google und Amazon.
                  </span>
                  <span className="mt-4 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white text-[17px] font-bold text-[#0057FA]">
                    Ohne Boykott investieren <ArrowDown className="h-5 w-5" aria-hidden />
                  </span>
                </a>
              )}
            </div>
          ))}

          <section className="mt-12" aria-labelledby="gefragt">
            <h2 id="gefragt" className="text-[26px] font-extrabold leading-tight text-foreground">Oft gefragt, nicht auf der Liste</h2>
            <Gefragt liste={OFT_GEFRAGT} />
          </section>
        </div>

        <div className="mt-14">
          <InvestierenOhneBoykott />
        </div>

        <footer className="mt-12 space-y-2 border-t border-border pt-6 text-[12px] leading-relaxed text-muted-foreground">
          <p>
            {bdsFirmen.length} Firmen nennt die BDS-Bewegung, {plusStark.length} stehen mit einer anderen Quelle hier:{" "}
            {[...new Set(plusStark.map((f) => f.quelle))].map((x) => `${plusStark.filter((f) => f.quelle === x).map((f) => f.name).join(", ")} nach ${x}`).join("; ")}.
          </p>
          <p>
            Die Alternativen stehen auf keiner dieser Listen: {listenQuellen.map((l) => l.titel).join(", ")}. Ob ein Essen halal ist, sagt diese Seite nicht.
          </p>
          <p>Keine Anlageberatung.</p>
          <details>
            <summary className="cursor-pointer py-2 text-[14px] font-semibold">Alle Quellen</summary>
            <ul className="space-y-1">
              {plusQuellen.map((l) => (
                <li key={l.titel}>
                  <a href={l.url} className="underline underline-offset-2 hover:text-primary" rel="noopener noreferrer" target="_blank">{l.titel}</a>
                </li>
              ))}
            </ul>
          </details>
        </footer>
      </div>
    </main>
  );
};

export default BoykottListe;
