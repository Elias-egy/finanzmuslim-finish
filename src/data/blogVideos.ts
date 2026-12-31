import type { VideoKapitel } from "@/components/blog/bausteine";

/**
 * Elias' Videos, die in mehr als einem Beitrag stehen (SEO91). Kapitelmarken: Startsekunden aus den Untertiteln des Videos
 * (yt-dlp, 26.11.2026, Sekunde auf die erste Zeile des Themas); Kapitel in YouTube selbst hat keines der Videos.
 * Titel in Alltagswörtern, ohne neue Aussage.
 */
export const VIDEO_LEASING = {
  id: "ukcCjjf7FIY",
  titel: "So geht Leasing als Muslim (in unter 10 Minuten)",
  hochgeladen: "2026-04-19",
  dauer: 551,
  bild: "/bilder/blog/ist-leasing-haram/video-leasing.webp",
};

export const KAPITEL_LEASING: VideoKapitel[] = [
  { s: 0, titel: "Worum es geht" },
  { s: 30, titel: "Leasing ist Miete: was sie gültig macht" },
  { s: 141, titel: "Warum das übliche Leasing nicht passt" },
  { s: 235, titel: "Wie Leasing in islamischen Ländern läuft" },
  { s: 315, titel: "Gibt es eine Alternative in Deutschland?" },
  { s: 380, titel: "Das Auto-Abo" },
  { s: 453, titel: "Was das Abo mehr kostet" },
];

/** Halal ETF (SEO112, Prüfer A M2/Video): Elias' Video, stand live unter Eintrag 1. Upload und Länge von YouTube (yt-dlp, 06.12.2026). */
export const VIDEO_ETF = {
  id: "uO0ZnlaFolw",
  titel: "Sind ETFs Halal oder Haram?",
  hochgeladen: "2026-05-19",
  dauer: 600,
  bild: "/bilder/blog/halal-etf/video-etfs-halal-oder-haram.webp",
};

/** Halal investieren (SEO112, M7): „Depot eröffnen Schritt für Schritt“, öffentlich auf YouTube seit 31.10.2026. */
export const VIDEO_DEPOT_EROEFFNEN = {
  id: "DlFd-z4uGHc",
  titel: "Halal investieren 2026: Depot eröffnen Schritt für Schritt",
  hochgeladen: "2026-10-31",
  dauer: 600,
  bild: "/bilder/blog/trade-republic-alternative/video-depot-eroeffnen.webp",
};

/** Dispo kündigen (SEO112, M12): stand live auf /blog/halal-kredit, das offline geht. */
export const VIDEO_SCHULDEN = {
  id: "rtiipeOk5zw",
  titel: "Der schnellste Weg als Muslim raus aus Schulden, ohne Haram zu begehen",
  hochgeladen: "2026-05-11",
  dauer: 1172,
  bild: "/bilder/blog/halal-kredit/video-schulden-vorschau.jpg",
};

/**
 * Girokonto-Vergleich (SEO112-08, Elias 06.12.2026: „Im Girokonto-Vergleich, das Video … kommt bald auf YouTube. Zum Beispiel das können wir
 * dann irgendwann auch einbringen“). Titel, Upload, Länge, Kapitel und Vorschaubild von YouTube (yt-dlp, 31.12.2026); im Titel steht statt
 * des Gedankenstrichs ein Komma.
 */
export const VIDEO_GIROKONTO = {
  id: "n3Tk4VrhfXQ",
  titel: "Ich habe 54 Girokonten für Muslime verglichen, nur diese sind wirklich zinsfrei",
  hochgeladen: "2026-12-29",
  dauer: 646,
  bild: "/bilder/vergleich/video-girokonto.webp",
};

export const KAPITEL_GIROKONTO: VideoKapitel[] = [
  { s: 0, titel: "Intro" },
  { s: 115, titel: "Prüffragen" },
  { s: 181, titel: "Durchgefallen" },
  { s: 259, titel: "KT Bank" },
  { s: 390, titel: "Top 3" },
  { s: 541, titel: "Kontowechsel" },
];
