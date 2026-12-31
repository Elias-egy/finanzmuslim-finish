import { knopfAus } from "@/lib/attribution";
import { besucherLandJetzt } from "@/lib/besucherLand";
import { landZiel } from "@/lib/landWeiche";
import { ereignis, jetzigeSeite } from "@/lib/messung";

/**
 * PH4 (16.11.2026, Elias PH3-03: „Die Dazwischenschritt dauert extrem lange vom Knopf auf den Depot-Link“): Jeder
 * Knopf zu /out/<kurzname> springt beim Tippen sofort zum Anbieter. Vorher lud die Seite /out erst drei Teile nach
 * (gut 20 KB), und so lange stand eine leere Seite da: gemessen über eine Handy-Leitung (150 ms, 1,6 Mbit/s) 254 bis
 * 376 ms. Der Knopf bleibt ein normaler Link auf /out: neuer Tab, Mittelklick und ein Tippen, bevor die Tabelle
 * geladen ist, gehen weiter über die Seite /out.
 *
 * Der Lauscher sitzt in der Fangphase am Dokument, vor React. Er ruft nur preventDefault: Der Link von React Router
 * sieht das und navigiert nicht, eigene onClick der Knöpfe laufen trotzdem.
 *
 * T-006 A1 (31.12.2026): Darum meldet ein Knopf zu /out/ den Klick nie selbst, sonst zählt ein Tipp doppelt. `partner_klick` kommt nur von
 * hier und aus src/pages/Out.tsx, mit `knopf` (die Stelle aus ?src) und `ziel`: anbieter oder intern. Trägt der Link `data-fassung`, geht sie mit.
 *
 * LGC 14 (31.12.2026): Auf /norisbank zeigt der Knopf auf /weiter/norisbank und trägt seine Stelle in `data-partner-src`. /out/norisbank führt als
 * feste Datei auf /norisbank zurück: ein neuer Tab oder ein Tippen, bevor die Seite fertig ist, liefe sonst im Kreis statt zur Bank.
 */
let sprung: typeof import("@/lib/partnerSprung") | null = null;

export const ladePartnerSprung = (): Promise<void> =>
  import("@/lib/partnerSprung").then((m) => {
    sprung = m;
  });

export const partnerKlick = (e: MouseEvent): void => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
  let url: URL;
  try {
    url = new URL(a.href);
  } catch {
    return;
  }
  if (url.origin !== window.location.origin) return;
  const stelle = a.dataset.partnerSrc;
  const treffer = url.pathname.match(/^\/out\/([^/]+)\/?$/) ?? (stelle ? url.pathname.match(/^\/weiter\/([^/]+)\/?$/) : null);
  if (!treffer) return;
  const pfad = `/out/${treffer[1]}`;
  const abfrage = stelle ? `?src=${stelle}` : url.search;
  const kurzname = decodeURIComponent(treffer[1]);
  // VG21: Ein deutscher Vergleichs-Link führt einen Besucher aus Österreich nicht zum deutschen Anbieter, sondern in den
  // Österreich-Vergleich (`landZiel`). Das gilt auch für einen einfachen Link (ein Laden von /out/<name> ginge über die statische
  // Weiterleitungsseite und umginge die Weiche), darum wechselt der Knopf selbst, mit der Abfrage (?src=) im Gepäck.
  const land = besucherLandJetzt(window.location.search, window.location.pathname, window.location.pathname);
  if (land !== "de") {
    const umstellung = landZiel(pfad, land, window.location.pathname);
    if (umstellung) {
      e.preventDefault();
      ereignis("land_umstellung", { land, quelle: "knopf", von: jetzigeSeite(), ziel: umstellung });
      window.location.assign(`${umstellung}${abfrage}`);
      return;
    }
  }
  if (!sprung) return;
  const ergebnis = sprung.outZiel(kurzname, abfrage);
  if (!ergebnis) return;
  e.preventDefault();
  const knopf = knopfAus(abfrage);
  ereignis("partner_klick", {
    anbieter: kurzname,
    weg: "out",
    ziel: "anbieter",
    ...(knopf ? { knopf } : {}),
    ...(a.dataset.fassung ? { fassung: a.dataset.fassung } : {}),
    ...(ergebnis.direkt ? { direkt: true } : {}),
    sofort: true,
    land,
    von: jetzigeSeite(),
  });
  window.location.assign(ergebnis.ziel);
};
