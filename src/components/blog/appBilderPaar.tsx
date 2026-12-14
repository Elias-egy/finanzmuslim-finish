import { cn } from "@/lib/utils";

export type AppBildPaar = { src: string; alt: string; breite: number; hoehe: number };

/**
 * Zwei App-Bilder nebeneinander (Hochformat, offizielle App-Store-Bilder oder Elias' eigene App-Bilder), damit der Leser sieht, wie die App aussieht
 * (Elias SEO112-01: „dass visuell die Leute sich fühlen, als wären sie drin“). Gleiche Ecken wie `Base44Foto`, kein Rahmen, keine Unterzeile.
 */
export const Base44AppBilder = ({ bilder, className }: { bilder: AppBildPaar[]; className?: string }) => (
  <figure className={cn("mb-6 mt-5 grid max-w-[560px] grid-cols-2 gap-4", className)} data-vorlage="app-bilder">
    {bilder.map((b) => (
      <img
        key={b.src}
        src={b.src}
        alt={b.alt}
        width={b.breite}
        height={b.hoehe}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-[16px]"
      />
    ))}
  </figure>
);
