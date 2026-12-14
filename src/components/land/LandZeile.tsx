import { Link, useLocation } from "react-router-dom";
import { Flagge } from "@/components/land/Flagge";
import { LAENDER, istRobotImBrowser, landPfad, landWechselAbfrage, merkeLand, type Land } from "@/lib/land";
import { ereignis } from "@/lib/messung";

/**
 * Eine kleine Zeile über dem Vergleich und dem Match-Ergebnis für Besucher, die nicht Deutschland sehen (VG21, 01.12.2026,
 * Elias VG20-03: „🇦🇹 Vergleich für Österreich · Deutschland ansehen“). Sie sagt, welche Fassung gerade da ist, und lässt mit
 * einem Tipp zu Deutschland wechseln; der Tipp merkt die Wahl im Cookie `fm_land` und trägt `?land=de` (keine Schleife, auch
 * bei gesperrten Cookies). Das Land kommt aus `LAENDER`, so geht die Schweiz später ohne Umbau. Die Flagge ist die
 * Vektorgrafik der Länderwahl (Windows zeigt keine Emoji-Flaggen).
 *
 * Nichts für Deutschland: Dort rendert sie nichts.
 */
export const LandZeile = ({ land, className = "" }: { land: Land; className?: string }) => {
  const { pathname, search } = useLocation();
  if (land === "de") return null;
  const de = LAENDER.de;
  return (
    <p
      data-land-zeile={land}
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-foreground ${className}`}
    >
      <Flagge land={land} />
      <span>Vergleich für {LAENDER[land].mitArtikel}</span>{" "}
      <span aria-hidden="true" className="text-muted-foreground">
        ·
      </span>{" "}
      <Link
        to={`${landPfad(pathname, "de")}${landWechselAbfrage(search, "de", istRobotImBrowser())}`}
        replace
        onClick={() => {
          merkeLand("de");
          ereignis("land_wechsel", { von: land, nach: "de", stelle: "zeile" });
        }}
        className="inline-flex min-h-[44px] items-center font-semibold text-primary underline-offset-2 hover:underline sm:min-h-0"
      >
        {de.name} ansehen
      </Link>
    </p>
  );
};
