import { Link } from "react-router-dom";
import { ArrowRight, Calculator, Globe, HandCoins, PiggyBank, Target, TrendingDown, TrendingUp } from "lucide-react";
import { FacebookLogo, InstagramLogo, TikTokLogo, YouTubeLogo } from "@/components/site/SocialLogos";
import Aufruf from "@/components/Aufruf";
import Seo, { startseiteJsonLd } from "@/components/Seo";
import VergleichKarte, { CREME, TINTE } from "@/components/vergleich/VergleichKarte";
import { START_KARTEN } from "@/data/vergleichKarten";
import eliasFoto from "@/assets/elias-freigestellt.webp";
import Tagesgewinner from "@/components/TagesgewinnerSpaeter";
import GuideBlaettern from "@/components/optin/GuideBlaettern";
import { STARTER_GUIDE_SEITEN } from "@/components/optin/starterGuideSeiten";
import { Flagge } from "@/components/land/Flagge";
import { sichtbareLaender } from "@/components/land/LandWahl";
import { beitragBySlug, beitragPfad } from "@/data/wissenBeitraege";
import { ANZAHL_DEPOTS, ANZAHL_HALAL_ANLAGEN, ANZAHL_KONTEN } from "@/data/anzahlen";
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

const LAND_ZIEL: Record<Land, string> = { de: "/vergleiche", at: "/at/vergleiche", ch: "/ch/vergleiche" };

const ErsterSchirm = () => {
  const laender = sichtbareLaender();
  return (
    <section aria-labelledby="start-titel" className="relative z-10 rounded-b-[32px] bg-primary text-white lg:rounded-b-[40px]">
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-4 pb-6 pt-5 sm:px-6 lg:min-h-[min(620px,calc(100svh-68px))] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:pb-12 lg:pt-10">
        <div>
          {/* SN2 (Elias: „Halal Girokonto und Depot ist irgendwie kein geiler Titel“): derselbe Satz wie auf financemuslim.com („Bank and invest halal“). */}
          <h1
            id="start-titel"
            className="text-[42px] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance] kurz:text-[36px] sm:text-[52px] lg:text-[64px] xl:text-[72px]"
          >
            Halal bezahlen und investieren
          </h1>
          <p className="mt-3 max-w-[440px] text-[17px] leading-[26px] text-white/90 lg:mt-6 lg:text-[19px] lg:leading-[30px]">
            finanzmuslim vergleicht {ANZAHL_KONTEN} Girokonten und {ANZAHL_DEPOTS} Depots nach Zinsen, Dispo und Kosten.
          </p>
          {/* Länder (Elias SN1: „dass man … die Sprachen immer wieder erkennt, mit Österreich, Schweiz“): je Land ein Link zu seinen Vergleichen. */}
          <nav aria-label="Vergleiche nach Land" className="mt-4 lg:mt-6">
            <ul className="flex flex-wrap gap-1.5 lg:gap-2">
              {laender.map((land) => (
                <li key={land}>
                  <Link
                    to={LAND_ZIEL[land]}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-white/15 px-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-white/25 lg:gap-2 lg:px-3 lg:text-[15px]"
                  >
                    <Flagge land={land} />
                    {/* Am Handy das Kürzel, damit alle drei in einer Zeile stehen; ab 400 px der Name. */}
                    <span className="min-[400px]:hidden">{LAENDER[land].kurz}</span>
                    <span className="hidden min-[400px]:inline">{LAENDER[land].name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            to="/check?quelle=homepage"
            className="group mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-primary transition-colors hover:bg-[#EBF2FF] sm:w-auto lg:mt-8"
          >
            Selbsttest starten
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-2 lg:gap-4">
            {START_KARTEN.map((k) => (
              <VergleichKarte key={k.to} {...k} aufBlau />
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

/** Ein Block der Seite: dieselbe Spalte wie der erste Schirm, große runde Ecken wie auf financemuslim.com. */
const Block = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) => (
  <section id={id} className="px-4 sm:px-6">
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
const beitraege = BESTE_BEITRAEGE.flatMap((slug) => {
  const b = beitragBySlug(slug);
  return b && !b.bald ? [{ thema: b.thema, titel: b.name, to: beitragPfad(b), neu: NEU.has(slug) }] : [];
});

/**
 * Beiträge als beige Karten ohne Bild (SN3, Prüfer SN2 MUSS 2: Platzhalter-Bild, Weiß und 6-px-Ecken brachen die Familie): Rubrik, Titel,
 * Pfeil, 20 px Ecken wie die Vergleichskarten. Am Handy vier und „Alle Beiträge“, ab sm alle acht. Nur hier; der Blog behält seine Kacheln.
 */
const Beitraege = () => (
  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
    {beitraege.map((b, i) => (
      <li key={b.to} className={cn(i >= 4 && "max-sm:hidden")}>
        <Link
          to={b.to}
          className={cn(
            "group flex h-full min-h-[96px] flex-col justify-between gap-3 rounded-[20px] p-4 transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none lg:min-h-[176px] lg:rounded-[24px] lg:p-6",
            CREME,
            TINTE,
          )}
        >
          <span className="text-[13px] font-semibold opacity-70 lg:text-[14px]">
            {b.thema}
            {b.neu && <span className="ml-2 text-primary opacity-100">Neu</span>}
          </span>
          <span className="flex items-end justify-between gap-3">
            <span className="text-[17px] font-bold leading-[1.25] group-hover:underline group-hover:underline-offset-4 lg:text-[18px]">{b.titel}</span>
            <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#13233A] text-white transition-colors group-hover:bg-primary dark:bg-primary">
              <ArrowRight className="h-[18px] w-[18px]" />
            </span>
          </span>
        </Link>
      </li>
    ))}
    <li className="sm:col-span-2 lg:col-span-4">
      <Link to="/blog" className="inline-flex min-h-[44px] items-center gap-1.5 text-[16px] font-bold text-primary hover:underline lg:mt-2">
        Alle Beiträge ansehen
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </li>
  </ul>
);

/**
 * Rechner als Kacheln im Cremeton (SN2, Elias: „Die Rechner, die sind ein bisschen zu klein geworden. Was kann man da machen, damit es ein
 * bisschen angenehmer aussieht?“). Kein Bild, kein Rechnen, Prüfen, Plan wie bei Finanzfluss (SN1). Am Handy fünf und „Alle Rechner“.
 */
const RECHNER = [
  { titel: "Zakat Rechner", to: "/zakat-rechner", icon: Calculator },
  { titel: "Renditerechner", to: "/renditerechner", icon: TrendingUp },
  { titel: "Bereinigungs\u00ADrechner", to: "/bereinigungsrechner", icon: HandCoins },
  { titel: "Sparzielrechner", to: "/sparzielrechner", icon: Target },
  { titel: "Budgetrechner", to: "/budgetrechner", icon: PiggyBank },
  { titel: "Auswanderungs\u00ADrechner", to: "/auswanderungsrechner", icon: Globe },
  { titel: "Inflations\u00ADrechner", to: "/inflationsrechner", icon: TrendingDown },
];

const KANAELE = [
  { name: "Instagram", href: "https://instagram.com/finanz.muslim", Logo: InstagramLogo },
  { name: "TikTok", href: "https://tiktok.com/@finanz.muslim", Logo: TikTokLogo },
  { name: "YouTube", href: "https://youtube.com/@finanz.muslim", Logo: YouTubeLogo },
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61590041086013", Logo: FacebookLogo },
];

const StartNeu = () => (
  <main className="pb-6 lg:pb-10">
    <Seo title="finanzmuslim: Finanzvergleich für Muslime (Depot, Girokonto)" description={DIENST_META} path="/" jsonLd={startseiteJsonLd} />
    <ErsterSchirm />

    {/* SN2 (Elias: „wir haben zu viele verschiedene Töne. Dieses Beige ist gut“): Blau, Weiß und ein Beige, im Wechsel. Gelb bleibt nur der Kopfknopf. */}
    <div className="mt-4 space-y-4 lg:mt-8 lg:space-y-8">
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
      <Block>
        {/* Am Laptop stehen Titel und Knopf mittig neben der Liste (Zeilen 1fr, auto, auto, 1fr), am Handy Titel, Liste, Knopf. */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_500px] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-14 lg:gap-y-6 [&>*]:min-w-0">
          <Titel className="lg:col-start-1 lg:row-start-2">Geprüfte Halal-Anlagen</Titel>
          <div className="lg:col-start-2 lg:row-span-4 lg:row-start-1">
            <Tagesgewinner fussnoteIn="kurs-fussnote" />
          </div>
          <Aufruf to="/halal-anlagen" className="block lg:col-start-1 lg:row-start-3 lg:justify-self-start">
            Alle {ANZAHL_HALAL_ANLAGEN} Anlagen ansehen
          </Aufruf>
        </div>
      </Block>

      {/* Rechner vor den Beiträgen (SN2: „Unsere besten Beiträge auf jeden Fall unter den Rechner“). */}
      <Block className="py-2 lg:py-4">
        <Titel>Rechner</Titel>
        <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:mt-8 lg:grid-cols-4 lg:gap-4">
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
      </Block>

      {/* Beiträge unter den Rechnern (SN2: „Die Blogs aber da drunter“). */}
      <Block className="py-2 lg:py-4">
        <Titel>Unsere besten Beiträge</Titel>
        <div className="mt-5 lg:mt-8">
          <Beitraege />
        </div>
      </Block>

      {/* Über mich: schärferes Foto (SN2: „Das Bild von mir … hat keine gute Qualität“), dasselbe wie oben auf der bisherigen Startseite, in voller Auflösung. */}
      <Block className={cn(CREME, TINTE)}>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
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
          <figure className="w-full max-w-[300px] lg:ml-auto lg:max-w-[360px]">
            <img
              src={eliasFoto}
              alt="Elias El-Gendy"
              width={1218}
              height={1291}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full rounded-[24px] bg-white object-cover object-top"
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
            <Titel>Unsicher, was zu dir passt?</Titel>
            <p className="mt-3 max-w-[480px] text-[17px] leading-[26px] text-white/90 lg:text-[19px] lg:leading-[30px]">
              Beantworte ein paar Fragen und finde dein Girokonto oder Depot in unter 60 Sekunden.
            </p>
          </div>
          <Link
            to="/check?quelle=homepage-band"
            className="group mt-6 inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-primary transition-colors hover:bg-[#EBF2FF] sm:w-auto lg:mt-0"
          >
            Selbsttest starten
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </Block>
    </div>
    {/* Fußnote zum Anlagen-Block (SN3, Regelbuch Nie: keine grauen Kleinzeilen oben, Pflichthinweise in die Fußnote). Den Text setzt
        `Tagesgewinner` hinein, sobald er geladen ist; so bleiben die Kursdaten aus dem ersten Paket der Startseite (TagesgewinnerSpaeter). */}
    <p id="kurs-fussnote" className="mx-auto mt-6 w-full max-w-[1200px] px-4 text-[13px] leading-5 text-muted-foreground empty:hidden sm:px-6 lg:mt-8" />
  </main>
);

export default StartNeu;
