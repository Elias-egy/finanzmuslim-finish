import { useEffect, useRef, type ReactNode } from "react";
import { Navigate, useLocation, useNavigationType } from "react-router-dom";
import { besucherLandJetztMitQuelle } from "@/lib/besucherLand";
import { landZiel } from "@/lib/landWeiche";
import { landAusAbfrage, landAusPfad, type Land } from "@/lib/land";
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
 * Wahl für DE, übereinstimmende primäre Sprache und Zeitzone). `?land=de` hebt alles auf und verhindert jede Schleife, auch bei gesperrten Cookies. Roboter,
 * Vorschaukarten und das Prerendering sehen immer Deutschland. Die Schweiz ist Entwurf und wird nie angesteuert.
 */
export const LandWeiche = ({ children }: { children: ReactNode }) => {
  const { pathname, search } = useLocation();
  const navigation = useNavigationType();
  // Nur im laufenden Router: Eine bewusste Länderadresse/-abfrage bleibt auf internen Folgeseiten erhalten.
  // Bei einem neuen Aufruf (auch YouTube im selben Tab) existiert dieser Ref nicht; das alte Cookie entscheidet nicht.
  const auswahl = useRef<Land | null>(null);
  const pfadland = landAusPfad(pathname);
  const explizit = pfadland !== "de" ? pfadland : landAusAbfrage(search);
  const von = pathname.startsWith("/out/") ? kommtVon() : undefined;
  const { land, quelle } = besucherLandJetztMitQuelle(search, pathname, von);
  const intern = navigation !== "POP" && !explizit && pfadland === "de" && !von ? auswahl.current : null;
  const internZiel = intern && intern !== "de" ? landZiel(pathname, intern) : null;
  // Der Selbsttest hat keine Länderpräfixe; der Parameter hält die bewusste Auswahl auch für dessen Hook fest.
  const internParameter = intern && pathname === "/check" ? intern
    : intern === "de" && !pathname.startsWith("/out/") && landZiel(pathname, "at") ? "de" : null;
  const params = new URLSearchParams(search);
  if (internParameter) params.set("land", internParameter);
  const ziel = intern === "de" ? null : landZiel(pathname, land, von);
  useEffect(() => {
    if (explizit) auswahl.current = explizit;
  }, [explizit]);
  // Die Navigation innerhalb einer bewussten Auswahl ist keine neue automatische Länderumstellung.
  if (internParameter) return <Navigate to={`${pathname}?${params.toString()}`} replace />;
  if (internZiel) return <Navigate to={`${internZiel}${search}`} replace />;
  if (ziel) return <Umstellung ziel={`${ziel}${search}`} von={pathname} land={land} quelle={quelle} />;
  return <>{children}</>;
};
