/**
 * Adresse des Geschäftskonto-Checks (SEO89). Eigene kleine Datei, damit Kopf der Seite, Vergleichsseite und routen.ts nicht die ganzen
 * Geschäftskonto-Daten mitziehen (Ladezeit, wie portfolioQuizPfad.ts).
 */
export const GESCHAEFT_CHECK_PFAD = "/check/geschaeftskonto";
/** Die Seiten, aus denen Leser mit Wunsch Geschäftskonto kommen (VG23-09: „wenn die Leute aus dem Geschäftskonto-Blog kommen … oder aus dem Freebie“). */
export const GESCHAEFT_BLOG_PFAD = "/blog/geschaeftskonto-fuer-muslime";
export const GESCHAEFT_FREEBIE_PFAD = "/vorlagen/geschaeftskonto-vergleich";
/**
 * Einstiege mit eigener Kennung: Knopf „Match finden“ oben rechts (Laptop) und im Handy-Menü. Keinen Kasten „Ein paar Fragen …“ auf dem
 * Vergleich: den nahm Elias bei Girokonto und Depot heraus (PH1, 15.11.: „kann raus. Dann haben wir es ein bisschen kompakter“).
 * VG23-09 (Elias 03.12.2026: „die Kennung muss wissen, wenn die Leute aus dem Geschäftskonto-Blog kommen oder aus dem Freebie“): dazu die
 * Herkunft „blog“ (Geschäftskonto-Beitrag), „freebie“ (Top 3 Geschäftskonten) und „business“ (ManyChat-Stichwort Business).
 */
export const G_EINSTIEGE = ["kopf", "menue", "blog", "freebie", "business"] as const;
export type GEinstieg = (typeof G_EINSTIEGE)[number];
export const geschaeftCheckLink = (quelle: GEinstieg) => `${GESCHAEFT_CHECK_PFAD}?quelle=${quelle}`;
/** Seiten, deren Leser ein Geschäftskonto suchen: dort führt „Match finden“ in den Geschäftskonto-Check statt in den allgemeinen Check. */
export const istGeschaeftskontoSeite = (pfad: string) => /^\/vergleich\/geschaeftskonto\/?$/.test(pfad);

/**
 * Herkunft des Kopfknopfs je Seite: Vergleich bleibt „kopf“ oder „menue“ (der Knopf selbst), der Beitrag „blog“, das Freebie „freebie“.
 * Auf allen anderen Seiten null (dann gilt der allgemeine Check).
 */
export const geschaeftEinstiegFuer = (pfad: string, knopf: "kopf" | "menue"): GEinstieg | null => {
  if (istGeschaeftskontoSeite(pfad)) return knopf;
  if (/^\/blog\/geschaeftskonto-fuer-muslime\/?$/.test(pfad)) return "blog";
  if (/^\/vorlagen\/geschaeftskonto-vergleich\/?$/.test(pfad)) return "freebie";
  return null;
};

/** Ein Wert aus ?quelle= im Geschäftskonto-Check; null, wenn er keiner der Einstiege ist. */
export const gEinstiegAus = (wert: string | null | undefined): GEinstieg | null => G_EINSTIEGE.find((q) => q === wert) ?? null;

/**
 * Wer den allgemeinen Check (/check) mit Geschäftskonto-Herkunft öffnet, startet gleich auf der Geschäftskonto-Runde: ?art=geschaeftskonto
 * (Quelle bleibt, wenn sie ein Einstieg ist), ?quelle=business (ManyChat-Stichwort), ?quelle=geschaeftskonto-blog, ?quelle=geschaeftskonto-freebie.
 * Alles andere null, der Check läuft wie bisher (Normalos bekommen Geschäftskonten nicht zu sehen, Elias SEO89-01).
 */
export const geschaeftZielAusCheck = (art: string | null | undefined, quelle: string | null | undefined): string | null => {
  const e = gEinstiegAus(quelle);
  if (art === "geschaeftskonto") return geschaeftCheckLink(e ?? "business");
  if (quelle === "business") return geschaeftCheckLink("business");
  if (quelle === "geschaeftskonto-blog") return geschaeftCheckLink("blog");
  if (quelle === "geschaeftskonto-freebie") return geschaeftCheckLink("freebie");
  return null;
};
