/**
 * Adresse des Geschäftskonto-Checks (SEO89). Eigene kleine Datei, damit Kopf der Seite, Vergleichsseite und routen.ts nicht die ganzen
 * Geschäftskonto-Daten mitziehen (Ladezeit, wie portfolioQuizPfad.ts).
 */
export const GESCHAEFT_CHECK_PFAD = "/check/geschaeftskonto";
/** Die Seiten, aus denen Leser mit Wunsch Geschäftskonto kommen (VG23-09: „wenn die Leute aus dem Geschäftskonto-Blog kommen … oder aus dem Freebie“). */
export const GESCHAEFT_BLOG_PFAD = "/blog/geschaeftskonto-fuer-muslime";
export const GESCHAEFT_FREEBIE_PFAD = "/vorlagen/geschaeftskonto-vergleich";
/**
 * Einstiege mit eigener Kennung: Knopf „Selbsttest starten“ oben rechts (Laptop) und im Handy-Menü. Keinen Kasten „Ein paar Fragen …“ auf dem
 * Vergleich: den nahm Elias bei Girokonto und Depot heraus (PH1, 15.11.: „kann raus. Dann haben wir es ein bisschen kompakter“).
 * VG23-09 (Elias 03.12.2026: „die Kennung muss wissen, wenn die Leute aus dem Geschäftskonto-Blog kommen oder aus dem Freebie“): dazu die
 * Herkunft „blog“ (Geschäftskonto-Beitrag), „freebie“ (Top 3 Geschäftskonten) und „business“ (ManyChat-Stichwort Business).
 */
export const G_EINSTIEGE = ["kopf", "menue", "blog", "freebie", "business"] as const;
export type GEinstieg = (typeof G_EINSTIEGE)[number];
export const geschaeftCheckLink = (quelle: GEinstieg) => `${GESCHAEFT_CHECK_PFAD}?quelle=${quelle}`;
/** Seiten, deren Leser ein Geschäftskonto suchen: dort führt „Selbsttest starten“ in den Selbsttest mit vorgewähltem Geschäftskonto statt in die erste Frage. */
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
 * VG24-02 (Elias: „du hast nur ein Selbsttest … Weil dann kann man den von überall machen“): Es gibt nur noch den einen Selbsttest unter
 * /check; „Geschäftskonto“ ist dort die dritte Antwort der ersten Frage. Wer mit Geschäftskonto-Herkunft kommt, hat die Frage schon
 * beantwortet: ?art=geschaeftskonto (Quelle bleibt, wenn sie ein Einstieg ist), ?quelle=business (ManyChat-Stichwort),
 * ?quelle=geschaeftskonto-blog, ?quelle=geschaeftskonto-freebie, und ?a1=geschaeft (so leitet die alte Adresse /check/geschaeftskonto weiter).
 * Alles andere null: der Selbsttest beginnt mit der ersten Frage.
 */
export type GHerkunft = GEinstieg | "homepage";
export const geschaeftEinstiegAusCheck = (
  art: string | null | undefined,
  quelle: string | null | undefined,
  a1?: string | null,
): GHerkunft | null => {
  const e = gEinstiegAus(quelle);
  if (a1 === "geschaeft") return e ?? "homepage";
  if (art === "geschaeftskonto") return e ?? "business";
  if (quelle === "business") return "business";
  if (quelle === "geschaeftskonto-blog") return "blog";
  if (quelle === "geschaeftskonto-freebie") return "freebie";
  return null;
};

/** Adresse im Selbsttest für die alte Adresse /check/geschaeftskonto: Geschäftskonto vorgewählt, die Herkunft bleibt in ?quelle=. */
export const geschaeftSelbsttestLink = (quelle: GHerkunft | string | null | undefined): string => {
  const e = gEinstiegAus(quelle);
  return `/check?start=2&a1=geschaeft${e ? `&quelle=${e}` : ""}`;
};

/** Wie bisher: Adresse der Geschäftskonto-Runde für eine Herkunft, jetzt als Weiterleitung auf den einen Selbsttest. */
export const geschaeftZielAusCheck = (art: string | null | undefined, quelle: string | null | undefined): string | null => {
  const h = geschaeftEinstiegAusCheck(art, quelle);
  return h ? geschaeftSelbsttestLink(h) : null;
};
