/**
 * Ein Wortlaut für „Wie entsteht die Reihenfolge?“ im Depot- und Girokonto-Vergleich und im Satz über der Liste. Pflicht nach UWG § 5b Abs. 2
 * (Hauptkriterien und Gewichte einer Rangliste nennen). Die Note zählt nur Halal-Merkmale und Kosten, je zur Hälfte (seit 25.11.2026, Elias VG5-05).
 * Stand 07.12.2026 (Elias SEO115-09): Der Satz zur Unabhängigkeit steht nur einmal je Seite, in der Antwort auf „Wie entsteht die Reihenfolge?“ und auf
 * der Methodik-Seite, nicht im Satz über der Liste. Kein Satz über Abweichungen von der Note, Handarbeit oder Partnerlinks.
 */

/**
 * Regel 19 der Rangfolge, Halal-Extra (Elias NP3-06 und VL1-02, 06.12.2026, `src/data/halalExtra.ts`): offen genannt, gleich für alle (UWG § 5b Abs. 2).
 */
export const HALAL_EXTRA_KURZ = "dazu 0,5 Punkte Halal-Extra für ein Halal-Angebot, das es höchstens bei zwei Anbietern gibt";
export const HALAL_EXTRA_SATZ =
  "Dazu kommt das Halal-Extra: Wer ein Halal-Angebot hat, das es in unserem Vergleich höchstens bei zwei Anbietern gibt, bekommt 0,5 Punkte auf die Note. Heute ist das die KT Bank mit Islamic Banking.";

/**
 * Der eine Satz zur Unabhängigkeit (Elias, 07.12.2026, SEO115-09): ruhig, ohne Schlagwort, einmal je Seite. Er ist wahr, weil `src/lib/unabhaengig.test.ts`
 * jede Liste mit und ohne Partnerlinks rechnet und dieselbe Reihenfolge verlangt.
 */
export const UNABHAENGIG_SATZ = "Ob ein Anbieter uns eine Provision zahlt, hat keinen Einfluss auf Note oder Platz.";

/** Der Satz über der Liste, vor dem Link zur Methodik. */
export const sortiertSatz = (was?: "Depot" | "Girokonto" | "Sparplan"): string =>
  "Zuerst stehen Angebote, bei denen wir beim Anbieter geprüft haben, dass es ohne Zinsen geht, danach die mit offener Zins-Frage, ganz hinten, wer Zinsen zahlt. " +
  `Innerhalb jeder Gruppe zählt unsere Note: Halal-Merkmale und Kosten je zur Hälfte${was === "Girokonto" ? `, ${HALAL_EXTRA_KURZ}` : ""}.`;

/** Antwort auf „Wie entsteht die Reihenfolge?“. */
export const reihenfolgeAntwort = (was: "Depot" | "Konto" | "Sparplan", opt: { at?: boolean; zusatz?: string } = {}): string => {
  const depot = was !== "Konto";
  /* Österreich: kein Halal-Extra (es gilt nur für die KT Bank in Deutschland), „Überziehungsrahmen“ statt „Dispo“, Zusatzsatz vor dem Satz zur Unabhängigkeit. */
  const dispo = opt.at ? "Überziehungsrahmen" : "Dispo";
  return [
    "Die Note besteht zur Hälfte aus Halal-Merkmalen und zur Hälfte aus Kosten und Konditionen.",
    `Jedes Halal-Merkmal prüfen wir beim Anbieter.`,
    depot || opt.at ? "" : HALAL_EXTRA_SATZ,
    depot
      ? "Jede kaufbare Halal-Anlage zählt einen Punkt, ein Fonds mit Ausgabeaufschlag weniger (mit Rabatt 0,75 Punkte, voller oder unbekannter Aufschlag 0,5 Punkte), Royal Mint Gold 1,75 Punkte. Räumt dir ein Depot ab Start einen Kredit ein, zählen die Halal-Merkmale 10 % weniger."
      : `Räumt dir ein Girokonto ab Start einen ${dispo} ein, den du abschalten kannst, zählen die Halal-Merkmale 10 % weniger.`,
    `Startet das ${depot ? "Depot" : "Konto"} mit Zinsen und du musst sie selbst abschalten, zählen die Halal-Merkmale nur halb.`,
    `Die Liste steht in drei Gruppen: zuerst alle ${depot ? "Depots" : "Konten"}, bei denen wir beim Anbieter geprüft haben, dass dein Guthaben ohne Zinsen liegt oder sich der Zins abschalten lässt, danach alle, bei denen der Anbieter dazu nichts schreibt („Offen“), ganz hinten, wer Zinsen zahlt, die sich nicht abschalten lassen. In jeder Gruppe zählt ${depot ? "die genaue Note" : "die Note, die du siehst"}.`,
    depot ? "" : "Bei gleicher angezeigter Note entscheidet die genaue Note.",
    "Was nicht beim Anbieter geprüft ist, zählt 0 Punkte und wird nie geschätzt.",
    depot ? "Platz 1 bekommt nur ein Depot ohne Zinsen ab Start." : `Platz 1 bekommt nur ein Girokonto, das ohne Zinsen, ohne ${dispo} und ohne Kartenkredit startet.`,
    opt.zusatz ?? "",
    UNABHAENGIG_SATZ,
  ]
    .filter(Boolean)
    .join(" ");
};

/**
 * Geschäftskonto (VG2, 23.11.2026): Die Note besteht je zur Hälfte aus Halal-Merkmalen und Kosten. „Bei meinen Lesern beliebt“
 * gibt es hier nicht, weil es keine Eröffnungen über unsere Links gibt. Fehlt es in der Rechnung, steht es auch nicht im Text.
 */
export const sortiertSatzGeschaeft = (): string =>
  "Jeder Tarif steht auf einem eigenen Platz. " +
  "Zuerst stehen Konten, bei denen wir beim Anbieter geprüft haben, dass das Hauptkonto keinen Guthabenzins zahlt, danach die mit offener Zins-Frage, ganz hinten, wer Zinsen zahlt. " +
  `Innerhalb jeder Gruppe zählt unsere Note: Halal-Merkmale und Kosten je zur Hälfte, ${HALAL_EXTRA_KURZ}.`;

export const reihenfolgeAntwortGeschaeft = (): string =>
  [
    "Die Note besteht zur Hälfte aus Halal-Merkmalen und zur Hälfte aus Kosten und Konditionen.",
    "Zu den Halal-Merkmalen zählen Zinsen, Dispo und Karte ohne Kredit. Jedes prüfen wir beim Anbieter.",
    HALAL_EXTRA_SATZ,
    "Zu den Kosten zählen Kontoführung, Buchungen, Bargeld, Debitkarte, Unterkonten, Buchhaltung und Einlagensicherung, wie bei Finanzfluss gewichtet, ohne Tagesgeld.",
    "Zinsen, Aktionszinsen und Renditen von Geldmarktfonds zählen nie als Vorteil.",
    "Jeder Tarif steht auf einem eigenen Platz, auch mehrere Tarife desselben Anbieters.",
    "Die Liste steht in drei Gruppen: zuerst alle Konten, bei denen wir beim Anbieter geprüft haben, dass das Hauptkonto keinen Guthabenzins zahlt, danach alle, bei denen der Anbieter dazu nichts Ausdrückliches schreibt („Offen“), ganz hinten, wer Zinsen auf das Guthaben zahlt. In jeder Gruppe entscheidet die Note.",
    "Was der Anbieter bei Dispo oder Karte nicht ausdrücklich schreibt, zählt als nicht erfüllt, bis wir es beim Anbieter geprüft haben.",
    UNABHAENGIG_SATZ,
  ].join(" ");
