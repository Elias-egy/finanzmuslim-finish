/**
 * Normaler Link zum Anbieter ohne Partnerlink (Elias, 07.12.2026, Regel 20 in `rangfolge.ts`: Die Rangfolge hängt nicht am Partnerlink).
 * Steht ein Anbieter ohne Partnerlink vorn (Platz 1 oder 2), führt sein Knopf auf seine eigene Seite: `https://` plus Domain, ohne /out/, ohne SubID,
 * ohne Stern und ohne den Satz „Werbung“, `rel="nofollow noopener"`, neuer Tab. Fehlt die Domain, gibt es keinen Knopf.
 */
export type NormalerLink = { href: string; name: string };

/** Adresse der Anbieter-Website aus der Domain, sonst null. */
export const websiteAdresse = (domain: string | undefined | null): string | null => {
  const d = (domain ?? "").trim();
  if (!d || /\s/.test(d)) return null;
  return /^https?:\/\//i.test(d) ? d : `https://${d.replace(/^\/+/, "")}`;
};

/** Der normale Link zu einem Anbieter ohne Partnerlink, sonst null (mit Partnerlink gilt immer der Partnerlink, nie ein zweiter Weg). */
/* LG3d (Elias 22.12.2026: „alles wo wir keinen Partnerlink haben, auch nicht dahinführen. Das machen wir nicht“,
   raw/2026-12-22-elias-lg3-06-methodik-kein-stern-ohne-infos-gruener-haken.md Z. 11 im Vault): Kein Knopf und kein Link führt mehr auf die Seite
   eines Anbieters ohne Partnerlink. Die Reihenfolge bleibt nach Formel (Regel 20); der Knopf zeigt „Beim Anbieter direkt abschließbar“. */
export const NORMALER_LINK_AKTIV = false;

export const normalerLink = (a: { name: string; domain?: string | null; link?: string | null }): NormalerLink | null => {
  if (a.link || !NORMALER_LINK_AKTIV) return null;
  const href = websiteAdresse(a.domain);
  return href ? { href, name: a.name } : null;
};

/** Für eine Spalte des Vergleichs: nur auf Platz 1 und 2, nie bei einem Anbieter, von dem wir abraten. */
export const normalerLinkVorn = (s: { anbieter: string; domain?: string; link?: string; platz?: number; abgeraten?: boolean }): NormalerLink | null =>
  s.abgeraten || s.platz === undefined || s.platz > 2 ? null : normalerLink({ name: s.anbieter, domain: s.domain, link: s.link });

/** Wahr, wenn der Link ein Partnerweg ist: nur diese tragen Stern, „Werbung“ und `rel="sponsored"`. */
export const istPartnerWeg = (ziel: string | undefined | null): boolean => Boolean(ziel && ziel.startsWith("/out/"));
