import Aufruf from "@/components/Aufruf";
import { ArrowRight } from "lucide-react";
import AnbieterLogo from "@/components/AnbieterLogo";
import { logosFuer, type LogoAnbieter } from "@/lib/anbieterLogos";

type Props = {
  titel?: string;
  text?: string;
  knopf?: string;
  ziel?: string;
  /** Andere Logos als die Depots, etwa Girokonten bei Konto-Themen. */
  logos?: LogoAnbieter[];
  /** Wie viele Anbieter der Vergleich insgesamt prüft, für das „+ n“ hinter den Logos. */
  gesamt?: number;
  className?: string;
  id?: string;
};

/**
 * Der Haupt-Aufruf unter Rechnern und in Beiträgen (Elias, 21.09.2026):
 * „Finde, was zu dir passt“ statt eines einzelnen Anbieters. Farbe kommt von den
 * echten Logos und einem leisen Verlauf, der Knopf bleibt im Signalblau der Marke.
 */
export const FindeDeinAngebot = ({
  titel = "Finde, was zu dir passt",
  text = "Beantworte ein paar einfache Fragen. Du siehst, welches Depot ohne Zinsen zu dir passt.",
  // SEO106 (Linkplan): der Grundknopf führt zum Selbsttest und heißt so (ENDSYSTEM R1.48, Elias vg24-01), nicht „Jetzt herausfinden“.
  knopf = "Selbsttest starten",
  ziel = "/check?quelle=quiz",
  logos,
  gesamt,
  className = "",
  id,
}: Props) => {
  const depot = logos ? null : logosFuer("Depot");
  const alle = logos ?? depot!.logos;
  const sichtbar = alle.slice(0, 6);
  const rest = (gesamt ?? depot?.gesamt ?? alle.length) - sichtbar.length;

  return (
    <aside
      id={id}
      className={`relative overflow-hidden rounded-lg border border-border bg-card p-5 md:p-7 ${className}`}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="min-w-0">
          <div className="flex items-center">
            <div className="flex -space-x-2.5">
              {sichtbar.map((a) => (
                <span key={a.name} className="rounded-full bg-white p-[3px] ring-1 ring-black/5">
                  <AnbieterLogo name={a.name} domain={a.domain} />
                </span>
              ))}
            </div>
            {rest > 0 && (
              <span className="ml-3 whitespace-nowrap rounded bg-card px-2.5 py-1 text-[13px] font-bold text-foreground ring-1 ring-black/5">
                + {rest}
              </span>
            )}
          </div>
          <h3 className="mt-4 text-[22px] font-extrabold leading-tight text-foreground md:text-[26px]">{titel}</h3>
          <p className="mt-1.5 max-w-[520px] text-[15px] leading-relaxed text-foreground/75 md:text-[16px]">{text}</p>
        </div>
        <Aufruf to={ziel} className="shrink-0">
          {knopf}
          <ArrowRight className="h-5 w-5" aria-hidden />
        </Aufruf>
      </div>
    </aside>
  );
};

export default FindeDeinAngebot;
