import { useId, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import AnbieterLogo from "@/components/AnbieterLogo";
import { WERBE_FUSSNOTE } from "@/components/anlage/KaufbarListe";
import { zinsWort, type KaufTabelle as KaufDaten, type ZinsStand } from "@/data/anlageKaufTabelle";

/**
 * Kauf- und Sparplan-Tabelle je Anbieter (SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.3 Punkt 2).
 * Ersetzt die Chip-Liste „Kaufbar bei“ im Abschnitt Kaufen der Anlage-Seite, die Anbieter sind dieselben (anlagenKaufbar.ts).
 * Der Knopf „Depot eröffnen“ steht in jeder Zeile mit Partnerlink und ist die einzige ausgefüllte Fläche der Tabelle (Memory
 * conversion-seite-ein-knopf-ganz-weiss). Ohne Partnerlink steht dort ein Satz statt eines toten Knopfes, wie in den Vergleichen.
 * Handy: jede Zeile eine Karte, die Spaltennamen stehen vor dem Wert (data-label). Ein Aufbau für beide Breiten, damit der Text nur einmal im HTML steht.
 *
 * SEO93 (Elias 01.12.: „Zeigt nur die ersten an.“, raw/2026-12-01-elias-seo93-01-anlageseiten-gut-ahrefs-alle-erlaubnisse-nur-erste.md):
 * Sichtbar sind die ersten `SICHTBAR` Zeilen in der Reihenfolge von anlageKaufTabelle.ts (Partner nach Platz im Depot-Vergleich).
 * Die übrigen Zeilen stehen weiter im HTML (vorgerendert, für Google), nur zugeklappt (`hidden`), bis der Knopf „Alle N Anbieter zeigen“
 * sie aufklappt. Der Knopf verschwindet danach, die Seite scrollt nicht von selbst.
 */
export const SICHTBAR = 5;

const punkt: Record<ZinsStand, string> = {
  gut: "bg-success",
  teils: "bg-warning",
  schlecht: "bg-destructive",
  offen: "bg-muted-foreground/40",
};

const Zelle = ({ label, children, klasse = "" }: { label: string; children: ReactNode; klasse?: string }) => (
  <td
    data-label={label}
    className={`flex items-baseline justify-between gap-4 px-0 py-1 text-[15px] text-foreground before:text-[13px] before:text-muted-foreground before:content-[attr(data-label)] md:table-cell md:px-3 md:py-4 md:align-middle md:before:content-none ${klasse}`}
  >
    <span className="text-right md:text-left">{children}</span>
  </td>
);

const KaufTabelle = ({ daten }: { daten: KaufDaten }) => {
  const [alle, setAlle] = useState(false);
  const tabellenId = useId();
  const zugeklappt = !alle && daten.zeilen.length > SICHTBAR;
  const hatLink = daten.zeilen.some((z) => z.link);
  const hatHaken = daten.mitSparplan && daten.zeilen.some((z) => z.sparplanBelegt);
  return (
    <div>
      {daten.zeilen.length > 0 && (
      <table id={tabellenId} className="w-full border-collapse text-left" data-testid="kauf-tabelle">
        <thead className="hidden md:table-header-group">
          <tr className="text-[13px] text-muted-foreground">
            <th scope="col" className="pb-2 pr-3 font-semibold">Anbieter</th>
            {daten.mitKauf && <th scope="col" className="px-3 pb-2 font-semibold">Kauf pro Order</th>}
            {daten.mitSparplan && <th scope="col" className="px-3 pb-2 font-semibold">Sparplan pro Ausführung</th>}
            <th scope="col" className="px-3 pb-2 font-semibold">Ohne Zinsen nutzbar</th>
            <th scope="col" className="pb-2 pl-3 font-semibold"><span className="sr-only">Zum Anbieter</span></th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {daten.zeilen.map((z, i) => (
            <tr
              key={z.anbieter}
              hidden={zugeklappt && i >= SICHTBAR}
              className={`mb-3 rounded-lg border border-border bg-card p-4 md:mb-0 md:rounded-none md:border-0 md:border-t md:bg-transparent md:p-0 ${
                // Die Klasse block/table-row würde das hidden-Attribut überstimmen, darum zugeklappt ausdrücklich „hidden“.
                zugeklappt && i >= SICHTBAR ? "hidden" : "block md:table-row"
              }`}
            >
              <td className="flex items-center gap-3 pb-2 md:table-cell md:py-4 md:pb-4 md:pr-3 md:align-middle">
                <span className="flex items-center gap-3">
                  <AnbieterLogo name={z.anbieter} domain={z.domain} klein />
                  <span className="min-w-0">
                    <span className="block text-[16px] font-semibold text-foreground">{z.anbieter}</span>
                    {z.produkt && <span className="block text-[13px] text-muted-foreground">{z.produkt}</span>}
                    {z.hinweis && <span className="block text-[13px] text-muted-foreground">{z.hinweis}</span>}
                  </span>
                </span>
              </td>
              {daten.mitKauf && <Zelle label="Kauf pro Order">{z.kauf ?? "–"}</Zelle>}
              {daten.mitSparplan && (
                <Zelle label="Sparplan pro Ausführung">
                  <span className="inline-flex items-center gap-1">
                    {z.sparplanBelegt && (
                      <>
                        <Check className="h-4 w-4 shrink-0 text-success" aria-hidden />
                        <span className="sr-only">Sparplan auf diese Anlage, im Portal belegt: </span>
                      </>
                    )}
                    {z.sparplan ?? "–"}
                  </span>
                </Zelle>
              )}
              <Zelle label="Ohne Zinsen nutzbar">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${punkt[z.zinsen]}`} aria-hidden />
                  {zinsWort[z.zinsen]}
                </span>
              </Zelle>
              <td className="block pt-3 md:table-cell md:py-4 md:pl-3 md:pt-4 md:align-middle">
                {z.link ? (
                  <Link
                    to={z.link}
                    rel="sponsored nofollow"
                    className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-primary px-4 text-center text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover md:min-w-[170px]"
                  >
                    Depot eröffnen*
                  </Link>
                ) : z.zinsen === "schlecht" ? (
                  <span className="block text-[13px] text-destructive md:text-center">kein Link, wir empfehlen das nicht</span>
                ) : (
                  <span className="block text-[13px] text-muted-foreground md:text-center">Beim Anbieter direkt abschließbar</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      )}
      {zugeklappt && (
        <button
          type="button"
          aria-expanded={false}
          aria-controls={tabellenId}
          onClick={() => setAlle(true)}
          className="mt-1 flex min-h-[48px] w-full items-center justify-center rounded-lg border border-border bg-background px-4 text-[15px] font-semibold text-foreground transition-colors hover:bg-muted md:mt-3 md:w-auto md:px-8"
        >
          Alle {daten.zeilen.length} Anbieter zeigen
        </button>
      )}
      {hatLink && <p className="mt-3 text-[13px] text-muted-foreground">{WERBE_FUSSNOTE}</p>}
      {hatHaken && (
        <p className="mt-2 text-[13px] text-muted-foreground">
          Haken: Ein Portal nennt den Sparplan auf diese Anlage bei diesem Anbieter.
        </p>
      )}
      {daten.nichtImAngebot.length > 0 && (
        <p className="mt-3 text-[14px] text-muted-foreground">Nicht im Angebot: {daten.nichtImAngebot.join(", ")}.</p>
      )}
      <p className="mt-3 text-[13px] text-muted-foreground">Stand {daten.stand}.</p>
    </div>
  );
};

export default KaufTabelle;
