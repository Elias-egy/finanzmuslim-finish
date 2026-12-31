import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import Aufruf from "@/components/Aufruf";
import { MatchBuehne } from "@/components/CheckEinstieg";
import { ereignis } from "@/lib/messung";
import { FLATEX_RISIKO, istFlatexLink } from "@/data/flatexHinweise";
import { KreditWarnung } from "@/components/KreditWarnung";

/**
 * Bausteine aller Blogbeiträge im Aufbau von /blog/halal-etf (Elias SEO48, 04.11.2026: „beste Halal ETFs kannst du alles
 * so machen“, Vault raw/2026-11-04-elias-seo48-alle-beitraege-auf-halal-etf-niveau.md). Form und Maße wie in
 * src/pages/blog/HalalEtf.tsx; dort bleiben die Teile, die nur für die ETF-Liste gelten.
 */

export const SITE = "https://finanzmuslim.com";
export const INSTAGRAM = "https://www.instagram.com/finanz.muslim/";
export const YOUTUBE = "https://www.youtube.com/@finanz.muslim";
export const LINKEDIN = "https://www.linkedin.com/in/elias-el-gendy";
export const LINKEDIN_FIRMA = "https://www.linkedin.com/company/finanzmuslim";
export const PROFILE = [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN];
export const GOOGLE_QUELLE = "https://www.google.com/preferences/source?q=finanzmuslim.com";
export const BIO =
  "Elias El-Gendy hat die Sachkundeprüfungen nach § 34d und § 34f GewO abgeschlossen. Bei TauRes in Hamburg hat er Kunden zu islamkonformen Investments beraten. Auf Instagram (@finanz.muslim) erklärt er über 22.000 Followern, wie Halal Finance funktioniert.";

export const euro = (n: number) => `${Math.round(n).toLocaleString("de-DE")} €`;
export const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function TL({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="font-medium text-primary underline underline-offset-2 hover:no-underline">
      {children}
    </Link>
  );
}

/** SEO115 (zitierbar): Link auf eine externe Quelle im Beitrag, in einem neuen Tab, im Stil von TL. */
export function ExternLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-2 hover:no-underline">
      {children}
    </a>
  );
}

export const H2 = ({ id, children }: { id: string; children: ReactNode }) => (
  <h2 id={id} className="font-titel scroll-mt-24 text-[25px] leading-[1.2] text-foreground md:text-[28px]">
    {children}
  </h2>
);

export const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="font-titel mt-10 text-[21px] leading-tight text-foreground">{children}</h3>
);

export const Text = ({ children }: { children: ReactNode }) => (
  <div className="mt-4 max-w-[664px] space-y-4 text-[17px] leading-[1.65] text-foreground/75">{children}</div>
);

/** Kleines Etikett in Großbuchstaben mit Abstand, wie frontal „QUICK COMPARE“. */
export const Etikett = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`font-mono text-[12px] uppercase tracking-[0.14em] text-muted-foreground ${className}`}>{children}</p>
);

export const Werbung = () => <Etikett>Werbung</Etikett>;

/** Ein Satz, der trägt: groß in Serifen mit blauem Strich, wie unter der ETF-Liste. */
export const Kernsatz = ({ children }: { children: ReactNode }) => (
  <p className="font-titel mt-7 max-w-[664px] border-l-2 border-primary pl-5 text-[20px] leading-[1.4] text-foreground">{children}</p>
);

/** Kleines Etikett hinter dem Namen, nur aus den Daten (Elias SEO47: „so kleine Blöcke“). */
export const Marke = ({ children, ton = "blau" }: { children: ReactNode; ton?: "blau" | "gruen" | "gelb" | "rot" }) => {
  const farbe = {
    blau: "border-primary/25 bg-accent text-primary",
    gruen: "border-gain/30 bg-gain-soft text-gain",
    gelb: "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-200",
    rot: "border-loss/30 bg-loss-soft text-loss",
  }[ton];
  return (
    <span className={`mt-1 inline-block w-fit border px-1.5 py-px font-mono text-[12px] font-normal uppercase tracking-[0.06em] ${farbe}`}>
      {children}
    </span>
  );
};

/**
 * Tabelle wie halalwallet (Elias SEO47): auch am Handy eine echte Tabelle, Name links fest, jede Zahl in einer Zeile,
 * breite Tabellen wischt man seitlich. Spalten mit `text` sind Sätze und dürfen umbrechen.
 */
/** `eng`: Inhalt bricht am Handy bei 120 px um (Etiketten wie Marke), damit zwei Spalten ab 360 ohne Wischen passen; die Tabelle ist w-max. */
export type Spalte = { titel: string; zusatz?: string; rechts?: boolean; text?: boolean; eng?: boolean };
export type Zeile = { schluessel: string; name: ReactNode; unter?: ReactNode; zellen: ReactNode[] };
/**
 * `wischen` zeigt den Wischhinweis am Handy auch bei drei Spalten, wenn eine Satzspalte rechts aus dem Rahmen läuft.
 * Unabhängig davon steht der Hinweis bei jeder Breite, solange die Tabelle gemessen breiter ist als ihr Rahmen (SEO84 Prüfer-MUSS 4).
 * `umbrechen`: ab sm füllt die Tabelle den Rahmen statt w-max, Satzspalten und `eng`-Spalten brechen um, damit am Laptop nichts
 * rechts abgeschnitten wird (opt-in, andere Seiten bleiben wie sie sind).
 */
export const Tabelle = ({
  kopf,
  zeilen,
  quelle,
  wischen,
  umbrechen,
}: {
  kopf: Spalte[];
  zeilen: Zeile[];
  quelle?: ReactNode;
  wischen?: boolean;
  umbrechen?: boolean;
}) => {
  const rahmen = useRef<HTMLDivElement>(null);
  const [breiter, setBreiter] = useState(false);
  useEffect(() => {
    const el = rahmen.current;
    if (!el) return;
    const messen = () => setBreiter(el.scrollWidth > el.clientWidth + 1);
    messen();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", messen);
      return () => window.removeEventListener("resize", messen);
    }
    const ro = new ResizeObserver(messen);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, []);
  const hinweisHandy = kopf.length > 3 || wischen;
  return (
  <div className="mt-5 max-w-[720px]">
    <div ref={rahmen} className="overflow-x-auto border border-border">
      <table className={`w-max min-w-full border-collapse text-[15px] ${umbrechen ? "sm:w-full" : ""}`}>
        <thead>
          <tr className="bg-muted text-left">
            {kopf.map((k, i) => (
              <th
                key={k.titel}
                scope="col"
                className={`whitespace-nowrap px-3 py-3 align-bottom font-mono text-[12px] font-normal uppercase tracking-[0.08em] text-muted-foreground sm:px-4 ${
                  i === 0 ? "sticky left-0 z-10 bg-muted shadow-[inset_-1px_0_0_hsl(var(--border))]" : ""
                } ${k.rechts ? "text-right" : ""}`}
              >
                {k.titel}
                {k.zusatz && <span className="block font-sans text-[12px] normal-case tracking-normal">{k.zusatz}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {zeilen.map((z) => (
            <tr key={z.schluessel} className="border-t border-border">
              <th
                scope="row"
                className="sticky left-0 z-10 w-[148px] min-w-[148px] bg-background px-3 py-3 text-left align-middle font-normal shadow-[inset_-1px_0_0_hsl(var(--border))] sm:w-auto sm:min-w-[180px] sm:px-4"
              >
                <span className="block font-semibold leading-snug text-foreground">{z.name}</span>
                {z.unter && <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">{z.unter}</span>}
              </th>
              {z.zellen.map((c, i) => (
                <td
                  key={kopf[i + 1]?.titel ?? i}
                  className={`px-3 py-3 align-middle text-foreground/85 sm:px-4 ${
                    kopf[i + 1]?.text
                      ? `min-w-[200px] max-w-[260px] leading-snug ${umbrechen ? "sm:min-w-[160px] sm:max-w-none" : ""}`
                      : kopf[i + 1]?.eng ? "leading-snug" : "whitespace-nowrap tabular-nums"
                  } ${kopf[i + 1]?.rechts ? "text-right" : ""}`}
                >
                  {kopf[i + 1]?.eng ? <div className="max-w-[120px] sm:max-w-none">{c}</div> : c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {(hinweisHandy || breiter) && (
      <p className={`mt-2 text-[13px] text-muted-foreground ${breiter ? "" : "sm:hidden"}`}>Seitlich wischen für alle Spalten</p>
    )}
    {quelle && <p className="mt-2 max-w-[664px] text-[13px] leading-relaxed text-muted-foreground">{quelle}</p>}
  </div>
);
};

export const Klappzeile = ({ titel, zahl, children }: { titel: string; zahl?: number; children: ReactNode }) => (
  <details className="group border-t border-border">
    <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between py-3 font-mono text-[12px] uppercase tracking-[0.14em] text-foreground [&::-webkit-details-marker]:hidden">
      {titel}
      <span className="flex items-center gap-2 text-muted-foreground">
        {zahl}
        <ChevronDown className="h-3.5 w-3.5 text-foreground transition-transform group-open:rotate-180" aria-hidden />
      </span>
    </summary>
    <div className="pb-3 text-[14px] leading-relaxed text-foreground/75">{children}</div>
  </details>
);

export const RASTER = {
  backgroundImage:
    "linear-gradient(hsl(var(--border) / 0.7) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border) / 0.7) 1px, transparent 1px)",
  backgroundSize: "14px 14px",
};

/** Karten-Reihe „auf einen Blick“ wie /blog/halal-etf: am Handy wischen mit Punkten, am Laptop zwei Pfeile. */
export const KartenReihe = ({ etikett, titel, anzahl, children }: { etikett: string; titel: string; anzahl: number; children: ReactNode }) => {
  const reihe = useRef<HTMLUListElement>(null);
  const [rand, setRand] = useState({ links: true, rechts: false });
  const [karte, setKarte] = useState(0);
  useEffect(() => {
    const el = reihe.current;
    if (!el) return;
    const messen = () => {
      setRand({ links: el.scrollLeft <= 2, rechts: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
      setKarte(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 ? anzahl - 1 : Math.min(anzahl - 1, Math.round(el.scrollLeft / (220 + 12))));
    };
    messen();
    el.addEventListener("scroll", messen, { passive: true });
    window.addEventListener("resize", messen);
    return () => {
      el.removeEventListener("scroll", messen);
      window.removeEventListener("resize", messen);
    };
  }, [anzahl]);
  const blaettern = (richtung: number) => reihe.current?.scrollBy({ left: richtung * (220 + 12), behavior: "smooth" });
  const pfeil =
    "flex h-11 w-11 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-foreground disabled:opacity-35 disabled:hover:border-border";
  return (
    <section aria-labelledby="kurzer-vergleich" data-vorlage="quick-compare" className="mt-7">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Etikett>{etikett}</Etikett>
          <p id="kurzer-vergleich" className="font-titel mt-2 text-[22px] leading-tight text-foreground md:text-[24px]">
            {titel}
          </p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => blaettern(-1)} disabled={rand.links} aria-label="Vorherige Karten" className={pfeil}>
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" onClick={() => blaettern(1)} disabled={rand.rechts} aria-label="Nächste Karten" className={pfeil}>
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
      <ul
        ref={reihe}
        className="-mx-4 mt-5 flex snap-x snap-mandatory scroll-px-4 items-stretch gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      <div className="mt-3 flex items-center gap-3 sm:hidden" aria-hidden="true">
        <span className="flex gap-1.5">
          {Array.from({ length: anzahl }, (_, i) => (
            <span key={i} className={`h-1.5 w-1.5 rounded-full ${i === karte ? "bg-foreground" : "bg-border"}`} />
          ))}
        </span>
        <span className="text-[13px] text-muted-foreground">
          {karte + 1} von {anzahl}, wischen
        </span>
      </div>
    </section>
  );
};

/** Eine Karte der Reihe: Kopf mit Nummer, Logo und Name auf Raster, darunter Inhalt. */
export const Karte = ({
  nummer,
  logo,
  marke,
  kopf,
  erste,
  children,
}: {
  nummer: number;
  logo?: string;
  /** Schriftzug-Logo aus den Vergleichen (AnbieterLogo), steht über dem Namen (SEO84: jeder Anbieter zeigt ein Logo). */
  marke?: ReactNode;
  kopf: string;
  erste?: boolean;
  children: ReactNode;
}) => (
  <li className="flex w-[220px] shrink-0 snap-start flex-col border border-border bg-card">
    <div
      className={`relative flex h-[104px] items-center justify-center gap-2.5 border-b border-border bg-background px-3 ${
        erste ? "shadow-[inset_0_2px_0_hsl(var(--primary))]" : ""
      }`}
      style={marke ? undefined : RASTER}
    >
      <span className="absolute left-3 top-3 border border-border bg-background px-1.5 py-0.5 font-mono text-[12px] tabular-nums text-foreground">
        {String(nummer).padStart(2, "0")}
      </span>
      {logo && <img src={logo} alt="" aria-hidden="true" width={40} height={40} className="h-10 w-10 object-contain" />}
      {/* SEO85 (Elias SEO84-03: „die Überschrift gar nicht in das Logo packen … unten machen, also über am besten für“; „nicht auf
          diese Kacheln, sondern wie im Depot-Vergleich so ein komplettes Bild“): mit Schriftzug steht das Logo groß auf weißer Fläche
          ohne Raster, der Name darunter über dem ersten Etikett. */}
      {marke ? <span className="flex scale-[1.3] items-center justify-center pt-3">{marke}</span> : (
        <span className="text-center text-[16px] font-semibold leading-tight text-foreground">{kopf}</span>
      )}
    </div>
    <div className="flex flex-1 flex-col px-4 pb-1 pt-4">
      {marke && <p className="mb-2 text-[17px] font-semibold leading-tight text-foreground">{kopf}</p>}
      {children}
    </div>
  </li>
);

/** Kennzahlen in einer Karte, zwei Spalten wie die Fondskarten bei halalwallet. */
export const Kacheln = ({ werte }: { werte: [string, ReactNode, ReactNode?][] }) => (
  <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3">
    {werte.map(([k, w, unter]) => (
      <div key={k}>
        <dt>
          <Etikett>{k}</Etikett>
        </dt>
        <dd className="mt-1 text-[15px] font-semibold tabular-nums text-foreground">
          {w}
          {unter && <span className="block text-[13px] font-normal text-muted-foreground">{unter}</span>}
        </dd>
      </div>
    ))}
  </dl>
);

const GoogleG = ({ className = "h-7 w-7" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={`${className} shrink-0`} aria-hidden>
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

/** Google-Kasten wie /blog/halal-etf (Elias SEO32-02: „größer, damit der auch wirklich auffällt“). */
export const GoogleKasten = () => (
  <a
    href={GOOGLE_QUELLE}
    target="_blank"
    rel="noopener noreferrer"
    data-vorlage="google-quelle"
    className="group mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 border border-primary/25 bg-accent px-5 py-5 transition-colors hover:border-primary/60 md:flex-nowrap md:px-6 md:py-6"
  >
    <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-border bg-background">
      <GoogleG className="h-8 w-8" />
    </span>
    <span className="min-w-0 flex-1 basis-[200px]">
      <span className="block text-[18px] font-semibold leading-snug text-foreground md:text-[19px]">
        finanzmuslim als bevorzugte Quelle bei Google hinzufügen
      </span>
      <span className="mt-1 block text-[15px] leading-snug text-muted-foreground">Dann zeigt dir Google unsere Vergleiche öfter.</span>
    </span>
    <span className="inline-flex w-full items-center justify-center gap-1.5 bg-primary px-5 py-3 text-[15px] font-semibold text-primary-foreground transition-colors group-hover:bg-primary-hover md:w-auto">
      Hinzufügen
      <ChevronRight className="h-4 w-4" aria-hidden />
    </span>
  </a>
);

/** YouTube erst nach dem Klick laden: vorher kein Kontakt zu Google. Vorschaubild liegt bei uns. */
/** Kapitelmarke im Video: `s` ist die Startsekunde. */
export type VideoKapitel = { s: number; titel: string };
export const zeitText = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Schema.org-Clips für Googles Schlüsselmomente, aus denselben Kapiteln wie die Knöpfe unter dem Video. */
export const videoClips = (id: string, kapitel: VideoKapitel[], dauer: number) =>
  kapitel.map((k, i) => ({
    "@type": "Clip",
    name: k.titel,
    startOffset: k.s,
    endOffset: kapitel[i + 1]?.s ?? dauer,
    url: `https://www.youtube.com/watch?v=${id}&t=${k.s}s`,
  }));

/**
 * Video mit Datenschutz-Klick (youtube-nocookie lädt erst beim Abspielen). Mit `kapitel` stehen unter dem Bild die Kapitelmarken
 * als Knöpfe: Ein Klick startet das Video an dieser Stelle (SEO91, Elias: Video gut sichtbar mit Kapitelmarken).
 */
export const Video = ({ id, titel, bild, kapitel }: { id: string; titel: string; bild?: string; kapitel?: VideoKapitel[] }) => {
  const [an, setAn] = useState(false);
  const [start, setStart] = useState(0);
  const los = (s: number) => {
    setStart(s);
    setAn(true);
  };
  return (
    <figure className="mt-5">
      <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
        {an ? (
          <iframe
            key={start}
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start ? `&start=${start}` : ""}`}
            title={`${titel}, Video von Finanz Muslim`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => los(0)} className="group absolute inset-0 h-full w-full" aria-label={`Video abspielen: ${titel}`}>
            {bild ? (
              <img src={bild} alt={`Vorschaubild des Videos ${titel}`} width={480} height={360} loading="lazy" className="h-full w-full object-cover opacity-90" />
            ) : (
              <span className="font-titel absolute inset-x-6 bottom-6 text-left text-[22px] leading-tight text-white">{titel}</span>
            )}
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform group-hover:scale-105">
              <Play className="ml-1 h-7 w-7 fill-primary text-primary" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-[15px] leading-snug text-foreground/75">
        Erst beim Abspielen lädt YouTube, dann gehen Daten an Google (
        <Link to="/datenschutz" className="underline">
          Datenschutz
        </Link>
        ). Auf YouTube:{" "}
        <a href={`https://www.youtube.com/watch?v=${id}`} className="underline" target="_blank" rel="noopener noreferrer">
          {titel}
        </a>
      </figcaption>
      {kapitel && kapitel.length > 0 && (
        <div className="mt-5">
          <Etikett>Kapitel im Video</Etikett>
          <ol className="mt-2 grid gap-x-3 gap-y-1.5 sm:grid-cols-2">
            {kapitel.map((k) => (
              <li key={k.s}>
                <button
                  type="button"
                  onClick={() => los(k.s)}
                  className="flex min-h-[44px] w-full items-center gap-3 border border-border bg-card px-3 py-2 text-left text-[15px] leading-snug text-foreground transition-colors hover:border-foreground"
                >
                  <span className="w-[46px] shrink-0 font-mono text-[13px] font-semibold tabular-nums text-primary">{zeitText(k.s)}</span>
                  <span>{k.titel}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </figure>
  );
};

/** Drei Anbieter untereinander wie „Depots für deine Halal ETFs“: links Häkchen-Zeilen, rechts Logo und Knopf. */
/** Ohne `logo` lädt das runde Logo über die Domain wie in den Vergleichen (AnbieterLogo). */
/** `hinweis` ist ein kleiner grüner Zusatz neben dem Namen, der zieht (Elias SEO63: BBBank „50 € Startprämie“, nicht „Angebot“). */
export type Anbieter = { name: string; logo?: string; domain?: string; out: string; zeilen: string[]; hinweis?: string };
export const AnbieterKasten = ({ titel, anbieter, kreditWarnung = false }: { titel: string; anbieter: Anbieter[]; kreditWarnung?: boolean }) => (
  <aside aria-label={titel} className="mt-12">
    <div className="flex items-start justify-between gap-3">
      <p className="font-titel text-[23px] leading-tight text-foreground md:text-[25px]">{titel}</p>
      <Werbung />
    </div>
    <div className="mt-4 space-y-3">
      {anbieter.map((d) => (
        <div key={d.name} className="border border-border bg-card p-5 sm:grid sm:grid-cols-[minmax(0,1fr)_180px] sm:gap-6">
          <div>
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[19px] font-bold text-foreground">
              {d.name}
              {d.hinweis && <span className="border border-gain/30 bg-gain-soft px-1.5 py-px text-[13px] font-semibold text-gain">{d.hinweis}</span>}
            </p>
            <ul className="mt-3 space-y-2 text-[15px] text-foreground/80">
              {d.zeilen.map((z) => (
                <li key={z} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gain" aria-hidden />
                  <span>{z}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-4 flex items-center gap-4 sm:mt-0 sm:flex-col sm:items-stretch sm:gap-3">
            <div className="flex h-[64px] w-[104px] shrink-0 items-center justify-center border border-border bg-background sm:h-[76px] sm:w-full">
              {d.logo ? (
                <img src={d.logo} alt={`Logo ${d.name}`} width={128} height={128} loading="lazy" className="h-12 w-auto max-w-[80%] object-contain" />
              ) : (
                <AnbieterLogo name={d.name} domain={d.domain} gross rand />
              )}
            </div>
            <a
              href={d.out}
              rel="sponsored nofollow"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center whitespace-nowrap bg-primary px-3 py-3 text-[16px] font-semibold text-primary-foreground hover:bg-primary/90 sm:flex-none"
            >
              Zum Angebot*
            </a>
            {istFlatexLink(d.out) && (
              <p className="text-[16px] leading-snug text-foreground" data-flatex-risiko>
                {FLATEX_RISIKO}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
    {kreditWarnung && <KreditWarnung className="mt-3" />}
  </aside>
);

/** Kasten für ein eigenes Werkzeug (Rechner, Test) im Stil der Seitenleiste: Etikett, Serifen-Titel, schwarzer Knopf. */
export const WerkzeugKasten = ({ etikett, titel, text, ziel, knopf }: { etikett: string; titel: string; text: string; ziel: string; knopf: string }) => (
  <aside className="mt-10 border border-border bg-card p-5 md:p-6">
    <Etikett className="text-primary">{etikett}</Etikett>
    <p className="font-titel mt-2.5 text-[22px] leading-[1.2] text-foreground">{titel}</p>
    <p className="mt-2.5 max-w-[560px] text-[15px] leading-relaxed text-foreground/75">{text}</p>
    <Aufruf to={ziel} className="mt-5">{knopf}</Aufruf>
  </aside>
);

/**
 * Seitenleiste am Laptop: Inhaltsverzeichnis, darunter der Kasten mit dem Aufruf. Der Kasten steht immer ganz im Bild,
 * bei wenig Höhe scrollt das Verzeichnis in sich (Elias SEO31 und SEO60, „der sitzt wieder so ganz unten“, Vault
 * raw/2026-11-05-elias-seo60-versicherung-ersparnisse-haram-nicht-dumm-girokonten.md). Gemessen mit leiste.mjs.
 */
export const Seitenleiste = ({
  inhalt,
  etikett,
  titel,
  text,
  ziel,
  knopf,
  knopfKnoten,
}: {
  inhalt: ReactNode;
  etikett: string;
  titel: string;
  /** Ohne Text zeigt der Kasten nur Titel und Knopf (SEO84: Ich-Satz höchstens zweimal je Seite). */
  text?: string;
  ziel: string;
  knopf: string;
  /** Eigener Knopf statt des runden blauen Aufrufs (SEO84: „Finde dein Match“ schlicht, nicht blau leuchtend). */
  knopfKnoten?: ReactNode;
}) => {
  // Der aktive Eintrag (aria-current) bleibt im Blick, auch wenn das Verzeichnis in sich scrollt (SEO63 Seiten-Prüfer, 1366 × 650).
  const liste = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = liste.current;
    const a = box?.querySelector<HTMLElement>("[aria-current]");
    if (!box || !a) return;
    const b = box.getBoundingClientRect();
    const r = a.getBoundingClientRect();
    if (r.top < b.top) box.scrollTop += r.top - b.top;
    else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom;
  });
  // SEO82: Seit der höheren Leiste oben (AG4-16) beginnt die Spalte am Seitenanfang rund 87 px tiefer als im Klebezustand
  // (top-24). Die Höhe folgt darum der echten Lage, damit der Aufruf-Kasten am Laptop auch ganz oben voll im Bild ist
  // (blog-leiste.mjs, Tor M-LEISTE; Elias SEO31 und SEO60 „der sitzt wieder so ganz unten“). Das Verzeichnis scrollt dafür in sich.
  const saeule = useRef<HTMLDivElement>(null);
  const [hoehe, setHoehe] = useState<number | null>(null);
  useEffect(() => {
    const el = saeule.current;
    if (!el) return;
    let rahmen = 0;
    const messen = () => {
      cancelAnimationFrame(rahmen);
      rahmen = requestAnimationFrame(() => setHoehe(Math.floor(window.innerHeight - Math.max(el.getBoundingClientRect().top, 96) - 40)));
    };
    messen();
    window.addEventListener("scroll", messen, { passive: true });
    window.addEventListener("resize", messen);
    return () => {
      cancelAnimationFrame(rahmen);
      window.removeEventListener("scroll", messen);
      window.removeEventListener("resize", messen);
    };
  }, []);
  return (
  <aside className="hidden xl:block" aria-label="Inhaltsverzeichnis">
    <div ref={saeule} className="sticky top-24 flex max-h-[calc(100vh-8.5rem)] flex-col" style={hoehe ? { maxHeight: hoehe } : undefined}>
      <Etikett className="shrink-0 border-t border-border pt-4">Auf dieser Seite</Etikett>
      <div ref={liste} className="mt-3 max-h-[17.5rem] min-h-0 overflow-y-auto [scrollbar-width:thin]">{inhalt}</div>
      <div className="mt-5 shrink-0 border border-border bg-card p-5">
        <Etikett className="text-primary">{etikett}</Etikett>
        <p className="font-titel mt-2.5 text-[21px] leading-[1.2] text-foreground">{titel}</p>
        {text && <p className="mt-2.5 text-[14px] leading-relaxed text-foreground/75">{text}</p>}
        {knopfKnoten ?? <Aufruf to={ziel} className="mt-4">{knopf}</Aufruf>}
      </div>
    </div>
  </aside>
  );
};

/** Welcher Abschnitt gerade im Blick ist, für das Inhaltsverzeichnis links. */
export const useAktiv = (ids: string[]) => {
  const [aktiv, setAktiv] = useState<string | null>(null);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const b = new IntersectionObserver(
      (e) => {
        const s = e.filter((x) => x.isIntersecting).sort((a, c) => a.boundingClientRect.top - c.boundingClientRect.top);
        if (s[0]) setAktiv(s[0].target.id);
      },
      { rootMargin: "-100px 0px -60% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) b.observe(el);
    });
    return () => b.disconnect();
  }, [ids]);
  return aktiv;
};

/**
 * Erklär-Tabelle wie frontal.so/blog/sales-workflow-automation (Elias SEO48-02): ab sm eine echte Tabelle, am Handy
 * je Zeile eine Karte mit kleinen Etiketten über jedem Wert, weil Sätze in schmalen Spalten unlesbar werden.
 */
export const KartenTabelle = ({ kopf, zeilen }: { kopf: string[]; zeilen: { schluessel: string; werte: ReactNode[] }[] }) => (
  <div className="mt-5 max-w-[720px]">
    <div className="hidden overflow-x-auto border border-border sm:block">
      <table className="w-full border-collapse text-[15px]">
        <thead>
          <tr className="bg-muted text-left">
            {kopf.map((k) => (
              <th key={k} scope="col" className="px-4 py-3 align-bottom font-mono text-[12px] font-normal uppercase tracking-[0.08em] text-muted-foreground">
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {zeilen.map((z) => (
            <tr key={z.schluessel} className="border-t border-border align-top">
              {z.werte.map((w, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="w-[34%] px-4 py-3.5 text-left font-semibold leading-snug text-foreground">
                    {w}
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3.5 leading-snug text-foreground/80">
                    {w}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <ul className="space-y-3 sm:hidden">
      {zeilen.map((z) => (
        <li key={z.schluessel} className="border border-border bg-card px-4 py-3.5">
          {z.werte.map((w, i) => (
            <div key={i} className={i ? "mt-3" : ""}>
              <Etikett>{kopf[i]}</Etikett>
              <div className={`mt-1 leading-snug ${i ? "text-[15px] text-foreground/80" : "text-[17px] font-semibold text-foreground"}`}>{w}</div>
            </div>
          ))}
        </li>
      ))}
    </ul>
  </div>
);

/** Aufruf mitten im Text mit Elias' Foto wie frontal „Put it into practice“. */
export const AutorAufruf = ({ bild, etikett, titel, text, ziel, knopf }: { bild: string; etikett: string; titel: string; text: string; ziel: string; knopf: string }) => (
  <aside className="mt-10 border-l-2 border-primary bg-muted px-5 py-6 md:px-8">
    <img src={bild} alt="Elias El-Gendy" width={64} height={64} loading="lazy" className="h-16 w-16 object-cover" />
    <Etikett className="mt-4 text-primary">{etikett}</Etikett>
    <p className="font-titel mt-2 text-[24px] leading-[1.2] text-foreground">{titel}</p>
    <p className="mt-2.5 max-w-[560px] text-[15px] leading-relaxed text-foreground/75">{text}</p>
    <Aufruf to={ziel} className="mt-5">{knopf}</Aufruf>
  </aside>
);

/** Gestricheltes Auto, nur Umriss (Elias SEO57: „nicht mal ausgefüllt, wie so gestrichelte, ein gestricheltes Auto“). */
export const AutoUmriss = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke="currentColor" strokeWidth={1.4} strokeDasharray="3 3" strokeLinejoin="round">
    <path d="M2 24 L6 14 Q8 11 12 11 L20 11 L29 3 Q31 1 35 1 L52 1 Q56 1 58 4 L64 11 L70 12 Q74 13 74 17 L74 24 L65 24 M51 24 L23 24 M9 24 L2 24" />
    <circle cx={16} cy={25} r={6.5} />
    <circle cx={58} cy={25} r={6.5} />
  </g>
);

export const Person = ({ x }: { x: number }) => (
  <g fill="none" stroke="currentColor" strokeWidth={1.4}>
    <circle cx={x} cy={40} r={9} />
    <path d={`M${x - 16} 72 Q${x - 16} 54 ${x} 54 Q${x + 16} 54 ${x + 16} 72`} />
  </g>
);

export const Pfeil = ({ von, bis, y }: { von: number; bis: number; y: number }) => {
  const r = bis > von ? 1 : -1;
  return (
    <g stroke="currentColor" strokeWidth={1.4} fill="none">
      <line x1={von} y1={y} x2={bis} y2={y} />
      <path d={`M${bis - r * 7} ${y - 4.5} L${bis} ${y} L${bis - r * 7} ${y + 4.5}`} />
    </g>
  );
};

/**
 * Kleine, frei stehende Tausch-Grafik (Elias SEO57, Vault raw/2026-11-05-elias-seo57-leasing-grafik-gestrichelt-ehrlich-kosten.md):
 * schwarz-weiß, nur gestrichelte Linien. Du zahlst, du bekommst das Auto, und die Pflichten am Auto liegen entweder bei dir
 * (rot markiert, daran scheitert der Vertrag) oder beim Eigentümer, in der Rate drin.
 */
export const Tauschbild = ({
  anbieter,
  pflichten,
  beiDir,
  notiz,
}: {
  anbieter: string;
  pflichten: string[];
  beiDir: boolean;
  notiz: string;
}) => {
  const boxX = beiDir ? 6 : 186;
  const rot = "hsl(var(--loss))";
  return (
    <figure className="mt-7 max-w-[460px]">
      <svg viewBox="0 0 360 250" className="h-auto w-full text-foreground" role="img" aria-label={`${anbieter}: Du zahlst die Rate und bekommst das Auto. ${notiz}`}>
        <Person x={44} />
        <Person x={316} />
        <text x={44} y={96} textAnchor="middle" className="fill-foreground text-[14px] font-semibold">Du</text>
        <text x={312} y={96} textAnchor="middle" className="fill-foreground text-[14px] font-semibold">{anbieter}</text>

        <text x={180} y={21} textAnchor="middle" className="fill-muted-foreground text-[14px]">Rate in €</text>
        <Pfeil von={72} bis={288} y={30} />
        <g transform="translate(137 40) scale(1.16)"><AutoUmriss x={0} y={0} /></g>
        <Pfeil von={272} bis={72} y={84} />
        <text x={172} y={100} textAnchor="middle" className="fill-muted-foreground text-[14px]">Auto zum Fahren</text>

        {beiDir ? (
          <g stroke={rot} strokeWidth={1.4} fill="none" strokeDasharray="4 3">
            <path d={`M316 104 C316 140 262 152 ${boxX + 176} 152`} />
            <path d={`M${boxX + 183} 147.5 L${boxX + 176} 152 L${boxX + 183} 156.5`} strokeDasharray="none" />
          </g>
        ) : (
          <line x1={316} y1={104} x2={316} y2={122} stroke="currentColor" strokeWidth={1.4} strokeDasharray="4 3" />
        )}
        <rect
          x={boxX}
          y={122}
          width={168}
          height={92}
          rx={6}
          fill="none"
          stroke={beiDir ? rot : "currentColor"}
          strokeWidth={1.4}
          strokeDasharray="5 4"
        />
        <text x={boxX + 14} y={143} className="font-mono text-[14px] uppercase tracking-[0.12em]" fill={beiDir ? rot : "hsl(var(--muted-foreground))"}>
          {beiDir ? "Landet bei dir" : "Beim Anbieter"}
        </text>
        {pflichten.map((p, i) => (
          <text key={p} x={boxX + 14} y={166 + i * 18} className="fill-foreground text-[14px]">
            {p}
          </text>
        ))}
        <text x={beiDir ? 6 : 354} y={238} textAnchor={beiDir ? "start" : "end"} className="text-[14px] font-semibold" fill={beiDir ? rot : "hsl(var(--gain))"}>
          {notiz}
        </text>
      </svg>
    </figure>
  );
};

/* ------------------------------------------------------------------ */
/* Muster SEO97 (01.12.2026): Kopf wie frontal.so/blog/linkedin-b2b-lead-generation                    */
/* Konzept data/seo/plan/2026-12-01-seo94-konzept-beitraege.md im Vault, Abschnitt 3a Nr. 2, 3c, 3d.   */
/* ------------------------------------------------------------------ */

/** Feine Bögen links und rechts wie im Titelbild von Frontal, hier hell auf Weiß (Konzept 3a Nr. 2: „feines Linienmuster“). */
const TitelbildLinien = () => {
  const boegen = Array.from({ length: 9 }, (_, i) => 260 + i * 46);
  return (
    <svg viewBox="0 0 1900 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <g fill="none" stroke="hsl(var(--primary))" strokeWidth="1.4" opacity="0.22">
        {boegen.map((r) => (
          <circle key={`l${r}`} cx={-60} cy={500} r={r} />
        ))}
        {boegen.map((r) => (
          <circle key={`r${r}`} cx={1960} cy={500} r={r} />
        ))}
      </g>
      <g stroke="hsl(var(--foreground))" strokeWidth="1.2" opacity="0.14">
        <line x1="410" y1="0" x2="410" y2="1000" />
        <line x1="1490" y1="0" x2="1490" y2="1000" />
        <line x1="0" y1="150" x2="1900" y2="150" />
        <line x1="0" y1="850" x2="1900" y2="850" />
      </g>
      <g stroke="hsl(var(--foreground))" strokeWidth="2" opacity="0.45">
        {[
          [410, 150],
          [1490, 150],
          [410, 850],
          [1490, 850],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <line x1={x - 14} y1={y} x2={x + 14} y2={y} />
            <line x1={x} y1={y - 14} x2={x} y2={y + 14} />
          </g>
        ))}
      </g>
    </svg>
  );
};

/**
 * Titelbild vorne, direkt nach der Autorzeile (Elias SEO94-02: „einfach nur ein Bild vorne, Key Takeaways und dann geht es
 * einfach los“; Vorbild frontal-7step-1440-kopf.jpg, 720 × 378). Weiße Kachel 1,9 : 1 im finanzmuslim-Look, Themenwort,
 * Titel groß in Serifen, kleine Wortmarke, feines Linienmuster; kein Foto, keine bunte Illustration. Schrift wächst mit der
 * Breite (Containereinheiten), damit die Kachel am Handy wie ein Bild verkleinert aussieht.
 */
export const Titelbild = ({ themenwort, titel, alt }: { themenwort: string; titel: string; alt: string }) => (
  <figure
    data-vorlage="titelbild"
    role="img"
    aria-label={alt}
    className="relative mt-8 aspect-[1.9/1] w-full overflow-hidden border border-border bg-background [container-type:inline-size]"
  >
    <TitelbildLinien />
    <div className="absolute inset-y-0 left-[21.6%] right-[19%] flex flex-col" aria-hidden="true">
      <p className="mt-[3.2cqw] text-[2.9cqw] font-bold leading-none tracking-[-0.02em] text-primary">finanzmuslim</p>
      <div className="flex flex-1 flex-col justify-center">
        <span className="w-fit border border-primary/40 px-[0.9cqw] py-[0.35cqw] font-mono text-[1.7cqw] uppercase leading-none tracking-[0.14em] text-primary">
          {themenwort}
        </span>
        <p className="font-titel mt-[1.6cqw] text-[5.3cqw] leading-[1.08] tracking-[-0.02em] text-foreground [text-wrap:balance]">{titel}</p>
      </div>
      <p className="mb-[2.6cqw] font-mono text-[1.6cqw] uppercase tracking-[0.14em] text-muted-foreground">finanzmuslim.com/blog</p>
    </div>
  </figure>
);

/** Kleines Themenwort über der H1 wie bei Frontal („LINKEDIN“). */
export const Themenwort = ({ children }: { children: ReactNode }) => (
  <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.14em] text-primary">{children}</p>
);

/** „Das Wichtigste“ direkt unter dem Titelbild: hellgrauer Grund, dünne Linie links (Konzept 3a Nr. 3, Frontal Key Takeaways). */
export const DasWichtigste = ({ id, titel, punkte }: { id: string; titel: string; punkte: { lead: string; text: ReactNode }[] }) => (
  <section className="mt-8 border-l-2 border-primary bg-muted px-5 py-6 md:px-8 md:py-7">
    <H2 id={id}>{titel}</H2>
    <ul className="mt-5 space-y-3.5 text-[16px] leading-[1.6] text-foreground/75">
      {punkte.map((w) => (
        <li key={w.lead} className="flex gap-3">
          <span className="mt-[10px] h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
          <span>
            <strong className="font-semibold text-foreground">{w.lead}</strong> {w.text}
          </span>
        </li>
      ))}
    </ul>
  </section>
);

/**
 * Tabelle „Was / geht das? / warum“ statt Kachel-Reihe (Konzept 3c: „Dinge mit zwei oder mehr gleichen Merkmalen → Tabelle“).
 * Am Laptop drei Spalten. Am Handy ohne Wischen: Name und Einordnung nebeneinander, der Grund darunter über die volle Breite
 * (die Zeile wird ein Raster, die Spaltenüberschrift „Warum“ steht dann nicht mehr über einer eigenen Spalte).
 */
export const UrteilTabelle = ({
  kopf,
  zeilen,
}: {
  kopf: [string, string, string];
  zeilen: { schluessel: string; name: ReactNode; unter?: ReactNode; marke: ReactNode; warum: ReactNode }[];
}) => (
  <div className="mt-5 max-w-[720px] border border-border">
    <table role="table" className="block w-full border-collapse text-[15px] sm:table">
      <thead role="rowgroup" className="block sm:table-header-group">
        <tr role="row" className="grid grid-cols-[minmax(0,1fr)_auto] bg-muted text-left sm:table-row">
          {kopf.map((k, i) => (
            <th
              key={k}
              scope="col"
              role="columnheader"
              className={`px-3 py-3 align-bottom font-mono text-[12px] font-normal uppercase tracking-[0.08em] text-muted-foreground sm:px-4 ${
                i === 2 ? "hidden sm:table-cell" : ""
              } ${i === 1 ? "text-right sm:text-left" : ""}`}
            >
              {k}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block sm:table-row-group">
        {zeilen.map((z) => (
          <tr key={z.schluessel} role="row" className="grid grid-cols-[minmax(0,1fr)_auto] border-t border-border sm:table-row">
            <th scope="row" role="rowheader" className="px-3 pb-1 pt-3 text-left align-top font-normal sm:w-[34%] sm:px-4 sm:py-3.5">
              <span className="block font-semibold leading-snug text-foreground">{z.name}</span>
              {z.unter && <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">{z.unter}</span>}
            </th>
            <td role="cell" className="whitespace-nowrap px-3 pb-1 pt-3 text-right align-top sm:w-[22%] sm:px-4 sm:py-3.5 sm:text-left">{z.marke}</td>
            <td role="cell" className="col-span-2 px-3 pb-3 pt-1 align-top leading-snug text-foreground/80 sm:px-4 sm:py-3.5">{z.warum}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/**
 * Echter Bildschirm einer öffentlichen Seite (Konzept 3d Art 1, Vorbild Frontal 7-Step „LinkedIn-Profil“): volle Spaltenbreite,
 * keine runden Ecken, kein Schatten, dünner hellgrauer Rand, weil die Seiten selbst weiß sind; Quelle in einer Zeile darunter.
 */
export const Bildschirm = ({ src, alt, breite, hoehe, quelle }: { src: string; alt: string; breite: number; hoehe: number; quelle: ReactNode }) => (
  <figure data-vorlage="bildschirm" className="mt-6 max-w-[664px]">
    <img src={src} alt={alt} width={breite} height={hoehe} loading="lazy" decoding="async" className="block h-auto w-full border border-border" />
    <figcaption className="mt-2 text-[13px] leading-snug text-muted-foreground">{quelle}</figcaption>
  </figure>
);

/**
 * Aufruf mit der Match-Animation (Elias SEO96-03, 02.12.2026, Vault raw/2026-12-02-elias-seo96-03-muster-match-cta-versus-erfahrung.md:
 * „Finde dein passendes Bankkonto oder dein passenden Broker oder so, oder deine passende Investment-App als Muslim. Und dann einfach
 * die Match-Animation. Ich glaube, das ist besser.“). Die Animation ist dieselbe wie in den Freebies und auf
 * /blog/scalable-capital-vs-trade-republic (MatchBuehne aus CheckEinstieg.tsx), der Knopf blau und rund (Regelbuch seo-und-blog,
 * SEO84-03: „Finde dein Match“ als blauer runder Knopf). Titel je Thema aus MATCH_TITEL, kein Satz dazwischen.
 */
export const MATCH_TITEL = {
  broker: "Finde deinen passenden Broker als Muslim",
  konto: "Finde dein passendes Girokonto als Muslim",
  app: "Finde deine passende Investment-App als Muslim",
} as const;

const matchZiel = (art: "depot" | "konto") => `/check?art=${art}`;

/** Blauer runder Knopf „Finde dein Match“ zum Check (wie MatchKnopf in ScalableVsTradeRepublic.tsx), für Seitenleiste und Fazit. */
export const MatchKnopf = ({
  art = "depot",
  seite,
  stelle,
  className = "",
}: {
  art?: "depot" | "konto";
  seite: string;
  stelle: string;
  className?: string;
}) => (
  <Link
    to={matchZiel(art)}
    onClick={() => ereignis("freebie_check_klick", { check: true, quelle: "blog", im: "blog", seite, stelle })}
    className={`group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-[16px] font-bold text-primary-foreground transition-colors hover:bg-primary-hover ${className}`}
  >
    Selbsttest starten
    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
  </Link>
);

export const MatchAufruf = ({
  id,
  titel,
  art = "depot",
  seite,
  stelle,
}: {
  id: string;
  titel: string;
  art?: "depot" | "konto";
  seite: string;
  stelle: string;
}) => (
  <aside aria-labelledby={id} data-check-einstieg="blog" data-vorlage="match-aufruf" className="ce mt-12 max-w-[664px]">
    <p id={id} className="ce-titel ce-titel--klein">
      {titel}
    </p>
    <MatchBuehne art={art} quelle="kopf" />
    <Link
      to={matchZiel(art)}
      onClick={() => ereignis("freebie_check_klick", { check: true, quelle: "blog", im: "blog", seite, stelle })}
      className="ce-knopf"
    >
      Selbsttest starten
      <ArrowRight aria-hidden />
    </Link>
  </aside>
);

/**
 * Zwei-Spalten-Tabelle für Versus-Beiträge wie Finanzfluss „Scalable Capital vs. Trade Republic“ (Vorbild ff-versus-1440-kostenmodell-
 * zwei-spalten.jpg: je Merkmal eine Tabelle „A | B“). Das Merkmal steht klein über beiden Werten, damit die Tabelle auch bei 360 px
 * ohne Wischen passt (Konzept 6b „Versus“, CLAUDE.md „Handy zuerst“). Quelle in einer Zeile darunter, nicht in jeder Zelle (R 25.11.).
 */
export const ZweiSpalten = ({
  kopf,
  zeilen,
  quelle,
  label,
}: {
  kopf: [ReactNode, ReactNode];
  zeilen: { merkmal: string; a: ReactNode; b: ReactNode }[];
  quelle?: ReactNode;
  label: string;
}) => (
  <figure data-vorlage="zwei-spalten" className="mt-5 max-w-[720px]">
    <table aria-label={label} className="w-full table-fixed border-collapse border border-border text-[15px]">
      <thead>
        <tr className="bg-muted text-left">
          {kopf.map((k, i) => (
            <th
              key={i}
              scope="col"
              className={`w-1/2 px-3 py-3 align-bottom text-[15px] font-semibold leading-snug text-foreground sm:px-4 ${i === 1 ? "border-l border-border" : ""}`}
            >
              {k}
            </th>
          ))}
        </tr>
      </thead>
      {zeilen.map((z) => (
        <tbody key={z.merkmal} className="border-t border-border">
          <tr>
            <th
              scope="rowgroup"
              colSpan={2}
              className="px-3 pb-0 pt-3 text-left font-mono text-[12px] font-normal uppercase tracking-[0.08em] text-muted-foreground sm:px-4"
            >
              {z.merkmal}
            </th>
          </tr>
          <tr>
            {[z.a, z.b].map((w, i) => (
              <td key={i} className={`px-3 pb-3 pt-1.5 align-top leading-snug text-foreground/85 sm:px-4 ${i === 1 ? "border-l border-border" : ""}`}>
                <Fragment>{w}</Fragment>
              </td>
            ))}
          </tr>
        </tbody>
      ))}
    </table>
    {quelle && <figcaption className="mt-2 max-w-[664px] text-[13px] leading-relaxed text-muted-foreground">{quelle}</figcaption>}
  </figure>
);
