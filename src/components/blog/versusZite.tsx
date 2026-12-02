import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Check, ChevronRight, Link2 } from "lucide-react";
import eliasPortrait from "@/assets/elias-autor.webp";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { LINKEDIN } from "@/components/blog/bausteine";
import { SchlussAufruf, TOP3_ZIEL, topDreiSeite } from "@/components/blog/bausteine2";
import { ereignis } from "@/lib/messung";
import { cn } from "@/lib/utils";

/**
 * Bausteine des Blog-Musters „Versus“, eins zu eins nach zite.com/blog/lovable-vs-base44 (SEO100, 02.12.2026). Prüfliste:
 * ~/.claude/handoffs/seo100-setup/pruefliste-versus-zite.md (V1 bis V27), Maße: ~/.claude/handoffs/seo99-setup/vorbild-versus-zite-goodtaco.md
 * Abschnitt 1, Fotos: fm-localhost-regler/plan/bilder/original/zite-*.jpg. Elias (SEO99-18): „Entweder machst du die da nach dem Beispiel
 * oder gar nicht. Mach keine eigenen Sachen.“ Darum steht hier nur, was zite an dieser Stelle auch hat. Farben nur über --blog-* (index.css),
 * Überschriften in Inter 600 (.font-grotesk), Fließtext Figtree. Zite-Gelb für Knöpfe, das Gold der Seite (--blog-akzent) für das Viereck.
 */

const KARTE = "bg-[hsl(var(--blog-karte))]";
const KASTEN = "bg-[hsl(var(--blog-kasten))]";
const LINIE = "border-[hsl(var(--blog-linie))]";
const TITEL = "font-grotesk font-semibold text-foreground tracking-[-0.045em]";
/** Zite-Gelb (#ffd202) mit dunkler Schrift für die Knöpfe. */
const GELB = "bg-[#ffd202] text-[#1a1a1a] hover:bg-[#ffc800]";

/* ------------------------------------------------------------------ */
/* Kopf (V1 bis V5)                                                    */
/* ------------------------------------------------------------------ */

/** Kachelmuster hinter dem Kopf (zite: hellgelbe Kacheln links und rechts), ruhig im Gold der Seite, am Handy weg (zite zeigt dort nur blasse Kacheln am Rand, nie hinter Text). x, y, Breite, Höhe in px, Deckkraft. */
const KACHELN_LINKS: [number, number, number, number, number][] = [
  [0, 70, 56, 32, 0.9],
  [122, 0, 92, 20, 0.35],
  [215, 22, 94, 34, 0.5],
  [195, 66, 48, 32, 0.8],
  [57, 98, 62, 34, 0.7],
  [40, 134, 36, 32, 0.45],
  [78, 170, 114, 32, 0.55],
  [245, 170, 107, 32, 0.6],
  [0, 208, 40, 32, 0.85],
  [57, 208, 62, 34, 0.9],
  [0, 245, 40, 32, 0.4],
  [58, 276, 62, 34, 0.5],
  [195, 276, 48, 34, 0.6],
  [245, 310, 107, 14, 0.5],
];
const KACHELN_RECHTS: [number, number, number, number, number][] = [
  [0, 0, 52, 32, 0.6],
  [126, 0, 110, 32, 0.45],
  [54, 32, 108, 32, 0.85],
  [238, 32, 56, 32, 0.9],
  [126, 66, 48, 32, 0.3],
  [0, 152, 108, 32, 0.5],
  [166, 152, 70, 32, 0.8],
  [0, 220, 52, 34, 0.7],
  [54, 220, 108, 34, 0.5],
  [166, 254, 128, 34, 0.35],
];

const Kacheln = ({ seite, muster }: { seite: "links" | "rechts"; muster: [number, number, number, number, number][] }) => (
  <div aria-hidden className={cn("absolute bottom-0 h-[330px] w-[320px] max-md:hidden", seite === "links" ? "left-0" : "right-0")}>
    {muster.map(([x, y, b, h, o], i) => (
      <span
        key={i}
        className="absolute bg-[hsl(var(--blog-markierung))]"
        style={{ [seite === "links" ? "left" : "right"]: x, top: y, width: b, height: h, opacity: o }}
      />
    ))}
  </div>
);

/** Pille „Blog › Titel“ über der H1 (zite: „Blog › Comparisons“, Elias SEO99-16: nur Blog und der Titel). Blog verlinkt /blog. */
export const ZitePfad = ({ titel }: { titel: string }) => (
  <nav
    aria-label="Brotkrumen"
    className={cn("inline-flex max-w-full items-center gap-1.5 rounded-[18px] border px-3 py-[5px] text-[14px] leading-[20px] text-foreground", LINIE, KARTE)}
  >
    <Link to="/blog" className="shrink-0 hover:underline">
      Blog
    </Link>
    <ChevronRight aria-hidden className="h-3.5 w-3.5 shrink-0 text-foreground/50" />
    <span aria-current="page" title={titel} className="min-w-0 truncate">
      {titel}
    </span>
  </nav>
);

/**
 * Kopf wie zite: Pille, H1, graue Unterzeile (18 px, zwei Zeilen), darunter „Geschrieben von“ mit Foto und „Veröffentlicht am“. Kein
 * Titelbild, kein Aktualisiert, keine Lesezeit. „Reviewed by“ fehlt, weil es keine zweite echte Person gibt.
 */
export const ZiteKopf = ({
  titel,
  unterzeile,
  veroeffentlicht,
}: {
  titel: string;
  unterzeile: string;
  veroeffentlicht: { text: string; iso: string };
}) => (
  <header data-vorlage="zite-kopf">
    <ZitePfad titel={titel} />
    <h1 className={cn(TITEL, "mt-7 text-[34px] leading-[40px] md:text-[44px] md:leading-[50px] xl:text-[50px] xl:leading-[56px]")}>{titel}</h1>
    <p className="mt-5 max-w-[640px] text-[18px] leading-[27px] text-foreground/65">{unterzeile}</p>
    <div data-vorlage="autorzeile" className="mt-7 flex flex-wrap items-center gap-x-0 gap-y-4">
      <div className="flex items-center gap-3 pr-6">
        <img src={eliasPortrait} alt="Elias El-Gendy" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
        <p className="text-[14px] leading-[21px]">
          <span className="block text-foreground/65">Geschrieben von</span>
          <a href={LINKEDIN} rel="author noopener noreferrer" target="_blank" className="font-medium text-foreground hover:underline">
            Elias El-Gendy
          </a>
        </p>
      </div>
      <div className={cn("border-l pl-6", LINIE)}>
        <p className="text-[14px] leading-[21px]">
          <span className="block text-foreground/65">Veröffentlicht am</span>
          <time dateTime={veroeffentlicht.iso} className="font-medium text-foreground">
            {veroeffentlicht.text}
          </time>
        </p>
      </div>
    </div>
  </header>
);

/* ------------------------------------------------------------------ */
/* Seite: Kopf, drei Spalten, Schluss                                  */
/* ------------------------------------------------------------------ */

/**
 * Raster der Seite wie zite bei 1440 px: Inhalt 284 px links, Textkarte 682 px, Aufruf 284 px rechts, 24 px Lücke. Der Kopf steht in der
 * Spalte der Textkarte. Ab 1024 px ist das Verzeichnis da, ab 1280 px der Aufruf rechts (zite: Verzeichnis unter 991 px weg, Aufruf unter
 * 1280 px weg). Grund bleibt der Grund der Seite (--blog-grund).
 */
export const ZiteSeite = ({
  kopf,
  links,
  rechts,
  schluss,
  children,
}: {
  kopf: ReactNode;
  links: ReactNode;
  rechts: ReactNode;
  schluss?: ReactNode;
  children: ReactNode;
}) => {
  const raster = "lg:grid lg:grid-cols-[284px_minmax(0,682px)] lg:justify-center lg:gap-x-6 xl:grid-cols-[284px_minmax(0,682px)_284px]";
  return (
    <div data-vorlage="zite-seite" className="overflow-x-clip bg-[hsl(var(--blog-grund))]">
      <div className={cn("relative border-b", LINIE)}>
        <Kacheln seite="links" muster={KACHELN_LINKS} />
        <Kacheln seite="rechts" muster={KACHELN_RECHTS} />
        <div className="container relative z-10 px-4 pb-10 pt-10 md:px-6 lg:pb-[72px] lg:pt-[72px]">
          <div className={cn("mx-auto max-w-[1298px]", raster)}>
            <div className="lg:col-start-2">{kopf}</div>
          </div>
        </div>
      </div>
      <div className="container px-4 pb-[120px] pt-8 md:px-6 lg:pt-11 xl:pb-24">
        <div className={cn("mx-auto max-w-[1298px]", raster)}>
          <div className="hidden lg:block">
            <div className="sticky top-[100px]">{links}</div>
          </div>
          <div data-vorlage="beitragstext" className="min-w-0">
            {children}
          </div>
          <div className="hidden xl:block">
            <div className="sticky top-[100px]">{rechts}</div>
          </div>
        </div>
        {schluss && <div className="mt-24">{schluss}</div>}
      </div>
    </div>
  );
};

/** Weiße Karte mit feinem Rand um den Text (zite: mittlere Spalte als Karte, 20 px Innenabstand); am Handy ohne Karte. */
export const ZiteTextKarte = ({ children }: { children: ReactNode }) => (
  <div data-vorlage="zite-textkarte" className={cn("lg:rounded-[12px] lg:border lg:p-5", LINIE, "lg:bg-[hsl(var(--blog-karte))]")}>
    {children}
  </div>
);

/* ------------------------------------------------------------------ */
/* Inhalt links (V18) und Teilen (V6)                                  */
/* ------------------------------------------------------------------ */

export type ZiteEintrag = { id: string; titel: string };

/** Welche Überschrift gerade gilt: die letzte, deren Oberkante über 40 % der Fensterhöhe liegt. */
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

/**
 * Inhaltsverzeichnis wie zite: weiße Karte, „Inhalt“ 18 px fett, kurze Einträge 14 px, alle ohne Scrollen sichtbar. Die aktuelle Stelle zeigt
 * ein gelbes Quadrat (10 px), das weich gleitet; der Text rückt 18 px ein und wird dunkel. Darunter „Beitrag teilen“. Am Handy nicht da.
 */
export const ZiteInhalt = ({ eintraege, teilenUrl, teilenTitel }: { eintraege: ZiteEintrag[]; teilenUrl: string; teilenTitel: string }) => {
  const ids = useMemo(() => eintraege.map((e) => e.id), [eintraege]);
  const aktiv = useAktivStelle(ids);
  const liste = useRef<HTMLOListElement>(null);
  const [y, setY] = useState<number | null>(null);
  useEffect(() => {
    const an = liste.current?.querySelector<HTMLElement>('[aria-current="location"]');
    setY(an ? an.offsetTop + an.offsetHeight / 2 - 5 : null);
  }, [aktiv]);
  return (
    <nav aria-label="Inhaltsverzeichnis">
      <div data-vorlage="zite-inhalt" className={cn("rounded-[12px] border px-[22px] pb-4 pt-5", LINIE, KARTE)}>
        <p className={cn(TITEL, "text-[18px] leading-[24px] tracking-[-0.02em]")}>Inhalt</p>
        <ol ref={liste} className="relative mt-3">
          <span
            aria-hidden
            data-vorlage="toc-viereck"
            className={cn(
              "absolute left-0 top-0 h-2.5 w-2.5 rounded-[2.5px] bg-[hsl(var(--blog-akzent))] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.45,0,.25,1.25)] motion-reduce:transition-none",
              y == null ? "opacity-0" : "opacity-100",
            )}
            style={{ transform: `translateY(${y ?? 0}px)` }}
          />
          {eintraege.map((e) => {
            const an = aktiv === e.id;
            return (
              <li key={e.id}>
                <a
                  href={`#${e.id}`}
                  aria-current={an ? "location" : undefined}
                  className={cn(
                    "block py-[6px] text-[14px] leading-[22px] transition-[transform,color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
                    an ? "translate-x-[18px] font-medium text-foreground" : "text-foreground/60 hover:text-foreground",
                  )}
                >
                  {e.titel}
                </a>
              </li>
            );
          })}
        </ol>
      </div>
      <ZiteTeilen url={teilenUrl} titel={teilenTitel} className="mt-6 px-[22px]" />
    </nav>
  );
};

/* Marken-Zeichen: Pfade aus Simple Icons (simpleicons.org, CC0), nicht nachgemalt. */
const PFAD_LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
const PFAD_WHATSAPP =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";
const PFAD_FACEBOOK =
  "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z";

const Marke = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-[17px] w-[17px]">
    <path d={d} />
  </svg>
);

const TEILEN_KNOPF = cn(
  "grid h-9 w-9 place-items-center rounded-full border text-foreground transition-colors hover:border-foreground",
  LINIE,
  KARTE,
);

/** „Beitrag teilen“: vier runde Knöpfe (36 px, weiß mit Rand): Link kopieren, LinkedIn, WhatsApp, Facebook. Kein X, kein „Folgen“. */
export const ZiteTeilen = ({ url, titel, className }: { url: string; titel: string; className?: string }) => {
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
  const ziel = encodeURIComponent(url);
  const ziele = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${ziel}`, d: PFAD_LINKEDIN },
    { name: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${titel} ${url}`)}`, d: PFAD_WHATSAPP },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${ziel}`, d: PFAD_FACEBOOK },
  ];
  return (
    <div data-vorlage="teilen" className={className} role="group" aria-label="Beitrag teilen">
      <p className="text-[14px] leading-[21px] text-foreground/65">Beitrag teilen</p>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={kopieren} aria-label="Link kopieren" title={kopiert ? "Link kopiert" : "Link kopieren"} className={TEILEN_KNOPF}>
          {kopiert ? <Check aria-hidden className="h-[17px] w-[17px]" /> : <Link2 aria-hidden className="h-[17px] w-[17px]" />}
        </button>
        {ziele.map((z) => (
          <a key={z.name} href={z.href} target="_blank" rel="noopener noreferrer" aria-label={`Auf ${z.name} teilen`} title={`Auf ${z.name} teilen`} className={TEILEN_KNOPF}>
            <Marke d={z.d} />
          </a>
        ))}
        <span className="sr-only" aria-live="polite">
          {kopiert ? "Link kopiert" : ""}
        </span>
      </div>
    </div>
  );
};

/** Teilen unter dem Beitrag am Handy (zite: nach den Fragen, zwischen zwei feinen Linien); ab 1024 px steht es links. */
export const ZiteTeilenUnten = ({ url, titel }: { url: string; titel: string }) => (
  <div className={cn("mt-10 border-y py-6 lg:hidden", LINIE)}>
    <ZiteTeilen url={url} titel={titel} />
  </div>
);

/* ------------------------------------------------------------------ */
/* Aufrufe (V16, V17, V25)                                             */
/* ------------------------------------------------------------------ */

const messen = (pathname: string, platz: string) => () => ereignis("blog_aufruf_klick", { fassung: "zite", beitrag: pathname, platz, ziel: TOP3_ZIEL });

/** Aufruf rechts (ab 1280 px, klebt): Bild oben, Titel, ein Satz, drei Häkchen-Zeilen, gelber Knopf 40 px. */
export const ZiteAufrufRechts = ({
  titel,
  satz,
  punkte,
  knopfText,
}: {
  titel: string;
  satz: string;
  punkte: { lead: string; text: string }[];
  knopfText: string;
}) => {
  const { pathname } = useLocation();
  return (
    <aside data-vorlage="zite-aufruf-rechts" className={cn("rounded-[12px] border p-5", LINIE, KARTE)}>
      <div aria-hidden className={cn("grid gap-1.5 rounded-[8px] p-2", KASTEN)}>
        {topDreiSeite().map((k) => (
          <div key={k.id} className="flex h-[42px] items-center justify-center rounded-[6px] bg-[hsl(var(--blog-karte))]">
            <AnbieterLogo name={k.name} domain={k.domain} gross />
          </div>
        ))}
      </div>
      <p className={cn(TITEL, "mt-4 text-[18px] leading-[24px] tracking-[-0.02em]")}>{titel}</p>
      <p className="mt-2 text-[14px] leading-[20px] text-foreground/65">{satz}</p>
      <ul className="mt-4 space-y-3">
        {punkte.map((p) => (
          <li key={p.lead} className="flex items-start gap-2 text-[14px] leading-[20px] text-foreground">
            <Check aria-hidden strokeWidth={3} className="mt-[3px] h-3.5 w-3.5 shrink-0" />
            <span>
              <strong className="font-semibold">{p.lead}:</strong> {p.text}
            </span>
          </li>
        ))}
      </ul>
      <Link
        to={TOP3_ZIEL}
        onClick={messen(pathname, "rechts")}
        data-aufruf-fassung="zite"
        data-aufruf-platz="rechts"
        className={cn("mt-5 flex h-10 items-center justify-center rounded-full px-4 text-[14px] font-medium transition-colors", GELB)}
      >
        {knopfText}
      </Link>
    </aside>
  );
};

/** Aufruf im Text, einmal nach dem Fazit (zite: H3 „Ready to try Zite?“, ein kurzer Absatz, fetter unterstrichener Link). Kein Kasten. */
export const ZiteAufrufImText = ({ titel, text, linkText, H3 }: { titel: string; text: string; linkText: string; H3: (p: { children: ReactNode }) => ReactNode }) => {
  const { pathname } = useLocation();
  return (
    <div data-vorlage="zite-aufruf-text">
      <H3>{titel}</H3>
      <p className="text-[18px] leading-[30px] text-[hsl(var(--blog-text))]">{text}</p>
      <p className="mt-5 text-[18px] leading-[30px]">
        <Link
          to={TOP3_ZIEL}
          onClick={messen(pathname, "text")}
          data-aufruf-fassung="zite"
          data-aufruf-platz="text"
          className="font-bold text-foreground underline underline-offset-[3px]"
        >
          {linkText}
        </Link>
      </p>
    </div>
  );
};

/**
 * Schluss-Block ganz unten (der einzige Zusatz, den zite nicht hat; Elias SEO99-16 lobte „Alle Depots für Muslime vergleichen“). Es ist der
 * blaue SchlussAufruf ohne eigene Kacheln; die drei schwebenden Logos kommen hier aus topDreiSeite(), also dieselben drei wie in der Karte
 * rechts und auf der Top-3-Seite (Prüfer Versus Fund 2), nie aus der Rangfolge des Depot-Vergleichs.
 */
export const ZiteSchluss = (p: { oberzeile?: string; titel: ReactNode; satz?: string; knopfText: string; ziel: string }) => {
  const lagen: CSSProperties[] = [
    { left: "5%", top: "16%", width: 170, height: 84, transform: "rotate(-5deg)" },
    { right: "6%", top: "22%", width: 180, height: 84, transform: "rotate(4deg)" },
    { left: "10%", bottom: "14%", width: 160, height: 80, transform: "rotate(3deg)" },
  ];
  return (
    <div data-vorlage="zite-schluss" className="relative">
      <SchlussAufruf {...p} kacheln={false} />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[5] hidden overflow-hidden lg:block">
        {topDreiSeite().map((k, i) => (
          <div
            key={k.id}
            data-vorlage="schluss-logo"
            className="absolute grid place-items-center overflow-hidden rounded-[14px] bg-white shadow-[0_14px_34px_rgb(0_0_0/.2)]"
            style={lagen[i]}
          >
            <AnbieterLogo name={k.name} domain={k.domain} gross />
          </div>
        ))}
        <span className="absolute left-[21%] top-[12%] h-3 w-3 bg-[hsl(var(--blog-akzent))]" />
        <span className="absolute bottom-[18%] right-[4%] h-3 w-3 bg-[hsl(var(--blog-akzent))]" />
        <span className="absolute right-[24%] top-[10%] h-3 w-3 bg-[hsl(var(--blog-akzent))]" />
      </div>
    </div>
  );
};

/** Schwebende Pille unten mittig am Handy (zite: „Try Zite for free“, dunkel; bei uns gelb mit dunkler Schrift, Elias SEO99-16). */
export const ZiteHandyPille = ({ text }: { text: string }) => {
  const { pathname } = useLocation();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[calc(16px+env(safe-area-inset-bottom,0px))] xl:hidden">
      <Link
        to={TOP3_ZIEL}
        onClick={messen(pathname, "pille")}
        data-vorlage="zite-handy-pille"
        data-aufruf-fassung="zite"
        data-aufruf-platz="pille"
        className={cn("pointer-events-auto inline-flex h-11 items-center rounded-full px-5 text-[15px] font-medium shadow-[0_6px_18px_rgb(0_0_0/.18)] transition-colors", GELB)}
      >
        {text}
      </Link>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Text: Link, Bild, Tabelle (V9, V10, V13)                            */
/* ------------------------------------------------------------------ */

/**
 * Link im Text, schwarz unterstrichen (zite: alle Textlinks gleich). Partnerlinks: rel sponsored, Sternchen im Text und gleich dahinter das
 * kleine Wort „Werbung“ (Pflicht neben jedem Partnerlink).
 */
export const ZiteLink = ({ href, partner, children }: { href: string; partner?: boolean; children: ReactNode }) =>
  partner ? (
    <>
      <a href={href} rel="sponsored nofollow" className="text-foreground underline underline-offset-[3px]">
        {children}
      </a>
      <span data-vorlage="werbung" className="ml-1 align-middle font-mono text-[11px] uppercase leading-none tracking-[0.14em] text-muted-foreground">
        Werbung
      </span>
    </>
  ) : (
    <Link to={href} className="text-foreground underline underline-offset-[3px]">
      {children}
    </Link>
  );

/** Foto der Startseite unter der H3 wie zite: Ecken rund, kein Rahmen, keine Unterzeile. */
export const ZiteBild = ({ src, alt, breite, hoehe }: { src: string; alt: string; breite: number; hoehe: number }) => (
  <img src={src} alt={alt} width={breite} height={hoehe} loading="lazy" className="my-5 block h-auto w-full rounded-[12px]" />
);

/**
 * Tabelle wie zite: weiße Karte, runde Ecken, feine Linien auch zwischen den Spalten, Kopfzeile getönt mit fetten Namen, erste Spalte normal.
 * Am Handy wischt die Tabelle seitlich (wie zite): Tabelle mindestens 560 px breit, Datenzellen mindestens 136 px.
 */
export const ZiteTabelle = ({
  beschriftung,
  spalten,
  zeilen,
}: {
  beschriftung: string;
  spalten: string[];
  zeilen: { schluessel: string; merkmal: ReactNode; werte: ReactNode[] }[];
}) => {
  const zelle = cn("border-b border-r px-1.5 py-2.5 text-left align-top text-[14px] leading-[20px] md:px-4 md:py-3 md:text-[16px] md:leading-[21px]", LINIE);
  return (
    <figure data-vorlage="ruhige-tabelle" className="my-6 overflow-x-auto rounded-[10px] border [-webkit-overflow-scrolling:touch]" style={{ borderColor: "hsl(var(--blog-linie))" }}>
      <table aria-label={beschriftung} className={cn("w-full min-w-[560px] border-separate border-spacing-0 text-[hsl(var(--blog-text))] md:min-w-0", KARTE)}>
        <thead>
          <tr>
            <th scope="col" className={cn(zelle, KASTEN, "w-[88px] min-w-[88px] md:w-[25%]")}>
              <span className="sr-only">Merkmal</span>
            </th>
            {spalten.map((s) => (
              <th key={s} scope="col" className={cn(zelle, KASTEN, "font-bold text-foreground last:border-r-0")}>
                {s}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {zeilen.map((z, i) => {
            const letzte = i === zeilen.length - 1;
            return (
              <tr key={z.schluessel}>
                <th scope="row" className={cn(zelle, "font-normal text-[hsl(var(--blog-text))]", letzte && "border-b-0")}>
                  {z.merkmal}
                </th>
                {z.werte.map((w, j) => (
                  <td key={spalten[j] ?? j} className={cn(zelle, "min-w-[136px] last:border-r-0 md:min-w-0", letzte && "border-b-0")}>
                    {w}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </figure>
  );
};
