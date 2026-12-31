import { lazy, Suspense, useEffect, useState } from "react";
import { MIT_OS } from "@/config/phase";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { FMark } from "@/components/site/FMark";
import { KopfLand } from "@/components/land/KopfLand";
import { navGroups, type NavEntry } from "@/components/site/navData";
import { cn } from "@/lib/utils";
import { useThema } from "@/lib/thema";
import { ereignis } from "@/lib/messung";
import { istVerkaufsseite } from "@/data/anbieterSeiten/pfade";
import { GESCHAEFT_BLOG_PFAD, geschaeftCheckLink, geschaeftEinstiegFuer } from "@/data/geschaeftskontoCheckPfad";

// Nacht-Tempo (RN25L, 20.11.2026): Die Suche trägt die ganze Anlagendatenbank (rund 35 KB) und wird erst beim
// ersten Antippen der Lupe geladen; Berühren oder Fokus holen sie schon vorher.
const ladeSuche = () => import("@/components/site/Suche");
const Suche = lazy(ladeSuche);

const SoonItem = ({ label }: { label: string }) => (
  <span className="flex min-h-[44px] items-center gap-2 text-[15px] text-muted-foreground/60 cursor-default">
    {label}
    <span className="badge-soon">bald</span>
  </span>
);

const Entry = ({ item, onClick }: { item: NavEntry; onClick?: () => void }) =>
  item.to ? (
    <Link
      to={item.to}
      onClick={onClick}
      className="flex min-h-[44px] items-center text-[15px] text-foreground hover:text-primary transition-colors"
    >
      {item.label}
    </Link>
  ) : (
    <SoonItem label={item.label} />
  );

/**
 * RN19 (Elias RN16-13/RN16-42: „nur noch diesen einen Call to Action … immer gleich“): Wo der Knopf oben im Beitrag nichts Eigenes zum Thema
 * hat, führt er zum Check und heißt wie überall „Selbsttest starten“ (KOPF_AUFRUF; vorher „Match finden“, „Finde dein Match“). Die Girokonto-Beiträge öffnen den Bankkonto-Check, nie „Depot-Vergleich“.
 */
/** Vergleichsseiten ohne Guide-Leiste (SEO92): /vergleiche, /vergleiche/methodik, /vergleich/…, auch unter /at oder /ch. */
const VERGLEICH_PFAD = /^(\/[a-z]{2})?\/vergleiche?(\/|$)/;
/** VK1 (Elias 05.12.2026: „Das Freebie. Keine Ablenkung … Wir wollen den Fokus rein auf die Konten machen.“): auf dem Konto-Freebie keine Guide-Leiste und kein goldener Knopf oben. */
const KONTO_FREEBIE_PFAD = /^(\/at)?\/vorlagen\/girokonto-bonus\/?$/;
/** VW1 (Elias 06.12.2026: „Neuer Halal-Starter-Guide kann aus allen Freebies raus … oben keine Ablenkung geben. Nur natürlich der Header mit Finanzmuslim.“):
 *  auf jeder Freebie-Seite (Vorlagen, Pläne, Listen, Opt-in und Danke, auch mit Länderkürzel) entfällt die Guide-Leiste, es bleibt der normale Kopf.
 *  VW6 (16.12.2026): dieselbe Ausnahme für die Link-Seite der Instagram-Bio `/links` (das Layout zeichnet dort ohnehin keinen Kopf). */
const FREEBIE_PFAD =
  /^(\/[a-z]{2})?\/(vorlagen|gratis|danke|dein-plan|dein-portfolioplan|deine-boykottliste|dein-gold|dein-etf|dein-sukuk|girokonto-guide|links)(\/|$)/;

/* VG23-02 (Elias 03.12.2026: „Und auch dieses Match finden. Probier mal da auch die Call to Actions besser zu machen … Guck mal, was ein
   guter Call to Action wäre“): der Kopfknopf heißt wie der Aufruf im Blog „Finde dein Match“ (Elias SEO102-02, A2: „Finde dein Match“
   bleibt). Seit 03.12.2026 überall „Selbsttest starten“ (Elias: „Nenne zum Beispiel Selbsttest“; Wort wie bei Depot-Findern und Versicherungs-Checks). Du-Form, sagt, was du bekommst, und ist auf Seite und Blog dasselbe Wort. Gold mit dunkler Schrift und Pfeil, damit er auf der
   blauen Leiste als Hauptaufruf erkennbar ist (VG23-02: „da nimmst du diesen Gelb-Touch anstatt dem Lila-Touch“). */
export const KOPF_AUFRUF = "Selbsttest starten";
const KOPF_STANDARD = { ziel: "/check?quelle=kopf", text: KOPF_AUFRUF, ohneZum: true };
const KOPF_KONTO = { ziel: "/check?art=konto&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true };
/* VG23-09 (Elias 03.12.2026: „das Match muss angepasst werden … abhängig davon, wovon die Leute kommen“): Beiträge, deren Geld am Ende ein
   Depot ist (Gold, Leasing, Versicherung, Auto, Aktien), öffnen den Depot-Check statt der Vergleichsseite; Kredit den Bankkonto-Check. */
const KOPF_DEPOT = { ziel: "/check?art=depot&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true };
/** Goldene Pille des Kopfknopfs (Leiste und Beitragskopf): fett, dunkle Schrift auf Gold (Kontrast 10 : 1), Pfeil rechts. */
const KOPF_KNOPF =
  "flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-spark font-bold text-spark-foreground shadow-[0_2px_8px_rgb(0_0_0/.18)] transition-colors group-hover:bg-spark-hover active:scale-[.97]";

/** Ziel des Kopfknopfs je Beitrag nach der Nische in SEITENKARTE.md (Spalte „Geld am Ende“); sonst der Check (KOPF_STANDARD). */
// SEO85 (Elias SEO84-03: „nur das Finanzmuslim-Logo, Dark Mode und Match finden“): der Knopf heißt auf jedem Beitrag „Match finden“,
// das Ziel je Beitrag bleibt (Gold führt weiter in den Edelmetall-Vergleich, der Check kennt kein Gold).
const KOPF_ZIEL: Record<string, { ziel: string; text: string; ohneZum?: boolean }> = {
  // Der Knopf nennt den Schmerz statt des Seitennamens (Elias, 04.11.2026, SEO51: „Gold ohne Preisaufschläge … Der Call
  // to Action muss halt sitzen“); belegt: Händler verkaufen nie zum reinen Metallpreis, der ETC kostet Ordergebühr und
  // laufende Kosten, aber keinen Händleraufschlag (edelmetallVergleich.ts, EDELMETALL_WEGE).
  "/blog/halal-gold-kaufen": KOPF_DEPOT,
  // Leasing (SEO54): die Rate, die dir gehört, statt einer Rate, die am Ende weg ist (Karte ist-leasing-haram.md, Station 8a).
  "/blog/ist-leasing-haram": KOPF_DEPOT,
  // Versicherung (SEO57): Polster statt Police, das Geld für freiwillige Beiträge als Sparplan (REIHE-BEITRAEGE.md, Aufruf).
  "/blog/sind-versicherungen-haram": KOPF_DEPOT,
  // Auto (SEO88): bis zum Barkauf das Ersparte halal anlegen, Money Page /vergleich/depot (Karte auto-kaufen-ohne-zinsen-halal; B7 Paket 1: Adresse wieder ohne -halal).
  "/blog/auto-kaufen-ohne-zinsen": KOPF_DEPOT,
  // Aktien (SEO61): der einfache Weg ist ein Halal ETF im Depot (Karte sind-aktien-haram.md, Station 1 Kopfknopf).
  "/blog/sind-aktien-haram": KOPF_DEPOT,
  // Kredit (SEO71): Sparen statt Kredit fängt beim Konto ohne Dispo an (Seiten-Prüfer SEO70 S1, Karte halal-kredit Money Page Girokonto).
  "/blog/halal-kredit": KOPF_KONTO,
  // Trade Republic halal (SEO82, B1 Paket 1 mit der Alternative zusammengelegt): Kaufseite, Money Page ist der Depot-Vergleich (Karte trade-republic-alternative.seo.json).
  // SEO84 (Elias SEO83-03: „ich würde immer das Match nehmen als Call to Action“): Kopfknopf zum Check mit der Depot-Art; „Depot-Vergleich“
  // als Knopfwort fällt weg, damit die Seite dem Depot-Vergleich das Wort nicht nimmt. Der Link zur Money Page steht im Text.
  "/blog/trade-republic-halal": { ziel: "/check?art=depot&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true },
  // SEO116: Trade Republic Alternative wieder eigene Seite, gleiche Money Page und gleicher Kopfknopf wie die Halal-Seite.
  "/blog/trade-republic-alternative": { ziel: "/check?art=depot&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true },
  // Scalable Capital vs Trade Republic (SEO86): Paarseite, gleiche Money Page und gleicher Kopfknopf wie die TR-Seite (Karte scalable-capital-vs-trade-republic.seo.json).
  "/blog/scalable-capital-vs-trade-republic": { ziel: "/check?art=depot&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true },
  // SEO103-8 (03.12.2026): die neuen Beiträge nach den Mustern führen in den Check ihrer Art, wie die Muster (Seiten-Prüfer SEO103-8, MUSS 1 S Broker).
  "/blog/s-broker-vs-trade-republic": { ziel: "/check?art=depot&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true },
  // SEO106 B4a: Bank-Seite und KT-Bank-Seite führen wie die Konto-Beiträge in den Check Bankkonto.
  "/blog/islamische-bank-deutschland": { ziel: "/check?art=konto&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true },
  "/blog/kt-bank-erfahrungen": { ziel: "/check?art=konto&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true },
  // GS1 Nr. 4: Revolut halal führt wie die Konto-Beiträge in den Check Bankkonto.
  "/blog/revolut-halal": { ziel: "/check?art=konto&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true },
  // GS1 Nr. 5: N26 halal führt wie die Konto-Beiträge in den Check Bankkonto.
  "/blog/n26-halal": { ziel: "/check?art=konto&quelle=kopf", text: KOPF_AUFRUF, ohneZum: true },
  // SEO85: der Geschäftskonto-Beitrag ist jetzt Ratgeber unter /vergleich/geschaeftskonto (Elias SEO84-03), kein eigener Kopfknopf mehr.
  // VG23-09: Geschäftskonto-Beitrag öffnet die Geschäftskonto-Runde mit der Herkunft „blog“.
  [GESCHAEFT_BLOG_PFAD]: { ziel: geschaeftCheckLink("blog"), text: KOPF_AUFRUF, ohneZum: true },
  "/blog/girokonto-ohne-zinsen": KOPF_KONTO,
  "/blog/halal-sparen": KOPF_KONTO,
  "/blog/dispo-und-schulden": KOPF_KONTO,
  "/blog/kreditkarte-halal": KOPF_KONTO,
};

export const SiteHeader = () => {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [sucheOffen, setSucheOffen] = useState(false);
  const [sucheGeladen, setSucheGeladen] = useState(false);
  const { pathname } = useLocation();
  // Der Hinweisstreifen gehoert auf die Startseite, nicht auf jede Unterseite.
  const aufStartseite = pathname === "/";
  // Nur auf diesem Beitrag (Elias SEO32, 02.11.2026: „nur hier“): Knopf zum Depot-Vergleich statt Suche
  // und „Dein Geld halal vermehren“ (vorher „Finde, was zu dir passt“; Elias CV4 04.11.2026: „das klickt glaube ich keiner“); beim Scrollen zieht sich die Leiste zur schwebenden Leiste zusammen wie bei frontal.
  // Seit SEO48 auf jedem Beitrag (Elias 04.11.2026 zu Halal Gold: „dieser Depot-Vergleich-Knopf ist hier nicht drin gewesen“).
  const beitragsKopf = pathname.startsWith("/blog/");
  /* SN3 (aus SN1 offen, wie financemuslim.com): Auf den Seiten im neuen Look (Startseite, Übersicht der Vergleiche) steht der Kopf am Laptop
     in derselben 1200er-Spalte wie der Inhalt, am Handy mit demselben Rand von 16 px. Die übrigen Seiten folgen mit ihrem Umbau. */
  const spalte1200 = pathname === "/" || /^\/(at\/|ch\/)?vergleiche\/?$/.test(pathname);
  const kopfZiel = KOPF_ZIEL[pathname] ?? KOPF_STANDARD;
  /* DACH1 Prüfung 2 (S-7): Der Check empfiehlt deutsche Angebote, darum fehlte der Knopf auf Länderseiten. VG21 (01.12.2026): Der Check kennt
     jetzt Österreich (src/data/landCheck.ts, nur Anbieter für Wohnsitz in Österreich), der Knopf steht auf /at wieder; seit VW6 (16.12.2026, Schweiz online) bleibt /ch ohne, der Check kennt die Schweiz nicht. */
  const landSeite = /^\/ch(\/|$)/.test(pathname);
  /* SEO89 (Elias SEO89-01: „die Leute, die Geschäftskonten wollen, nur das bekommen. Nur diesen Funnel.“): auf Geschäftskonto-Seiten
     führt „Match finden“ in den Geschäftskonto-Check, nie in den allgemeinen Check. */
  const geschaeftKopf = geschaeftEinstiegFuer(pathname, "kopf");
  const geschaeftMenue = geschaeftEinstiegFuer(pathname, "menue");
  const { dunkel, umschalten } = useThema();
  const [eng, setEng] = useState(false);
  useEffect(() => {
    if (!beitragsKopf) return setEng(false);
    // Rein ab 40 px, raus erst unter 16 px: sonst flackert die Leiste, wenn man um die Schwelle herum scrollt.
    const messen = () => setEng((war) => (war ? window.scrollY > 16 : window.scrollY > 40));
    messen();
    window.addEventListener("scroll", messen, { passive: true });
    return () => window.removeEventListener("scroll", messen);
  }, [beitragsKopf]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Hinweisstreifen: warmer Kasten des Blogs mit dunkler Schrift und goldener Pille „Neu“ (VG23-02, war violett), eine Zeile,
          kompakt. Genau wie vorher.
          Einzige Änderung gegenüber früher: er klebt nicht mehr oben, sondern
          scrollt mit weg. Sonst frisst er auf dem Handy dauerhaft Platz. */}
      {/* RN5: Phase 1 ohne OS, der Streifen kommt erst mit Phase 2 (src/config/phase.ts). */}
      {MIT_OS && aufStartseite && (
        /* VS5-06: der Streifen wirbt für das Halal-Investment-OS, „Neu“ runder („oben in lila, auch werbung für dein halal investment“) */
        <a
          href="/investment-os/"
          className="flex items-center justify-center gap-2 border-b border-[hsl(var(--blog-linie))] bg-[hsl(var(--blog-kasten))] px-4 py-1.5 text-center text-[15px] font-medium leading-[22px] text-foreground transition-[filter] hover:brightness-[.97] sm:text-[16px]"
        >
          <span className="badge-new shrink-0 !rounded-full !px-2.5 !text-[10px]">Neu</span>
          {/* Am Handy eine Zeile, sonst schiebt der Streifen die zweite Reihe der Vergleiche
              aus dem ersten Bildschirm (Elias, 14.10.2026: "Am Handy einzeilig"). */}
          <span className="whitespace-nowrap sm:hidden">
            <span className="font-bold">Dein Halal-Investment-OS</span> →
          </span>
          <span className="hidden sm:inline">
            <span className="font-bold">Dein Halal-Investment-OS:</span>{" "}
            <span className="font-normal">kostenlos für jeden Muslim, der investiert →</span>
          </span>
        </a>
      )}

      {/* AG4-08 und AG4-16 (Elias 24.11.2026: „oben dieses New“ wie bei Acquisition; „zu klein in der Laptop-Ansicht … die Farbe ist
          auf einmal komplett anders. Ich würde es in einer anderen Farbe machen“): Leiste ganz oben auf jeder Seite mit Kopf, Maße
          und Aufbau 1:1 von acquisition.com (volle Breite, Innenabstand oben und unten 19,5 bis 22 px, Text ab Tablet 18 px, Handy
          14 px, erster Teil fett, weiße runde Pille mit schwarzer fetter Schrift 13 px, weißer Pfeil 32 x 16, alles mittig in einer
          Zeile, Abstand 10 px). Farbe (VG23-02, Elias 03.12.2026: „dass das Lila durch das Creme ersetzt wird … ein bisschen
          unauffälliger“): der warme Kasten des Blogs (--blog-kasten, war das kräftige Violett --violet) mit dunkler Schrift,
          die Pille „Neu“ Gold mit dunkler Schrift, der Pfeil dunkel; der Kopf darunter ist Signalblau, so hebt sich die Leiste ab. Sie scrollt mit weg. Auf /guide selbst entfällt sie.
          Sie ersetzt die lila Halal-Anlagen-Leiste der Startseite (RN19-04); die Datenbank bleibt im Menü.
          VG24-05 (Elias: „das Gelb sehr, sehr leicht, wie bei Finanzfluss … ein weicher Hintergrund“): Grund --leiste-gelb, sehr helles Gelb statt Creme. */}
      {/* SEO85 (Elias SEO84-03: „mein Halal Starter Guide ist da kostenlos holen, macht in den Blogs keinen Sinn, weil es zu viel
          Ablenkung ist“): auf den Beiträgen entfällt die Leiste. */}
      {/* LGA6 (Elias LGA-10, 23.12.2026; Prüfer): Auf den Verkaufsseiten je Anbieter (Liste in src/data/anbieterSeiten/, dazu /norisbank) entfällt die Leiste wie auf den Vergleichsseiten: Der erste Bildschirm gehört dem Knopf. */}
      {/* SEO92 (Elias 30.11.2026 auf „Soll die Leiste auf den Vergleichsseiten bleiben?“: „Er soll nicht da bleiben. Bei Finanzfluss
          ist es auch nicht.“): auf allen Vergleichsseiten (/vergleiche, /vergleich/…, auch mit Länderkürzel) entfällt sie. */}
      {/* SN1: auf der neuen Startseite keine Guide-Leiste, der Guide steht direkt unter dem ersten Schirm. */}
      {pathname !== "/guide" && pathname !== "/" && !beitragsKopf && !VERGLEICH_PFAD.test(pathname) && !FREEBIE_PFAD.test(pathname) && !istVerkaufsseite(pathname) && (
        <Link
          to="/guide"
          className="flex items-center justify-center gap-2.5 border-b border-[hsl(var(--leiste-gelb-linie))] bg-[hsl(var(--leiste-gelb))] px-4 py-3 text-center text-[14px] leading-snug text-foreground transition-[filter] hover:brightness-[.97] md:py-[21px] md:text-[18px]"
        >
          <span className="shrink-0 rounded-full bg-spark px-2.5 py-[3px] text-[13px] font-extrabold uppercase leading-none text-spark-foreground">
            Neu
          </span>
          <span className="whitespace-nowrap md:hidden">
            <span className="font-bold">Mein Halal Starter Guide ist da</span>
          </span>
          <span className="hidden md:inline">
            <span className="font-bold">Mein Halal Starter Guide ist da:</span> <span className="font-normal">kostenlos holen</span>
          </span>
          <svg
            width="32"
            height="16"
            viewBox="0 0 32 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="shrink-0"
          >
            <path d="M1 8h29M23 1.5 30 8l-7 6.5" />
          </svg>
        </Link>
      )}

      <header
        className={cn(
          "sticky top-0 z-50",
          beitragsKopf ? "beitragskopf h-[60px] md:h-[68px]" : "bg-primary",
          eng && "ist-eng",
        )}
        onMouseLeave={() => setOpenGroup(null)}
      >

        <div
          className={cn(
            spalte1200 ? "mx-auto flex h-[60px] w-full max-w-[1200px] items-center px-4 sm:px-6 md:h-[68px]" : "container flex h-[60px] items-center md:h-[68px]",
            // Am Handy enger (SEO33 gemessen: bei 390 brauchten Logo, Knopf und Menü 405 px, die Seite lief seitlich)
            beitragsKopf ? "beitragskopf-innen gap-3 sm:gap-6" : "gap-6",
          )}
        >
          <Link to="/" aria-label="finanzmuslim, zur Startseite" className="flex items-center">
            {/* SN1 (Elias 22.12.2026: „oben da ein F anstatt Finanzmuslim“): das F-Zeichen wie auf financemuslim.com, auf jeder Seite gleich. */}
            <FMark className={cn("h-10 w-10 md:h-11 md:w-11", beitragsKopf && "beitragskopf-marke")} />
          </Link>

          {/* SEO85 (Elias SEO84-03: „dieses Blog, Halal-Check, Rechner, Vergleiche, Dokumente erstmal weglassen und nur das
              Finanzmuslim-Logo, Dark Mode und Match finden“): auf den Beiträgen kein Menü. SEO103-04 (Elias 05.12.2026: „bei den Product Use Case
              Solutions diese Unterdinger, das kannst du bei uns auch dahin packen. In Laptop auf jeden Fall, Handy nicht“): auf den Beiträgen am Laptop
              (ab 1100 px) wieder Blog, Halal-Check, Rechner, Vergleiche mit Unterpunkten, links neben dem Logo wie bei Base44; am Handy weiter ohne. */}
          <nav
            className={cn(
              "items-center",
              beitragsKopf ? "beitragskopf-nav ml-6 mr-auto hidden gap-7 min-[1100px]:flex" : "mx-auto hidden gap-6 min-[900px]:flex lg:gap-8",
            )}
            aria-label="Hauptnavigation"
          >
            {navGroups.map((group) => (
              <div key={group.label} onMouseEnter={() => setOpenGroup(group.label)}>
                <button
                  type="button"
                  aria-expanded={openGroup === group.label}
                  onClick={() => setOpenGroup(openGroup === group.label ? null : group.label)}
                  className={cn(
                    "flex min-h-[44px] items-center gap-1 whitespace-nowrap text-[15px] font-medium transition-colors",
                    openGroup === group.label ? "text-white" : "text-white/90 hover:text-white",
                  )}
                >
                  {group.label}
                  <ChevronDown className="h-4 w-4" aria-hidden />
                </button>
              </div>
            ))}
            {/* RN19: „alles Mögliche findest du bei Dokumente“ (Elias RN18-20). Ab 1040 px in der Leiste, unter 900 px im Menü,
                dazwischen nur in der Fußleiste, weil die Leiste dort schon voll sein könnte (ungemessen). Auf den Beiträgen nicht (SEO103-04: nur die vier Menüs). */}
            {!beitragsKopf && (
              <Link
                to="/dokumente"
                onMouseEnter={() => setOpenGroup(null)}
                className="hidden min-h-[44px] items-center whitespace-nowrap text-[15px] font-medium text-white/90 transition-colors hover:text-white min-[1040px]:flex"
              >
                Dokumente
              </Link>
            )}
          </nav>

          {/* Handy: nur Logo, Lupe, Menuestriche. Der Guide-Knopf frisst dort
              die halbe Breite und steht ohnehin im Menue. */}
          <div className={cn("ml-auto flex items-center gap-1 min-[900px]:gap-2", !beitragsKopf && "min-[900px]:ml-0")}>
            {/* VG21: Flagge nur für erkannte Österreicher, ein Tipp zeigt Deutschland. */}
            <KopfLand />
            {/* Hell/dunkel: Grundeinstellung nach Gerät, Wahl wird gemerkt (gleicher Schlüssel wie die Verkaufsseite) */}
            <button
              type="button"
              aria-pressed={dunkel}
              aria-label={dunkel ? "Hellen Modus einschalten" : "Dunklen Modus einschalten"}
              onClick={umschalten}
              // SEO85: Auf den Beiträgen gibt es kein Menü mehr, darum steht der Schalter auch am Handy in der Leiste (Elias SEO84-03).
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10",
              )}
            >
              {dunkel ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
            </button>
            {beitragsKopf ? (
              <Link
                to={kopfZiel.ziel}
                onClick={() => ereignis("freebie_check_klick", { check: true, quelle: "kopf", im: "blog", seite: pathname, stelle: "kopf" })}
                className="group inline-block rounded-full"
              >
                {/* Am Handy eng gerechnet (Figtree fett, 03.12.): unter 400 px 13 px ohne Pfeil, ab 420 px mit Pfeil, damit Logo, Mond,
                    Flagge (Österreich) und Knopf auch bei 375 px in einer Zeile stehen. */}
                <span className={cn(KOPF_KNOPF, "px-3 text-[13px] min-[400px]:px-3.5 min-[400px]:text-[14px] min-[900px]:px-5 min-[900px]:text-[15px]")}>
                  {!kopfZiel.ohneZum && <span className="hidden min-[420px]:inline">Zum&nbsp;</span>}
                  {kopfZiel.text}
                  <ArrowRight className="hidden h-4 w-4 shrink-0 min-[420px]:block" strokeWidth={2.6} aria-hidden />
                </span>
              </Link>
            ) : (
              <>
                <button
                  type="button"
                  aria-label="Suche"
                  onClick={() => {
                    setSucheGeladen(true);
                    setSucheOffen(true);
                  }}
                  onPointerEnter={() => void ladeSuche()}
                  onTouchStart={() => void ladeSuche()}
                  onFocus={() => void ladeSuche()}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Search className="h-[22px] w-[22px]" aria-hidden />
                </button>
                {/* Oben rechts nur am Laptop: weiß und rund wie „Zugang anfragen“ im Kopf der Verkaufsseite, führt zum
                    Halal-Investment-OS (VS5-05: „nur in der Laptop-Ansicht oben rechts Halal-Investment-OS“; „die Knöpfe bei
                    dem Tab … mit Zugriff anfragen rechts in rund. Das gefällt mir deutlich besser“). Vorher „Dein Geld halal
                    vermehren“ zum geführten Vergleich. */}
                {/* RN5 Phase 1: derselbe Knopf führt zum Halal-Finanz-Check, Text „Investiere halal“ (startseite-und-navigation,
                    Gilt 04.11.: „lieber sowas wie investiere halal“). */}
                {!landSeite && !KONTO_FREEBIE_PFAD.test(pathname) && (
                <a
                  href={MIT_OS ? "/investment-os/" : geschaeftKopf ? geschaeftCheckLink(geschaeftKopf) : "/check?quelle=kopf"}
                  className="group hidden rounded-full min-[900px]:inline-block"
                >
                  {/* Zwischen 900 und 1100 px ist die Leiste voll (Menü, Dokumente ab 1040): dort 14 px ohne Pfeil. */}
                  <span className={cn(KOPF_KNOPF, "px-4 text-[14px] min-[1100px]:px-5 min-[1100px]:text-[15px]")}>
                    {MIT_OS ? "Halal-Investment-OS" : KOPF_AUFRUF}
                    <ArrowRight className="hidden h-4 w-4 shrink-0 min-[1100px]:block" strokeWidth={2.6} aria-hidden />
                  </span>
                </a>
                )}
              </>
            )}
            <button
              type="button"
              aria-label="Menü öffnen"
              onClick={() => setMobileOpen(true)}
              className={cn("min-[900px]:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-white", beitragsKopf && "hidden")}
            >
              <Menu className="h-[26px] w-[26px]" aria-hidden />
            </button>
          </div>
        </div>

        {/* SEO103-04: Unterpunkte auf den Beiträgen wie Base44s „Product“ (gemessen 04.12.2026, 1470 breit): weiße Fläche über die ganze Breite unter
            der Leiste, Spalten mit 2 px dunkler Linie oben, Titel groß und halbfett, Einträge mit Pfeil im Kreis rechts. */}
        {openGroup && beitragsKopf && (
          <div data-vorlage="kopf-unterpunkte" className="absolute inset-x-0 top-full hidden border-b border-[hsl(var(--blog-linie))] bg-card shadow-[0_24px_48px_-24px_rgba(0,0,0,0.18)] min-[1100px]:block">
            <div className="mx-auto max-w-[1360px] px-6 pb-12 pt-10">
              {(() => {
                const gruppe = navGroups.find((g) => g.label === openGroup)!;
                return (
                  <div className={cn("grid gap-x-10 gap-y-8", gruppe.columns.length >= 3 ? "grid-cols-4" : "grid-cols-2")}>
                    {gruppe.columns.map((col) => (
                      <div key={col.title} className="border-t-2 border-foreground pt-4">
                        <p className="font-grotesk text-[22px] font-semibold leading-[26px] tracking-[-0.01em] text-foreground">{col.title}</p>
                        <ul className="mt-3">
                          {col.items
                            .filter((i) => i.to)
                            .map((item) => (
                              <li key={item.label} className="border-b border-[hsl(var(--blog-linie))] last:border-b-0">
                                <Link
                                  to={item.to!}
                                  onClick={() => setOpenGroup(null)}
                                  className="group/eintrag flex min-h-[44px] items-center justify-between gap-3 text-[16px] leading-[22px] text-foreground/75 transition-colors hover:text-foreground"
                                >
                                  {item.label}
                                  <span
                                    aria-hidden
                                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-current transition-transform group-hover/eintrag:translate-x-0.5"
                                  >
                                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                                  </span>
                                </Link>
                              </li>
                            ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* Mega-Menü */}
        {openGroup && !beitragsKopf && (
          <div className="hidden min-[900px]:block absolute inset-x-0 top-full bg-card border-b border-border shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
            <div className="container py-8">
              <div className="grid grid-cols-4 gap-8">
                {navGroups
                  .find((g) => g.label === openGroup)!
                  .columns.map((col) => (
                    <div key={col.title}>
                      <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">
                        {col.title}
                      </p>
                      <ul>
                        {col.items.filter((i) => i.to).map((item) => (
                          <li key={item.label}>
                            <Entry item={item} onClick={() => setOpenGroup(null)} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile-Menü */}

      {mobileOpen && (
        <div className="min-[900px]:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-foreground/40 dark:bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[86%] max-w-sm bg-card overflow-y-auto">
            <div className="flex items-center justify-between h-[68px] px-4 border-b border-border">
              <FMark ton="blau" className="h-10 w-10" />
              <button
                type="button"
                aria-pressed={dunkel}
                aria-label={dunkel ? "Hellen Modus einschalten" : "Dunklen Modus einschalten"}
                onClick={umschalten}
                className={cn(
                  "ml-auto mr-1 inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground hover:bg-muted",
                  beitragsKopf ? "min-[420px]:hidden" : "hidden",
                )}
              >
                {dunkel ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
              </button>
              <button
                type="button"
                aria-label="Menü schließen"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground"
              >
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>

            <div className="px-4 py-2">
              {navGroups.map((group) => (
                <div key={group.label} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={mobileSection === group.label}
                    onClick={() => setMobileSection(mobileSection === group.label ? null : group.label)}
                    className="flex w-full min-h-[44px] items-center justify-between text-[16px] font-semibold text-foreground"
                  >
                    {group.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        mobileSection === group.label && "rotate-180",
                      )}
                      aria-hidden
                    />
                  </button>
                  {mobileSection === group.label && (
                    <div className="pb-3 space-y-4">
                      {group.columns.map((col) => (
                        <div key={col.title}>
                          <p className="mb-1 text-[12px] font-semibold uppercase tracking-wide text-muted-foreground">
                            {col.title}
                          </p>
                          <ul>
                            {col.items.filter((i) => i.to).map((item) => (
                              <li key={item.label}>
                                <Entry item={item} onClick={() => setMobileOpen(false)} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="border-b border-border">
                <Link
                  to="/dokumente"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-[16px] font-semibold text-foreground"
                >
                  Dokumente
                </Link>
              </div>

              {!landSeite && (
              <a
                href={MIT_OS ? "/investment-os/" : geschaeftMenue ? geschaeftCheckLink(geschaeftMenue) : "/check?quelle=menue"}
                onClick={() => setMobileOpen(false)}
                className="mt-4 mb-6 flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-primary px-5 text-[16px] font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                {MIT_OS ? "Dein Halal-Investment-OS" : KOPF_AUFRUF}
                <ArrowRight className="h-[18px] w-[18px] shrink-0" strokeWidth={2.6} aria-hidden />
              </a>
              )}
            </div>
          </div>
        </div>
      )}

      {sucheGeladen && (
        <Suspense fallback={null}>
          <Suche offen={sucheOffen} schliessen={() => setSucheOffen(false)} />
        </Suspense>
      )}
    </>
  );
};

export default SiteHeader;
