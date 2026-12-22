import { cn } from "@/lib/utils";

/**
 * Das F-Zeichen von finanzmuslim (SN1, Elias 22.12.2026: „vielleicht oben da ein F anstatt Finanzmuslim“). Dieselbe Zeichnung wie das
 * App-Symbol und wie das F der englischen Seite Finance Muslim (financemuslim `src/components/layout/FMark.tsx`): Quadrat mit runden Ecken
 * (22 %), ein geometrisches F. Als SVG im Code, damit es nie von einer Datei oder Schrift abhängt.
 * `ton="hell"`: weißes Quadrat, blaues F (auf dem blauen Kopf). `ton="blau"`: blaues Quadrat, weißes F (auf Weiß).
 */
const F_PFAD = "M184 138H341V188H239V233H321V283H239V374H184Z";

export const FMark = ({ ton = "hell", className }: { ton?: "hell" | "blau"; className?: string }) => (
  <svg viewBox="0 0 512 512" aria-hidden focusable="false" className={cn("block shrink-0", className)} data-fmark={ton}>
    <rect width="512" height="512" rx="113" fill={ton === "hell" ? "#FFFFFF" : "#0057FA"} />
    <path d={F_PFAD} fill={ton === "hell" ? "#0057FA" : "#FFFFFF"} />
  </svg>
);

export default FMark;
