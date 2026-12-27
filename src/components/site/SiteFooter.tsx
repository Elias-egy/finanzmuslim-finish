import { Link, useLocation } from "react-router-dom";
import { istSeiteOhnePartner } from "@/data/anbieterSeiten/pfade";
import { messungAktiv, oeffneBanner } from "@/lib/messung";
import { Wordmark } from "@/components/Wordmark";
import { FacebookLogo, InstagramLogo, TikTokLogo, YouTubeLogo } from "@/components/site/SocialLogos";
import type { NavEntry } from "@/components/site/navData";
import { ANKER_BEITRAG } from "@/data/ankertexte";


const Soon = ({ label }: { label: string }) => (
  <span className="flex min-h-[44px] items-center gap-2 text-[14px] text-muted-foreground/60">
    {label}
    <span className="badge-soon">bald</span>
  </span>
);

const Item = ({ item }: { item: NavEntry }) =>
  item.to ? (
    <Link
      to={item.to}
      className="flex min-h-[44px] items-center text-[14px] text-foreground hover:text-primary transition-colors"
    >
      {item.label}
    </Link>
  ) : (
    <Soon label={item.label} />
  );

const blog: NavEntry[] = [
  { label: "Alle Beiträge", to: "/blog" },
  { label: ANKER_BEITRAG["/blog/halal-etf"], to: "/blog/halal-etf" },
  { label: "Zinsen im Islam", to: "/blog/zinsen-im-islam" },
  { label: "Halal Starter Guide", to: "/guide" },
  { label: "Halal-Anlagen", to: "/halal-anlagen" },
  { label: "Zakat Rechner", to: "/zakat-rechner" },
];

/**
 * Spalte Vergleiche (SEO106, Linkplan data/seo/quellen/semrush-2026-12/beitragsplan/linkplan.tsv Zeilen „Fuß“): der Fuß steht auf
 * fast jeder Seite, die Vergleiche bekommen so dieselben eingehenden Links wie die Seiten im Fuß. Linktext mit dem Zielwort der
 * Seite (Title seit SEO106). Krypto steht bewusst nicht hier (Regelbuch seo-und-blog, Nie: „Keine Werbung für Krypto“).
 */
export const vergleiche: NavEntry[] = [
  { label: "Halal Depot Vergleich", to: "/vergleich/depot" },
  { label: "Halal Girokonto Vergleich", to: "/vergleich/girokonto" },
  { label: "Geschäftskonto Vergleich", to: "/vergleich/geschaeftskonto" },
  { label: "ETF Sparplan Vergleich", to: "/vergleich/etf-sparplan" },
  { label: "Edelmetalle kaufen im Depot", to: "/vergleich/edelmetalle" },
  { label: "Alle Vergleiche", to: "/vergleiche" },
];

const werkzeuge: NavEntry[] = [
  { label: "Rechner", to: "/rechner" },
  { label: "Vergleiche", to: "/vergleiche" },
  { label: "Dokumente", to: "/dokumente" },
  { label: "Halal Starter Guide", to: "/guide" },
  { label: "Newsletter", to: "/newsletter" },
];

const ueber: NavEntry[] = [
  { label: "Über mich", to: "/ueber-mich" },
  { label: "Kooperationen", to: "/kooperationen" },
  { label: "So verdiene ich Geld", to: "/wie-ich-geld-verdiene" },
  { label: "Deals", to: "/deals" },
  { label: "Impressum", to: "/impressum" },
  { label: "Datenschutz", to: "/datenschutz" },
];

/** Eine Linkspalte. Auf dem Handy stehen die Eintraege zweispaltig,
 *  einspaltig wird die Fusszeile endlos lang. Lange Linktexte (Spalte Vergleiche) stehen am schmalen Handy einspaltig,
 *  damit kein Eintrag umbricht und gequetscht wirkt; ab sm wieder zweispaltig. */
const Column = ({ title, items, lang = false }: { title: string; items: NavEntry[]; lang?: boolean }) => (
  <div>
    <p className="mb-1 text-[18px] font-bold text-foreground lg:mb-2 lg:text-[12px] lg:font-semibold lg:uppercase lg:tracking-wide lg:text-muted-foreground">
      {title}
    </p>
    <ul className={`grid gap-x-4 lg:grid-cols-1 ${lang ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-2"}`}>
      {items.filter((i) => i.to).map((i) => (
        <li key={i.label}>
          <Item item={i} />
        </li>
      ))}
    </ul>
  </div>
);

const kanaele = [
  { name: "Instagram", href: "https://instagram.com/finanz.muslim", Logo: InstagramLogo },
  { name: "TikTok", href: "https://tiktok.com/@finanz.muslim", Logo: TikTokLogo },
  { name: "YouTube", href: "https://youtube.com/@finanz.muslim", Logo: YouTubeLogo },
  // Seite „Finanz Muslim“, dieselbe Adresse wie der Folgen-Knopf in den Facebook-Abläufen von ManyChat (MC11, 03.11.2026)
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61590041086013", Logo: FacebookLogo },
];

export const SiteFooter = () => {
  const { pathname } = useLocation();
  return (
  <footer className="bg-card border-t border-border">
    <div className="container py-10 lg:py-14">
      {/* Social-Kasten oben, wie bei Finanzfluss: eine Flaeche, eine Reihe Symbole. */}
      <div className="rounded-lg border border-border bg-card px-5 py-5">
        <p className="text-[20px] font-bold text-primary">Hier findest du mich</p>
        <div className="mt-3 flex items-center gap-2">
          {kanaele.map(({ name, href, Logo }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="inline-flex h-12 w-12 items-center justify-center rounded-lg transition-colors hover:bg-card"
            >
              <Logo />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-7 lg:mt-12 lg:grid-cols-5 lg:gap-8">
        <div>
          <Wordmark className="text-xl" />
          <p className="mt-2 text-[14px] text-muted-foreground">
            Geld halal anlegen.
          </p>
        </div>
        <Column title="Blog" items={blog} />
        <Column title="Vergleiche" items={vergleiche} lang />
        <Column title="Werkzeuge" items={werkzeuge} />
        <Column title="Über" items={ueber} />
      </div>

      <div className="mt-10 border-t border-border pt-6 space-y-2 lg:mt-12">
        <p className="text-[13px] text-muted-foreground">
          © 2026 finanzmuslim
          {/* SEO109 (Elias 06.12.: „Österreich … auch da bei ChatGPT angezeigt“; Bericht SEO108 Z. 17: Google kennt die /at-Seiten nicht,
              keine deutsche Seite verlinkte sie). Ein Textlink auf jeder Seite, damit Google und Bing die Österreich-Vergleiche finden. */}
          {" · "}
          <Link to="/at/vergleiche" className="underline underline-offset-2 hover:text-foreground">
            Vergleiche für Österreich
          </Link>
          {/* VW6 (16.12.2026, Elias: „Da, wo es bis jetzt bei Österreich ist, einfach noch bei Schweiz hin“): derselbe Textlink für die Schweiz (Depot und Girokonto sind frei). */}
          {" · "}
          <Link to="/ch/vergleiche" className="underline underline-offset-2 hover:text-foreground">
            Vergleiche für die Schweiz
          </Link>
          {messungAktiv() && (
            <>
              {" · "}
              <button type="button" onClick={oeffneBanner} className="min-h-[36px] underline underline-offset-2 hover:text-foreground">
                Cookie-Einstellungen
              </button>
            </>
          )}
        </p>
        {/* LGA6: Verkaufsseiten ohne Partnerlink (`ohnePartner`) haben kein Sternchen, der Hinweis entfällt dort. */}
        {!istSeiteOhnePartner(pathname) && (
          <p className="text-[13px] text-muted-foreground">
            Mit * markierte Links sind Werbe- oder Affiliate-Links. Wenn du darüber ein Produkt abschließt,
            erhalte ich eine Provision. Für dich entstehen dadurch keine Mehrkosten.
          </p>
        )}
        <p className="text-[13px] text-muted-foreground">
          Keine Anlageberatung.
        </p>
      </div>
    </div>
  </footer>
  );
};

export default SiteFooter;
