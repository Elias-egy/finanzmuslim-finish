import { RenditeWert } from "@/components/Rendite";
import { EINSATZ, wertentwicklungFuer } from "@/lib/wertentwicklung";
import type { Kurs } from "@/lib/kurse";

const euro = (n: number) => `${n.toLocaleString("de-DE")} €`;

/**
 * Tabelle „Wertentwicklung“ mit 1, 3 und 5 Jahren (SEO92, Plan 3.3 Punkt 5). Ohne jeden Wert steht gar nichts da, nie eine leere Tabelle.
 */
const Wertentwicklung = ({ kurs, stand }: { kurs: Kurs | undefined; stand: string }) => {
  const zeilen = wertentwicklungFuer(kurs);
  if (zeilen.every((z) => z.prozent === null)) return null;
  return (
    <div data-testid="wertentwicklung">
      <h3 className="text-[18px] font-bold text-foreground md:text-[20px]">Wertentwicklung</h3>
      <table className="mt-3 w-full max-w-xl border-collapse text-left">
        <thead>
          <tr className="text-[13px] text-muted-foreground">
            <th scope="col" className="pb-2 pr-3 font-semibold">Zeitraum</th>
            <th scope="col" className="pb-2 pr-3 font-semibold">Kurs</th>
            <th scope="col" className="pb-2 font-semibold">Aus {euro(EINSATZ)} wurden</th>
          </tr>
        </thead>
        <tbody>
          {zeilen.map((z) => (
            <tr key={z.key} className="border-t border-border">
              <th scope="row" className="py-3 pr-3 text-[15px] font-semibold text-foreground">{z.label}</th>
              <td className="py-3 pr-3"><RenditeWert wert={z.prozent} /></td>
              <td className="py-3 text-[17px] font-bold text-foreground">{z.aus === null ? "–" : euro(z.aus)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-[13px] text-muted-foreground">
        Kursveränderung in Euro bis {stand}. Vergangene Renditen sagen nichts über die Zukunft.
      </p>
    </div>
  );
};

export default Wertentwicklung;
