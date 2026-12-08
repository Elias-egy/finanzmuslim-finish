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

/**
 * SEO108 (06.12.2026), Elias (raw/2026-12-06-elias-seo108-01-struktur-wie-andere-bank-seite-hooks-antworten-semrush-behalten.md Z. 7): „Erfahrung aber noch nicht
 * live, weil ich möchte ja meinen eigenen, meinen eigenen Test live schalten. Das kann warten.“ und w4 „Traders Place Erfahrungen. … Das ist doch voll irrelevant“.
 * Bericht data/seo/seo108/bericht-livegang.md Abschnitt 3 Zeile 1. Anders als ZURUECKGESTELLT bleiben die Routen in App.tsx (Auftrag Hauptsitzung SEO108): Die Seiten
 * sind erreichbar, aber vorgerendert mit „noindex“ (routen.ts nichtIndexiert) und stehen in keiner Sitemap, keinem Register (Blog-Übersicht, Weiterlesen),
 * keinem Feed und nicht in llms.txt. Kein Beitrag, der live geht, verlinkt sie (Test vergleichBlogLinks und je Seite).
 * Wiedereinhängen: Einträge unten zurück ins Register, die Adressen aus nichtIndexiert zurück in festeRouten (routen.ts), llms.txt, dann node scripts/rss.mjs und
 * node scripts/sitemap.mjs.
 */
export const ERFAHRUNG_NICHT_LIVE = ["/blog/kt-bank-erfahrungen", "/blog/norisbank-erfahrungen", "/blog/traders-place-erfahrungen"] as const;

/**
 * Elias, Rückmeldung zum ersten Release (06.12.2026): Der Halal-Kredit-Guide (/blog/halal-kredit, Datei src/pages/wissen/HalalKreditOhneZinsen.tsx) geht nicht
 * mit dem ersten Release live. Gleicher Weg wie bei den Erfahrungsseiten: Route bleibt, vorgerendert mit „noindex“ (routen.ts nichtIndexiert), keine Sitemap,
 * kein Register (Blog-Übersicht, Weiterlesen), kein Feed, nicht in llms.txt, kein Beitrag verlinkt ihn (Test wissenBeitraege.test.ts).
 * Die Seiten-Datei bleibt liegen. Wiedereinhängen: Eintrag unten zurück ins Register an die alte Stelle (nach „dispo-und-schulden“), die Adresse aus nichtIndexiert
 * zurück in festeRouten (routen.ts, `wissenBeitrag("halal-kredit", "HalalKreditOhneZinsen.tsx")`), die Links zurück (git log dieser Änderung), llms.txt, dann
 * node scripts/rss.mjs und node scripts/sitemap.mjs.
 */
export const RATGEBER_NICHT_LIVE = ["/blog/halal-kredit"] as const;

const RATGEBER_BEITRAEGE_NICHT_LIVE: WissenBeitrag[] = [
  { slug: "halal-kredit-ohne-zinsen", name: "Halal Kredit 2026: Wo du Geld ohne Zinsen leihen kannst", motiv: "kredit", pfad: "/blog/halal-kredit", desc: "Sieh, wo du fürs Studium oder eine große Ausgabe Geld ohne Zinsen leihst und was die KT Bank anbietet.", thema: "Alltag", datum: "6. Dezember 2026" },
];

export const BEITRAEGE_NICHT_LIVE: WissenBeitrag[] = [
  { slug: "kt-bank-erfahrungen", name: "KT Bank Erfahrungen 2026: was Kunden über Girokonto, App und Kosten sagen", motiv: "karte", desc: "Sieh, was Kunden über das Girokonto der KT Bank sagen und was es kostet.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "norisbank-erfahrungen", name: "Norisbank Erfahrungen 2026: was Kunden über Girokonto, App und Service sagen", motiv: "karte", desc: "Sieh, was Kunden über das Girokonto der Norisbank sagen und was es kostet.", thema: "Alltag", datum: "6. Dezember 2026" },
  { slug: "traders-place-erfahrungen", name: "Traders Place Erfahrungen 2026: was Kunden über Depot, App und Service sagen", motiv: "handy", desc: "Sieh, was Kunden über Traders Place sagen, was das Depot kostet und welchen Platz es im Vergleich hat.", thema: "Investieren", datum: "6. Dezember 2026" },
  ...RATGEBER_BEITRAEGE_NICHT_LIVE,
];
