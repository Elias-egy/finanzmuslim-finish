import type { VergleichsSpalte } from "./vergleichTypen";

/**
 * „Weitere Tarife“ eines Hauses (Elias VG21-03, 02.12.2026, Geschäftskonto: ein Platz je Haus, `src/lib/hausGruppen.ts`): ein Tarif, der nicht der beste
 * seines Hauses ist, hat keinen eigenen Platz, sondern steht aufklappbar am Platz des Hauses, mit dem Preis je Tarif (Kontoführung im Monat).
 * In der Tabelle eine Zelle, am Handy ein Block in der Karte. Ohne weitere Tarife steht nichts (Karte) oder ein Strich (Tabelle).
 */
export const WeitereTarife = ({ spalte, karte = false }: { spalte: VergleichsSpalte; karte?: boolean }) => {
  const liste = spalte.weitere ?? [];
  if (liste.length === 0) return karte ? null : <span className="text-muted-foreground">–</span>;
  return (
    <details className={`group w-full text-left ${karte ? "mt-3 rounded-lg border border-border bg-card px-3" : ""}`} data-weitere-tarife>
      <summary className="flex min-h-[40px] cursor-pointer list-none items-center justify-between gap-2 text-[14px] font-medium text-primary [&::-webkit-details-marker]:hidden">
        <span>
          {liste.length} weitere {liste.length === 1 ? "Tarif" : "Tarife"}
        </span>
        <span className="text-[12px] transition-transform group-open:rotate-180" aria-hidden>
          ▾
        </span>
      </summary>
      <ul className="space-y-1.5 pb-2 text-[13px] leading-snug text-foreground">
        {liste.map((w) => (
          <li key={w.id} className="flex flex-col">
            <span className="font-semibold">{w.produkt}</span>
            {w.preis && <span className="text-muted-foreground">{w.preis}</span>}
          </li>
        ))}
      </ul>
    </details>
  );
};

export default WeitereTarife;
