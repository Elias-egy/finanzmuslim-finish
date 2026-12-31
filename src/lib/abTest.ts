import { ereignis, leseWahl } from "@/lib/messung";

/**
 * 50:50-Tests auf der Seite (RN5, 15.11.2026: Aktien-Liste „Meine zwei Nummer 1“ gegen den Halal-Finanz-Check,
 * Perspective-Tipp 41, Elias' Wahl „50:50“). Jeder Besucher bekommt einmal zufällig a oder b und behält es, damit er immer
 * dasselbe sieht. ?ab=a oder ?ab=b in der Adresse zeigt eine Fassung gezielt (zum Ansehen) und merkt sie. Die Zuteilung geht
 * einmal als Ereignis „ab_zuteilung“ an die Messung; Klicks zählen über die Kennung am Knopf (Fassung a: aknr1, aktop3;
 * Fassung b: fcak…).
 *
 * Seit 31.12.2026: Auf dem Gerät (localStorage) steht die Fassung nur mit Cookie-Ja (§ 25 TDDDG). Ohne Ja gilt sie, solange die
 * Seite offen ist, und gezählt wird ohnehin nichts.
 */
export type Fassung = "a" | "b";

const imBesuch = new Map<string, Fassung>();
const istFassung = (x: string | null | undefined): x is Fassung => x === "a" || x === "b";

const speicher = (): Storage | null => {
  try {
    return leseWahl() === "ja" ? window.localStorage : null;
  } catch {
    return null;
  }
};

export const abFassung = (test: string): Fassung => {
  const schluessel = `fm_ab_${test}`;
  const merken = (f: Fassung): Fassung => {
    imBesuch.set(test, f);
    try {
      speicher()?.setItem(schluessel, f);
    } catch {
      /* ohne Speicher bleibt es bei diesem Besuch */
    }
    return f;
  };
  try {
    const ausAdresse = new URLSearchParams(window.location.search).get("ab");
    if (istFassung(ausAdresse)) return merken(ausAdresse);
  } catch {
    /* ohne lesbare Adresse wird gelost */
  }
  try {
    const gemerkt = speicher()?.getItem(schluessel);
    if (istFassung(gemerkt)) return gemerkt;
  } catch {
    /* gesperrter Speicher */
  }
  const imSpeicherDerSeite = imBesuch.get(test);
  if (imSpeicherDerSeite) return merken(imSpeicherDerSeite);
  const neu = merken(Math.random() < 0.5 ? "a" : "b");
  ereignis("ab_zuteilung", { test, fassung: neu });
  return neu;
};
