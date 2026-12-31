import type { WissenBeitrag } from "./wissenBeitraege";

/**
 * SEO106 B7 (Prüfung 10 M3, 05.12.2026): zwei Seiten, die nur im Zweig stehen und nicht mit dem nächsten Release live gehen.
 *
 * /blog/scalable-capital-vs-trade-republic und /blog/s-broker-vs-trade-republic waren nie auf main. Plan v3 Abschnitt 9 Zeile B6 will die
 * S-Broker-Seite heraus und Scalable gegen Trade Republic mit dem Title „Scalable Capital vs Trade Republic 2026“ und einer H1 ohne
 * „für Muslime“. Dieser Umbau ist nicht gebaut. Bis dahin sind beide Seiten aus allem genommen, was sie veröffentlichen würde:
 * Route in App.tsx, routen.ts (Sitemap, Prerender, IndexNow-Liste), public/sitemap.xml, public/llms.txt, public/rss.xml (aus dem Register),
 * Register `wissenBeitraege` (Blog-Übersicht, Weiterlesen), Menü `navData.ts`, Startseite (früher Index.tsx, BESTE_BEITRAEGE), Link auf der Bank-Seite.
 * Die Seiten-Dateien und ihre Tests bleiben liegen.
 *
 * Wiedereinhängen (erst nach B6 und frischem Prüfer):
 * 1. `src/App.tsx`: die zwei `lazy`-Importe und die zwei `<Route>` wieder einsetzen (Stand 2d46c55a, Z. 74, 76, 209, 210).
 * 2. `src/data/routen.ts`: die zwei Einträge aus `ROUTEN_ZURUECK` unten in `festeRouten` zurück (Stand 2d46c55a Z. 102 und 106).
 * 3. `src/data/wissenBeitraege.ts`: die Einträge aus `BEITRAEGE_ZURUECK` an ihre alte Stelle (nach „halal-etfs“ und nach „trade-republic-halal“).
 * 4. `src/components/site/navData.ts` (Investieren): `{ label: "Scalable Capital vs Trade Republic", to: "/blog/scalable-capital-vs-trade-republic" }`.
 * 5. `src/pages/StartNeu.tsx` (früher Index.tsx, BESTE_BEITRAEGE): „scalable-capital-vs-trade-republic“ nach „halal-etfs“.
 * 6. `public/llms.txt` (Abschnitt Beiträge) zwei Zeilen, dann `node scripts/rss.mjs` und `node scripts/sitemap.mjs`, `git diff` lesen.
 * 7. Bank-Seite `src/pages/blog/IslamischeBankDeutschland.tsx` (Eintrag Trade Republic) den Link „Scalable Capital vs Trade Republic“ wieder dazu.
 * 8. `src/data/wissenBeitraege.test.ts` liest die Namen dann wieder aus dem Register.
 * Unverändert gelassen, weil sie nichts veröffentlichen: `SiteHeader.tsx` (Kopfknopf je Adresse), `bestenlisteBase44.tsx` RUBRIK_JE_BEITRAG
 * (Rubrik über dem Titel der Seite selbst), `titelbilder.ts`, `ankertexte.ts`. Der Link auf /blog/scalable-capital-vs-trade-republic in
 * `HalalInvestieren.tsx` bleibt, weil diese Seite in B7 nicht geändert werden durfte (Notiz pruefung10-bau.md).
 */
/*
 * SEO118 Runde 14 (09.12.2026), Elias SEO118-07 (Vault raw/2026-12-09-elias-seo118-07-freigabe-feedback-fuenf-beitraege.md): „Ich würde unsere Nummer eins S Broker auf eins
 * packen … So ist sogar besser, dass Trade Republic in der Mitte ist.“ Nach dem Umbau (S Broker in jeder Tabelle und Übersicht zuerst) sind beide Seiten wieder eingehängt:
 * Route in App.tsx, routen.ts, Register wissenBeitraege, llms.txt, Sitemap und Feed (Schritte 1 bis 3, 6 und 8 oben). Menü, Startseite und Link auf der Bank-Seite
 * (Schritte 4, 5, 7) sind nicht zurückgestellt worden, sie bleiben eine eigene Entscheidung. Die Listen bleiben als leere Hülle für die Tests.
 */
export const ZURUECKGESTELLT: readonly string[] = [];

export const ROUTEN_ZURUECK: readonly { pfad: string; quelle: string[]; changefreq: string; prioritaet: string }[] = [];

export const BEITRAEGE_ZURUECK: WissenBeitrag[] = [];

/**
 * SEO108 (06.12.2026), Elias (raw/2026-12-06-elias-seo108-01-struktur-wie-andere-bank-seite-hooks-antworten-semrush-behalten.md Z. 7): „Erfahrung aber noch nicht
 * live, weil ich möchte ja meinen eigenen, meinen eigenen Test live schalten. Das kann warten.“ und w4 „Traders Place Erfahrungen. … Das ist doch voll irrelevant“.
 * Bericht data/seo/seo108/bericht-livegang.md Abschnitt 3 Zeile 1. Anders als ZURUECKGESTELLT bleiben die Routen in App.tsx (Auftrag Hauptsitzung SEO108): Die Seiten
 * sind erreichbar, aber vorgerendert mit „noindex“ (routen.ts nichtIndexiert) und stehen in keiner Sitemap, keinem Register (Blog-Übersicht, Weiterlesen),
 * keinem Feed und nicht in llms.txt. Kein Beitrag, der live geht, verlinkt sie (Test vergleichBlogLinks und je Seite).
 * Wiedereinhängen: Einträge unten zurück ins Register, die Adressen aus nichtIndexiert zurück in festeRouten (routen.ts), llms.txt, dann node scripts/rss.mjs und
 * node scripts/sitemap.mjs.
 */
/* SEO118 Runde 14 (09.12.2026), Elias SEO118-07 (Freigabe nach Umsetzung): KT Bank und Norisbank Erfahrungen sind frei (Liste Vault data/seo/seo118/runde14a.md), Traders Place bleibt draußen. */
export const ERFAHRUNG_NICHT_LIVE: readonly string[] = ["/blog/traders-place-erfahrungen"];

/**
 * Elias, Rückmeldung zum ersten Release (06.12.2026): Der Halal-Kredit-Guide (/blog/halal-kredit, Datei src/pages/wissen/HalalKreditOhneZinsen.tsx) geht nicht
 * mit dem ersten Release live. Gleicher Weg wie bei den Erfahrungsseiten: Route bleibt, vorgerendert mit „noindex“ (routen.ts nichtIndexiert), keine Sitemap,
 * kein Register (Blog-Übersicht, Weiterlesen), kein Feed, nicht in llms.txt, kein Beitrag verlinkt ihn (Test wissenBeitraege.test.ts).
 * Die Seiten-Datei bleibt liegen. Wiedereinhängen: Eintrag unten zurück ins Register an die alte Stelle (nach „dispo-und-schulden“), die Adresse aus nichtIndexiert
 * zurück in festeRouten (routen.ts, `wissenBeitrag("halal-kredit", "HalalKreditOhneZinsen.tsx")`), die Links zurück (git log dieser Änderung), llms.txt, dann
 * node scripts/rss.mjs und node scripts/sitemap.mjs.
 */
/* SEO118 Runde 14 (09.12.2026): /blog/halal-kredit ist frei (Elias SEO118-07), Eintrag zurück im Register nach „dispo-und-schulden“, Adresse in festeRouten. */
export const RATGEBER_NICHT_LIVE: readonly string[] = [];

const RATGEBER_BEITRAEGE_NICHT_LIVE: WissenBeitrag[] = [];

export const BEITRAEGE_NICHT_LIVE: WissenBeitrag[] = [
  { slug: "traders-place-erfahrungen", name: "Traders Place Erfahrungen 2026: was Kunden über Depot, App und Service sagen", motiv: "handy", desc: "Sieh, was Kunden über Traders Place sagen, was das Depot kostet und welchen Platz es im Vergleich hat.", thema: "Investieren", datum: "6. Dezember 2026" },
  ...RATGEBER_BEITRAEGE_NICHT_LIVE,
];
