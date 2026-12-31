import { Link, useLocation } from "react-router-dom";
import { Flagge } from "@/components/land/Flagge";
import { FREEBIE_LAND, landHatFreigegebenesSchlank } from "@/data/land/freigabe";
import { LAENDER, LAND_LISTE, istRobotImBrowser, landPfad, landWechselAbfrage, merkeLand, ohneLandPraefix, type Land } from "@/lib/land";
import { ereignis } from "@/lib/messung";
import { useLand } from "@/lib/useLand";

/** Freebies ohne eigene Fassung im gewählten Land führen auf den passenden Vergleich statt auf eine 404 (LGC 13, 31.12.2026: Konto und Depot, Schweiz). */
const FREEBIE_VERGLEICH: Readonly<Record<string, string>> = {
  "/vorlagen/girokonto-bonus": "/vergleich/girokonto",
  "/vorlagen/broker-vergleich": "/vergleich/depot",
};
const zielPfad = (pathname: string, land: Land): { pfad: string; ersatz: boolean } => {
  const grund = ohneLandPraefix(pathname).replace(/\/+$/, "");
  const vergleich = FREEBIE_VERGLEICH[grund];
  return vergleich && land !== "de" && !FREEBIE_LAND[land].includes(grund) ? { pfad: landPfad(vergleich, land), ersatz: true } : { pfad: landPfad(pathname, land), ersatz: false };
};

/**
 * Länder, die die Wahl zeigt: Deutschland immer, ein anderes Land erst, wenn mindestens einer seiner Vergleiche öffentlich
 * ist (Prüfung DACH1 M-3: die Schweiz bleibt bis dahin verborgen, Daten und Seiten bleiben für später). Liest die schlanke Freigabe
 * (`freigabe.ts`, gleich `landHatFreigegebenes` laut `freigabe.test.ts`), damit die Wahl auf den Freebies (VG26) die Länderlisten nicht mitlädt.
 */
export const sichtbareLaender = (): Land[] => LAND_LISTE.filter((land) => landHatFreigegebenesSchlank(land));

/**
 * Länderwahl oben auf den Vergleichsseiten (DACH1, Elias 23.11.2026: „eine Österreich-Flagge oder Deutschland-Flagge
 * oben“). Drei Einträge mit Flagge und Kürzel, der aktuelle ist hervorgehoben. Jeder Eintrag ist ein echter Link auf die
 * Adresse der Länderversion (Crawler folgen ihm), der Klick merkt die Wahl im Cookie `fm_land`.
 *
 * Aussehen wie die übrige Seite: weißer Grund, feine Kante, Blau nur für die Wahl.
 */
export const LandWahl = ({ className = "", aufBlau = false }: { className?: string; /** SN2: weiße Pillen auf dem blauen ersten Schirm der Übersicht, mit Namen. */ aufBlau?: boolean }) => {
  const aktuell = useLand();
  const { pathname, search } = useLocation();
  /* Prerender und Crawler sehen die Adresse ohne `?land=de` (SEO106), Besucher mit (die stille Erkennung respektiert sie). */
  const roboter = istRobotImBrowser();

  return (
    <nav aria-label="Land wählen" className={className}>
      <ul
        className={
          aufBlau
            ? "flex flex-wrap items-center gap-1.5 lg:gap-2"
            : "-my-2 inline-flex items-center gap-0.5 rounded-lg border border-border bg-card p-0.5 md:my-0 md:gap-1 md:p-1"
        }
      >
        {sichtbareLaender().map((land: Land) => {
          const aktiv = land === aktuell;
          const ziel = zielPfad(pathname, land);
          const name = ziel.ersatz ? `${LAENDER[land].name}, zum Vergleich` : LAENDER[land].name;
          return (
            <li key={land}>
              <Link
                to={`${ziel.pfad}${landWechselAbfrage(search, land, roboter)}`}
                /* replace: Die Zurück-Taste führt dorthin, wo der Besucher vor der Seite war, nie auf die eben abgewählte
                   Fassung, die ihn mit der gemerkten Wahl gleich wieder umstellen würde. Vom Vergleich kommt man zum Freebie zurück. */
                replace={!ziel.ersatz}
                onClick={() => {
                  merkeLand(land);
                  ereignis("land_wechsel", { von: aktuell, nach: land, stelle: "wahl" });
                }}
                aria-current={aktiv ? "true" : undefined}
                aria-label={name}
                title={name}
                className={
                  aufBlau
                    ? `inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 text-[15px] font-semibold transition-colors ${
                        aktiv ? "bg-white text-primary" : "bg-white/15 text-white hover:bg-white/25"
                      }`
                    : `inline-flex min-h-[36px] items-center gap-2 rounded-md px-2.5 text-[14px] font-semibold transition-colors md:min-h-[34px] md:px-3 ${
                        aktiv ? "bg-accent text-primary" : "text-foreground hover:bg-muted"
                      }`
                }
              >
                <Flagge land={land} />
                {aufBlau ? (
                  <>
                    <span className="min-[400px]:hidden">{LAENDER[land].kurz}</span>
                    <span className="hidden min-[400px]:inline">{LAENDER[land].name}</span>
                  </>
                ) : (
                  <span className="hidden sm:inline">{LAENDER[land].kurz}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
