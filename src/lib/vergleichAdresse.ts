/**
 * Klein und ohne Daten, weil main.tsx es vor allem anderen lädt: nimmt den Code des großen Vergleichs aus der Adresszeile, bevor die Messung startet
 * (PostHog liest die volle Adresse samt Teil hinter dem Rautezeichen). Alles Weitere steht in meinVergleich.ts.
 */
export const VERGLEICH_PFAD = "/check/vergleich";
export const CODE_FORM = /^(k1|d1)(\.[a-z0-9-]{1,60}){2,5}$/;

type Fenster = Pick<Window, "location" | "history">;

/** Legt den Code in den Verlaufseintrag, den React Router als `state` liest. Die Adresse ist danach sauber, ein Neuladen behält das Dokument trotzdem. */
export const nimmCodeAusAdresse = (w: Fenster | undefined = typeof window === "undefined" ? undefined : window): string | null => {
  if (!w || w.location.pathname.replace(/\/$/, "") !== VERGLEICH_PFAD || !w.location.hash.startsWith("#v=")) return null;
  const code = w.location.hash.slice(3);
  const gueltig = CODE_FORM.test(code) ? code : null;
  w.history.replaceState({ usr: gueltig ? { code: gueltig } : null, key: "vergleich" }, "", w.location.pathname + w.location.search);
  return gueltig;
};
