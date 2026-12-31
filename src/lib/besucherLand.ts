import { landHatFreigegebenesSchlank } from "@/data/land/freigabe";
import { besucherLandMitQuelle, type Land, type LandQuelle } from "@/lib/land";

/**
 * Das Land des Besuchers aus dem Browser, ohne React (VG21, 01.12.2026): für den Hook `useBesucherLand`, die Klick-Weiche
 * zu `/out` und die Messung. Fehlt der Browser (Build, Prerender), gilt Deutschland. Nichts davon verlässt das Gerät.
 */
export const besucherLandJetztMitQuelle = (search?: string, pfad?: string, ausgangspfad?: string): { land: Land; quelle: LandQuelle } => {
  if (typeof window === "undefined" || typeof navigator === "undefined") return { land: "de", quelle: "robot" };
  let zeitzone: string | null = null;
  try {
    zeitzone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    zeitzone = null;
  }
  let cookie = "";
  try {
    cookie = document.cookie;
  } catch {
    cookie = "";
  }
  return besucherLandMitQuelle({
    suche: search ?? window.location.search,
    pfad: pfad ?? window.location.pathname,
    ausgangspfad,
    cookie,
    sprachen: navigator.languages?.length ? navigator.languages : [navigator.language],
    zeitzone,
    userAgent: navigator.userAgent,
    webdriver: navigator.webdriver,
    hatFreigegebenes: landHatFreigegebenesSchlank,
  });
};

export const besucherLandJetzt = (search?: string, pfad?: string, ausgangspfad?: string): Land => besucherLandJetztMitQuelle(search, pfad, ausgangspfad).land;
