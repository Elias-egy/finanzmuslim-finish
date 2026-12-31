/**
 * Die Schnittstelle zur Mail mit dem großen Vergleich. Derselbe Weg wie die Guides (src/lib/optin.ts), eine eigene Kennung je Art.
 * Solange `CHECK_AUSBAU.mail` aus ist, wird nichts gesendet; die Seite öffnet das Dokument trotzdem.
 *
 * Was Make bekommt: Adresse, Vorname, Kennung, Fassung des Satzes, Herkunft „check“. Was es nie bekommt: eine Antwort, die Bank, der Code, der Link.
 * Der Link in der Mail ist für alle gleich: `VERGLEICH_MAIL_LINK[art]`. Auf dem Gerät des Tests öffnet er das persönliche Dokument.
 */
import { CHECK_AUSBAU } from "@/config/checkAusbau";
import type { DokumentArt } from "@/lib/meinVergleich";
import { VERGLEICH_PFAD } from "@/lib/vergleichAdresse";
import { optinAnmelden, optinDaten, type OptinDaten } from "@/lib/optin";

export const VERGLEICH_KENNUNG: Record<DokumentArt, string> = { konto: "vergleich-girokonto", depot: "vergleich-depot" };

/** Fassung des Satzes unter dem Knopf (DokumentAngebot.tsx). Neuer Wortlaut, neuer Wert. */
export const VERGLEICH_EINWILLIGUNG = "vergleich-2026-12-31";

/** Ohne Bank, ohne Partnerlink: In Mails steht kein Anbieter (Vorgabe norisbank), der Weg führt immer erst auf unsere Seite. */
export const VERGLEICH_MAIL_LINK: Record<DokumentArt, string> = {
  konto: `https://finanzmuslim.com${VERGLEICH_PFAD}?art=konto`,
  depot: `https://finanzmuslim.com${VERGLEICH_PFAD}?art=depot`,
};

export const vergleichDaten = (d: { email: string; vorname: string; art: DokumentArt; src?: string | null; lang?: string; firma: string }): OptinDaten =>
  optinDaten({
    email: d.email,
    vorname: d.vorname,
    freebie: VERGLEICH_KENNUNG[d.art],
    pfad: "/check",
    src: d.src,
    lang: d.lang,
    firma: d.firma,
    einwilligung: VERGLEICH_EINWILLIGUNG,
  });

export const vergleichAnfordern = async (daten: OptinDaten, an: boolean = CHECK_AUSBAU.mail, senden: (d: OptinDaten) => Promise<unknown> = optinAnmelden): Promise<boolean> => {
  if (!an) return false;
  await senden(daten);
  return true;
};
