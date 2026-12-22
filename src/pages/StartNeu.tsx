import { Link } from "react-router-dom";
import { ArrowRight, Calculator, ChevronRight, Globe, PiggyBank, Sparkles, Target, TrendingDown, TrendingUp } from "lucide-react";
import { FacebookLogo, InstagramLogo, TikTokLogo, YouTubeLogo } from "@/components/site/SocialLogos";
import Aufruf from "@/components/Aufruf";
import Seo, { startseiteJsonLd } from "@/components/Seo";
import AnbieterLogo from "@/components/AnbieterLogo";
import WissenSlider, { type WissenKarte } from "@/components/WissenSlider";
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
 */

/** Cremeton der Wahlkarten, wie auf financemuslim.com (FirstScreen.tsx). */
const CREME = "bg-[#F1ECE6] dark:bg-card";
const TINTE = "text-[#13233A] dark:text-foreground";

/**
 * Die vier Vergleiche des ersten Schirms in Elias' Reihenfolge (startseite-und-navigation, Gilt SEO85: Depot, Girokonto, Edelmetalle, Geschäft).
 * Namen mit dem Zielwort der Zielseite (SEO106). Die Logos sind Anbieter aus dem Vergleich, vorn die Spitze der Liste
 * (Girokonto GIRO_SPITZE, Edelmetall EDELMETALL_SPITZE, Depot und Geschäftskonto nach der FAQ der Seite vom 22.12.); vor dem Livegang prüft ein Test sie gegen die Rangfolge.
 */
const VERGLEICHE = [
  {
    titel: "Halal Depot",
    zeile: "Investiere ohne Zinsen auf dein Guthaben.",
    to: "/vergleich/depot",
    logos: [
      { name: "S Broker", domain: "sbroker.de" },
      { name: "Smartbroker+", domain: "smartbrokerplus.de" },
      { name: "Scalable Capital", domain: "scalable.capital" },
    ],
  },
  {
    titel: "Halal Girokonto",
    zeile: "Ein Konto ohne Zinsen und ohne Dispo.",
    to: "/vergleich/girokonto",
    logos: [
      { name: "norisbank", domain: "norisbank.de" },
      { name: "BBBank", domain: "bbbank.de" },
      { name: "Consorsbank", domain: "consorsbank.de" },
    ],
  },
  {
    titel: "Edelmetalle kaufen",
    zeile: "Gold und Silber im Depot, ohne Kredit.",
    to: "/vergleich/edelmetalle",
    logos: [
      { name: "S Broker", domain: "sbroker.de" },
      { name: "Smartbroker+", domain: "smartbrokerplus.de" },
      { name: "Traders Place", domain: "tradersplace.de" },
    ],
  },
  {
    titel: "Geschäfts\u00ADkonto",
    zeile: "Für Selbstständige, ohne Zins und Dispo.",
    to: "/vergleich/geschaeftskonto",
    logos: [
      { name: "Vivid", domain: "vivid.money" },
      { name: "KT Bank", domain: "kt-bank.de" },
      { name: "N26", domain: "n26.com" },
    ],
  },
] as const;

/** Die übrigen Vergleiche als eine Zeile unter den Karten (Laptop und Handy), damit keiner versteckt ist. */
const WEITERE = [
  { titel: "ETF Sparplan", to: "/vergleich/etf-sparplan" },
  { titel: "Krypto-Börsen", to: "/vergleich/krypto" },
];

const LAND_ZIEL: Record<Land, string> = { de: "/vergleiche", at: "/at/vergleiche", ch: "/ch/vergleiche" };

const Karte = ({ v }: { v: (typeof VERGLEICHE)[number] }) => (
  <Link
    to={v.to}
    className={cn(
      "group relative flex min-h-[128px] flex-col justify-between gap-3 rounded-[20px] p-4 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none lg:min-h-[232px] lg:rounded-[28px] lg:p-6",
      CREME,
      TINTE,
    )}
  >
    <span className="block pr-10 lg:pr-14">
      <span className="block text-[18px] font-bold leading-[1.15] tracking-[-0.01em] group-hover:underline group-hover:underline-offset-4 lg:text-[26px]">
        {v.titel}
      </span>
      <span className="mt-1.5 hidden text-[16px] leading-6 opacity-80 lg:block">{v.zeile}</span>
    </span>
    {/* Logos wie die App-Kacheln auf financemuslim.com: runde Quadrate, am Laptop größer und mit Namen darunter. */}
    <span aria-hidden className="flex items-start gap-1.5 lg:gap-4">
      {v.logos.map((l) => (
        <span key={l.domain} className="flex flex-col items-center gap-1.5 text-center">
          <span className="block overflow-hidden rounded-[10px] bg-white lg:rounded-[14px] [&>span]:rounded-none [&>span]:bg-white lg:[&>span]:h-14 lg:[&>span]:w-14">
            <AnbieterLogo name={l.name} domain={l.domain} />
          </span>
          <span className="hidden max-w-[84px] text-[14px] font-semibold leading-5 lg:block">{l.name}</span>
        </span>
      ))}
    </span>
    <span
      aria-hidden
      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#13233A] text-white transition-colors group-hover:bg-primary lg:right-5 lg:top-5 lg:h-11 lg:w-11 dark:bg-primary"
    >
      <ArrowRight className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
    </span>
  </Link>
);

const ErsterSchirm = () => {
  const laender = sichtbareLaender();
  return (
    <section aria-labelledby="start-titel" className="relative z-10 rounded-b-[32px] bg-primary text-white lg:rounded-b-[40px]">
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-4 pb-6 pt-5 sm:px-6 lg:min-h-[min(640px,calc(100svh-68px))] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:pb-12 lg:pt-10">
        <div>
          <h1
            id="start-titel"
            className="text-[42px] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance] kurz:text-[36px] sm:text-[52px] lg:text-[64px] xl:text-[72px]"
          >
            Halal Girokonto und Depot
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
            {VERGLEICHE.map((v) => (
              <Karte key={v.to} v={v} />
            ))}
          </div>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[16px] font-semibold lg:mt-5">
            {WEITERE.map((w) => (
              <Link key={w.to} to={w.to} className="inline-flex min-h-[40px] items-center gap-1 text-white/90 underline-offset-4 hover:text-white hover:underline">
                {w.titel}
                <ChevronRight className="h-4 w-4" aria-hidden />
              </Link>
            ))}
            <Link to="/vergleiche" className="inline-flex min-h-[40px] items-center gap-1 text-white underline underline-offset-4">
              Alle Vergleiche
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </p>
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
const wissenKarten: WissenKarte[] = [
  ...BESTE_BEITRAEGE.flatMap((slug) => {
    const b = beitragBySlug(slug);
    return b && !b.bald ? [{ thema: b.thema, titel: b.name, text: b.desc, to: beitragPfad(b), neu: NEU.has(slug) }] : [];
  }),
  { titel: "Alle Beiträge ansehen", to: "/blog", schlicht: true },
];

/** Rechner ohne Bild: eine ruhige Liste (SN1 „Rechnen, Prüfen, Plan … Finanzfluss bisschen danach gemacht“). Am Handy vier, dann „Alle Rechner“. */
const RECHNER = [
  { titel: "Zakat Rechner", to: "/zakat-rechner", icon: Calculator },
  { titel: "Renditerechner", to: "/renditerechner", icon: TrendingUp },
  { titel: "Bereinigungsrechner", to: "/bereinigungsrechner", icon: Sparkles },
  { titel: "Sparzielrechner", to: "/sparzielrechner", icon: Target },
  { titel: "Auswanderungs\u00ADrechner", to: "/auswanderungsrechner", icon: Globe },
  { titel: "Budgetrechner", to: "/budgetrechner", icon: PiggyBank },
  { titel: "Inflationsrechner", to: "/inflationsrechner", icon: TrendingDown },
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

    <div className="mt-4 space-y-4 lg:mt-8 lg:space-y-8">
      {/* Guide: derselbe blätternde Guide und derselbe Knopf wie bisher (AG4-06, GG2-07), nur im Block der neuen Seite. */}
      <Block className="relative overflow-hidden bg-[hsl(220_16%_96%)] pt-16 text-center dark:bg-card lg:pt-20">
        <span className="absolute right-0 top-0 rounded-bl-2xl bg-[#E0523F] px-5 py-2.5 text-[15px] font-extrabold uppercase italic tracking-wide text-white sm:text-[17px]">
          Ganz neu
        </span>
        <GuideBlaettern seiten={STARTER_GUIDE_SEITEN} alt="Der Halal Starter Guide von finanzmuslim" erstWennSichtbar />
        <h2 className="mt-8 text-[26px] font-extrabold uppercase leading-tight tracking-tight sm:text-[34px]">Halal Starter Guide</h2>
        <Aufruf to="/guide" gross className="mx-auto mt-5 block max-w-[520px]">
          Halal Starter Guide holen
        </Aufruf>
      </Block>

      {/* Anlagen: dieselbe Liste wie bisher, im Cremeblock wie „Halal ETFs, by the numbers“ auf financemuslim.com. */}
      <Block className={cn(CREME, TINTE)}>
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_500px] lg:gap-14 [&>*]:min-w-0">
          <div>
            <Titel>Geprüfte Halal-Anlagen</Titel>
            <p className="mt-3 max-w-[460px] text-[17px] leading-[26px] opacity-85 lg:text-[19px] lg:leading-[30px]">
              {ANZAHL_HALAL_ANLAGEN} Anlagen an einem Ort: Aktien-ETFs, Fonds, Sukuk, Gold, Silber, Platin und Krypto.
            </p>
            <Aufruf to="/halal-anlagen" className="mt-6 hidden lg:inline-block">
              Zu den Anlagen
            </Aufruf>
          </div>
          <Tagesgewinner />
          <Aufruf to="/halal-anlagen" className="block lg:hidden">
            Zu den Anlagen
          </Aufruf>
        </div>
      </Block>

      {/* Beiträge */}
      <Block className="bg-card">
        <Titel>Unsere besten Beiträge</Titel>
        <div className="mt-6 lg:mt-10">
          <WissenSlider karten={wissenKarten} />
        </div>
        <div className="mt-6 lg:mt-8">
          <Aufruf to="/blog" art="zweit" className="block sm:inline-block">
            Alle Beiträge
          </Aufruf>
        </div>
      </Block>

      {/* Rechner: Liste statt Bild */}
      <Block className="bg-card">
        <Titel>Rechner</Titel>
        <ul className="mt-5 grid gap-x-8 md:grid-cols-2 lg:mt-8 lg:grid-cols-3">
          {RECHNER.map(({ titel, to, icon: Icon }, i) => (
            <li key={to} className={cn("border-b border-border", i >= 4 && "max-md:hidden")}>
              <Link to={to} className="group flex min-h-[60px] items-center gap-3 text-[17px] font-bold text-foreground hover:text-primary">
                <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                <span className="min-w-0 flex-1 hyphens-manual">{titel}</span>
                <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/rechner" className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-[16px] font-bold text-primary hover:underline">
          Alle Rechner
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </Block>

      {/* Über mich: hier steht das Foto jetzt, klein und mit Namen (SN1 „es muss ja auch nicht mehr mein Bild vorne ganz groß sein“). */}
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
          <figure className="w-full max-w-[260px] lg:ml-auto lg:max-w-[340px]">
            <img src="/elias-el-gendy.webp" alt="Elias El-Gendy" width={480} height={480} loading="lazy" className="aspect-square w-full rounded-[24px] object-cover object-top" />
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
  </main>
);

export default StartNeu;
