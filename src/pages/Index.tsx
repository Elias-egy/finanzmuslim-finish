import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Bitcoin,
  Briefcase,
  ArrowRight,
  Calculator,
  ChevronRight,
  Coins,
  Globe,
  LineChart,
  PiggyBank,
  Repeat,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { FacebookLogo, InstagramLogo, TikTokLogo, YouTubeLogo } from "@/components/site/SocialLogos";
import Aufruf from "@/components/Aufruf";
import Seo, { startseiteJsonLd } from "@/components/Seo";
import LandHinweisStart from "@/components/land/LandHinweisStart";
import WissenSlider, { type WissenKarte } from "@/components/WissenSlider";
import { beitragBySlug, beitragPfad } from "@/data/wissenBeitraege";
import Tagesgewinner from "@/components/TagesgewinnerSpaeter";
import MotivBild from "@/components/MotivBild";
import OsWelt, { OS_GRUND } from "@/components/OsWelt";
import GuideBlaettern from "@/components/optin/GuideBlaettern";
import { STARTER_GUIDE_SEITEN } from "@/components/optin/starterGuideSeiten";
import { MIT_OS } from "@/config/phase";
import { ANZAHL_HALAL_ANLAGEN } from "@/data/anzahlen";
import { DIENST_META } from "@/data/dienstleistung";

import eliasCutout from "@/assets/elias-freigestellt.webp";
import rechnerRender from "@/assets/rechner-v2.webp";

/** Kacheln wie auf /vergleiche. Ohne Ziel wird eine Kachel nicht gezeigt,
 *  kein "bald" mehr (16.09.2026, Bewerbung bei Partnernetzwerken). Am Handy steht Edelmetalle an dritter
 *  Stelle, damit Depot, Girokonto und Edelmetalle unter dem Foto zu sehen sind (Elias, 30.10.2026, FOTO1). */
/* VS5-06 (Elias 11.11.2026): am Laptop alle Vergleiche wie vorher, am Handy nur vier („Depot, Girokonto, Krypto,
   Edelmetalle“) und darunter der Weg zu allen Vergleichen. */
/* VG1 (Elias 23.11.2026: „Also 8 immer draußen haben“; Krypto, Edelmetall, Steuer und Prüf-Apps ohne Abschluss, „Prüf-Apps
   … das Erste, was rausfliegen würde“): hier die sechs Vergleiche, die am nächsten an einer Eröffnung sind, am Handy vier.
   Krypto, Halal-Aktien-Apps und Steuersoftware stehen unter „Alle Vergleiche“. */
/* VG2 (Elias 23.11.2026: „Geschäftskonto könnte aber noch ganz oben sein.“, „in die Top 6 Edelmetalle kann trotzdem da
   bleiben.“): Geschäftskonto steht vorn. Dafür weicht das Konto für Umrah und Urlaub. Am Handy vier: Geschäftskonto, Depot,
   Girokonto, ETF-Sparplan; Edelmetalle (bisher kein Abschluss) steht dort unter „Alle Vergleiche“.
   VG8-02 (25.11.2026, Elias VG8-01: „Ja, beide sollen raus, Studenten.“): Studenten- und Umrah-Konto sind ganz raus,
   das Handy-Feld vier füllt der ETF-Sparplan. */
/* SEO85 (Elias SEO84-03, 25.11.2026: „Krypto-Vergleich kann als 6. Vergleich rein … Depot, dann in der Mitte Giro … dann kommt
   Edelmetalle, dann kommt Geschäft, dann kommt ETF-Sparplan und dann kommt Krypto. Das sind die 6.“): sechs Vergleiche in seiner
   Reihenfolge, am Laptop zwei Reihen zu drei. Am Handy die ersten vier in derselben Reihenfolge, ETF-Sparplan und Krypto unter
   „Alle Vergleiche“ (VS5-06: am Handy vier). Ersetzt die Reihenfolge aus VG2. */
/* SEO106 (Linkplan, Zeilen „Startseite, Kacheln Vergleiche“): die Kacheln tragen das Zielwort der Zielseite statt eines Worts. */
const categories = [
  { label: "Halal Depot", icon: LineChart, to: "/vergleich/depot", handy: "max-md:order-1" },
  { label: "Halal Girokonto", icon: Wallet, to: "/vergleich/girokonto", handy: "max-md:order-2" },
  { label: "Edelmetalle kaufen", icon: Coins, to: "/vergleich/edelmetalle", handy: "max-md:order-3" },
  { label: "Geschäftskonto Vergleich", icon: Briefcase, to: "/vergleich/geschaeftskonto", handy: "max-md:order-4" },
  { label: "ETF Sparplan Vergleich", icon: Repeat, to: "/vergleich/etf-sparplan", handy: "max-md:hidden" },
  { label: "Krypto-Börsen", icon: Bitcoin, to: "/vergleich/krypto", handy: "max-md:hidden" },
];

/** Sieben Rechner, jeder mit eigener Seite. Kein Etikett „Neu“ (VG24-02, Elias 03.12.2026: „Sakat Rechner neu … dieses Neu kann weg“). */
const calculators = [
  { title: "Zakat Rechner", to: "/zakat-rechner", icon: Calculator },
  { title: "Renditerechner", to: "/renditerechner", icon: TrendingUp },
  { title: "Auswanderungs\u00ADrechner", to: "/auswanderungsrechner", icon: Globe },
  // K-Korr4 (Prüfung 5, S9): ein Name je Seite, wie Menü, H1 und /rechner; „Dividenden reinigen“ ist der Beitrag /blog/ertraege-reinigen.
  { title: "Bereinigungsrechner", to: "/bereinigungsrechner", icon: Sparkles },
  { title: "Budgetrechner", to: "/budgetrechner", icon: PiggyBank },
  { title: "Sparzielrechner", to: "/sparzielrechner", icon: Target },
  { title: "Inflationsrechner", to: "/inflationsrechner", icon: TrendingDown },
];

/**
 * Bereich „Blog“ der Startseite (VG23-08, Elias 03.12.2026: „Die Blogbeiträge auf der Hauptseite … müssen auch ein neues
 * Design haben. Die ist Investieren, Liste, Datenbank. Da machen wir einfach unsere besten Blogs hin“). Statt Freebie-Listen und
 * Datenbank stehen hier die Beiträge nah an den Vergleichen: Halal ETFs und Depot, Girokonto, Gold, Aktien. Titel, Satz und
 * Adresse kommen aus dem Register (`wissenBeitraege`), damit nichts doppelt gepflegt wird.
 * VG24-02 (Elias 03.12.2026: „Da dieses Neue kannst du machen bei denen die am beliebtesten sein könnten. KT Bank und vielleicht
 * sowas wie Trade Republic alternativ meinetwegen. Und das sind die vorderen.“): der KT-Bank-Beitrag (Bestes Bankkonto für
 * Muslime) und Trade Republic Alternative ganz vorn und nur sie mit „Neu“, alle anderen ohne.
 */
const BESTE_BEITRAEGE = [
  // SEO106 B4a: die Bank-Seite ersetzt den nie live gegangenen Beitrag „Bestes Bankkonto für Muslime“ an derselben Stelle.
  "islamische-bank-deutschland",
  "trade-republic-halal",
  "halal-etfs",
  // SEO106 B7: „scalable-capital-vs-trade-republic“ zurückgestellt (src/data/zurueckgestellt.ts).
  "girokonto-ohne-zinsen",
  "halal-gold-kaufen",
  "sind-aktien-halal",
  "ist-bitcoin-halal",
  // SEO106 (Linkplan): Startseite und Guide zielen auf „halal investieren“, die Startseite verlinkt den Guide mit dem Wort (ENDSYSTEM R7.4).
  "halal-investieren",
];
const NEU = new Set(["islamische-bank-deutschland", "trade-republic-halal"]);
const wissenKarten: WissenKarte[] = [
  ...BESTE_BEITRAEGE.flatMap((slug) => {
    const b = beitragBySlug(slug);
    return b && !b.bald
      ? [{ thema: b.thema, titel: b.name, text: b.desc, to: beitragPfad(b), neu: NEU.has(slug) }]
      : [];
  }),
  { titel: "Alle Beiträge ansehen", to: "/blog", schlicht: true },
];

const kanaele = [
  {
    name: "Instagram",
    href: "https://instagram.com/finanz.muslim",
    Logo: InstagramLogo,
    handle: "@finanz.muslim",
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@finanz.muslim",
    Logo: TikTokLogo,
    handle: "@finanz.muslim",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@finanz.muslim",
    Logo: YouTubeLogo,
    handle: "@finanz.muslim",
  },
  // AG4-08 (Elias: „Kanäle, folge mir, hast du Facebook gar nicht drin“): dieselbe Seite wie im Fuß und im ManyChat-Folgen-Knopf (MC11)
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61590041086013",
    Logo: FacebookLogo,
    handle: "Finanz Muslim",
  },
];

/** Kleine Zeilenkachel unter einem Themenblock: Symbol, Text, Chevron. */
const Zeile = ({
  titel,
  to,
  icon: Icon,
  etikett,
  nurAbMd = false,
}: {
  titel: string;
  to?: string;
  icon: typeof Calculator;
  etikett?: React.ReactNode;
  /** Auf dem Handy ausblenden. Die Liste dort endet nach vier Zeilen. */
  nurAbMd?: boolean;
}) =>
  to ? (
    <Link to={to} className={`group row-tile ${nurAbMd ? "max-md:hidden" : ""}`}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-[22px] w-[22px] text-primary" aria-hidden />
      </span>
      <span className="flex min-w-0 flex-1 flex-wrap items-center gap-2 text-[17px] font-bold text-foreground group-hover:text-primary">
        {/* RN8: am Handy bleiben neben Symbol und Pfeil nur gut 170 px; ein langes Wort darf an der
            weichen Trennung brechen, statt unter den Pfeil zu laufen. */}
        <span className="min-w-0 break-words hyphens-manual">{titel}</span>
        {etikett}
      </span>
      <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />
    </Link>
  ) : (
    <div aria-disabled="true" className="row-tile border-border bg-muted opacity-60">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-background">
        <Icon className="h-[22px] w-[22px] text-muted-foreground" aria-hidden />
      </span>
      <span className="min-w-0 flex-1 text-[17px] font-bold text-muted-foreground">{titel}</span>
      <span className="badge-soon shrink-0">bald</span>
    </div>
  );

const Index = () => {
  // Zwei Fassungen des OS-Blocks zum Vergleich (VS5): dunkel ist der Standard, ?os=hell zeigt die helle.
  const osHell = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("os") === "hell";
  // Mit /#os direkt am OS-Block oeffnen (zum Zeigen an der Stelle); die Seite setzt sich beim Laden sonst nach oben.
  useEffect(() => {
    if (window.location.hash !== "#os") return;
    const t = window.setTimeout(() => document.getElementById("os")?.scrollIntoView({ block: "start" }), 400);
    return () => window.clearTimeout(t);
  }, []);
  return (
  <main>
    <Seo
      /* SEO108 (Bericht data/seo/seo108/bericht-livegang.md Abschnitt 3 Zeile 3 und 5c): „halal investieren“ trägt nur noch /blog/halal-investieren.
         Die Startseite holt ihre Klicks über die Marke („finanzmuslim“ 360 Einblendungen, Platz 1; November 41 von 87 Klicks), darum Marke vorn. */
      /* SEO116 S1 (Elias 08.12.2026: „ganz klar definieren, was wir anbieten“): Title und Meta sagen, dass finanzmuslim ein Vergleichsportal ist; Semrush: Dienstleister-Seiten werden am häufigsten zitiert. */
      title="finanzmuslim: Finanzvergleich für Muslime (Depot, Girokonto)"
      description={DIENST_META}
      path="/"
      jsonLd={startseiteJsonLd}
    />

    {/* Ein durchgehendes Raster. Handy 16px zwischen den Abschnitten, Desktop 24px. */}
    <div className="container space-y-4 py-4 md:space-y-6 md:py-6">
      {/* 1 — Hero-Platte mit Kategorie-Kacheln darunter. Kein Knopf "Zu allen Vergleichen":
          bei sechs Vergleichen stehen alle als Kachel da (Elias, 14.10.2026).
          Ab Tablet fuellt der Abschnitt genau den ersten Bildschirm: Platte oben, die sechs Vergleiche
          unten, der Guide beginnt erst darunter (Elias, 14.10.2026: "die Hauptseite muss vollstaendig
          sein"); 154 ist Kopf plus Abstaende, am Laptop 190: die Kacheln stehen gut einen Zentimeter ueber
          der Fensterkante (Elias, 15.10.2026). Das Tablet fuellt die Flaeche mit grossen Kacheln, der
          Laptop mit dem Foto. Am Handy wie bei Finanzfluss: Ueberschrift, Unterzeile, Foto, darunter
          der Knopf mit Abstand zur Safari-Leiste; die Vergleiche beginnen erst im zweiten Bildschirm ("Finde, was zu
          dir passt unter mir", Elias, 14.10.2026, V13 Fassung B). Die Platte ist 226px kuerzer als das Fenster,
          hoechstens 570px: das Foto bleibt, ist kleiner, und Depot und Girokonto stehen ganz im ersten Schirm
          (Elias, 30.10.2026, FOTO1: "mindestens Depot, Girokonto ... noch halbwegs sehen"); die Reihenfolge stellt flex-order her, die Huellen sind am Handy display:contents. */}
      <section className="flex flex-col md:min-h-[calc(100svh-154px)] lg:min-h-[calc(100svh-154px)]">
        <div className="relative flex min-h-[min(calc(100svh-194px),602px)] flex-1 flex-col rounded-2xl bg-hero px-4 pb-16 pt-8 md:overflow-hidden kurz:pt-6 md:min-h-0 md:justify-center md:rounded-lg md:bg-card md:px-10 md:pb-[96px] md:pt-10 lg:min-h-[480px] lg:px-12 lg:py-0">
          <div className="mx-auto w-full max-w-[1200px] max-md:contents">
            <div className="max-w-[680px] max-md:contents md:relative lg:pb-[76px] lg:pt-4">
              {/* Nur Österreich und Schweiz (c5-land, 31.12.2026): am Handy auf der Oberkante der Platte, ab Tablet im freien Rand über dem
                  Titel. Immer `absolute`, damit beim Laden nichts rutscht; darum schneidet die Platte erst ab Tablet ab. */}
              <LandHinweisStart className="absolute z-10 max-md:-top-[11px] max-md:left-1/2 max-md:h-[30px] max-md:-translate-x-1/2 max-md:rounded-full max-md:border max-md:border-border max-md:gap-1.5 max-md:bg-card max-md:px-3 max-md:text-[13px] md:bottom-full md:left-0 md:h-11 lg:bottom-[calc(100%-16px)]" />
              <h1 className="max-md:order-1 text-[30px] kurz:text-[28px] font-bold leading-[1.15] tracking-tight [text-wrap:balance] text-foreground md:text-[56px] md:leading-[64px] xl:text-[64px] xl:leading-[72px]">
                Investiere, ohne deinen
                <br className="hidden sm:block" /> Glauben zu riskieren
              </h1>
              <p className="max-md:order-2 mt-3 kurz:mt-2 max-w-[680px] text-[17px] [text-wrap:balance] leading-[26px] text-muted-foreground md:mt-6 md:text-[22px] md:leading-[32px]">
                Lerne, wie du dein Geld islamkonform anlegst und Zinsen erkennst.
                {/* Am Handy sagt der Knopf direkt darunter dasselbe. */}
                <span className="hidden md:inline"> Finde die passenden Produkte in wenigen Schritten.</span>
              </p>
              {/* Kein Knopf mehr im ersten Schirm (VS5-05: „Finde, was zu dir passt komplett raus … das zählt zu viele
                  Konkurrenzprioritäten“); die vier Vergleiche darunter rücken dafür hoch.
                  RN5 Phase 1 (ohne OS): ein Knopf zum Halal-Finanz-Check, Zusage plus Zeitangabe unter 60 Sekunden
                  (startseite-und-navigation, Gilt 30.10.), nie „Finde, was zu dir passt“ (woerter-und-ton, Nie). */}
              {!MIT_OS && (
                // RN6: am Handy liegt der Knopf über dem unteren Rand des Fotos (das Foto läuft mit -mb-16 ins Polster);
                // ohne z-10 malte das Foto über den Knopf („…tarten“, 390 px, 15.11.2026).
                <div className="relative z-10 max-md:order-4 mt-4 flex flex-col items-start gap-2 md:mt-6 lg:mt-10">
                  {/* VG23-02: derselbe Aufruf wie im Kopf und im Blog, „Selbsttest“ (KOPF_AUFRUF in SiteHeader). */}
                  <Aufruf to="/check?quelle=homepage" gross className="block w-full whitespace-nowrap sm:inline-block sm:w-auto">
                    Selbsttest starten
                    <ArrowRight className="h-5 w-5" aria-hidden />
                  </Aufruf>
                </div>
              )}
            </div>
          </div>

          {/* Handy: Foto zwischen Unterzeile und Knopf, wie bei Finanzfluss; es fuellt den Rest des ersten
              Bildschirms. Ohne Gesicht wirkte die Platte "gefuehlslos" und
              leer (Elias, 14.10.2026 abends); die Vergleiche stehen jetzt am Ende des ersten Bildschirms
              und darunter. Ueberschrift und Knopf bleiben oben (SRC-025: kein Bild davor). Tablet ohne Foto. */}
          {/* VS7 (Elias VS5-06: „dieses elias el-gendy sieht komisch aus so abgehackt, das war nicht so“): das Foto läuft
              wieder durch das Polster der Platte bis hinter die erste Kachel, statt über einem weißen Streifen hart zu enden. */}
          {/* RN7 (15.11.2026, Elias: „sein Bild unter dem Knopf … sieht richtig komisch aus“): in Phase 1 liegt der Knopf
              unter dem Foto. Das Foto wurde links hart abgeschnitten, unten eckig und lief unter den Knopf. Jetzt steht es
              ganz im Bild, blendet unten weich aus und lässt den Knopf frei; mit OS bleibt der alte Ausschnitt. */}
          <div
            className={
              MIT_OS
                ? "relative max-md:order-3 mt-3 -mb-16 min-h-[150px] flex-1 overflow-hidden md:hidden"
                : // PH2 (15.11.2026, Elias: „unten der Schatten soll sozusagen in den Finanzcheck gehen. Jetzt ist weißer Raum
                  // dazwischen“): das Foto läuft bis hinter den Knopf, die weiche Kante liegt unter ihm statt davor.
                  "relative max-md:order-3 mt-3 min-h-[150px] flex-1 overflow-hidden md:hidden"
            }
          >
            <img
              src={eliasCutout}
              alt=""
              width={1218}
              height={1291}
              className={
                MIT_OS
                  ? "absolute left-[29%] top-[-4%] h-[170%] w-auto max-w-none -translate-x-1/2"
                  : "absolute left-[29%] top-[-4%] h-[215%] w-auto max-w-none -translate-x-1/2"
              }
              loading="eager"
            />
            {/* Name als leiser Text rechts neben dem Kopf, ohne Schild auf dem Foto (Elias, 30.10.2026, FOTO1). */}
            <div className={MIT_OS ? "absolute right-2 top-[44%] whitespace-nowrap" : "absolute right-2 top-[44%] whitespace-nowrap"}>
              <p className="text-[14px] font-bold leading-5 text-foreground">Elias El-Gendy</p>
              <p className="text-[12px] leading-4 text-muted-foreground">Gründer von finanzmuslim</p>
            </div>
          </div>

          {/* Desktop: freigestelltes Foto rechts, buendig auf der Unterkante. Es waechst mit der
              Platte bis knapp unter ihre Oberkante, wie bei Finanzfluss; sonst bleibt ueber dem Kopf
              eine leere Flaeche ("ein bisschen zu leer", Elias, 14.10.2026). Der Ausschnitt bleibt
              gleich: sichtbar sind die oberen zwei Drittel des Bildes. Es laeuft bis zur Unterkante der
              Platte durch und liegt hinter der Kachelreihe ("soll bis zur blauen Linie gehen, auch wenn er
              nicht hundertprozentig sichtbar ist", Elias, 15.10.2026); das Schild steht ueber den Kacheln. Unter xl
              schmaler und weiter rechts, der Hinweis steht dort unter dem Knopf: sonst liegen Haare
              oder Jacke auf dem Text. */}
          <div className="pointer-events-none absolute bottom-0 right-6 hidden h-[calc(100%-32px)] max-h-[505px] w-[440px] max-w-[48%] lg:block xl:right-[calc((100%-1200px)/2)] xl:max-h-[660px] xl:w-[560px]">
            <div className="h-full w-full overflow-hidden">
              <img
                src={eliasCutout}
                alt=""
                width={1218}
                height={1291}
                className="h-[calc((100%-60px)*1.53)] w-full object-cover object-top"
                loading="eager"
              />
            </div>
            <div className="absolute bottom-[76px] right-0 rounded-lg border border-border bg-card px-4 py-3">
              <p className="text-[15px] font-bold text-foreground">Elias El-Gendy</p>
              <p className="text-[13px] text-muted-foreground">Gründer von finanzmuslim</p>
            </div>
          </div>
        </div>

        {/* Handy: eine Reihe je Thema untereinander, Symbol links, Name, Pfeil rechts ("eine Reihe je
            Thema", Elias, 15.10.2026); Tablet zwei Spalten, die Kacheln fuellen dort die Hoehe statt
            einer leeren Platte. Auf allen Breiten ragen
            die Kacheln eingerueckt in die Platte, statt abgetrennt darunter zu stehen ("wie auf Laptop",
            Elias, 14.10.2026); die Platte traegt dafuer unten den Ueberstand als Polster.
            Ab lg Zeilenkacheln; auf dem Desktop ueberlappen sie die Platte um 60px. */}
        <div className="relative z-10 mx-auto -mt-8 grid w-[calc(100%-32px)] max-w-[1200px] auto-rows-fr grid-cols-1 gap-2 md:-mt-14 md:w-[calc(100%-48px)] md:grid-cols-2 md:gap-3 lg:-mt-[60px] lg:grid-cols-3 xl:w-full">
          {categories.filter((c) => c.to).map(({ label, icon: Icon, to, handy }) => (
            <Link
              key={label}
              to={to}
              className={`${handy} group relative flex min-h-[60px] flex-row items-center justify-start gap-3 card-surface px-4 py-2.5 text-left transition-colors hover:border-primary md:min-h-[140px] md:flex-col md:justify-center md:gap-3 md:px-2 md:pb-2.5 md:pt-3 md:text-center lg:min-h-[76px] lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:py-3 lg:text-left`}
            >
              {/* Am Handy und ab lg das Zeichen im hellblauen Kreis wie in einer Liste, am Tablet frei. */}
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 md:h-9 md:w-9 md:rounded-none md:bg-transparent lg:h-11 lg:w-11 lg:rounded-full lg:bg-primary/10">
                <Icon className="h-5 w-5 text-primary md:h-8 md:w-8 lg:h-5 lg:w-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1 hyphens-manual text-[16px] font-bold leading-tight text-foreground md:w-full md:flex-none md:text-[18px] lg:w-auto lg:flex-1">
                {label}
              </span>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary md:hidden lg:block"
                aria-hidden
              />
            </Link>
          ))}
          <Link
            to="/vergleiche"
            className="max-md:order-5 flex min-h-[48px] items-center justify-center gap-1 text-[16px] font-bold text-primary md:hidden"
          >
            Alle Vergleiche im Überblick
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </section>

      {/* 2 — Phase 1 (RN5, ohne OS): der Guide als Karte wie die Roadmap-Karte auf acquisition.com (AG4-06 und AG4-11, Elias 24.11.:
          „Einfach nur brand new oder ganz neu, die 3 und dann get my scaling roadmap, Titel, mehr nicht. Nicht … 1:1 so wie im Funnel.“):
          graue Karte, Etikett „Ganz neu“, drei Guide-Seiten nebeneinander, Titel, ein Knopf zu /guide. Kein Formular, kein weiterer Text.
          VG23-07 (Elias 03.12.: „beim Halal-Guide das Grau doch besser … da kann das Creme raus“): fester kühler Grauton von vor VG23-02, nicht --muted. */}
      {!MIT_OS && (
      <section className="relative overflow-hidden rounded-lg bg-[hsl(220_16%_96%)] px-5 pb-7 pt-16 text-center md:pb-12 md:pt-20">
        <span className="absolute right-0 top-0 rounded-bl-2xl bg-[#E0523F] px-5 py-2.5 text-[15px] font-extrabold uppercase italic tracking-wide text-white sm:text-[17px]">
          Ganz neu
        </span>
        {/* GG2-07: derselbe blätternde Guide wie auf /guide, sonst ist der Block unverändert. */}
        <GuideBlaettern seiten={STARTER_GUIDE_SEITEN} alt="Der Halal Starter Guide von finanzmuslim" erstWennSichtbar />
        <h2 className="mt-8 text-[26px] font-extrabold uppercase leading-tight tracking-tight sm:text-[34px]">
          Halal Starter Guide
        </h2>
        <Aufruf to="/guide" gross className="mx-auto mt-5 block max-w-[520px]">
          Halal Starter Guide holen
        </Aufruf>
      </section>
      )}

      {/* 2 — Halal-Investment-OS, ersetzt den Guide (Elias 09.11.: "Das wird auch den Guide ersetzen auf der
          Hauptseite"). Links das echte OS aus der App, das in seiner Welt schwebt; rechts "Erstelle dein
          Halal-Investment-OS" in der Schrift wie Skilltree, keine Unterzeile; blauer runder Knopf "Jetzt holen"
          (VS4-02, VS5-02: "der blaue Runde. Der sah … richtig visuell gut aus").
          VS5: keine Karte mehr, sondern ein Farbbruch ueber die ganze Breite (VS4-04 "eine ganze Seitenbreite",
          VS5-02 "dass auch nach links und rechts, wenn du es dunkel machst, es dunkel ist, und bei hell einfach dass
          es in der Webseite bleibt"). Am Laptop genau ein Bildschirm unter dem festen Kopf (68 px): steht der Block
          oben am Kopf, schaut unten nichts vom naechsten Abschnitt heraus (VS4-04 "perfekter Umbruch").
          Handy: Welt oben und groesser, ohne Bereichsnamen. Fassung hell zum Vergleich mit ?os=hell. */}
      {MIT_OS && (
      <section
        id="os"
        className="relative ml-[calc(50%-50vw)] w-screen scroll-mt-[60px] overflow-hidden !mt-10 md:scroll-mt-[68px] lg:!mt-14 lg:h-[100svh] lg:min-h-[640px]"
        style={{
          background: osHell
            ? OS_GRUND.hell
            : `radial-gradient(circle, rgba(233,228,214,.07) .9px, transparent 1.3px) 0 0 / 20px 20px, ${OS_GRUND.dunkel}`,
        }}
      >
        {/* Am Laptop ist der Abschnitt einen ganzen Bildschirm hoch (VS5-05: „nicht mal ein ganzer schwarzer Vollbildschirm“),
            Welt und Titel stehen aber im sichtbaren Teil unter dem Kopf: so kommt das OS nach wenig schwarzem Himmel
            („das OS muss minimal früher kommen, ohne dass es an den Rand kratzt“); unten bleibt etwas Schwarz. */}
        <div className="mx-auto grid h-full max-w-[1600px] items-center lg:h-[calc(100%-68px)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <OsWelt hell={osHell} className="h-[min(72svh,520px)] sm:h-[560px] lg:h-full lg:translate-y-[6vh]" />
          <div className="px-6 pb-12 pt-2 text-center lg:pb-0 lg:pl-4 lg:pr-[max(48px,calc((100vw-1200px)/2))] lg:pt-0 lg:text-left">
            <h2 className={`os-titel ${osHell ? "text-foreground" : "text-white"}`}>
              Erstelle dein
              <span className="os-titel-serif whitespace-nowrap">Halal-Investment-OS</span>
            </h2>
            <a
              href="/investment-os/"
              className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-primary px-8 text-[17px] font-semibold text-white transition-colors hover:bg-[#1f6bff] max-sm:w-full lg:mt-10"
            >
              Jetzt holen
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </div>
      </section>
      )}

      {/* 4 — Anlagen */}
      <section className="section-card">
        <div className="section-inner grid items-center gap-4 lg:grid-cols-[500px_1fr] lg:gap-16">
          <Tagesgewinner />

          <div>
            <p className="eyebrow">HALAL INVESTMENTS</p>
            <h2 className="section-title mt-2">Welche Anlagen wirklich geprüft sind</h2>
            <p className="section-text mt-3 max-w-[640px]">
              {ANZAHL_HALAL_ANLAGEN} Anlagen an einem Ort: Aktien-ETFs, Fonds, Sukuk, Gold, Silber, Platin und Krypto.
              <span className="hidden md:inline">
                {" "}
                Such nach Name, Kürzel oder ISIN und sortier nach Kosten, Größe oder Rendite.
              </span>
            </p>
            <Aufruf to="/halal-anlagen" className="block sm:inline-block mt-6">
              Zu den Anlagen
            </Aufruf>
          </div>
        </div>
      </section>

      {/* 5 — Rechner */}
      <section className="section-card">
        <div className="section-inner">
          <div className="grid gap-2 lg:grid-cols-[1fr_420px] lg:items-start lg:gap-16">
            <img
              src={rechnerRender}
              alt="Taschenrechner mit Geldscheinen und Münzen"
              width={1000}
              height={750}
              className="mx-auto h-auto max-h-[200px] w-auto object-contain lg:order-2 lg:max-h-none lg:w-[420px]"
              loading="lazy"
            />
            <div className="lg:order-1">
              <p className="eyebrow">Rechner</p>
              <h2 className="section-title mt-2">Rechnen, prüfen, planen</h2>
              <p className="section-text mt-3 hidden max-w-[640px] md:block">
                Werkzeuge, die dir Klarheit über deine Zahlen geben, bevor du eine Entscheidung
                triffst.
              </p>
              <Aufruf to="/rechner" className="block sm:inline-block mt-6 lg:mt-8">
                Zu allen Rechnern
              </Aufruf>
            </div>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4 lg:mt-10">
            {calculators.filter((c) => c.to).map(({ title, to, icon: Icon }, i) => (
              <Zeile
                key={title}
                nurAbMd={i >= 4}
                titel={title}
                to={to}
                icon={Icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6 — Wissen */}
      <section className="section-card">
        <div className="section-inner">
          <p className="eyebrow">Blog</p>
          <h2 className="section-title mt-2">Unsere besten Beiträge</h2>
          <p className="section-text mt-3 max-w-[640px]">
            Halal ETFs, das passende Depot, ein Girokonto ohne Zinsen und Gold: hier fängst du an.
          </p>

          <div className="mt-6 lg:mt-10">
            <WissenSlider karten={wissenKarten} />
          </div>

          <div className="mt-6 flex justify-center lg:mt-8">
            <Aufruf to="/blog" art="zweit" className="block sm:inline-block">
              Alle Beiträge
            </Aufruf>
          </div>
        </div>
      </section>

      {/* 7 — Kanäle */}
      <section className="section-card">
        <div className="section-inner">
          <p className="eyebrow">Kanäle</p>
          <h2 className="section-title mt-2">Folge mir</h2>

          <div className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {kanaele.map(({ name, href, Logo, handle }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group row-tile"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center">
                  <Logo className="h-9 w-9" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-bold text-foreground group-hover:text-primary">
                    {name}
                  </span>
                  <span className="block text-[14px] text-muted-foreground">{handle}</span>
                </span>
                <ChevronRight
                  className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  aria-hidden
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  </main>
  );
};

export default Index;
