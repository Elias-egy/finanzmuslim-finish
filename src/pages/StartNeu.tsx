import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Briefcase, Calculator, Globe, HandCoins, LayoutGrid, PiggyBank, Target, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { FacebookLogo, InstagramLogo, TikTokLogo, YouTubeLogo } from "@/components/site/SocialLogos";
import Aufruf from "@/components/Aufruf";
import WissenSlider, { type WissenKarte } from "@/components/WissenSlider";
import Seo, { startseiteJsonLd } from "@/components/Seo";
import VergleichKarte, { CREME, TINTE, Zeichen } from "@/components/vergleich/VergleichKarte";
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
import { useBesucherLand } from "@/lib/useLand";
import { cn } from "@/lib/utils";

/**
 * Neue Startseite (SN1, Elias 22.12.2026, raw/2026-12-22-elias-sn1-startseite-wie-finance-muslim.md): der Aufbau der englischen Seite
 * financemuslim.com (blauer erster Schirm mit runden Ecken unten, große Überschrift, Wahlkarten im Cremeton, Blöcke mit großen runden Ecken,
 * blaues Band am Ende), mit den Schriften, Farben und Bausteinen der deutschen Seite. Ohne großes Foto oben („Vielleicht ohne mein Bild“),
 * ohne Rechner-Bild („Rechnen, Prüfen, Plan, Finanzfluss bisschen danach gemacht“). Vier Vergleiche stehen am Handy im ersten Schirm
 * („mindestens Depot, Girokonto, Edelmetalle, Geschäftskonto“), die Länder sieht man als Flaggen, der Selbsttest ist der eine Knopf.
 *
 * SN2 (Elias 22.12.2026, raw/2026-12-22-elias-sn2-01-startseite-urteil-too-much-titel-top3-beige.md, „ein bisschen too much“): neue H1,
 * Karten mit Satz in seinen Worten und den Top 3 als Logos ohne Namen (`src/data/vergleichKarten.ts`), unter den Karten nur „Alle
 * Vergleiche“, ein Beige statt Grau, Rechner als größere Kacheln vor den Beiträgen, schärferes Foto.
 *
 * Entschieden am 31.12.2026 (Elias am selben Tag: „wir haben bei SN4 auch schon die ganzen neuen Website-Designs“, „viel mehr in den
 * Selbsttest führen … viel schneller“, „du kannst sie führen“): am Handy drei Kacheln, Rechner als Bühne, helles Blau statt Beige. Die
 * übrigen Probefassungen (?h, ?v, ?r, ?f) stehen in der Versionsgeschichte vor diesem Commit.
 */

/**
 * Wege in den Selbsttest. „schritt=fragen“ lässt die Verkaufsseite von /check aus und zeigt sofort die erste Frage: 61 von 76 Geräten ohne
 * Antwort haben dort den Startknopf nie angetippt (Website-Plan b1-test-start, 31.12.2026). Mit „start=2“ ist die erste Frage schon beantwortet.
 */
const TEST_START = "/check?quelle=homepage&schritt=fragen";
const TEST_ANTWORTEN = [
  { text: "Girokonto", to: "/check?quelle=homepage&start=2&a1=konto" },
  { text: "Halal Depot", to: "/check?quelle=homepage&start=2&a1=invest" },
  { text: "Geschäftskonto", to: "/check?quelle=homepage&a1=geschaeft" },
  { text: "Noch unsicher", to: "/check?quelle=homepage&start=2&a1=unsicher" },
] as const;

const LAND_ZIEL: Record<Land, string> = {
  de: "/vergleiche",
  at: "/at/vergleiche",
  ch: "/ch/vergleiche",
};

/* Handy (Elias 25.12.2026, raw/2026-12-25-elias-sn4g-13-handy-erster-schirm-zu-ueberfuellt-probephase.md: „zu wenig Fokus auf die Schrift …
   mindestens Halal Depot, Girokonto und Geschäftskonto … der Klick zu alle Vergleiche … Laptop ist wunderschön“). */
const HANDY_IDS = ["depot", "girokonto", "geschaeftskonto"] as const;
const HANDY_KARTEN = HANDY_IDS.map((id) => START_KARTEN.find((k) => k.id === id)!);
const KURZNAME: Record<(typeof HANDY_IDS)[number], string> = { depot: "Depot", girokonto: "Girokonto", geschaeftskonto: "Geschäfts\u00ADkonto" };

const LogoStapel = ({ logos, rand = "ring-primary" }: { logos: readonly { name: string; domain: string }[]; rand?: string }) => (
  <span aria-hidden className="isolate flex -space-x-2">
    {/* Das erste Logo liegt oben, damit der Erste der Rangfolge ganz zu sehen ist. */}
    {logos.map((l, i) => (
      <span key={l.domain} style={{ zIndex: logos.length - i }} className={cn("relative rounded-[10px] ring-2", rand)}>
        <Zeichen logo={l} gross={false} zeileHandy />
      </span>
    ))}
  </span>
);

const AlleLink = ({ className }: { className?: string }) => (
  <Link to="/vergleiche" className={cn("focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline", className)}>
    Alle Vergleiche
    <ArrowRight className="h-4 w-4" aria-hidden />
  </Link>
);

const Anker = ({ k }: { k: (typeof HANDY_KARTEN)[number] }) => (k.ankerZusatz ? <span className="sr-only"> {k.ankerZusatz}</span> : null);

/* Handy A: „Alle Vergleiche“ und drei Kacheln nebeneinander statt Zeilen untereinander. Erkannte Österreicher und Schweizer landen beim Tippen
   in der Fassung ihres Landes, darum zeigen die Kacheln dort auch deren erste drei. */
const HandyKacheln = () => {
  const land = useBesucherLand();
  return (
  <div className="pt-6 sm:hidden">
    <div className="flex items-center justify-between">
      <span className="text-[14px] font-semibold text-white">Beliebte Vergleiche</span>
      <AlleLink className="text-white" />
    </div>
    <ul className="mt-1 grid grid-cols-3 gap-2">
      {HANDY_KARTEN.map((k) => (
        <li key={k.id}>
          <Link to={k.to} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white flex h-full min-h-[118px] flex-col justify-between gap-3 rounded-[18px] bg-white/[0.12] p-3 transition-colors hover:bg-white/20">
            <LogoStapel logos={(land !== "de" && k.logosLand?.[land]) || k.logos} />
            <span className="block">
              <span className="block text-[13px] font-semibold text-white">Halal</span>
              <span className="block text-[15px] font-bold leading-[1.15] [hyphens:manual]">{KURZNAME[k.id]}</span>
              <Anker k={k} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
  );
};

/**
 * Nur für erkannte Besucher aus Österreich und der Schweiz und nur am Handy (Website-Plan c5-land, 31.12.2026): ein Tipp zu den Vergleichen
 * ihres Landes. Deutsche und Roboter sehen nichts, damit der erste Schirm ohne Länder bleibt (Elias SN4g-13: „Deutschland, Österreich,
 * Schweiz kann, glaube ich, hier erstmal weg“). Ab 640 px stehen die Länder schon als Pillen unter dem Satz.
 */
const LandHinweisHandy = () => {
  const land = useBesucherLand();
  if (land === "de") return null;
  return (
    <Link
      to={LAND_ZIEL[land]}
      data-start-land={land}
      className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white mb-6 inline-flex min-h-[44px] items-center gap-2 self-start rounded-full bg-white/[0.12] px-4 text-[15px] font-semibold text-white transition-colors hover:bg-white/25 sm:hidden"
    >
      <Flagge land={land} />
      Vergleiche für {LAENDER[land].mitArtikel}
      <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
};

/* Laptop unverändert (Elias SN4g-13: „Laptop ist wunderschön“). Am Handy Fassung A mit derselben H1, demselben Satz und demselben Knopf, nur
   unter 640 px anders gesetzt. */
const ErsterSchirm = () => {
  const laender = sichtbareLaender();
  return (
    /* SN4g (Elias SN4f-01: „generell die Proportion siehst, die Höhe, in der Sachen stehen … entspricht nicht der Norm von einer
       Webseite“): am Handy steht der Inhalt oben unter dem Kopf statt senkrecht mittig, die Überschrift hat 30 px (375 px breit: 28 px)
       wie IFG und finanzmuslim.com heute (gemessen am DOM, mess4g.mjs), zwei Zeilen statt drei. Ab 640 px unverändert.
       SN4 (Elias SN3-01: „man hätte sie noch ein bisschen länger machen können. Und dass dieser Guide von unten nicht rausguckt …
       2 cm offen lässt“): das Blau füllt den Schirm unter dem Kopf (60 / 68 px) bis auf rund 2 cm Weiß (72 / 80 px, Abstand im
       Block darunter), der Inhalt steht senkrecht mittig; Obergrenze für hohe Schirme. Am Handy groß gemessen (lvh), Inhalt geht vor. */
    <section
      aria-labelledby="start-titel"
      className="relative z-10 flex min-h-[min(880px,calc(100lvh-132px))] items-center rounded-b-[32px] bg-primary text-white max-sm:min-h-[min(780px,calc(100lvh-132px))] max-sm:items-stretch md:min-h-[min(940px,calc(100svh-148px))] lg:rounded-b-[40px]"
    >
      <div
        className={cn(
          "mx-auto grid w-full max-w-[1200px] gap-6 px-4 pb-6 pt-5 kurz:gap-4 kurz:pb-4 kurz:pt-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:pb-12 lg:pt-10",
          "max-sm:flex max-sm:flex-col max-sm:!gap-0 max-sm:px-5 max-sm:!pb-6 max-sm:!pt-[clamp(20px,calc(100lvh-720px),56px)]",
        )}
      >
        <div className="max-sm:flex max-sm:flex-1 max-sm:flex-col">
          {/* Am Handy steht der Text in der Mitte des freien Blaus, Knopf und Kacheln darunter im Daumenbereich. Solange das Cookie-Fenster
              offen ist, rückt der Text nach oben und der Knopf direkt darunter, sonst läge er beim ersten Besuch unter dem Fenster. */}
          <div className="max-sm:my-auto max-sm:flex max-sm:flex-col max-sm:[.einwilligung-offen_&]:my-0">
            <LandHinweisHandy />
          {/* SN4-01 (Elias 23.12.2026, gewählt): „Finanzen, die zu deinem Glauben passen“. */}
            <h1
            id="start-titel"
            className={cn(
              "text-[42px] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance] kurz:text-[36px] sm:text-[52px] lg:text-[56px] xl:text-[60px]",
              "max-sm:!text-[42px] max-sm:!leading-[1.04] max-[380px]:!text-[38px]",
            )}
          >
            Finanzen, die zu deinem Glauben passen
          </h1>
          <p
            className={cn(
              "mt-3 max-w-[440px] text-[17px] leading-[26px] text-white/90 kurz:mt-2 kurz:text-[16px] kurz:leading-[23px] lg:mt-6 lg:text-[19px] lg:leading-[30px]",
              "max-sm:!mt-4 max-sm:[text-wrap:pretty]",
            )}
          >
            {/* SN4-01 (Elias: „finanzmuslim vergleicht über 120 anbieter auf islamische kriterien … sowas wie zinsen kosten“): gezählt sind es
                93 einzelne Anbieter, darum die echte Zahl abgerundet (ANZAHL_ANBIETER, Test in vergleiche.test.ts). */}
            finanzmuslim vergleicht über {ueberZehner(ANZAHL_ANBIETER)} Anbieter nach islamischen Kriterien, von Zinsen bis Kosten.
          </p>
          </div>
          {/* Länder (Elias SN1: „dass man … die Sprachen immer wieder erkennt, mit Österreich, Schweiz“): je Land ein Link zu seinen Vergleichen. */}
          {/* SN4-01 (Elias: „bisschen freiheit, dass es nicht gequetscht wirkt bei den flaggen, ohne dass es unnatürlich aussieht“):
              mehr Abstand zwischen den Pillen und zu Satz und Knopf, Pillen etwas größer. */}
          {/* SN4f (Elias SN4e-01: „ich würde dann vielleicht die Flaggen rausnehmen. Ist too much“): am Handy ohne Flaggen; die Länder
              stehen im Fuß und auf „Alle Vergleiche“. Ab 640 px bleiben sie. */}
          <nav aria-label="Vergleiche nach Land" className="mt-4 kurz:mt-3 max-sm:hidden lg:mt-8">
            <ul className="flex flex-wrap gap-2.5 lg:gap-3">
              {laender.map((land) => (
                <li key={land}>
                  <Link
                    to={LAND_ZIEL[land]}
                    className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white inline-flex min-h-[40px] items-center gap-2 rounded-full kurz:min-h-[36px] bg-white/[0.12] px-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-white/25 lg:min-h-[44px] lg:px-4 lg:text-[15px]"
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
            to={TEST_START}
            className={cn(
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white group mt-5 inline-flex min-h-[52px] w-full kurz:mt-4 kurz:min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-primary transition-colors hover:bg-[#EBF2FF] sm:w-auto lg:mt-10",
              "max-sm:!mt-8 max-sm:!min-h-[54px] kurz:max-sm:!mt-6",
            )}
          >
            Selbsttest starten
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
        <HandyKacheln />
        <div className="max-sm:hidden">
          <div className="grid gap-2 sm:grid-cols-2 lg:gap-4">
            {START_KARTEN.map((k) => (
              <VergleichKarte key={k.to} {...k} ohneZeile aufBlau />
            ))}
          </div>
          {/* SN2 (Elias: „Dieses ETF Sparplan, Kryptobörsen, alle Vergleiche. Ich würde nur alle Vergleiche machen“). */}
          <Link
            to="/vergleiche"
            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[16px] font-semibold text-white underline-offset-4 hover:underline lg:mt-5"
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
  aussen,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  abstand?: boolean;
  /** SN4d: derselbe Abstand nur unter 1024 px (Beiträge: am Handy standen sie 40 px unter den Rechnern, am Laptop bleibt alles). */
  abstandHandy?: boolean;
  /** Klassen am äußeren Abschnitt, etwa die Reihenfolge am Handy. */
  aussen?: string;
}) => (
  <section
    id={id}
    className={cn(
      "px-4 sm:px-6",
      abstand && "!mt-[max(88px,calc((100lvh-770px)/2))] lg:!mt-[max(120px,calc((100svh-724px)/2))]",
      abstandHandy && "max-lg:!mt-[88px]",
      aussen,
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

/** Alle Rechner der Seite. */
const RECHNER = [
  { titel: "Zakat Rechner", to: "/zakat-rechner", icon: Calculator },
  { titel: "Renditerechner", to: "/renditerechner", icon: TrendingUp },
  { titel: "Bereinigungs\u00ADrechner", to: "/bereinigungsrechner", icon: HandCoins },
  { titel: "Sparzielrechner", to: "/sparzielrechner", icon: Target },
  { titel: "Budgetrechner", to: "/budgetrechner", icon: PiggyBank },
  { titel: "Auswanderungs\u00ADrechner", to: "/auswanderungsrechner", icon: Globe },
  { titel: "Inflations\u00ADrechner", to: "/inflationsrechner", icon: TrendingDown },
] as const;

const TAKT_MS = 3500;
const ruhig = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Rechner im Aufbau der geprüften Halal-Anlagen (Elias 25.12.2026, raw/2026-12-25-elias-sn4g-04-feedback-ganze-seite-laptop-und-handy.md:
 * „Das sieht richtig visuell gut aus … Super simpel … Die Bilder gefallen mir nicht … schlechte Screenshots“): links Titel, Satz und Knopf,
 * rechts eine Bühne in Blau mit einer gestalteten Ergebniskarte. Alle Zahlen sind echte Ergebnisse unserer Rechner mit genau diesen Eingaben
 * (aufgenommen am 24.12.2026, nachgerechnet am 31.12.2026): Renditerechner 1.000 € Start, 200 € im Monat, 20 Jahre, 6 % ergibt 93.895 €
 * (49.000 € eingezahlt); Zakat Rechner 12.000 € Geld und 8.000 € im Depot ergibt 350 € (2,5 % und 0,625 %); Inflationsrechner 10.000 €,
 * 10 Jahre, 2,5 % ergibt 7.812 €. Die Kurven sind maßstabsgetreu.
 */
const BEISPIELE = [
  {
    i: 1,
    eingabe: ["1.000 € Start", "200 € im Monat", "20 Jahre", "6 % im Jahr"],
    etikett: "Dein Depot nach 20 Jahren",
    zahl: "93.895 €",
    farbe: "text-gain",
    zusatz: "49.000 € eingezahlt, +44.895 € Gewinn",
    bild: "hoch",
  },
  {
    i: 0,
    eingabe: ["12.000 € Geld", "8.000 € im Depot"],
    etikett: "Deine Zakat",
    zahl: "350 €",
    farbe: "text-primary",
    zusatz: "300 € auf dein Geld, 50 € auf dein Depot",
    bild: "balken",
  },
  {
    i: 6,
    eingabe: ["10.000 € auf dem Konto", "10 Jahre", "2,5 % Inflation"],
    etikett: "Was dein Geld dann noch wert ist",
    zahl: "7.812 €",
    farbe: "text-loss",
    zusatz: "2.188 € weniger Kaufkraft",
    bild: "runter",
  },
] as const;

const KartenBild = ({ bild }: { bild: (typeof BEISPIELE)[number]["bild"] }) => {
  if (bild === "balken")
    return (
      <div aria-hidden className="mt-5">
        <div className="flex h-4 overflow-hidden rounded-full">
          <span className="block w-[85.7%] bg-primary" />
          <span className="block w-[14.3%] bg-[#705FF1]" />
        </div>
        <div className="mt-2 flex justify-between text-[13px] font-semibold text-[#13233A]/70">
          <span>Geld 300 €</span>
          <span>Depot 50 €</span>
        </div>
      </div>
    );
  /* 0 bis 100.000 € (hoch) bzw. 0 bis 10.000 € (runter) auf 88 px Höhe. */
  const hoch = bild === "hoch";
  return (
    <svg aria-hidden viewBox="0 0 300 96" preserveAspectRatio="none" className={cn("mt-5 h-[72px] w-full lg:h-[96px]", hoch ? "text-gain" : "text-loss")}>
      {hoch ? (
        <>
          <path d="M0 95 C 100 80, 200 55, 300 13 L300 96 L0 96 Z" fill="currentColor" opacity="0.12" />
          <path d="M0 95 L300 53" stroke="#13233A" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="5 5" fill="none" vectorEffect="non-scaling-stroke" />
          <path d="M0 95 C 100 80, 200 55, 300 13" stroke="currentColor" strokeWidth="3" fill="none" vectorEffect="non-scaling-stroke" />
        </>
      ) : (
        <>
          <path d="M0 8 C 100 13, 200 21, 300 27 L300 96 L0 96 Z" fill="currentColor" opacity="0.12" />
          <path d="M0 8 C 100 13, 200 21, 300 27" stroke="currentColor" strokeWidth="3" fill="none" vectorEffect="non-scaling-stroke" />
        </>
      )}
    </svg>
  );
};

/** Bühne mit der Ergebniskarte, wechselt alle 3,5 Sekunden; `zeige` hält sie auf einem Beispiel fest (Maus über einer Kachel). Berührung oder
    Tastatur-Fokus halten sie für immer an, die Maus nur, solange sie darüber steht: Wer antippt, landet beim Rechner, den er sieht. */
const ErgebnisBuehne = ({ zeige }: { zeige: number | null }) => {
  const [lauf, setLauf] = useState(0);
  const [sichtbar, setSichtbar] = useState(false);
  const [halt, setHalt] = useState<"nein" | "maus" | "fest">("nein");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setSichtbar(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!sichtbar || zeige !== null || halt !== "nein" || ruhig()) return;
    const t = window.setInterval(() => setLauf((i) => (i + 1) % BEISPIELE.length), TAKT_MS);
    return () => window.clearInterval(t);
  }, [sichtbar, zeige, halt]);
  const jetzt = zeige ?? lauf;
  return (
    <div
      ref={ref}
      className="rounded-[24px] bg-primary p-4 sm:p-6 lg:rounded-[32px] lg:p-10"
      onPointerDown={() => setHalt("fest")}
      onFocus={() => setHalt("fest")}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHalt((h) => (h === "fest" ? h : "maus"))}
      onPointerLeave={() => setHalt((h) => (h === "maus" ? "nein" : h))}
    >
      <div className="grid">
        {BEISPIELE.map((b, n) => {
          const r = RECHNER[b.i];
          const Icon = r.icon;
          return (
            <Link
              key={r.to}
              to={r.to}
              aria-hidden={jetzt !== n}
              tabIndex={jetzt === n ? undefined : -1}
              className={cn(
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white col-start-1 row-start-1 block rounded-[20px] bg-white p-5 text-[#13233A] shadow-[0_12px_40px_rgba(0,30,90,0.25)] transition-opacity duration-500 motion-reduce:transition-none lg:rounded-[24px] lg:p-7",
                jetzt === n ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EBF2FF] text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-[17px] font-bold lg:text-[19px]">{r.titel.replace("\u00AD", "")}</span>
                <span className="ml-auto text-[13px] font-semibold text-[#13233A]/70">Beispiel</span>
              </span>
              <span className="mt-4 flex flex-wrap gap-1.5">
                {b.eingabe.map((e) => (
                  <span key={e} className="rounded-full bg-[#EBF2FF] px-2.5 py-1 text-[13px] font-semibold text-[#13233A]/80">
                    {e}
                  </span>
                ))}
              </span>
              <span className="mt-5 block text-[14px] font-semibold text-[#13233A]/70">{b.etikett}</span>
              <span className={cn("block text-[40px] font-bold leading-[1.05] tracking-[-0.02em] lg:text-[56px]", b.farbe)}>{b.zahl}</span>
              <span className="mt-1 block text-[15px] text-[#13233A]/80">{b.zusatz}</span>
              <KartenBild bild={b.bild} />
            </Link>
          );
        })}
      </div>
      <div aria-hidden className="mt-4 flex justify-center gap-2 lg:mt-6">
        {BEISPIELE.map((b, n) => (
          <span key={b.i} className={cn("h-2 rounded-full transition-all", jetzt === n ? "w-6 bg-white" : "w-2 bg-white/40")} />
        ))}
      </div>
    </div>
  );
};

const RechnerBlock = () => {
  const [zeige, setZeige] = useState<number | null>(null);
  return (
    <Block abstand>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-x-14 [&>*]:min-w-0">
        <div>
          <Titel className="text-[34px] leading-[1.06] lg:text-[56px] lg:leading-[1.04]">Rechner</Titel>
          <p className="mt-3 max-w-[460px] text-[17px] leading-[26px] text-foreground/80 lg:mt-5 lg:text-[19px] lg:leading-[30px]">
            Rechne mit deinen eigenen Zahlen, von der Zakat bis zum Sparziel.
          </p>
          <ul className="mt-6 hidden grid-cols-2 gap-2 lg:grid" onMouseLeave={() => setZeige(null)}>
              {RECHNER.map(({ titel, to, icon: Icon }, i) => {
                const n = BEISPIELE.findIndex((b) => b.i === i);
                return (
                  <li key={to}>
                    <Link
                      to={to}
                      onMouseEnter={() => setZeige(n >= 0 ? n : null)}
                      onFocus={() => setZeige(n >= 0 ? n : null)}
                      onBlur={() => setZeige(null)}
                      className={cn("group flex min-h-[56px] items-center gap-3 rounded-[16px] px-3 py-2", CREME, TINTE)}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-primary dark:bg-background">
                        <Icon className="h-[18px] w-[18px]" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1 hyphens-manual text-[16px] font-bold leading-tight group-hover:underline group-hover:underline-offset-4">{titel}</span>
                    </Link>
                  </li>
                );
              })}
          </ul>
          <Aufruf to="/rechner" fokus className="mt-6 hidden lg:inline-block">
            Alle {RECHNER.length} Rechner ansehen
          </Aufruf>
        </div>
        <div>
          <ErgebnisBuehne zeige={zeige} />
          {/* Handy: drei Rechner als Zeilen wie bisher, dann der Knopf im Stil von „Alle Anlagen ansehen“. */}
          <ul className="mt-4 grid gap-2 sm:hidden">
            {BEISPIELE.map(({ i }) => {
              const { titel, to, icon: Icon } = RECHNER[i];
              return (
                <li key={to}>
                  <Link to={to} className={cn("flex min-h-[60px] items-center gap-3 rounded-[16px] px-3 py-2.5", CREME, TINTE)}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-primary dark:bg-background">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1 hyphens-manual text-[17px] font-bold leading-tight">{titel}</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
          <Aufruf to="/rechner" fokus className="mt-6 block lg:hidden">
            Alle {RECHNER.length} Rechner ansehen
          </Aufruf>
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
    /* SN4g-09: die Kreise sind auch im Dark Mode weiß, die Note bleibt schwarz. */
    Logo: ({ className }: { className?: string }) => <TikTokLogo className={className} aufWeiss />,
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

    {/* SN2 (Elias: „wir haben zu viele verschiedene Töne. Dieses Beige ist gut“): Blau, Weiß und ein heller Ton (seit 31.12.2026 Hellblau statt Beige), im Wechsel. Gelb bleibt nur der Kopfknopf. */}
    {/* SN4: rund 2 cm Weiß unter dem Blau (72 / 80 px), so beginnt der Guide erst unter der Kante. SN4c: der Guide steht ohne eigene Schirmhöhe, das Weiß ist damit genau diese 2 cm. */}
    <div className="mt-[72px] flex flex-col space-y-4 md:mt-20 lg:space-y-8">
      {/* Guide: derselbe blätternde Guide und derselbe Knopf wie bisher (AG4-06, GG2-07), jetzt im hellen Ton statt Grau. */}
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

      {/* Band zum Selbsttest am Ende, wie „New to this?“ auf financemuslim.com. Am Handy steht es seit dem 31.12.2026 schon hinter dem Guide
          und fragt gleich „Was suchst du gerade?“, wie die erste Frage im Test: ein Tipp auf die Antwort führt zur zweiten Frage (Elias:
          „viel mehr in den Selbsttest führen … viel schneller“). Im Code steht es darum direkt hinter dem Guide, damit Tastatur und
          Vorlesen am Handy derselben Reihenfolge folgen; ab 640 px steht es per `order` wie bisher am Ende. */}
      <Block aussen="sm:order-last" className="bg-primary text-white">
        <div className="lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div>
            {/* SN4c-01 (Elias 23.12.2026, gewählt): statt „Unsicher, was zu dir passt?“ (nah am Nie „Finde, was zu dir passt“). */}
            <Titel>Noch nicht sicher?</Titel>
            <p className="mt-3 max-w-[480px] text-[17px] leading-[26px] text-white/90 lg:text-[19px] lg:leading-[30px]">
              Beantworte ein paar Fragen. Nach 60 Sekunden weißt du, mit welchem Girokonto oder Depot du startest.
            </p>
          </div>
          <Link
            to={TEST_START}
            className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white group mt-5 inline-flex min-h-[52px] w-full kurz:mt-4 kurz:min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-primary transition-colors hover:bg-[#EBF2FF] max-sm:hidden sm:w-auto lg:mt-0"
          >
            Selbsttest starten
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <nav aria-labelledby="start-testfrage" className="mt-6 sm:hidden">
            <p id="start-testfrage" className="text-[17px] font-bold">
              Was suchst du gerade?
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {TEST_ANTWORTEN.map((a) => (
                <li key={a.text}>
                  <Link to={a.to} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white flex min-h-[52px] items-center justify-center rounded-full bg-white px-3 text-center text-[16px] font-bold leading-tight text-primary transition-colors hover:bg-[#EBF2FF]">
                    {a.text}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Block>

      {/* Anlagen auf Weiß zwischen zwei hellen Blöcken. SN3 (Prüfer SN2 SOLLTE): ohne Untersatz, ein Knopf, der Kursvermerk steht als Fußnote unten. */}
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

      {/* Rechner vor den Beiträgen (SN2: „Unsere besten Beiträge auf jeden Fall unter den Rechner“). */}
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
              Ich bin Elias. Ich prüfe Banken und Depots, damit du nicht raten musst.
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
              sizes="(min-width: 1024px) 340px, (min-width: 640px) 260px, 112px"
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
    </div>
    {/* Fußnote zum Anlagen-Block (SN3, Regelbuch Nie: keine grauen Kleinzeilen oben, Pflichthinweise in die Fußnote). Den Text setzt
        `Tagesgewinner` hinein, sobald er geladen ist; so bleiben die Kursdaten aus dem ersten Paket der Startseite (TagesgewinnerSpaeter).
        SN4c: kurz unter die Liste gezogen (Prüfer 1 KANN), zurück ans Ende nach Prüfer 2 (Regelbuch Nie graue Kleinzeilen). */}
    <p id="kurs-fussnote" className="mx-auto mt-6 w-full max-w-[1200px] px-4 text-[13px] leading-5 text-muted-foreground empty:hidden sm:px-6 lg:mt-8" />
  </main>
);

export default StartNeu;
