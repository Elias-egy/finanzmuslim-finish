/**
 * Länderversionen (DACH1, 23.11.2026, Elias: Vergleiche mit Österreich- und Schweiz-Version, Länderwahl mit Flagge,
 * Besucher aus Österreich und der Schweiz bekommen ihre Version).
 *
 * Entschieden (Vault data/international/KETTE.md Abschnitt 3): gleiche Seite finanzmuslim.com, Länderschalter, eigene
 * Rangfolge und eigene Partnerlinks je Land, alles andere wie heute. Umsetzung: Deutschland bleibt unter den alten
 * Adressen (`/vergleich/depot`), Österreich und Schweiz liegen unter `/at/…` und `/ch/…` (eigene Adresse je Version,
 * damit Google jede Fassung einzeln kennt und `hreflang` sie verbindet).
 *
 * Reine Funktionen ohne React, damit sie auch im Build-Skript und im Test laufen.
 */

export type Land = "de" | "at" | "ch";

export const LAND_LISTE: readonly Land[] = ["de", "at", "ch"];

export type LandInfo = {
  kuerzel: Land;
  name: string;
  /** Mit Artikel nach „für“ und „in“: „Österreich“, „die Schweiz“. */
  mitArtikel: string;
  /** Kurz am Handy neben der Flagge. */
  kurz: string;
  /** Vorsatz der Adresse, Deutschland ohne. */
  praefix: "" | "/at" | "/ch";
  /** Sprach- und Regionscode für `hreflang` und `og:locale`. */
  hreflang: "de-DE" | "de-AT" | "de-CH";
  waehrung: "EUR" | "CHF";
};

export const LAENDER: Record<Land, LandInfo> = {
  de: { kuerzel: "de", name: "Deutschland", mitArtikel: "Deutschland", kurz: "DE", praefix: "", hreflang: "de-DE", waehrung: "EUR" },
  at: { kuerzel: "at", name: "Österreich", mitArtikel: "Österreich", kurz: "AT", praefix: "/at", hreflang: "de-AT", waehrung: "EUR" },
  ch: { kuerzel: "ch", name: "Schweiz", mitArtikel: "die Schweiz", kurz: "CH", praefix: "/ch", hreflang: "de-CH", waehrung: "CHF" },
};

/** Welches Land eine Adresse meint: `/at/…` Österreich, `/ch/…` Schweiz, alles andere Deutschland. */
export const landAusPfad = (pfad: string): Land => {
  if (pfad === "/at" || pfad.startsWith("/at/")) return "at";
  if (pfad === "/ch" || pfad.startsWith("/ch/")) return "ch";
  return "de";
};

/** Die deutsche Grundadresse: `/at/vergleich/depot` wird `/vergleich/depot`. */
export const ohneLandPraefix = (pfad: string): string => {
  const land = landAusPfad(pfad);
  if (land === "de") return pfad;
  const rest = pfad.slice(LAENDER[land].praefix.length);
  return rest === "" ? "/" : rest;
};

/** Dieselbe Seite in einem anderen Land: `landPfad("/vergleich/depot", "at")` ist `/at/vergleich/depot`. */
export const landPfad = (pfad: string, land: Land): string => {
  const grund = ohneLandPraefix(pfad);
  if (land === "de") return grund;
  return grund === "/" ? LAENDER[land].praefix : `${LAENDER[land].praefix}${grund}`;
};

/* ------------------------------------------------------------------ Merken (Cookie) */

/** Name des Cookies, in dem die Wahl des Besuchers steht. Nur die Wahl, nie eine Kennung. */
export const LAND_COOKIE = "fm_land";
/** Ein Jahr in Sekunden. */
const EIN_JAHR = 60 * 60 * 24 * 365;

export const istLand = (wert: unknown): wert is Land => wert === "de" || wert === "at" || wert === "ch";

/** Liest die gemerkte Wahl aus einem Cookie-String (`document.cookie`). */
export const landAusCookie = (cookie: string): Land | null => {
  for (const teil of cookie.split(";")) {
    const [name, ...rest] = teil.trim().split("=");
    if (name === LAND_COOKIE) {
      const wert = rest.join("=");
      return istLand(wert) ? wert : null;
    }
  }
  return null;
};

/**
 * Der Cookie-Text für `document.cookie`. SameSite=Lax, nur die Länderwahl.
 * SN4g-11 (Elias 25.12.2026, raw/2026-12-25-elias-sn4g-04-feedback-ganze-seite-laptop-und-handy.md: „wenn ich die Webseite starte …
 * die Erkennung immer Deutschland ist. Also ein Deutscher wird niemals irgendwie wechseln müssen“): Deutschland merkt sich ein Jahr,
 * Österreich und Schweiz nur bis der Browser schließt. Wer einmal neugierig „Schweiz“ antippt, startet beim nächsten Besuch wieder
 * in Deutschland; echte Österreicher und Schweizer erkennt der Browser ohnehin (Sprache, Zeitzone). Vorher: jede Wahl ein Jahr.
 */
export const landCookieText = (land: Land): string =>
  land === "de" ? `${LAND_COOKIE}=de; Path=/; Max-Age=${EIN_JAHR}; SameSite=Lax` : `${LAND_COOKIE}=${land}; Path=/; SameSite=Lax`;

export const merkeLand = (land: Land): void => {
  try {
    document.cookie = landCookieText(land);
  } catch {
    /* Cookies gesperrt: die Wahl gilt nur für diese Seite, nichts geht kaputt. */
  }
};

export const gemerktesLand = (): Land | null => {
  try {
    return landAusCookie(document.cookie);
  } catch {
    return null;
  }
};

/* ------------------------------------------------------------------ Erkennen */

/**
 * Crawler, Vorschau-Programme und das Prerendering beim Build werden nie umgeleitet. Google kommt aus den USA und sähe
 * sonst nie die deutsche Seite; Vorschaukarten (WhatsApp, Telegram) und der Build brauchen genau die Seite, die in der
 * Adresse steht.
 */
export const istRobot = (userAgent: string, webdriver = false): boolean =>
  webdriver ||
  /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview|lighthouse|pagespeed|headless|prerender|puppeteer|chrome-lighthouse/i.test(
    userAgent,
  );

/** Ist der aktuelle Aufrufer ein Roboter (Crawler, Prerender)? Ohne Browser (Server, Test ohne Navigator) nein. */
export const istRobotImBrowser = (): boolean =>
  typeof navigator !== "undefined" && istRobot(navigator.userAgent, navigator.webdriver);

/**
 * Welches Land der Browser nahelegt, ohne dass eine Adresse an einen Dritten geht: nur wenn primäre Browsersprache und Zeitzone übereinstimmen. Das ist kein Wohnsitznachweis.
 * Bei widersprüchlichen oder fehlenden Signalen gilt Deutschland. Eine Erkennung nach IP-Adresse braucht einen Server
 * davor (Cloudflare) und steht im Plan als zweiter Schritt. Ist nichts eindeutig, gilt Deutschland.
 */
export const erkenneLand = (sprachen: readonly string[], zeitzone: string | null | undefined): Land => {
  const region = sprachen[0]?.toLowerCase();
  if (region === "de-at" && zeitzone === "Europe/Vienna") return "at";
  if ((region === "de-ch" || region === "de-li") && (zeitzone === "Europe/Zurich" || zeitzone === "Europe/Vaduz")) return "ch";
  return "de";
};

/**
 * Wo das Gerät gerade steht, nur nach der Zeitzone (LGB11, 31.12.2026). Schwächer als `erkenneLand`, darum nur für eine Zeile mit Link, nie für
 * eine Umstellung: Viele Handys in Österreich stehen auf „de-DE“ oder einer anderen Sprache und gelten sonst als Deutschland.
 */
export const landAusZeitzone = (zeitzone: string | null | undefined): Land =>
  zeitzone === "Europe/Vienna" ? "at" : zeitzone === "Europe/Zurich" || zeitzone === "Europe/Vaduz" ? "ch" : "de";

/**
 * Merkzettel „diese Sitzung wurde automatisch umgestellt“. Seit VG21 (01.12.2026) unbenutzt: Die Erkennung rechnet bei jedem
 * Aufruf neu und braucht keinen Sitzungs-Merkzettel mehr (`fm_land_geprueft` ist weg).
 */
export const SITZUNG_AUTO = "fm_land_auto";

/** Parameter in der Adresse, der das Land festlegt: `?land=de` hebt jede Umstellung auf (auch bei gesperrten Cookies). */
export const LAND_PARAMETER = "land";

/** Das Land aus `?land=…` in einer Abfrage (`location.search`), sonst null. Nur de, at, ch. */
export const landAusAbfrage = (search: string): Land | null => {
  const wert = new URLSearchParams(search).get(LAND_PARAMETER);
  return istLand(wert) ? wert : null;
};

/** Nur interne Partnerwege erhalten die ausdrücklich gewählte Landkennung; nie den externen Werbemittellink verändern. */
export const partnerLinkMitLand = (link: string, land: Land): string => {
  if (!link.startsWith("/out/")) return link;
  const url = new URL(link, "https://finanzmuslim.com");
  url.searchParams.set("land", land);
  return `${url.pathname}${url.search}${url.hash}`;
};

/**
 * Abfrage für den Wechsel in ein Land (VG21): Deutschland trägt `?land=de`, damit die stille Erkennung nicht zurückstellt, auch
 * wenn Cookies gesperrt sind. Ein anderes Land trägt kein `?land=`. `fuerRoboter` lässt `?land=` immer weg (siehe unten).
 */
export const landWechselAbfrage = (search: string, land: Land, fuerRoboter = false): string => {
  const params = new URLSearchParams(search);
  /* Seitenprüfung 2 (SEO106): Roboter folgen dem Link der Länderwahl. Mit `?land=de` entstünde für sie eine zweite Kopie jeder
     Deutschland-Seite, die sich in hreflang nicht nennt (5 Konflikte, Kopien in 3 weiteren Prüfungen). Sie bekommen die saubere
     Adresse; die Besucher behalten `?land=de`, weil nur der die stille Erkennung zurückhält. */
  if (land === "de" && !fuerRoboter) params.set("land", "de");
  else params.delete("land");
  const text = params.toString();
  return text ? `?${text}` : "";
};

/**
 * Das Land, das dieser Besucher sieht (VG21, 01.12.2026, Elias VG19-05/-06: Besucher aus Österreich still erkennen, nie fragen).
 * Reine Funktion, kein Dienst von außen, keine IP-Abfrage: Reihenfolge expliziter Länderpfad, `?land=`, tatsächlich gezeigter Vergleich beim Partnerklick, gemerktes DE,
 * übereinstimmende Browserzeichen, sonst Deutschland. Ein altes AT/CH-Cookie allein ist kein Wohnsitzsignal. Roboter sehen immer Deutschland. Ein Land ohne
 * fertigen Vergleich wird zu Deutschland, so führt die Erkennung nie auf eine Seite „in
 * Vorbereitung“.
 */
export type BesucherLandOptionen = {
  suche: string;
  /** Explizite Länderadresse bzw. bei /out die tatsächlich gezeigte Vergleichsseite. */
  pfad?: string;
  ausgangspfad?: string;
  cookie: string;
  sprachen: readonly string[];
  zeitzone: string | null | undefined;
  userAgent: string;
  webdriver?: boolean;
  hatFreigegebenes: (land: Land) => boolean;
};

/** Woher das Besucherland kommt, für die Messung (`land_quelle`). */
export type LandQuelle = "robot" | "abfrage" | "cookie" | "zeichen" | "standard" | "pfad";

export const besucherLandMitQuelle = (opt: BesucherLandOptionen): { land: Land; quelle: LandQuelle } => {
  if (istRobot(opt.userAgent, opt.webdriver)) return { land: "de", quelle: "robot" };
  const adressland = landAusPfad(opt.pfad ?? "/");
  const abfrage = landAusAbfrage(opt.suche);
  const ausgang = opt.ausgangspfad;
  const ausgangsland = landAusPfad(ausgang ?? "/");
  // Ein expliziter Länderpfad entscheidet; auf der deutschen Grundadresse gilt ein expliziter Parameter.
  // Sonst entscheidet beim Partnerklick der tatsächlich gezeigte Vergleich, nicht eine neue Browsererkennung.
  const pfadland = ausgangsland !== "de" ? ausgangsland
    : ausgang && /^\/(vergleich(?:\/|$)|vergleiche(?:\/|$)|vorlagen\/(girokonto-bonus|broker-vergleich)(?:\/|$))/.test(ausgang) ? "de" : null;
  const cookie = landAusCookie(opt.cookie);
  const erkannt = erkenneLand(opt.sprachen, opt.zeitzone);
  const land = adressland !== "de" ? adressland : abfrage ?? pfadland ?? (cookie === "de" ? "de" : erkannt);
  const quelle: LandQuelle = adressland !== "de" ? "pfad" : abfrage ? "abfrage" : pfadland ? "pfad" : cookie === "de" ? "cookie" : land === "de" ? "standard" : "zeichen";
  if (land !== "de" && !opt.hatFreigegebenes(land)) return { land: "de", quelle: "standard" };
  return { land, quelle };
};

export const besucherLand = (opt: BesucherLandOptionen): Land => besucherLandMitQuelle(opt).land;
