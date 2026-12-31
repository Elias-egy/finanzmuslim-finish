// Messung mit Einwilligung (CV2, 04.11.2026, Elias: „Ich will jedes Tracking, was wichtig sein könnte“).
// PostHog EU (Frankfurt) lädt erst nach „Akzeptieren“ im Banner. Ohne Schlüssel bleibt alles aus,
// dann erscheint auch kein Banner. Gezählt werden Seiten, jeder Klick (autocapture), Herkunft,
// Aufnahmen mit verdeckten Eingabefeldern und die festen Ereignisse unten.
import type { PostHog } from "posthog-js";
import { captureSrc, gemerkteKampagne, gemerkteQuelle, gemerkteStelle } from "@/lib/attribution";
import { besucherLandJetztMitQuelle } from "@/lib/besucherLand";
import { landAusPfad, ohneLandPraefix } from "@/lib/land";

/** Projekt-Schlüssel aus eu.posthog.com (öffentlich, beginnt mit phc_). Leer: keine Messung, kein Banner. */
export const POSTHOG_SCHLUESSEL = "phc_mczwwWCDJH2pb8x7o9vpKhgCTzt694E3NHEZieQvELPY";
const POSTHOG_HOST = "https://eu.i.posthog.com";

const SPEICHER = "fm-einwilligung";
/** Fassung des Bannertexts; ändert sie sich, fragt das Banner neu. */
export const EINWILLIGUNG_FASSUNG = "2026-11-04";

export type Wahl = "ja" | "nein";

/** Die festen Namen der Ereignisse; ein neuer Name kommt hier dazu, nicht frei im Code. */
export type Ereignis =
  | "partner_klick"
  | "video_start"
  | "video_viertel"
  | "video_ende"
  | "ton_an"
  | "bild_im_bild"
  | "kredit_mail_kopiert"
  | "wechsel_klick"
  | "quiz_frage"
  | "quiz_ergebnis"
  | "quiz_neu"
  // CV4 (04.11.2026): Kasten „Dein nächster Schritt“ am Ende eines Freebies kam ins Bild; Wechsel auf einen Vergleich.
  | "freebie_ende"
  | "vergleich_klick"
  | "boykott_einstieg"
  // CV-LEER (06.11.2026): Fassung „Depot da, noch leer“ der Startseite, Klick auf „Halal-ETFs ansehen“.
  | "leer_klick"
  // CV23S (08.11.2026): Unterseiten je Broker, Klick auf einen App-Store-Link und auf die FERTIG-Mail.
  | "app_klick"
  | "fertig_klick"
  // CV28V (13.11.2026): Mini-Formular „Halal-Investment-OS anfragen“ abgeschickt.
  | "os_anfrage"
  // RN5 (15.11.2026): Halal-Finanz-Check /check, Start der ersten Frage.
  | "check_start"
  // RN7 (15.11.2026): Klick auf „Check starten“ (oder eine Kriterien-Zeile) auf der Verkaufsseite vor den Fragen.
  | "check_klick"
  // RN16-09 (17.11.2026): Knopf „Match finden“ im Check-Kasten eines Freebies.
  | "freebie_check_klick"
  // RN5: 50:50-Test, einmal je Besucher und Test (src/lib/abTest.ts).
  | "ab_zuteilung"
  // SEO99-13 (02.12.2026, Elias: „backtesten, welches am besten performt … C5, C6 oder C3“): Klick auf einen Aufruf-Knopf im Blog
  // (bausteine2.tsx), mit Eigenschaften fassung (c1, c3, c5, c6, r1, r2, s1), beitrag (Pfad), platz (Stelle im Beitrag) und ziel.
  | "blog_aufruf_klick"
  // LGT4 (29.12.2026, Elias: „hinter dem Antrag noch tracken … guck mal, was da machbar ist“): Rückkehr auf unsere Seite nach einem
  // Partnerklick, mit anbieter und sekunden. Den Antrag selbst sehen wir nie, nur wie lange jemand weg war.
  | "bank_zurueck"
  // 31.12.2026 (Entwurf r1): Rückfrage am Bankknopf gezeigt oder beantwortet, mit was, dauer, stelle. „Selbstständig“ wird nie gemeldet.
  | "rueckkehr_karte"
  // 31.12.2026: großer Vergleich zum Selbsttest, nur die Art (konto, depot), nie eine Antwort oder Bank.
  | "dokument_angefordert"
  | "dokument_offen"
  // VG21 (01.12.2026): stille Ländererkennung. land_umstellung: die Weiche stellt eine deutsche Adresse auf die Länderfassung
  // um; land_wechsel: der Besucher tippt in der Zeile „Vergleich für Österreich“ auf Deutschland oder wählt ein Land.
  | "land_umstellung"
  | "land_wechsel"
  // Website-Plan c1 (31.12.2026): Tipp auf die Fläche einer Depot-Karte öffnet die Produktdetails; vorher passierte dort nichts.
  | "karten_tipp";

const speicher = (): Storage | null => {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
};

export const messungAktiv = (): boolean => POSTHOG_SCHLUESSEL.startsWith("phc_");

export const leseWahl = (): Wahl | null => {
  try {
    const roh = speicher()?.getItem(SPEICHER);
    if (!roh) return null;
    const d = JSON.parse(roh) as { wahl?: string; fassung?: string };
    if (d.fassung !== EINWILLIGUNG_FASSUNG) return null;
    return d.wahl === "ja" || d.wahl === "nein" ? d.wahl : null;
  } catch {
    return null;
  }
};

let ph: PostHog | null = null;
const warteschlange: [Ereignis, Record<string, string | number | boolean>][] = [];

/** Was diese Sitzung über die Herkunft gemerkt hat, nur die gesetzten Felder. */
const herkunftJetzt = (): Record<string, string> => {
  const quelle = gemerkteQuelle();
  const stelle = gemerkteStelle();
  const mail_kampagne = gemerkteKampagne();
  return { ...(quelle ? { quelle } : {}), ...(stelle ? { stelle } : {}), ...(mail_kampagne ? { mail_kampagne } : {}) };
};

/** Quelle (?src) und Mail-Kampagne (utm_campaign) an jedes Ereignis hängen; auch nach einem späteren ?src. */
export const merkeHerkunft = (): void => {
  if (!ph) return;
  const herkunft = herkunftJetzt();
  // Die Stelle gilt nur für diese Sitzung und nur bis zur nächsten Herkunft; PostHog merkt sich Eigenschaften sonst über Besuche hinweg.
  if (!herkunft.stelle) ph.unregister("stelle");
  // VG21: Welches Land der Besucher bekommt, woher das Zeichen kam und welche Fassung die Seite zeigt. Nur gerechnet im Browser,
  // nur Kürzel (de, at, ch); keine IP-Abfrage.
  const land = besucherLandJetztMitQuelle();
  const seite = typeof window === "undefined" ? "de" : landAusPfad(window.location.pathname);
  ph.register({
    ...herkunft,
    land_besucher: land.land,
    land_quelle: land.quelle,
    land_seite: seite,
  });
};
let laedt: Promise<void> | null = null;

/** Lädt PostHog, wenn eingewilligt wurde. Mehrfacher Aufruf ist harmlos. */
export const starteMessung = (): Promise<void> => {
  if (!messungAktiv() || leseWahl() !== "ja" || typeof window === "undefined") return Promise.resolve();
  if (laedt) return laedt;
  laedt = import("posthog-js").then(({ default: posthog }) => {
    posthog.init(POSTHOG_SCHLUESSEL, {
      api_host: POSTHOG_HOST,
      ui_host: "https://eu.posthog.com",
      person_profiles: "identified_only",
      capture_pageview: "history_change",
      capture_pageleave: true,
      autocapture: true,
      enable_heatmaps: true,
      persistence: "localStorage+cookie",
      // T-006 A3 (31.12.2026): Beim Wechsel innerhalb der Seite sendet PostHog den Aufruf, bevor `merkeHerkunft` (ein Effekt nach dem Zeichnen)
      // das ?src der neuen Adresse angemeldet hat. Die Kennung fehlte darum genau an dem Aufruf, zu dem sie gehört.
      before_send: (e) => {
        if (e?.event === "$pageview") {
          captureSrc();
          delete e.properties.stelle;
          Object.assign(e.properties, herkunftJetzt());
        }
        return e;
      },
      // Eingaben immer verdeckt, dazu jeder Text mit der Klasse ph-mask (LGT4). ph-no-capture nimmt ein Element ganz heraus.
      session_recording: { maskAllInputs: true, maskTextSelector: ".ph-mask" },
    });
    // Wer früher widerrufen hat und jetzt zustimmt: PostHog merkt sich das Nein selbst und bliebe sonst still (LGT4).
    if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing({ captureEventName: false });
    ph = posthog;
    pruefeRueckkehr();
    merkeHerkunft();
    // Was vor dem Laden geschah (Seitenwechsel, Kasten im Bild), geht jetzt raus.
    for (const [name, eigenschaften] of warteschlange.splice(0)) ereignis(name, eigenschaften);
  });
  return laedt;
};

export const setzeWahl = (wahl: Wahl): void => {
  try {
    speicher()?.setItem(SPEICHER, JSON.stringify({ wahl, fassung: EINWILLIGUNG_FASSUNG, tag: new Date().toISOString().slice(0, 10) }));
  } catch {
    /* Ohne Speicher fragt das Banner beim nächsten Besuch neu. */
  }
  if (wahl === "ja") {
    // Nach einem Widerruf in derselben Sitzung ist PostHog schon geladen, aber stumm.
    if (ph?.has_opted_out_capturing()) ph.opt_in_capturing({ captureEventName: false });
    void starteMessung();
  } else if (ph) {
    // Widerruf: nichts mehr senden und die Kennung von PostHog vom Gerät nehmen.
    ph.opt_out_capturing();
    ph.reset();
    vergissAbsprung();
  }
};

/**
 * Rückkehr nach einem Partnerklick (LGT4). Gemerkt wird nur nach „Alles erlauben“, nur für diesen Tab (sessionStorage) und nur
 * Anbieter und Uhrzeit. Gezählt wird erst, wenn die Seite wirklich verlassen war, und je Klick einmal.
 */
const ABSPRUNG = "fm-absprung";
type Absprung = { anbieter: string; t: number; weg?: boolean };
const leseAbsprung = (): Absprung | null => {
  try {
    return JSON.parse(window.sessionStorage.getItem(ABSPRUNG) ?? "null") as Absprung | null;
  } catch {
    return null;
  }
};
const schreibeAbsprung = (a: Absprung): void => {
  try {
    window.sessionStorage.setItem(ABSPRUNG, JSON.stringify(a));
  } catch {
    /* ohne Speicher keine Messung */
  }
};
const vergissAbsprung = (): void => {
  try {
    window.sessionStorage.removeItem(ABSPRUNG);
  } catch {
    /* nichts gemerkt */
  }
};
const verlassen = (): void => {
  const a = leseAbsprung();
  if (a && !a.weg) schreibeAbsprung({ ...a, weg: true });
};
const pruefeRueckkehr = (): void => {
  const a = leseAbsprung();
  if (!ph || !a?.weg || document.visibilityState === "hidden") return;
  vergissAbsprung();
  ereignis("bank_zurueck", { anbieter: a.anbieter, sekunden: Math.max(0, Math.round((Date.now() - a.t) / 1000)) });
};
if (typeof window !== "undefined") {
  window.addEventListener("pagehide", verlassen);
  window.addEventListener("pageshow", pruefeRueckkehr);
  document.addEventListener("visibilitychange", () => (document.visibilityState === "hidden" ? verlassen() : pruefeRueckkehr()));
}

/** Ein festes Ereignis senden; ohne Einwilligung passiert nichts. Per Beacon, damit es auch beim Verlassen ankommt. */
export const ereignis = (name: Ereignis, eigenschaften: Record<string, string | number | boolean> = {}): void => {
  if (name === "partner_klick" && leseWahl() === "ja") schreibeAbsprung({ anbieter: String(eigenschaften.anbieter ?? ""), t: Date.now() });
  if (ph) ph.capture(name, eigenschaften, { transport: "sendBeacon" });
  else if (messungAktiv() && leseWahl() === "ja" && warteschlange.length < 20) warteschlange.push([name, eigenschaften]);
};

let seiteJetzt = "";
let seiteDavor = "";
/** Vom Router bei jedem Seitenwechsel gerufen; so weiß ein Partnerklick, von welcher Seite er kam. */
export const merkeSeite = (pfad: string): void => {
  if (pfad === seiteJetzt) return;
  seiteDavor = seiteJetzt;
  seiteJetzt = pfad;
  if (ph) ph.register({ land_seite: landAusPfad(pfad) });
  if (!seiteDavor && typeof document !== "undefined") {
    // Voller Seitenaufruf (Link mit neuem Laden): die Seite davor steht nur im Referrer.
    try {
      const r = new URL(document.referrer);
      if (r.host === window.location.host) seiteDavor = r.pathname;
    } catch {
      /* kein oder fremder Referrer */
    }
  }
  // Klick in einen Vergleich: von welcher Seite (Freebie, Blog, Startseite) kam der Wechsel.
  // VG21: auch die Länderfassungen (/at/vergleich/…) zählen.
  if (ohneLandPraefix(pfad).startsWith("/vergleich") && seiteDavor && !ohneLandPraefix(seiteDavor).startsWith("/vergleich")) {
    ereignis("vergleich_klick", { von: seiteDavor, ziel: pfad });
  }
};
export const vorigeSeite = (): string => seiteDavor;
/** Die Seite, auf der der Leser gerade ist (für den Sprung direkt vom Knopf, ohne /out dazwischen). */
export const jetzigeSeite = (): string => seiteJetzt;

/** Das Banner öffnet sich erneut (Link „Cookie-Einstellungen“ im Fuß). */
export const BANNER_OEFFNEN = "fm-einwilligung-oeffnen";
export const oeffneBanner = (): void => {
  window.dispatchEvent(new Event(BANNER_OEFFNEN));
};
