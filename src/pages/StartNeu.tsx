import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, Globe, HandCoins, PiggyBank, Target, TrendingDown, TrendingUp } from "lucide-react";
import { FacebookLogo, InstagramLogo, TikTokLogo, YouTubeLogo } from "@/components/site/SocialLogos";
import Aufruf from "@/components/Aufruf";
import WissenSlider, { type WissenKarte } from "@/components/WissenSlider";
import Seo, { startseiteJsonLd } from "@/components/Seo";
import VergleichKarte, { CREME, TINTE } from "@/components/vergleich/VergleichKarte";
import { START_KARTEN } from "@/data/vergleichKarten";
import Tagesgewinner from "@/components/TagesgewinnerSpaeter";
import GuideBlaettern from "@/components/optin/GuideBlaettern";
import { STARTER_GUIDE_SEITEN } from "@/components/optin/starterGuideSeiten";
import { Flagge } from "@/components/land/Flagge";
import { sichtbareLaender } from "@/components/land/LandWahl";
import { beitragBySlug, beitragPfad } from "@/data/wissenBeitraege";
import { ANZAHL_ANBIETER, ANZAHL_HALAL_ANLAGEN, ueberZehner } from "@/data/anzahlen";
import { DIENST_META } from "@/data/dienstleistung";
import { LAENDER, type Land } from "@/lib/land";
import { cn } from "@/lib/utils";

/**
 * Neue Startseite (SN1, Elias 22.12.2026, raw/2026-12-22-elias-sn1-startseite-wie-finance-muslim.md): der Aufbau der englischen Seite
 * financemuslim.com (blauer erster Schirm mit runden Ecken unten, große Überschrift, Wahlkarten im Cremeton, Blöcke mit großen runden Ecken,
 * blaues Band am Ende), mit den Schriften, Farben und Bausteinen der deutschen Seite. Ohne großes Foto oben („Vielleicht ohne mein Bild“),
 * ohne Rechner-Bild („Rechnen, Prüfen, Plan, Finanzfluss bisschen danach gemacht“). Vier Vergleiche stehen am Handy im ersten Schirm
 * („mindestens Depot, Girokonto, Edelmetalle, Geschäftskonto“), die Länder sieht man als Flaggen, der Selbsttest ist der eine Knopf.
 * Die bisherige Startseite liegt im Entwurf unter /start-alt.
 *
 * SN2 (Elias 22.12.2026, raw/2026-12-22-elias-sn2-01-startseite-urteil-too-much-titel-top3-beige.md, „ein bisschen too much“): neue H1,
 * Karten mit Satz in seinen Worten und den Top 3 als Logos ohne Namen (`src/data/vergleichKarten.ts`), unter den Karten nur „Alle
 * Vergleiche“, ein Beige statt Grau, Rechner als größere Kacheln vor den Beiträgen, schärferes Foto.
 */

const LAND_ZIEL: Record<Land, string> = {
  de: "/vergleiche",
  at: "/at/vergleiche",
  ch: "/ch/vergleiche",
};

/* SN4g-01 (Elias 24.12.2026: „mach auf jeden Fall 4 Vergleiche rein. Und meinetwegen doch nochmal die Flaggen … Du kannst 2, 3 Versionen
   machen, aber auf jeden Fall in der Größe von A“): drei Fassungen am Handy zum Vergleichen, umschaltbar mit ?v=1|2|3 (nur im Entwurf,
   nach Elias' Wahl bleibt eine). 1: Länder zwischen Satz und Knopf, 2: Länder als kleine Zeile über der Überschrift, 3: Länder unter den
   Vergleichen. Auf hohen Handys (über 844 px) wächst der Abstand oben, zwischen Satz und Zeilen und zwischen den Zeilen mit (--mehr),
   damit das Blau gefüllt ist, ohne dass etwas dazukommt. */
const handyFassung = (): "1" | "2" | "3" => {
  try {
    const v = new URLSearchParams(window.location.search).get("v");
    return v === "2" || v === "3" ? v : "1";
  } catch {
    return "1";
  }
};

const LaenderHandy = ({ laender, art }: { laender: Land[]; art: "pillen" | "zeile" | "kacheln" }) => (
  <nav aria-label="Vergleiche nach Land" className="sm:hidden">
    <ul
      className={cn(
        art === "pillen" && "flex flex-wrap gap-2",
        art === "zeile" && "flex flex-wrap items-center gap-x-4 gap-y-1",
        art === "kacheln" && "grid grid-cols-3 gap-2",
      )}
    >
      {laender.map((land) => (
        <li key={land}>
          <Link
            to={LAND_ZIEL[land]}
            className={cn(
              "inline-flex items-center text-white",
              art === "pillen" && "min-h-[40px] gap-1.5 rounded-full bg-white/15 px-2.5 text-[13px] font-semibold",
              art === "zeile" && "min-h-[32px] gap-1.5 text-[14px] font-semibold text-white/90 underline-offset-4 hover:underline",
              art === "kacheln" && "min-h-[48px] w-full justify-center gap-2 rounded-[14px] bg-white/15 px-2 text-[14px] font-semibold",
            )}
          >
            <Flagge land={land} />
            <span className="max-[389px]:hidden">{LAENDER[land].name}</span>
            <span className="min-[390px]:hidden">{LAENDER[land].kurz}</span>
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

const ErsterSchirm = () => {
  const laender = sichtbareLaender();
  const v = handyFassung();
  return (
    /* SN4g (Elias SN4f-01: „generell die Proportion siehst, die Höhe, in der Sachen stehen … entspricht nicht der Norm von einer
       Webseite“): am Handy steht der Inhalt oben unter dem Kopf statt senkrecht mittig, die Überschrift hat 30 px (375 px breit: 28 px)
       wie IFG und finanzmuslim.com heute (gemessen am DOM, mess4g.mjs), zwei Zeilen statt drei. Ab 640 px unverändert.
       SN4 (Elias SN3-01: „man hätte sie noch ein bisschen länger machen können. Und dass dieser Guide von unten nicht rausguckt …
       2 cm offen lässt“): das Blau füllt den Schirm unter dem Kopf (60 / 68 px) bis auf rund 2 cm Weiß (72 / 80 px, Abstand im
       Block darunter), der Inhalt steht senkrecht mittig; Obergrenze für hohe Schirme. Am Handy groß gemessen (lvh), Inhalt geht vor. */
    <section
      aria-labelledby="start-titel"
      className="relative z-10 flex min-h-[min(880px,calc(100lvh-132px))] items-center max-sm:items-start max-sm:[--mehr:clamp(0px,calc(100lvh-844px),120px)] rounded-b-[32px] bg-primary text-white md:min-h-[min(940px,calc(100svh-148px))] lg:rounded-b-[40px]"
    >
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-4 pb-6 pt-5 kurz:gap-4 kurz:pb-4 kurz:pt-4 max-sm:!pt-[calc(clamp(24px,calc(100lvh-640px),40px)+var(--mehr)/4)] max-sm:!gap-[calc(clamp(16px,calc(100lvh-676px),24px)+var(--mehr)/4)] sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:pb-12 lg:pt-10">
        <div>
          {v === "2" && (
            <div className="mb-3">
              <LaenderHandy laender={laender} art="zeile" />
            </div>
          )}
          {/* SN4-01 (Elias 23.12.2026, gewählt): „Finanzen, die zu deinem Glauben passen“. */}
          <h1
            id="start-titel"
            className="text-[42px] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance] kurz:text-[36px] max-sm:!text-[30px] max-sm:!leading-[1.15] max-sm:!tracking-[-0.02em] max-[380px]:!text-[28px] sm:text-[52px] lg:text-[56px] xl:text-[60px]"
          >
            Finanzen, die zu deinem Glauben passen
          </h1>
          <p className="mt-3 max-w-[440px] text-[17px] leading-[26px] text-white/90 kurz:mt-2 kurz:text-[16px] kurz:leading-[23px] lg:mt-6 lg:text-[19px] lg:leading-[30px]">
            {/* SN4-01 (Elias: „finanzmuslim vergleicht über 120 anbieter auf islamische kriterien … sowas wie zinsen kosten“): gezählt sind es
                93 einzelne Anbieter, darum die echte Zahl abgerundet (ANZAHL_ANBIETER, Test in vergleiche.test.ts). */}
            finanzmuslim vergleicht über {ueberZehner(ANZAHL_ANBIETER)} Anbieter nach islamischen Kriterien, von Zinsen bis Kosten.
          </p>
          {/* Länder (Elias SN1: „dass man … die Sprachen immer wieder erkennt, mit Österreich, Schweiz“): je Land ein Link zu seinen Vergleichen. */}
          {/* SN4-01 (Elias: „bisschen freiheit, dass es nicht gequetscht wirkt bei den flaggen, ohne dass es unnatürlich aussieht“):
              mehr Abstand zwischen den Pillen und zu Satz und Knopf, Pillen etwas größer. */}
          {/* SN4f (Elias SN4e-01: „ich würde dann vielleicht die Flaggen rausnehmen. Ist too much“): am Handy ohne Flaggen; die Länder
              stehen im Fuß und auf „Alle Vergleiche“. Ab 640 px bleiben sie. */}
          {v === "1" && (
            <div className="mt-4">
              <LaenderHandy laender={laender} art="pillen" />
            </div>
          )}
          <nav aria-label="Vergleiche nach Land" className="mt-4 kurz:mt-3 max-sm:hidden lg:mt-8">
            <ul className="flex flex-wrap gap-2.5 lg:gap-3">
              {laender.map((land) => (
                <li key={land}>
                  <Link
                    to={LAND_ZIEL[land]}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full kurz:min-h-[36px] bg-white/15 px-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-white/25 lg:min-h-[44px] lg:px-4 lg:text-[15px]"
                  >
                    <Flagge land={land} />
                    {/* Am Handy das Kürzel, damit alle drei in einer Zeile stehen; ab 440 px der Name (mit mehr Luft passt er erst dort). */}
                    <span className="min-[440px]:hidden">{LAENDER[land].kurz}</span>
                    <span className="hidden min-[440px]:inline">{LAENDER[land].name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            to="/check?quelle=homepage"
            className="group mt-5 inline-flex min-h-[52px] w-full kurz:mt-4 kurz:min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-primary transition-colors hover:bg-[#EBF2FF] sm:w-auto lg:mt-10"
          >
            Selbsttest starten
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
        <div>
          {/* SN4d: am Handy eine Spalte mit Zeilen statt der 2×2-Wand (umbrechende Titel, vier dunkle Pfeilkreise). */}
          <div className="grid grid-cols-1 gap-2 max-sm:gap-[calc(8px+var(--mehr)/12)] sm:grid-cols-2 lg:gap-4">
            {/* SN4g-01 (Elias: „mach auf jeden Fall 4 Vergleiche rein“): am Handy wieder vier Zeilen, ersetzt SN4f (drei Zeilen). */}
            {START_KARTEN.map((k) => (
              <VergleichKarte key={k.to} {...k} ohneZeile aufBlau zeileHandy />
            ))}
          </div>
          {v === "3" && (
            <div className="mt-3">
              <LaenderHandy laender={laender} art="kacheln" />
            </div>
          )}
          {/* SN2 (Elias: „Dieses ETF Sparplan, Kryptobörsen, alle Vergleiche. Ich würde nur alle Vergleiche machen“). */}
          <Link
            to="/vergleiche"
            className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[16px] font-semibold text-white underline-offset-4 hover:underline lg:mt-5"
          >
            Alle Vergleiche
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
};

/**
 * Ein Block der Seite: dieselbe Spalte wie der erste Schirm, große runde Ecken wie auf financemuslim.com.
 * `abstand` (SN4, Elias SN3-01: „Oft macht man ein Thema pro Seitengröße, dass man nicht zu viel sieht“): fester großer Abstand über dem
 * Block, Handy 88 px, Laptop 120 px. Nur an hohen Schirmen wächst er, gerade so weit, dass Guide-Knopf und Rechner nie zugleich im Bild
 * stehen (770 und 724 sind die gemessenen Höhen von Guide-Knopf bis Rechner-Titel ohne Abstände, plus Kopf). SN4c (Prüfer SOLLTE 4): ersetzt
 * die schirmhohen Abschnitte mit mittigem Inhalt, die leere Flächen über Anlagen und Rechner ließen.
 */
const Block = ({
  children,
  className,
  id,
  abstand = false,
  abstandHandy = false,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  abstand?: boolean;
  /** SN4d: derselbe Abstand nur unter 1024 px (Beiträge: am Handy standen sie 40 px unter den Rechnern, am Laptop bleibt alles). */
  abstandHandy?: boolean;
}) => (
  <section
    id={id}
    className={cn(
      "px-4 sm:px-6",
      abstand && "!mt-[max(88px,calc((100lvh-770px)/2))] lg:!mt-[max(120px,calc((100svh-724px)/2))]",
      abstandHandy && "max-lg:!mt-[88px]",
    )}
  >
    <div className={cn("mx-auto w-full max-w-[1200px] rounded-[28px] px-5 py-8 sm:px-8 lg:rounded-[32px] lg:px-14 lg:py-14", className)}>{children}</div>
  </section>
);

const Titel = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <h2 className={cn("text-[30px] font-bold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] lg:text-[44px]", className)}>{children}</h2>
);

/** Beiträge wie bisher (VG23-08, VG24-02), Titel und Satz aus dem Register. */
const BESTE_BEITRAEGE = [
  "islamische-bank-deutschland",
  "trade-republic-halal",
  "halal-etfs",
  "girokonto-ohne-zinsen",
  "halal-gold-kaufen",
  "sind-aktien-halal",
  "ist-bitcoin-halal",
  "halal-investieren",
];
const NEU = new Set(["islamische-bank-deutschland", "trade-republic-halal"]);
/* SN3-01 (Elias 23.12.2026: „Die Blogbeiträge davor waren viel besser“): wieder der WissenSlider wie vor SN3. */
const wissenKarten: WissenKarte[] = [
  ...BESTE_BEITRAEGE.flatMap((slug) => {
    const b = beitragBySlug(slug);
    return b && !b.bald
      ? [
          {
            thema: b.thema,
            titel: b.name,
            text: b.desc,
            to: beitragPfad(b),
            neu: NEU.has(slug),
          },
        ]
      : [];
  }),
  { titel: "Alle Beiträge ansehen", to: "/blog", schlicht: true },
];

/**
 * Rechner als Kacheln im Cremeton (SN2, Elias: „Die Rechner, die sind ein bisschen zu klein geworden. Was kann man da machen, damit es ein
 * bisschen angenehmer aussieht?“).
 *
 * SN4d (Elias SN4c-02, 23.12.2026: „wenn man rüber mit der Maus auf einem Rechner ist, dass der sich direkt öffnet als Bild links“): je
 * Rechner ein Satz und ein echtes Bildschirmfoto.
 *
 * SN4f (Elias SN4e-01, 24.12.2026, raw/2026-12-24-elias-sn4e-01-flaggen-raus-halal-anlagen-heute-drei-rechner-bild.md: „lieber nur 3
 * Rechner … ein Bild vom Rechner sieht, so wie bei heute, aber ein bisschen kleiner … der soll durchgehend wechseln … mit seiner Maus
 * rüberstreicht … dieses Rendite-Rechner gefällt mir als Bild … mehr Sachen eingegeben … wenn da 2 Jahre und 8 Monate steht … macht gar
 * keinen Sinn“): kein Fächer mehr. Jedes Bild ist ein echter Ausschnitt des Rechners mit seinen Eingaben und dem Ergebnis (aufgenommen am
 * 24.12.2026 am Server, `~/arbeit/startseite-neu/rechnerbild.mjs`; Zakat mit 12.000 € Geld und 8.000 € Depot, Rendite mit 20 Jahren,
 * sonst die Startwerte). Das Bild wechselt von selbst, solange niemand darüberfährt; Darüberfahren zeigt sofort den Rechner unter der Maus.
 * Am Handy drei Rechner, drei eigene Bilder im Handy-Zuschnitt, kleiner als vorher.
 */
const RECHNER = [
  { titel: "Zakat Rechner", to: "/zakat-rechner", icon: Calculator, satz: "Wie viel Zakat du auf dein Geld zahlst.", bild: "zakat-rechner", b: 1176, h: 340, handy: { b: 676, h: 412 } },
  { titel: "Renditerechner", to: "/renditerechner", icon: TrendingUp, satz: "Was aus deinem Sparplan werden kann.", bild: "renditerechner", b: 1264, h: 744, handy: { b: 676, h: 780 } },
  {
    titel: "Bereinigungs\u00ADrechner",
    to: "/bereinigungsrechner",
    icon: HandCoins,
    satz: "Welchen Teil deiner Erträge du weitergibst.",
    bild: "bereinigungsrechner",
    b: 1176,
    h: 568,
  },
  { titel: "Sparzielrechner", to: "/sparzielrechner", icon: Target, satz: "Wann du dein Ziel erreichst, etwa die Hajj.", bild: "sparzielrechner", b: 1176, h: 1067 },
  { titel: "Budgetrechner", to: "/budgetrechner", icon: PiggyBank, satz: "Wie viel dir im Monat übrig bleibt.", bild: "budgetrechner", b: 1176, h: 607, handy: { b: 676, h: 804 } },
  {
    titel: "Auswanderungs\u00ADrechner",
    to: "/auswanderungsrechner",
    icon: Globe,
    satz: "Wie weit dein Gehalt in einem anderen Land reicht.",
    bild: "auswanderungsrechner",
    b: 1176,
    h: 758,
  },
  {
    titel: "Inflations\u00ADrechner",
    to: "/inflationsrechner",
    icon: TrendingDown,
    satz: "Was dein Geld in ein paar Jahren noch wert ist.",
    bild: "inflationsrechner",
    b: 1176,
    h: 721,
  },
] as const;

/** Reihenfolge des Wechsels: zuerst der Renditerechner (Elias: „dieses Rendite-Rechner gefällt mir als Bild“). */
const START = 1;
const TAKT_MS = 3500;
const HANDY_RECHNER = RECHNER.map((r, i) => ("handy" in r ? i : -1)).filter((i) => i >= 0);

const istHandy = () => typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches;
const ruhig = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Der Rechner-Block. Laptop: Titel, ein Satz, links das Bild, rechts die Kacheln wie bisher; das Bild wechselt alle 3,5 Sekunden zum
 * nächsten Rechner, fährt die Maus über eine Kachel (oder steht der Fokus darauf), zeigt es sofort diesen Rechner und bleibt stehen.
 * Handy (unter 640 px): das Bild klein oben, darunter drei Rechner als Zeilen und „Alle Rechner“; das Bild wechselt zwischen den drei.
 * Der Wechsel läuft nur, solange der Block im Bild ist, und nie bei „Bewegung reduzieren“.
 */
const RechnerBlock = () => {
  const [aktiv, setAktiv] = useState<number | null>(null);
  const [lauf, setLauf] = useState(START);
  const [sichtbar, setSichtbar] = useState(false);
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = blockRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSichtbar(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!sichtbar || aktiv !== null || ruhig()) return;
    const t = window.setInterval(() => {
      setLauf((i) => {
        if (istHandy()) {
          const pos = HANDY_RECHNER.indexOf(i);
          return HANDY_RECHNER[(pos + 1) % HANDY_RECHNER.length];
        }
        return (i + 1) % RECHNER.length;
      });
    }, TAKT_MS);
    return () => window.clearInterval(t);
  }, [sichtbar, aktiv]);

  /* Am Handy nur die drei Rechner mit Handy-Bild; steht der Lauf am Laptop gerade auf einem anderen, zeigt das Handy den Renditerechner. */
  const jetzt = aktiv ?? lauf;
  const jetztHandy = HANDY_RECHNER.includes(jetzt) ? jetzt : START;
  const a = RECHNER[jetzt];

  return (
    <Block abstand className="py-2 max-sm:px-0 lg:py-4">
      <div ref={blockRef}>
        <Titel>Rechner</Titel>
        <p className="mt-3 max-w-[560px] text-[17px] leading-[26px] text-foreground/80 max-sm:hidden lg:mt-4 lg:text-[19px] lg:leading-[30px]">
          Rechne mit deinen eigenen Zahlen, von der Zakat bis zum Sparziel. Das Ergebnis siehst du sofort.
        </p>
        <div className="mt-5 grid gap-4 lg:mt-8 lg:grid-cols-2 lg:items-center lg:gap-10">
          {/* Am Handy: das Bild des gerade gezeigten Handy-Rechners, verlinkt auf ihn. */}
          <Link
            to={RECHNER[jetztHandy].to}
            aria-label={`${RECHNER[jetztHandy].titel.replace("\u00AD", "")} öffnen`}
            className={cn("relative block h-[260px] w-full overflow-hidden rounded-[20px] p-3 sm:hidden", CREME)}
          >
            {HANDY_RECHNER.map((i) => {
              const r = RECHNER[i];
              return "handy" in r ? (
                <img
                  key={r.to}
                  src={`/bilder/start/rechner/handy-${r.bild}.webp`}
                  alt={jetztHandy === i ? `Ergebnis im ${r.titel.replace("\u00AD", "")} von finanzmuslim` : ""}
                  aria-hidden={jetztHandy !== i}
                  width={r.handy.b}
                  height={r.handy.h}
                  loading="lazy"
                  className={cn(
                    "absolute inset-3 m-auto max-h-[calc(100%-24px)] w-auto max-w-[calc(100%-24px)] rounded-[12px] object-contain transition-opacity duration-500 motion-reduce:transition-none",
                    jetztHandy === i ? "opacity-100" : "opacity-0",
                  )}
                />
              ) : null;
            })}
          </Link>
          {/* Ab 640 px: Bühne mit fester Höhe, damit beim Wechsel nichts springt; darunter Name und Satz des gezeigten Rechners. */}
          <Link
            to={a.to}
            aria-label={`${a.titel.replace("\u00AD", "")} öffnen`}
            className={cn("group relative mx-auto hidden w-full max-w-[560px] overflow-hidden rounded-[20px] p-5 sm:block lg:max-w-none lg:rounded-[28px]", CREME)}
          >
            <div className="relative aspect-[684/500] w-full lg:aspect-auto lg:h-[440px]">
              {RECHNER.map((r, i) => (
                <img
                  key={r.to}
                  src={`/bilder/start/rechner/${r.bild}.webp`}
                  alt={jetzt === i ? `Ergebnis im ${r.titel.replace("\u00AD", "")} von finanzmuslim` : ""}
                  aria-hidden={jetzt !== i}
                  width={r.b}
                  height={r.h}
                  loading="lazy"
                  className={cn(
                    "absolute inset-0 m-auto max-h-[calc(100%-44px)] w-auto max-w-full rounded-[14px] object-contain transition-opacity duration-300 motion-reduce:transition-none",
                    jetzt === i ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
              <p aria-hidden className={cn("absolute inset-x-0 bottom-0 text-center text-[17px] leading-6", TINTE)}>
                <span className="font-bold">{a.titel.replace("\u00AD", "")}</span> {a.satz}
              </p>
            </div>
          </Link>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-2 lg:gap-4" onMouseLeave={() => setAktiv(null)}>
            {RECHNER.map(({ titel, to, icon: Icon, ...r }, i) => (
              <li key={to} className={cn(!("handy" in r) && "max-sm:hidden")}>
                <Link
                  to={to}
                  onMouseEnter={() => setAktiv(i)}
                  onFocus={() => setAktiv(i)}
                  onBlur={() => setAktiv(null)}
                  className={cn(
                    "group flex h-full min-h-[112px] flex-col justify-between gap-4 rounded-[20px] p-4 transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none lg:min-h-[148px] lg:rounded-[24px] lg:p-6",
                    "max-sm:min-h-[60px] max-sm:flex-row max-sm:items-center max-sm:gap-3 max-sm:rounded-[16px] max-sm:px-3 max-sm:py-2.5",
                    CREME,
                    TINTE,
                  )}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-primary max-sm:h-10 max-sm:w-10 lg:h-12 lg:w-12 dark:bg-background">
                    <Icon className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
                  </span>
                  <span className="min-w-0 max-sm:flex-1">
                    <span className="block hyphens-manual text-[17px] font-bold leading-tight group-hover:underline group-hover:underline-offset-4 lg:text-[20px]">
                      {titel}
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 sm:hidden" aria-hidden />
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/rechner"
                className={cn(
                  "group flex h-full min-h-[112px] flex-col justify-between gap-4 rounded-[20px] bg-primary p-4 text-white transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none lg:min-h-[148px] lg:rounded-[24px] lg:p-6",
                  "max-sm:min-h-[56px] max-sm:flex-row max-sm:items-center max-sm:justify-center max-sm:gap-2 max-sm:rounded-full max-sm:py-3",
                )}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 max-sm:order-2 max-sm:h-auto max-sm:w-auto max-sm:bg-transparent lg:h-12 lg:w-12">
                  <ArrowRight className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
                </span>
                <span className="text-[17px] font-bold leading-tight lg:text-[20px]">Alle Rechner</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </Block>
  );
};

const KANAELE = [
  {
    name: "Instagram",
    href: "https://instagram.com/finanz.muslim",
    Logo: InstagramLogo,
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@finanz.muslim",
    Logo: TikTokLogo,
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@finanz.muslim",
    Logo: YouTubeLogo,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61590041086013",
    Logo: FacebookLogo,
  },
];

const StartNeu = () => (
  <main className="pb-6 lg:pb-10">
    <Seo title="finanzmuslim: Finanzvergleich für Muslime (Depot, Girokonto)" description={DIENST_META} path="/" jsonLd={startseiteJsonLd} />
    <ErsterSchirm />

    {/* SN2 (Elias: „wir haben zu viele verschiedene Töne. Dieses Beige ist gut“): Blau, Weiß und ein Beige, im Wechsel. Gelb bleibt nur der Kopfknopf. */}
    {/* SN4: rund 2 cm Weiß unter dem Blau (72 / 80 px), so beginnt der Guide erst unter der Kante. SN4c: der Guide steht ohne eigene Schirmhöhe, das Weiß ist damit genau diese 2 cm. */}
    <div className="mt-[72px] space-y-4 md:mt-20 lg:space-y-8">
      {/* Guide: derselbe blätternde Guide und derselbe Knopf wie bisher (AG4-06, GG2-07), jetzt im Beige statt Grau. */}
      <Block className={cn("relative overflow-hidden pt-16 text-center lg:pt-20", CREME, TINTE)}>
        {/* SN3 (Prüfer SN2 MUSS 1, Elias SN2: „zu viele verschiedene Töne“): Etikett blau statt gelb. */}
        <span className="absolute right-0 top-0 rounded-bl-2xl bg-primary px-5 py-2.5 text-[15px] font-extrabold uppercase italic tracking-wide text-white sm:text-[17px]">
          Ganz neu
        </span>
        <GuideBlaettern seiten={STARTER_GUIDE_SEITEN} alt="Der Halal Starter Guide von finanzmuslim" erstWennSichtbar />
        <h2 className="mt-8 text-[26px] font-extrabold uppercase leading-tight tracking-tight sm:text-[34px]">Halal Starter Guide</h2>
        <Aufruf to="/guide" gross className="mx-auto mt-5 block max-w-[520px]">
          Halal Starter Guide holen
        </Aufruf>
      </Block>

      {/* Anlagen auf Weiß zwischen zwei beigen Blöcken. SN3 (Prüfer SN2 SOLLTE): ohne Untersatz, ein Knopf, der Kursvermerk steht als Fußnote unten. */}
      {/* SN4f (Elias SN4e-01: „bei den Halal-Anlagen ist heute sogar besser. Das war gut“): am Handy wieder wie heute, mit Suchfeld,
          einzeiligen Namen und dem Innenrand. */}
      <Block abstand>
        {/* Am Laptop stehen Titel und Knopf mittig neben der Liste (Zeilen 1fr, auto, auto, 1fr), am Handy Titel, Liste, Knopf.
            SN4 (Elias SN3-01: „Das ist so klein … Die Knöpfe können ein bisschen größer sein“): Titel und Knopf eine Stufe größer, Form bleibt. */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_500px] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-14 lg:gap-y-6 [&>*]:min-w-0">
          <Titel className="text-[34px] leading-[1.06] lg:col-start-1 lg:row-start-2 lg:text-[56px] lg:leading-[1.04]">Geprüfte Halal-Anlagen</Titel>
          <div className="lg:col-start-2 lg:row-span-4 lg:row-start-1">
            <Tagesgewinner fussnoteIn="kurs-fussnote" />
          </div>
          <Aufruf to="/halal-anlagen" fokus className="block lg:col-start-1 lg:row-start-3 lg:justify-self-start">
            Alle {ANZAHL_HALAL_ANLAGEN} Anlagen ansehen
          </Aufruf>
        </div>
      </Block>

      {/* Rechner vor den Beiträgen (SN2: „Unsere besten Beiträge auf jeden Fall unter den Rechner“). SN4 Bild, SN4d Fächer, Satz und Bild je Rechner. */}
      <RechnerBlock />

      {/* Beiträge unter den Rechnern (SN2: „Die Blogs aber da drunter“). */}
      <Block abstandHandy className="py-2 max-sm:px-0 lg:py-4">
        <Titel>Unsere besten Beiträge</Titel>
        {/* SN4e: Die Spur des Sliders rastet 8 px links der Kante ein; am Handy 8 px Innenrand, damit die erste Karte unter dem Titel steht. */}
        <div className="mt-6 max-sm:px-2 lg:mt-10">
          <WissenSlider karten={wissenKarten} />
        </div>
      </Block>

      {/* Über mich wie in SN1 (SN3-02). SN4: dasselbe Bild schärfer, neu aus dem Original grau2.png (1600 px), 480 und 1024 px. */}
      <Block className={cn(CREME, TINTE)}>
        {/* SN4d: am Handy Titel, Foto klein mit Name daneben, Satz, Knopf (vorher rund 1.000 px hoch). Laptop unverändert.
            SN4f (Elias SN4e-01: „ich mochte, wie da die Logos eingebracht wurden … minimal kompakter … hinter Finanzmuslim steht, dann die
            Logos und dann mein Bild“): am Handy Titel, Foto, daneben Name und darunter die vier Zeichen eine Stufe kleiner, dann Satz und
            Knopf. Ausprobiert wurde auch Titel, Zeichen, Foto (Bilderfahrt SN4f): die Zeichen standen dort lose zwischen Titel und Foto. */}
        <div className="grid items-center gap-8 max-sm:gap-0 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <div className="max-sm:contents">
            <Titel className="max-sm:order-1">Wer hinter finanzmuslim steht</Titel>
            <p className="mt-3 max-w-[480px] text-[17px] leading-[26px] opacity-90 max-sm:order-3 max-sm:mt-4 lg:text-[19px] lg:leading-[30px]">
              Ich bin Elias. Ich prüfe jede Bank und jedes Depot, damit du nicht raten musst.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2 max-sm:hidden">
              {KANAELE.map(({ name, href, Logo }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white transition-transform hover:-translate-y-0.5 dark:bg-background"
                  >
                    <Logo className="h-7 w-7" />
                  </a>
                </li>
              ))}
            </ul>
            <Aufruf to="/ueber-mich" className="mt-6 block max-sm:order-4 max-sm:mt-5 sm:inline-block">
              Meine Geschichte
            </Aufruf>
          </div>
          {/* SN3-02 (Elias 23.12.2026: „muss gar nicht so riesig sein … das alte Bild war besser“): wieder Bild und Größe aus SN1. */}
          <figure className="w-full max-w-[260px] max-sm:order-2 max-sm:mt-5 max-sm:flex max-sm:max-w-none max-sm:items-center max-sm:gap-4 lg:ml-auto lg:max-w-[340px]">
            <img
              src="/elias-el-gendy.webp"
              srcSet="/elias-el-gendy.webp 480w, /elias-el-gendy-1024.webp 1024w"
              sizes="(min-width: 1024px) 340px, 260px"
              alt="Elias El-Gendy"
              width={480}
              height={480}
              loading="lazy"
              className="aspect-square w-full rounded-[24px] object-cover object-top max-sm:w-[112px] max-sm:shrink-0 max-sm:rounded-[20px]"
            />
            <figcaption className="mt-3 max-sm:mt-0">
              <span className="block text-[18px] font-bold leading-6">Elias El-Gendy</span>
              <span className="block text-[15px] leading-6 opacity-80">Gründer von finanzmuslim</span>
              {/* SN4f: am Handy die Zeichen unter dem Namen, dieselben Links wie die Reihe links am Laptop (dort ausgeblendet). */}
              <ul className="mt-2.5 flex gap-1.5 sm:hidden">
                {KANAELE.map(({ name, href, Logo }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-background"
                    >
                      <Logo className="h-[22px] w-[22px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </div>
      </Block>

      {/* Band zum Selbsttest am Ende, wie „New to this?“ auf financemuslim.com. */}
      <Block className="bg-primary text-white">
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            {/* SN4c-01 (Elias 23.12.2026, gewählt): statt „Unsicher, was zu dir passt?“ (nah am Nie „Finde, was zu dir passt“). */}
            <Titel>Noch nicht sicher?</Titel>
            <p className="mt-3 max-w-[480px] text-[17px] leading-[26px] text-white/90 lg:text-[19px] lg:leading-[30px]">
              Beantworte ein paar Fragen. Nach 60 Sekunden weißt du, mit welchem Girokonto oder Depot du startest.
            </p>
          </div>
          <Link
            to="/check?quelle=homepage-band"
            className="group mt-5 inline-flex min-h-[52px] w-full kurz:mt-4 kurz:min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-primary transition-colors hover:bg-[#EBF2FF] sm:w-auto lg:mt-0"
          >
            Selbsttest starten
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </Block>
    </div>
    {/* Fußnote zum Anlagen-Block (SN3, Regelbuch Nie: keine grauen Kleinzeilen oben, Pflichthinweise in die Fußnote). Den Text setzt
        `Tagesgewinner` hinein, sobald er geladen ist; so bleiben die Kursdaten aus dem ersten Paket der Startseite (TagesgewinnerSpaeter).
        SN4c: kurz unter die Liste gezogen (Prüfer 1 KANN), zurück ans Ende nach Prüfer 2 (Regelbuch Nie graue Kleinzeilen). */}
    <p id="kurs-fussnote" className="mx-auto mt-6 w-full max-w-[1200px] px-4 text-[13px] leading-5 text-muted-foreground empty:hidden sm:px-6 lg:mt-8" />
  </main>
);

export default StartNeu;
