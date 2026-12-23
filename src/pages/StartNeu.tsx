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

const ErsterSchirm = () => {
  const laender = sichtbareLaender();
  return (
    /* SN4 (Elias SN3-01: „man hätte sie noch ein bisschen länger machen können. Und dass dieser Guide von unten nicht rausguckt …
       2 cm offen lässt“): das Blau füllt den Schirm unter dem Kopf (60 / 68 px) bis auf rund 2 cm Weiß (72 / 80 px, Abstand im
       Block darunter), der Inhalt steht senkrecht mittig; Obergrenze für hohe Schirme. Am Handy groß gemessen (lvh), Inhalt geht vor. */
    <section
      aria-labelledby="start-titel"
      className="relative z-10 flex min-h-[min(880px,calc(100lvh-132px))] items-center rounded-b-[32px] bg-primary text-white md:min-h-[min(940px,calc(100svh-148px))] lg:rounded-b-[40px]"
    >
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-4 pb-6 pt-5 kurz:gap-4 kurz:pb-4 kurz:pt-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:pb-12 lg:pt-10">
        <div>
          {/* SN4-01 (Elias 23.12.2026, gewählt): „Finanzen, die zu deinem Glauben passen“. */}
          <h1
            id="start-titel"
            className="text-[42px] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance] kurz:text-[36px] sm:text-[52px] lg:text-[56px] xl:text-[60px]"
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
          <nav aria-label="Vergleiche nach Land" className="mt-4 kurz:mt-3 lg:mt-8">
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
          <div className="grid grid-cols-2 gap-2 lg:gap-4">
            {START_KARTEN.map((k) => (
              <VergleichKarte key={k.to} {...k} ohneZeile aufBlau />
            ))}
          </div>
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
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  abstand?: boolean;
}) => (
  <section
    id={id}
    className={cn("px-4 sm:px-6", abstand && "!mt-[max(88px,calc((100lvh-770px)/2))] lg:!mt-[max(120px,calc((100svh-724px)/2))]")}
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
 * bisschen angenehmer aussieht?“). Kein Bild, kein Rechnen, Prüfen, Plan wie bei Finanzfluss (SN1). Am Handy fünf und „Alle Rechner“.
 */
const RECHNER = [
  { titel: "Zakat Rechner", to: "/zakat-rechner", icon: Calculator },
  { titel: "Renditerechner", to: "/renditerechner", icon: TrendingUp },
  {
    titel: "Bereinigungs\u00ADrechner",
    to: "/bereinigungsrechner",
    icon: HandCoins,
  },
  { titel: "Sparzielrechner", to: "/sparzielrechner", icon: Target },
  { titel: "Budgetrechner", to: "/budgetrechner", icon: PiggyBank },
  {
    titel: "Auswanderungs\u00ADrechner",
    to: "/auswanderungsrechner",
    icon: Globe,
  },
  {
    titel: "Inflations\u00ADrechner",
    to: "/inflationsrechner",
    icon: TrendingDown,
  },
];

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
      {/* SN4 (Elias SN3-01: „Die Rechner sind eigentlich cool, aber es ist auch zu überspringbar. Deswegen, es ist irgendwie ein Bild
          fehlt“): ein echtes Bildschirmfoto unseres Renditerechners (aufgenommen 23.12.2026 am Server, 1.000 € Start, 200 € im Monat,
          10 Jahre, 6 %), am Laptop links neben den Kacheln, am Handy darüber. Die Kacheln selbst bleiben, wie sie sind. */}
      <Block abstand className="py-2 lg:py-4">
        <Titel>Rechner</Titel>
        <div className="mt-5 grid gap-5 lg:mt-8 lg:grid-cols-2 lg:items-center lg:gap-10">
          {/* SN4c (Prüfer SOLLTE 5: am Handy war die Schrift im Bild rund 5 px): bis 639 px ein eigener enger Ausschnitt aus dem Handy-Layout
              des Renditerechners (Kurve und 34.286 €, aufgenommen am Server bei 320 px und dreifacher Dichte, Diagramm 128 px hoch). Höchstens
              284 px breit (308 mit Rahmen), so hat die Schrift im Bild 12 px und der Abschnitt bleibt unter einer Schirmhöhe. */}
          <Link
            to="/renditerechner"
            aria-label="Renditerechner öffnen"
            className={cn(
              "group mx-auto block w-full max-w-[308px] rounded-[20px] p-3 transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none sm:max-w-[520px] lg:max-w-none lg:rounded-[28px] lg:p-5",
              CREME,
            )}
          >
            <picture>
              <source media="(max-width: 639px)" srcSet="/bilder/start/renditerechner-handy.webp" width={852} height={993} />
              {/* SN4c (Prüfer 2 SOLLTE 2: am Laptop rund 7 px Schrift im Bild): ab 640 px derselbe Ausschnitt aus dem Rechner bei 560 px
                  Breite und zweifacher Dichte, Schrift im Bild rund 11 px. */}
              <img
                src="/bilder/start/renditerechner-laptop.webp"
                alt="Renditerechner von finanzmuslim: Portfolioentwicklung über 10 Jahre, geschätzter Wert 34.286 €"
                width={1048}
                height={846}
                loading="lazy"
                className="h-auto w-full rounded-[14px] lg:rounded-[16px]"
              />
            </picture>
          </Link>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 lg:gap-4">
            {RECHNER.map(({ titel, to, icon: Icon }, i) => (
              <li key={to} className={cn(i >= 5 && "max-sm:hidden")}>
                <Link
                  to={to}
                  className={cn(
                    "group flex h-full min-h-[112px] flex-col justify-between gap-4 rounded-[20px] p-4 transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none lg:min-h-[148px] lg:rounded-[24px] lg:p-6",
                    CREME,
                    TINTE,
                  )}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary lg:h-12 lg:w-12 dark:bg-background">
                    <Icon className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
                  </span>
                  <span className="hyphens-manual text-[17px] font-bold leading-tight group-hover:underline group-hover:underline-offset-4 lg:text-[20px]">{titel}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/rechner"
                className="group flex h-full min-h-[112px] flex-col justify-between gap-4 rounded-[20px] bg-primary p-4 text-white transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none lg:min-h-[148px] lg:rounded-[24px] lg:p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 lg:h-12 lg:w-12">
                  <ArrowRight className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden />
                </span>
                <span className="text-[17px] font-bold leading-tight lg:text-[20px]">Alle Rechner</span>
              </Link>
            </li>
          </ul>
        </div>
      </Block>

      {/* Beiträge unter den Rechnern (SN2: „Die Blogs aber da drunter“). */}
      <Block className="py-2 lg:py-4">
        <Titel>Unsere besten Beiträge</Titel>
        <div className="mt-6 lg:mt-10">
          <WissenSlider karten={wissenKarten} />
        </div>
      </Block>

      {/* Über mich wie in SN1 (SN3-02). SN4: dasselbe Bild schärfer, neu aus dem Original grau2.png (1600 px), 480 und 1024 px. */}
      <Block className={cn(CREME, TINTE)}>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <div>
            <Titel>Wer hinter finanzmuslim steht</Titel>
            <p className="mt-3 max-w-[480px] text-[17px] leading-[26px] opacity-90 lg:text-[19px] lg:leading-[30px]">
              Ich bin Elias. Ich prüfe jede Bank und jedes Depot, damit du nicht raten musst.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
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
            <Aufruf to="/ueber-mich" className="mt-6 block sm:inline-block">
              Meine Geschichte
            </Aufruf>
          </div>
          {/* SN3-02 (Elias 23.12.2026: „muss gar nicht so riesig sein … das alte Bild war besser“): wieder Bild und Größe aus SN1. */}
          <figure className="w-full max-w-[260px] lg:ml-auto lg:max-w-[340px]">
            <img
              src="/elias-el-gendy.webp"
              srcSet="/elias-el-gendy.webp 480w, /elias-el-gendy-1024.webp 1024w"
              sizes="(min-width: 1024px) 340px, 260px"
              alt="Elias El-Gendy"
              width={480}
              height={480}
              loading="lazy"
              className="aspect-square w-full rounded-[24px] object-cover object-top"
            />
            <figcaption className="mt-3">
              <span className="block text-[18px] font-bold leading-6">Elias El-Gendy</span>
              <span className="block text-[15px] leading-6 opacity-80">Gründer von finanzmuslim</span>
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
