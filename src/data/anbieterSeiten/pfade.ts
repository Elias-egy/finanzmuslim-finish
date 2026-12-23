import { anbieterSeiten } from "./index";

/**
 * LGA6: Fragen an die Liste der Verkaufsseiten für Kopf und Fuß der Seite (SiteHeader, SiteFooter), ohne dort Adressen
 * von Hand zu führen. Eine neue Seite in `seiten/` wirkt hier von selbst.
 */

/** Pfad ohne Schrägstrich am Ende und ohne Abfrage. */
const rein = (pfad: string): string => pfad.split(/[?#]/)[0].replace(/\/+$/, "") || "/";

/** Verkaufsseiten, die ohne Guide-Leiste oben stehen: alle Seiten der Liste und die Vorlage /norisbank (gleiche Bedingung, Ablenkung weg). */
const OHNE_LEISTE = new Set<string>(["/norisbank", ...anbieterSeiten.map((s) => s.pfad)]);

export const istVerkaufsseite = (pfad: string): boolean => OHNE_LEISTE.has(rein(pfad));

/** Verkaufsseiten ohne Partnerlink (`ohnePartner`): dort steht in der Fußzeile kein Hinweis auf Werbe- oder Affiliate-Links. */
const OHNE_PARTNER = new Set<string>(anbieterSeiten.filter((s) => s.ohnePartner).map((s) => s.pfad));

export const istSeiteOhnePartner = (pfad: string): boolean => OHNE_PARTNER.has(rein(pfad));
