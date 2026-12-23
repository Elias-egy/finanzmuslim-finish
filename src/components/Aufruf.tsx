import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/**
 * Aufruf zu einer eigenen Seite (Vergleich, Rechner, Guide, Blog). Seit VS5-05 (Elias 11.11.2026) rund wie
 * „Jetzt holen“ im OS-Block: „Ich weiß nicht, ob du alle so rund machen kannst“, „der blaue Runde … sah richtig
 * visuell gut aus“ (VS5-02). Zwei Arten: `haupt` blau gefüllt, `zweit` weiß mit Rand (für ruhige Knöpfe wie
 * „Alle Beiträge“). Knöpfe zu einem Anbieter (/weiter/, /out/) sind kein Aufruf und bleiben, wie sie sind.
 * `className` sitzt am äußeren Link (Abstand, Breite). `gross` ist der Hauptknopf eines ersten Schirms.
 */
const Aufruf = ({
  to,
  children,
  className,
  gross = false,
  fokus = false,
  nativ = false,
  art = "haupt",
}: {
  to: string;
  children: ReactNode;
  className?: string;
  gross?: boolean;
  /** Fokus-Knopf eines eigenen Abschnitts, an jeder Breite groß (SN4, Elias SN3-01: „Die Knöpfe können ein bisschen größer sein“). */
  fokus?: boolean;
  /** Ziel liegt außerhalb der React-Seiten (z. B. der OS-Entwurf unter /os-entwurf): normaler Link. */
  nativ?: boolean;
  art?: "haupt" | "zweit";
}) => {
  const innen = (
    <span
      className={cn(
        "flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[16px] font-bold transition-colors [&_svg]:shrink-0 [&_svg]:transition-transform group-hover:[&_svg]:translate-x-0.5 motion-reduce:[&_svg]:transition-none",
        // VG23-02 (Elias 03.12.2026: „die Call to Actions besser zu machen“): fett und mit einem leichten blauen Schatten, damit
        // der Hauptknopf auf Weiß und auf dem warmen Kasten als Fläche steht; ein Pfeil darin rückt beim Darüberfahren nach rechts.
        art === "haupt"
          ? "bg-primary text-white shadow-[0_6px_16px_rgb(0_87_250/.22)] group-hover:bg-[#1f6bff]"
          : "border border-border bg-card text-foreground group-hover:border-foreground",
        gross && "md:min-h-[52px] md:px-8 md:text-[17px]",
        fokus && "min-h-[56px] px-9 text-[18px]",
      )}
    >
      {children}
    </span>
  );
  const huelle = cn("group inline-block rounded-full", className);
  return nativ ? (
    <a href={to} className={huelle}>
      {innen}
    </a>
  ) : (
    <Link to={to} className={huelle}>
      {innen}
    </Link>
  );
};

export default Aufruf;
