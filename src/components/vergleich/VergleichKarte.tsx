import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AnbieterLogo from "@/components/AnbieterLogo";
import type { KartenLogo } from "@/data/vergleichKarten";
import { cn } from "@/lib/utils";

/**
 * Eine Vergleichskarte im Cremeton, wie auf financemuslim.com (SN1), dieselbe auf Startseite und /vergleiche (SN2: ein Ton für
 * alle Flächen neben Blau und Weiß, „Dieses Beige ist gut, aber dann … auch das Beige“). Titel, ein Satz, drei Logos ohne Namen,
 * runder Pfeil oben rechts. Ohne Logos (Länderübersicht) steht der Satz allein.
 */
export const CREME = "bg-[#F1ECE6] dark:bg-card";
export const TINTE = "text-[#13233A] dark:text-foreground";

type Props = {
  titel: string;
  zeile: string;
  to: string;
  logos?: readonly KartenLogo[];
  ankerZusatz?: string;
  /** Am Handy den Satz zeigen (Übersicht); auf der Startseite steht er erst ab Laptop, damit vier Karten in den ersten Schirm passen. */
  zeileAmHandy?: boolean;
  /** Fokusring weiß auf blauem Grund (Startseite), sonst blau. */
  aufBlau?: boolean;
};

export const VergleichKarte = ({ titel, zeile, to, logos = [], ankerZusatz, zeileAmHandy = false, aufBlau = false }: Props) => (
  <Link
    to={to}
    className={cn(
      "group relative flex min-h-[128px] flex-col justify-between gap-4 rounded-[20px] p-4 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none lg:min-h-[208px] lg:rounded-[28px] lg:p-6",
      aufBlau ? "focus-visible:outline-white" : "focus-visible:outline-primary",
      CREME,
      TINTE,
    )}
  >
    <span className="block">
      <span className="block pr-11 text-[18px] font-bold leading-[1.15] tracking-[-0.01em] group-hover:underline group-hover:underline-offset-4 lg:pr-14 lg:text-[26px]">
        {titel}
        {ankerZusatz && <span className="sr-only"> {ankerZusatz}</span>}
      </span>
      <span className={cn("mt-1.5 text-[15px] leading-[22px] opacity-80 lg:text-[17px] lg:leading-[26px]", zeileAmHandy ? "block" : "hidden lg:block")}>
        {zeile}
      </span>
    </span>
    {logos.length > 0 && (
      /* Logos wie die App-Kacheln auf financemuslim.com: runde Quadrate, ohne Namen (SN2). */
      <span aria-hidden className="flex items-center gap-1.5 lg:gap-3">
        {logos.map((l) => (
          <span
            key={l.domain}
            title={l.name}
            className="block overflow-hidden rounded-[10px] bg-white lg:rounded-[14px] [&>span]:rounded-none [&>span]:bg-white lg:[&>span]:h-14 lg:[&>span]:w-14"
          >
            <AnbieterLogo name={l.name} domain={l.domain} />
          </span>
        ))}
      </span>
    )}
    <span
      aria-hidden
      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#13233A] text-white transition-colors group-hover:bg-primary lg:right-5 lg:top-5 lg:h-11 lg:w-11 dark:bg-primary"
    >
      <ArrowRight className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
    </span>
  </Link>
);

export default VergleichKarte;
