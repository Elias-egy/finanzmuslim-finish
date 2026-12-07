import { Fragment, isValidElement, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Facebook, Instagram, Link2, Linkedin, Youtube } from "lucide-react";
import eliasPortrait from "@/assets/elias-autor.webp";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { TOP3_ZIEL } from "@/config/top3Ziel";
import { BIO, Etikett, ExternLink, GOOGLE_QUELLE, INSTAGRAM, LINKEDIN, SITE, Titelbild, YOUTUBE } from "@/components/blog/bausteine";
import { ANBIETER_LOGOS } from "@/data/anbieterLogos";
import { quellenZeilen, type QuellenEintrag } from "@/data/beitragQuellen";
import { BROKER_KARTEN, type BrokerKarte } from "@/data/brokerFreebie";
import { BROKER_PLAETZE } from "@/data/brokerSeitePlaetze";
import { depotAnzahl, depotOhneZinsen, depotReihe, depotVorn } from "@/data/depotRatgeber";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { ereignis } from "@/lib/messung";
import { cn } from "@/lib/utils";

/**
 * Bausteine für den neuen, ruhigen Blog-Aufbau (SEO99, Bauplan ~/.claude/handoffs/seo99-setup/bauplan-bausteine.md mit dem Nachtrag
 * „Luft und Hintergrund wie Base44“; Varianten und Maße aus fm-localhost-regler/plan/element-vergleich.html: H2, K1, W1, L2, B1, I1, V1,
 * A1, T1, S1, F1). `bausteine.tsx` bleibt unverändert, damit die bestehenden Beiträge weiterlaufen; was dort schon da ist (Titelbild,
 * Werbung, useAktiv), kommt von dort. Farben nur über die Variablen aus index.css. Der Grund des Beitrags steht an einem Ort:
 * `--blog-grund` und `--blog-kasten` in index.css (H1, H2 oder H3 ist dort eine Zeile). Nur die Körnung und das Bildzeichen in A1
 * tragen den Wert aus dem Bauplan.
 */

/** Grund, Kasten, Karte, Text, Linie und zweiter Akzent des Blogs (index.css, hell und dunkel, ein Ort für die Wahl). */
const GRUND = "bg-[hsl(var(--blog-grund))]";
const KASTEN = "bg-[hsl(var(--blog-kasten))]";
const KARTE = "bg-[hsl(var(--blog-karte))]";
const LINIE = "border-[hsl(var(--blog-linie))]";
const TEXT_FARBE = "text-[hsl(var(--blog-text))]";
/** Zweiter Akzent (Gold aus --spark): nur kleine Marken, nie Text auf hellem Grund, nie Klickbares. */
const AKZENT = "bg-[hsl(var(--blog-akzent))]";
const AKZENT_TEXT = "text-[hsl(var(--blog-akzent-text))]";
/** Opaker Kopfgrund für Tabellen: ein Hauch dunkler als der Grund, damit die klebende erste Spalte nichts durchscheinen lässt. */

/** Markierung im Text (G1: helles Gold hinter wichtigen Wörtern), zum Beispiel `<mark className={MARKIERUNG}>…</mark>`. */
export const MARKIERUNG = "rounded-[3px] bg-[hsl(var(--blog-markierung))] px-[3px] text-inherit";

/**
 * Runde 3 (Elias SEO99-13: „auf jeden Fall gefällt mir die groteske Schrift … Also S2“): Überschriften in Inter 600, eng gesetzt wie
 * die Fassung S2 der Werkstatt (H1 und H2 −0,045 em; kleinere Überschriften etwas weiter, damit sie lesbar bleiben). Inter liegt lokal
 * in public/fonts (index.css, `.font-grotesk`). Der Fließtext bleibt Figtree. Alte Beiträge (bausteine.tsx) unverändert.
 */
const TITEL_SCHRIFT = "font-grotesk font-semibold text-foreground tracking-[-0.045em]";

/** Ziel aller Top-3-Knöpfe und der Seitenkarte R2 (Wert und Begründung in src/config/top3Ziel.ts, eine Stelle auch für die Kopfleiste). */
export { TOP3_ZIEL };
/** Ziel der Match-Knöpfe (C1, C6, R1): der Halal-Finanz-Check auf dem Depot-Weg, wie MatchKnopf in bausteine.tsx. */
export const MATCH_ZIEL = "/check?art=depot";

/** Überschrift der zweiten Ebene (Inter 600, 32/38 wie Base44, auch am Handy; SEO103 Nacht Luft am Handy): 56 px darüber, 16 px darunter. */
export const H2 = ({ id, children, className }: { id: string; children: ReactNode; className?: string }) => (
  <h2 id={id} className={cn(TITEL_SCHRIFT, "mb-4 mt-14 scroll-mt-24 text-[32px] leading-[38px]", className)}>
    {children}
  </h2>
);

/**
 * H3 als sichtbare kleine Zwischenüberschrift (24/32 wie Base44, SEO103 Nacht): 40 px darüber, 12 px darunter, damit ein langer Abschnitt
 * öfter eine Stufe bekommt (Elias SEO99-11: „sehr viel Text und wenig Überschriften“). Mit `id` erscheint sie eingerückt im Inhalt.
 */
export const H3 = ({ id, children }: { id?: string; children: ReactNode }) => (
  <h3 id={id} className={cn(TITEL_SCHRIFT, "mb-3 mt-10 scroll-mt-24 text-[24px] leading-[32px] tracking-[-0.03em]")}>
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

/** Kennzeichen eines Aufruf-Knopfs für die Messung: Fassung (c1, c3, c5, c6, r1, r2, s1) und Platz im Beitrag. */
type Messpunkt = { fassung: string; platz: string };

/**
 * Interner Link oder, bei vollständiger Adresse, normaler Link. Mit `mess` trägt der Knopf `data-aufruf-fassung` und
 * `data-aufruf-platz` (für die Klick-Aufnahme von PostHog) und sendet beim Klick das feste Ereignis `blog_aufruf_klick` über
 * `ereignis` aus src/lib/messung.ts, dieselbe Funktion wie bei den Partnerklicks (nur mit Einwilligung).
 */
const Ziel = ({ ziel, className, children, mess }: { ziel: string; className?: string; children: ReactNode; mess?: Messpunkt }) => {
  const { pathname } = useLocation();
  const kennung = mess ? { "data-aufruf-fassung": mess.fassung, "data-aufruf-platz": mess.platz } : {};
  const klick = mess ? () => ereignis("blog_aufruf_klick", { fassung: mess.fassung, beitrag: pathname, platz: mess.platz, ziel }) : undefined;
  return /^https?:/.test(ziel) ? (
    <a href={ziel} className={className} rel="noopener noreferrer" onClick={klick} {...kennung}>
      {children}
    </a>
  ) : (
    <Link to={ziel} className={className} onClick={klick} {...kennung}>
      {children}
    </Link>
  );
};

/**
 * Die drei Anbieter der Top-3-Seite (TOP3_ZIEL), in der Reihenfolge, in der sie dort stehen: Platz 1 bis 3 des Depot-Vergleichs
 * (`brokerSeitePlaetze.ts`, wie die Seite /vorlagen/broker-vergleich). So zeigt jeder Top-3-Aufruf genau die drei, die der Leser
 * nach dem Klick sieht.
 */
export const topDreiSeite = (): BrokerKarte[] => [...BROKER_PLAETZE];

/** Smartbroker+ als Bild im Match (Elias SEO99-13: „nicht Flatex … sondern Smartbroker … das Logo bisschen größer mit dem Plus“). */
const matchAnbieter = (): BrokerKarte | undefined => BROKER_KARTEN.find((k) => k.out === "smartbroker");

/** Pfeil im Knopf (Base44-Block, Elias SEO99-13: „da kannst du den Pfeil auch kopieren“): kräftiger Pfeil, rückt beim Überfahren. */
const KnopfPfeil = ({ className }: { className?: string }) => (
  <ArrowRight aria-hidden strokeWidth={2.6} className={cn("h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none", className)} />
);

/**
 * Ausschnitt eines Match-Ergebnisses als Bild (C1, C6, R1), ohne erfundene Zahl (Elias SEO99-13: „Flatex 94% … das ist noch nicht so
 * krass“): Smartbroker+ mit seinem grünen Plus und Schriftzug auf Schwarz, darunter bis zu drei echte Punkte aus dem Depot-Vergleich
 * (Halal ETFs und Fonds, Sparplan ab, Zinsen aufs Guthaben nur mit Beleg „gut“). `punkte` begrenzt die Zahl der Zeilen.
 */
const MatchErgebnis = ({ punkte = 3, kopf = "Dein Ergebnis", className }: { punkte?: number; kopf?: string; className?: string }) => {
  const k = matchAnbieter();
  if (!k) return null;
  const schriftzug = ANBIETER_LOGOS[k.domain]?.datei;
  const zeilen = [
    k.etfs ? `${k.etfs} Halal ETFs und Fonds` : null,
    k.zinsfrei ? "Keine Zinsen auf dein Guthaben" : null,
    k.sparplanAb ? `Sparplan ab ${k.sparplanAb}` : null,
  ].filter((z): z is string => Boolean(z));
  return (
    <div className={className} aria-hidden>
      {kopf && <p className="text-[12px] font-black uppercase tracking-[0.1em] text-primary">{kopf}</p>}
      <div className="mt-2 flex items-center gap-2.5 rounded-[12px] bg-[#0b0b0b] px-2.5 py-2">
        <img src="/blog/bausteine/smartbrokerplus-zeichen.png" alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-[8px]" />
        {schriftzug ? <img src={schriftzug} alt="" className="h-[15px] w-auto min-w-0" /> : <span className="text-[15px] font-extrabold text-white">{k.name}</span>}
      </div>
      {punkte > 0 && (
        <ul className="mt-2.5 space-y-1.5">
          {zeilen.slice(0, punkte).map((z) => (
            <li key={z} className="flex items-start gap-1.5 text-[13px] font-bold leading-[17px] text-neutral-900">
              <span className="mt-px grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[hsl(var(--gain))] text-white">
                <Check className="h-2.5 w-2.5" strokeWidth={4} />
              </span>
              {z}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const KNOPF_BLAU =
  "inline-flex min-h-[52px] items-center justify-center gap-2.5 whitespace-nowrap rounded-[10px] bg-primary px-6 py-2 text-center leading-[22px] text-[17px] font-extrabold text-primary-foreground transition-colors hover:bg-primary-hover";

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


/* ------------------------------------------------------------------ */
/* Rahmen und Fließtext                                                */
/* ------------------------------------------------------------------ */

/**
 * Seitenrahmen eines Beitrags: heller Grund über die ganze Breite (`--blog-grund`), darin der Kopf, darunter links das
 * Inhaltsverzeichnis (ab xl, 290 px), 110 px Lücke, rechts die Textspalte (760 px), ganz unten optional der Schluss-Aufruf über die
 * ganze Inhaltsbreite. Runde 2 (Elias SEO99-11: „guck mal, ob rechts wirklich auch gar kein Platz mehr ist“): Kopf, Titelbild,
 * Textspalte und Tabellen enden rechts an derselben Kante, der Rand rechts ist so breit wie links (bei 1440 je 140 px). Das Titelbild
 * läuft nicht mehr bis an den Fensterrand. Am Handy steht alles untereinander, der Seitenrand ist dort 16 px.
 *
 * Runde 3 (Elias SEO99-13: „die erste Seite ist komplett Pause. Und dann werden die reingedroppt … links der Content und rechts die
 * Hook“, „Immer ein Einleitungssatz … einen kleinen Untertitel, einen Zweizeiler“): neue Stelle `einstieg` für einen kurzen Satz oder
 * Zweizeiler in größerer Schrift (Inter 23/35 am Laptop, 20/31 am Handy). Er steht in der ersten Zeile unter dem Kopf rechts neben dem
 * Inhaltsverzeichnis, vor dem Text; am Handy direkt nach Titel, Bild und Datum, noch vor der Zeile „Inhalt“. Oben 71 px Luft bis zum
 * Pfad wie Base44 (Pfad bei 139 px Seitenhöhe).
 * Aufruf: `<BeitragsRahmen kopf={<BeitragsKopf … />} leiste={<InhaltLinks … />} einstieg="Ein Satz, der die Suchfrage beantwortet." schluss={…}>`
 */
export const BeitragsRahmen = ({
  kopf,
  leiste,
  einstieg,
  schluss,
  children,
}: {
  kopf: ReactNode;
  leiste?: ReactNode;
  /** Kurzer Einstiegssatz oder Zweizeiler über dem Text, in größerer Schrift. */
  einstieg?: ReactNode;
  schluss?: ReactNode;
  children: ReactNode;
}) => (
  <div data-vorlage="beitragsrahmen" className={cn("overflow-x-clip", GRUND)}>
    <div className="container px-4 pb-16 pt-8 md:px-6 md:pb-24 md:pt-11 lg:pt-[71px]">
      <div className="mx-auto max-w-[1160px]">
        {kopf}
        <div className="mt-8 flex flex-col xl:mt-20 xl:grid xl:grid-cols-[290px_minmax(0,760px)] xl:grid-rows-[auto_1fr] xl:gap-x-[110px]">
          {einstieg && (
            <div
              data-vorlage="einstieg"
              className="order-1 mx-auto mb-8 w-full max-w-[760px] font-grotesk text-[20px] font-normal leading-[31px] tracking-[-0.015em] text-foreground md:text-[23px] md:leading-[35px] xl:col-start-2 xl:row-start-1 xl:mx-0 xl:mb-11 [&_p+p]:mt-3"
            >
              {einstieg}
            </div>
          )}
          {leiste && <div className="order-2 xl:col-start-1 xl:row-span-2 xl:row-start-1 [&>*]:h-full">{leiste}</div>}
          <div data-vorlage="beitragstext" className="order-3 mx-auto w-full min-w-0 max-w-[760px] xl:col-start-2 xl:row-start-2 xl:mx-0">
            {children}
          </div>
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

/** Ein Punkt in „Das Wichtigste“: ein ganzer Satz (Text oder Knoten) oder, wie im alten Baustein, Leitwort und Rest. */
export type WichtigPunkt = ReactNode | { lead: ReactNode; text: ReactNode };

const istLeitPunkt = (p: WichtigPunkt): p is { lead: ReactNode; text: ReactNode } =>
  typeof p === "object" && p !== null && !isValidElement(p) && !Array.isArray(p) && "lead" in p;

/**
 * „Das Wichtigste“ im Aussehen des alten Bausteins DasWichtigste aus bausteine.tsx (Elias SEO99-11: „Ich finde sogar das Wichtigste
 * war schöner“, so wie auf /blog/sind-aktien-haram): Kasten im Ton `--blog-kasten`, blaue Linie links (2 px), H2 im Kasten, vor jedem
 * Punkt ein kleines blaues Quadrat. Anders als dort nimmt er ganze Sätze ohne Pflicht-Leitwort; ein fettes Leitwort geht als
 * `<strong>` im Satz oder als `{ lead, text }`. Steht der Baustein als Erstes in der Spalte, entfällt der Abstand darüber.
 */
export const DasWichtigsteListe = ({ id = "das-wichtigste", titel = "Das Wichtigste", punkte }: { id?: string; titel?: string; punkte: WichtigPunkt[] }) => (
  <section
    data-vorlage="das-wichtigste"
    className={cn("mt-12 max-w-[760px] border-l-2 border-primary px-5 py-6 first:mt-0 md:px-8 md:py-7", KASTEN)}
  >
    <h2 id={id} className={cn(TITEL_SCHRIFT, "scroll-mt-24 text-[22px] leading-[28px] md:text-[26px] md:leading-[32px]")}>
      {titel}
    </h2>
    <ul className={cn("mt-5 space-y-3.5 text-[17px] leading-[28px] [&_strong]:font-semibold [&_strong]:text-foreground", TEXT_FARBE)}>
      {punkte.map((p, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[11px] h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
          <span>
            {istLeitPunkt(p) ? (
              <>
                <strong>{p.lead}</strong> {p.text}
              </>
            ) : (
              p
            )}
          </span>
        </li>
      ))}
    </ul>
  </section>
);

/* ------------------------------------------------------------------ */
/* 1 Kopf des Beitrags (K1, K2, K3)                                    */
/* ------------------------------------------------------------------ */

/** WhatsApp-Zeichen als Strich wie die lucide-Zeichen daneben (lucide hat keins): Sprechblase mit Hörer. */
const WhatsAppZeichen = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    <path d="M9.2 8.6c-.3.9 0 2.3 1.3 3.7 1.4 1.5 3 2.1 4 1.8l.6-.9-1.6-1-.8.6c-.8-.3-1.5-1-1.9-1.8l.6-.8-1-1.6z" fill="currentColor" strokeWidth="1" />
  </svg>
);

const TEILEN_KNOPF = cn(
  "grid h-9 w-9 place-items-center rounded-full border text-foreground transition-colors hover:border-foreground hover:bg-[hsl(var(--blog-karte))] [&_svg]:h-[17px] [&_svg]:w-[17px]",
  LINIE,
);

/**
 * Teilen nur mit Zeichen (Elias SEO99-11: „Share on LinkedIn … und dann haben die nur die Logos“, „nicht X verlinken, weil wir haben gar
 * kein X“): das Wort „Teilen“, dann LinkedIn, WhatsApp, Facebook und Link kopieren. Alle vier teilen die Adresse des Beitrags. Instagram
 * und YouTube können keinen Link teilen; dort stehen nach einem Trennstrich kleine Links zu unseren Kanälen („Folgen“). Runde Knöpfe
 * 36 px wie bei zite („Share this post“), Zeichen 17 px.
 */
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
  const ziel = encodeURIComponent(url);
  const ziele = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${ziel}`, zeichen: <Linkedin aria-hidden /> },
    { name: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${titel} ${url}`)}`, zeichen: <WhatsAppZeichen className="lucide" /> },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${ziel}`, zeichen: <Facebook aria-hidden /> },
  ];
  return (
    <div data-vorlage="teilen" className="mt-5 flex flex-wrap items-center gap-1.5 sm:gap-2 lg:mt-[34px]" aria-label="Beitrag teilen" role="group">
      <span className="mr-1.5 text-[15px] font-semibold text-foreground">Teilen</span>
      {ziele.map((z) => (
        <a key={z.name} href={z.href} target="_blank" rel="noopener noreferrer" aria-label={`Auf ${z.name} teilen`} title={`Auf ${z.name} teilen`} className={TEILEN_KNOPF}>
          {z.zeichen}
        </a>
      ))}
      <button type="button" onClick={kopieren} aria-label="Link kopieren" title={kopiert ? "Link kopiert" : "Link kopieren"} className={TEILEN_KNOPF}>
        {kopiert ? <Check aria-hidden /> : <Link2 aria-hidden />}
      </button>
      <span className="sr-only" aria-live="polite">
        {kopiert ? "Link kopiert" : ""}
      </span>
      <span aria-hidden className={cn("mx-1 h-5 border-l sm:mx-2", LINIE)} />
      <span className="mr-1 hidden text-[15px] text-[hsl(var(--blog-text))] sm:inline">Folgen</span>
      <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="finanzmuslim auf Instagram" title="Instagram" className={TEILEN_KNOPF}>
        <Instagram aria-hidden />
      </a>
      <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" aria-label="finanzmuslim auf YouTube" title="YouTube" className={TEILEN_KNOPF}>
        <Youtube aria-hidden />
      </a>
    </div>
  );
};

/** Rubrik-Marke über der Überschrift in der Setzung der Fassung S2 (Werkstatt): Inter 500 auf Beige, Ecken 2 px, wie Base44. */
const RubrikMarke = ({ children }: { children: ReactNode }) => (
  <span className="inline-block rounded-[2px] bg-[hsl(var(--blog-marke))] px-[10px] py-[2px] font-grotesk text-[15px] font-medium leading-[24px] tracking-[-0.01em] text-foreground">
    {children}
  </span>
);

/** Eine Zeile des blauen Titelbilds: ein Logo (Name und Domain, nie als Datei von Hand) oder ein kurzer Text. */
export type TitelbildZeile = string | { name: string; domain?: string };

/**
 * Blaues Titelbild (K1): Körnung, bis zu drei weiße Kacheln mit Logo oder Text in einer Reihe, alle gleich groß, dazwischen ein Trenner,
 * dazu drei kleine goldene Quadrate. Runde 2 (Elias SEO99-11: „ob es auch wirklich als Dreier-Kombi so äußerlich aussieht … sah bei Zite
 * besser aus“): zite stellt die drei Namen in „at a glance“ gleichrangig nebeneinander; darum stehen die Kacheln nicht mehr versetzt,
 * sondern auf einer Linie, Logos gleich groß, am Handy ebenso.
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
  const kachel = "overflow-hidden rounded-[10px] bg-white shadow-[0_10px_30px_rgb(0_0_0/.18)]";
  const kachelText = "px-2 text-center text-[13px] font-bold leading-tight tracking-[-0.01em] text-neutral-900 sm:text-[16px] md:text-[20px]";
  // Drei gleich breite Kacheln in einer Reihe (bei zwei breiter), der Trenner in der Lücke. Die Logos stehen in ihrer festen Fläche
  // (AnbieterLogo, 134 × 36 px, alle optisch gleich groß) und schrumpfen über max-w-full mit der Kachel, am Handy auf rund 70 px.
  const breite = liste.length === 3 ? "basis-0 flex-1" : "basis-0 flex-1 max-w-[40%]";
  return (
    <div role="img" aria-label={alt} className="relative aspect-[705/421] w-full overflow-hidden" style={blauMitKorn()} data-vorlage="titelbild-blau">
      {liste.length === 0 && themenwort && (
        <>
          <span aria-hidden className="absolute rounded-[10px] border-2 border-white/50" style={{ left: "17%", top: "29%", width: "60%", height: "40%" }} />
          <div aria-hidden className={cn(kachel, "absolute grid place-items-center")} style={{ left: "23%", top: "36%", width: "60%", height: "40%" }}>
            <span className={cn(kachelText, "text-[22px] sm:text-[28px] md:text-[36px]")}>{themenwort}</span>
          </div>
        </>
      )}
      {liste.length > 0 && (
        <div aria-hidden className="absolute inset-x-[3%] top-1/2 flex -translate-y-1/2 items-center justify-center gap-[1.2%] sm:inset-x-[4%] sm:gap-[2%]">
          {liste.map((z, i) => (
            <Fragment key={`${typeof z === "string" ? z : z.name}-${i}`}>
              {i > 0 && trenner && (
                <span className="shrink-0 text-[11px] font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[18px] md:text-[20px]">{trenner}</span>
              )}
              <div className={cn(kachel, breite, "flex aspect-[8/5] min-w-0 items-center justify-center px-[5%] sm:px-[7%]")}>
                {typeof z === "string" ? (
                  <span className={kachelText}>{z}</span>
                ) : (
                  <span className="flex w-full min-w-0 justify-center">
                    <AnbieterLogo name={z.name} domain={z.domain} gross />
                  </span>
                )}
              </div>
            </Fragment>
          ))}
        </div>
      )}
      {themenwort && liste.length > 0 && (
        <span aria-hidden className="absolute bottom-[7%] left-[5%] text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/90 md:text-[13px]">
          {themenwort}
        </span>
      )}
      <span aria-hidden className={cn("absolute left-[5%] top-[9%] h-2.5 w-2.5", AKZENT)} />
      <span aria-hidden className={cn("absolute left-[92%] top-[14%] h-2.5 w-2.5", AKZENT)} />
      <span aria-hidden className={cn("absolute left-[86%] top-[84%] h-2.5 w-2.5", AKZENT)} />
    </div>
  );
};

/**
 * Kopf des Beitrags, Runde 3 nach Elias SEO99-13 („Die Hauptseite hat erstmal gar keinen Text … Eine Überschrift, ein Bild, published
 * und wann das ist. Kein Text“, „Titel anders, dann ein bisschen Platz, dann das Bild … Dann auf jeden Fall erstmal Pause lassen“):
 * Der Kopf füllt den ersten Bildschirm allein, ohne Absatz und ohne „Das Wichtigste“. Von oben: Pfad „Finanzmuslim Blog / Rubrik /
 * Titel“ (blau erlaubt: „Überschrift können wir auch in blau lassen“), Rubrik-Marke (S2, beige), H1 in Inter 600 bei −0,045 em
 * (50/57 ab 1280, 42/48 ab 1024, 32/38 am Handy), Autor, Veröffentlicht und Aktualisiert, Teilen, viel Luft, die Linie.
 * Maße wie Base44 (gemessen am Foto 1440 × 777): Pfad bei 139 px Seitenhöhe, Marke bei 230 (67 px unter dem Pfad), H1 36 px unter der
 * Marke, Autor 44 px unter der H1, Teilen 34 px darunter; Bild rechts 56 px unter der Oberkante der Marke (bei 286, also 123 px unter
 * dem Pfad), Spalten 520 + 48 + Bild (bei 1160 Rahmen 592 × 354). Die Linie liegt bei max(788 px, Fensterhöhe − 80 px), höchstens bei 900; mit den 80 px darunter
 * beginnt die Zeile mit Inhaltsverzeichnis und Einstieg bei 1440 × 777 genau bei 868 (Base44 868) und bei 1440 × 900 bei 900, also
 * erst unter dem ersten Bildschirm. Am Handy: Pfad, Marke, Titel, Bild (randlos), Datum, Teilen, keine Linie.
 * `variante`: „bild-rechts“ (K1), „bild-unten“ (K2, Bild unter dem Titel), „ohne-bild“ (K3, mit `untertitel`).
 * `bild` ersetzt das vorhandene Titelbild (zum Beispiel TitelbildStartseiten oder TitelbildBlau). `lesezeit` (Minuten) und `rolle`
 * stehen optional in der Autorzeile. Neu: `pfadName` (Standard „Finanzmuslim Blog“, Link auf /blog).
 * Rubrik und Ziel (adressen-und-rubriken.md, wie Finanzfluss): `rubrik` ist der Name im Pfad und in der Marke, `rubrikZiel` das
 * optionale Link-Ziel der Rubrik im Pfad. Bei der Rubrik „Vergleich“ ist es der passende Geld-Vergleich (`/vergleich/depot`,
 * `/vergleich/girokonto` oder `/vergleich/edelmetalle`); ohne `rubrikZiel` bleibt die Rubrik Text. Beitragsadressen ändern sich nicht.
 * Dieselben Stufen fürs JSON-LD liefert `brotkrumenSchema({ rubrik, rubrikZiel, titel, url })` (unten) als Knoten fürs `@graph`.
 * Aufruf: `<BeitragsKopf rubrik="Vergleich" rubrikZiel="/vergleich/depot" titel="…" bild={<TitelbildStartseiten … />}
 *          veroeffentlicht={…} aktualisiert={…} />` und im Seo-`@graph`: `brotkrumenSchema({ rubrik: "Vergleich",
 *          rubrikZiel: "/vergleich/depot", titel: "…", url: URL_VOLL })`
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
  pfadName = "Finanzmuslim Blog",
  rubrikZiel,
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
  /** Erste Stufe im Pfad, verlinkt auf /blog. */
  pfadName?: string;
  /** Link-Ziel der Rubrik im Pfad, zum Beispiel `/vergleich/depot`; ohne Angabe ist die Rubrik Text. */
  rubrikZiel?: string;
}) => {
  const { pathname } = useLocation();
  const teilenUrl = url ?? `${SITE}${pathname}`;
  const mitBild = variante !== "ohne-bild";

  return (
    <header
      data-vorlage="beitragskopf"
      data-variante={variante}
      className={cn(
        "blog-kopf pb-0 lg:pb-20",
        "lg:border-b",
        LINIE,
        // Der erste Bildschirm gehört dem Kopf: Linie bei max(788, Fenster − 80), höchstens 900 Seitenhöhe; 139 px liegen darüber.
        variante === "bild-rechts" && "lg:min-h-[clamp(649px,calc(100svh-219px),761px)]",
      )}
    >
      <nav aria-label="Brotkrumen" className="text-[15px] leading-6 tracking-[0.01em] text-foreground [grid-area:pfad]">
        <Link to="/blog" className="text-primary hover:underline">
          {pfadName}
        </Link>
        <span aria-hidden className="text-foreground/50"> / </span>
        {rubrikZiel ? (
          <Link to={rubrikZiel} className="text-primary hover:underline">
            {rubrik}
          </Link>
        ) : (
          <span className="text-primary">{rubrik}</span>
        )}
        <span className="hidden sm:inline">
          <span aria-hidden className="text-foreground/50"> / </span>
          <span aria-current="page">{titel}</span>
        </span>
      </nav>
      <p className="mt-5 [grid-area:marke] md:mt-[26px] lg:mt-[67px]">
        <RubrikMarke>{rubrik}</RubrikMarke>
      </p>
      <h1
        className={cn(
          TITEL_SCHRIFT,
          "mt-5 [grid-area:titel] [text-wrap:balance] lg:mt-9",
          variante === "bild-rechts" && "text-[32px] leading-[38px] lg:text-[42px] lg:leading-[48px] xl:text-[50px] xl:leading-[57px]",
          variante === "bild-unten" && "max-w-[760px] text-[32px] leading-[38px] lg:text-[46px] lg:leading-[52px]",
          variante === "ohne-bild" && "max-w-[820px] text-[34px] leading-[40px] lg:text-[56px] lg:leading-[62px]",
        )}
      >
        {titel}
      </h1>
      {untertitel && (
        <p className="mt-4 max-w-[820px] text-[18px] leading-7 text-foreground [grid-area:untertitel] lg:text-[20px] lg:leading-[30px]">{untertitel}</p>
      )}
      <div data-vorlage="autorzeile" className="mt-5 flex items-center gap-3.5 [grid-area:autor] lg:mt-11">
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
              Veröffentlicht <time dateTime={veroeffentlicht.iso}>{veroeffentlicht.text}</time>
              <span aria-hidden className="mx-2 inline-block h-1 w-1 translate-y-[-3px] bg-foreground" />
            </span>
            Aktualisiert <time dateTime={aktualisiert.iso}>{aktualisiert.text}</time>
            {lesezeit ? <span> · {lesezeit} Min. Lesezeit</span> : null}
          </p>
        </div>
      </div>
      <div className="[grid-area:teilen]">
        <Teilen url={teilenUrl} titel={titel} />
      </div>
      {mitBild && (
        <div
          className={cn(
            "-mx-4 mt-6 [grid-area:bild] md:mx-0",
            variante === "bild-rechts" && "lg:mt-[123px] lg:self-start",
            variante === "bild-unten" && "max-w-[760px] lg:mt-10",
          )}
        >
          <div className="[&>figure]:mt-0 md:overflow-hidden md:rounded-[10px]">
            {bild ?? <Titelbild themenwort={rubrik} titel={titel} alt={bildAlt ?? `Titelbild: ${titel}, finanzmuslim Blog`} />}
          </div>
        </div>
      )}
    </header>
  );
};

/**
 * BreadcrumbList für das `@graph` eines Beitrags, dieselben Stufen wie der Pfad über dem Titel: Start, Blog, Rubrik (nur mit
 * `rubrikZiel`, denn Google verlangt für jede Stufe außer der letzten eine Adresse), Titel mit der Adresse des Beitrags.
 * Aufruf: `brotkrumenSchema({ rubrik: "Vergleich", rubrikZiel: "/vergleich/depot", titel: "Scalable Capital vs …", url: URL_VOLL })`
 */
export const brotkrumenSchema = ({
  rubrik,
  rubrikZiel,
  titel,
  url,
  pfadName = "Finanzmuslim Blog",
}: {
  rubrik: string;
  rubrikZiel?: string;
  titel: string;
  url: string;
  pfadName?: string;
}) => {
  const stufen = [
    { name: "Start", item: SITE },
    { name: pfadName, item: `${SITE}/blog` },
    ...(rubrikZiel ? [{ name: rubrik, item: /^https?:/.test(rubrikZiel) ? rubrikZiel : `${SITE}${rubrikZiel}` }] : []),
    { name: titel, item: url },
  ];
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#brotkrumen`,
    itemListElement: stufen.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, item: s.item })),
  };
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

/**
 * Ein Eintrag im Inhaltsverzeichnis. `titel` ist der kurze Name (alter Stand, Rückfall); `voll` ist die ganze Überschrift, wie sie im
 * Text steht. Ohne `voll` liest das Verzeichnis den Text der Überschrift mit dieser `id` aus dem Dokument. `tief`: H3, eingerückt, bei
 * mehr als 12 Einträgen ausgeblendet.
 */
export type Eintrag = { id: string; titel: string; voll?: string; tief?: boolean };

/** Text der Überschriften im Dokument, je id (nach dem ersten Zeichnen gelesen, danach bei Änderungen am Text). */
const useUeberschriftTexte = (ids: string[]) => {
  const [texte, setTexte] = useState<Record<string, string>>({});
  useEffect(() => {
    const lesen = () => {
      const neu: Record<string, string> = {};
      for (const id of ids) {
        const t = document.getElementById(id)?.textContent?.replace(/\s+/g, " ").trim();
        if (t) neu[id] = t;
      }
      setTexte((alt) => (JSON.stringify(alt) === JSON.stringify(neu) ? alt : neu));
    };
    lesen();
    const t = window.setTimeout(lesen, 400);
    return () => window.clearTimeout(t);
  }, [ids]);
  return texte;
};

/**
 * Lesefortschritt P2 (Elias SEO99-13: „ja mach den Ring, also P2“): Minuten aus der Wortzahl des Beitrags (Spalte `beitragstext` im
 * BeitragsRahmen, 200 Wörter je Minute, mindestens 1) oder aus `minuten`; der Anteil gelesen läuft vom Anfang bis zum Ende der
 * Textspalte (gemessen an 40 % der Fensterhöhe). Gibt Minuten gesamt, Rest und Anteil zurück.
 */
const WOERTER_JE_MINUTE = 200;
const useLesefortschritt = (minuten?: number) => {
  const [gesamt, setGesamt] = useState(minuten ?? 0);
  const [anteil, setAnteil] = useState(0);
  useEffect(() => {
    if (minuten) {
      setGesamt(minuten);
      return;
    }
    const zaehlen = () => {
      const text = document.querySelector('[data-vorlage="beitragstext"]')?.textContent ?? "";
      const woerter = text.split(/\s+/).filter(Boolean).length;
      setGesamt(woerter > 0 ? Math.max(1, Math.round(woerter / WOERTER_JE_MINUTE)) : 0);
    };
    zaehlen();
    const t = window.setTimeout(zaehlen, 600);
    return () => window.clearTimeout(t);
  }, [minuten]);
  useEffect(() => {
    let raf = 0;
    const messen = () => {
      raf = 0;
      const el = document.querySelector('[data-vorlage="beitragstext"]');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const a = r.height > 0 ? (window.innerHeight * 0.4 - r.top) / r.height : 0;
      setAnteil(Math.min(1, Math.max(0, a)));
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
  }, []);
  const rest = gesamt > 0 ? Math.max(0, Math.ceil(gesamt * (1 - anteil))) : 0;
  return { gesamt, rest, anteil };
};

/** Ring der Fassung P2: Spur hellblau, Füllung blau, innen „noch N Min.“ (Werkstatt: Ring 104 px, hier 64 px im Kopf der Karte). */
const LeseRing = ({ rest, anteil, gross = 64 }: { rest: number; anteil: number; gross?: number }) => {
  const umfang = 2 * Math.PI * 44;
  return (
    <span data-vorlage="lese-ring" className="relative block shrink-0" style={{ width: gross, height: gross }} role="img" aria-label={`Noch etwa ${rest} Minuten Lesezeit`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r="44" fill="none" strokeWidth="9" className="stroke-[hsl(var(--accent))]" />
        <circle
          cx="50"
          cy="50"
          r="44"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          className="stroke-primary transition-[stroke-dashoffset] duration-200 motion-reduce:transition-none"
          style={{ strokeDasharray: umfang, strokeDashoffset: umfang * (1 - anteil) }}
        />
      </svg>
      <span aria-hidden className="absolute inset-0 flex flex-col items-center justify-center text-center text-[10px] font-bold leading-[11px] text-foreground">
        noch
        <b className="text-[19px] font-black leading-[20px] tabular-nums">{rest}</b>
        Min.
      </span>
    </span>
  );
};

/** Karte neben dem Text: R1 (Match) oder R2 (Top 3). Texte ohne Angabe aus Elias' Wortlaut (SEO99-13). */
export type KarteTexte = { titel?: string; satz?: string; knopfText?: string; ziel?: string };

const KARTE_RAHMEN = cn(
  "rounded-[18px] border-2 px-[22px] pb-[22px] pt-6 shadow-[0_0_0_10px_hsl(var(--blog-kasten))]",
  LINIE,
  KARTE,
);
const KARTE_KNOPF =
  "group mt-4 flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] bg-primary px-4 py-2 text-center text-[16px] font-extrabold leading-[20px] text-primary-foreground shadow-[0_4px_0_hsl(219_100%_32%)] transition-colors hover:bg-primary-hover";

/**
 * R1 Match (Werkstatt, ohne die Zeile „3 Fragen, 60 Sekunden, kostenlos“): Foto, Frage, ein Satz, Ausschnitt des Match-Ergebnisses
 * mit Smartbroker+, Knopf zum Check. Aufruf über `<InhaltLinks karte="r1" … />`.
 */
const KarteMatch = ({ texte, platz }: { texte?: KarteTexte; platz: string }) => (
  <div className={KARTE_RAHMEN} data-vorlage="karte-r1">
    <div className="flex items-center gap-2.5">
      <img src={eliasPortrait} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover" />
      <p className="text-[20px] font-extrabold leading-[24px] tracking-[-0.01em] text-foreground">{texte?.titel ?? "Welches Depot passt zu dir?"}</p>
    </div>
    <p className={cn("mt-2 text-[15px] leading-[22px]", TEXT_FARBE)}>{texte?.satz ?? "Sag uns, was dir beim Anlegen wichtig ist. Dann siehst du, welches Depot zu dir passt."}</p>
    <MatchErgebnis punkte={2} className="mt-3.5 hidden rounded-[14px] bg-[hsl(219_100%_96%)] px-3 py-3 [@media(min-height:800px)]:block" />
    <Ziel ziel={texte?.ziel ?? MATCH_ZIEL} className={KARTE_KNOPF} mess={{ fassung: "r1", platz }}>
      {texte?.knopfText ?? "Mach jetzt den Selbsttest"}
      <KnopfPfeil />
    </Ziel>
  </div>
);

/**
 * R2 Top 3 (Werkstatt, ohne Partnerlinks und ohne Kleingedrucktes; Elias SEO99-13: „Unsere Top 3 Depots für Muslime auf jeden Fall …
 * zur Top 3 aus 70 … Und dann kommt man immer zu dem Freebie“): Titel, die drei Logos der Top-3-Seite als Zeilen, Knopf „Zur Top 3 aus
 * N Depots“ (N aus dem Depot-Vergleich). Jede Zeile und der Knopf führen auf TOP3_ZIEL. Aufruf über `<InhaltLinks karte="r2" … />`.
 */
const KarteTop3 = ({ texte, platz }: { texte?: KarteTexte; platz: string }) => {
  const ziel = texte?.ziel ?? TOP3_ZIEL;
  return (
    <div className={KARTE_RAHMEN} data-vorlage="karte-r2">
      <p className="text-[20px] font-extrabold leading-[24px] tracking-[-0.01em] text-foreground">{texte?.titel ?? "Unsere Top 3 Depots für Muslime"}</p>
      {texte?.satz && <p className={cn("mt-2 text-[15px] leading-[22px]", TEXT_FARBE)}>{texte.satz}</p>}
      <ol className="mt-2 hidden [@media(min-height:700px)]:block">
        {topDreiSeite().map((k, i) => (
          <li key={k.id}>
            <Ziel
              ziel={ziel}
              mess={{ fassung: "r2", platz: `${platz}-zeile` }}
              className={cn("grid grid-cols-[22px_minmax(0,1fr)_auto] items-center gap-2.5 border-b py-3 hover:[&_.pfeil]:translate-x-1", LINIE)}
            >
              <b className="text-[18px] font-black text-primary">{i + 1}</b>
              <span className="flex min-w-0 justify-start overflow-hidden">
                <AnbieterLogo name={k.name} domain={k.domain} gross />
              </span>
              <ArrowRight aria-hidden className="pfeil h-4 w-4 text-primary transition-transform" strokeWidth={2.6} />
              <span className="sr-only">{k.name}</span>
            </Ziel>
          </li>
        ))}
      </ol>
      <Ziel ziel={ziel} className={KARTE_KNOPF} mess={{ fassung: "r2", platz }}>
        {texte?.knopfText ?? `Zur Top 3 aus ${depotAnzahl} Depots`}
        <KnopfPfeil />
      </Ziel>
    </div>
  );
};

/**
 * Die Karte neben dem Text allein (R1 oder R2), zum Beispiel für die BausteinProbe; im Beitrag steht sie über InhaltLinks `karte`.
 * Aufruf: `<SeitenKarte fassung="r1" />`
 */
export const SeitenKarte = ({ fassung, texte, platz = "leiste" }: { fassung: "r1" | "r2"; texte?: KarteTexte; platz?: string }) =>
  fassung === "r1" ? <KarteMatch texte={texte} platz={platz} /> : <KarteTop3 texte={texte} platz={platz} />;

/**
 * Inhaltsverzeichnis (Runde 2 nach Elias SEO99-11): links, ab xl klebend 100 px unter der Oberkante, als weiße Karte mit feinem Rand und
 * der Überschrift „Inhalt“ (zite: „Table of contents“ 18 px fett auf weißer Karte). Jeder Eintrag zeigt die volle Überschrift des
 * Abschnitts, zweizeilig erlaubt („bei denen sind es ja wirklich Sätze“), H3 eingerückt und kleiner. Aus der alten Seitenleiste
 * übernommen, was dort übersichtlicher war: kein Strich vor jeder Zeile, 15 px statt 16 px, nur die aktuelle Zeile hebt sich ab.
 * Die Stelle zeigt ein kleines goldenes Viereck, das weich zur aktuellen Zeile gleitet; der Text dort rückt 18 px ein und wird dunkel
 * (zite gemessen 02.12.: Quadrat 10 px, Ecken 2,5 px, 0,5 s cubic-bezier(.45,0,.25,1.25); Text 0,5 s cubic-bezier(.22,1,.36,1)).
 * Am Handy eine zugeklappte Zeile „Inhalt“ ohne Aufruf. Gehört in die linke Spalte von BeitragsRahmen.
 *
 * Runde 3 (Elias SEO99-13):
 * - Ring P2 rechts neben „Inhalt“: „noch N Min.“, füllt sich beim Lesen; Minuten aus der Wortzahl des Beitrags, `lesezeit` setzt sie
 *   von Hand. Am Handy steht „noch N Min.“ in der Zeile „Inhalt“.
 * - Unter dem Verzeichnis klebt die Karte `karte`: „r2“ (Standard, Top 3, führt auf TOP3_ZIEL) oder „r1“ (Match, führt auf MATCH_ZIEL).
 *   `karteTexte` überschreibt Titel, Satz, Knopf und Ziel. „blau“ ist der alte blaue Kasten und nimmt `aufruf` wie bisher.
 *   Die Karte bleibt ab 600 px Fensterhöhe sichtbar (SEO99: bei 1440 × 779 und 1280 × 720 nicht mehr weg); das Verzeichnis scrollt dann in
 *   seinem eigenen Kasten kürzer, die Karte steht darunter. Unter 700 px (R2) bzw. 800 px Höhe (R1) zeigt sie nur Titel und Knopf (ohne Logozeilen bzw.
 *   Match-Ausschnitt), erst unter 600 px Höhe entfällt sie.
 * - `aufruf` ist nur noch für `karte="blau"` nötig; bestehende Aufrufe mit `aufruf` laufen weiter und zeigen jetzt R2.
 * - `platz` (Standard „leiste“) geht als Platz in die Klick-Messung.
 * Aufruf: `<InhaltLinks eintraege={EINTRAEGE} karte="r2" />` oder `<InhaltLinks eintraege={EINTRAEGE} karte="r1" lesezeit={12} />`
 */
export const InhaltLinks = ({
  eintraege,
  aufruf,
  karte = "r2",
  karteTexte,
  lesezeit,
  platz = "leiste",
}: {
  eintraege: Eintrag[];
  /** Alter blauer Kasten (nur bei `karte="blau"` sichtbar). */
  aufruf?: { titel: string; knopfText: string; ziel: string };
  karte?: "r1" | "r2" | "blau" | "keine";
  karteTexte?: KarteTexte;
  /** Lesezeit in Minuten; ohne Angabe aus der Wortzahl der Textspalte. */
  lesezeit?: number;
  platz?: string;
}) => {
  const [offen, setOffen] = useState(false);
  const ids = useMemo(() => eintraege.map((e) => e.id), [eintraege]);
  const aktiv = useAktivStelle(ids);
  const ausDokument = useUeberschriftTexte(ids);
  const { gesamt, rest, anteil } = useLesefortschritt(lesezeit);
  const sichtbar = eintraege.length > 12 ? eintraege.filter((e) => !e.tief) : eintraege;
  const name = (e: Eintrag) => e.voll ?? ausDokument[e.id] ?? e.titel;
  const scrollBox = useRef<HTMLDivElement>(null);
  const [marke, setMarke] = useState<{ y: number; sichtbar: boolean }>({ y: 0, sichtbar: false });
  const mitKarte = karte === "r1" || karte === "r2" || (karte === "blau" && !!aufruf);
  // Das Viereck gleitet zur Mitte der ersten Zeile des aktuellen Eintrags. Ist die Liste höher als der Platz, scrollt sie in ihrem
  // Kasten und hält die aktuelle Stelle im Blick (das Viereck liegt in derselben Fläche und scrollt mit).
  useEffect(() => {
    const box = scrollBox.current;
    const an = box?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!box || !an) {
      setMarke((m) => ({ ...m, sichtbar: false }));
      return;
    }
    // 6 px Innenrand oben plus halbe Zeilenhöhe (rund 10,5 px) minus halbes Viereck (4 px).
    setMarke({ y: an.offsetTop + 12, sichtbar: true });
    if (an.offsetTop < box.scrollTop || an.offsetTop + an.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = Math.max(0, an.offsetTop - 40);
  }, [aktiv, ausDokument]);

  const liste = (mitMarke: boolean) => (
    <ol className="relative">
      {mitMarke && (
        <span
          aria-hidden
          data-vorlage="toc-viereck"
          className={cn(
            "absolute left-0 top-0 h-2 w-2 rounded-[2px] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.45,0,.25,1.25)] motion-reduce:transition-none",
            AKZENT,
            marke.sichtbar ? "opacity-100" : "opacity-0",
          )}
          style={{ transform: `translateY(${marke.y}px)` }}
        />
      )}
      {sichtbar.map((e) => {
        const an = aktiv === e.id;
        return (
          <li key={e.id}>
            <a
              href={`#${e.id}`}
              aria-current={an ? "location" : undefined}
              onClick={() => setOffen(false)}
              className={cn(
                "block py-[6px] transition-[transform,color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
                e.tief ? "pl-3.5 text-[14px] leading-[20px]" : "text-[15px] leading-[21px]",
                an ? "translate-x-[18px] font-semibold text-foreground" : "text-foreground/60 hover:text-foreground",
                mitMarke && "pr-[18px]",
              )}
            >
              {name(e)}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div>
      <nav aria-label="Inhalt" className={cn("mb-6 rounded-[12px] border px-4 xl:hidden", LINIE, KARTE)}>
        <button
          type="button"
          onClick={() => setOffen((v) => !v)}
          aria-expanded={offen}
          className={cn(TITEL_SCHRIFT, "flex min-h-[52px] w-full items-center justify-between gap-3 text-[17px] tracking-[-0.02em]")}
        >
          Inhalt
          <span className="ml-auto flex items-center gap-2">
            {gesamt > 0 && <span className="font-sans text-[14px] font-semibold tracking-normal text-foreground/70">noch {rest} Min.</span>}
            <ChevronDown className={cn("h-4 w-4 transition-transform", offen && "rotate-180")} aria-hidden />
          </span>
        </button>
        {offen && <div className="pb-3">{liste(false)}</div>}
      </nav>

      <aside aria-label="Inhaltsverzeichnis" className="sticky top-[100px] hidden xl:block">
        <div>
          <div className={cn("rounded-[12px] border px-[22px] pb-5 pt-[18px]", LINIE, KARTE)} data-vorlage="toc-kasten">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className={cn(TITEL_SCHRIFT, "text-[18px] leading-[24px] tracking-[-0.02em]")}>Inhalt</p>
              {gesamt > 0 && <LeseRing rest={rest} anteil={anteil} />}
            </div>
            <div
              ref={scrollBox}
              className={cn(
                "relative overflow-y-auto overflow-x-hidden [scrollbar-width:thin]",
                // Mit Karte: ab 600 px Fensterhöhe bleibt die Karte stehen, das Verzeichnis scrollt in seinem Kasten (mindestens 5 Zeilen).
                // Die Zahlen sind Oberkante 100 + Kopf des Kastens 116 + Abstand 24 + Höhe der Karte + 12 Luft unten.
                // Unter 600 px Höhe fehlt die Karte, dann gilt die volle Höhe (max-h-[calc(100vh-240px)]).
                "max-h-[calc(100vh-240px)]",
                !mitKarte && "min-h-[140px]",
                mitKarte && "min-h-[96px]",
                karte === "r2" && "[@media(min-height:600px)_and_(max-height:699px)]:max-h-[calc(100vh-440px)] [@media(min-height:700px)]:max-h-[calc(100vh-620px)]",
                karte === "r1" && "[@media(min-height:600px)_and_(max-height:799px)]:max-h-[calc(100vh-520px)] [@media(min-height:800px)]:max-h-[calc(100vh-680px)]",
                karte === "blau" && "[@media(min-height:600px)]:max-h-[calc(100vh-460px)]",
              )}
            >
              {liste(true)}
            </div>
          </div>
          {mitKarte && (
            <div className="mt-6 hidden [@media(min-height:600px)]:block">
              {karte === "r1" && <KarteMatch texte={karteTexte} platz={platz} />}
              {karte === "r2" && <KarteTop3 texte={karteTexte} platz={platz} />}
              {karte === "blau" && aufruf && (
                <div className="flex min-h-[200px] flex-col justify-between rounded-[12px] px-[22px] py-6 text-white" style={blauMitKorn()} data-vorlage="toc-aufruf">
                  <p className="text-[25px] font-bold leading-[29px] tracking-[-0.025em]">{aufruf.titel}</p>
                  <Ziel
                    ziel={aufruf.ziel}
                    mess={{ fassung: "blau", platz }}
                    className={cn("group mt-5 flex h-11 items-center justify-center gap-2 rounded-[6px] bg-white px-4 text-[15px] font-extrabold", BLAU_AUF_WEISS)}
                  >
                    {aufruf.knopfText}
                    <KnopfPfeil className="h-4 w-4" />
                  </Ziel>
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 4 Aufruf im Text (C1, C3, C5, C6)                                   */
/* ------------------------------------------------------------------ */

/** Pfeil-Zeichen in der Ecke des C5-Blocks (Elias SEO99-13: „Ich weiß nicht warum du hier diese Stats gemacht hast. Mach lieber diesen
 * Pfeil bei C5“): kräftiger Pfeil nach rechts oben statt der Balken, so flächig wie das Zeichen in Base44s Ecke. */
const EckPfeil = () => (
  <svg width="58" height="58" viewBox="0 0 58 58" fill="none" aria-hidden="true">
    <path d="M17 41 41 17M22 15.5h20.5V36" stroke="currentColor" strokeWidth="8.5" strokeLinecap="square" />
  </svg>
);

/** Fassungen des Aufrufs im Text (SEO99-13) und die alten Namen, die weiter gelten. */
export type AufrufFassung = "c1" | "c3" | "c5" | "c6";
type AlteAufrufVariante = "voll" | "top3" | "hell" | "zeile";
/** Alte Namen zeigen auf die neuen Fassungen: alle vier führten bisher zum Vergleich, darum auf die Top-3-Fassungen C5 und C3. */
export const ALTE_AUFRUF_NAMEN: Record<AlteAufrufVariante, AufrufFassung> = { voll: "c5", top3: "c3", hell: "c5", zeile: "c3" };

/**
 * Aufruf im Text, Runde 3 nach Elias SEO99-13 („C1, 3, 5 und 6 einmal ein bisschen anpassen“, „dann muss man backtesten, welches am
 * besten performt“). Genau vier Fassungen im Aussehen der Werkstatt; welche ein Beitrag zeigt, bestimmt `variante`:
 * - "c1": dunkler Block mit schrägem blauem Streifen und dem Match-Ergebnis als Bild (Smartbroker+ mit Plus, echte Punkte aus dem
 *   Vergleich statt „94 %“), Titel in Großbuchstaben mit Gold. Abgespeckt: keine Oberzeile „Depot-Match“, keine Kennzahlen, keine
 *   Zusatzzeile. Führt zum Match (MATCH_ZIEL).
 * - "c3": weiße Karte mit dunklem Rand, Oberzeile „Aus unserem Depot-Vergleich mit N Depots“ (N aus den Daten), Titel „Die Top 3 Depots
 *   für Muslime“, die drei Logos der Top-3-Seite mit Nummer. Führt zur Top-3-Seite (TOP3_ZIEL).
 * - "c5": Base44-Block in unserem Blau mit Körnung, goldene Ecke mit Pfeil (statt der Balken). Führt zur Top-3-Seite.
 * - "c6": goldener Block mit Chat-Bild (Frage, Antwort, Match Smartbroker+). Führt zum Match.
 * Für alle gilt: keine Zeile „Öffnet unseren …“ und keine Zeile „3 Fragen, 60 Sekunden, kostenlos“ mehr (`danach` wird nicht mehr
 * gezeigt, bleibt nur als Prop für alte Aufrufe); im Knopf ein kräftiger Pfeil; Knopftexte etwas länger. `oberzeile`, `titel`, `satz`,
 * `knopfText` und `ziel` sind optional und überschreiben die Texte der Fassung (für Top 3 `ziel` weglassen, dann TOP3_ZIEL).
 * `stelle` (Standard „text“) ist der Platz im Beitrag für die Messung; jeder Knopf sendet `blog_aufruf_klick` mit Fassung, Beitrag,
 * Platz und Ziel. Alte Namen gelten weiter: voll → c5, top3 → c3, hell → c5, zeile → c3.
 * Lage: genau einer je Beitrag bei rund 25 % der Wörter, höchstens 640 px breit, 70 px Luft darüber und darunter.
 * Aufruf: `<AufrufBlock variante="c5" />` oder `<AufrufBlock variante="c3" stelle="text-25" />` oder
 *         `<AufrufBlock variante="c6" titel="Welches Depot passt zu deinem ETF?" />`
 */
export const AufrufBlock = ({
  variante = "c5",
  oberzeile,
  titel,
  satz,
  knopfText,
  ziel,
  stelle = "text",
}: {
  variante?: AufrufFassung | AlteAufrufVariante;
  oberzeile?: string;
  titel?: string;
  satz?: string;
  knopfText?: string;
  ziel?: string;
  /** Nicht mehr sichtbar (Elias SEO99-13: „Öffnet unseren Depotvergleich, komplett kann weg“); bleibt für bestehende Aufrufe. */
  danach?: string;
  stelle?: string;
}) => {
  const fassung: AufrufFassung = variante in ALTE_AUFRUF_NAMEN ? ALTE_AUFRUF_NAMEN[variante as AlteAufrufVariante] : (variante as AufrufFassung);
  const mess = { fassung, platz: stelle };
  const rahmen = "my-[70px] max-w-[640px]";

  if (fassung === "c1") {
    return (
      <aside data-vorlage="aufruf-block" data-variante="c1" className={cn(rahmen, "relative grid overflow-hidden bg-[hsl(var(--blog-tief))] text-white md:min-h-[300px] md:grid-cols-[minmax(0,1fr)_250px]")}>
        <div className="relative z-[2] px-5 pb-8 pt-8 md:pb-9 md:pl-10 md:pr-0 md:pt-10">
          <p className="font-grotesk text-[27px] font-black uppercase leading-[1.05] tracking-[-0.01em] md:text-[31px]">
            {titel ?? (
              <>
                Welches Depot passt <em className="not-italic text-[hsl(var(--spark))]">zu dir</em> als Muslim?
              </>
            )}
          </p>
          {satz && <p className="mt-3 text-[17px] leading-[26px] text-white/85">{satz}</p>}
          <Ziel
            ziel={ziel ?? MATCH_ZIEL}
            mess={mess}
            className="group mt-[22px] inline-flex min-h-12 w-full items-center justify-center gap-2.5 bg-white px-[18px] py-2 text-[17px] font-extrabold text-[hsl(var(--blog-dunkel))] md:w-auto"
          >
            {knopfText ?? "Finde jetzt dein passendes Depot"}
            <KnopfPfeil />
          </Ziel>
        </div>
        <div aria-hidden className="relative h-[280px] md:h-auto">
          <div className="absolute -bottom-10 -right-[60px] left-[-10px] top-14 -skew-x-12" style={blauMitKorn()} />
          <MatchErgebnis className="absolute right-[22px] top-6 w-[214px] rotate-[4deg] rounded-[16px] bg-white px-[18px] py-4 shadow-[0_18px_40px_rgb(0_0_0/.35)] md:top-11" />
        </div>
      </aside>
    );
  }

  if (fassung === "c3") {
    const drei = topDreiSeite();
    return (
      <aside
        data-vorlage="aufruf-block"
        data-variante="c3"
        aria-label={oberzeile ?? "Die Top 3 Depots für Muslime"}
        className={cn(rahmen, "rounded-[20px] border-2 border-[hsl(var(--blog-dunkel))] px-5 pb-6 pt-6 dark:border-foreground/70 md:px-[34px] md:pb-[30px] md:pt-8", KARTE)}
      >
        <p className="text-[13px] font-extrabold uppercase leading-[20px] tracking-[0.12em] text-primary md:text-[15px]">
          {oberzeile ?? `Aus unserem Depot-Vergleich mit ${depotAnzahl} Depots`}
        </p>
        <p className="mt-2 font-grotesk text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-foreground md:text-[34px]">{titel ?? "Die Top 3 Depots für Muslime"}</p>
        {satz && <p className="mt-2.5 text-[17px] leading-[26px] text-foreground">{satz}</p>}
        <ol className="my-6 grid grid-cols-3 gap-2.5 md:gap-3.5">
          {drei.map((k, i) => (
            <li key={k.id} className="relative grid h-[72px] place-items-center rounded-[14px] border-2 border-border bg-background px-1.5 md:h-[96px] md:rounded-[16px] md:px-3">
              <b
                aria-hidden
                className={cn(
                  "absolute -left-2 -top-3 grid h-[30px] w-[30px] place-items-center rounded-full text-[15px] font-black md:-left-2.5 md:-top-3.5 md:h-[34px] md:w-[34px] md:text-[17px]",
                  i === 0 ? cn(AKZENT, AKZENT_TEXT) : "bg-[hsl(var(--blog-dunkel))] text-white dark:bg-foreground dark:text-background",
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
        <Ziel ziel={ziel ?? TOP3_ZIEL} mess={mess} className={cn("group", KNOPF_BLAU, "w-full whitespace-normal md:w-auto")}>
          {knopfText ?? "Zeig mir die Top 3 Depots"}
          <KnopfPfeil />
        </Ziel>
      </aside>
    );
  }

  if (fassung === "c6") {
    return (
      <aside
        data-vorlage="aufruf-block"
        data-variante="c6"
        className={cn(rahmen, "relative grid gap-2.5 overflow-hidden rounded-[26px] px-5 pb-7 pt-7 text-[hsl(var(--spark-foreground))] md:grid-cols-[minmax(0,1fr)_236px] md:pb-8 md:pl-9 md:pr-[30px] md:pt-[34px]")}
        style={{ backgroundColor: "hsl(var(--spark))" }}
      >
        <div>
          <p className="font-grotesk text-[32px] font-extrabold leading-[1.04] tracking-[-0.035em] md:text-[38px]">{titel ?? "Welches Depot passt zu dir?"}</p>
          <p className="mt-2.5 text-[17px] font-semibold leading-[26px] md:text-[18px] md:leading-[27px]">
            {satz ?? "Sag uns, was dir beim Anlegen wichtig ist. Dann siehst du, welches Depot zu dir passt."}
          </p>
          <Ziel ziel={ziel ?? MATCH_ZIEL} mess={mess} className={cn("group", KNOPF_BLAU, "mt-5 w-full rounded-full md:w-auto")}>
            {knopfText ?? "Mach jetzt den Selbsttest"}
            <KnopfPfeil />
          </Ziel>
        </div>
        <div aria-hidden className="relative mt-3 h-[236px] md:mt-0 md:h-auto">
          <div className="absolute right-0 top-1 w-[236px] max-w-full rotate-[3deg] rounded-[18px] bg-white p-3.5 text-neutral-900 shadow-[0_16px_34px_rgb(120_80_0/.28)] md:-right-1.5">
            <div className="flex items-center gap-2 text-[15px] font-extrabold">
              <img src={eliasPortrait} alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-full object-cover" />
              Was ist dir wichtiger?
            </div>
            <p className="ml-auto mt-2.5 w-max max-w-full rounded-[14px_14px_4px_14px] bg-primary px-3 py-2 text-[14px] font-extrabold text-white">Möglichst viele Halal-Anlagen</p>
            <MatchErgebnis punkte={1} className="mt-3 rounded-[12px] bg-[hsl(219_100%_96%)] p-2.5" />
          </div>
        </div>
      </aside>
    );
  }

  // c5 (Standard): Base44-Block in Blau.
  return (
    <aside
      data-vorlage="aufruf-block"
      data-variante="c5"
      className={cn(rahmen, "relative overflow-hidden px-5 py-[30px] text-white md:min-h-[330px] md:pb-[42px] md:pl-[38px] md:pr-[44px] md:pt-[42px]")}
      style={blauMitKorn()}
    >
      <p className="text-[16px] font-semibold leading-6 opacity-90">{oberzeile ?? "Während du liest"}</p>
      <p className="mt-2 max-w-[440px] font-grotesk text-[32px] font-bold leading-[1.08] tracking-[-0.035em] md:text-[42px]">
        {titel ?? `Die Top 3 Depots für Muslime aus ${depotAnzahl}`}
      </p>
      <p className="mt-3 max-w-[450px] text-[18px] leading-[27px]">
        {satz ?? `${depotOhneZinsen} der ${depotAnzahl} Depots kannst du ohne Zinsen nutzen. Die drei, die für Muslime vorn liegen, siehst du auf einer Seite.`}
      </p>
      <Ziel
        ziel={ziel ?? TOP3_ZIEL}
        mess={mess}
        className="group mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-[hsl(var(--blog-dunkel))] px-6 py-2 text-[17px] font-extrabold text-white transition-colors hover:bg-black md:w-auto"
      >
        {knopfText ?? "Zeig mir die Top 3 Depots"}
        <KnopfPfeil />
      </Ziel>
      <div
        aria-hidden
        className={cn("absolute bottom-0 right-0 hidden h-[118px] w-[118px] place-items-center md:grid", AKZENT_TEXT)}
        style={{ backgroundImage: KORN, backgroundColor: "hsl(var(--blog-akzent))" }}
      >
        <EckPfeil />
      </div>
    </aside>
  );
};

/* ------------------------------------------------------------------ */
/* Autorkasten                                                         */
/* ------------------------------------------------------------------ */

/**
 * Autorkasten „Über den Autor“ für die neuen Beiträge (SEO99: am Handy lief die Kurzbeschreibung über 7 Zeilen am Stück). Der Text
 * kommt unverändert aus `BIO` (bausteine.tsx, eine Quelle auch für das Schema), wird aber an der Stelle vor „Auf Instagram“ in zwei kurze
 * Absätze geteilt: Wer er ist und was er gemacht hat, dann wo man ihn findet. Am Handy Foto und Name in einer Zeile, Text darunter über
 * die ganze Breite (15 px). Alte Beiträge (bausteine.tsx, Leasing, Geschäftskonto) bleiben unverändert.
 * Aufruf: `<AutorKasten />` oder `<AutorKasten className="mt-12 max-w-[760px]" />`
 */
export const AutorKasten = ({ className }: { className?: string }) => {
  const schnitt = BIO.indexOf(" Auf Instagram");
  const absaetze = schnitt > 0 ? [BIO.slice(0, schnitt), BIO.slice(schnitt + 1)] : [BIO];
  return (
    <aside className={cn("mt-16 border border-border p-4 sm:p-5 md:p-6", className)} aria-labelledby="ueber-den-autor" data-vorlage="autorkasten">
      <Etikett>
        <span id="ueber-den-autor">Über den Autor</span>
      </Etikett>
      <div className="mt-3 sm:flex sm:gap-4">
        <div className="flex items-center gap-3.5 sm:block">
          <img src={eliasPortrait} alt="Elias El-Gendy" width={72} height={72} loading="lazy" className="h-14 w-14 shrink-0 object-cover sm:h-[72px] sm:w-[72px]" />
          <p className="text-[17px] font-semibold text-foreground sm:hidden">
            <Link to="/ueber-mich" className="hover:text-primary">
              Elias El-Gendy
            </Link>
          </p>
        </div>
        <div>
          <p className="hidden text-[17px] font-semibold text-foreground sm:block">
            <Link to="/ueber-mich" className="hover:text-primary">
              Elias El-Gendy
            </Link>
          </p>
          <div className="mt-3 space-y-2 text-[15px] leading-[23px] text-foreground sm:mt-1 sm:text-[16px] sm:leading-[26px]">
            {absaetze.map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
          <p className="mt-1 flex flex-wrap gap-x-5 text-[15px] [&>a]:inline-flex [&>a]:min-h-[44px] [&>a]:items-center">
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
              LinkedIn
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
              Instagram
            </a>
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
              YouTube
            </a>
          </p>
        </div>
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
 * Runde 3: der Knopf sendet beim Klick `blog_aufruf_klick` mit Fassung „s1“ und `stelle` (Standard „schluss“); sonst unverändert.
 */
export const SchlussAufruf = ({
  oberzeile,
  titel,
  satz,
  knopfText,
  ziel,
  danach,
  kacheln = true,
  stelle = "schluss",
}: {
  oberzeile?: string;
  titel: ReactNode;
  satz?: string;
  knopfText: string;
  ziel: string;
  danach?: string;
  kacheln?: boolean;
  /** Platz für die Klick-Messung (Fassung „s1“). */
  stelle?: string;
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
          <span aria-hidden className="absolute left-[21%] top-[12%] hidden h-3 w-3 bg-[hsl(var(--blog-akzent))] lg:block" />
          <span aria-hidden className="absolute bottom-[18%] right-[4%] hidden h-3 w-3 bg-[hsl(var(--blog-akzent))] lg:block" />
          <span aria-hidden className="absolute right-[24%] top-[10%] hidden h-3 w-3 bg-[hsl(var(--blog-akzent))] lg:block" />
        </>
      )}
      <div className="relative z-10 mx-auto max-w-[980px]">
        {oberzeile && <p className="text-[16px] font-semibold leading-6 opacity-90">{oberzeile}</p>}
        <p
          className={cn("font-extrabold tracking-[-0.04em] [text-wrap:balance]", oberzeile && "mt-4", lang ? "leading-[1.05]" : "leading-[0.95]")}
          style={{ fontSize: lang ? "clamp(34px, 4.4vw, 62px)" : "clamp(46px, 6.4vw, 92px)" }}
        >
          {titel}
        </p>
        {satz && <p className="mx-auto mt-6 max-w-[640px] text-[18px] leading-[27px]">{satz}</p>}
        <Ziel
          ziel={ziel}
          mess={{ fassung: "s1", platz: stelle }}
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
 * Ruhige Tabelle (B1). SEO111 (Elias SEO110-08: „warum sind diese Sachen so dick … sieht unästhetisch aus“, „wie bei meinem Depot-Vergleich“): wie RTabelle
 * im Depot-Vergleich nur feine waagrechte Linien, Kopf ohne Fläche in kleinen grauen Großbuchstaben, erste Spalte „Merkmal“ mittelstark statt fett.
 * Die Beschriftung steht als echte <caption> (unsichtbar) in der Tabelle, damit Suchmaschinen und KI wissen, worum es geht. `hervorgehobeneSpalte` ist die Nummer der Anbieter-Spalte (0 ist die erste Anbieter-Spalte, nicht die Merkmal-Spalte); sie
 * wird hellblau hinterlegt (Zellen 7 %, Kopf 13 %), gedacht für unseren Dritten. Am Handy wischt man die Tabelle seitlich (eigener Rahmen
 * mit overflow-x), die Merkmal-Spalte klebt, die Seite selbst läuft nicht quer; die nächste Spalte beginnt rechts angeschnitten, damit man das
 * Wischen sieht (Elias seo102-02: größere Vergleiche am Handy swipen, nicht auf zwei Merkmale kürzen). Im Dunklen ist die hinterlegte Spalte stärker getönt. Abstand wie ein Bild: 24 px davor,
 * 48 px danach.
 */
export const RuhigeTabelle = ({
  merkmalTitel = "",
  spalten,
  zeilen,
  hervorgehobeneSpalte,
  nrEinsSpalte,
  quelle,
  beschriftung,
  kompakt = false,
}: {
  merkmalTitel?: string;
  spalten: string[];
  zeilen: { schluessel: string; merkmal: ReactNode; werte: ReactNode[] }[];
  hervorgehobeneSpalte?: number;
  /** Spalte der Nummer 1 (Elias SEO100-09: „du kannst auch ein bisschen markieren, dass S Broker der Beste ist“): kleine Marke „Unsere Nr. 1“ im Kopf und eine ganz leichte Tönung in Gold (8 %). */
  nrEinsSpalte?: number;
  quelle?: ReactNode;
  /** Für Screenreader, worum es in der Tabelle geht. */
  beschriftung: string;
  /**
   * Viele Spalten, die am Laptop in die Textspalte passen sollen (Runde 4 Nacharbeit, M6/M7: Zellen nie abgeschnitten): ab md keine Mindestbreite von 136 px, Zellen
   * umbrechen, Schrift 15 px. Am Handy bleibt es beim seitlichen Wischen mit dem Hinweis.
   */
  kompakt?: boolean;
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

  const zelle = cn("border-y", LINIE);
  // SEO103 Nacht, Schritt 2 (Elias seo102-02: „Die anderen haben doch teilweise auch größere Vergleiche, die man einfach dann auf dem Handy swipen kann … Warum hast du auf dem Handy
  // immer nur so 2 Vergleiche?“): Am Handy bleibt es eine echte Tabelle mit allen Merkmalen. Der Rahmen (overflow-x-auto) wischt seitlich, die erste Spalte (Name) bleibt beim
  // Wischen stehen (sticky, opaker Grund), Zelle 16/28, Innenrand 8 oben und unten, 12 links und rechts. Die Mindestbreiten sind so gewählt, dass in 350 px die erste Spalte (128 px) und
  // eine Wertespalte ganz stehen und die nächste Spalte rechts angeschnitten beginnt: so sieht man, dass man wischen kann. Ab md gilt, was vorher galt.
  const wenige = spalten.length <= 3;
  const minZelle = wenige ? "min-w-[132px] md:min-w-[136px]" : kompakt ? "min-w-[140px] md:min-w-[84px]" : "min-w-[140px] md:min-w-[136px]";
  const minMerkmal = wenige ? "min-w-[128px] md:min-w-[136px]" : kompakt ? "min-w-[128px] md:min-w-[96px]" : "min-w-[128px] md:min-w-[136px]";
  const innen = kompakt
    ? "px-3 py-2 text-[16px] leading-[28px] md:px-2.5 md:py-3 md:text-[15px] md:leading-[24px]"
    : "px-3 py-2 text-[16px] leading-[28px] md:px-3.5 md:py-3 md:text-[16px] md:leading-[26px]";
  const kopfZelle = cn("border-b", LINIE, innen, "text-left align-bottom text-[13px] font-semibold uppercase leading-5 tracking-[0.8px] text-muted-foreground md:text-[13px] md:leading-5");
  return (
    <figure data-vorlage="ruhige-tabelle" className="mb-12 mt-11 max-w-[760px] [:is(h2,h3)+&]:mt-6 [:is(h2,h3)+div>&]:mt-6">
      <div ref={rahmen} className="overflow-x-auto">
        <table className={cn("w-full border-collapse", TEXT_FARBE)}>
          <caption className="sr-only">{beschriftung}</caption>
          <thead>
            <tr>
              <th scope="col" className={cn(kopfZelle, GRUND, "sticky left-0 z-10", kompakt ? "md:w-[20%]" : "md:w-[30%]", minMerkmal)}>
                {merkmalTitel || <span className="sr-only">Merkmal</span>}
              </th>
              {spalten.map((s, i) => (
                <th
                  key={s}
                  scope="col"
                  data-nr-eins={i === nrEinsSpalte ? "" : undefined}
                  className={cn(
                    kopfZelle,
                    minZelle,
                    i === nrEinsSpalte
                      ? "bg-[color-mix(in_srgb,hsl(var(--blog-akzent))_8%,hsl(var(--blog-grund)))]"
                      : i === hervorgehobeneSpalte
                        ? "bg-primary/[0.13] text-primary dark:bg-primary/[0.22]"
                        : GRUND,
                  )}
                >
                  {i === nrEinsSpalte && <span className={cn(NR_MARKE, NR_GOLD, "mb-1 block whitespace-nowrap")}>Unsere Nr. 1</span>}
                  {i === nrEinsSpalte && " "}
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
                  className={cn(zelle, GRUND, innen, "sticky left-0 z-10 text-left align-middle font-medium text-foreground", minMerkmal)}
                >
                  {z.merkmal}
                </th>
                {z.werte.map((w, i) => (
                  <td
                    key={spalten[i] ?? i}
                    className={cn(
                      zelle,
                      innen,
                      "align-middle",
                      minZelle,
                      i === nrEinsSpalte && "bg-[hsl(var(--blog-akzent)/0.08)]",
                      i === hervorgehobeneSpalte && "bg-primary/[0.07] dark:bg-primary/[0.15]",
                    )}
                  >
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
/* 7 Bild mit Unterzeile (F2, I1)                                      */
/* ------------------------------------------------------------------ */

/**
 * Bild mit Unterzeile. Runde 3 (Elias SEO99-13: „F2 ist das Beste“, „der Browser-Rahmen … ist zu unästhetisch“): Standard für
 * Startseiten- und Produktseiten-Fotos (`format="quer"`) ist der Rahmen F2 wie Teamtown: randloses Bild im Seitenverhältnis 1600 : 816
 * (oben angeschnitten), dunkler Rahmen 7 px (am Handy 5 px), Ecken 20 px (am Handy 14 px), weicher Schatten. Kein Browser-Rahmen.
 * `format="hoch"` (App-Bild) und `rahmen="i1"` behalten den hellen Rahmen I1 (Höhe 460 px, Ecken 10 px, am Handy 300 px randlos).
 * Darunter ein kursiver Satz; 24 px Luft davor, 48 px danach (Base44). `alt` und `unterzeile` sind Pflicht. Fehlt das echte Bild
 * (`src`), gibt der Baustein nichts aus; `platzhalter` ist nur ein Schalter für die BausteinProbe.
 * Aufruf: `<BildMitUnterzeile src="/blog/versus/scalable-capital-startseite.jpg" alt="…" unterzeile="…" breite={1600} hoehe={900} />`
 */
export const BildMitUnterzeile = ({
  src,
  alt,
  unterzeile,
  format = "quer",
  rahmen,
  breite,
  hoehe,
  platzhalter,
}: {
  src?: string;
  alt: string;
  unterzeile: string;
  format?: "quer" | "hoch";
  /** „f2“ (Standard bei quer) oder „i1“ (heller Rahmen, Standard bei hoch). */
  rahmen?: "f2" | "i1";
  breite?: number;
  hoehe?: number;
  platzhalter?: string;
}) => {
  const hoch = format === "hoch";
  const art = rahmen ?? (hoch ? "i1" : "f2");
  if (!src && !platzhalter) return null;
  const ersatz = (
    <div
      role="img"
      aria-label={alt}
      className={cn("flex flex-col gap-3 rounded-t-[22px] border border-b-0 border-border bg-muted p-5", hoch ? "w-[260px]" : "h-full w-full")}
    >
      <span className="h-2 w-2/5 rounded bg-border" />
      <span className="h-2 w-4/5 rounded bg-border" />
      <span className="h-2 w-3/5 rounded bg-border" />
      <span className="mt-auto pb-4 text-center text-[14px] leading-5 text-muted-foreground">Bild folgt: {platzhalter ?? alt}</span>
    </div>
  );
  return (
    <figure data-vorlage="bild-mit-unterzeile" data-rahmen={art} className="mb-12 mt-6 max-w-[760px]">
      {art === "f2" ? (
        <div className="overflow-hidden rounded-[14px] border-[5px] border-[hsl(var(--blog-dunkel))] bg-[hsl(var(--blog-dunkel))] shadow-[0_18px_40px_rgb(0_0_0/.18)] dark:border-white/15 md:rounded-[20px] md:border-[7px]">
          <div className="aspect-[1600/816] w-full">
            {platzhalter || !src ? (
              ersatz
            ) : (
              <img src={src} alt={alt} width={breite} height={hoehe} loading="lazy" decoding="async" className="block h-full w-full object-cover object-top" />
            )}
          </div>
        </div>
      ) : (
        <div className={cn("-mx-4 flex h-[300px] justify-center overflow-hidden border-y bg-card pt-[26px] md:mx-0 md:h-[460px] md:rounded-[10px] md:border md:pt-[30px]", LINIE)}>
          {platzhalter || !src ? (
            ersatz
          ) : (
            <img
              src={src}
              alt={alt}
              width={breite}
              height={hoehe}
              loading="lazy"
              decoding="async"
              className={cn("block h-auto rounded-t-[22px] object-top", hoch ? "w-[260px] shadow-[0_10px_30px_rgb(0_0_0/.15)]" : "w-full")}
            />
          )}
        </div>
      )}
      <figcaption className="mt-3 text-[16px] italic leading-6 text-muted-foreground">{unterzeile}</figcaption>
    </figure>
  );
};

/**
 * Eine Kachel im Podest: Foto, Name (und Domain fürs Logo), optional der Bildausschnitt. `ausschnitt` ist die Lage links und rechts
 * (CSS object-position). `oben` und `unten` schneiden den Anteil (0 bis 1) der Bildhöhe von oben und unten ab; so fällt zum Beispiel
 * der weiße Balken am Kopf der S-Broker-Seite weg. Nur zugeschnitten, das Foto selbst bleibt unverändert. Ohne `domain` steht der
 * Name als Text in der weißen Kachel (zum Beispiel der Name eines ETFs).
 */
export type StartseitenBild = {
  src: string;
  name: string;
  domain?: string;
  ausschnitt?: string;
  oben?: number;
  unten?: number;
  /** Platz im Vergleich (VG24-08, Elias: „welcher Platz scalable ist und Trade Republic … Das sieht man hier auch nicht“): steht als „Nr. X“ über der Kachel. */
  platz?: number;
};

/** Marke „Nr. 1“ und Platz-Ziffer (Elias SEO100-09: „minimalistischer“): 13 px, fett, kein Kreis, kein Band. Platz 1 in Gold, der Rest grau. */
export const NR_MARKE = "text-[13px] font-bold leading-none tabular-nums";
/**
 * Marke „Nr. 1“ auf hellem Grund (Runde 3 Nacharbeit N1, Prüfer: Hellgold auf Creme hat nur etwa 1,6 : 1 Kontrast): Schrift in `--blog-akzent-text`,
 * dem dunklen Ton neben dem Gold (die Regel oben: Gold nie als Text auf hellem Grund). Im dunklen Modus steht die Marke auf dunklem Grund, dort wieder in Gold.
 */
export const NR_GOLD = "text-[hsl(var(--blog-akzent-text))] dark:text-[hsl(var(--blog-akzent))]";
/** Dieselbe Marke auf einer weißen Kachel (auch im dunklen Modus hell): immer der dunkle Ton. */
export const NR_GOLD_KACHEL = "text-[hsl(var(--blog-akzent-text))]";
export const NR_GRAU = "text-foreground/55";

/**
 * Titelbild als Podest (Elias SEO100-09: „das mit den Podest, wo S Broker auf eins war … als Titelbild sogar besser, psychologisch“):
 * `bilder` stehen in der Reihenfolge der Plätze, der erste ist Platz 1. Platz 1 steht in der Mitte, größer (Breite etwa 1,15-fach) und
 * höher gestellt, mit der kleinen Marke „Nr. 1“ darüber; Platz 2 links und Platz 3 rechts, tiefer. Kein „vs“, kein Band, kein Satz.
 * Jede Kachel zeigt oben das Foto bündig zum Bildinhalt, unten eine weiße Kachel mit Logo oder Namen. Am Handy sitzt das Bild mit
 * rundum Rand in der Hintergrundfarbe der Seite (20 px links und rechts wie der Text), am Laptop steht es rechts neben dem Titel.
 * Seitenverhältnis 705 : 421 wie das Bild im Kopf. Welche Fotos und in welcher Reihenfolge, entscheidet der Beitrag aus seinen Daten.
 * Aufruf: `<BeitragsKopf bild={<TitelbildStartseiten bilder={[{ src, name, domain }, …]} alt="…" />} … />`
 */
export const TitelbildStartseiten = ({ bilder, alt }: { bilder: StartseitenBild[]; alt: string }) => {
  const drei = bilder.slice(0, 3);
  // Ein Podest hat drei Plätze; mit weniger Bildern zeigt der Beitrag kein Titelbild.
  if (drei.length < 3) return null;
  // Anzeigefolge: Platz 2 links, Platz 1 Mitte, Platz 3 rechts.
  const folge = [1, 0, 2];
  // Lage je Kachel in Prozent des Bildes: Mitte 34 % breit und 91 % hoch (1,15-fach breiter, höher gestellt), außen 29,5 % breit und 76 % hoch.
  const lage = (i: number) => (i === 0 ? { left: "33%", width: "34%", top: "9%" } : i === 1 ? { left: "0%", width: "29.5%", top: "24%" } : { left: "70.5%", width: "29.5%", top: "24%" });
  return (
    <div
      role="img"
      aria-label={alt}
      data-vorlage="titelbild-startseiten"
      className="bg-[hsl(var(--blog-grund))] px-5 md:px-0"
    >
      <div className="relative aspect-[705/421] w-full">
        {folge.map((i) => {
          const b = drei[i];
          const oben = b.oben ?? 0;
          const unten = b.unten ?? 0;
          const sichtbar = 1 - oben - unten;
          return (
            <div
              key={`${b.name}-${i}`}
              data-platz={i + 1}
              className="absolute bottom-0 overflow-hidden rounded-[10px] bg-[hsl(var(--blog-tief))] md:rounded-[14px]"
              style={lage(i)}
            >
              <img
                src={b.src}
                alt=""
                aria-hidden
                loading="eager"
                decoding="async"
                className="absolute left-0 w-full max-w-none object-cover saturate-[.9]"
                style={{ objectPosition: `${b.ausschnitt ?? "50%"} top`, height: `${100 / sichtbar}%`, top: `${(-oben / sichtbar) * 100}%` }}
              />
              <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,hsl(222_60%_14%/0)_35%,hsl(222_60%_14%/.85))]" />
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-[6%] left-1/2 z-[2] grid h-[15%] min-h-[32px] w-[82%] -translate-x-1/2 place-items-center overflow-hidden bg-white px-[5%] shadow-[0_10px_30px_rgb(0_0_0/.18)]",
                  "rounded-[8px] md:rounded-[12px]",
                )}
              >
                {b.domain ? (
                  <span className="flex w-full min-w-0 justify-center [&_img]:max-h-[26px] md:[&_img]:max-h-none">
                    <AnbieterLogo name={b.name} domain={b.domain} gross />
                  </span>
                ) : (
                  <span className="line-clamp-2 text-center text-[11px] font-extrabold leading-[13px] text-[hsl(var(--blog-dunkel))] md:text-[14px] md:leading-[17px]">{b.name}</span>
                )}
              </span>
            </div>
          );
        })}
        <span
          aria-hidden
          data-vorlage="nr-eins"
          className={cn(NR_MARKE, NR_GOLD, "absolute left-1/2 top-[2%] -translate-x-1/2 whitespace-nowrap md:top-[1.5%]")}
        >
          Nr. {drei[0].platz ?? 1}
        </span>
        {/* VG24-08: die Plätze der beiden äußeren Kacheln aus den Daten, grau wie die Platz-Ziffern sonst. */}
        {[1, 2].map((i) =>
          drei[i].platz ? (
            <span
              key={`nr-${i}`}
              aria-hidden
              data-vorlage="nr-platz"
              className={cn(NR_MARKE, NR_GRAU, "absolute top-[16%] -translate-x-1/2 whitespace-nowrap md:top-[17%]")}
              style={{ left: i === 1 ? "14.75%" : "85.25%" }}
            >
              Nr. {drei[i].platz}
            </span>
          ) : null,
        )}
      </div>
    </div>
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
 * Fragen ausgeklappt (F1): je Frage eine H3 (24/32), 32 px über der ersten (SEO103 Nacht, Base44) und über jeder weiteren, darunter sofort die Antwort in einem oder mehreren Absätzen (40 bis 75 Wörter).
 * Nichts zum Aufklappen. Links stehen im Text der Antwort.
 */
export const FragenOffen = ({ fragen }: { fragen: Frage[] }) => (
  <div data-vorlage="fragen-offen" className="max-w-[760px]">
    {fragen.map((f) => (
      <div key={f.frage} className="mt-8">
        <h3 className={cn(TITEL_SCHRIFT, "text-[24px] leading-[32px] tracking-[-0.03em]")}>{f.frage}</h3>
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

/** Überschrift eines Schritts („01. …“) mit goldenem Quadrat davor (zweiter Akzent), Nummer blau, für Anleitungen. Ist eine H3. */
export const SchrittKopf = ({ nummer, titel, id }: { nummer: number; titel: string; id?: string }) => (
  <h3 id={id} className={cn(TITEL_SCHRIFT, "mb-2 mt-12 flex scroll-mt-24 items-start gap-3 text-[22px] leading-[28px] md:text-[26px] md:leading-[32px]")}>
    <span aria-hidden className={cn("mt-[9px] h-2.5 w-2.5 shrink-0 md:mt-[11px]", AKZENT)} />
    <span>
      <span className="tabular-nums text-primary">{String(nummer).padStart(2, "0")}.</span> {titel}
    </span>
  </h3>
);

/* ------------------------------------------------------------------ */
/* 10 Google-Kasten, ruhig                                             */
/* ------------------------------------------------------------------ */

const GoogleG = ({ className = "h-6 w-6" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={cn(className, "shrink-0")} aria-hidden>
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

/**
 * Ruhiger Google-Kasten im neuen Stil: dieselbe Aufgabe und derselbe Link wie GoogleKasten in bausteine.tsx (finanzmuslim als bevorzugte
 * Quelle bei Google, GOOGLE_QUELLE), aber schmal als eine weiße Zeile mit feinem Rand, damit er weit oben stehen kann, ohne mit dem
 * blauen Aufruf zu konkurrieren (Elias SEO99-11: „das mit Google auch deutlich weiter oben“). Empfohlen: direkt nach „Das Wichtigste“
 * oder nach dem ersten Absatz. Am Handy bricht „Hinzufügen“ unter den Text.
 */
export const GoogleKastenRuhig = ({ className }: { className?: string } = {}) => (
  <a
    href={GOOGLE_QUELLE}
    target="_blank"
    rel="noopener noreferrer"
    data-vorlage="google-quelle-ruhig"
    className={cn(
      "group mb-6 mt-6 flex max-w-[760px] flex-wrap items-center gap-x-3.5 gap-y-1 rounded-[10px] border px-4 py-3 transition-colors hover:border-foreground/40 md:flex-nowrap md:px-5",
      LINIE,
      KARTE,
      className,
    )}
  >
    <GoogleG className="h-6 w-6" />
    <span className="min-w-0 flex-1 basis-[220px] text-[15px] leading-[21px]">
      <span className="block font-semibold text-foreground">finanzmuslim bei Google als bevorzugte Quelle hinzufügen</span>
      <span className={cn("block text-[14px]", TEXT_FARBE)}>Dann zeigt dir Google unsere Vergleiche öfter.</span>
    </span>
    <span className="ml-[38px] inline-flex shrink-0 items-center gap-1 text-[15px] font-bold text-primary group-hover:underline md:ml-0">
      Hinzufügen <span aria-hidden>→</span>
    </span>
  </a>
);

/* ------------------------------------------------------------------ */
/* Quellen am Ende des Beitrags (SEO115-11)                            */
/* ------------------------------------------------------------------ */

/** Eintrag der Liste „Quellen“ (Typ und Daten in src/data/beitragQuellen.ts): eine Aussage des Beitrags und die Quelle, aus der sie kommt. */
export type { QuellenEintrag };

const istGelehrter = (e: QuellenEintrag) => /^Sheikh /.test(e.quelle);

/**
 * Zitierte Quellen fürs Artikel-Schema (`citation` am BlogPosting): nur Einträge mit öffentlicher Adresse, je Adresse einmal.
 * Gelehrte tauchen hier nie auf, sie haben keine Adresse.
 */
export const quellenZitate = (eintraege: QuellenEintrag[]) => {
  const gesehen = new Set<string>();
  const zitate = eintraege
    .filter((e) => e.url && !gesehen.has(e.url) && gesehen.add(e.url))
    .map((e) => ({ "@type": "CreativeWork", name: e.quelle, url: e.url }));
  return zitate.length > 0 ? zitate : undefined;
};

/**
 * Abschnitt „Quellen“ am Ende eines Beitrags (H2, normaler Fließtext in Größe und Farbe, kein Kleingedrucktes): je Zeile „Aussage: Quelle (Stand)“; Aussagen derselben
 * Quelle ohne Link stehen gebündelt in einer Zeile „Quelle: Aussage; Aussage“, damit der Name eines Gelehrten höchstens dreimal je Beitrag vorkommt.
 * Der Link steht nur, wo die Quelle ein öffentliches Dokument ist. Nennt die Liste einen Gelehrten, sagt ein Satz, dass er Quelle einer Aussage ist und nicht
 * Mitwirkender des Beitrags (Elias SEO115-11: „nicht so tun, als wäre es sein Beitrag“).
 */
export const Quellen = ({ eintraege }: { eintraege: QuellenEintrag[] }) => (
  <section id="quellen" data-vorlage="quellen">
    <H2 id="quellen-liste">Quellen</H2>
    <Fliesstext>
      <p>Diese Aussagen dieses Beitrags kommen aus diesen Quellen.</p>
      <ul>
        {quellenZeilen(eintraege).map((z) => (
          <li key={`${z.aussagen.join("|")}|${z.quelle}`}>
            {z.gebuendelt ? (
              <>
                {z.quelle}: {z.aussagen.join("; ")}
              </>
            ) : (
              <>
                {z.aussagen[0]}: {z.url ? <ExternLink href={z.url}>{z.quelle}</ExternLink> : z.quelle}
              </>
            )}
            {z.stand ? ` (${/^Stand/.test(z.stand) ? z.stand : `Stand ${z.stand}`})` : ""}
          </li>
        ))}
      </ul>
      {eintraege.some(istGelehrter) && <p>Gelehrte stehen hier als Quelle einzelner Aussagen.</p>}
    </Fliesstext>
  </section>
);
