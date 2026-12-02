import { Fragment, isValidElement, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Facebook, Instagram, Link2, Linkedin, Youtube } from "lucide-react";
import eliasPortrait from "@/assets/elias-autor.webp";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { GOOGLE_QUELLE, INSTAGRAM, LINKEDIN, SITE, Titelbild, Werbung, YOUTUBE } from "@/components/blog/bausteine";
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
const KOPF_GRUND = "bg-[color-mix(in_srgb,hsl(var(--foreground))_5%,hsl(var(--blog-grund)))]";

/**
 * Überschriften in der Schrift der Startseite (Figtree fett, eng gesetzt), nicht mehr Newsreader (Elias SEO99-11: „Die hatten wir
 * eigentlich nie … Wir haben doch eh auf der Main Page welche, die auch ein bisschen greifbarer wirken“). Gesetzt wie Base44
 * (Dazzed 600, H1 49,75/57,5 bei −0,022 em, H2 32/38 bei −0,01 em, gemessen 02.12.): kräftig, enge Zeilenhöhe, leicht negative Laufweite.
 */
const TITEL_SCHRIFT = "font-bold text-foreground tracking-[-0.025em]";

/** Überschrift der zweiten Ebene (Figtree 700, 32/38 wie Base44): 56 px darüber, 16 px darunter. */
export const H2 = ({ id, children, className }: { id: string; children: ReactNode; className?: string }) => (
  <h2 id={id} className={cn(TITEL_SCHRIFT, "mb-4 mt-14 scroll-mt-24 text-[26px] leading-[32px] md:text-[32px] md:leading-[38px]", className)}>
    {children}
  </h2>
);

/**
 * H3 als sichtbare kleine Zwischenüberschrift (Figtree 700, 22/30 wie zite): 40 px darüber, 8 px darunter, damit ein langer Abschnitt
 * öfter eine Stufe bekommt (Elias SEO99-11: „sehr viel Text und wenig Überschriften“). Mit `id` erscheint sie eingerückt im Inhalt.
 */
export const H3 = ({ id, children }: { id?: string; children: ReactNode }) => (
  <h3 id={id} className={cn(TITEL_SCHRIFT, "mb-2 mt-10 scroll-mt-24 text-[20px] leading-[28px] tracking-[-0.015em] md:text-[22px] md:leading-[30px]")}>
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
 * Seitenrahmen eines Beitrags: heller Grund über die ganze Breite (`--blog-grund`), darin der Kopf, darunter links das
 * Inhaltsverzeichnis (ab xl, 290 px), 110 px Lücke, rechts die Textspalte (760 px), ganz unten optional der Schluss-Aufruf über die
 * ganze Inhaltsbreite. Runde 2 (Elias SEO99-11: „guck mal, ob rechts wirklich auch gar kein Platz mehr ist“): Kopf, Titelbild,
 * Textspalte und Tabellen enden rechts an derselben Kante, der Rand rechts ist so breit wie links (bei 1440 je 140 px). Das Titelbild
 * läuft nicht mehr bis an den Fensterrand. Am Handy steht alles untereinander, der Seitenrand ist dort 16 px.
 */
export const BeitragsRahmen = ({ kopf, leiste, schluss, children }: { kopf: ReactNode; leiste?: ReactNode; schluss?: ReactNode; children: ReactNode }) => (
  <div data-vorlage="beitragsrahmen" className={cn("overflow-x-clip", GRUND)}>
    <div className="container px-4 pb-16 pt-8 md:px-6 md:pb-24 md:pt-11">
      <div className="mx-auto max-w-[1160px]">
        {kopf}
        <div className="mt-8 xl:mt-20 xl:grid xl:grid-cols-[290px_minmax(0,760px)] xl:gap-x-[110px]">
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
    <div data-vorlage="teilen" className="mt-6 flex flex-wrap items-center gap-1.5 sm:gap-2 lg:mt-8" aria-label="Beitrag teilen" role="group">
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

/** Rubrik-Marke über der Überschrift: das goldene Schild (zweiter Akzent), wie Base44 seine Rubrik als farbiges Feld setzt. */
const RubrikMarke = ({ children }: { children: ReactNode }) => (
  <span className={cn("inline-block rounded-[4px] px-[9px] py-[2px] text-[15px] font-bold leading-[24px]", AKZENT, AKZENT_TEXT)}>{children}</span>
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
 * Kopf des Beitrags (K1 mit der Höhe von Base44): Brotkrumen „Blog / Rubrik / Titel“, goldene Rubrik-Marke, H1 (Figtree 700, 48/54,
 * Spalte 540), Autor mit Foto, Veröffentlicht und Aktualisiert, Teilen (nur Zeichen). Das Bild steht rechts 150 px unter der Oberkante,
 * mit Ecken 10 px, und endet rechts an derselben Kante wie die Textspalte (Runde 2: rechts Luft statt Anschnitt am Fensterrand);
 * darunter die Linie, dann 80 px Luft bis zum Text.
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
    <div className={cn("[&>figure]:mt-0 md:overflow-hidden md:rounded-[10px]", variante === "bild-unten" && "max-w-[760px]")}>
      {bild ?? <Titelbild themenwort={rubrik} titel={titel} alt={bildAlt ?? `Titelbild: ${titel}, finanzmuslim Blog`} />}
    </div>
  ) : null;

  return (
    <header
      data-vorlage="beitragskopf"
      data-variante={variante}
      className={cn(
        "pb-0 lg:pb-20",
        variante === "bild-rechts" && "lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14 xl:grid-cols-[540px_minmax(0,1fr)]",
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
            TITEL_SCHRIFT,
            "mt-5 [text-wrap:balance] lg:mt-6",
            variante === "bild-rechts" && "text-[30px] leading-[36px] lg:text-[42px] lg:leading-[48px] xl:text-[48px] xl:leading-[54px]",
            variante === "bild-unten" && "max-w-[760px] text-[30px] leading-[36px] lg:text-[44px] lg:leading-[50px]",
            variante === "ohne-bild" && "text-[32px] leading-[38px] lg:text-[54px] lg:leading-[60px]",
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
            variante === "bild-rechts" && "lg:mt-0 lg:pt-[150px]",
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
 * Inhaltsverzeichnis (Runde 2 nach Elias SEO99-11): links, ab xl klebend 100 px unter der Oberkante, als weiße Karte mit feinem Rand und
 * der Überschrift „Inhalt“ (zite: „Table of contents“ 18 px fett auf weißer Karte). Jeder Eintrag zeigt die volle Überschrift des
 * Abschnitts, zweizeilig erlaubt („bei denen sind es ja wirklich Sätze“), H3 eingerückt und kleiner. Aus der alten Seitenleiste
 * übernommen, was dort übersichtlicher war: kein Strich vor jeder Zeile, 15 px statt 16 px, nur die aktuelle Zeile hebt sich ab.
 * Die Stelle zeigt ein kleines goldenes Viereck, das weich zur aktuellen Zeile gleitet; der Text dort rückt 18 px ein und wird dunkel
 * (zite gemessen 02.12.: Quadrat 10 px, Ecken 2,5 px, 0,5 s cubic-bezier(.45,0,.25,1.25); Text 0,5 s cubic-bezier(.22,1,.36,1)).
 * Darunter fest der blaue Aufruf-Kasten (mindestens 200 px hoch); auf Fenstern unter 780 px Höhe entfällt er (der Knopf oben in der
 * Leiste bleibt). Am Handy eine zugeklappte Zeile „Inhalt“ ohne Aufruf. Gehört in die linke Spalte von BeitragsRahmen.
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
  const ausDokument = useUeberschriftTexte(ids);
  const sichtbar = eintraege.length > 12 ? eintraege.filter((e) => !e.tief) : eintraege;
  const name = (e: Eintrag) => e.voll ?? ausDokument[e.id] ?? e.titel;
  const scrollBox = useRef<HTMLDivElement>(null);
  const [marke, setMarke] = useState<{ y: number; sichtbar: boolean }>({ y: 0, sichtbar: false });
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
          className={cn(TITEL_SCHRIFT, "flex min-h-[52px] w-full items-center justify-between text-[17px] tracking-[-0.01em]")}
        >
          Inhalt
          <ChevronDown className={cn("h-4 w-4 transition-transform", offen && "rotate-180")} aria-hidden />
        </button>
        {offen && <div className="pb-3">{liste(false)}</div>}
      </nav>

      <aside aria-label="Inhaltsverzeichnis" className="sticky top-[100px] hidden xl:block">
        <div>
          <div className={cn("rounded-[12px] border px-[22px] pb-5 pt-[22px]", LINIE, KARTE)} data-vorlage="toc-kasten">
            <p className={cn(TITEL_SCHRIFT, "mb-3 text-[18px] leading-[24px] tracking-[-0.01em]")}>Inhalt</p>
            <div
              ref={scrollBox}
              className="relative max-h-[calc(100vh-194px)] min-h-[160px] overflow-y-auto overflow-x-hidden [scrollbar-width:thin] [@media(min-height:780px)]:max-h-[calc(100vh-410px)]"
            >
              {liste(true)}
            </div>
          </div>
          <div
            className="mt-4 hidden min-h-[200px] flex-col justify-between rounded-[12px] px-[22px] py-6 text-white [@media(min-height:780px)]:flex"
            style={blauMitKorn()}
            data-vorlage="toc-aufruf"
          >
            <p className="text-[25px] font-bold leading-[29px] tracking-[-0.025em]">{aufruf.titel}</p>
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
    <rect x="6" y="34" width="11" height="22" rx="2" fill="currentColor" />
    <rect x="25" y="22" width="11" height="34" rx="2" fill="currentColor" />
    <rect x="44" y="8" width="11" height="48" rx="2" fill="currentColor" />
  </svg>
);

/**
 * Aufruf im Text: genau einer je Beitrag, bei rund 25 % der Wörter; höchstens 640 px (Bauplan: schmaler als die 760 px Text, damit er als Block auffällt), 70 px Luft darüber und darunter.
 * `voll` (A1): blauer Block mit Körnung und Bildzeichen (Innenrand 46/50/46/34, Titel 48/54). `top3` (A3): Logos der drei vorderen Anbieter aus der Rangfolge mit Partnerlink
 * und „Werbung“, unter jedem Depot die kurze Zeile zum Zins- oder Kredit-Hinweis aus zinsHinweise.ts (fehlt er, keine Zeile), der Knopf führt zum Vergleich. `hell` (A2): ruhiger Block im Ton der Kästen, Titel links, Knopf rechts. `zeile` (A4): schmale Zeile, `titel` ist der Satz, darunter `danach`.
 * `danach` ist die Zeile „Öffnet unseren Depot-Vergleich.“ unter dem Knopf, damit der Leser den nächsten Schritt kennt.
 * Bei `top3` setzen `oberzeile` (Standard „Unsere Top 3 Depots“) und `titel` (Standard: die drei Namen) die Beiträge selbst, damit der
 * Halal-Bezug des Beitrags darin stehen kann (Elias SEO99-11: „dieses Top 3, da kann man noch ein bisschen irgendwie halal“); das
 * Schild „Werbung“ steht immer, unabhängig von den Texten.
 * Runde 2: Titel in Figtree 700 statt Newsreader; das Bildzeichen in A1 ist das goldene Quadrat (zweiter Akzent) mit dunklen Balken,
 * wie Base44 ein blaues Quadrat in den orangen Block setzt.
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
          <p className={cn(TITEL_SCHRIFT, "mt-1 text-[24px] leading-7 md:text-[30px] md:leading-9")}>{titel}</p>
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
        className={cn("my-[70px] max-w-[640px] rounded-[12px] border px-[18px] pb-6 pt-[22px] md:px-[34px] md:pb-[34px] md:pt-8", LINIE, KARTE)}
      >
        <div className="mb-3 flex justify-end">
          <Werbung />
        </div>
        <ul className={cn("grid gap-3", mitHinweis ? "md:grid-cols-3 md:items-start" : "grid-cols-3")}>
          {drei.map(({ anbieter, platz }, i) => (
            <li key={anbieter.id} className={cn(mitHinweis && "flex items-start gap-3 md:block")}>
              <div className={cn(mitHinweis && "w-[120px] shrink-0 md:w-full")}>
                <p className={cn("mb-1.5 inline-block rounded-[3px] px-1.5 text-[12px] font-extrabold leading-[18px]", AKZENT, AKZENT_TEXT)}>Platz {platz}</p>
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
        <p className={cn(TITEL_SCHRIFT, "mt-2 text-[24px] leading-[30px] md:text-[28px] md:leading-[34px]")}>{titel ?? namen}</p>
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
      <p className="mb-3.5 mt-3 max-w-[520px] text-[30px] font-bold leading-[34px] tracking-[-0.03em] md:text-[44px] md:leading-[48px]">{titel}</p>
      {satz && <p className="mb-[30px] max-w-[560px] text-[18px] leading-[27px]">{satz}</p>}
      <Ziel ziel={ziel} className={cn("inline-flex h-[50px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-white px-6 text-[17px] font-extrabold md:w-auto", BLAU_AUF_WEISS)}>
        {knopfText}
        <span aria-hidden>→</span>
      </Ziel>
      {danach && <p className="mt-3 text-[15px] leading-[22px] opacity-90">{danach}</p>}
      <div
        aria-hidden
        className={cn("absolute bottom-0 right-0 hidden h-[100px] w-[100px] place-items-center md:grid", AKZENT_TEXT)}
        style={{ backgroundImage: KORN, backgroundColor: "hsl(var(--blog-akzent))" }}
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
export const GoogleKastenRuhig = () => (
  <a
    href={GOOGLE_QUELLE}
    target="_blank"
    rel="noopener noreferrer"
    data-vorlage="google-quelle-ruhig"
    className={cn(
      "group mb-6 mt-6 flex max-w-[760px] flex-wrap items-center gap-x-3.5 gap-y-1 rounded-[10px] border px-4 py-3 transition-colors hover:border-foreground/40 md:flex-nowrap md:px-5",
      LINIE,
      KARTE,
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
