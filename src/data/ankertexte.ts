
/**
 * Ankertexte der Textlinks in den Blogbeiträgen auf die Vergleiche (SEO81, nach data/seo/LINKS.md „Ankertexte ohne Suchwort“,
 * Google liest am Ankertext, wofür die Zielseite steht). Nur hier ändern: Aufruf-Kasten, Zeile unter der Überschrift
 * und die Textlinks in den Beiträgen holen den Text von hier.
 * Krypto und Screening-Apps stehen bewusst nicht hier, ihre Anker sind noch nicht umbenannt (Krypto: Regelbuch seo-und-blog, Nie:
 * „Keine Werbung für Krypto“).
 * SEO106 (Linkplan): Girokonto trägt das Zielwort „halal girokonto“ wortgleich, Geschäftskonto und ETF-Sparplan sind neu. Depot und
 * Edelmetalle bleiben als Abwandlung (seit SEO106 K-Titel heißt die Seite „Edelmetalle kaufen 2026: Gold und Silber im Depot-Vergleich“, Vault
 * beitragsplan/titel/titel.tsv; vorher „Halal Gold kaufen im Depot Vergleich 2026“); die wortgleichen Texte stehen im
 * Fuß, im Menü und am Ende der Vergleiche.
 * SEO106 K-Korr4 (Prüfung 5, S4): ohne den angehängten Zusatz „für Muslime“ (Elias SEO106-15: „für Muslime, das hast du jetzt überall als
 * festgesetzt“), wortgleich zum Fuß. Test titelOhneFuerMuslime prüft das.
 */
export const ANKER_VERGLEICH = {
  "/vergleich/depot": "Die besten Halal-Depots im Vergleich",
  "/vergleich/girokonto": "Halal Girokonto Vergleich",
  "/vergleich/edelmetalle": "Edelmetalle kaufen: Depots im Vergleich",
  "/vergleich/geschaeftskonto": "Geschäftskonto Vergleich",
  "/vergleich/etf-sparplan": "ETF Sparplan Vergleich",
} as const;

/**
 * Ankertext eines Beitrags, den die Vergleiche verlinken (SEO85): Das Wort „trade republic alternative“ gehört der Kaufseite
 * /blog/trade-republic-halal (B1 Paket 1). SEO107 E3: der Anker ist jetzt der Title-Tag der Seite („Trade Republic Zinsen deaktivieren: ist es dann halal?“),
 * weil Linktext und Titel der Zielseite gleich sind (Regel 27). Bewusst getrennt von ANKER_VERGLEICH, das nur die Vergleichsseiten zählt.
 */
/** Zahl der ETFs im Beitrag /blog/halal-etf (ohne den Sukuk-ETF). Hier fest, weil diese Datei keine Vergleichsdaten laden darf (beitragSeiteGewicht.test.ts); ankertexteBeitraege.test.ts hält sie gleich der Liste der Seite. */
export const HALAL_ETF_ANZAHL = 7;

export const ANKER_BEITRAG = {
  /* SEO107 E3 (Regel 27, Linktext = Titel der Zielseite): der Title-Tag der Seite, der Test ankertexteBeitraege.test.tsx hält beide gleich. */
  /* SEO117 R4: Title-Tag „Trade Republic halal? …“ (funnel-landkarte Rang 14). */
  "/blog/trade-republic-halal": "Trade Republic halal? Zinsen deaktivieren in der App 2026",
  /* GS1 Nr. 4: Title-Tag von /blog/revolut-halal. */
  "/blog/revolut-halal": "Revolut halal? Zinsen, Staking und Aktien im Check 2026",
  /* GS1 Nr. 5: Title-Tag von /blog/n26-halal. */
  "/blog/n26-halal": "N26 halal? Zinsen, Dispo und Aktien im Check 2026",
  /* GS2 Nr. 7: Title-Tag von /blog/vermoegenswirksame-leistungen-halal. */
  "/blog/vermoegenswirksame-leistungen-halal": "Vermögenswirksame Leistungen halal 2026: Depots und Zulage",
  /* Title-Tag von /blog/halal-etf, die Zahl HALAL_ETF_ANZAHL wie in HalalEtf.tsx (TITLE_TAG); für Fuß, Menü und Karten mit kurzem Platz. */
  "/blog/halal-etf": `Halal ETF 2026: die ${HALAL_ETF_ANZAHL} besten Islamic ETFs im Vergleich`,
  "/blog/scalable-capital-vs-trade-republic": "Scalable Capital vs Trade Republic",
} as const;

/**
 * SEO118 R10 (09.12.2026, bauliste-runde10.md B4c und B5): Ankertexte auf die Vergleiche für Österreich, wortgleich mit dem Namen der Zielseite (Regel 27), wie Runde 8
 * auf /blog/trade-republic-alternative („Depot Vergleich Österreich 2026“). Girokonto und Depot: H1 aus src/data/land/oesterreich.ts (`titel`, Test ankertexteBeitraege);
 * ETF-Sparplan: die Seite erbt die H1 des deutschen Vergleichs („ETF Sparplan Vergleich 2026“), darum der Title-Tag „ETF Sparplan Vergleich 2026 (Österreich)“ (live per curl 09.12.2026).
 */
export const ANKER_OESTERREICH = {
  "/at/vergleich/girokonto": "Girokonto Vergleich Österreich 2026",
  "/at/vergleich/depot": "Depot Vergleich Österreich 2026",
  "/at/vergleich/etf-sparplan": "ETF Sparplan Vergleich 2026 (Österreich)",
} as const;
