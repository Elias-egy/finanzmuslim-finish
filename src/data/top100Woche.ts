/**
 * Was die volle Aktienliste (`Top100Voll.tsx`) über die Woche sagt: welche Tech-Namen im grünen Rahmen stehen, wie die
 * Überschrift heißt und wie viele der 100 gefallen sind. Die Kurse erneuert der Kursbot jede Nacht, darum muss jeder Satz
 * mit jedem Wochenverlauf stimmen, auch wenn alles steigt oder eine Aktie keinen neuen Kurs hat.
 *
 * Elias' Wort (Vault raw/2026-11-12-elias-af1-01 bis -04): die Kurse der letzten 7 Tage, „ohne jetzt irgendwie Lügen zu
 * erzählen“; zuerst die großen Tech-Namen, die gefallen sind, „nvidia und co auf 1“.
 */
import { RAHMEN_MAX, TOP_ERSTER, TOP_GEFALLEN, type Aktie } from "@/data/top100Aktien";
import type { AktienKurs } from "@/data/top100Kurse";

type Kurse = Record<string, AktienKurs>;

/** Sind in einer guten Woche weniger Tech-Namen gefallen, füllen die nächsten aus dem Vorrat den Rahmen bis hierhin auf. */
export const RAHMEN_MIN = 10;

/** So viele Tage darf ein Kurs hinter dem Stand der Liste liegen (Feiertage je Börse). Danach steht sein Datum in der Zeile. */
export const KURS_TOLERANZ = 5;

const tag = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / 86_400_000;
/** „30.12.2026“ → „2026-12-30“ */
const iso = (stand: string) => stand.split(".").reverse().join("-");

/** Hat die Aktie einen Kurs, der zum Stand der Liste gehört? Sonst zählt sie in keinem Satz über die Woche mit. */
export const kursAktuell = (kurs: AktienKurs | undefined, stand: string): kurs is AktienKurs =>
  !!kurs && tag(iso(stand)) - tag(kurs.bis) <= KURS_TOLERANZ;

/** „in den letzten 7 Tagen“, solange der Stand frisch ist, sonst mit Datum. So wird der Satz nie falsch. */
export const wochenText = (stand: string, heute: Date = new Date()): string =>
  heute.getTime() / 86_400_000 - tag(iso(stand)) < KURS_TOLERANZ + 1
    ? "in den letzten 7 Tagen"
    : `in den 7 Tagen bis ${stand}`;

/** Der Satz im Kopf der Seite: „43 von 100“ plus „sind in den letzten 7 Tagen gefallen.“ */
export const kopfSatz = (liste: Aktie[], kurse: Kurse, stand: string, heute?: Date) => {
  const frisch = liste.filter((a) => kursAktuell(kurse[a.ticker], stand));
  const gefallen = frisch.filter((a) => kurse[a.ticker].woche < 0).length;
  return {
    gefallen,
    zahl: gefallen === 0 ? `Keine der ${frisch.length} Aktien` : `${gefallen} von ${frisch.length}`,
    rest: `${gefallen < 2 ? "ist" : "sind"} ${wochenText(stand, heute)} gefallen.`,
  };
};

/**
 * Der grüne Rahmen: Nvidia fest auf Platz 1, danach die großen Tech-Namen mit dem tiefsten Fall zuerst, höchstens 15.
 * Sind weniger als zehn gefallen, füllen die nächsten aus dem Vorrat auf. „gefallen“ steht nur dann in der Überschrift,
 * wenn es für jede Zeile im Rahmen stimmt.
 */
export const rahmenDerWoche = (liste: Aktie[], kurse: Kurse, stand: string) => {
  const vorrat = new Set<string>(TOP_GEFALLEN);
  const faellt = (a: Aktie) => kursAktuell(kurse[a.ticker], stand) && kurse[a.ticker].woche < 0;
  const erste = liste.filter((a) => a.ticker === TOP_ERSTER);
  const andere = liste
    .filter((a) => vorrat.has(a.ticker) && a.ticker !== TOP_ERSTER && kursAktuell(kurse[a.ticker], stand))
    .sort((x, y) => kurse[x.ticker].woche - kurse[y.ticker].woche);
  const plaetze = Math.min(RAHMEN_MAX, Math.max(RAHMEN_MIN, erste.length + andere.filter(faellt).length));
  const aktien = [...erste, ...andere].slice(0, plaetze);
  const gefallen = aktien.filter(faellt).length;
  const alle = gefallen === aktien.length;
  return {
    aktien,
    gefallen,
    titel: alle ? "Große Tech-Namen, gefallen" : "Große Tech-Namen, 7 Tage",
    satz:
      alle || gefallen === 0
        ? `${aktien.length} bekannte Tech-Aktien, Kurs der letzten 7 Tage.`
        : `${gefallen} von ${aktien.length} bekannten Tech-Aktien ${gefallen === 1 ? "ist" : "sind"} gefallen.`,
  };
};
