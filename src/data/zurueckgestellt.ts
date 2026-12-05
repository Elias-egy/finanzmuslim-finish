import type { WissenBeitrag } from "./wissenBeitraege";

/**
 * SEO106 B7 (Prüfung 10 M3, 05.12.2026): zwei Seiten, die nur im Zweig stehen und nicht mit dem nächsten Release live gehen.
 *
 * /blog/scalable-capital-vs-trade-republic und /blog/s-broker-vs-trade-republic waren nie auf main. Plan v3 Abschnitt 9 Zeile B6 will die
 * S-Broker-Seite heraus und Scalable gegen Trade Republic mit dem Title „Scalable Capital vs Trade Republic 2026“ und einer H1 ohne
 * „für Muslime“. Dieser Umbau ist nicht gebaut. Bis dahin sind beide Seiten aus allem genommen, was sie veröffentlichen würde:
 * Route in App.tsx, routen.ts (Sitemap, Prerender, IndexNow-Liste), public/sitemap.xml, public/llms.txt, public/rss.xml (aus dem Register),
 * Register `wissenBeitraege` (Blog-Übersicht, Weiterlesen), Menü `navData.ts`, Startseite `Index.tsx` BESTE_BEITRAEGE, Link auf der Bank-Seite.
 * Die Seiten-Dateien und ihre Tests bleiben liegen.
 *
 * Wiedereinhängen (erst nach B6 und frischem Prüfer):
 * 1. `src/App.tsx`: die zwei `lazy`-Importe und die zwei `<Route>` wieder einsetzen (Stand 2d46c55a, Z. 74, 76, 209, 210).
 * 2. `src/data/routen.ts`: die zwei Einträge aus `ROUTEN_ZURUECK` unten in `festeRouten` zurück (Stand 2d46c55a Z. 102 und 106).
 * 3. `src/data/wissenBeitraege.ts`: die Einträge aus `BEITRAEGE_ZURUECK` an ihre alte Stelle (nach „halal-etfs“ und nach „trade-republic-halal“).
 * 4. `src/components/site/navData.ts` (Investieren): `{ label: "Scalable Capital vs Trade Republic", to: "/blog/scalable-capital-vs-trade-republic" }`.
 * 5. `src/pages/Index.tsx` BESTE_BEITRAEGE: „scalable-capital-vs-trade-republic“ nach „halal-etfs“.
 * 6. `public/llms.txt` (Abschnitt Beiträge) zwei Zeilen, dann `node scripts/rss.mjs` und `node scripts/sitemap.mjs`, `git diff` lesen.
 * 7. Bank-Seite `src/pages/blog/IslamischeBankDeutschland.tsx` (Eintrag Trade Republic) den Link „Scalable Capital vs Trade Republic“ wieder dazu.
 * 8. `src/data/wissenBeitraege.test.ts` liest die Namen dann wieder aus dem Register.
 * Unverändert gelassen, weil sie nichts veröffentlichen: `SiteHeader.tsx` (Kopfknopf je Adresse), `bestenlisteBase44.tsx` RUBRIK_JE_BEITRAG
 * (Rubrik über dem Titel der Seite selbst), `titelbilder.ts`, `ankertexte.ts`. Der Link auf /blog/scalable-capital-vs-trade-republic in
 * `HalalInvestieren.tsx` bleibt, weil diese Seite in B7 nicht geändert werden durfte (Notiz pruefung10-bau.md).
 */
export const ZURUECKGESTELLT = ["/blog/scalable-capital-vs-trade-republic", "/blog/s-broker-vs-trade-republic"] as const;

export const ROUTEN_ZURUECK = [
  { pfad: "/blog/scalable-capital-vs-trade-republic", quelle: ["src/pages/blog/ScalableVsTradeRepublic.tsx", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/blog/s-broker-vs-trade-republic", quelle: ["src/pages/blog/SBrokerVsTradeRepublic.tsx", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
] as const;

export const BEITRAEGE_ZURUECK: WissenBeitrag[] = [
  { slug: "scalable-capital-vs-trade-republic", name: "Scalable Capital vs Trade Republic vs S Broker: Welches Depot ist das beste für Muslime in 2026?", motiv: "handy", desc: "Sieh, wo du als Muslim die meisten Halal ETFs ohne Zinsen kaufst und was die Order kostet.", thema: "Investieren", datum: "4. Dezember 2026" },
  { slug: "s-broker-vs-trade-republic", name: "S Broker vs Trade Republic vs Smartbroker+: Welches Depot ist das beste für Muslime in 2026?", motiv: "handy", desc: "Sieh, wo du als Muslim die meisten Halal ETFs ohne Zinsen kaufst und was die Order bei den drei kostet.", thema: "Investieren", datum: "4. Dezember 2026" },
];
