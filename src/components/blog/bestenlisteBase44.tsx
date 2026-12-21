import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Check, Link2 } from "lucide-react";
import eliasPortrait from "@/assets/elias-autor.webp";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { SITE } from "@/components/blog/bausteine";
import { Wordmark } from "@/components/Wordmark";
import { Fliesstext, blauMitKorn, topDrei } from "@/components/blog/bausteine2";
import { SelbsttestDepotKarte, SelbsttestKontoKarte } from "@/components/blog/selbsttestKarte";
import { TOP3_ZIEL } from "@/config/top3Ziel";
import { ereignis } from "@/lib/messung";
import { cn } from "@/lib/utils";

/**
 * Bausteine für die Bestenliste, eins zu eins nach base44.com/guides/best-ai-website-builders (Prüfliste B1 bis B24 in
 * ~/.claude/handoffs/seo100-setup/pruefliste-bestenliste-base44.md). Elias SEO99-18: „Entweder machst du die da nach dem Beispiel
 * oder gar nicht. Mach keine eigenen Sachen.“ Was Base44 an einer Stelle nicht hat, hat dieser Beitrag dort nicht.
 *
 * Alles hier nutzt nur die G1-Variablen `--blog-*` aus index.css und `.font-grotesk` (seit Runde 5 Figtree 700 wie im Release, VG23-09). `bausteine2.tsx` bleibt unverändert;
 * von dort kommen nur Fließtext, Körnung, die Top-3-Daten und die Tabelle.
 */

const GRUND = "bg-[hsl(var(--blog-grund))]";
const KARTE = "bg-[hsl(var(--blog-karte))]";
const LINIE = "border-[hsl(var(--blog-linie))]";
const GROTESK = "font-grotesk font-semibold text-foreground";

/**
 * Gelber Knopf (B24, Elias SEO99-16: „Knopf gelb statt schwarz“, später: Aufrufe am Handy größer). Runde 4 (Elias SEO102-02: „die Call to Actions … den Knopf
 * sozusagen hervorrufen“, A2): 60 px hoch, Schrift 18 px fett, ganze Breite, dunkle Schrift auf Gelb, dazu ein weißer Ring und ein kräftigerer Schatten,
 * damit der Knopf sich auf dem blauen Grund klar abhebt.
 */
const KNOPF_GELB =
  "group flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full bg-[hsl(var(--spark))] px-6 py-3 text-center text-[18px] font-bold leading-[24px] [text-wrap:balance] text-[hsl(var(--spark-foreground))] shadow-[0_10px_24px_rgb(0_0_0/.30)] ring-2 ring-white/70 transition-colors hover:bg-[hsl(var(--spark-hover))]";

/**
 * Selbsttest-Aufruf: Text „Selbsttest starten“ (Elias SEO102-11, im Release `KOPF_AUFRUF`), ohne Unterzeile (R1.54, Elias SEO99-13: „Drei Fragen, 60 Sekunden kostenlos, auch komplett weg.“).
 * Der Knopf im Beitrag sitzt seit SEO104 in der Selbsttest-Karte (selbsttestKarte.tsx, Elias SEO103-03 bis -05): goldene Pille, 60 px hoch, Schrift 18 px fett wie der
 * Kopfknopf der Seite; auf blauer Fläche gelb, auf gelber blau.
 */
export const SELBSTTEST_TEXT = "Selbsttest starten";
const KNOPF_KARTE_GELB =
  "group inline-flex min-h-[60px] max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-spark px-[30px] text-[18px] font-bold text-spark-foreground shadow-[0_10px_24px_rgb(0_0_0/.25),0_0_0_2px_rgb(255_255_255/.7)] transition-colors hover:bg-spark-hover";
const KNOPF_KARTE_BLAU =
  "group inline-flex min-h-[60px] max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-[30px] text-[18px] font-bold text-primary-foreground shadow-[0_10px_24px_rgb(0_0_0/.22),0_0_0_2px_rgb(255_255_255/.7)] transition-colors hover:bg-primary/90";

/**
 * Knopf auf gelber Fläche (R1.40, Elias VG24-09: „der erste könnte dann ein gelber sein und der Knopf blau oder so“; SEO103-04: „wenn man gelb macht, dann ein blauer
 * CTA-Button, kein schwarzer“): blau mit weißer Schrift. Auf allen anderen Flächen (blau, grau, beige) ist der Knopf gelb (KNOPF_GELB; SEO103-05: „Beige blauer Knopf
 * gefällt mir aber nicht so gut wie beige gelber Knopf. Also generell.“).
 */
const KNOPF_BLAU =
  "group flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3 text-center text-[18px] font-bold leading-[24px] [text-wrap:balance] text-primary-foreground shadow-[0_10px_24px_rgb(0_0_0/.22)] ring-2 ring-white/70 transition-colors hover:bg-primary/90";

/**
 * Der eine Hinweis zu Partnerlinks, ganz unten direkt über „Häufige Fragen“ (Elias SEO101-01: „Ein Hinweis unten“, SEO100-09: „Dieses
 * Werbe-Label macht wenig Sinn“). Klein und grau, 14 px. Im Text tragen Partnerlinks nur das Sternchen und `rel="sponsored"`.
 */
export const PartnerHinweis = () => (
  <p data-vorlage="partner-hinweis" className="mt-12 text-[14px] leading-[22px] text-muted-foreground">
    * Links mit Sternchen und Knöpfe, die direkt zu einem Anbieter führen, sind Partnerlinks. Eröffnest du darüber ein Konto oder Depot, bekomme ich eine Provision,
    für dich ohne Mehrkosten.
  </p>
);

type Messpunkt = { fassung: string; platz: string };

/** Ein Logo im Aufruf-Block und im Schluss: Kennung, Name und Domain des Anbieters (Logo über `AnbieterLogo`). */
export type AufrufLogo = { id: string; name: string; domain?: string };

/**
 * Ziel der Depot-Aufrufe, die nicht „Top 3“ versprechen (Selbsttest ausgenommen): der Depot-Vergleich, dort steht die Nummer 1 aus den Daten vorn. Die Top-3-Aufrufe
 * führen seit SEO103 Nacht immer auf das Top-3-Freebie (TOP3_ZIEL aus @/config/top3Ziel, R1.43, Elias VG24-09: „Die besten drei soll immer zu dem Top 3 Freebie
 * führen, automatisch“); die Top-3-Seite liest dieselbe Reihenfolge wie der Depot-Vergleich (src/data/brokerSeitePlaetze.ts), der frühere Grund „zeigt flatex vorn“ gilt nicht mehr.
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
  ariaLabel,
}: {
  ziel: string;
  mess: Messpunkt;
  className?: string;
  children: ReactNode;
  partner?: boolean;
  ariaLabel?: string;
}) => {
  const { pathname } = useLocation();
  if (partner) {
    return (
      <a
        href={ziel}
        rel="sponsored nofollow"
        aria-label={ariaLabel}
        className={className}
        data-aufruf-fassung={mess.fassung}
        data-aufruf-platz={mess.platz}
        onClick={() => ereignis("blog_aufruf_klick", { fassung: mess.fassung, beitrag: pathname, platz: mess.platz, ziel })}
      >
        {children}
      </a>
    );
  }
  // Regel 20 (07.12.2026): Platz 1 ohne Partnerlink führt normal auf die Seite des Anbieters, ohne Stern, ohne „sponsored“, im neuen Tab.
  if (/^https?:\/\//i.test(ziel)) {
    return (
      <a
        href={ziel}
        target="_blank"
        rel="nofollow noopener noreferrer"
        aria-label={ariaLabel}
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
      aria-label={ariaLabel}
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

/* Facebook-Zeichen aus simple-icons (CC0), derselbe Stand wie LinkedIn und WhatsApp. */
const FACEBOOK_PFAD =
  "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z";

const MarkenZeichen = ({ pfad }: { pfad: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-5 w-5">
    <path d={pfad} />
  </svg>
);

/** „Teilen“ 14 px, vier Zeichen 20 × 20 ohne Rahmen, Abstand 16 px: LinkedIn, WhatsApp, Facebook, Link kopieren (B5, R1.14). Kein X, kein „Folgen“. */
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
    <div data-vorlage="teilen" role="group" aria-label="Beitrag teilen" className="mt-8 flex items-center gap-4 lg:mt-[34px]">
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
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Auf Facebook teilen"
        title="Auf Facebook teilen"
        className={zeichen}
      >
        <MarkenZeichen pfad={FACEBOOK_PFAD} />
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
 * Rubrik je Beitrag (SEO103-04): Übertitel und zweite Stufe im Pfad, wie „Website Creation“ bei Base44. Das Ziel ist der Vergleich zum Thema.
 * Ein neuer Beitrag mit Base44Kopf trägt sich hier ein oder gibt `rubrik` selbst mit.
 */
export const RUBRIK_JE_BEITRAG: Record<string, { rubrik: string; ziel?: string }> = {
  "/blog/halal-etf": { rubrik: "Halal ETF", ziel: "/vergleich/etf-sparplan" },
  "/blog/halal-investieren": { rubrik: "Depot", ziel: "/vergleich/depot" },
  "/blog/trade-republic-halal": { rubrik: "Depot", ziel: "/vergleich/depot" },
  "/blog/scalable-capital-vs-trade-republic": { rubrik: "Depot", ziel: "/vergleich/depot" },
  "/blog/s-broker-vs-trade-republic": { rubrik: "Depot", ziel: "/vergleich/depot" },
  "/blog/islamische-bank-deutschland": { rubrik: "Girokonto", ziel: "/vergleich/girokonto" },
  "/blog/kt-bank-erfahrungen": { rubrik: "Girokonto", ziel: "/vergleich/girokonto" },
  "/blog/revolut-halal": { rubrik: "Girokonto", ziel: "/vergleich/girokonto" },
  "/blog/n26-halal": { rubrik: "Girokonto", ziel: "/vergleich/girokonto" },
};

/**
 * Kopf wie Base44 (Fotos base44-best-kopf-1440 und -390), Runde 2 (Elias SEO100-06): Pfad „Blog / Rubrik / Titel“ klein, darunter die Rubrik als kleiner
 * Übertitel (SEO103-04, Elias 05.12.2026: „Dieses Website Creation … als kleiner Übertitel sieht schon gut aus“, „unten dieses slash Blog slash, da muss man
 * alles sehen können. Bei denen ist es ein bisschen kleiner“; vorher W22 ohne), dann der Titel links, darunter gestapelt das Foto von Elias, „Elias El-Gendy“,
 * „Veröffentlicht … ▪ Aktualisiert …“ und „Teilen“; rechts das Titelbild (am Handy unter „Teilen“, mit 20 px Rand wie der Text).
 * Der erste Bildschirm hat keinen Absatz: die Linie liegt bei max(788 px, Fensterhöhe − 80 px), höchstens 900 (Runde 3 gemessen).
 * Maße der Rubrik und des Pfads gemessen am 04.12.2026 in Chrome auf base44.com/guides/best-ai-website-builders: Handy Pfad 12/16 px über zwei Zeilen
 * (y 91 bis 126), Rubrik 14/18 px mit 2/8 px Innenrand bei y 161, Titel bei y 205; Laptop Pfad 14/18 px bei y 130, Rubrik 16/24 px bei y 230, Titel bei
 * y 294, Bild 8 px über dem Titel. Rubrik eckig auf Beige (rgb 221 216 210), keine Pille.
 * Am Handy steht der Kopf seit SEO103-04 ohne Mindesthöhe: das Loch von 188 px über dem Titel (R1.16, VG24-09, Titelbild bei Fensterhöhe − 72 px) ist zu,
 * die Rubrik füllt die Stelle wie bei Base44.
 */
export const Base44Kopf = ({
  titel,
  bild,
  veroeffentlicht,
  aktualisiert,
  url,
  autorName = "Elias El-Gendy",
  rubrik,
  rubrikZiel,
}: {
  titel: string;
  bild: ReactNode;
  veroeffentlicht: Datum;
  aktualisiert: Datum;
  /** Adresse zum Teilen; ohne Angabe die der aktuellen Seite. */
  url?: string;
  autorName?: string;
  /** Rubrik über dem Titel und im Pfad; ohne Angabe aus `RUBRIK_JE_BEITRAG` nach der Adresse. */
  rubrik?: string;
  /** Ziel der Rubrik (der passende Vergleich); ohne Angabe aus `RUBRIK_JE_BEITRAG`. */
  rubrikZiel?: string;
}) => {
  const { pathname } = useLocation();
  const teilenUrl = url ?? `${SITE}${pathname}`;
  const langerTitel = titel.length > 75;
  const ausListe = RUBRIK_JE_BEITRAG[pathname.replace(/\/+$/, "")];
  const rubrikText = rubrik ?? ausListe?.rubrik;
  const rubrikLink = rubrikZiel ?? ausListe?.ziel;
  return (
    <header
      data-vorlage="beitragskopf"
      data-variante="base44"
      className={cn("flex flex-col pb-0 lg:block lg:border-b lg:pb-20 lg:min-h-[clamp(649px,calc(100svh-219px),761px)]", LINIE)}
    >
      {/* SEO103-04 (Elias: „da muss man alles sehen können. Bei denen ist es ein bisschen kleiner“): ganzer Pfad wie Base44, am Handy 12/16 px über zwei Zeilen
          statt einer gekürzten Zeile (Durchgang 2, R2), am Laptop 14/18 px. Stufen grau, der Titel dunkel. */}
      <nav aria-label="Brotkrumen" className="text-[12px] leading-4 text-foreground md:text-[14px] md:leading-[18px]">
        {/* SEO104 kopf (Elias SEO103-09: „Blog/S-Broker und dann … Das hatte Base44 auch nicht“): Pfad wie Base44 (Messung 05.12.2026, `ol.br-breadcrumbs`): Liste mit
            Umbruch, Abstand 6 px, jede Stufe mit „/“ hinten dran, der Titel als letzter Punkt. Passt er nicht mehr in die Zeile, springt er ganz in die nächste und bricht
            dort um, nie gekürzt, nie mit „…“. Stufen grau, der Titel dunkel. */}
        <ol data-vorlage="pfad" className="flex flex-wrap gap-x-1.5 gap-y-0.5">
          <li>
            <Link to="/blog" className="text-foreground/60 hover:text-foreground hover:underline">
              Blog
            </Link>
            <span aria-hidden className="text-foreground/50">
              {" / "}
            </span>
          </li>
          {rubrikText && (
            <li>
              {rubrikLink ? (
                <Link to={rubrikLink} className="text-foreground/60 hover:text-foreground hover:underline">
                  {rubrikText}
                </Link>
              ) : (
                <span className="text-foreground/60">{rubrikText}</span>
              )}
              <span aria-hidden className="text-foreground/50">
                {" / "}
              </span>
            </li>
          )}
          <li aria-current="page">{titel}</li>
        </ol>
      </nav>
      <div className="pt-[35px] lg:mt-[82px] lg:grid lg:grid-cols-[minmax(0,610px)_minmax(0,1fr)] lg:gap-x-10 lg:pt-0">
        <div>
          {/* SEO103-04: die Rubrik als kleiner Übertitel wie „Website Creation“ bei Base44: eckig, Beige, Text dunkel, keine Pille. */}
          {rubrikText && (
            <p data-vorlage="rubrik" className="mb-[22px] lg:mb-9">
              {rubrikLink ? (
                <Link
                  to={rubrikLink}
                  className="inline-block bg-[hsl(var(--blog-rubrik))] px-2 py-0.5 text-[14px] leading-[18px] text-foreground hover:underline md:text-[16px] md:leading-6"
                >
                  {rubrikText}
                </Link>
              ) : (
                <span className="inline-block bg-[hsl(var(--blog-rubrik))] px-2 py-0.5 text-[14px] leading-[18px] text-foreground md:text-[16px] md:leading-6">
                  {rubrikText}
                </span>
              )}
            </p>
          )}
          {/* Schritt 2 (ENDSYSTEM W6, R1.10): am Handy 28/36 wie Base44; lange Titel (über 75 Zeichen) nur über die Größe kleiner, damit es höchstens drei Zeilen bleiben, am Laptop ebenso. Der Wortlaut bleibt.
              SEO104 kopf (Elias SEO103-09): Gewicht 600 und Laufweite wie Base44 (600, -0.02em; vorher 700 und -0.045em, die Buchstaben klebten). Lange Titel brauchen für
              drei Zeilen etwas mehr Enge (-0.03em, Handy 23 px; gemessen am 390-Rahmen: 96 Zeichen laufen bei 24 px in vier Zeilen). */}
          <h1
            data-titel={langerTitel ? "lang" : "kurz"}
            className={cn(
              GROTESK,
              "[text-wrap:balance]",
              langerTitel
                ? "text-[23px] leading-[30px] tracking-[-0.03em] md:text-[32px] md:leading-[38px] lg:text-[34px] lg:leading-[40px] xl:text-[38px] xl:leading-[44px]"
                : "text-[28px] leading-[36px] tracking-[-0.02em] md:text-[36px] md:leading-[42px] lg:text-[42px] lg:leading-[48px] xl:text-[50px] xl:leading-[57px]",
            )}
          >
            {titel}
          </h1>
          {/* Durchgang 2 (R2): am Handy Foto links, Name und Datum rechts wie bei Base44; ab md gestapelt wie bisher. */}
          <div data-vorlage="autorzeile" className="mt-10 flex items-center gap-2.5 md:block lg:mt-11">
            <img src={eliasPortrait} alt={autorName} width={52} height={52} className="h-[40px] w-[40px] shrink-0 rounded-[4px] object-cover md:h-[52px] md:w-[52px]" />
            <div className="min-w-0">
              <p className="text-[17px] font-medium leading-[22px] text-foreground md:mt-3 md:text-[19px] md:leading-[24px]">{autorName}</p>
              <p className="mt-1 text-[13px] leading-[20px] text-foreground/75 md:text-[15px] md:leading-[22px]">
                Veröffentlicht <time dateTime={veroeffentlicht.iso}>{veroeffentlicht.text}</time>
                <span aria-hidden className="mx-1.5 inline-block h-1 w-1 translate-y-[-3px] bg-foreground md:mx-2" />
                Aktualisiert <time dateTime={aktualisiert.iso}>{aktualisiert.text}</time>
              </p>
            </div>
          </div>
          <Base44Teilen url={teilenUrl} titel={titel} />
        </div>
        {/* Laptop: Bild 8 px über dem Titel wie bei Base44 (Rubrik 28 px + 36 px Abstand − 8 px), ohne Rubrik oben bündig. */}
        <div className={cn("-mx-5 mt-[52px] shrink-0 md:mx-0 md:mt-[52px] lg:ml-auto lg:w-full lg:max-w-[704px] lg:self-start", rubrikText ? "lg:mt-14" : "lg:mt-0")}>{bild}</div>
      </div>
    </header>
  );
};

/* ------------------------------------------------------------------ */
/* Titelbild (B6)                                                      */
/* ------------------------------------------------------------------ */

/**
 * Rahmen um ein Titelbild: Rand in der Hintergrundfarbe, am Handy 20 px links und rechts wie der Text (R1.17, P13; Elias SEO99-18: „Bei Base44 siehst du links und
 * rechts noch Rand“). Base44Kopf zieht den Bildplatz am Handy auf volle Breite, der Rand kommt aus diesem Rahmen (wie bei TitelbildStartseiten).
 */
const TitelbildRahmen = ({ children }: { children: ReactNode }) => (
  <div data-vorlage="titelbild-rahmen" className={cn("px-5 md:px-0", GRUND)}>
    {children}
  </div>
);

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
    <TitelbildRahmen>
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
    </TitelbildRahmen>
  );
};

/**
 * Titelbild als Foto-Datei (SEO104, Elias SEO103-04: „die haben immer ein DIN A4 Bild. Keine einzelnen Bilder und Lücken“; SEO103-01, -06, -10): EIN Querformat-Bild 1434 x 858 aus einer Datei,
 * für Dreier, Alternativen, Erfahrung und Versus (Bilder siehe src/data/titelbilder.ts). Rahmen, Rand und Seitenverhältnis wie die anderen Titelbilder (5:3, Ecken 0 wie bei Base44).
 */
export const Base44TitelbildFoto = ({ src, alt, breite, hoehe }: { src: string; alt: string; breite: number; hoehe: number }) => (
  <TitelbildRahmen>
    <img
      data-vorlage="titelbild-foto"
      src={src}
      alt={alt}
      width={breite}
      height={hoehe}
      loading="eager"
      decoding="async"
      fetchPriority="high"
      className="block aspect-[1434/858] w-full object-cover"
    />
  </TitelbildRahmen>
);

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
  logos = [],
  anbieter,
  plaetze,
  alt,
}: {
  zahl: number;
  bezeichnung: string;
  /** Quadratische Logos als Bilddatei (Fondsanbieter beim Halal ETF). */
  logos?: { name: string; src: string }[];
  /**
   * Durchgang 2 (R5, Elias VG24-05 zum Bankkonto: „aus 70 … ohne Zinsen, ohne Dispo. Norisbank … ein bisschen mehr zeigen, wie krass das ist“): statt Bilddateien die
   * Schriftzüge der Anbieter (AnbieterLogo) in drei weißen Kacheln nebeneinander, in der Reihenfolge des Vergleichs.
   */
  anbieter?: AufrufLogo[];
  /**
   * Echte Plätze der Anbieter im Vergleich, in der Reihenfolge von `anbieter` (SEO103-8, Elias VG24-08 bei Versus: „du hast immer noch nicht gezeigt, Nummer 1, welcher
   * Platz Scalable ist und Trade Republic“): steht dann über jeder Kachel „Nr. 11“. Ohne diese Angabe bleibt die Kachel ohne Zahl wie bisher (Bestenlisten).
   */
  plaetze?: number[];
  alt: string;
}) => (
  <TitelbildRahmen>
    <div
      role="img"
      aria-label={alt}
      data-vorlage="titelbild-logos"
      className="relative flex aspect-[705/421] w-full flex-col justify-between overflow-hidden px-5 py-5 text-white md:px-10 md:py-9"
      style={blauMitKorn()}
    >
      <Wordmark inverted className="text-[20px] md:text-[28px]" />
      <p aria-hidden className="font-grotesk font-bold leading-none tracking-[-0.045em] text-[44px] md:text-[84px]">
        <span data-vorlage="titelbild-zahl">{zahl}</span> {bezeichnung}
      </p>
      {anbieter ? (
        <ol aria-hidden className="grid grid-cols-3 gap-2.5 md:gap-4">
          {anbieter.slice(0, 3).map((k, i) => (
            <LogoKachel key={k.id} logo={k} platz={plaetze?.[i] ?? i + 1} platzText={plaetze?.[i] !== undefined ? `Nr. ${plaetze[i]}` : undefined} hoehe="h-[52px] md:h-[88px]" className="shadow-[0_10px_26px_rgb(0_0_0/.2)]" />
          ))}
        </ol>
      ) : (
      <ul aria-hidden className="flex flex-wrap gap-2.5 md:gap-4">
        {logos.map((l) => (
          <li key={l.name} className="grid h-[48px] w-[48px] place-items-center rounded-[10px] bg-white shadow-[0_10px_26px_rgb(0_0_0/.2)] md:h-[84px] md:w-[84px] md:rounded-[14px]">
            <img src={l.src} alt="" aria-hidden width={64} height={64} loading="eager" decoding="async" className="h-[34px] w-[34px] object-contain md:h-[60px] md:w-[60px]" />
          </li>
        ))}
      </ul>
      )}
    </div>
  </TitelbildRahmen>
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
    <div className="container px-5 pt-8 md:px-6 md:pt-11 lg:pt-[71px]">
      <div className="mx-auto max-w-[1360px]">
        {kopf}
        <div
          data-vorlage="raster"
          className="mt-[52px] flex flex-col xl:mt-14 xl:grid xl:grid-cols-[250px_minmax(0,1fr)_250px] xl:gap-x-6 min-[1440px]:grid-cols-[290px_minmax(0,1fr)_290px]"
        >
          {inhalt && <div className="hidden xl:block">{inhalt}</div>}
          <div
            data-vorlage="beitragstext"
            className={cn(
              // VG24-08: mehr Luft vor jeder H2 („Platz zum Atmen“), nur in diesen Beiträgen.
              "[&_h2]:mt-16 md:[&_h2]:mt-20",
              "mx-auto w-full min-w-0 max-w-[760px] xl:mx-0 xl:max-w-none xl:self-start xl:rounded-[16px] xl:border xl:px-10 xl:pb-14 xl:pt-10",
              "xl:border-[hsl(var(--blog-linie))] xl:bg-[hsl(var(--blog-karte))]",
            )}
          >
            {children}
          </div>
          {/* Durchgang 2 (R1, Elias VG24-05: „S Broker muss in der Laptop-Version natürlich die ganze Zeit mitlaufen“): die Karte steht oben in der rechten Spalte
              und klebt unter der Kopfleiste wie das Inhaltsverzeichnis (Base44: die Karte steht in der klebenden Seitenleiste). */}
          {/* SEO103-04 (Elias: „deren Call to Action ist … ein bisschen später erst gekommen, deren erster“): die Karte beginnt 1160 px unter dem Anfang der
              Spalten, so weit wie bei Base44 die Karte „Go ahead. Build it yourself.“ unter dem Anfang der Seitenleiste (gemessen 04.12.2026: 925 → 2085 px,
              best-ai-website-builders, 1470 breit). Danach klebt sie wie bisher. */}
          {/* SEO113-02 (Elias 07.12.: „Normalerweise ist er oben, dann verschwindet er nur bei diesen meine Top 3 Konten und dann kommt er wieder“, neuer als SEO103-04):
              die Karte steht ab oben und blendet sich aus, solange der Block „Meine Top 3“ (data-variante c3) im Bild ist (Base44AufrufRechts). */}
          {rechts && <div className="hidden xl:block">{rechts}</div>}
        </div>
      </div>
    </div>
    {schluss && <div className="mt-24">{schluss}</div>}
    {fuss && (
      <div className="container px-5 pb-16 pt-8 md:px-6 md:pb-24">
        <div className="mx-auto max-w-[1360px]">{fuss}</div>
      </div>
    )}
  </div>
);

/* ------------------------------------------------------------------ */
/* Inhalt links (B17, R5)                                              */
/* ------------------------------------------------------------------ */

/*
 * Runde 5 (Elias SEO102-10: „auf der Laptop-Version des Inhaltsverzeichnisses geht nicht so mit. Beim Geschäftskontovergleich … da geht das
 * Inhaltsverzeichnis mit“): das Verzeichnis kommt wortgleich aus dem Release (fm-release-dez, base44Inhalt.tsx, VG23). Die Beiträge setzen
 * `immerKleben`: klebt immer unter der Kopfleiste und scrollt in sich, wenn es höher als das Fenster ist (Base44 klebt ebenso, top 120 px).
 */
export { Base44Inhalt, type InhaltEintrag } from "@/components/blog/base44Inhalt";

/* ------------------------------------------------------------------ */
/* Aufrufe, alle blau (R4, R6)                                         */
/* ------------------------------------------------------------------ */

const Pfeil = () => (
  <ArrowRight aria-hidden strokeWidth={2.6} className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
);

const AufrufTitel = ({ children, className, dunkel = false }: { children: ReactNode; className?: string; dunkel?: boolean }) => (
  <p className={cn("font-grotesk font-bold tracking-[-0.03em]", dunkel ? "text-[hsl(var(--spark-foreground))]" : "text-white", className)}>{children}</p>
);

/**
 * Eine weiße Logo-Kachel (Reihe im Block und im Schluss ohne Bild). Runde 5 (Elias SEO102-09: „Diese Nummer 1 bei S-Broker, diese 1 sieht auch kacke aus“, Auftrag:
 * „nach Vorbild gestalten oder weg“): Base44 zeigt an keinem Aufruf eine Ziffer, darum keine Platz-Ziffer mehr; die Reihenfolge der Logos bleibt die des Vergleichs.
 * `platz` steht nur noch als Datenattribut für Tests und Messung. `hoehe` ist die Kachelhöhe (Handy und ab md).
 */
const LogoKachel = ({ logo, platz, platzText, hoehe, className }: { logo: AufrufLogo; platz: number; platzText?: string; hoehe: string; className?: string }) =>
  platzText ? (
    // Mit echtem Platz (Titelbild von Versus-Beiträgen): die Zahl steht über der Kachel, nicht darin.
    <li data-logo-platz={platz} className="flex min-w-0 flex-col gap-1.5 md:gap-2">
      <span data-vorlage="titelbild-platz" className="self-center whitespace-nowrap text-[13px] font-bold leading-none tabular-nums text-white md:text-[16px]">
        {platzText}
      </span>
      <div className={cn("flex items-center justify-center overflow-hidden rounded-[12px] bg-white px-1.5 md:px-3", hoehe, className)}>
        <span className="flex w-full min-w-0 justify-center">
          <AnbieterLogo name={logo.name} domain={logo.domain} gross />
        </span>
      </div>
    </li>
  ) : (
    <li data-logo-platz={platz} className={cn("flex items-center justify-center overflow-hidden rounded-[12px] bg-white px-1.5 md:px-3", hoehe, className)}>
      <span className="flex w-full min-w-0 justify-center">
        <AnbieterLogo name={logo.name} domain={logo.domain} gross />
      </span>
    </li>
  );

/** Drei Logos nebeneinander in weißen Kacheln (Form „top3“). */
const LogoReihe = ({ logos, kachel }: { logos: AufrufLogo[]; kachel: string }) => (
  <ol className="my-6 grid grid-cols-3 gap-2.5 md:gap-3.5">
    {logos.slice(0, 3).map((k, i) => (
      <LogoKachel key={k.id} logo={k} platz={i + 1} hoehe="h-[80px] md:h-[88px]" className={kachel} />
    ))}
  </ol>
);

export type AufrufForm = "top3" | "match" | "eins";

/**
 * Flächen der Aufrufe im Text (Elias SEO103-04/05/09, ENDSYSTEM 1.7): Blau und Gelb aus index.css (--primary, --spark) mit Körnung wie bisher, Grau ist der Seitengrund
 * von Base44 (238,236,235, Elias SEO103-09: „Grau finde ich richtig geil … das sieht richtig so sauber aus“), Beige der Kasten im Text bei Base44 (221,216,210). Grau und
 * Beige ohne Körnung, wie bei Base44.
 */
export type AufrufFlaeche = "blau" | "gelb" | "beige" | "grau";
export const AUFRUF_FLAECHE_STIL: Record<AufrufFlaeche, CSSProperties> = {
  blau: blauMitKorn(),
  gelb: blauMitKorn("hsl(var(--spark))"),
  beige: { backgroundColor: "rgb(221, 216, 210)" },
  grau: { backgroundColor: "rgb(238, 236, 235)" },
};
const FLAECHE_SCHRIFT: Record<AufrufFlaeche, string> = {
  blau: "text-white",
  gelb: "text-[hsl(var(--spark-foreground))]",
  beige: "text-[hsl(var(--spark-foreground))]",
  grau: "text-[hsl(var(--spark-foreground))]",
};
const FLAECHE_SATZ: Record<AufrufFlaeche, string> = { ...FLAECHE_SCHRIFT, blau: "text-white/90" };
const flaecheHell = (f: AufrufFlaeche) => f === "beige" || f === "grau";
/** Weiße Kachel auf heller Fläche mit feinem Rand und weichem Schatten, auf Blau und Gelb mit dem kräftigen wie bisher. */
const kachelStil = (f: AufrufFlaeche, gross = true) =>
  flaecheHell(f)
    ? "border border-[#e6e8ee] shadow-[0_4px_14px_rgb(15_23_42/.10)]"
    : gross
      ? "shadow-[0_10px_26px_rgb(0_0_0/.18)]"
      : "shadow-[0_8px_22px_rgb(0_0_0/.16)]";

/**
 * Welche Fläche ein Aufruf ohne eigene Angabe bekommt: die Rolle im Beitrag entscheidet, so sehen zwei Blöcke hintereinander nie gleich aus (Elias SEO103-04: „wenn wir den
 * Call to Action immer gleich aussehen lassen, dann wird sich die Person vollgespammt fühlen“; ENDSYSTEM R1.49). Die Reihenfolge im Beitrag ist Top 3 (gelb, blauer Knopf,
 * R1.40), Selbsttest (blau), Platz 1 (grau), Schluss (blau), Karte rechts (blau, Elias SEO104-00: rechts-a „passt“). Steht ein Block anders (neue Beitragsart), gilt:
 * nie dieselbe Fläche wie der Block davor; Ausweichfarbe für Top 3 beige, für Platz 1 blau; Grau und Beige nie nebeneinander.
 * Ein Test (aufrufFarben.test.tsx) liest die Folge aller zehn Beiträge.
 */
export const FLAECHE_JE_FORM: Record<AufrufForm, AufrufFlaeche> = { top3: "gelb", match: "blau", eins: "grau" };

/** Titel des Selbsttest-Aufrufs, für alle Beiträge gleich (Elias SEO103-09: „Was könnte jemanden, der das liest und sich wahrscheinlich nicht so gut auskennt, richtig überzeugen? … Anfänger, günstig“). Die Zahl kommt aus den Daten. */
export const selbsttestTitel = (art: "depot" | "konto", anzahl: number) =>
  art === "konto" ? `Welches der ${anzahl} Konten passt zu dir?` : `Günstig starten? Welches der ${anzahl} Depots passt zu dir?`;

/**
 * Aufruf im Text, alle drei Formen mit Fläche je Rolle (FLAECHE_JE_FORM) und gelbem oder blauem Knopf. Seit Runde 3 ohne Etikett „Werbung“ (ein Hinweis steht unten im Beitrag).
 *  - „top3“: gelb mit blauem Knopf (R1.40), drei Logos nebeneinander, mittig.
 *  - „match“: Selbsttest als Karte im Look des Tests (selbsttestKarte.tsx, Elias SEO103-03 bis -05), blau mit gelbem Knopf; `art` wählt Depot-Karte oder Konto-Karte.
 *  - „eins“: grau mit gelbem Knopf, nur das Logo der Nr. 1 (Elias SEO103-09), Titel nennt Platz und Zahl aus den Daten. Übergibt `logos` mit der Nr. 1 vorn.
 * Die Form „top3-zwei“ (Logos als Zeilen, hinten) ist seit Runde 5 entfernt (Elias SEO102-09: zu viele Aufrufe hinten; SEO102-15: kein Mix aus alt und neu).
 * „top3“ führt standardmäßig auf das Top-3-Freebie (TOP3_ZIEL, R1.43), sonst auf den Depot-Vergleich (DEPOT_AUFRUF_ZIEL); „match“ übergibt das Ziel des Checks.
 */
export const Base44Aufruf = ({
  form = "top3",
  titel,
  satz,
  knopfText,
  ziel,
  stelle = "text-25",
  logos,
  partner = false,
  erster = false,
  flaeche,
  art = "depot",
  hinweis,
}: {
  form?: AufrufForm;
  titel: string;
  /** Ein Satz unter dem Titel („top3“ und „eins“, nicht bei „match“: R1.54). */
  satz?: string;
  knopfText: string;
  ziel?: string;
  stelle?: string;
  /** Die drei Logos; ohne Angabe die drei vorderen Depots des Depot-Vergleichs. Wer ein anderes `ziel` hat, übergibt die Anbieter, die dort vorn stehen. */
  logos?: AufrufLogo[];
  /** `ziel` ist ein Partnerlink (/out/<kurzname>): rel sponsored, Sternchen am Knopftext. */
  partner?: boolean;
  /** Der erste Aufruf des Beitrags (Marke für Tests und Messung; die Fläche kommt aus der Rolle). */
  erster?: boolean;
  /** Eigene Fläche statt der Rolle (FLAECHE_JE_FORM), wenn die Reihenfolge eines Beitrags anders ist. */
  flaeche?: AufrufFlaeche;
  /** Nur „match“: Depot-Karte (Standard) oder Konto-Karte. */
  art?: "depot" | "konto";
  /** Pflichtsatz direkt unter dem Knopf in Textgröße (SEO117 R5: Risikohinweis von flatex an jedem Knopf zu flatex, financeAds 30.11.2026). */
  hinweis?: ReactNode;
}) => {
  const drei = logos ?? standardLogos();
  // R1.43: jeder Top-3-Aufruf führt auf das Top-3-Freebie; die übrigen Formen (Platz 1 übergibt den Partnerlink, „match“ den Check) bringen ihr Ziel mit, sonst der Depot-Vergleich.
  ziel = ziel ?? (form === "top3" ? TOP3_ZIEL : DEPOT_AUFRUF_ZIEL);
  const f = flaeche ?? FLAECHE_JE_FORM[form];
  const gelb = f === "gelb";
  // Runde 5 (Elias SEO102-14: „der Stern … ist irgendwie nicht so gut“): Knöpfe tragen kein Sternchen mehr, der Hinweis unten nennt sie (PartnerHinweis).
  const knopf = knopfText;
  if (form === "match") {
    const link = (
      <AufrufLink ziel={ziel} partner={partner} mess={{ fassung: "m2", platz: stelle }} className={gelb ? KNOPF_KARTE_BLAU : KNOPF_KARTE_GELB}>
        {knopf}
        <Pfeil />
      </AufrufLink>
    );
    const Karte = art === "konto" ? SelbsttestKontoKarte : SelbsttestDepotKarte;
    return <Karte titel={titel} knopf={link} stil={AUFRUF_FLAECHE_STIL[f]} schrift={FLAECHE_SCHRIFT[f]} flaeche={f} erster={erster} />;
  }
  // VG24-08 (Elias: „Du hast alles wieder richtig gequetscht … Gib denen noch ein bisschen Platz zum Atmen“): mehr Luft über und unter jedem Block.
  return (
    <aside
      data-vorlage="aufruf-block"
      data-form={form}
      data-flaeche={f}
      data-erster={erster ? "ja" : undefined}
      aria-label={titel}
      className={cn("my-16 max-w-[640px] rounded-[16px] px-6 py-8 text-center md:my-20 md:px-9 md:py-10", FLAECHE_SCHRIFT[f])}
      style={AUFRUF_FLAECHE_STIL[f]}
    >
      <AufrufTitel dunkel={f !== "blau"} className="text-[28px] leading-[32px] [text-wrap:balance] md:text-[32px] md:leading-[36px]">{titel}</AufrufTitel>
      {satz && <p className={cn("mx-auto mt-3 max-w-[460px] text-[16px] leading-6", FLAECHE_SATZ[f])}>{satz}</p>}
      {form === "eins" ? (
        <EinLogo logo={drei[0]} hoehe="h-[80px] md:h-[88px]" className={cn("mx-auto my-6 w-[200px] md:w-[230px]", kachelStil(f))} />
      ) : (
        <LogoReihe logos={drei} kachel={kachelStil(f)} />
      )}
      <AufrufLink
        ziel={ziel}
        partner={partner}
        mess={{ fassung: form === "eins" ? "e1" : "c3", platz: stelle }}
        ariaLabel={form === "eins" && !knopf.includes(drei[0].name) ? `${knopf} bei ${drei[0].name}` : undefined}
        className={gelb ? KNOPF_BLAU : KNOPF_GELB}
      >
        {knopf}
        <Pfeil />
      </AufrufLink>
      {hinweis && <p className={cn("mx-auto mt-4 max-w-[460px] text-[16px] leading-6", FLAECHE_SATZ[f])}>{hinweis}</p>}
    </aside>
  );
};

/**
 * Aufruf als fetter Satz mit Link (Runde 5, gezählt in base44-aufrufe-zaehlung.md): Base44 setzt zwischen Banner vorn und Schluss keinen Knopf, sondern nur einen
 * fetten Satz mit Link, etwa alle 5.000 bis 8.000 px („Not sure what to ask your AI builder? Check out …“, „Want to see how this works in practice? Check out …“).
 * Frage fett, Link mit Pfeil, keine Fläche.
 */
export const Base44SatzAufruf = ({
  frage,
  linkText,
  ziel = DEPOT_AUFRUF_ZIEL,
  stelle,
  partner = false,
}: {
  frage: string;
  linkText: string;
  ziel?: string;
  stelle: string;
  partner?: boolean;
}) => (
  <Fliesstext>
    <p data-vorlage="aufruf-satz">
      <strong>
        {frage}{" "}
        <AufrufLink
          ziel={ziel}
          partner={partner}
          mess={{ fassung: "satz", platz: stelle }}
          className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
        >
          {linkText}
          {partner ? "*" : ""} →
        </AufrufLink>
      </strong>
    </p>
  </Fliesstext>
);

/**
 * Ein Logo allein in einer weißen Kachel, ohne Platz-Ziffer (Runde 5, Elias SEO102-09: „Diese Nummer 1 bei S-Broker, diese 1 sieht auch kacke aus“; Base44 zeigt
 * im Schluss Bilder, nie eine Ziffer). Für Schluss und Karte rechts, wenn der Knopf zu einem Anbieter führt.
 */
const EinLogo = ({ logo, hoehe, className }: { logo: AufrufLogo; hoehe: string; className?: string }) => (
  <span aria-hidden data-ein-logo className={cn("flex items-center justify-center overflow-hidden rounded-[10px] bg-white px-3", hoehe, className)}>
    <span className="flex w-full min-w-0 justify-center">
      <AnbieterLogo name={logo.name} domain={logo.domain} gross />
    </span>
  </span>
);

/**
 * Karte rechts (Elias SEO100-06: „den Call to Action kannst du dann rechts machen … bei uns blau“), klebt unter der Kopfleiste, solange der Text läuft. Gehört in
 * `rechts` von `Base44Seite` (nur ab xl sichtbar). Runde 5 (Elias SEO102-09: „Entdecke unsere Nummer 1. Jetzt hast du es einfach als gesetzt genommen … Guck mal
 * wirklich, was die Anbieter haben“): Base44 hat keine Karte „unsere Nr. 1“. Seine Karte in der Seitenleiste wiederholt den Schluss („Go ahead. Build it yourself.“
 * und „Start building“, gezählt in base44-aufrufe-zaehlung.md); darum zeigt diese Karte denselben Titel, dasselbe Logo und denselben Knopf wie `Base44Schluss`.
 * Am Handy gibt es sie nicht (Base44 auch nicht), dort steht nur der Schluss. Durchgang 2 (Elias VG24-05: „S Broker muss in der Laptop-Version natürlich die ganze Zeit
 * mitlaufen“, neuer als SEO102-14): sie klebt unter der Kopfleiste (top 100 px wie das Inhaltsverzeichnis) und läuft in allen drei Beiträgen mit.
 */
export const Base44AufrufRechts = ({
  titel,
  knopfText,
  ziel = DEPOT_AUFRUF_ZIEL,
  logo,
  partner = false,
  flaeche = "blau",
  hinweis,
}: {
  titel: string;
  knopfText: string;
  ziel?: string;
  /** Das Logo des Anbieters, zu dem der Knopf führt (wie im Schluss). */
  logo?: AufrufLogo;
  /** `ziel` ist ein Partnerlink (/out/<kurzname>): rel sponsored, Sternchen am Knopftext. */
  partner?: boolean;
  /** Blau (Elias SEO104-00: Karte rechts A „passt“); Beige als Ausweichfarbe (SEO103-05: „an der Seite entweder blau oder beige“). */
  flaeche?: "blau" | "beige";
  /** Pflichtsatz unter dem Knopf in Textgröße (SEO117 R5: Risikohinweis von flatex). */
  hinweis?: ReactNode;
}) => {
  const karte = useRef<HTMLElement>(null);
  const { versatz, weg } = useTop3Kante(karte);
  return (
  <aside
    ref={karte}
    data-vorlage="aufruf-rechts"
    data-flaeche={flaeche}
    data-versteckt={weg ? "ja" : undefined}
    data-versatz={versatz !== 0 ? String(Math.round(versatz)) : undefined}
    aria-label={titel}
    aria-hidden={weg || undefined}
    className={cn("sticky top-[100px] rounded-[16px] px-5 pb-6 pt-5", weg && "pointer-events-none", FLAECHE_SCHRIFT[flaeche])}
    style={{ ...AUFRUF_FLAECHE_STIL[flaeche], transform: versatz !== 0 ? `translateY(${Math.round(versatz)}px)` : undefined }}
  >
    <AufrufTitel dunkel={flaeche !== "blau"} className="text-[22px] leading-[27px] [text-wrap:balance]">{titel}</AufrufTitel>
    {logo && <EinLogo logo={logo} hoehe="h-[64px]" className={cn("my-5", kachelStil(flaeche, false))} />}
    <AufrufLink
      ziel={ziel}
      partner={partner}
      mess={{ fassung: "b44-rechts", platz: "rechts" }}
      ariaLabel={logo ? `${knopfText} bei ${logo.name}` : undefined}
      className={cn(KNOPF_GELB, !logo && "mt-5")}
    >
      {knopfText}
      <Pfeil />
    </AufrufLink>
    {hinweis && <p className="mt-3 text-[16px] leading-6">{hinweis}</p>}
  </aside>
  );
};

/** Klebe-Höhe der Karte (top-[100px]) und Luft zwischen Karte und Top-3-Block. */
const KARTE_OBEN = 100;
const KARTE_LUFT = 24;

/**
 * Versatz der Karte rechts an einem Block „Meine Top 3“ (Elias SEO118-09, 09.12.2026: „läuft mit … hält genau an der Oberkante von meiner Halal Top 3 … und kommt
 * … darunter wieder“). Rein aus der Lage, ohne Zeitverzug: Kommt der Block von unten, bleibt die Karte genau über seiner Oberkante stehen und scrollt mit ihr weg;
 * ist die Oberkante oben vorbei, sitzt die Karte genau unter seiner Unterkante und läuft mit ihr hoch, bis sie wieder an ihrer Klebe-Höhe ist. So überdeckt sie
 * den Block nie und verschwindet nicht schon, wenn der Block erst unten ins Bild kommt (vorher IntersectionObserver: zu früh weg, zu spät zurück).
 * `weg`: die Karte steht ganz außerhalb des Bildes. Rechnet bei Scroll und Größenänderung, je Bild einmal.
 */
export const top3Versatz = (bloecke: { top: number; bottom: number }[], hoehe: number, oben = KARTE_OBEN): number => {
  for (const r of bloecke) {
    if (r.bottom + KARTE_LUFT <= oben) continue;
    if (r.top >= oben) return Math.min(0, r.top - KARTE_LUFT - hoehe - oben);
    return Math.max(0, r.bottom + KARTE_LUFT - oben);
  }
  return 0;
};

function useTop3Kante(karte: { current: HTMLElement | null }): { versatz: number; weg: boolean } {
  const [lage, setLage] = useState({ versatz: 0, weg: false });
  useEffect(() => {
    if (typeof window === "undefined") return;
    let rahmen = 0;
    const rechnen = () => {
      cancelAnimationFrame(rahmen);
      rahmen = requestAnimationFrame(() => {
        const el = karte.current;
        // Am Handy ist die Spalte ausgeblendet: nichts rechnen.
        if (!el || el.offsetParent === null) return;
        const bloecke = Array.from(document.querySelectorAll('[data-vorlage="aufruf-block"][data-form="top3"], [data-vorlage="aufruf-block"][data-variante="c3"]')).map((b) =>
          b.getBoundingClientRect(),
        );
        const h = el.offsetHeight;
        // Lage ohne den eigenen Versatz: oben auf der Seite klebt die Karte noch nicht und steht tiefer als 100 px.
        // Der gezeichnete Versatz steht in data-versatz (gerundet wie im transform).
        const natuerlich = el.getBoundingClientRect().top - Number(el.dataset.versatz ?? 0);
        const versatz = Math.round(top3Versatz(bloecke, h, natuerlich));
        const oben = natuerlich + versatz;
        const weg = versatz !== 0 && (oben + h <= 0 || oben >= window.innerHeight);
        setLage((alt) => (alt.versatz === versatz && alt.weg === weg ? alt : { versatz, weg }));
      });
    };
    rechnen();
    window.addEventListener("scroll", rechnen, { passive: true });
    window.addEventListener("resize", rechnen);
    return () => {
      cancelAnimationFrame(rahmen);
      window.removeEventListener("scroll", rechnen);
      window.removeEventListener("resize", rechnen);
    };
  }, [karte]);
  return lage;
}


/* ------------------------------------------------------------------ */
/* Foto, Link, Eintrag (B13 bis B15, R8, R9)                           */
/* ------------------------------------------------------------------ */

export type EintragFoto = { src: string; alt: string; breite: number; hoehe: number };

/**
 * Bildschirmfoto einer Anbieterseite über die volle Textbreite (Elias SEO100-06: „Ecken auch gut abgerundet … ästhetischer“): Ecken 16 px,
 * kein Rahmen, keine Unterzeile, unverändert (nur oben angeschnitten auf 16 : 9). Nur Haupt-Screenshots der Anbieterseiten.
 */
export const Base44Foto = ({ foto, className }: { foto: EintragFoto; className?: string }) => (
  <figure className={cn("mb-6 [h2+&]:mt-5 [h3+&]:mt-5", className)}>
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
    <h3 className={cn(GROTESK, "mb-5 mt-12 scroll-mt-24 text-[24px] leading-[32px] tracking-[-0.03em]")}>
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
        <ul className="mt-6">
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
 * Schluss wie Base44 („Go ahead. Build it yourself.“), Runde 5 nach Ansehen am Ende der Seite (Elias SEO102-14: „Wenn ich jetzt auf Base44 gehe, was ist da am Ende? Wie ist
 * es aufgebaut?“, Maße in base44-aufrufe-zaehlung.md): eine blaue Fläche über die ganze Breite, oben der Titel groß und zentriert, darunter Bilder des Produkts,
 * darunter ein kurzer Aufruf („Start building“, zwei Wörter). Kein Satz, keine Ziffer, keine Zeile „Unsere Nr. 1“. Unser Bild ist die Seite des Anbieters, zu dem der
 * Knopf führt (`bild`), damit der Leser sieht, wohin er klickt; der Knopf bleibt gelb (B24) und kurz. Ohne `bild` stehen wie bisher die drei Logos.
 */
export const Base44Schluss = ({
  titel,
  knopfText,
  ziel,
  stelle = "schluss",
  logos,
  partner = false,
  bild,
  logo,
  anbieter,
  hinweis,
  grund,
}: {
  titel: string;
  knopfText: string;
  ziel: string;
  stelle?: string;
  /** Pflichtsatz unter dem Knopf in Textgröße (SEO117 R5: Risikohinweis von flatex). */
  hinweis?: ReactNode;
  /** Warum der Anbieter Platz 1 ist, direkt unter dem Titel (Elias SEO118-09: der Aufruf zu Platz 1 kommt nur nach der Erklärung, warum er Platz 1 ist). */
  grund?: string;
  /** Die drei Logos im Schluss, wenn kein `bild` da ist; ohne Angabe die drei vorderen Depots des Depot-Vergleichs. */
  logos?: AufrufLogo[];
  /** `ziel` ist ein Partnerlink (/out/<kurzname>): rel sponsored. */
  partner?: boolean;
  /** Bildschirmfoto der Seite, zu der der Knopf führt (wie die Produktbilder im Base44-Schluss). */
  bild?: { src: string; alt: string; breite: number; hoehe: number };
  /** Ohne `bild`: nur das Logo des Anbieters, zu dem der Knopf führt (ohne Ziffer). */
  logo?: AufrufLogo;
  /** Name des Anbieters, zu dem der Knopf führt: steht im zugänglichen Namen des Knopfs, weil der kurze Knopftext ihn nicht nennt. */
  anbieter?: string;
}) => {
  const drei = (logos ?? standardLogos()).slice(0, 3);
  return (
    <aside
      data-vorlage="schluss-aufruf"
      data-flaeche="blau"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-16 text-center text-white md:min-h-[690px] md:px-10 md:py-24"
      style={blauMitKorn()}
    >
      <p className="mx-auto max-w-[980px] font-grotesk font-bold leading-[1.02] tracking-[-0.045em] [text-wrap:balance]" style={{ fontSize: "clamp(34px, 4.4vw, 62px)" }}>
        {titel}
      </p>
      {grund && (
        <p data-vorlage="platz-eins-grund" className="mx-auto mt-5 max-w-[640px] text-[18px] leading-7 text-white/90 [text-wrap:pretty] md:mt-6 md:text-[20px] md:leading-8">
          {grund}
        </p>
      )}
      {bild ? (
        <img
          src={bild.src}
          alt={bild.alt}
          width={bild.breite}
          height={bild.hoehe}
          loading="lazy"
          decoding="async"
          data-schluss-bild
          className="mt-10 w-full max-w-[300px] rounded-[6px] bg-white object-cover object-top shadow-[0_14px_34px_rgb(0_0_0/.25)] md:mt-12 md:max-w-[560px]"
        />
      ) : logo ? (
        <EinLogo logo={logo} hoehe="h-[88px] md:h-[112px]" className="mt-10 w-[210px] shadow-[0_14px_34px_rgb(0_0_0/.2)] md:mt-12 md:w-[240px]" />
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
        ariaLabel={anbieter ? `${knopfText} bei ${anbieter}` : undefined}
        className={cn(KNOPF_GELB, "mt-10 w-auto px-10 md:mt-12")}
      >
        {knopfText}
        <ArrowRight aria-hidden strokeWidth={2.6} className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
      </AufrufLink>
      {hinweis && <p className="mt-4 text-[16px] leading-6">{hinweis}</p>}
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
