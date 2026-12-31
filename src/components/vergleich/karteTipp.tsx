import { useRef, type MouseEvent, type PointerEvent } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Ganze Depot-Karte öffnet die Produktdetails (Website-Plan c1-depot-karte, Elias 31.12.2026: „Alle 17 Entwürfe bauen“).
 * Gemessen bis 31.12.2026: In 20 % der Sitzungen im Depot-Vergleich tippt jemand auf eine Karte und nichts passiert.
 *
 * Der Tipp auf die Fläche ist nur ein kürzerer Weg. Das Bedienelement für Tastatur und Vorleseprogramm bleibt der Knopf „Produktdetails“ (`DetailsFuss`).
 */

/** Alles, was selbst auf einen Tipp reagiert, dazu die offenen Details: Dort wird gelesen und kopiert, ein Tipp klappt sie nie zu. */
const EIGENER_TIPP = "a, button, input, select, textarea, label, summary, [role='button'], [data-karten-details]";
/** Mehr Weg als ein ruhiger Finger: Wischen, Scrollen oder Text markieren. */
const WEG_PX = 10;

export const useKartenTipp = (umschalten: () => void) => {
  const start = useRef<{ x: number; y: number; scroll: number } | null>(null);
  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      start.current = { x: e.clientX, y: e.clientY, scroll: window.scrollY };
    },
    onClick: (e: MouseEvent<HTMLElement>) => {
      const s = start.current;
      start.current = null;
      const ziel = e.target as Element;
      // React reicht auch Tipps aus einem Hinweisfenster (Portal) hierher durch, das gar nicht in der Karte liegt.
      if (!e.currentTarget.contains(ziel) || ziel.closest(EIGENER_TIPP)) return;
      if (e.detail > 1 || window.getSelection()?.toString()) return;
      if (s && (Math.abs(e.clientX - s.x) > WEG_PX || Math.abs(e.clientY - s.y) > WEG_PX || Math.abs(window.scrollY - s.scroll) > WEG_PX)) return;
      umschalten();
    },
  };
};

/** „Produktdetails“ als Fuß der Karte über die ganze Breite. `className` trägt die Außenabstände, die das Polster der Karte ausgleichen. */
export const DetailsFuss = ({
  offen,
  umschalten,
  detailsId,
  className = "",
}: {
  offen: boolean;
  umschalten: () => void;
  detailsId: string;
  className?: string;
}) => (
  <button
    type="button"
    onClick={umschalten}
    aria-expanded={offen}
    aria-controls={offen ? detailsId : undefined}
    className={`flex min-h-[52px] items-center justify-center gap-1 border-t text-[15px] font-bold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${className}`}
  >
    Produktdetails
    {/* Die Drehung sitzt am Rahmen: `svg.lucide` (index.css) setzt am Zeichen selbst ein eigenes `transform` und schlägt `rotate-180`. */}
    <span className={`inline-flex transition-transform motion-reduce:transition-none ${offen ? "rotate-180" : ""}`} aria-hidden>
      <ChevronDown className="h-4 w-4" />
    </span>
  </button>
);
