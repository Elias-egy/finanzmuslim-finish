import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import BlogKachel from "@/components/BlogKachel";

export type WissenKarte = {
  thema?: string;
  titel: string;
  to?: string;
  /** Ein Satz unter dem Titel (aus dem Register der Beiträge). */
  text?: string;
  /** Frisch veroeffentlicht: goldenes Etikett "Neu" (bis VG23-02 violett). */
  neu?: boolean;
  /** Schlichte Abschlusskarte ohne Motivbild. */
  schlicht?: boolean;
};

/**
 * Waagerechter Schieber fuer die Wissenskarten.
 * Handy: wischen, die naechste Karte ragt angeschnitten ins Bild.
 * Desktop: zusaetzlich Pfeile links/rechts.
 */
const WissenSlider = ({ karten }: { karten: WissenKarte[] }) => {
  const spur = useRef<HTMLDivElement>(null);

  const scrollen = (richtung: -1 | 1) =>
    spur.current?.scrollBy({ left: richtung * 340, behavior: "smooth" });

  return (
    <div className="relative">
      <div className="absolute -top-14 right-0 hidden gap-2 md:flex">
        <button
          type="button"
          aria-label="Zurück"
          onClick={() => scrollen(-1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-foreground"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Weiter"
          onClick={() => scrollen(1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-foreground"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>

      <div
        ref={spur}
        className="-mx-2 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-2 pb-6 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {karten.filter((k) => k.to).map((k) => {
          /* VG23-09: Karte im Stil der neuen Blog-Vorlage (Base44, fm-seo97-muster seo99-muster bestenlisteBase44.tsx): Titelbild oben
             bündig, darunter die Rubrik-Pille (warmes Grau --blog-marke, 3 px Ecken), Titel fett mit enger Laufweite in Figtree, dünne
             warme Linie (--blog-linie) als Rand. Gold nur am Etikett „Neu“. */
          const basis =
            "group relative flex w-[270px] shrink-0 snap-start flex-col overflow-hidden rounded-[6px] border border-[hsl(var(--blog-linie))] bg-[hsl(var(--blog-karte))] transition-[border-color,box-shadow] duration-200 hover:border-foreground/30 hover:shadow-[0_10px_30px_-18px_hsl(var(--foreground)/0.35)] sm:w-[300px]";

          if (k.schlicht) {
            return (
              <Link
                key={k.titel}
                to={k.to ?? "/blog"}
                className={`${basis} items-center justify-center gap-2 p-6 text-[18px] font-bold text-foreground`}
              >
                <span className="inline-flex items-center gap-2 group-hover:text-primary">
                  {k.titel}
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            );
          }

          return (
            <Link key={k.titel} to={k.to ?? "/blog"} className={basis}>
              <div className="relative border-b border-[hsl(var(--blog-linie))]">
                <BlogKachel />
                {k.neu && <span className="etikett-rund absolute right-3 top-3 z-10">Neu</span>}
              </div>
              <div className="flex flex-1 flex-col p-5">
                {k.thema && (
                  <p className="self-start rounded-[3px] bg-[hsl(var(--blog-marke))] px-2.5 py-1 text-[14px] leading-5 text-foreground">{k.thema}</p>
                )}
                <h3 className="mt-3 text-[20px] leading-[1.2] tracking-[-0.03em] text-foreground [text-wrap:balance] group-hover:text-primary">{k.titel}</h3>
                {k.text && <p className="mt-2 line-clamp-2 text-[15px] leading-[1.45] text-foreground/75">{k.text}</p>}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[15px] font-bold text-primary">
                  Beitrag lesen
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default WissenSlider;
