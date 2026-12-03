import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Check, Link2 } from "lucide-react";
import eliasPortrait from "@/assets/elias-autor.webp";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { SITE } from "@/components/blog/bausteine";
import { Wordmark } from "@/components/Wordmark";
import { Fliesstext, NR_GOLD_KACHEL, NR_GRAU, NR_MARKE, blauMitKorn, topDrei } from "@/components/blog/bausteine2";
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

/**
 * Gelber Knopf (B24, Elias SEO99-16: „Knopf gelb statt schwarz“, später: Aufrufe am Handy größer). Runde 4 (Elias SEO102-02: „die Call to Actions … den Knopf
 * sozusagen hervorrufen“, A2): 60 px hoch, Schrift 18 px fett, ganze Breite, dunkle Schrift auf Gelb, dazu ein weißer Ring und ein kräftigerer Schatten,
 * damit der Knopf sich auf dem blauen Grund klar abhebt.
 */
const KNOPF_GELB =
  "group flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-[hsl(var(--spark))] px-6 py-3 text-center text-[18px] font-bold leading-[24px] [text-wrap:balance] text-[hsl(var(--spark-foreground))] shadow-[0_10px_24px_rgb(0_0_0/.30)] ring-2 ring-white/70 transition-colors hover:bg-[hsl(var(--spark-hover))]";

/**
 * Der eine Hinweis zu Partnerlinks, ganz unten direkt über „Häufige Fragen“ (Elias SEO101-01: „Ein Hinweis unten“, SEO100-09: „Dieses
 * Werbe-Label macht wenig Sinn“). Klein und grau, 14 px. Im Text tragen Partnerlinks nur das Sternchen und `rel="sponsored"`.
 */
export const PartnerHinweis = () => (
  <p data-vorlage="partner-hinweis" className="mt-12 text-[14px] leading-[22px] text-muted-foreground">
    * Links mit Sternchen sind Partnerlinks. Eröffnest du darüber ein Konto oder Depot, bekomme ich eine Provision, für dich ohne Mehrkosten.
  </p>
);

type Messpunkt = { fassung: string; platz: string };

/** Ein Logo im Aufruf-Block und im Schluss: Kennung, Name und Domain des Anbieters (Logo über `AnbieterLogo`). */
export type AufrufLogo = { id: string; name: string; domain?: string };

/**
 * Ziel aller Depot-Aufrufe mit Logos (Runde 3, Elias SEO100-09: „Warum hast du Flatex als Nummer eins? … S Broker ist jetzt die Nummer eins“):
 * der Depot-Vergleich, dort steht die Nummer 1 aus den Daten vorn. Die Top-3-Seite (/vorlagen/broker-vergleich) zeigt noch flatex vorn und
 * bleibt unberührt; folgt sie, ist die Umstellung diese eine Zeile (zurück auf TOP3_ZIEL aus @/config/top3Ziel).
 */
export const DEPOT_AUFRUF_ZIEL = "/vergleich/depot";

/** Standard für Block, Karte rechts und Schluss: die drei vorderen Depots des Depot-Vergleichs, in dessen Reihenfolge (nie von Hand). Ein Beitrag mit anderem Ziel übergibt `logos`. */
const standardLogos = (): AufrufLogo[] => topDrei().map(({ anbieter: { id, name, domain } }) => ({ id, name, domain }));

/**
 * Interner Link mit Klick-Messung, dieselbe Funktion und derselbe Ereignisname wie die Aufrufe in bausteine2.tsx. Mit `partner` ein Partnerlink (Runde 4, A4:
 * „Entdecke unsere Nr. 1“ führt direkt zum Anbieter der Nr. 1): normaler Link auf /out/<kurzname> mit rel sponsored und Sternchen am Knopftext, der Sprung
 * läuft über src/lib/partnerKlick.ts wie bei den Partnerlinks im Text.
 */
const AufrufLink = ({
  ziel,
  mess,
  className,
  children,
  partner,
}: {
  ziel: string;
  mess: Messpunkt;
  className?: string;
  children: ReactNode;
  partner?: boolean;
}) => {
  const { pathname } = useLocation();
  if (partner) {
    return (
      <a
        href={ziel}
        rel="sponsored nofollow"
        className={className}
        data-aufruf-fassung={mess.fassung}
        data-aufruf-platz={mess.platz}
        onClick={() => ereignis("blog_aufruf_klick", { fassung: mess.fassung, beitrag: pathname, platz: mess.platz, ziel })}
      >
        {children}
      </a>
    );
  }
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
 * Kopf wie Base44 (Fotos base44-best-kopf-1440 und -390), Runde 2 (Elias SEO100-06): Pfad „Blog / Titel“ klein, darunter die Rubrik-Pille
 * (bei Base44 „Website Creation“, bei uns das Thema), der Titel links in Inter 600, darunter gestapelt das Foto von Elias, „Elias El-Gendy“,
 * „Veröffentlicht … ▪ Aktualisiert …“ und „Teilen“; rechts das Titelbild (am Handy volle Breite unter „Teilen“).
 * Der erste Bildschirm hat keinen Absatz: die Linie liegt bei max(788 px, Fensterhöhe − 80 px), höchstens 900 (Runde 3 gemessen).
 */
export const Base44Kopf = ({
  titel,
  rubrik,
  bild,
  veroeffentlicht,
  aktualisiert,
  url,
  autorName = "Elias El-Gendy",
}: {
  titel: string;
  /** Rubrik-Pille über dem Titel: das Thema des Beitrags („Depot“, „Halal ETF“, „Girokonto“). */
  rubrik: string;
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
      <div className="mt-8 lg:mt-[84px] lg:grid lg:grid-cols-[minmax(0,610px)_minmax(0,1fr)] lg:gap-x-10">
        <div>
          <p data-vorlage="rubrik" className={cn("inline-block rounded-[3px] px-2.5 py-1 text-[15px] leading-5 text-foreground", SPALTE)}>
            {rubrik}
          </p>
          <h1
            className={cn(
              GROTESK,
              "mt-6 tracking-[-0.045em] [text-wrap:balance] text-[32px] leading-[38px] lg:text-[42px] lg:leading-[48px] xl:text-[50px] xl:leading-[57px]",
            )}
          >
            {titel}
          </h1>
          <div data-vorlage="autorzeile" className="mt-8 lg:mt-11">
            <img src={eliasPortrait} alt={autorName} width={52} height={52} className="h-[44px] w-[44px] rounded-[4px] object-cover md:h-[52px] md:w-[52px]" />
            <p className="mt-3 text-[18px] font-medium leading-[24px] text-foreground md:text-[19px]">{autorName}</p>
            <p className="mt-0.5 text-[14px] leading-[22px] text-foreground/75 md:text-[15px]">
              Veröffentlicht <time dateTime={veroeffentlicht.iso}>{veroeffentlicht.text}</time>
              <span aria-hidden className="mx-2 inline-block h-1 w-1 translate-y-[-3px] bg-foreground" />
              Aktualisiert <time dateTime={aktualisiert.iso}>{aktualisiert.text}</time>
            </p>
          </div>
          <Base44Teilen url={teilenUrl} titel={titel} />
        </div>
        <div className="-mx-4 mt-6 md:mx-0 lg:ml-auto lg:mt-[54px] lg:w-full lg:max-w-[704px] lg:self-start">{bild}</div>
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

/**
 * Titelbild mit den Logos der Anbieter (Runde 4, H1, Elias SEO102-02: „ein Screenshot bei Halal ETFs am besten, wo du irgendwie alle Anbieter hast. Also sehr
 * simpler Style … Mit blauem Hintergrund und dann irgendwie die ganzen Logos drin. 8 Halal ETFs … Der Kopf wie im Base44 Style. Und dann einfach das
 * Finanzmuslim Logo“): blauer Grund in der Hauptfarbe wie die Aufrufe, oben links das finanzmuslim-Logo (die Wortmarke der Kopfleiste), in der Mitte die
 * Zahl mit „Halal ETFs“, unten eine Reihe weißer Kacheln mit den Logos der Anbieter. Welche Anbieter und welche Zahl, entscheidet der Beitrag aus seiner Liste.
 * Seitenverhältnis 705 : 421 wie das Bild im Kopf, kein Podest, keine Rangfolge.
 */
export const Base44TitelbildLogos = ({
  zahl,
  bezeichnung,
  logos,
  alt,
}: {
  zahl: number;
  bezeichnung: string;
  logos: { name: string; src: string }[];
  alt: string;
}) => (
  <div
    role="img"
    aria-label={alt}
    data-vorlage="titelbild-logos"
    className="relative flex aspect-[705/421] w-full flex-col justify-between overflow-hidden px-5 py-5 text-white md:px-10 md:py-9"
    style={blauMitKorn()}
  >
    <Wordmark inverted className="text-[20px] md:text-[28px]" />
    <p aria-hidden className="font-grotesk font-semibold leading-none tracking-[-0.045em] text-[44px] md:text-[84px]">
      <span data-vorlage="titelbild-zahl">{zahl}</span> {bezeichnung}
    </p>
    <ul aria-hidden className="flex flex-wrap gap-2.5 md:gap-4">
      {logos.map((l) => (
        <li key={l.name} className="grid h-[48px] w-[48px] place-items-center rounded-[10px] bg-white shadow-[0_10px_26px_rgb(0_0_0/.2)] md:h-[84px] md:w-[84px] md:rounded-[14px]">
          <img src={l.src} alt="" width={64} height={64} loading="eager" decoding="async" className="h-[34px] w-[34px] object-contain md:h-[60px] md:w-[60px]" />
        </li>
      ))}
    </ul>
  </div>
);

/* ------------------------------------------------------------------ */
/* Rahmen (B20), Raster nach zite (Elias SEO100-06)                    */
/* ------------------------------------------------------------------ */

/**
 * Seitenrahmen: heller Grund (`--blog-grund`), Rahmen 1360 px. Ab xl (Elias SEO100-06: „Mitte weiß, Inhalt links auch weiß, Call to
 * Action rechts blau“, von zite übernommen, sonst alles Base44) drei Spalten: links die weiße Karte `inhalt`, in der Mitte der Text in einer
 * weißen Karte (Figtree 18/30 über `Fliesstext`), rechts die klebende blaue Karte `rechts`. Darunter und am Handy steht der Text ohne Karte.
 * Der Schluss-Aufruf steht über die ganze Breite, danach der kurze Hinweis `fuss`.
 */
export const Base44Seite = ({
  kopf,
  inhalt,
  rechts,
  schluss,
  fuss,
  children,
}: {
  kopf: ReactNode;
  inhalt?: ReactNode;
  rechts?: ReactNode;
  schluss?: ReactNode;
  fuss?: ReactNode;
  children: ReactNode;
}) => (
  <div data-vorlage="beitragsrahmen" className={cn("overflow-x-clip", GRUND)}>
    <div className="container px-4 pt-8 md:px-6 md:pt-11 lg:pt-[71px]">
      <div className="mx-auto max-w-[1360px]">
        {kopf}
        <div
          data-vorlage="raster"
          className="mt-8 flex flex-col xl:mt-14 xl:grid xl:grid-cols-[250px_minmax(0,1fr)_250px] xl:gap-x-6 min-[1440px]:grid-cols-[290px_minmax(0,1fr)_290px]"
        >
          {inhalt && <div className="hidden xl:block">{inhalt}</div>}
          <div
            data-vorlage="beitragstext"
            className={cn(
              "mx-auto w-full min-w-0 max-w-[760px] xl:mx-0 xl:max-w-none xl:self-start xl:rounded-[16px] xl:border xl:px-10 xl:pb-14 xl:pt-10",
              "xl:border-[hsl(var(--blog-linie))] xl:bg-[hsl(var(--blog-karte))]",
            )}
          >
            {children}
          </div>
          {rechts && <div className="hidden xl:block">{rechts}</div>}
        </div>
      </div>
    </div>
    {schluss && <div className="mt-24">{schluss}</div>}
    {fuss && (
      <div className="container px-4 pb-16 pt-8 md:px-6 md:pb-24">
        <div className="mx-auto max-w-[1360px]">{fuss}</div>
      </div>
    )}
  </div>
);

/* ------------------------------------------------------------------ */
/* Inhalt links (B17, R5)                                              */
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

/**
 * Inhaltsverzeichnis wie Base44 (Foto base44-best-einstieg-1440), Runde 2 (Elias SEO100-06: „viel zu klein … mach es einfach genauso
 * lang“): weiße Karte, „Inhalt“ klein, vor jedem Eintrag ein kurzer Strich, die aktuelle Stelle trägt einen längeren Gold-Strich und
 * dunkle Schrift, alle H2 und die H3 der Einträge stehen drin (H3 eingerückt), Schrift 16/20. Das Verzeichnis wird nie abgeschnitten
 * und darf länger als das Fenster sein: Es klebt (sticky) nur, solange es ganz ins Fenster passt, sonst scrollt es mit dem Text.
 * Keine Karte darunter. Am Handy fehlt die Spalte ganz (Base44 auch). Gehört in `inhalt` von `Base44Seite`.
 */
export const Base44Inhalt = ({ eintraege }: { eintraege: InhaltEintrag[] }) => {
  const ids = useMemo(() => eintraege.map((e) => e.id), [eintraege]);
  const aktiv = useAktiv(ids);
  const seite = useRef<HTMLElement>(null);
  const [passt, setPasst] = useState(true);
  useEffect(() => {
    const messen = () => {
      const kasten = seite.current?.querySelector<HTMLElement>('[data-vorlage="toc-kasten"]');
      if (!kasten) return;
      setPasst(kasten.offsetHeight + 100 + 16 <= window.innerHeight);
    };
    messen();
    window.addEventListener("resize", messen);
    return () => window.removeEventListener("resize", messen);
  }, [eintraege]);

  return (
    <aside ref={seite} aria-label="Inhaltsverzeichnis" data-vorlage="inhalt" className={cn(passt && "sticky top-[100px]")}>
      <div className={cn("rounded-[16px] border p-7", LINIE, KARTE)} data-vorlage="toc-kasten">
        <p className="mb-4 text-[14px] leading-5 text-foreground/70">Inhalt</p>
        <ol>
          {eintraege.map((e) => {
            const an = aktiv === e.id;
            return (
              <li key={e.id} className={cn(e.tief && "pl-[34px]")}>
                <a
                  href={`#${e.id}`}
                  aria-current={an ? "location" : undefined}
                  className={cn("flex items-start gap-3 py-2 text-[16px] leading-5 transition-colors", an ? "text-foreground" : "text-foreground/60 hover:text-foreground")}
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
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* Aufrufe, alle blau (R4, R6)                                         */
/* ------------------------------------------------------------------ */

/** Weißer runder Knopf mit Pfeil im Kreis, für den Aufruf „Finde dein Match“ auf blauem Grund. */
const KNOPF_WEISS =
  "group inline-flex min-h-[60px] max-w-full items-center justify-between gap-4 rounded-full bg-white py-2 pl-7 pr-2 text-left text-[18px] font-bold leading-[24px] text-primary shadow-[0_10px_24px_rgb(0_0_0/.28)] transition-colors hover:bg-white/90";

const Pfeil = () => (
  <ArrowRight aria-hidden strokeWidth={2.6} className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
);

const AufrufTitel = ({ children, className }: { children: ReactNode; className?: string }) => (
  <p className={cn("font-grotesk font-semibold tracking-[-0.03em] text-white", className)}>{children}</p>
);

/**
 * Platz-Ziffer ohne Kreis (Runde 3, Elias SEO100-09: „nicht so einen riesen Kreis … minimalistischer“): 13 px, fett, grau; nur Platz 1 im dunklen
 * Ton neben dem Gold (Nacharbeit N1: Hellgold auf Weiß ist nicht lesbar). Alle Ziffern stehen auf weißen Kacheln.
 */
const ziffer = (i: number) => cn(NR_MARKE, i === 0 ? NR_GOLD_KACHEL : NR_GRAU);

/**
 * Eine weiße Logo-Kachel mit Platz-Ziffer (Reihe im Block und im Schluss). Nacharbeit N2 (Prüfer: das schwarze Smartbroker+-Logo füllte die Kachel und
 * verdeckte die „2“): Die Ziffer hat eine eigene Zeile über dem Logo, beide können sich nie berühren. `hoehe` ist die Kachelhöhe (Handy und ab md).
 */
const LogoKachel = ({ logo, platz, hoehe, className }: { logo: AufrufLogo; platz: number; hoehe: string; className?: string }) => (
  <li className={cn("flex flex-col overflow-hidden rounded-[12px] bg-white px-1.5 pb-2 pt-2 md:px-3", hoehe, className)}>
    <b aria-hidden data-platz={platz} className={cn(ziffer(platz - 1), "block h-[13px] shrink-0 pl-0.5")}>
      {platz}
    </b>
    <span className="flex min-h-0 w-full flex-1 items-center justify-center">
      <span className="flex w-full min-w-0 justify-center">
        <AnbieterLogo name={logo.name} domain={logo.domain} gross />
      </span>
    </span>
  </li>
);

/** Drei Logos nebeneinander in weißen Kacheln, die Platz-Ziffer klein links oben über dem Logo (Form „top3“). */
const LogoReihe = ({ logos }: { logos: AufrufLogo[] }) => (
  <ol className="my-6 grid grid-cols-3 gap-2.5 md:gap-3.5">
    {logos.slice(0, 3).map((k, i) => (
      <LogoKachel key={k.id} logo={k} platz={i + 1} hoehe="h-[80px] md:h-[88px]" className="shadow-[0_10px_26px_rgb(0_0_0/.18)]" />
    ))}
  </ol>
);

/** Drei Logos untereinander in weißen Zeilen, die Platz-Ziffer klein links in der Zeile (Karte rechts und Form „top3-zwei“). */
const LogoZeilen = ({ logos, className }: { logos: AufrufLogo[]; className?: string }) => (
  <ol className={cn("grid gap-2.5", className)}>
    {logos.slice(0, 3).map((k, i) => (
      <li key={k.id} className="flex h-[54px] items-center gap-3 rounded-[12px] bg-white px-3 shadow-[0_8px_22px_rgb(0_0_0/.16)]">
        <b aria-hidden data-platz={i + 1} className={cn(ziffer(i), "w-3 shrink-0 text-center")}>
          {i + 1}
        </b>
        <span className="flex min-w-0 flex-1 justify-center">
          <AnbieterLogo name={k.name} domain={k.domain} gross />
        </span>
      </li>
    ))}
  </ol>
);

export type AufrufForm = "top3" | "match" | "top3-zwei";

/**
 * Aufruf im Text, alle drei Formen auf blauem Grund mit Körnung und gelbem oder weißem Knopf (Elias SEO100-06: „Alle ein bisschen anders
 * designt“; der gelbe Block „Top 3 aus 70“ ist weg). Seit Runde 3 ohne Etikett „Werbung“ (ein Hinweis steht unten im Beitrag).
 *  - „top3“: der Schluss-Block in klein, mittig, drei Logos nebeneinander, gelber Knopf (früh nach dem Einstieg).
 *  - „match“: „Finde dein Match“, Text links, weißer runder Knopf rechts, goldenes Viereck (Mitte).
 *  - „top3-zwei“: die Top 3 noch einmal, die drei Logos als Zeilen links, Titel und gelber Knopf rechts (hinten).
 * Führt standardmäßig auf den Depot-Vergleich (DEPOT_AUFRUF_ZIEL); „match“ übergibt das Ziel des Checks.
 */
export const Base44Aufruf = ({
  form = "top3",
  titel,
  satz,
  knopfText,
  ziel = DEPOT_AUFRUF_ZIEL,
  stelle = "text-25",
  logos,
  partner = false,
}: {
  form?: AufrufForm;
  titel: string;
  /** Ein Satz unter dem Titel (alle drei Formen; bei „top3“ zum Beispiel, wie viele Einträge die gezeigte Nr. 1 führt). */
  satz?: string;
  knopfText: string;
  ziel?: string;
  stelle?: string;
  /** Die drei Logos; ohne Angabe die drei vorderen Depots des Depot-Vergleichs. Wer ein anderes `ziel` hat, übergibt die Anbieter, die dort vorn stehen. */
  logos?: AufrufLogo[];
  /** `ziel` ist ein Partnerlink (/out/<kurzname>): rel sponsored, Sternchen am Knopftext. */
  partner?: boolean;
}) => {
  const drei = logos ?? standardLogos();
  const knopf = partner ? `${knopfText}*` : knopfText;
  const gemeinsam = "my-12 max-w-[640px] rounded-[16px] text-white";
  if (form === "match") {
    return (
      <aside
        data-vorlage="aufruf-block"
        data-form="match"
        aria-label={titel}
        className={cn(gemeinsam, "relative px-6 py-8 md:flex md:items-center md:justify-between md:gap-8 md:px-9 md:py-9")}
        style={blauMitKorn()}
      >
        <span aria-hidden className="absolute right-4 top-4 h-3 w-3 bg-[hsl(var(--blog-akzent))]" />
        <div className="md:max-w-[330px]">
          <AufrufTitel className="text-[28px] leading-[32px] md:text-[30px] md:leading-[34px]">{titel}</AufrufTitel>
          {satz && <p className="mt-3 text-[16px] leading-6 text-white/90">{satz}</p>}
        </div>
        <AufrufLink ziel={ziel} partner={partner} mess={{ fassung: "m1", platz: stelle }} className={cn(KNOPF_WEISS, "mt-6 md:mt-0 md:shrink-0")}>
          {knopf}
          <span aria-hidden className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full bg-primary text-white">
            <Pfeil />
          </span>
        </AufrufLink>
      </aside>
    );
  }
  if (form === "top3-zwei") {
    return (
      <aside
        data-vorlage="aufruf-block"
        data-form="top3-zwei"
        aria-label={titel}
        className={cn(gemeinsam, "p-5 md:grid md:grid-cols-[minmax(0,240px)_minmax(0,1fr)] md:gap-8 md:p-8")}
        style={blauMitKorn()}
      >
        <LogoZeilen logos={drei} />
        <div className="mt-6 flex flex-col justify-center md:mt-0">
          <AufrufTitel className="text-[26px] leading-[30px] md:text-[28px] md:leading-[32px]">{titel}</AufrufTitel>
          {satz && <p className="mt-2 text-[16px] leading-6 text-white/90">{satz}</p>}
          <AufrufLink ziel={ziel} partner={partner} mess={{ fassung: "t2", platz: stelle }} className={cn(KNOPF_GELB, "mt-5")}>
            {knopf}
            <Pfeil />
          </AufrufLink>
        </div>
      </aside>
    );
  }
  return (
    <aside data-vorlage="aufruf-block" data-form="top3" aria-label={titel} className={cn(gemeinsam, "px-6 py-8 text-center md:px-9 md:py-10")} style={blauMitKorn()}>
      <AufrufTitel className="text-[28px] leading-[32px] md:text-[32px] md:leading-[36px]">{titel}</AufrufTitel>
      {satz && <p className="mx-auto mt-3 max-w-[460px] text-[16px] leading-6 text-white/90">{satz}</p>}
      <LogoReihe logos={drei} />
      <AufrufLink ziel={ziel} partner={partner} mess={{ fassung: "c3", platz: stelle }} className={KNOPF_GELB}>
        {knopf}
        <Pfeil />
      </AufrufLink>
    </aside>
  );
};

/**
 * Aufruf rechts (Elias SEO100-06: „den Call to Action kannst du dann rechts machen … bei uns blau“), klebt unter der Kopfleiste, solange
 * der Text läuft: Titel, die drei Logos als Zeilen, gelber Knopf. Gehört in `rechts` von `Base44Seite` (nur ab xl sichtbar).
 */
export const Base44AufrufRechts = ({
  titel,
  knopfText,
  ziel = DEPOT_AUFRUF_ZIEL,
  logos,
  partner = false,
  satz,
  imFluss = false,
}: {
  titel: string;
  knopfText: string;
  ziel?: string;
  logos?: AufrufLogo[];
  /** `ziel` ist ein Partnerlink (/out/<kurzname>): rel sponsored, Sternchen am Knopftext. */
  partner?: boolean;
  /** Ein Satz unter dem Titel (S2: „Platz 1 von 70 Depots“). */
  satz?: string;
  /**
   * Dieselbe Karte im Fluss des Textes, nur unter xl (S2: Am Handy ist die Karte rechts ausgeblendet, der Leser sah dort nie, dass der Knopf zur Nr. 1 geht):
   * nicht klebend, ab xl versteckt, weil dort die Karte rechts steht.
   */
  imFluss?: boolean;
}) => (
  <aside
    data-vorlage="aufruf-rechts"
    data-im-fluss={imFluss ? "" : undefined}
    aria-label={titel}
    className={cn("rounded-[16px] px-5 pb-6 pt-5 text-white", imFluss ? "my-12 max-w-[420px] xl:hidden" : "sticky top-[100px]")}
    style={blauMitKorn()}
  >
    <AufrufTitel className="text-[24px] leading-[28px]">{titel}</AufrufTitel>
    {satz && <p className="mt-2 text-[16px] leading-6 text-white/90">{satz}</p>}
    <LogoZeilen logos={logos ?? standardLogos()} className="my-5" />
    <AufrufLink ziel={ziel} partner={partner} mess={{ fassung: "b44-rechts", platz: "rechts" }} className={KNOPF_GELB}>
      {knopfText}
      {partner ? "*" : ""}
      <Pfeil />
    </AufrufLink>
  </aside>
);

/* ------------------------------------------------------------------ */
/* Foto, Link, Eintrag (B13 bis B15, R8, R9)                           */
/* ------------------------------------------------------------------ */

export type EintragFoto = { src: string; alt: string; breite: number; hoehe: number };

/**
 * Bildschirmfoto einer Anbieterseite über die volle Textbreite (Elias SEO100-06: „Ecken auch gut abgerundet … ästhetischer“): Ecken 16 px,
 * kein Rahmen, keine Unterzeile, unverändert (nur oben angeschnitten auf 16 : 9). Nur Haupt-Screenshots der Anbieterseiten.
 */
export const Base44Foto = ({ foto, className }: { foto: EintragFoto; className?: string }) => (
  <figure className={cn("mb-6", className)}>
    <img
      src={foto.src}
      alt={foto.alt}
      width={foto.breite}
      height={foto.hoehe}
      loading="lazy"
      decoding="async"
      className="block aspect-video w-full rounded-[16px] object-cover object-top"
    />
  </figure>
);

/**
 * Link im Text, schwarz unterstrichen. Partnerlinks: rel sponsored und das Sternchen im Text (`children` endet auf „*“); das Etikett „Werbung“
 * ist seit Runde 3 weg, der eine Hinweis steht unten (`PartnerHinweis`).
 */
export const Base44Link = ({ href, partner, children }: { href: string; partner?: boolean; children: ReactNode }) =>
  partner ? (
    <>
      <a href={href} rel="sponsored nofollow" className="text-foreground underline underline-offset-[3px]">
        {children}
      </a>
    </>
  ) : (
    <Link to={href} className="text-foreground underline underline-offset-[3px]">
      {children}
    </Link>
  );

/**
 * Ein Eintrag wie bei Base44: H3 „01. Name“, das Bildschirmfoto der Produktseite über die volle Textbreite (kein Rahmen, keine Unterzeile),
 * höchstens zwei kurze Absätze, „Passt zu:“, „Das Wichtigste:“ mit drei Punkten, „Kosten:“. Die Kennung `id` steht am `article`
 * (Sprungziel der Liste, des Inhalts und des Schemas). Fehlt das Foto (`foto` ist null), bleibt die Stelle leer.
 */
export const Base44Eintrag = ({
  id,
  nummer,
  name,
  foto,
  absaetze,
  passtZu,
  passtLabel = "Passt zu:",
  punkte,
  kosten,
}: {
  id: string;
  nummer: number;
  name: string;
  foto: EintragFoto | null;
  absaetze: ReactNode[];
  passtZu: ReactNode;
  /** Beschriftung der Zeile vor `passtZu`; „Am besten für:“ in /blog/halal-etf (Runde 4, H3). */
  passtLabel?: string;
  punkte: ReactNode[];
  kosten: ReactNode;
}) => (
  <article id={id} data-vorlage="eintrag" className="scroll-mt-24">
    <h3 className={cn(GROTESK, "mb-5 mt-12 scroll-mt-24 text-[22px] leading-[28px] tracking-[-0.03em] md:text-[24px] md:leading-[30px]")}>
      {String(nummer).padStart(2, "0")}. {name}
    </h3>
    {foto ? <Base44Foto foto={foto} /> : null}
    <Fliesstext>
      {absaetze.map((a, i) => (
        <p key={i}>{a}</p>
      ))}
      <p>
        <strong>{passtLabel}</strong> {passtZu}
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
 * mit Körnung, der Titel groß und zentriert, eine Reihe Bilder (hier die drei Logos der vorderen Depots, dieselben wie im Block), der Knopf in
 * Gelb. Am Handy ist die Fläche eine ganze Bildschirmhöhe (min-height 100svh), am Laptop rund 630 px. Keine Oberzeile, kein Satz.
 */
export const Base44Schluss = ({
  titel,
  knopfText,
  ziel,
  stelle = "schluss",
  logos,
  partner = false,
  nrEins,
}: {
  titel: string;
  knopfText: string;
  ziel: string;
  stelle?: string;
  /** Die drei Logos im Schluss; ohne Angabe die drei vorderen Depots des Depot-Vergleichs, also dieselben wie im Block. */
  logos?: AufrufLogo[];
  /** `ziel` ist ein Partnerlink (/out/<kurzname>): rel sponsored, Sternchen am Knopftext (Runde 4, A4: der Schluss führt zur Nr. 1). */
  partner?: boolean;
  /**
   * Die Nr. 1, zu der der Knopf führt (Runde 4 Nacharbeit, S2: „der Leser soll wissen, wohin er klickt“): statt der drei Logos steht nur ihr Logo in Gold und die
   * Zeile „Unsere Nr. 1: Name“ darüber. Der Name kommt aus den Daten (topDrei()[0] bzw. giroReihe[0]), nie von Hand.
   */
  nrEins?: AufrufLogo;
}) => {
  const drei = (logos ?? standardLogos()).slice(0, 3);
  return (
    <aside
      data-vorlage="schluss-aufruf"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center text-white md:min-h-[630px] md:px-10 md:py-24"
      style={blauMitKorn()}
    >
      <p className="mx-auto max-w-[980px] font-grotesk font-semibold leading-[1.02] tracking-[-0.045em] [text-wrap:balance]" style={{ fontSize: "clamp(34px, 4.4vw, 62px)" }}>
        {titel}
      </p>
      {nrEins ? (
        <div className="mt-8 flex flex-col items-center gap-3 md:mt-10">
          <p data-nr-eins-zeile className="font-grotesk text-[20px] font-semibold leading-7 tracking-[-0.02em] text-white md:text-[22px]">
            Unsere Nr.&nbsp;1: {nrEins.name}
          </p>
          <ol aria-hidden className="w-[210px] md:w-[240px]">
            <LogoKachel logo={nrEins} platz={1} hoehe="h-[88px] md:h-[112px]" className="rounded-[10px] shadow-[0_14px_34px_rgb(0_0_0/.2)]" />
          </ol>
        </div>
      ) : drei.length > 0 && (
        <ol aria-hidden className="mt-10 grid w-full max-w-[520px] grid-cols-3 gap-2.5 md:gap-4">
          {drei.map((k, i) => (
            // Das Logo ist 134 px breit und schrumpft nur in einem Rahmen mit voller Zelle: sonst schneidet die Kachel es am Handy ab (Elias SEO100-06: „die Logos nicht richtig drin“).
            <LogoKachel key={k.id} logo={k} platz={i + 1} hoehe="h-[88px] md:h-[112px]" className="rounded-[10px] shadow-[0_14px_34px_rgb(0_0_0/.2)]" />
          ))}
        </ol>
      )}
      <AufrufLink
        ziel={ziel}
        partner={partner}
        mess={{ fassung: "s1", platz: stelle }}
        className={cn(KNOPF_GELB, nrEins ? "mt-8 max-w-[560px]" : "mt-10 max-w-[520px]")}
      >
        {knopfText}
        {partner ? "*" : ""}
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
