import { Link } from "react-router-dom";
import { NORIS_EIGNUNG } from "@/data/norisEignung";
import { besucherLandJetzt } from "@/lib/besucherLand";

/**
 * Für wen die norisbank ist, direkt am Knopf (LGB9, 29.12.2026). Texte und Belege: src/data/norisEignung.ts. `kurz` lässt die Unterlagen
 * und den Link weg (Ergebnis im Check: dort sind nur die zwei Links zum Anbieter gewollt, Elias RN15-01). `ph-no-capture`: Wer hier tippt, sagt etwas über seinen Beruf; das wird wie im Entwurf LGT4 nicht mitgezählt.
 * Aus Österreich und der Schweiz ausgeblendet wie GiroKnopfHinweis, der Knopf führt dort in den Vergleich des Landes.
 */
const NorisEignung = ({ kurz = false, className = "" }: { kurz?: boolean; className?: string }) => {
  if (besucherLandJetzt() !== "de") return null;
  return (
    <div className={`ph-no-capture text-left text-[15px] leading-snug text-foreground ${className}`} data-noris-eignung={kurz ? "kurz" : "voll"}>
      <p className="m-0 font-bold">{NORIS_EIGNUNG.titel}</p>
      {!kurz && <p className="m-0 mt-1">{NORIS_EIGNUNG.unterlagen}</p>}
      {!kurz && (
        <p className="m-0 mt-1">
          {NORIS_EIGNUNG.frage}{" "}
          <Link to={NORIS_EIGNUNG.ziel} className="font-semibold text-primary underline underline-offset-2">
            {NORIS_EIGNUNG.link}
          </Link>
        </p>
      )}
    </div>
  );
};

export default NorisEignung;
