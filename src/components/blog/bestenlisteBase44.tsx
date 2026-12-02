import { cloneElement, isValidElement, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Check, Link2 } from "lucide-react";
import eliasPortrait from "@/assets/elias-autor.webp";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { TOP3_ZIEL } from "@/config/top3Ziel";
import { SITE } from "@/components/blog/bausteine";
import { Fliesstext, blauMitKorn, topDreiSeite, type Frage } from "@/components/blog/bausteine2";
import { ereignis } from "@/lib/messung";
import { cn } from "@/lib/utils";

/**
 * Bausteine für die Bestenliste, eins zu eins nach base44.com/guides/best-ai-website-builders (Prüfliste B1 bis B24 in
 * ~/.claude/handoffs/seo100-setup/pruefliste-bestenliste-base44.md). Elias SEO99-18: „Entweder machst du die da nach dem Beispiel
 * oder gar nicht. Mach keine eigenen Sachen.“ Was Base44 an einer Stelle nicht hat, hat dieser Beitrag dort nicht.
 *
 * Alles hier nutzt nur die G1-Variablen `--blog-*` aus index.css und Inter 600 (`.font-grotesk`). `bausteine2.tsx` bleibt unverändert;
 * von dort kommen nur Fließtext, Körnung, die Top-3-Daten und die Tabelle.
 */

const GRUND = "bg-[hsl(var(--blog-grund))]";
const KARTE = "bg-[hsl(var(--blog-karte))]";
const LINIE = "border-[hsl(var(--blog-linie))]";
/** Grau der Inhaltsspalte (Base44 #E5E2DC): `--blog-marke`, ein warmes Grau. */
const SPALTE = "bg-[hsl(var(--blog-marke))]";
const GROTESK = "font-grotesk font-semibold text-foreground";

/** Gelber Knopf (B24, Elias SEO99-16: „Knopf gelb statt schwarz“, später: Aufrufe am Handy größer): 52 px hoch, Schrift 17 px, ganze Breite, dunkle Schrift auf Gelb. */
const KNOPF_GELB =
  "group flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[8px] bg-[hsl(var(--spark))] px-5 py-2 text-center text-[17px] font-semibold leading-[22px] text-[hsl(var(--spark-foreground))] transition-colors hover:bg-[hsl(var(--spark-hover))]";

/** Etikett „Werbung“ an jedem Aufruf, der zu den Partnerangeboten führt (Pflicht). `hell` für blauen Grund. */
export const WerbungEtikett = ({ hell = false, className }: { hell?: boolean; className?: string }) => (
  <span
    data-etikett="werbung"
    className={cn(
      "inline-block rounded-[3px] border px-1.5 py-[1px] align-middle font-mono text-[11px] font-medium uppercase leading-4 tracking-[0.14em]",
      hell ? "border-white/60 text-white" : "border-foreground/40 text-foreground/80",
      className,
    )}
  >
    Werbung
  </span>
);

/**
 * Fragen für das FAQ-Schema ohne das Etikett „Werbung“: Es steht im sichtbaren Text hinter jedem Satz mit Partnerlink, gehört aber nicht
 * in die Antwort, die Suchmaschinen aus dem Schema lesen.
 */
const ohneEtikett = (k: ReactNode): ReactNode => {
  if (Array.isArray(k)) return k.map(ohneEtikett);
  if (isValidElement(k)) {
    if (k.type === WerbungEtikett) return null;
    const kinder = (k.props as { children?: ReactNode }).children;
    return kinder === undefined ? k : cloneElement(k, undefined, ohneEtikett(kinder));
  }
  return k;
};
export const fragenOhneEtikett = (fragen: Frage[]): Frage[] => fragen.map((f) => ({ ...f, antwort: ohneEtikett(f.antwort) }));

type Messpunkt = { fassung: string; platz: string };

/** Ein Logo im Aufruf-Block und im Schluss: Kennung, Name und Domain des Anbieters (Logo über `AnbieterLogo`). */
export type AufrufLogo = { id: string; name: string; domain?: string };

/** Standard für Block und Schluss: dieselben drei wie auf der Top-3-Seite (TOP3_ZIEL), in deren Reihenfolge. Ein Beitrag mit anderem Ziel übergibt `logos`. */
const standardLogos = (): AufrufLogo[] => topDreiSeite().map(({ id, name, domain }) => ({ id, name, domain }));

/** Interner Link mit Klick-Messung, dieselbe Funktion und derselbe Ereignisname wie die Aufrufe in bausteine2.tsx. */
const AufrufLink = ({ ziel, mess, className, children }: { ziel: string; mess: Messpunkt; className?: string; children: ReactNode }) => {
  const { pathname } = useLocation();
  return (
    <Link
      to={ziel}
      className={className}
      data-aufruf-fassung={mess.fassung}
      data-aufruf-platz={mess.platz}
      onClick={() => ereignis("blog_aufruf_klick", { fassung: mess.fassung, beitrag: pathname, platz: mess.platz, ziel })}
    >
      {children}
    </Link>
  );
};

/* ------------------------------------------------------------------ */
/* Kopf (B1 bis B7)                                                    */
/* ------------------------------------------------------------------ */

/* Marken-Zeichen aus simple-icons (simpleicons.org, CC0), 24 × 24, so wie sie dort liegen. */
const LINKEDIN_PFAD =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";
const WHATSAPP_PFAD =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

const MarkenZeichen = ({ pfad }: { pfad: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-5 w-5">
    <path d={pfad} />
  </svg>
);

/** „Teilen“ 14 px, drei Zeichen 20 × 20 ohne Rahmen, Abstand 16 px: LinkedIn, WhatsApp, Link kopieren (B5). Kein X, kein „Folgen“. */
const Base44Teilen = ({ url, titel }: { url: string; titel: string }) => {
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
  const zeichen = "text-foreground transition-colors hover:text-primary";
  return (
    <div data-vorlage="teilen" role="group" aria-label="Beitrag teilen" className="mt-6 flex items-center gap-4 lg:mt-[34px]">
      <span className="text-[14px] leading-5 text-foreground">Teilen</span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Auf LinkedIn teilen"
        title="Auf LinkedIn teilen"
        className={zeichen}
      >
        <MarkenZeichen pfad={LINKEDIN_PFAD} />
      </a>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${titel} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Auf WhatsApp teilen"
        title="Auf WhatsApp teilen"
        className={zeichen}
      >
        <MarkenZeichen pfad={WHATSAPP_PFAD} />
      </a>
      <button type="button" onClick={kopieren} aria-label="Link kopieren" title={kopiert ? "Link kopiert" : "Link kopieren"} className={zeichen}>
        {kopiert ? <Check aria-hidden className="h-5 w-5" /> : <Link2 aria-hidden className="h-5 w-5" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {kopiert ? "Link kopiert" : ""}
      </span>
    </div>
  );
};

export type Datum = { text: string; iso: string };

/**
 * Kopf wie Base44 (Fotos base44-best-kopf-1440 und -390): Pfad „Blog / Titel“ klein, keine Rubrik-Pille, der Titel links in Inter 600,
 * darunter Autor mit Foto, „Veröffentlicht … ▪ Aktualisiert …“ und „Teilen“; rechts das Titelbild bis zum Rand des Rahmens (Luft rechts).
 * Der erste Bildschirm hat keinen Absatz: die Linie liegt bei max(788 px, Fensterhöhe − 80 px), höchstens 900, so wie in Runde 3
 * gemessen. Am Handy stehen Titel, Autor, Teilen und dann das Bild über die volle Breite (Teilen ÜBER dem Bild).
 */
export const Base44Kopf = ({
  titel,
  bild,
  veroeffentlicht,
  aktualisiert,
  url,
  autorName = "Elias El-Gendy",
}: {
  titel: string;
  bild: ReactNode;
  veroeffentlicht: Datum;
  aktualisiert: Datum;
  /** Adresse zum Teilen; ohne Angabe die der aktuellen Seite. */
  url?: string;
  autorName?: string;
}) => {
  const { pathname } = useLocation();
  const teilenUrl = url ?? `${SITE}${pathname}`;
  return (
    <header
      data-vorlage="beitragskopf"
      data-variante="base44"
      className={cn("pb-0 lg:border-b lg:pb-20 lg:min-h-[clamp(649px,calc(100svh-219px),761px)]", LINIE)}
    >
      <nav aria-label="Brotkrumen" className="text-[15px] leading-6 tracking-[0.01em] text-foreground">
        <Link to="/blog" className="text-foreground/60 hover:text-foreground hover:underline">
          Blog
        </Link>
        <span aria-hidden className="text-foreground/50">
          {" / "}
        </span>
        <span aria-current="page">{titel}</span>
      </nav>
      <div className="mt-8 lg:mt-[123px] lg:grid lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-x-12">
        <div className="lg:pt-2">
          <h1
            className={cn(
              GROTESK,
              "tracking-[-0.045em] [text-wrap:balance] text-[32px] leading-[38px] lg:text-[42px] lg:leading-[48px] xl:text-[50px] xl:leading-[57px]",
            )}
          >
            {titel}
          </h1>
          <div data-vorlage="autorzeile" className="mt-6 flex items-center gap-3.5 lg:mt-11">
            <img src={eliasPortrait} alt={autorName} width={50} height={50} className="h-[42px] w-[42px] rounded-[4px] object-cover md:h-[50px] md:w-[50px]" />
            <div>
              <p className="text-[17px] font-medium leading-[22px] text-foreground md:text-[18px]">{autorName}</p>
              <p className="text-[14px] leading-[22px] text-foreground/75 md:text-[15px]">
                Veröffentlicht <time dateTime={veroeffentlicht.iso}>{veroeffentlicht.text}</time>
                <span aria-hidden className="mx-2 inline-block h-1 w-1 translate-y-[-3px] bg-foreground" />
                Aktualisiert <time dateTime={aktualisiert.iso}>{aktualisiert.text}</time>
              </p>
            </div>
          </div>
          <Base44Teilen url={teilenUrl} titel={titel} />
        </div>
        <div className="-mx-4 mt-6 md:mx-0 lg:mt-0 lg:self-start">{bild}</div>
      </div>
    </header>
  );
};

/* ------------------------------------------------------------------ */
/* Titelbild (B6)                                                      */
/* ------------------------------------------------------------------ */

/**
 * Titelbild wie bei Base44 (Foto base44-best-kopf-1440): eine Illustration ohne Wörter und ohne Zahl. Raster aus Punkten und Linien auf
 * heller Fläche, in der Mitte ein großes farbiges Quadrat mit dem Marken-Zeichen, kleine schwarze Eckmarken am Quadrat. Farben nur aus
 * den G1-Variablen (`--primary`, `--blog-dunkel`), das Zeichen ist das finanzmuslim-Zeichen aus public/icon-512.png (weißes F auf Blau),
 * als Vektor nachgezeichnet. Seitenverhältnis 705 : 421 wie `TitelbildBlau`.
 */
export const Base44Titelbild = ({ alt }: { alt: string }) => {
  const blau = "hsl(var(--primary))";
  const dunkel = "hsl(var(--blog-dunkel))";
  const hell = "hsl(var(--primary) / 0.2)";
  const punktLinks = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) punktLinks.push([22 + c * 16, 292 + r * 14]);
  const kreise = [
    [598, 70, 2.4], [622, 52, 2], [640, 96, 2.6], [662, 64, 2.2], [676, 112, 2], [608, 126, 2.2], [650, 150, 2.6], [688, 140, 2],
    [630, 190, 2.2], [668, 176, 2.4], [596, 168, 2], [684, 210, 2.2], [614, 230, 2.4], [656, 244, 2], [676, 276, 2.2], [640, 296, 2.4],
  ];
  const kleine = [
    [366, 40], [384, 22], [420, 12], [500, 30], [524, 50], [140, 160], [96, 214], [560, 262], [498, 330], [530, 392], [38, 396], [330, 392],
  ];
  return (
    <svg
      role="img"
      aria-label={alt}
      viewBox="0 0 705 421"
      preserveAspectRatio="xMidYMid slice"
      className="block aspect-[705/421] w-full"
      data-vorlage="titelbild-illustration"
      style={{ background: hell }}
    >
      <defs>
        <pattern id="b44-punkte" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" style={{ fill: dunkel, opacity: 0.55 }} />
        </pattern>
        <pattern id="b44-gitter" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0H0V14" fill="none" style={{ stroke: dunkel, opacity: 0.32 }} strokeWidth="0.7" />
        </pattern>
        <pattern id="b44-streifen" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="1.4" height="3" style={{ fill: dunkel, opacity: 0.62 }} />
        </pattern>
        <clipPath id="b44-bogen">
          <path d="M20 421V300C20 262 46 240 86 240H172C196 240 214 252 214 276V292H168C150 292 142 302 142 318V421Z" />
        </clipPath>
      </defs>

      {/* Raster und Linien */}
      <rect x="326" y="4" width="132" height="44" fill="url(#b44-gitter)" />
      <rect x="326" y="4" width="132" height="44" fill="none" style={{ stroke: dunkel, opacity: 0.4 }} strokeWidth="0.8" />
      <rect x="2" y="4" width="96" height="30" fill="url(#b44-punkte)" />
      <rect x="520" y="330" width="120" height="60" fill="url(#b44-gitter)" />
      <rect x="248" y="332" width="200" height="72" fill="url(#b44-gitter)" opacity="0.7" />
      <rect x="470" y="170" width="70" height="86" fill="url(#b44-punkte)" />
      <rect x="22" y="104" width="100" height="40" fill="url(#b44-gitter)" opacity="0.55" />
      {punktLinks.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" style={{ fill: dunkel, opacity: 0.7 }} />
      ))}
      {kreise.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="none" style={{ stroke: dunkel, opacity: 0.6 }} strokeWidth="0.9" />
      ))}
      {kleine.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 3} ${y}H${x + 3}M${x} ${y - 3}V${y + 3}`} style={{ stroke: dunkel, opacity: 0.6 }} strokeWidth="0.9" />
      ))}
      <path d="M520 330C560 342 604 372 640 410" fill="none" style={{ stroke: dunkel, opacity: 0.7 }} strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="626" cy="396" r="3" style={{ fill: dunkel }} />
      <rect x="18" y="50" width="6" height="6" style={{ fill: dunkel }} />
      <g clipPath="url(#b44-bogen)">
        <rect x="0" y="230" width="230" height="200" fill="url(#b44-streifen)" />
      </g>

      {/* Quadrat mit dem finanzmuslim-Zeichen */}
      <rect x="243" y="103" width="215" height="215" style={{ fill: blau }} />
      <g transform="translate(243 103) scale(0.4199)" style={{ fill: "#fff" }}>
        <path d="M185 138H341V188H239V233H321V283H239V374H185Z" />
      </g>
      {[
        [243, 103],
        [458, 103],
        [243, 318],
        [458, 318],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" style={{ fill: dunkel }} />
      ))}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Rahmen (B20)                                                        */
/* ------------------------------------------------------------------ */

/**
 * Seitenrahmen: heller Grund (`--blog-grund`), Rahmen 1160 px, links ab xl die Inhaltsspalte 293 px, 107 px Lücke, rechts die
 * Textspalte 760 px (Figtree 18/30 über `Fliesstext`). Der Schluss-Aufruf steht über die ganze Breite, danach der kurze Hinweis `fuss`.
 */
export const Base44Seite = ({ kopf, inhalt, schluss, fuss, children }: { kopf: ReactNode; inhalt?: ReactNode; schluss?: ReactNode; fuss?: ReactNode; children: ReactNode }) => (
  <div data-vorlage="beitragsrahmen" className={cn("overflow-x-clip", GRUND)}>
    <div className="container px-4 pt-8 md:px-6 md:pt-11 lg:pt-[71px]">
      <div className="mx-auto max-w-[1160px]">
        {kopf}
        <div className="mt-8 flex flex-col xl:mt-20 xl:grid xl:grid-cols-[293px_minmax(0,760px)] xl:gap-x-[107px]">
          {inhalt && <div className="hidden xl:block">{inhalt}</div>}
          <div data-vorlage="beitragstext" className="mx-auto w-full min-w-0 max-w-[760px] xl:mx-0">
            {children}
          </div>
        </div>
      </div>
    </div>
    {schluss && <div className="mt-24">{schluss}</div>}
    {fuss && (
      <div className="container px-4 pb-16 pt-8 md:px-6 md:pb-24">
        <div className="mx-auto max-w-[1160px]">{fuss}</div>
      </div>
    )}
  </div>
);

/* ------------------------------------------------------------------ */
/* Inhalt links (B17, B18, B19)                                        */
/* ------------------------------------------------------------------ */

export type InhaltEintrag = { id: string; titel: string; tief?: boolean };

/** Die letzte Überschrift, deren Oberkante über 40 % der Fensterhöhe liegt (wie bei Base44: der Streifen bei 20 bis 30 %). */
const useAktiv = (ids: string[]) => {
  const [aktiv, setAktiv] = useState<string | null>(null);
  useEffect(() => {
    let raf = 0;
    const messen = () => {
      raf = 0;
      const linie = window.innerHeight * 0.4;
      let treffer: string | null = null;
      let hoechste = -Infinity;
      for (const id of ids) {
        const oben = document.getElementById(id)?.getBoundingClientRect().top;
        if (oben !== undefined && oben <= linie && oben > hoechste) {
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

/** Höhe der kleinen Karte unter dem Verzeichnis samt Abstand (gemessen bei 1440 px Breite), für die Frage, ob beides ins Fenster passt. */
const KARTE_HOEHE = 204;

/** Wahr, sobald der Leser über der Mitte der Textspalte ist (ab dann zeigt die Spalte links die kleine Karte, „weit unten“). */
const useWeitUnten = (anteil: number) => {
  const [unten, setUnten] = useState(false);
  useEffect(() => {
    let raf = 0;
    const messen = () => {
      raf = 0;
      const el = document.querySelector('[data-vorlage="beitragstext"]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      setUnten(r.height > 0 && (window.innerHeight * 0.4 - r.top) / r.height >= anteil);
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
  }, [anteil]);
  return unten;
};

/**
 * Inhaltsverzeichnis wie Base44 (Foto base44-best-einstieg-1440): graue Spalte 293 px, „Inhalt“ klein, vor jedem Eintrag ein kurzer
 * Strich, die aktuelle Stelle trägt einen längeren Gold-Strich und dunkle Schrift, alle H2 und H3 stehen drin (H3 eingerückt). Kein
 * Ring, keine Lesezeit. Darunter erscheint erst weit unten im Beitrag die kleine Karte mit dem Aufruf, aber nur, wenn Verzeichnis und Karte
 * zusammen ins Fenster passen; das Verzeichnis wird nie abgeschnitten. Am Handy fehlt die Spalte ganz (Base44 auch). Gehört in `inhalt` von `Base44Seite`.
 */
export const Base44Inhalt = ({
  eintraege,
  karte,
}: {
  eintraege: InhaltEintrag[];
  karte: { titel: string; knopfText: string; ziel?: string };
}) => {
  const ids = useMemo(() => eintraege.map((e) => e.id), [eintraege]);
  const aktiv = useAktiv(ids);
  const unten = useWeitUnten(0.55);
  const seite = useRef<HTMLElement>(null);
  const [passt, setPasst] = useState(true);
  /*
   * Das Verzeichnis wird nie abgeschnitten: keine feste Höhe, kein Scrollen im Kasten. Die Spalte klebt (sticky) nur, solange das ganze
   * Verzeichnis samt kleiner Karte ins Fenster passt (Abstand oben 100 px, unten 16 px); sonst scrollt sie mit dem Text, und die Karte
   * erscheint gar nicht erst, weil sie außerhalb des Bildes läge. Gemessen wird nur das Verzeichnis plus feste Kartenhöhe, damit die
   * Karte selbst das Ergebnis nicht kippt.
   */
  useEffect(() => {
    const messen = () => {
      const kasten = seite.current?.querySelector<HTMLElement>('[data-vorlage="toc-kasten"]');
      if (!kasten) return;
      setPasst(kasten.offsetHeight + KARTE_HOEHE + 100 + 16 <= window.innerHeight);
    };
    messen();
    window.addEventListener("resize", messen);
    return () => window.removeEventListener("resize", messen);
  }, [eintraege]);

  return (
    <aside ref={seite} aria-label="Inhaltsverzeichnis" data-vorlage="inhalt" className={cn(passt && "sticky top-[100px]")}>
      <div className={cn("rounded-[4px] px-[22px] pb-3 pt-5", SPALTE)} data-vorlage="toc-kasten">
        <p className="mb-2.5 text-[14px] leading-5 text-foreground/70">Inhalt</p>
        <ol>
          {eintraege.map((e) => {
            const an = aktiv === e.id;
            return (
              <li key={e.id} className={cn(e.tief && "pl-[22px]")}>
                <a
                  href={`#${e.id}`}
                  aria-current={an ? "location" : undefined}
                  className={cn("flex items-start gap-3 py-[3px] text-[15px] leading-[19px] transition-colors", an ? "text-foreground" : "text-foreground/60 hover:text-foreground")}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mt-[9px] h-[2px] shrink-0 transition-[width,background-color] duration-200 motion-reduce:transition-none",
                      an ? "w-[22px] bg-[hsl(var(--blog-akzent))]" : "w-[14px] bg-foreground/30",
                    )}
                  />
                  <span className="min-w-0">{e.titel}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
      {unten && passt && (
        <div data-vorlage="inhalt-karte" className="mt-4 rounded-[4px] px-[22px] pb-5 pt-5 text-white" style={blauMitKorn()}>
          <WerbungEtikett hell className="mb-2" />
          <p className="font-grotesk text-[22px] font-semibold leading-[26px] tracking-[-0.03em]">{karte.titel}</p>
          <AufrufLink ziel={karte.ziel ?? TOP3_ZIEL} mess={{ fassung: "b44-karte", platz: "leiste" }} className={cn(KNOPF_GELB, "mt-4")}>
            {karte.knopfText}
          </AufrufLink>
        </div>
      )}
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* Aufruf im Text (B9, B24)                                            */
/* ------------------------------------------------------------------ */

/**
 * Der eine Block im Text, Fassung C3 (Elias SEO99-16: „Die Top 3 Depots für Muslime aus 70 gut“): weiße Karte mit dunklem Rand für
 * starken Kontrast, Titel, die drei Logos der Top-3-Seite, gelber Knopf. Keine Oberzeile und kein Satz dazu, wie bei Base44. Führt auf
 * die Top-3-Seite (TOP3_ZIEL). Höchstens 640 px breit, 70 px Luft darüber und darunter.
 */
export const Base44Aufruf = ({
  titel,
  knopfText,
  ziel = TOP3_ZIEL,
  stelle = "text-25",
  logos,
}: {
  titel: string;
  knopfText: string;
  ziel?: string;
  stelle?: string;
  /** Die drei Logos im Block; ohne Angabe die Top 3 der Top-3-Seite. Wer ein anderes `ziel` hat, übergibt die Anbieter, die dort vorn stehen. */
  logos?: AufrufLogo[];
}) => {
  const drei = logos ?? standardLogos();
  return (
    <aside
      data-vorlage="aufruf-block"
      data-variante="c3"
      aria-label={titel}
      className={cn("my-[70px] max-w-[640px] rounded-[20px] border-2 border-[hsl(var(--blog-dunkel))] px-5 py-[30px] dark:border-foreground/70 md:px-[34px]", KARTE)}
    >
      <WerbungEtikett className="mb-3" />
      <p className="font-grotesk text-[30px] font-semibold leading-[36px] tracking-[-0.03em] text-foreground md:text-[34px] md:leading-[40px]">{titel}</p>
      <ol className="my-6 grid grid-cols-3 gap-2.5 md:gap-3.5">
        {drei.slice(0, 3).map((k, i) => (
          <li key={k.id} className="relative grid h-[72px] place-items-center rounded-[14px] border-2 border-border bg-background px-1.5 md:h-[96px] md:rounded-[16px] md:px-3">
            <b
              aria-hidden
              className={cn(
                "absolute -left-2 -top-3 grid h-[30px] w-[30px] place-items-center rounded-full text-[15px] font-black md:-left-2.5 md:-top-3.5 md:h-[34px] md:w-[34px] md:text-[17px]",
                i === 0 ? "bg-[hsl(var(--blog-akzent))] text-[hsl(var(--blog-akzent-text))]" : "bg-[hsl(var(--blog-dunkel))] text-white dark:bg-foreground dark:text-background",
              )}
            >
              {i + 1}
            </b>
            <span className="flex w-full min-w-0 justify-center">
              <AnbieterLogo name={k.name} domain={k.domain} gross />
            </span>
          </li>
        ))}
      </ol>
      <AufrufLink ziel={ziel} mess={{ fassung: "c3", platz: stelle }} className={KNOPF_GELB}>
        {knopfText}
        <ArrowRight aria-hidden strokeWidth={2.6} className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
      </AufrufLink>
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* Eintrag (B13 bis B15)                                               */
/* ------------------------------------------------------------------ */

export type EintragFoto = { src: string; alt: string; breite: number; hoehe: number };

/**
 * Ein Eintrag wie bei Base44: H3 „01. Name“, das Bildschirmfoto der Produktseite über die volle Textbreite mit runden Ecken (kein
 * Rahmen, keine Unterzeile), zwei Absätze, „Passt zu:“, „Das Wichtigste:“ mit drei bis vier Punkten, „Kosten:“. Die Kennung `id` steht
 * am `article` (Sprungziel der Liste, des Inhalts und des Schemas). Fehlt das Foto (`foto` ist null), bleibt die Stelle leer.
 */
export const Base44Eintrag = ({
  id,
  nummer,
  name,
  foto,
  absaetze,
  passtZu,
  punkte,
  kosten,
}: {
  id: string;
  nummer: number;
  name: string;
  foto: EintragFoto | null;
  absaetze: ReactNode[];
  passtZu: ReactNode;
  punkte: ReactNode[];
  kosten: ReactNode;
}) => (
  <article id={id} data-vorlage="eintrag" className="scroll-mt-24">
    <h3 className={cn(GROTESK, "mb-5 mt-12 scroll-mt-24 text-[22px] leading-[28px] tracking-[-0.03em] md:text-[24px] md:leading-[30px]")}>
      {String(nummer).padStart(2, "0")}. {name}
    </h3>
    {foto ? (
      <figure className="mb-6">
        <img src={foto.src} alt={foto.alt} width={foto.breite} height={foto.hoehe} loading="lazy" decoding="async" className="block aspect-video w-full rounded-[10px] object-cover object-top" />
      </figure>
    ) : (
      /* FOTO: <Anbieter-URL> (Stelle bleibt leer, bis das echte Foto da ist) */
      null
    )}
    <Fliesstext>
      {absaetze.map((a, i) => (
        <p key={i}>{a}</p>
      ))}
      <p>
        <strong>Passt zu:</strong> {passtZu}
      </p>
      <div>
        <p>
          <strong>Das Wichtigste:</strong>
        </p>
        <ul className="mt-2">
          {punkte.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>
      <p>
        <strong>Kosten:</strong> {kosten}
      </p>
    </Fliesstext>
  </article>
);

/* ------------------------------------------------------------------ */
/* Schluss (B23, B24)                                                  */
/* ------------------------------------------------------------------ */

/**
 * Schluss wie Base44 („Go ahead. Build it yourself.“, Fotos base44-best-schluss-1440 und -390): blaue Fläche über die ganze Breite
 * mit Körnung, der Titel groß und zentriert, eine Reihe Bilder (hier die drei Logos der Top 3, dieselben wie im Block), der Knopf in
 * Gelb. Am Handy ist die Fläche eine ganze Bildschirmhöhe (min-height 100svh), am Laptop rund 630 px. Keine Oberzeile, kein Satz.
 */
export const Base44Schluss = ({
  titel,
  knopfText,
  ziel,
  stelle = "schluss",
  logos,
}: {
  titel: string;
  knopfText: string;
  ziel: string;
  stelle?: string;
  /** Die drei Logos im Schluss; ohne Angabe die Top 3 der Top-3-Seite, also dieselben wie im Block. */
  logos?: AufrufLogo[];
}) => {
  const drei = (logos ?? standardLogos()).slice(0, 3);
  return (
    <aside
      data-vorlage="schluss-aufruf"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center text-white md:min-h-[630px] md:px-10 md:py-24"
      style={blauMitKorn()}
    >
      <WerbungEtikett hell className="mb-5" />
      <p className="mx-auto max-w-[980px] font-grotesk font-semibold leading-[1.02] tracking-[-0.045em] [text-wrap:balance]" style={{ fontSize: "clamp(34px, 4.4vw, 62px)" }}>
        {titel}
      </p>
      {drei.length > 0 && (
        <ol aria-hidden className="mt-10 grid w-full max-w-[520px] grid-cols-3 gap-2.5 md:gap-4">
          {drei.map((k) => (
            <li key={k.id} className="grid h-[72px] place-items-center overflow-hidden rounded-[10px] bg-white px-2 shadow-[0_14px_34px_rgb(0_0_0/.2)] md:h-[96px]">
              <AnbieterLogo name={k.name} domain={k.domain} gross />
            </li>
          ))}
        </ol>
      )}
      <AufrufLink
        ziel={ziel}
        mess={{ fassung: "s1", platz: stelle }}
        className={cn(KNOPF_GELB, "mt-10 max-w-[520px]")}
      >
        {knopfText}
        <ArrowRight aria-hidden strokeWidth={2.6} className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
      </AufrufLink>
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* Kleine Helfer                                                       */
/* ------------------------------------------------------------------ */

/** Nummerierte Liste der Namen unter der H2 „Die n besten …“ (B13), jeder Name springt zu seinem Eintrag. */
export const Base44Liste = ({ namen }: { namen: { id: string; text: string }[] }) => (
  <Fliesstext>
    <ol data-liste="nummeriert">
      {namen.map((n) => (
        <li key={n.id}>
          <a href={`#${n.id}`} className="font-semibold text-foreground hover:text-primary">
            {n.text}
          </a>
        </li>
      ))}
    </ol>
  </Fliesstext>
);
