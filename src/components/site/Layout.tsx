import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { FMark } from "@/components/site/FMark";
import { useThema } from "@/lib/thema";

/**
 * Opt-in-Seiten für die Instagram-DM (`/gratis/…`) laufen ohne Menü (Baustein 29):
 * nur die Wortmarke oben, unten nur Impressum und Datenschutz. Die Danke-Seiten (`/danke/…`,
 * Baustein 30) bringen ihren eigenen Kopf mit Knopf mit, wie bei SKAILE (skaile-danke-02).
 * Alles andere mit Kopf und Fuß.
 */
const Schlicht = ({
  children,
  eigenerKopf = false,
  className = "",
}: {
  children: ReactNode;
  eigenerKopf?: boolean;
  className?: string;
}) => (
  <div className={`flex min-h-screen flex-col bg-background ${className}`}>
    {!eigenerKopf && (
      <header className="container flex h-16 items-center">
        <Link to="/" aria-label="finanzmuslim Startseite">
          <FMark ton="blau" className="h-10 w-10" />
        </Link>
      </header>
    )}
    <main className="flex-1">{children}</main>
    <footer className="container flex gap-5 py-6 text-[13px] text-muted-foreground">
      <Link to="/impressum" className="min-h-[44px] inline-flex items-center hover:text-foreground">
        Impressum
      </Link>
      <Link to="/datenschutz" className="min-h-[44px] inline-flex items-center hover:text-foreground">
        Datenschutz
      </Link>
    </footer>
  </div>
);

/**
 * Freebie-Seiten (VG24-02, Elias 03.12.2026: „Auch dieses Creme auch weg … Das kann wieder vorbleiben. Vielleicht nur hin und wieder
 * ein gelber Knopf rein anstatt ein blauer.“): dort gelten die Flächen und Linien von vorher, ohne den warmen Kasten des Blogs
 * (`.freebie-weiss` in index.css). Der Gold-Akzent bleibt.
 */
export const istFreebieSeite = (pfad: string) =>
  /^\/(vorlagen|dein-plan|dein-gold|dein-etf|dein-sukuk|deine-boykottliste|gratis)\//.test(pfad);

export const Layout = ({ children }: { children: ReactNode }) => {
  useThema(); // hält die Klasse `dark` an <html> aktuell, auch auf Seiten ohne Kopf
  const { pathname } = useLocation();
  // VG23-06 (Elias 03.12.2026, mit Bild der Acquisition-Roadmap-Seite): „deutlich weniger Ablenkung … alles, was Ablenkung
  // machen kann … wo man das eingeben muss, am besten entfernen aus der Seite“. /guide läuft darum wie die Opt-in-Seiten:
  // nur die Wortmarke oben, unten nur Impressum und Datenschutz, kein Menü, kein Aufruf-Knopf, kein großer Fuß.
  // GG2 (20.12.2026): /girokonto-guide genauso schlicht wie /guide.
  if (pathname.startsWith("/gratis/") || pathname === "/guide" || pathname === "/girokonto-guide")
    return <Schlicht className={istFreebieSeite(pathname) ? "freebie-weiss" : ""}>{children}</Schlicht>;
  if (pathname.startsWith("/danke/")) return <Schlicht eigenerKopf>{children}</Schlicht>;
  // VW6 (16.12.2026, Elias: Link-Seite für die Instagram-Bio): /links bringt Wortmarke, Knöpfe und Impressum selbst mit, hier nur die
  // weiße Fläche ohne Menü und ohne Guide-Leiste.
  if (pathname === "/links") return <div className="min-h-screen bg-background">{children}</div>;
  // RN5: der Halal-Finanz-Check läuft im Vollbild ohne Menü, kein Knopf führt aus dem Ablauf heraus.
  // RN7: Kopf, Fuß und Impressum-Links bringt die Seite selbst mit (Verkaufsseite wie bei Perspective), hier nur die weiße Fläche.
  // SEO89: der Geschäftskonto-Check läuft genauso ohne Menü.
  if (pathname === "/check" || pathname === "/check/geschaeftskonto" || pathname === "/check/vergleich") return <main className="min-h-screen bg-white">{children}</main>;
  // Der Portfolioplan bringt sein eigenes Onboarding mit Wortmarke mit: edel, weiß, ohne das blaue Menü, aber
  // erkennbar Teil der Seite (Elias, CV26P 09.11.2026: „nicht wirkt wie eine komplett andere Seite“).
  // `pp-rahmen`: schaltet der Leser dort auf Dunkel, wird auch der Fuß dunkel (portfolioplan.css, CV28P).
  if (pathname.startsWith("/dein-portfolioplan/"))
    return (
      <Schlicht eigenerKopf className="pp-rahmen">
        {children}
      </Schlicht>
    );
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      {/* SEO118 R10 C1: genau ein <main> je Seite. Die Seite bringt ihr eigenes mit (VergleichsSeite, BeitragSeite, Index, ...), darum hier ein div. */}
      <div className={istFreebieSeite(pathname) ? "freebie-weiss flex-1" : "flex-1"}>{children}</div>
      <SiteFooter />
    </div>
  );
};

export default Layout;
