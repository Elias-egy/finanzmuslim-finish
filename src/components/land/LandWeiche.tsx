import { useEffect, type ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { besucherLandJetztMitQuelle } from "@/lib/besucherLand";
import { landZiel } from "@/lib/landWeiche";
import { ereignis, jetzigeSeite } from "@/lib/messung";

/** Die Seite, von der der Besucher kommt: die Seite davor im Router, bei vollem Laden der Referrer. Nur für `/out`. */
const kommtVon = (): string | undefined => {
  const seite = jetzigeSeite();
  if (seite) return seite;
  try {
    const r = new URL(document.referrer);
    return r.host === window.location.host ? r.pathname : undefined;
  } catch {
    return undefined;
  }
};

const Umstellung = ({ ziel, von, land, quelle }: { ziel: string; von: string; land: string; quelle: string }) => {
  useEffect(() => {
    ereignis("land_umstellung", { land, quelle, von, ziel });
  }, [land, quelle, von, ziel]);
  return <Navigate to={ziel} replace />;
};

/**
 * Stellt Besucher aus Österreich still um, bevor die deutsche Seite gezeichnet wird (VG21, 01.12.2026, Elias VG19-05/-06:
 * erkennen, nie fragen). Sitzt um die Routen: Auf einer deutschen Vergleichsadresse oder einem deutschen `/out`-Link der
 * Vergleiche zeichnet sie statt der Seite eine `Navigate`-Weiterleitung (`replace`, die Zurück-Taste führt auf die Seite
 * davor). Was umgestellt wird, steht in `landZiel`; das Land rechnet `besucherLand` bei jedem Aufruf neu (`?land=`, gemerkte
 * Wahl, Zeitzone und Sprache). `?land=de` hebt alles auf und verhindert jede Schleife, auch bei gesperrten Cookies. Roboter,
 * Vorschaukarten und das Prerendering sehen immer Deutschland. Die Schweiz ist Entwurf und wird nie angesteuert.
 */
export const LandWeiche = ({ children }: { children: ReactNode }) => {
  const { pathname, search } = useLocation();
  const { land, quelle } = besucherLandJetztMitQuelle(search);
  const ziel = landZiel(pathname, land, pathname.startsWith("/out/") ? kommtVon() : undefined);
  if (ziel) return <Umstellung ziel={`${ziel}${search}`} von={pathname} land={land} quelle={quelle} />;
  return <>{children}</>;
};
