import { Fragment, isValidElement, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Link2 } from "lucide-react";
import eliasPortrait from "@/assets/elias-autor.webp";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { LINKEDIN, SITE, Titelbild, Werbung } from "@/components/blog/bausteine";
import { depotReihe, depotVorn } from "@/data/depotRatgeber";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { kreditKurz, zinsHinweis } from "@/data/zinsHinweise";
import { cn } from "@/lib/utils";

/**
 * Bausteine für den neuen, ruhigen Blog-Aufbau (SEO99, Bauplan ~/.claude/handoffs/seo99-setup/bauplan-bausteine.md mit dem Nachtrag
 * „Luft und Hintergrund wie Base44“; Varianten und Maße aus fm-localhost-regler/plan/element-vergleich.html: H2, K1, W1, L2, B1, I1, V1,
 * A1, T1, S1, F1). `bausteine.tsx` bleibt unverändert, damit die bestehenden Beiträge weiterlaufen; was dort schon da ist (Titelbild,
 * Werbung, useAktiv), kommt von dort. Farben nur über die Variablen aus index.css. Der Grund des Beitrags steht an einem Ort:
 * `--blog-grund` und `--blog-kasten` in index.css (H1, H2 oder H3 ist dort eine Zeile). Nur die Körnung und das Bildzeichen in A1
 * tragen den Wert aus dem Bauplan.
 */

/** Grund, Kasten, Text und Linie des Blogs (index.css, hell und dunkel). */
const GRUND = "bg-[hsl(var(--blog-grund))]";
const KASTEN = "bg-[hsl(var(--blog-kasten))]";
const LINIE = "border-[hsl(var(--blog-linie))]";
const TEXT_FARBE = "text-[hsl(var(--blog-text))]";
/** Opaker Kopfgrund für Tabellen: ein Hauch dunkler als der Grund, damit die klebende erste Spalte nichts durchscheinen lässt. */
const KOPF_GRUND = "bg-[color-mix(in_srgb,hsl(var(--foreground))_5%,hsl(var(--blog-grund)))]";

/** Überschrift der zweiten Ebene (Newsreader 36/42): 48 px darüber, 16 px darunter wie bei Base44. */
export const H2 = ({ id, children, className }: { id: string; children: ReactNode; className?: string }) => (
  <h2
    id={id}
    className={cn(
      "font-titel mb-4 mt-12 scroll-mt-24 text-[30px] font-medium leading-[36px] text-foreground md:text-[36px] md:leading-[42px]",
      className,
    )}
  >
    {children}
  </h2>
);

/** H3 mit Kennung für das Inhaltsverzeichnis (`id`): 32 px darüber, 12 px darunter. */
export const H3 = ({ id, children }: { id?: string; children: ReactNode }) => (
  <h3 id={id} className="font-titel mb-3 mt-8 scroll-mt-24 text-[22px] font-medium leading-[1.25] text-foreground md:text-[24px] md:leading-[30px]">
    {children}
  </h3>
);

/* ------------------------------------------------------------------ */
/* Gemeinsames                                                         */
/* ------------------------------------------------------------------ */

const KORN_SVG =
  "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 -.12'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>";
/** Feine weiße Körnung (SVG-Rauschen) für die blauen Blöcke, wie im Bauplan („--korn“). */
export const KORN = `url("data:image/svg+xml,${encodeURIComponent(KORN_SVG)}")`;
/** Blauer Grund mit Körnung: Stil für A1, S1, den Kasten im Inhaltsverzeichnis und das blaue Titelbild. */
export const blauMitKorn = (grund = "hsl(var(--primary))"): CSSProperties => ({ backgroundImage: KORN, backgroundColor: grund });

const BLAU_AUF_WEISS = "text-[hsl(var(--primary))]";

export type Datum = { text: string; iso: string };

/** Interner Link oder, bei vollständiger Adresse, normaler Link. */
const Ziel = ({ ziel, className, children }: { ziel: string; className?: string; children: ReactNode }) =>
  /^https?:/.test(ziel) ? (
    <a href={ziel} className={className} rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link to={ziel} className={className}>
      {children}
    </Link>
  );

const KNOPF_BLAU =
  "inline-flex h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-[10px] bg-primary px-6 text-[17px] font-extrabold text-primary-foreground transition-colors hover:bg-primary-hover";

/** Die drei vorderen Anbieter mit Partnerlink aus der Rangfolge des Depot-Vergleichs, mit ihrem echten Platz. Nichts von Hand. */
export const topDrei = (): { anbieter: RohAnbieter; platz: number }[] =>
  depotVorn
    .filter((a) => a.link)
    .slice(0, 3)
    .map((a) => ({ anbieter: a, platz: depotReihe.findIndex((x) => x.id === a.id) + 1 }));

/** Reiner Text eines React-Knotens (Text, Zahlen, Listen, Elemente mit Kindern), zum Beispiel für das FAQ-Schema. */
export const knotenText = (k: ReactNode): string => {
  if (k == null || typeof k === "boolean") return "";
  if (typeof k === "string" || typeof k === "number") return String(k);
  if (Array.isArray(k)) return k.map(knotenText).join("");
  if (isValidElement(k)) return knotenText((k.props as { children?: ReactNode }).children);
  return "";
};

const namenListe = (namen: string[]) => (namen.length > 1 ? `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}` : (namen[0] ?? ""));

/* ------------------------------------------------------------------ */
/* Rahmen und Fließtext                                                */
/* ------------------------------------------------------------------ */

/**
 * Seitenrahmen eines Beitrags: getönter Grund über die ganze Breite (`--blog-grund`), darin der Kopf, darunter links das
 * Inhaltsverzeichnis (ab xl, 290 px), 100 px Lücke, rechts die Textspalte (L2, 760 px), ganz unten optional der Schluss-Aufruf über die
 * ganze Inhaltsbreite. Am Handy steht alles untereinander, der Seitenrand ist dort 16 px (Bauplan: Bild seitlich −16 px; breiter Rand kostet
 * Zeilen, bei 358 statt 342 px Spaltenbreite). `overflow-x: clip` hält das Titelbild, das rechts bis an den Fensterrand
 * läuft, ohne Querlauf.
 */
export const BeitragsRahmen = ({ kopf, leiste, schluss, children }: { kopf: ReactNode; leiste?: ReactNode; schluss?: ReactNode; children: ReactNode }) => (
  <div data-vorlage="beitragsrahmen" className={cn("overflow-x-clip", GRUND)}>
    <div className="container px-4 pb-16 pt-8 md:px-6 md:pb-24 md:pt-11">
      <div className="mx-auto max-w-[1160px]">
        {kopf}
        <div className="mt-8 xl:mt-20 xl:grid xl:grid-cols-[290px_minmax(0,760px)] xl:gap-x-[100px]">
          {leiste}
          <div className="mx-auto min-w-0 max-w-[760px] xl:mx-0">{children}</div>
        </div>
        {schluss && <div className="mt-24">{schluss}</div>}
      </div>
    </div>
  </div>
);

/**
 * Fließtext-Rahmen: 18 px, Zeilenhöhe 30 px, weiches Dunkel (`--blog-text`), Spalte 760 px, Absatzabstand 24 px. Absätze sind `<p>`,
 * Listen `<ul>`/`<ol>`; Überschriften (H2, H3) stehen davor und danach, nicht darin. Direkt unter einer Überschrift ist der Abstand die
 * 16 px der Überschrift, sonst 24 px zum Block davor.
 */
export const Fliesstext = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div
    className={cn(
      "mt-6 max-w-[760px] space-y-6 text-[18px] leading-[30px] first:mt-0 [h2+&]:mt-0 [h3+&]:mt-0",
      TEXT_FARBE,
      "[&_strong]:font-semibold [&_strong]:text-foreground",
      "[&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
      className,
    )}
  >
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* Das Wichtigste (W1)                                                 */
/* ------------------------------------------------------------------ */

/**
 * „Das Wichtigste“ (W1): kein Kasten, sondern eine H2 und eine Liste wie das TL;DR bei Base44. Die Punkte sind ganze Sätze (4 bis 5);
 * ein fettes Leitwort ist erlaubt, aber nicht nötig (`<strong>` im Punkt). Steht der Baustein als Erstes in der Spalte, entfällt der
 * Abstand darüber.
 */
export const DasWichtigsteListe = ({ id = "das-wichtigste", titel = "Das Wichtigste", punkte }: { id?: string; titel?: string; punkte: ReactNode[] }) => (
  <section data-vorlage="das-wichtigste" className="mt-12 first:mt-0">
    <H2 id={id} className="mt-0">
      {titel}
    </H2>
    <ul className={cn("max-w-[760px] list-disc space-y-3 pl-6 text-[18px] leading-[30px] [&_strong]:font-bold [&_strong]:text-foreground", TEXT_FARBE)}>
      {punkte.map((p, i) => (
        <li key={i}>{p}</li>
      ))}
    </ul>
  </section>
);

/* ------------------------------------------------------------------ */
/* 1 Kopf des Beitrags (K1, K2, K3)                                    */
/* ------------------------------------------------------------------ */

const TeilenKnopf =
  "inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-background px-3 text-[15px] font-semibold text-foreground transition-colors hover:border-foreground";

const Teilen = ({ url, titel }: { url: string; titel: string }) => {
  const [kopiert, setKopiert] = useState(false);
  const kopieren = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setKopiert(true);
      window.setTimeout(() => setKopiert(false), 2000);
    } catch {
      /* Zwischenablage gesperrt: der Link steht in der Adresszeile */
    }
  };
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 lg:mt-8" aria-label="Beitrag teilen" role="group">
      <span className="mr-1 text-[15px] font-semibold text-foreground">Teilen</span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={TeilenKnopf}
      >
        LinkedIn
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(titel)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={TeilenKnopf}
      >
        X
      </a>
      <button type="button" onClick={kopieren} className={TeilenKnopf}>
        <Link2 className="h-4 w-4" aria-hidden />
        {kopiert ? "Link kopiert" : "Link kopieren"}
      </button>
      <span className="sr-only" aria-live="polite">
        {kopiert ? "Link kopiert" : ""}
      </span>
    </div>
  );
};

/** Rubrik-Marke über der Überschrift: eckig im Ton der Kästen (Base44: Rubrik auf dem Kastengrund). */
const RubrikMarke = ({ children }: { children: ReactNode }) => (
  <span className={cn("inline-block px-[9px] py-[3px] text-[16px] font-medium leading-[24px] text-foreground", KASTEN)}>{children}</span>
);

/** Eine Zeile des blauen Titelbilds: ein Logo (Name und Domain, nie als Datei von Hand) oder ein kurzer Text. */
export type TitelbildZeile = string | { name: string; domain?: string };

/**
 * Blaues Titelbild (K1): Körnung, bis zu drei weiße Kacheln mit Logo oder Text, dazwischen ein Trenner und drei kleine Quadrate.
 *
 * So rufen die drei Beitragsarten es auf (`<BeitragsKopf bild={…} />`):
 * - Versus (drei Anbieter): `<TitelbildBlau zeilen={drei.map((d) => ({ name: d.anbieter.name, domain: d.anbieter.domain }))} alt="…" />`
 *   Der Trenner ist ohne Angabe „vs“; das Bild zeigt „A vs B vs C“ wie bisher.
 * - Anleitung (Wechsel, Schritte): `<TitelbildBlau zeilen={["Trade Republic", "neues Depot"]} trenner="→" alt="…" />`
 *   Eine Zeile kann auch ein Logo sein, zum Beispiel `{ name: "Trade Republic", domain: "traderepublic.com" }`.
 * - Bestenliste (Thema statt Anbieter): `<TitelbildBlau themenwort="Halal ETFs" alt="…" />` ohne `zeilen`: ruhiges Motiv, eine weiße Kachel
 *   mit dem Themenwort, kein Trenner.
 * `trenner`: Standard „vs“; ein leerer Text („“) heißt ohne Trenner. `themenwort` steht auch neben `zeilen` klein unten links.
 * `logos` ist der alte Name von `zeilen` und gilt weiter, damit bestehende Aufrufe laufen.
 */
export const TitelbildBlau = ({
  zeilen,
  logos,
  trenner = "vs",
  themenwort,
  alt,
}: {
  zeilen?: TitelbildZeile[];
  /** Alter Name von `zeilen` (nur Logos). */
  logos?: { name: string; domain?: string }[];
  trenner?: string;
  themenwort?: string;
  alt: string;
}) => {
  const liste = (zeilen ?? logos ?? []).slice(0, 3);
  const lagen: Record<number, { left: string; top: string; width: string; height: string }[]> = {
    1: [{ left: "20%", top: "34%", width: "60%", height: "32%" }],
    2: [
      { left: "8%", top: "14%", width: "44%", height: "30%" },
      { left: "48%", top: "56%", width: "44%", height: "30%" },
    ],
    3: [
      { left: "8%", top: "16%", width: "34%", height: "30%" },
      { left: "52%", top: "30%", width: "38%", height: "28%" },
      { left: "22%", top: "60%", width: "34%", height: "28%" },
    ],
  };
  const trennerLagen: Record<number, { left: string; top: string }[]> = {
    // Mittelpunkt der Lücke zwischen den zwei Kacheln (zentriert über die Klasse unten).
    2: [{ left: "50%", top: "50%" }],
    3: [
      { left: "44%", top: "18%" },
      { left: "62%", top: "66%" },
    ],
  };
  const lage = lagen[liste.length] ?? [];
  const trennerLage = trennerLagen[liste.length] ?? [];
  const kachel = "absolute grid place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-[0_10px_30px_rgb(0_0_0/.18)]";
  const kachelText = "font-titel px-2 text-center text-[14px] font-medium leading-tight text-neutral-900 md:px-4 md:text-[24px]";
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative aspect-[705/421] w-full overflow-hidden"
      style={blauMitKorn()}
      data-vorlage="titelbild-blau"
    >
      {liste.length === 0 && themenwort && (
        <>
          <span aria-hidden className="absolute rounded-xl border-2 border-white/50" style={{ left: "17%", top: "29%", width: "60%", height: "40%" }} />
          <div aria-hidden className={kachel} style={{ left: "23%", top: "36%", width: "60%", height: "40%" }}>
            <span className={cn(kachelText, "md:text-[34px]")}>{themenwort}</span>
          </div>
        </>
      )}
      {liste.map((z, i) => (
        <div key={`${typeof z === "string" ? z : z.name}-${i}`} aria-hidden="true" className={kachel} style={lage[i]}>
          {typeof z === "string" ? <span className={kachelText}>{z}</span> : <AnbieterLogo name={z.name} domain={z.domain} gross />}
        </div>
      ))}
      {trenner &&
        trennerLage.slice(0, liste.length - 1).map((l, i) => (
          <span
            key={i}
            aria-hidden
            className={cn(
              "font-titel absolute text-[18px] font-medium italic text-white md:text-[28px]",
              liste.length === 2 && "-translate-x-1/2 -translate-y-1/2 leading-none",
            )}
            style={l}
          >
            {trenner}
          </span>
        ))}
      {themenwort && liste.length > 0 && (
        <span aria-hidden className="absolute bottom-[4%] left-[6%] text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/90 md:text-[13px]">
          {themenwort}
        </span>
      )}
      <span aria-hidden className="absolute left-[6%] top-[8%] h-2.5 w-2.5 bg-foreground" />
      <span aria-hidden className="absolute left-[92%] top-[12%] h-2.5 w-2.5 bg-foreground" />
      <span aria-hidden className="absolute left-[88%] top-[84%] h-2.5 w-2.5 bg-foreground" />
    </div>
  );
};

/**
 * Kopf des Beitrags (K1 mit der Höhe von Base44): Brotkrumen „Blog / Rubrik / Titel“, Rubrik-Marke, H1 (Newsreader 54/60, Spalte 600),
 * Autor mit Foto, Veröffentlicht und Aktualisiert, Teilen. Das Bild steht rechts 156 px unter der Oberkante und läuft ohne Ecken bis an
 * den Fensterrand; darunter die Linie, dann 80 px Luft bis zum Text. So endet der erste Laptop-Bildschirm unter dem Bild.
 * `variante`: „bild-rechts“ (K1, Titel links, Bild rechts), „bild-unten“ (K2, Bild unter dem Titel), „ohne-bild“ (K3, mit `untertitel`).
 * `bild` ersetzt das vorhandene Titelbild (zum Beispiel TitelbildBlau). Am Handy steht alles untereinander, das Bild randlos.
 * `lesezeit` (Minuten) und `rolle` (zum Beispiel „Gründer von finanzmuslim“) sind optional und stehen in der Autorzeile.
 */
export const BeitragsKopf = ({
  variante = "bild-rechts",
  rubrik,
  titel,
  untertitel,
  bild,
  bildAlt,
  veroeffentlicht,
  aktualisiert,
  autor = { name: "Elias El-Gendy", foto: eliasPortrait, link: LINKEDIN },
  lesezeit,
  rolle,
  url,
}: {
  variante?: "bild-rechts" | "bild-unten" | "ohne-bild";
  rubrik: string;
  titel: string;
  /** Ein Satz unter dem Titel (vor allem bei „ohne-bild“). */
  untertitel?: string;
  /** Eigenes Titelbild; ohne Angabe das vorhandene Titelbild im Rahmen. */
  bild?: ReactNode;
  bildAlt?: string;
  veroeffentlicht: Datum;
  aktualisiert: Datum;
  autor?: { name: string; foto: string; link?: string };
  /** Lesezeit in Minuten, erscheint als „18 Min. Lesezeit“ hinter dem Datum. */
  lesezeit?: number;
  /** Rolle des Autors unter dem Namen, zum Beispiel „Gründer von finanzmuslim“. */
  rolle?: string;
  /** Adresse zum Teilen; ohne Angabe die der aktuellen Seite. */
  url?: string;
}) => {
  const { pathname } = useLocation();
  const teilenUrl = url ?? `${SITE}${pathname}`;
  const mitBild = variante !== "ohne-bild";
  const bildKnoten = mitBild ? (
    <div className={cn("[&>figure]:mt-0", variante === "bild-unten" && "max-w-[760px]")}>
      {bild ?? <Titelbild themenwort={rubrik} titel={titel} alt={bildAlt ?? `Titelbild: ${titel}, finanzmuslim Blog`} />}
    </div>
  ) : null;

  return (
    <header
      data-vorlage="beitragskopf"
      data-variante={variante}
      className={cn(
        "pb-0 lg:pb-20",
        variante === "bild-rechts" && "lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14 xl:grid-cols-[600px_minmax(0,1fr)]",
        "lg:border-b",
        LINIE,
      )}
    >
      <div className={cn(variante === "ohne-bild" && "max-w-[820px]")}>
        <nav aria-label="Brotkrumen" className="text-[15px] leading-6 tracking-[0.01em] text-foreground">
          <Link to="/blog" className="text-primary hover:underline">
            Blog
          </Link>
          <span aria-hidden> / </span>
          <span className="text-primary">{rubrik}</span>
          <span className="hidden sm:inline">
            <span aria-hidden> / </span>
            <span aria-current="page">{titel}</span>
          </span>
        </nav>
        <p className="mt-5 md:mt-[26px] lg:mt-[72px]">
          <RubrikMarke>{rubrik}</RubrikMarke>
        </p>
        <h1
          className={cn(
            "font-titel mt-5 font-medium text-foreground [text-wrap:balance] lg:mt-6",
            variante === "bild-rechts" && "text-[30px] leading-9 lg:text-[44px] lg:leading-[50px] xl:text-[54px] xl:leading-[60px]",
            variante === "bild-unten" && "max-w-[760px] text-[30px] leading-9 lg:text-[44px] lg:leading-[50px]",
            variante === "ohne-bild" && "text-[32px] leading-[38px] lg:text-[56px] lg:leading-[60px]",
          )}
        >
          {titel}
        </h1>
        {untertitel && <p className="mt-4 max-w-[820px] text-[18px] leading-7 text-foreground lg:text-[20px] lg:leading-[30px]">{untertitel}</p>}
        <div data-vorlage="autorzeile" className="mt-[26px] flex items-center gap-3.5 lg:mt-10">
          <img src={autor.foto} alt={autor.name} width={50} height={50} className="h-10 w-10 rounded-[10px] object-cover md:h-[50px] md:w-[50px]" />
          <div>
            <p className="text-[17px] font-bold leading-[22px] text-foreground">
              {autor.link ? (
                <a href={autor.link} rel="author noopener noreferrer" target="_blank" className="hover:text-primary">
                  {autor.name}
                </a>
              ) : (
                autor.name
              )}
            </p>
            {rolle && <p className="text-[15px] leading-[22px] text-foreground">{rolle}</p>}
            <p className="text-[15px] leading-[22px] text-foreground">
              <span className="hidden sm:inline">
                Veröffentlicht <time dateTime={veroeffentlicht.iso}>{veroeffentlicht.text}</time> ·{" "}
              </span>
              Aktualisiert <time dateTime={aktualisiert.iso}>{aktualisiert.text}</time>
              {lesezeit ? <span> · {lesezeit} Min. Lesezeit</span> : null}
            </p>
          </div>
        </div>
        <Teilen url={teilenUrl} titel={titel} />
      </div>
      {bildKnoten && (
        <div
          className={cn(
            "-mx-4 mt-6 md:mx-0",
            variante === "bild-rechts" && "lg:mt-0 lg:pt-[156px] xl:-mr-[max(0px,calc((100vw-1160px)/2))]",
            variante === "bild-unten" && "lg:mt-8",
          )}
        >
          {bildKnoten}
        </div>
      )}
    </header>
  );
};

/* ------------------------------------------------------------------ */
/* 3 Inhaltsverzeichnis links (V1) mit festem Aufruf                   */
/* ------------------------------------------------------------------ */

/**
 * Welche Überschrift gerade gilt: die letzte, deren Oberkante über 40 % der Fensterhöhe liegt. Gemessen beim Scrollen, darum stimmt die
 * Markierung auch beim Hochscrollen (der Beobachter in `useAktiv` zog sie dort nicht nach). Vor der ersten Überschrift ist es `null`.
 */
const useAktivStelle = (ids: string[]) => {
  const [aktiv, setAktiv] = useState<string | null>(null);
  useEffect(() => {
    let raf = 0;
    const messen = () => {
      raf = 0;
      const linie = window.innerHeight * 0.4;
      let treffer: string | null = null;
      let hoechste = -Infinity;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const oben = el.getBoundingClientRect().top;
        if (oben <= linie && oben > hoechste) {
          hoechste = oben;
          treffer = id;
        }
      }
      setAktiv(treffer);
    };
    const plan = () => {
      if (!raf) raf = window.requestAnimationFrame(messen);
    };
    messen();
    window.addEventListener("scroll", plan, { passive: true });
    window.addEventListener("resize", plan);
    return () => {
      window.removeEventListener("scroll", plan);
      window.removeEventListener("resize", plan);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [ids]);
  return aktiv;
};

export type Eintrag = { id: string; titel: string; /** H3: eingerückt, bei mehr als 12 Einträgen ausgeblendet. */ tief?: boolean };

/**
 * Inhaltsverzeichnis (V1): links, ab xl klebend 100 px unter der Oberkante, in einem Kasten im Ton `--blog-kasten` mit der Überschrift
 * „Inhalt“; vor dem Eintrag ein Strich, der an der aktuellen Stelle auf 22 px wächst und blau wird. Darunter fest der blaue
 * Aufruf-Kasten (mindestens 210 px hoch) mit einem Knopf; auf Fenstern unter 780 px Höhe entfällt er (der Knopf oben in der Leiste bleibt),
 * damit alle Einträge ohne inneres Scrollen passen (12 Einträge à 29 px). Am Handy eine zugeklappte Zeile „Auf dieser Seite“ ohne Aufruf. Gehört in
 * die linke Spalte von BeitragsRahmen. Die aktuelle Stelle liest `useAktiv`.
 */
export const InhaltLinks = ({
  eintraege,
  aufruf,
}: {
  eintraege: Eintrag[];
  aufruf: { titel: string; knopfText: string; ziel: string };
}) => {
  const [offen, setOffen] = useState(false);
  const ids = useMemo(() => eintraege.map((e) => e.id), [eintraege]);
  const aktiv = useAktivStelle(ids);
  const sichtbar = eintraege.length > 12 ? eintraege.filter((e) => !e.tief) : eintraege;
  const scrollBox = useRef<HTMLDivElement>(null);
  // Ist die Liste höher als der Platz, scrollt sie in ihrem Kasten und hält die aktuelle Stelle im Blick.
  useEffect(() => {
    const box = scrollBox.current;
    const an = box?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!box || !an) return;
    if (an.offsetTop < box.scrollTop || an.offsetTop + an.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = Math.max(0, an.offsetTop - 40);
  }, [aktiv]);

  const liste = (
    <ol>
      {sichtbar.map((e) => {
        const an = aktiv === e.id;
        return (
          <li key={e.id}>
            <a
              href={`#${e.id}`}
              aria-current={an ? "location" : undefined}
              onClick={() => setOffen(false)}
              className={cn(
                "flex items-start gap-3 py-1 text-[16px] leading-[21px] transition-colors duration-200",
                e.tief && "pl-[26px]",
                an ? "font-semibold text-foreground" : "text-foreground/60 hover:text-foreground",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "mt-[10px] h-0.5 shrink-0 transition-[width,background-color] duration-200",
                  an ? "w-[22px] bg-primary" : "w-3.5 bg-foreground/30",
                )}
              />
              <span>{e.titel}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div>
      <nav aria-label="Auf dieser Seite" className={cn("mb-6 border-y xl:hidden", LINIE)}>
        <button
          type="button"
          onClick={() => setOffen((v) => !v)}
          aria-expanded={offen}
          className="flex min-h-[48px] w-full items-center justify-between text-[13px] font-extrabold uppercase tracking-[0.14em] text-foreground"
        >
          Auf dieser Seite
          <ChevronDown className={cn("h-4 w-4 transition-transform", offen && "rotate-180")} aria-hidden />
        </button>
        {offen && <div className="pb-3">{liste}</div>}
      </nav>

      <aside aria-label="Inhaltsverzeichnis" className="sticky top-[100px] hidden xl:block">
        <div>
          <div className={cn("px-[22px] pb-[22px] pt-6", KASTEN)} data-vorlage="toc-kasten">
            <p className="mb-3.5 text-[14px] font-extrabold uppercase leading-[18px] tracking-[0.14em] text-foreground">Inhalt</p>
            <div
              ref={scrollBox}
              className="relative max-h-[calc(100vh-194px)] min-h-[160px] overflow-y-auto [scrollbar-width:thin] [@media(min-height:780px)]:max-h-[calc(100vh-420px)]"
            >
              {liste}
            </div>
          </div>
          <div
            className="mt-4 hidden min-h-[210px] flex-col justify-between px-[22px] py-6 text-white [@media(min-height:780px)]:flex"
            style={blauMitKorn()}
            data-vorlage="toc-aufruf"
          >
            <p className="font-titel text-[27px] font-medium leading-[31px]">{aufruf.titel}</p>
            <Ziel
              ziel={aufruf.ziel}
              className={cn("mt-5 flex h-11 items-center justify-center rounded-[6px] bg-white px-4 text-[15px] font-extrabold", BLAU_AUF_WEISS)}
            >
              {aufruf.knopfText}
              <span aria-hidden> →</span>
            </Ziel>
          </div>
        </div>
      </aside>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 4 Aufruf im Text (A1, A2, A3, A4)                                   */
/* ------------------------------------------------------------------ */

const Balken = () => (
  <svg width="62" height="62" viewBox="0 0 62 62" fill="none" aria-hidden="true">
    <rect x="6" y="34" width="11" height="22" rx="2" fill="#fff" />
    <rect x="25" y="22" width="11" height="34" rx="2" fill="#fff" />
    <rect x="44" y="8" width="11" height="48" rx="2" fill="#fff" />
  </svg>
);

/**
 * Aufruf im Text: genau einer je Beitrag, bei rund 25 % der Wörter; höchstens 640 px (Bauplan: schmaler als die 760 px Text, damit er als Block auffällt), 70 px Luft darüber und darunter.
 * `voll` (A1): blauer Block mit Körnung und Bildzeichen (Innenrand 46/50/46/34, Titel 48/54). `top3` (A3): Logos der drei vorderen Anbieter aus der Rangfolge mit Partnerlink
 * und „Werbung“, unter jedem Depot die kurze Zeile zum Zins- oder Kredit-Hinweis aus zinsHinweise.ts (fehlt er, keine Zeile), der Knopf führt zum Vergleich. `hell` (A2): ruhiger Block im Ton der Kästen, Titel links, Knopf rechts. `zeile` (A4): schmale Zeile, `titel` ist der Satz, darunter `danach`.
 * `danach` ist die Zeile „Öffnet unseren Depot-Vergleich.“ unter dem Knopf, damit der Leser den nächsten Schritt kennt.
 */
export const AufrufBlock = ({
  variante = "voll",
  oberzeile,
  titel,
  satz,
  knopfText,
  ziel,
  danach,
}: {
  variante?: "voll" | "top3" | "hell" | "zeile";
  oberzeile?: string;
  /** Bei `top3` ohne Angabe die Namen der drei Anbieter. */
  titel?: string;
  satz?: string;
  knopfText: string;
  ziel: string;
  danach?: string;
}) => {
  const knopf = (
    <Ziel ziel={ziel} className={cn(KNOPF_BLAU, "w-full md:w-auto")}>
      {knopfText}
      <span aria-hidden>→</span>
    </Ziel>
  );

  if (variante === "zeile") {
    return (
      <aside
        data-vorlage="aufruf-block"
        data-variante="zeile"
        className={cn("my-[70px] flex max-w-[640px] flex-col items-stretch gap-3 border-b border-t-2 border-t-primary py-[18px] md:flex-row md:items-center md:gap-5", LINIE)}
      >
        <p className="flex-1 text-[19px] font-bold leading-[26px] text-foreground">
          {titel}
          {(danach ?? satz) && <small className="block text-[15px] font-normal leading-[22px]">{danach ?? satz}</small>}
        </p>
        <Ziel ziel={ziel} className={cn(KNOPF_BLAU, "h-[46px] w-full md:w-auto")}>
          {knopfText}
          <span aria-hidden>→</span>
        </Ziel>
      </aside>
    );
  }

  if (variante === "hell") {
    return (
      <aside
        data-vorlage="aufruf-block"
        data-variante="hell"
        className={cn("my-[70px] max-w-[640px] px-5 py-7 md:flex md:items-center md:gap-6 md:py-[34px] md:pl-[30px] md:pr-10", KASTEN)}
      >
        <div className="flex-1">
          {oberzeile && <p className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-primary">{oberzeile}</p>}
          <p className="font-titel mt-1 text-[24px] font-medium leading-7 text-foreground md:text-[32px] md:leading-9">{titel}</p>
          {satz && <p className="mt-2.5 text-[18px] leading-[27px] text-foreground">{satz}</p>}
        </div>
        <div className="mt-5 md:mt-0 md:text-right">
          {knopf}
          {danach && <p className="mt-2 text-[15px] leading-[22px] text-muted-foreground">{danach}</p>}
        </div>
      </aside>
    );
  }

  if (variante === "top3") {
    const drei = topDrei();
    const namen = namenListe(drei.map((d) => d.anbieter.name));
    // Die Zeile unter dem Depot: dieselben Daten wie im Depot-Vergleich und im Depot-Ratgeber (zinsHinweise.ts). Beim Kredit ab Start
    // (flatex) zählt die Kurzfassung, sonst der Satz zum Zins aufs Guthaben. Fehlt der Hinweis, bleibt die Zeile weg.
    const hinweise = drei.map(({ anbieter }) => kreditKurz("depot", anbieter) ?? zinsHinweis("depot", anbieter));
    const mitHinweis = hinweise.some(Boolean);
    return (
      <aside
        data-vorlage="aufruf-block"
        data-variante="top3"
        aria-label={oberzeile ?? "Unsere Top 3"}
        className="my-[70px] max-w-[640px] border border-border bg-background px-[18px] pb-6 pt-[22px] md:px-[34px] md:pb-[34px] md:pt-8"
      >
        <div className="mb-3 flex justify-end">
          <Werbung />
        </div>
        <ul className={cn("grid gap-3", mitHinweis ? "md:grid-cols-3 md:items-start" : "grid-cols-3")}>
          {drei.map(({ anbieter, platz }, i) => (
            <li key={anbieter.id} className={cn(mitHinweis && "flex items-start gap-3 md:block")}>
              <div className={cn(mitHinweis && "w-[120px] shrink-0 md:w-full")}>
                <p className="mb-1 text-[12px] font-extrabold leading-4 text-primary">Platz {platz}</p>
                <a
                  href={anbieter.link}
                  rel="sponsored nofollow"
                  aria-label={`${anbieter.name}, Platz ${platz} im Depot-Vergleich, Werbung`}
                  className="grid h-[54px] place-items-center overflow-hidden rounded-[10px] border border-border bg-background px-2 transition-colors hover:border-foreground md:h-[64px] md:px-4"
                >
                  <span className="flex w-full min-w-0 justify-center">
                    <AnbieterLogo name={anbieter.name} domain={anbieter.domain} gross />
                  </span>
                </a>
              </div>
              {hinweise[i] && <p className="text-[15px] leading-[22px] text-foreground md:mt-2.5">{hinweise[i]}</p>}
            </li>
          ))}
        </ul>
        <p className="mt-[22px] text-[14px] font-extrabold uppercase tracking-[0.12em] text-primary">{oberzeile ?? "Unsere Top 3 Depots"}</p>
        <p className="font-titel mt-2 text-[25px] font-medium leading-[31px] text-foreground md:text-[30px] md:leading-9">{titel ?? namen}</p>
        {satz && <p className="mt-2 text-[18px] leading-[27px] text-foreground">{satz}</p>}
        <div className="mt-5">{knopf}</div>
        {danach && <p className="mt-2.5 text-[15px] leading-[22px] text-foreground">{danach}</p>}
      </aside>
    );
  }

  return (
    <aside
      data-vorlage="aufruf-block"
      data-variante="voll"
      className="relative my-[70px] max-w-[640px] overflow-hidden px-5 py-[30px] text-white md:pb-[46px] md:pl-[34px] md:pr-[50px] md:pt-[46px]"
      style={blauMitKorn()}
    >
      {oberzeile && <p className="text-[16px] font-semibold leading-6 opacity-90">{oberzeile}</p>}
      <p className="font-titel mb-3.5 mt-3 max-w-[520px] text-[32px] font-medium leading-[38px] md:text-[48px] md:leading-[54px]">{titel}</p>
      {satz && <p className="mb-[30px] max-w-[560px] text-[18px] leading-[27px]">{satz}</p>}
      <Ziel ziel={ziel} className={cn("inline-flex h-[50px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-white px-6 text-[17px] font-extrabold md:w-auto", BLAU_AUF_WEISS)}>
        {knopfText}
        <span aria-hidden>→</span>
      </Ziel>
      {danach && <p className="mt-3 text-[15px] leading-[22px] opacity-90">{danach}</p>}
      <div
        aria-hidden
        className="absolute bottom-0 right-0 hidden h-[100px] w-[100px] place-items-center md:grid"
        style={{ backgroundImage: KORN, backgroundColor: "hsl(219 100% 76%)" }}
      >
        <Balken />
      </div>
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* 5 Schluss-Aufruf (S1)                                               */
/* ------------------------------------------------------------------ */

/**
 * Schluss-Aufruf (S1): großer blauer Block über die ganze Breite. Von oben: `oberzeile` (zum Beispiel „Dein nächster Schritt“), die große
 * Überschrift `titel` (mit `<br />` für die zweite Zeile), ein `satz`, der Knopf als weiße Pille mit rundem Pfeil und darunter `danach`.
 * Die Überschrift ist bei kurzen Titeln (bis 40 Zeichen) 92 px groß (`clamp(46px, 6.4vw, 92px)`), bei langen kleiner, damit sie nicht
 * über den Block läuft. Ab lg schweben links und rechts die weißen Logo-Kacheln der Top 3 aus der Rangfolge (`kacheln={false}`
 * schaltet sie ab). Gehört unter die Fragen und die Autorbox, nicht in die Textspalte.
 */
export const SchlussAufruf = ({
  oberzeile,
  titel,
  satz,
  knopfText,
  ziel,
  danach,
  kacheln = true,
}: {
  oberzeile?: string;
  titel: ReactNode;
  satz?: string;
  knopfText: string;
  ziel: string;
  danach?: string;
  kacheln?: boolean;
}) => {
  const drei = kacheln ? topDrei() : [];
  const lang = knotenText(titel).length > 40;
  const lagen: CSSProperties[] = [
    { left: "5%", top: "16%", width: 170, height: 84, transform: "rotate(-5deg)" },
    { right: "6%", top: "22%", width: 180, height: 84, transform: "rotate(4deg)" },
    { left: "10%", bottom: "14%", width: 160, height: 80, transform: "rotate(3deg)" },
  ];
  return (
    <aside
      data-vorlage="schluss-aufruf"
      className="relative overflow-hidden px-5 pb-[60px] pt-16 text-center text-white md:px-10 md:pb-[92px] md:pt-24"
      style={blauMitKorn()}
    >
      {drei.map(({ anbieter }, i) => (
        <div
          key={anbieter.id}
          aria-hidden
          className="absolute hidden place-items-center overflow-hidden rounded-[14px] bg-white shadow-[0_14px_34px_rgb(0_0_0/.2)] lg:grid"
          style={lagen[i]}
        >
          <AnbieterLogo name={anbieter.name} domain={anbieter.domain} gross />
        </div>
      ))}
      {drei.length > 0 && (
        <>
          <span aria-hidden className="absolute left-[21%] top-[12%] hidden h-3 w-3 bg-foreground lg:block" />
          <span aria-hidden className="absolute bottom-[18%] right-[4%] hidden h-3 w-3 bg-foreground lg:block" />
          <span aria-hidden className="absolute right-[24%] top-[10%] hidden h-3 w-3 bg-foreground lg:block" />
        </>
      )}
      <div className="relative z-10 mx-auto max-w-[980px]">
        {oberzeile && <p className="text-[16px] font-semibold leading-6 opacity-90">{oberzeile}</p>}
        <p
          className={cn("font-titel font-medium tracking-[-0.01em] [text-wrap:balance]", oberzeile && "mt-4", lang ? "leading-[1.05]" : "leading-[0.95]")}
          style={{ fontSize: lang ? "clamp(34px, 4.4vw, 62px)" : "clamp(46px, 6.4vw, 92px)" }}
        >
          {titel}
        </p>
        {satz && <p className="mx-auto mt-6 max-w-[640px] text-[18px] leading-[27px]">{satz}</p>}
        <Ziel
          ziel={ziel}
          className={cn(
            "inline-flex min-h-[60px] max-w-full items-center gap-3.5 rounded-full bg-white py-2 pl-7 pr-2.5 text-left text-[17px] font-extrabold leading-tight md:text-[19px]",
            satz ? "mt-8" : "mt-[38px]",
            BLAU_AUF_WEISS,
          )}
        >
          {knopfText}
          <span aria-hidden className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-primary text-white">
            <ArrowRight className="h-5 w-5" />
          </span>
        </Ziel>
        {danach && <p className="mt-3.5 text-[16px] leading-6">{danach}</p>}
      </div>
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* 6 Tabelle (B1)                                                      */
/* ------------------------------------------------------------------ */

/**
 * Ruhige Tabelle (B1, Base44): feine Linien auch zwischen den Spalten, keine runden Ecken, Kopf leicht getönt, erste Spalte „Merkmal“
 * fett. `hervorgehobeneSpalte` ist die Nummer der Anbieter-Spalte (0 ist die erste Anbieter-Spalte, nicht die Merkmal-Spalte); sie
 * wird hellblau hinterlegt (Zellen 7 %, Kopf 13 %), gedacht für unseren Dritten. Am Handy wischt man die Tabelle seitlich, die
 * Merkmal-Spalte klebt, die Seite selbst läuft nicht quer; bei bis zu drei Anbieter-Spalten passen alle bei 390 px ganz ins Bild (kurze
 * Zellen, in der Zelle höchstens zwei Zeilen). Im Dunklen ist die hinterlegte Spalte stärker getönt. Abstand wie ein Bild: 24 px davor,
 * 48 px danach.
 */
export const RuhigeTabelle = ({
  merkmalTitel = "",
  spalten,
  zeilen,
  hervorgehobeneSpalte,
  quelle,
  beschriftung,
}: {
  merkmalTitel?: string;
  spalten: string[];
  zeilen: { schluessel: string; merkmal: ReactNode; werte: ReactNode[] }[];
  hervorgehobeneSpalte?: number;
  quelle?: ReactNode;
  /** Für Screenreader, worum es in der Tabelle geht. */
  beschriftung: string;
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

  const zelle = cn("border", LINIE);
  // Bis zu drei Anbieter-Spalten passen am Handy (390 px) ganz ins Bild: Merkmal-Spalte 88 px, Zellen 14 px mit engem Innenrand. Bei mehr
  // Spalten gilt die Mindestbreite 120 px und die Tabelle wischt.
  const wenige = spalten.length <= 3;
  const minZelle = wenige ? "min-w-[64px] md:min-w-[136px]" : "min-w-[120px] md:min-w-[136px]";
  const minMerkmal = wenige ? "min-w-[88px] w-[88px] md:min-w-[136px]" : "min-w-[120px] md:min-w-[136px]";
  const innen = "px-1.5 py-2.5 text-[14px] leading-[22px] md:px-3.5 md:py-3 md:text-[16px] md:leading-[26px]";
  const kopfZelle = cn(zelle, innen, "text-left align-bottom font-bold text-foreground");
  return (
    <figure data-vorlage="ruhige-tabelle" className="mb-12 mt-6 max-w-[760px]">
      <div ref={rahmen} className="overflow-x-auto">
        <table aria-label={beschriftung} className={cn("w-full border-collapse border", LINIE, TEXT_FARBE)}>
          <thead>
            <tr>
              <th scope="col" className={cn(kopfZelle, KOPF_GRUND, "sticky left-0 z-10 md:w-[30%]", minMerkmal)}>
                {merkmalTitel || <span className="sr-only">Merkmal</span>}
              </th>
              {spalten.map((s, i) => (
                <th
                  key={s}
                  scope="col"
                  className={cn(kopfZelle, minZelle, i === hervorgehobeneSpalte ? "bg-primary/[0.13] text-primary dark:bg-primary/[0.22]" : KOPF_GRUND)}
                >
                  {s}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {zeilen.map((z) => (
              <tr key={z.schluessel}>
                <th
                  scope="row"
                  className={cn(zelle, GRUND, innen, "sticky left-0 z-10 text-left align-middle font-bold text-foreground", minMerkmal)}
                >
                  {z.merkmal}
                </th>
                {z.werte.map((w, i) => (
                  <td key={spalten[i] ?? i} className={cn(zelle, innen, "align-middle", minZelle, i === hervorgehobeneSpalte && "bg-primary/[0.07] dark:bg-primary/[0.15]")}>
                    {w}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {breiter && <p className="mt-2 text-[14px] leading-5 text-muted-foreground">Seitlich wischen für alle Spalten</p>}
      {quelle && <figcaption className="mt-2.5 text-[14px] leading-5 text-muted-foreground">{quelle}</figcaption>}
    </figure>
  );
};

/* ------------------------------------------------------------------ */
/* 7 Bild mit Unterzeile (I1)                                          */
/* ------------------------------------------------------------------ */

/**
 * Bild mit Unterzeile (I1): fester heller Rahmen (Höhe 460 px, Ecken 10 px, am Handy 300 px und randlos), ein kursiver Satz darunter;
 * 24 px Luft davor, 48 px danach (Base44). `alt` und
 * `unterzeile` sind Pflicht. `format`: „quer“ (Bildschirmfoto einer Startseite, volle Breite) oder „hoch“ (App-Bild, 260 px mittig).
 * Fehlt das echte Bild (`src`), gibt der Baustein nichts aus, auch nicht die Unterzeile: ein grauer „Bild folgt“-Kasten wirkt auf der
 * Seite wie ein Fehler. `platzhalter` (die Beschriftung) ist nur ein Schalter für die BausteinProbe und zeigt dort den Platzhalter.
 */
export const BildMitUnterzeile = ({
  src,
  alt,
  unterzeile,
  format = "quer",
  breite,
  hoehe,
  platzhalter,
}: {
  src?: string;
  alt: string;
  unterzeile: string;
  format?: "quer" | "hoch";
  breite?: number;
  hoehe?: number;
  platzhalter?: string;
}) => {
  const hoch = format === "hoch";
  if (!src && !platzhalter) return null;
  return (
    <figure data-vorlage="bild-mit-unterzeile" className="mb-12 mt-6 max-w-[760px]">
      <div className={cn("-mx-4 flex h-[300px] justify-center overflow-hidden border-y bg-card pt-[26px] md:mx-0 md:h-[460px] md:rounded-[10px] md:border md:pt-[30px]", LINIE)}>
        {platzhalter || !src ? (
          <div
            role="img"
            aria-label={alt}
            className={cn("flex flex-col gap-3 rounded-t-[22px] border border-b-0 border-border bg-muted p-5", hoch ? "w-[260px]" : "w-full")}
          >
            <span className="h-2 w-2/5 rounded bg-border" />
            <span className="h-2 w-4/5 rounded bg-border" />
            <span className="h-2 w-3/5 rounded bg-border" />
            <span className="mt-auto pb-4 text-center text-[14px] leading-5 text-muted-foreground">Bild folgt: {platzhalter ?? alt}</span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            width={breite}
            height={hoehe}
            loading="lazy"
            decoding="async"
            className={cn(
              "block h-auto rounded-t-[22px] object-top",
              hoch ? "w-[260px] shadow-[0_10px_30px_rgb(0_0_0/.15)]" : "w-full",
            )}
          />
        )}
      </div>
      <figcaption className="mt-3 text-[16px] italic leading-6 text-muted-foreground">{unterzeile}</figcaption>
    </figure>
  );
};

/* ------------------------------------------------------------------ */
/* 8 Fragen am Ende                                                    */
/* ------------------------------------------------------------------ */

/**
 * Eine Frage mit Antwort. `antwort` ist ein React-Knoten (Text mit Links, zum Beispiel `<TL to="…">…</TL>`) oder eine Liste solcher
 * Knoten, dann ist jeder Eintrag ein eigener Absatz. Fürs FAQ-Schema wird daraus der reine Text (Absätze mit Leerzeichen verbunden).
 */
export type Frage = { frage: string; antwort: ReactNode | ReactNode[] };

const absaetzeVon = (antwort: Frage["antwort"]): ReactNode[] => (Array.isArray(antwort) ? antwort : [antwort]);

/** Reiner Text einer Antwort fürs Schema. */
export const antwortText = (antwort: Frage["antwort"]) =>
  absaetzeVon(antwort)
    .map(knotenText)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

/** FAQPage-Knoten für das `@graph` des Beitrags (wie in SindAktienHalal): genau ein JSON-LD je Seite, über `Seo jsonLd`. */
export const faqSchema = (fragen: Frage[], url: string) => ({
  "@type": "FAQPage",
  "@id": `${url}#fragen`,
  mainEntity: fragen.map((f) => ({ "@type": "Question", name: f.frage, acceptedAnswer: { "@type": "Answer", text: antwortText(f.antwort) } })),
});

/**
 * Fragen ausgeklappt (F1): je Frage eine H3 (22/30), darunter sofort die Antwort in einem oder mehreren Absätzen (40 bis 75 Wörter).
 * Nichts zum Aufklappen. Links stehen im Text der Antwort.
 */
export const FragenOffen = ({ fragen }: { fragen: Frage[] }) => (
  <div data-vorlage="fragen-offen" className="max-w-[760px]">
    {fragen.map((f) => (
      <div key={f.frage} className="mt-8 first:mt-0">
        <h3 className="text-[22px] font-bold leading-[30px] text-foreground">{f.frage}</h3>
        <div className={cn("mt-3 space-y-6 text-[18px] leading-[30px]", TEXT_FARBE)}>
          {absaetzeVon(f.antwort).map((a, i) => (
            <p key={i}>
              <Fragment>{a}</Fragment>
            </p>
          ))}
        </div>
      </div>
    ))}
  </div>
);

/* ------------------------------------------------------------------ */
/* 9 Schritt-Überschrift für Anleitungen                               */
/* ------------------------------------------------------------------ */

/** Überschrift eines Schritts („01. …“) mit blauem Quadrat davor, für Anleitungen. Ist eine H3. */
export const SchrittKopf = ({ nummer, titel, id }: { nummer: number; titel: string; id?: string }) => (
  <h3 id={id} className="font-titel mb-3 mt-10 flex scroll-mt-24 items-start gap-3 text-[24px] font-medium leading-[1.2] text-foreground md:text-[28px]">
    <span aria-hidden className="mt-[0.45em] h-3 w-3 shrink-0 bg-primary" />
    <span>
      <span className="tabular-nums text-primary">{String(nummer).padStart(2, "0")}.</span> {titel}
    </span>
  </h3>
);
