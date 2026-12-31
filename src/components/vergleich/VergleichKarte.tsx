import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AnbieterLogo from "@/components/AnbieterLogo";
import type { KartenLogo } from "@/data/vergleichKarten";
import { cn } from "@/lib/utils";

/**
 * Eine Vergleichskarte im Cremeton, wie auf financemuslim.com (SN1), dieselbe auf Startseite und /vergleiche (SN2: ein Ton für
 * alle Flächen neben Blau und Weiß, „Dieses Beige ist gut, aber dann … auch das Beige“). Titel, ein Satz, drei Logos ohne Namen,
 * runder Pfeil oben rechts. Ohne Logos steht der Satz allein.
 *
 * SN3 (Prüfer SN2): Der Satz steht auch am Handy (14 px auf der Startseite). `gross` ist die Übersicht /vergleiche: am Handy eine
 * Spalte, Titel 22 px, Satz 16 px, wie die Karten auf financemuslim.com.
 */
/* Der Ton kommt aus `--fm-karte`, ohne Angabe das Beige. Probe 31.12.2026: die Startseite setzt mit ?f=hell das helle Blau der Marke (#EBF2FF),
   weil Elias am 27.12.2026 sagte: „dieses Beige … Das gehört nicht zu unserer Platte. Das kann raus“ (raw/2026-12-31-dot-chat-elias-roh.md, Nr. 028). */
export const CREME = "bg-[color:var(--fm-karte,#F1ECE6)] dark:bg-card";
export const TINTE = "text-[#13233A] dark:text-foreground";

/**
 * Eigene Kachelzeichen, wo das Logo von Logo.dev als Kachel nicht trägt (Prüfer SN2): S Broker zeigt sonst den abgeschnittenen Schriftzug,
 * Consorsbank den Zusatz „by BNP Paribas“. Beide aus den Logo-Dateien in public/logos geschnitten, nichts nachgezeichnet.
 */
const KACHEL_ZEICHEN: Record<string, string> = {
  "sbroker.de": "/logos/kachel/sbroker.de.svg",
  "consorsbank.de": "/logos/kachel/consorsbank.de.svg",
};

type Props = {
  titel: string;
  zeile: string;
  to: string;
  logos?: readonly KartenLogo[];
  ankerZusatz?: string;
  /** Übersicht /vergleiche: größer, am Handy eine Spalte. */
  gross?: boolean;
  /** Fokusring weiß auf blauem Grund (Startseite), sonst blau. */
  aufBlau?: boolean;
  /** Startseite: nur Titel und Logos (SN3-03, Elias 23.12.2026: „Ich würde dieses Untertext weglassen … Das kriegt man ja, wenn man raufklickt“). */
  ohneZeile?: boolean;
  /**
   * SN4d (Elias SN4c-02, 23.12.2026: „Handy sieht richtig, richtig schlecht aus … du wirst hier richtig ja überfordert“): am Handy (unter
   * 640 px) eine ruhige Zeile wie die Vergleichsliste von Finanzfluss am Handy: Titel links, drei Logos, Pfeil ohne dunklen Kreis.
   * Ab 640 px bleibt die Karte, wie sie ist.
   */
  zeileHandy?: boolean;
  /** SN4f: zusätzliche Klassen, etwa eine Karte nur am Handy ausblenden. */
  className?: string;
};

/* SN4-01 (Elias 23.12.2026: „logogs minimal kleiner“): eine Stufe kleiner, Startseite 36 / 48 px, Übersicht 40 / 48 px. */
export const Zeichen = ({ logo, gross, zeileHandy }: { logo: KartenLogo; gross: boolean; zeileHandy: boolean }) => {
  const kachel = KACHEL_ZEICHEN[logo.domain];
  const mass = cn(gross ? "h-10 w-10 lg:h-12 lg:w-12" : "h-9 w-9 lg:h-12 lg:w-12", zeileHandy && "max-sm:!h-8 max-sm:!w-8");
  return (
    <span
      title={logo.name}
      className={cn(
        "block overflow-hidden rounded-[9px] bg-white lg:rounded-[12px] [&>span]:rounded-none [&>span]:bg-white lg:[&>span]:h-12 lg:[&>span]:w-12",
        gross ? "[&>span]:h-10 [&>span]:w-10" : "[&>span]:h-9 [&>span]:w-9",
        zeileHandy && "max-sm:rounded-[8px] max-sm:[&>span]:!h-8 max-sm:[&>span]:!w-8",
        kachel && mass,
      )}
    >
      {kachel ? (
        <img src={kachel} alt={`${logo.name} Logo`} width={48} height={48} loading="lazy" className="h-full w-full object-contain" />
      ) : (
        <AnbieterLogo name={logo.name} domain={logo.domain} />
      )}
    </span>
  );
};

export const VergleichKarte = ({
  titel,
  zeile,
  to,
  logos = [],
  ankerZusatz,
  gross = false,
  aufBlau = false,
  ohneZeile = false,
  zeileHandy = false,
  className,
}: Props) => (
  <Link
    to={to}
    className={cn(
      "group relative flex flex-col justify-between gap-4 rounded-[20px] p-4 transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none lg:min-h-[208px] lg:rounded-[28px] lg:p-6",
      /* SN4c-01: ohne Zeile auf der Übersicht keine leere Mitte, die Karte ist so hoch wie Titel und Logos. */
      gross ? cn("p-5", ohneZeile ? "min-h-[124px]" : "min-h-[156px]") : "min-h-[120px] kurz:min-h-[108px] kurz:gap-3 kurz:p-3.5",
      aufBlau ? "focus-visible:outline-white" : "focus-visible:outline-primary",
      zeileHandy && "max-sm:!min-h-[64px] max-sm:!flex-row max-sm:!items-center max-sm:!gap-3 max-sm:!rounded-[16px] max-sm:!py-3 max-sm:!pl-4 max-sm:!pr-3",
      CREME,
      TINTE,
      className,
    )}
  >
    <span className={cn("block", zeileHandy && "max-sm:min-w-0 max-sm:flex-1")}>
      <span
        className={cn(
          "block font-bold leading-[1.15] tracking-[-0.01em] group-hover:underline group-hover:underline-offset-4 lg:pr-14 lg:text-[26px]",
          gross ? "pr-12 text-[22px]" : "pr-11 text-[18px]",
          zeileHandy && "max-sm:!pr-0 max-sm:!text-[17px] max-sm:!leading-[1.2]",
        )}
      >
        {titel}
        {ankerZusatz && <span className="sr-only"> {ankerZusatz}</span>}
      </span>
      {!ohneZeile && (
        <span className={cn("mt-1.5 block opacity-80 lg:text-[17px] lg:leading-[26px]", gross ? "text-[16px] leading-[23px]" : "text-[14px] leading-[19px]")}>
          {zeile}
        </span>
      )}
    </span>
    {logos.length > 0 && (
      /* Logos wie die App-Kacheln auf financemuslim.com: runde Quadrate, ohne Namen (SN2). */
      <span aria-hidden className={cn("flex items-center gap-1.5 lg:gap-3", zeileHandy && "max-sm:shrink-0 max-sm:gap-1")}>
        {logos.map((l) => (
          <Zeichen key={l.domain} logo={l} gross={gross} zeileHandy={zeileHandy} />
        ))}
      </span>
    )}
    <span
      aria-hidden
      className={cn(
        "absolute flex items-center justify-center rounded-full bg-[#13233A] text-white transition-colors group-hover:bg-primary lg:right-5 lg:top-5 lg:h-11 lg:w-11 dark:bg-primary",
        gross ? "right-4 top-4 h-10 w-10" : "right-3 top-3 h-9 w-9",
        zeileHandy && "max-sm:!static max-sm:!h-6 max-sm:!w-6 max-sm:shrink-0 max-sm:!bg-transparent max-sm:!text-[#13233A] dark:max-sm:!text-foreground",
      )}
    >
      <ArrowRight className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
    </span>
  </Link>
);

export default VergleichKarte;
