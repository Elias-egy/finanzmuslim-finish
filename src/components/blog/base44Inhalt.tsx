import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Inhaltsverzeichnis wie Base44, als eigene Datei im Release.
 *
 * Quelle: fm-seo97-muster, Zweig seo99-muster, Commit d786d67, `src/components/blog/bestenlisteBase44.tsx` Z. 357 bis 451
 * (`InhaltEintrag`, `useAktiv`, `Base44Inhalt`) und die Konstanten `LINIE`, `KARTE` Z. 20 bis 22. Der Code ist wortgleich übernommen.
 * Beim Zusammenführen mit dem Blog-Zweig soll `bestenlisteBase44.tsx` `Base44Inhalt` und `InhaltEintrag` von hier importieren.
 *
 * Nur drei kleine Ergänzungen, alle optional (ohne sie verhält sich der Baustein wie im Blog):
 * - `onWahl`: wird bei jedem Klick auf einen Eintrag aufgerufen (der Handy-Knopf der Vergleichs-Ratgeber schließt damit sein Fenster).
 * - `fenster`: ohne eigene Karte (Rand, Grund, Innenabstand), ohne Kleben und ohne aside; für das schwebende Handy-Fenster, das selbst die Karte ist.
 * - `className`: zusätzliche Klassen am aside (im Raster der Vergleichsseiten `hidden xl:block self-start`, weil ein Rasterfeld sonst
 *   über die ganze Zeile gestreckt ist und nichts zum Kleben hat).
 */

const KARTE = "bg-[hsl(var(--blog-karte))]";
const LINIE = "border-[hsl(var(--blog-linie))]";

export type InhaltEintrag = { id: string; titel: string; tief?: boolean };

/** Die letzte Überschrift, deren Oberkante über 40 % der Fensterhöhe liegt (wie bei Base44: der Streifen bei 20 bis 30 %). */
const useAktiv = (ids: string[]) => {
  const [aktiv, setAktiv] = useState<string | null>(null);
  useEffect(() => {
    let raf = 0;
    const messen = () => {
      raf = 0;
      const linie = window.innerHeight * 0.4;
      let treffer: string | null = null;
      let hoechste = -Infinity;
      for (const id of ids) {
        const oben = document.getElementById(id)?.getBoundingClientRect().top;
        if (oben !== undefined && oben <= linie && oben > hoechste) {
          hoechste = oben;
          treffer = id;
        }
      }
      setAktiv(treffer);
    };
    const plan = () => {
      if (!raf) raf = window.requestAnimationFrame(messen);
    };
    messen();
    window.addEventListener("scroll", plan, { passive: true });
    window.addEventListener("resize", plan);
    return () => {
      window.removeEventListener("scroll", plan);
      window.removeEventListener("resize", plan);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [ids]);
  return aktiv;
};

/**
 * Inhaltsverzeichnis wie Base44 (Foto base44-best-einstieg-1440), Runde 2 (Elias SEO100-06: „viel zu klein … mach es einfach genauso
 * lang“): weiße Karte, „Inhalt“ klein, vor jedem Eintrag ein kurzer Strich, die aktuelle Stelle trägt einen längeren Gold-Strich und
 * dunkle Schrift, alle H2 und die H3 der Einträge stehen drin (H3 eingerückt), Schrift 16/20. Das Verzeichnis wird nie abgeschnitten
 * und darf länger als das Fenster sein: Es klebt (sticky) nur, solange es ganz ins Fenster passt, sonst scrollt es mit dem Text.
 * Keine Karte darunter. Am Handy fehlt die Spalte ganz (Base44 auch). Gehört in `inhalt` von `Base44Seite`.
 */
export const Base44Inhalt = ({
  eintraege,
  onWahl,
  fenster = false,
  immerKleben = false,
  className,
}: {
  eintraege: InhaltEintrag[];
  onWahl?: () => void;
  fenster?: boolean;
  /** VG23: klebt immer; ist die Karte höher als das Fenster, scrollt sie in sich und hält die aktive Zeile im Blick. */
  immerKleben?: boolean;
  className?: string;
}) => {
  const ids = useMemo(() => eintraege.map((e) => e.id), [eintraege]);
  const aktiv = useAktiv(ids);
  const seite = useRef<HTMLElement>(null);
  const [passt, setPasst] = useState(true);
  useEffect(() => {
    if (fenster) return;
    const messen = () => {
      const kasten = seite.current?.querySelector<HTMLElement>('[data-vorlage="toc-kasten"]');
      if (!kasten) return;
      setPasst(kasten.offsetHeight + 100 + 16 <= window.innerHeight);
    };
    messen();
    window.addEventListener("resize", messen);
    return () => window.removeEventListener("resize", messen);
  }, [eintraege, fenster]);

  useEffect(() => {
    if (!immerKleben || !aktiv) return;
    const kasten = seite.current?.querySelector<HTMLElement>('[data-vorlage="toc-kasten"]');
    const zeile = kasten?.querySelector<HTMLElement>(`a[href="#${CSS.escape(aktiv)}"]`);
    if (!kasten || !zeile || kasten.scrollHeight <= kasten.clientHeight) return;
    const oben = zeile.offsetTop - kasten.clientHeight / 2 + zeile.offsetHeight / 2;
    kasten.scrollTo({ top: Math.max(0, oben), behavior: "smooth" });
  }, [aktiv, immerKleben]);

  const inhalt = (
    <>
      <p className="mb-4 text-[14px] leading-5 text-foreground/70">Inhalt</p>
      <ol>
        {eintraege.map((e) => {
          const an = aktiv === e.id;
          return (
            <li key={e.id} className={cn(e.tief && "pl-[34px]")}>
              <a
                href={`#${e.id}`}
                onClick={onWahl}
                aria-current={an ? "location" : undefined}
                className={cn("flex items-start gap-3 py-2 text-[16px] leading-5 transition-colors", an ? "text-foreground" : "text-foreground/60 hover:text-foreground")}
              >
                <span
                  aria-hidden
                  className={cn(
                    "mt-[9px] h-[2px] shrink-0 transition-[width,background-color] duration-200 motion-reduce:transition-none",
                    an ? "w-[22px] bg-[hsl(var(--blog-akzent))]" : "w-[14px] bg-foreground/30",
                  )}
                />
                <span className="min-w-0">{e.titel}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </>
  );

  if (fenster) return <div data-vorlage="inhalt-fenster">{inhalt}</div>;

  return (
    <aside ref={seite} aria-label="Inhaltsverzeichnis" data-vorlage="inhalt" className={cn((passt || immerKleben) && "sticky top-[100px]", className)}>
      <div
        className={cn(
          "rounded-[16px] border p-7",
          immerKleben && "relative max-h-[calc(100vh-116px)] overflow-y-auto overscroll-contain",
          LINIE,
          KARTE,
        )}
        data-vorlage="toc-kasten"
      >
        {inhalt}
      </div>
    </aside>
  );
};
