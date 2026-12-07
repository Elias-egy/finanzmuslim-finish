/**
 * Ein Wortlaut für „Wie entsteht die Reihenfolge?“ im Depot- und Girokonto-Vergleich, auf der Methodik-Seite und im
 * Satz über der Liste. Pflicht nach UWG § 5b Abs. 2 (Hauptkriterien und Gewichte einer Rangliste nennen) und Anhang
 * Nr. 11a (bezahlte bessere Platzierung nie ohne Hinweis). Seit 25.11.2026 (Elias VG5-05) zählt die Note nur Halal-Merkmale
 * und Kosten, je zur Hälfte; das Kriterium „Bei meinen Lesern beliebt“ ist raus und steht nirgends mehr im Text.
 * SEO115 Variante B (07.12.2026): Die Texte sagen genau, was `rangfolge.ts` tut. In die Note geht kein Geld ein. Auf die Reihenfolge wirkt der
 * Partnerlink bei gleicher Note (Depot, Girokonto, Krypto), auf Platz 1 und auf Platz 2. Die ersten Plätze stehen von Hand fest. Das Wort
 * „unabhängig“ steht für die Rangfolge nirgends, solange diese Regeln gelten.
 */

/**
 * Regel 19 der Rangfolge, Halal-Extra (Elias NP3-06 und VL1-02, 06.12.2026, `src/data/halalExtra.ts`): offen genannt, gleich für alle (UWG § 5b Abs. 2).
 */
export const HALAL_EXTRA_KURZ = "dazu 0,5 Punkte Halal-Extra für ein Halal-Angebot, das es höchstens bei zwei Anbietern gibt";
export const HALAL_EXTRA_SATZ =
  "Dazu kommt das Halal-Extra: Wer ein Halal-Angebot hat, das es in unserem Vergleich höchstens bei zwei Anbietern gibt, bekommt 0,5 Punkte auf die Note. Heute ist das die KT Bank mit Islamic Banking. Ob ein Anbieter uns Provision zahlt, zählt dafür nicht.";

/**
 * Regel 13 der Rangfolge (Elias VG5-03, 24.11.2026): Die ersten Plätze im Depot legt Elias selbst fest. Das muss der Leser
 * erfahren (UWG § 5b Abs. 2: Hauptkriterien der Rangliste nennen), sonst stimmt der Satz „In jeder Gruppe zählt die Note“ nicht.
 */
export const SPITZE_SATZ_DEPOT =
  "Die ersten sieben Plätze und sechs ihrer Noten lege ich selbst fest. Die Note von BBBank und die aller anderen Depots rechnet die Seite nach Halal-Merkmalen und Kosten.";

/**
 * Regel 15 und 18 der Rangfolge (Elias, 25.11. und 02.12.2026): Die ersten drei Plätze im Girokonto (norisbank, BBBank, Consorsbank) und ihre Noten
 * legt Elias selbst fest. Gleiche Pflicht wie beim Depot: Der Leser erfährt es über der Liste.
 */
export const SPITZE_SATZ_GIRO =
  "Die ersten drei Plätze und ihre Noten lege ich selbst fest. Alle anderen Konten rechnet die Seite nach Halal-Merkmalen und Kosten.";

/**
 * Regel 18 der Rangfolge (Elias VG21-03, 02.12.2026): Im Edelmetall-Vergleich legt Elias die ersten drei Plätze und ihre Noten selbst fest, alle anderen
 * Depots zeigen höchstens dieselbe Note. Der Leser erfährt es über der Liste (UWG § 5b Abs. 2).
 */
export const SPITZE_SATZ_EDELMETALL =
  "Die ersten drei Plätze und ihre Noten lege ich selbst fest. Alle anderen Depots rechnet die Seite nach Halal-Anlagen und Kosten pro Kauf, keines steht über diesen Noten.";

/** Regel 18 der Rangfolge: Im ETF-Sparplan-Vergleich stehen die ersten Plätze in eigener Reihenfolge (S Broker, flatex, Traders Place, Smartbroker+). */
export const SPITZE_SATZ_SPARPLAN =
  "Die ersten sechs Plätze und ihre Noten lege ich selbst fest. Alle anderen Depots rechnet die Seite nach Halal-Merkmalen und Kosten.";

/** Regel 18 der Rangfolge: Bei Krypto legt Elias die Note von Bitvavo selbst fest. */
export const SPITZE_SATZ_KRYPTO = "Die Note von Bitvavo lege ich selbst fest. Alle anderen Anbieter rechnet die Seite nach Halal-Merkmalen und Kosten.";

/** Der Satz über der Liste, vor dem Link zur Methodik. */
export const sortiertSatz = (was?: "Depot" | "Girokonto" | "Sparplan"): string =>
  (was === "Depot"
    ? `${SPITZE_SATZ_DEPOT} `
    : was === "Girokonto"
      ? `${SPITZE_SATZ_GIRO} `
      : was === "Sparplan"
        ? `${SPITZE_SATZ_SPARPLAN} `
        : "") +
  "Zuerst stehen Angebote, bei denen wir beim Anbieter geprüft haben, dass es ohne Zinsen geht, danach die mit offener Zins-Frage, ganz hinten, wer Zinsen zahlt. " +
  `Innerhalb jeder Gruppe zählt unsere Note: Halal-Merkmale und Kosten je zur Hälfte${was === "Girokonto" ? `, ${HALAL_EXTRA_KURZ}` : ""}. In die Note geht kein Geld ein. Bei gleicher Note steht zuerst, was du über unseren Link eröffnen kannst.`;

/** Antwort auf „Wie entsteht die Reihenfolge?“. */
export const reihenfolgeAntwort = (was: "Depot" | "Konto" | "Sparplan"): string => {
  const depot = was !== "Konto";
  return [
    "Die Note besteht zur Hälfte aus Halal-Merkmalen und zur Hälfte aus Kosten und Konditionen.",
    `Jedes Halal-Merkmal prüfen wir beim Anbieter.`,
    HALAL_EXTRA_SATZ,
    ...(depot
      ? [
          "Ein Halal-ETF zählt doppelt so viel wie ein Sukuk oder ein Edelmetall, Royal Mint Gold zählt wie ein ETF. Räumt dir ein Depot ab Start einen Kredit ein, zählen die Halal-Merkmale 10 % weniger.",
        ]
      : []),
    `In die Note geht kein Geld ein, auch keine Provision und kein Partnerlink.`,
    was === "Depot" ? SPITZE_SATZ_DEPOT : was === "Sparplan" ? SPITZE_SATZ_SPARPLAN : SPITZE_SATZ_GIRO,
    `Die Liste steht in drei Gruppen: zuerst alle ${depot ? "Depots" : "Konten"}, bei denen wir beim Anbieter geprüft haben, dass dein Guthaben ohne Zinsen liegt oder sich der Zins abschalten lässt, danach alle, bei denen der Anbieter dazu nichts schreibt („Offen“), ganz hinten, wer Zinsen zahlt, die sich nicht abschalten lassen. In jeder Gruppe zählt die Note, die du siehst. Bei gleicher Note steht zuerst, was du über unseren Link eröffnen kannst, ${depot ? "danach das Depot mit dem größeren Halal-Teil, dann" : "danach"} die genaue Note vor dem Runden.`,
    "Was nicht beim Anbieter geprüft ist, zählt 0 Punkte und wird nie geschätzt.",
    depot
      ? "Platz 1 bekommt nur ein Depot ohne Zinsen ab Start, das du über unseren Link eröffnen kannst. Auch Platz 2 steht bei einem Depot mit unserem Link, wenn es ein zweites gibt, bei dem wir beim Anbieter geprüft haben, dass es ohne Zinsen geht; alle übrigen stehen nach Note."
      : "Platz 1 bekommt nur ein Konto, das ohne Zinsen, ohne Dispo und ohne Kartenkredit startet und das du über unseren Link eröffnen kannst. Auch Platz 2 steht bei einem Konto mit unserem Link, wenn es ein zweites gibt, bei dem wir beim Anbieter geprüft haben, dass es ohne Zinsen geht; alle übrigen stehen nach Note.",
  ].join(" ");
};

/**
 * Geschäftskonto (VG2, 23.11.2026): Die Note besteht je zur Hälfte aus Halal-Merkmalen und Kosten. „Bei meinen Lesern beliebt“
 * gibt es hier nicht, weil es keine Eröffnungen über unsere Links gibt. Fehlt es in der Rechnung, steht es auch nicht im Text.
 */
/**
 * Regel 17 der Rangfolge (Elias VG20-01, 01.12.2026): Die ersten drei Plätze im Geschäftskonto und die Noten von Accountable, Vivid und
 * N26 legt Elias selbst fest. Gleiche Pflicht wie beim Depot (UWG § 5b Abs. 2): Der Leser erfährt es über der Liste.
 */
export const SPITZE_SATZ_GESCHAEFT =
  "Die ersten drei Plätze und die Noten von Accountable, Vivid und N26 lege ich selbst fest. Alle anderen Konten rechnet die Seite nach Halal-Merkmalen und Kosten.";

export const sortiertSatzGeschaeft = (): string =>
  `${SPITZE_SATZ_GESCHAEFT} ` +
  "Jeder Tarif steht auf einem eigenen Platz. " +
  "Zuerst stehen Konten, bei denen wir beim Anbieter geprüft haben, dass das Hauptkonto keinen Guthabenzins zahlt, danach die mit offener Zins-Frage, ganz hinten, wer Zinsen zahlt. " +
  `Innerhalb jeder Gruppe zählt unsere Note: Halal-Merkmale und Kosten je zur Hälfte, ${HALAL_EXTRA_KURZ}. In die Note geht kein Geld ein.`;

export const reihenfolgeAntwortGeschaeft = (): string =>
  [
    "Die Note besteht zur Hälfte aus Halal-Merkmalen und zur Hälfte aus Kosten und Konditionen.",
    "Zu den Halal-Merkmalen zählen Zinsen, Dispo und Karte ohne Kredit. Jedes prüfen wir beim Anbieter.",
    HALAL_EXTRA_SATZ,
    "Zu den Kosten zählen Kontoführung, Buchungen, Bargeld, Debitkarte, Unterkonten, Buchhaltung und Einlagensicherung, wie bei Finanzfluss gewichtet, ohne Tagesgeld.",
    "Zinsen, Aktionszinsen und Renditen von Geldmarktfonds zählen nie als Vorteil.",
    "In die gerechnete Note geht kein Geld ein, auch keine Provision und kein Partnerlink.",
    SPITZE_SATZ_GESCHAEFT,
    "Jeder Tarif steht auf einem eigenen Platz, auch mehrere Tarife desselben Anbieters.",
    "Die Liste steht in drei Gruppen: zuerst alle Konten, bei denen wir beim Anbieter geprüft haben, dass das Hauptkonto keinen Guthabenzins zahlt, danach alle, bei denen der Anbieter dazu nichts Ausdrückliches schreibt („Offen“), ganz hinten, wer Zinsen auf das Guthaben zahlt. In jeder Gruppe entscheidet die Note. Platz 1 bekommt nur ein Konto, das ohne Zinsen, ohne Dispo und ohne Kartenkredit startet. Platz 2 steht bei einem Konto mit unserem Link, wenn es eines gibt, bei dem wir beim Anbieter geprüft haben, dass es ohne Zinsen geht; alle übrigen stehen nach Note.",
    "Was der Anbieter bei Dispo oder Karte nicht ausdrücklich schreibt, zählt als nicht erfüllt, bis wir es beim Anbieter geprüft haben.",
  ].join(" ");
