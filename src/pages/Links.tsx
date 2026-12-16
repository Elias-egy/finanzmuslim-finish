import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Flagge } from "@/components/land/Flagge";
import Seo from "@/components/Seo";
import { Wordmark } from "@/components/Wordmark";
import { merkeLand, type Land } from "@/lib/land";
import { ereignis } from "@/lib/messung";

/** Die vier Wege der Link-Seite für die Instagram-Bio. `src=bio` sagt der Messung, woher der Besucher kommt. */
export const LINKS_VERGLEICHE: { land: Land; to: string; text: string }[] = [
  { land: "de", to: "/vergleiche?src=bio", text: "Vergleich Deutschland" },
  { land: "at", to: "/at/vergleiche?src=bio", text: "Vergleich Österreich" },
  { land: "ch", to: "/ch/vergleiche?src=bio", text: "Vergleich Schweiz" },
];

/**
 * Link-Seite für die Instagram-Bio (VW6, 16.12.2026, Elias: „eine schlichte Link-Seite auf finanzmuslim.com (Vergleich Deutschland,
 * Vergleich Österreich, Vergleich Schweiz, Impressum)“). Wortmarke, ein Satz, drei große Knöpfe untereinander, unten klein das
 * Impressum. Ohne Menü und ohne Guide-Leiste (Layout), weiß, am Handy zuerst; noindex und nicht in der Sitemap.
 */
const Links = () => (
  <main className="container flex min-h-screen max-w-[480px] flex-col items-center py-10 md:py-16">
    <Seo
      title="finanzmuslim Links"
      description="Wähle dein Land und finde Girokonto und Depot."
      path="/links"
      noindex
    />
    <Wordmark className="text-[32px] leading-none" />
    <p className="mt-4 max-w-[340px] text-center text-[17px] leading-[26px] text-muted-foreground">
      Wähle dein Land und finde Girokonto und Depot.
    </p>

    <ul className="mt-8 flex w-full flex-col gap-3">
      {LINKS_VERGLEICHE.map(({ land, to, text }) => (
        <li key={land}>
          <Link
            to={to}
            onClick={() => {
              merkeLand(land);
              ereignis("land_wechsel", { nach: land, stelle: "links" });
            }}
            data-links-knopf={land}
            className="group card-surface flex min-h-[64px] items-center gap-4 px-5 py-3 text-left transition-colors hover:border-primary"
          >
            <Flagge land={land} className="h-[21px] w-[30px]" />
            <span className="min-w-0 flex-1 text-[18px] font-bold leading-tight text-foreground">{text}</span>
            <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>

    <p className="mt-auto flex gap-5 pt-10 text-[13px] text-muted-foreground">
      <Link to="/impressum" className="inline-flex min-h-[44px] items-center hover:text-foreground">
        Impressum
      </Link>
      <Link to="/datenschutz" className="inline-flex min-h-[44px] items-center hover:text-foreground">
        Datenschutz
      </Link>
    </p>
  </main>
);

export default Links;
