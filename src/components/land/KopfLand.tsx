import { Link, useLocation } from "react-router-dom";
import { Flagge } from "@/components/land/Flagge";
import { LAENDER, landPfad, landWechselAbfrage, merkeLand } from "@/lib/land";
import { ereignis } from "@/lib/messung";
import { useBesucherLand } from "@/lib/useLand";

/**
 * Die Flagge im Kopf, nur für erkannte Österreicher (VG21, 01.12.2026, Elias VG20-03: „Nur erkannte Österreicher“). Sie
 * sagt: Diese Seite ist auf dein Land eingestellt. Wer falsch erkannt wurde, tippt einmal darauf, die Seite wechselt zu
 * Deutschland und merkt sich das (Cookie `fm_land`, `?land=de`). Für Deutsche und für Roboter rendert sie nichts, der Kopf
 * bleibt wie heute. Keine Länderwahl, keine Frage: ein Link.
 */
export const KopfLand = ({ className = "" }: { className?: string }) => {
  const land = useBesucherLand();
  const { pathname, search } = useLocation();
  if (land === "de") return null;
  const name = LAENDER[land].name;
  return (
    <Link
      to={`${landPfad(pathname, "de")}${landWechselAbfrage(search, "de")}`}
      replace
      onClick={() => {
        merkeLand("de");
        ereignis("land_wechsel", { von: land, nach: "de", stelle: "kopf" });
      }}
      aria-label={`Seite für ${LAENDER[land].mitArtikel}. Tippen zeigt Deutschland.`}
      title={`${name}: Tippen zeigt Deutschland`}
      data-kopf-land={land}
      className={`inline-flex h-11 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/10 ${className}`}
    >
      <Flagge land={land} />
    </Link>
  );
};
