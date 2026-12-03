import { lazy, Suspense, useEffect, useState } from "react";
import { MIT_OS } from "@/config/phase";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { KopfLand } from "@/components/land/KopfLand";
import { navGroups, type NavEntry } from "@/components/site/navData";
import { cn } from "@/lib/utils";
import { TOP3_ZIEL } from "@/config/top3Ziel";
import { useThema } from "@/lib/thema";
import { geschaeftCheckLink, istGeschaeftskontoSeite } from "@/data/geschaeftskontoCheckPfad";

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

/** Vergleichsseiten ohne Guide-Leiste (SEO92): /vergleiche, /vergleiche/methodik, /vergleich/…, auch unter /at oder /ch. */
const VERGLEICH_PFAD = /^(\/[a-z]{2})?\/vergleiche?(\/|$)/;

/**
 * SEO99 (Bauplan Bausteine, Knopftext T1): Der Knopf oben rechts auf Blogseiten sagt, was nach dem Klick kommt, und führt in den
 * passenden Vergleich statt in den Check („Match finden“ nennt kein Ziel). Ziel und Text je Beitrag; ohne Eintrag gilt der Depot-Vergleich.
 */
type KopfZiel = { ziel: string; text: string; ohneZum?: boolean };
/* „Top 3“ im Text heißt: Ziel ist die Top-3-Seite (TOP3_ZIEL), nicht der ganze Vergleich (Elias SEO99-13). Girokonto und Gold haben keine eigene Top-3-Seite. */
const KOPF_DEPOT: KopfZiel = { ziel: TOP3_ZIEL, text: "Top 3 Depots ansehen", ohneZum: true };
const KOPF_KONTO: KopfZiel = { ziel: "/vergleich/girokonto", text: "Top 3 Girokonten ansehen", ohneZum: true };
const KOPF_GOLD: KopfZiel = { ziel: "/vergleich/edelmetalle", text: "Top 3 Gold-Anbieter ansehen", ohneZum: true };
const KOPF_STANDARD = KOPF_DEPOT;

/** Ziel des Kopfknopfs je Beitrag nach der Nische in SEITENKARTE.md (Spalte „Geld am Ende“); sonst der Depot-Vergleich (KOPF_STANDARD). */
const KOPF_ZIEL: Record<string, KopfZiel> = {
  "/blog/halal-gold-kaufen": KOPF_GOLD,
  // Kredit (SEO71): Sparen statt Kredit fängt beim Konto ohne Dispo an (Karte halal-kredit, Money Page Girokonto).
  "/blog/halal-kredit": KOPF_KONTO,
  "/blog/girokonto-ohne-zinsen": KOPF_KONTO,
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
  const kopfZiel = KOPF_ZIEL[pathname] ?? KOPF_STANDARD;
  /* DACH1 Prüfung 2 (S-7): Der Check empfiehlt deutsche Angebote, darum fehlte der Knopf auf Länderseiten. VG21 (01.12.2026): Der Check kennt
     jetzt Österreich (src/data/landCheck.ts, nur Anbieter für Wohnsitz in Österreich), der Knopf steht auf /at wieder; nur /ch (Entwurf) bleibt ohne. */
  const landSeite = /^\/ch(\/|$)/.test(pathname);
  /* SEO89 (Elias SEO89-01: „die Leute, die Geschäftskonten wollen, nur das bekommen. Nur diesen Funnel.“): auf Geschäftskonto-Seiten
     führt „Match finden“ in den Geschäftskonto-Check, nie in den allgemeinen Check. */
  const geschaeftSeite = istGeschaeftskontoSeite(pathname);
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
      {/* Hinweisstreifen: violett, eine Zeile, kompakt. Genau wie vorher.
          Einzige Änderung gegenüber früher: er klebt nicht mehr oben, sondern
          scrollt mit weg. Sonst frisst er auf dem Handy dauerhaft Platz. */}
      {/* RN5: Phase 1 ohne OS, der Streifen kommt erst mit Phase 2 (src/config/phase.ts). */}
      {MIT_OS && aufStartseite && (
        /* VS5-06: der Streifen wirbt für das Halal-Investment-OS, „Neu“ runder („oben in lila, auch werbung für dein halal investment“) */
        <a
          href="/investment-os/"
          className="flex items-center justify-center gap-2 bg-violet dark:bg-[#5340CF] dark:text-white px-4 py-1.5 text-center text-[15px] font-medium leading-[22px] text-violet-foreground transition-colors hover:bg-violet/90 dark:hover:bg-[#5340CF]/90 sm:text-[16px]"
        >
          <span className="badge-new-inverted shrink-0 !rounded-full !px-2.5">Neu</span>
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
          Zeile, Abstand 10 px). Farbe: das kräftige Violett der Palette (--violet, wie die frühere Leiste „wie live“) mit weißer
          Schrift; der Kopf darunter ist Signalblau, so hebt sich die Leiste ab. Sie scrollt mit weg. Auf /guide selbst entfällt sie.
          Sie ersetzt die lila Halal-Anlagen-Leiste der Startseite (RN19-04); die Datenbank bleibt im Menü. */}
      {/* SEO85 (Elias SEO84-03: „mein Halal Starter Guide ist da kostenlos holen, macht in den Blogs keinen Sinn, weil es zu viel
          Ablenkung ist“): auf den Beiträgen entfällt die Leiste. */}
      {/* SEO92 (Elias 30.11.2026 auf „Soll die Leiste auf den Vergleichsseiten bleiben?“: „Er soll nicht da bleiben. Bei Finanzfluss
          ist es auch nicht.“): auf allen Vergleichsseiten (/vergleiche, /vergleich/…, auch mit Länderkürzel) entfällt sie. */}
      {pathname !== "/guide" && !beitragsKopf && !VERGLEICH_PFAD.test(pathname) && (
        <Link
          to="/guide"
          className="flex items-center justify-center gap-2.5 bg-violet px-4 py-3 text-center text-[14px] leading-snug text-violet-foreground transition-colors hover:bg-violet/90 md:py-[21px] md:text-[18px]"
        >
          <span className="shrink-0 rounded-full bg-white px-2.5 py-[3px] text-[13px] font-extrabold uppercase leading-none text-black">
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
            "container flex h-[60px] items-center md:h-[68px]",
            // Am Handy enger (SEO33 gemessen: bei 390 brauchten Logo, Knopf und Menü 405 px, die Seite lief seitlich)
            beitragsKopf ? "beitragskopf-innen gap-3 sm:gap-6" : "gap-6",
          )}
        >
          <Link to="/" aria-label="finanzmuslim, zur Startseite" className="flex items-center">
            <Wordmark inverted className={cn(beitragsKopf ? "beitragskopf-marke text-[20px] sm:text-[23px] md:text-2xl" : "text-[23px] md:text-2xl")} />
          </Link>

          {/* SEO99: Das Menü steht auf den Beiträgen wieder wie auf den übrigen Seiten (Rückbau der Sonderregel aus SEO85). */}
          <nav
            className="hidden min-[900px]:flex items-center gap-6 lg:gap-8 mx-auto"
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
                dazwischen nur in der Fußleiste, weil die Leiste dort schon voll sein könnte (ungemessen). */}
            <Link
              to="/dokumente"
              onMouseEnter={() => setOpenGroup(null)}
              className="hidden min-h-[44px] items-center whitespace-nowrap text-[15px] font-medium text-white/90 transition-colors hover:text-white min-[1040px]:flex"
            >
              Dokumente
            </Link>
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
              // Auf den Beiträgen ist die Leiste am schmalen Handy schon voll (Knopftext): dort sitzt der Schalter im Menü.
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10",
                beitragsKopf && "max-[419px]:hidden",
              )}
            >
              {dunkel ? <Sun className="h-5 w-5" aria-hidden /> : <Moon className="h-5 w-5" aria-hidden />}
            </button>
            {beitragsKopf ? (
              <Link to={kopfZiel.ziel} className="inline-block rounded-full">
                <span className="flex h-11 items-center whitespace-nowrap rounded-full bg-white px-3 text-[13px] font-semibold text-primary min-[420px]:px-3.5 min-[420px]:text-[14px] min-[900px]:px-5 min-[900px]:text-[15px]">
                  {!kopfZiel.ohneZum && <span className="hidden min-[420px]:inline">Zum&nbsp;</span>}
                  {kopfZiel.text}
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
                {!landSeite && (
                <a
                  href={MIT_OS ? "/investment-os/" : geschaeftSeite ? geschaeftCheckLink("kopf") : "/check?quelle=kopf"}
                  className="hidden rounded-full min-[900px]:inline-block"
                >
                  <span className="flex h-11 items-center whitespace-nowrap rounded-full bg-white px-5 text-[15px] font-semibold text-primary transition-transform active:scale-[.97]">
                    {MIT_OS ? "Halal-Investment-OS" : "Match finden"}
                  </span>
                </a>
                )}
              </>
            )}
            <button
              type="button"
              aria-label="Menü öffnen"
              onClick={() => setMobileOpen(true)}
              className="min-[900px]:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-white"
            >
              <Menu className="h-[26px] w-[26px]" aria-hidden />
            </button>
          </div>
        </div>

        {/* Mega-Menü */}
        {openGroup && (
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
              <Wordmark className="text-xl" />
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
                href={MIT_OS ? "/investment-os/" : geschaeftSeite ? geschaeftCheckLink("menue") : "/check?quelle=menue"}
                onClick={() => setMobileOpen(false)}
                className="mt-4 mb-6 flex min-h-[48px] items-center justify-center rounded-full bg-primary px-5 text-[16px] font-semibold text-primary-foreground"
              >
                {MIT_OS ? "Dein Halal-Investment-OS" : "Match finden"}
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
