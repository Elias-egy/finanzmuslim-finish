import { useRef, useState, type ReactNode } from "react";
import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import GiroKnopfHinweis from "@/components/GiroKnopfHinweis";
import { besucherLandJetzt } from "@/lib/besucherLand";
import type { EigeneBankVergleich } from "@/data/eigeneBankVergleich";

/**
 * „Bei welcher Bank bist du gerade?“ (Entwurf a2, 31.12.2026; Elias: „Ist richtig geil gemacht“). Steht unter der Karte der Nummer 1 und
 * startet geschlossen. Ein Tipp zeigt die eigene Bank neben der norisbank, die Werte kommen aus dem Selbsttest (`eigeneBankVergleich.ts`)
 * und laden erst beim Tippen. Direkt über dem Knopf steht die grüne Meldung zum Tagesgeld (Regel RN21), „andere“ führt sofort in den Selbsttest. Aus Österreich und der Schweiz ausgeblendet wie die übrigen Hinweise zur norisbank.
 */
export const EIGENE_BANKEN = [
  { id: "grp-sparkasse", name: "Sparkasse" },
  { id: "ing", name: "ING" },
] as const;

const lade = () => import("@/data/eigeneBankVergleich");
const lautlosLaden = () => void lade().catch(() => undefined);

const CHIP = "flex h-12 items-center justify-center rounded-lg px-1 text-[15px] font-bold transition-colors";

const Wert = ({ zelle }: { zelle: { text: string; ja?: boolean; nein?: boolean } }) => (
  <span className="flex flex-col items-center gap-1">
    {zelle.ja && <Check className="h-5 w-5 text-gain" strokeWidth={3} aria-hidden />}
    {zelle.nein && <X className="h-5 w-5 text-loss" strokeWidth={3} aria-hidden />}
    <span>{zelle.text}</span>
  </span>
);

const EigeneBank = ({ knopf, hinweis, zumSelbsttest, onSelbsttest, onBank }: { knopf: ReactNode; hinweis: string; zumSelbsttest: string; onSelbsttest?: () => void; onBank?: (name: string) => void }) => {
  const [offen, setOffen] = useState<string | null>(null);
  const [vergleich, setVergleich] = useState<EigeneBankVergleich | null>(null);
  const zuletzt = useRef<string | null>(null);
  if (besucherLandJetzt() !== "de") return null;

  const waehle = async (id: string) => {
    zuletzt.current = id;
    setOffen(id);
    setVergleich(null);
    try {
      const { eigeneBankVergleich } = await lade();
      // Wer schnell umwählt, sieht nie die Werte der ersten Bank.
      if (zuletzt.current === id) setVergleich(eigeneBankVergleich(id));
    } catch {
      /* Ohne Netz bleibt der Knopf zur norisbank stehen, nur die Tabelle fehlt. */
    }
  };

  return (
    <section id="eigene-bank" className="mt-8 scroll-mt-[72px] md:scroll-mt-[84px]" data-eigene-bank>
      <h2 className="text-[22px] font-extrabold leading-[1.2] tracking-tight text-foreground">Bei welcher Bank bist du gerade?</h2>
      <div className="mt-3.5 grid grid-cols-3 gap-2" onPointerEnter={lautlosLaden} onTouchStart={lautlosLaden} onFocus={lautlosLaden}>
        {EIGENE_BANKEN.map((b) => (
          <button
            key={b.id}
            type="button"
            aria-pressed={offen === b.id}
            data-eigene-bank-wahl={b.id}
            onClick={() => {
              onBank?.(b.name);
              void waehle(b.id);
            }}
            className={`${CHIP} ${offen === b.id ? "border-2 border-primary bg-accent text-primary" : "border border-border bg-background text-foreground hover:bg-accent"}`}
          >
            {b.name}
          </button>
        ))}
        <Link to={zumSelbsttest} onClick={onSelbsttest} data-eigene-bank-wahl="andere" className={`${CHIP} border border-border bg-background text-foreground hover:bg-accent`}>
          andere
        </Link>
      </div>
      {offen && (
        <div className="mt-4" data-eigene-bank-ergebnis={offen}>
          {vergleich && (
            <>
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <table className="w-full table-fixed border-collapse">
                  <colgroup>
                    <col className="w-[36%]" />
                    <col className="w-[32%]" />
                    <col className="w-[32%]" />
                  </colgroup>
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col"><span className="sr-only">Merkmal</span></th>
                      {[vergleich.name, vergleich.empfehlung].map((n) => (
                        <th key={n} scope="col" className="px-1 py-3 text-center text-[14px] font-extrabold leading-tight text-foreground">{n}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="[&>tr]:border-b [&>tr]:border-border [&>tr:nth-child(even)]:bg-accent/40 last:[&>tr]:border-0">
                    {vergleich.zeilen.map((z) => (
                      <tr key={z.label}>
                        <th scope="row" className="py-3 pl-3 pr-1 text-left text-[14px] font-semibold leading-tight text-foreground">{z.label}</th>
                        {[z.links, z.rechts].map((zelle, i) => (
                          <td key={i} className="px-1.5 py-3 text-center align-middle text-[15px] leading-tight text-foreground">
                            <Wert zelle={zelle} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {vergleich.beide && <p className="mt-3 text-center text-[15px] font-semibold leading-snug text-foreground">{vergleich.beide}</p>}
            </>
          )}
          <GiroKnopfHinweis anbieter={hinweis} className="mt-4" />
          <div className="mt-4" data-eigene-bank-knopf>{knopf}</div>
        </div>
      )}
    </section>
  );
};

export default EigeneBank;
