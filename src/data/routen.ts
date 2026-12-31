import { CHECK_AUSBAU } from "@/config/checkAusbau";
import { VERGLEICH_PFAD } from "@/lib/vergleichAdresse";
import { halalAnlagen } from "@/data/halalAnlagen";
import { optinAdressen } from "@/data/optin";
import { AUFBAU_KONTO, KONTO_FERTIG_PFAD } from "@/config/aufbauKonto";
import { ENTFERNTE_FREEBIE_ADRESSEN } from "@/data/entfernteFreebies";
import { ALTE_GUIDE_SCHLUESSEL } from "@/data/alteGuideAdressen";
import { partnerLinks } from "@/data/partnerLinks";
import { START_LINKS } from "@/data/startLinks";
import { startPartner, startSeiteOffen } from "./investmentStart";
import { deals } from "./deals";
import { PLAN_PFAD } from "./portfolioPlan";
import { QUIZ_PFAD } from "./portfolioQuizPfad";
import { GESCHAEFT_CHECK_PFAD } from "./geschaeftskontoCheckPfad";
import { BOYKOTT_PFAD } from "./boykottListe";
import { BF_VOLL_PFAD } from "./boykottfreiPfad";
import { GOLD_PFAD } from "./goldPlan";
import { ETF_PFAD } from "./etfPlan";
import { SUKUK_PFAD } from "./sukukPlan";
import { ERFAHRUNG_NICHT_LIVE, RATGEBER_NICHT_LIVE } from "./zurueckgestellt";
import { ausgaben, ausgabePfad } from "./newsletterAusgaben";
import { anbieterSeiten } from "./anbieterSeiten";
import { depotNummerEinsZiel } from "@/lib/depotNummerEins";
import { LAND_VERGLEICHE, landFreigegeben, landHatFreigegebenes } from "@/data/land";
import { landPfad, type Land } from "@/lib/land";

/**
 * Die eine Liste aller öffentlichen, indexierbaren Adressen.
 *
 * Warum es diese Datei gibt: Vorher wurde die Sitemap von Hand gepflegt. Beim
 * letzten Abgleich fehlten acht echte Seiten, darunter der Depot-Vergleich.
 * Eine Liste, die jemand nachtragen muss, ist irgendwann falsch. Jetzt lesen
 * Sitemap-Erzeugung und Prerendering aus dieser Datei, und die Anlagenseiten
 * entstehen direkt aus `halalAnlagen`. Eine neue Anlage steht damit automatisch
 * in der Sitemap und wird automatisch vorgerendert.
 *
 * Was hier NICHT hineingehört:
 *
 * - Zweitschreibweisen derselben Seite. `/zakatrechner` und `/zakat-rechner`
 *   zeigen dasselbe, in die Sitemap gehört nur die kanonische Adresse, die
 *   auch im Canonical steht.
 * - Weiterleitungen wie `/wissen` oder `/wissen/was-ist-riba`. Sie haben keinen
 *   eigenen Inhalt.
 * - `/out/name`. Das sind Partner-Weiterleitungen, sie dürfen nicht in den
 *   Index und stehen deshalb auch nicht in der Sitemap.
 * - `/dein-investmentstart`. Die Seite setzt noindex.
 * - Die Fehlerseite.
 *
 * `quelle` nennt die Dateien, aus denen der sichtbare Inhalt stammt. Daraus
 * entsteht das lastmod: das Datum der letzten echten Änderung an diesen
 * Dateien, nicht das Datum des Builds.
 */

export type Route = {
  /** Kanonischer Pfad mit führendem Slash, ohne Schrägstrich am Ende. */
  pfad: string;
  /** Dateien, deren Inhalt die Seite zeigt. Basis für lastmod. */
  quelle: string[];
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  prioritaet: string;
};

/** Ein Beitrag im Blog. `slug` ist die Adresse, nicht immer der Schlüssel im Register (sind-aktien-haram). */
const wissenBeitrag = (slug: string, datei: string): Route => ({
  pfad: `/blog/${slug}`,
  quelle: [`src/pages/wissen/${datei}`, "src/components/BeitragSeite.tsx"],
  changefreq: "monthly",
  prioritaet: "0.7",
});

const rechner = (pfad: string, datei: string): Route => ({
  pfad,
  quelle: [`src/pages/${datei}`, "src/components/RechnerSeite.tsx"],
  changefreq: "monthly",
  prioritaet: "0.8",
});

/** Alles außer den Anlagen-Detailseiten. Reihenfolge = Reihenfolge im XML. */
export const festeRouten: Route[] = [
  { pfad: "/", quelle: ["src/pages/StartNeu.tsx"], changefreq: "weekly", prioritaet: "1.0" },
  // /guide steht nicht mehr hier: noindex seit SEO92 (Elias 30.11.2026: „Nein, ich würde mal sagen nicht.“), siehe nichtIndexiert.

  { pfad: "/halal-anlagen", quelle: ["src/pages/HalalAnlagen.tsx", "src/data/halalAnlagen.ts"], changefreq: "weekly", prioritaet: "0.9" },
  { pfad: "/vergleiche", quelle: ["src/pages/Vergleiche.tsx"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/vergleich/depot", quelle: ["src/pages/VergleichDepot.tsx", "src/data/brokerVergleich.ts"], changefreq: "monthly", prioritaet: "0.9" },
  { pfad: "/vergleich/girokonto", quelle: ["src/pages/VergleichGirokonto.tsx", "src/data/girokontoVergleich.ts"], changefreq: "monthly", prioritaet: "0.9" },
  { pfad: "/vergleich/geschaeftskonto", quelle: ["src/pages/VergleichGeschaeftskonto.tsx", "src/data/geschaeftskontoVergleich.ts"], changefreq: "monthly", prioritaet: "0.9" },
  { pfad: "/vergleich/krypto", quelle: ["src/pages/VergleichKrypto.tsx", "src/data/kryptoVergleich.ts"], changefreq: "monthly", prioritaet: "0.9" },
  { pfad: "/vergleich/screening-apps", quelle: ["src/pages/VergleichScreener.tsx", "src/data/screenerVergleich.ts"], changefreq: "monthly", prioritaet: "0.9" },
  { pfad: "/vergleich/steuersoftware", quelle: ["src/pages/VergleichSteuersoftware.tsx", "src/data/steuersoftwareVergleich.ts"], changefreq: "monthly", prioritaet: "0.9" },
  { pfad: "/vergleich/edelmetalle", quelle: ["src/pages/VergleichEdelmetalle.tsx", "src/data/edelmetallVergleich.ts"], changefreq: "monthly", prioritaet: "0.9" },
  { pfad: "/vergleich/etf-sparplan", quelle: ["src/pages/VergleichAbgeleitet.tsx", "src/data/abgeleiteteVergleiche.ts"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/vergleiche/methodik", quelle: ["src/pages/VergleichMethodik.tsx", "src/lib/bewertung.ts"], changefreq: "monthly", prioritaet: "0.6" },

  { pfad: "/rechner", quelle: ["src/pages/Rechner.tsx"], changefreq: "monthly", prioritaet: "0.7" },
  rechner("/zakat-rechner", "Zakatrechner.tsx"),
  rechner("/renditerechner", "Renditerechner.tsx"),
  rechner("/inflationsrechner", "Inflationsrechner.tsx"),
  rechner("/bereinigungsrechner", "Bereinigungsrechner.tsx"),
  rechner("/auswanderungsrechner", "Auswanderungsrechner.tsx"),
  rechner("/budgetrechner", "Budgetrechner.tsx"),
  rechner("/sparzielrechner", "Sparzielrechner.tsx"),

  { pfad: "/blog", quelle: ["src/pages/Blog.tsx", "src/data/wissenBeitraege.ts"], changefreq: "weekly", prioritaet: "0.8" },
  { pfad: "/blog/halal-etf", quelle: ["src/pages/blog/HalalEtf.tsx", "src/data/halalEtfListe.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // SEO118 Runde 14 (09.12.2026): die zwei Versus-Seiten freigegeben (Elias SEO118-07), vorher SEO106 B7 zurückgestellt.
  { pfad: "/blog/scalable-capital-vs-trade-republic", quelle: ["src/pages/blog/ScalableVsTradeRepublic.tsx", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // GS1 (13.12.2026): S Broker Erfahrungen, Gameplan Nr. 2.
  { pfad: "/blog/s-broker-erfahrungen", quelle: ["src/pages/blog/SBrokerErfahrungen.tsx", "src/data/depotRatgeber.ts", "src/data/halalAnlagen.ts"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/blog/s-broker-vs-trade-republic", quelle: ["src/pages/blog/SBrokerVsTradeRepublic.tsx", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // SEO106 B4a: Bank-Seite (Plan v3 B2) und KT-Bank-Seite (B5); /blog/bestes-bankkonto-fuer-muslime und die vier Alternativen-Seiten waren nie live und sind ohne Rest weg.
  { pfad: "/blog/islamische-bank-deutschland", quelle: ["src/pages/blog/IslamischeBankDeutschland.tsx", "src/pages/blog/bankDaten.ts", "src/data/giroRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // SEO118 Runde 14 (09.12.2026): die zwei Erfahrungsseiten freigegeben (Elias SEO118-07, Liste runde14a.md), vorher SEO108 noindex.
  { pfad: "/blog/kt-bank-erfahrungen", quelle: ["src/pages/blog/KtBankHalal.tsx", "src/pages/blog/bankDaten.ts", "src/data/giroRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // GS1 Nr. 4 (13.12.2026): neue Seite „Revolut halal“, Bauart der Bank-Seiten.
  { pfad: "/blog/revolut-halal", quelle: ["src/pages/blog/RevolutHalal.tsx", "src/pages/blog/bankDaten.ts", "src/data/zinsHinweise.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // GS1 Nr. 5 (13.12.2026): neue Seite „N26 halal“, Bauart der Bank-Seiten.
  { pfad: "/blog/n26-halal", quelle: ["src/pages/blog/N26Halal.tsx", "src/pages/blog/bankDaten.ts", "src/data/zinsHinweise.ts"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/blog/norisbank-erfahrungen", quelle: ["src/pages/blog/NorisbankErfahrungen.tsx", "src/pages/blog/bankDaten.ts", "src/data/giroRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // SEO103 Nacht: erste Muster der Arten „Kompletter Guide“ (D7) und „Erfahrung“ (C5), ENDSYSTEM 2.5 und 2.4. Noch nicht live.
  { pfad: "/blog/halal-investieren", quelle: ["src/pages/blog/HalalInvestieren.tsx", "src/data/depotRatgeber.ts", "src/data/halalEtfListe.ts"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/blog/trade-republic-halal", quelle: ["src/pages/blog/TradeRepublicHalal.tsx", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // SEO116 (08.12.2026): /blog/trade-republic-alternative wieder eigene Seite (Hauptwort „trade republic alternative“, 1.600 Suchen), vorher Weiterleitung (B1 Paket 1).
  { pfad: "/blog/trade-republic-alternative", quelle: ["src/pages/blog/TradeRepublicAlternative.tsx", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // SEO117 R5 (08.12.2026): neue Seiten „depot eröffnen“ (2.400) und „kinderdepot“ (3.600), Elias SEO117-21.
  { pfad: "/blog/depot-eroeffnen", quelle: ["src/pages/blog/DepotEroeffnen.tsx", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/blog/kinderdepot", quelle: ["src/pages/blog/Kinderdepot.tsx", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // GS1 Nr. 6 (13.12.2026): „altersvorsorge halal“ (Google-Familie, Semrush 0), Altersvorsorgedepot nur Nebenwort.
  { pfad: "/blog/altersvorsorge-halal", quelle: ["src/pages/blog/AltersvorsorgeHalal.tsx", "src/data/altersvorsorgeZulage.ts", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // GS2 Nr. 7 (14.12.2026): „vermögenswirksame leistungen halal“ (Ahrefs 0 bis 10), „vermögenswirksame leistungen“ nur Nebenwort.
  { pfad: "/blog/vermoegenswirksame-leistungen-halal", quelle: ["src/pages/blog/VermoegenswirksameLeistungenHalal.tsx", "src/data/halalAnlagen.ts", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  // SEO107 E3 (06.12.2026): sechs neue Beiträge der Nacht.
  { pfad: "/blog/halal-aktien", quelle: ["src/pages/blog/HalalAktien.tsx", "src/data/top100Aktien.ts", "src/data/depotRatgeber.ts"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/blog/goldsparplan", quelle: ["src/pages/blog/Goldsparplan.tsx", "src/data/edelmetallVergleich.ts"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/blog/zakat", quelle: ["src/pages/blog/Zakat.tsx", "src/data/nisab.json"], changefreq: "monthly", prioritaet: "0.8" },
  { pfad: "/blog/spenden-im-islam", quelle: ["src/pages/blog/SpendenImIslam.tsx"], changefreq: "monthly", prioritaet: "0.7" },
  wissenBeitrag("zinsen-im-islam", "ZinsenImIslam.tsx"),
  wissenBeitrag("sind-aktien-haram", "SindAktienHalal.tsx"),
  wissenBeitrag("halal-gold-kaufen", "HalalGoldKaufen.tsx"),
  wissenBeitrag("sukuk", "Sukuk.tsx"),
  wissenBeitrag("ist-bitcoin-halal", "IstBitcoinHalal.tsx"),
  wissenBeitrag("nisab", "Nisab.tsx"),
  wissenBeitrag("ertraege-reinigen", "ErtraegeReinigen.tsx"),
  wissenBeitrag("gharar", "Gharar.tsx"),
  wissenBeitrag("maysir", "Maysir.tsx"),
  wissenBeitrag("haeufige-fehler", "HaeufigeFehler.tsx"),
  wissenBeitrag("erbe", "Erbe.tsx"),
  // SEO118 Runde 14 (09.12.2026): /blog/halal-kredit freigegeben (Elias SEO118-07), vorher seit 06.12.2026 noindex (RATGEBER_NICHT_LIVE).
  wissenBeitrag("halal-kredit", "HalalKreditOhneZinsen.tsx"),
  wissenBeitrag("haus-kaufen-ohne-zinsen", "HausKaufenOhneZinsen.tsx"),
  wissenBeitrag("girokonto-ohne-zinsen", "GirokontoOhneZinsen.tsx"),
  // GS1 Nr. 8 (13.12.2026): „halal sparen“.
  wissenBeitrag("halal-sparen", "HalalSparen.tsx"),
  wissenBeitrag("sind-versicherungen-haram", "IstVersicherungHaram.tsx"),
  wissenBeitrag("ist-leasing-haram", "IstLeasingHaram.tsx"),
  wissenBeitrag("ratenzahlung-haram", "RatenzahlungHaram.tsx"),
  wissenBeitrag("auto-kaufen-ohne-zinsen", "AutoKaufenOhneZinsen.tsx"),
  wissenBeitrag("kreditkarte-halal", "KreditkarteHalal.tsx"),
  wissenBeitrag("dispo-und-schulden", "DispoUndSchulden.tsx"),
  // SEO118 R10 (09.12.2026): Adresse wortgleich mit dem Hauptwort „ist trading haram“ (Skill seo-beitrag Schritt 4, J7, D49), die alte /blog/trading-forex-cfd leitet hierher.
  wissenBeitrag("ist-trading-haram", "TradingForexCfd.tsx"),
  wissenBeitrag("zakat-auf-aktien-etf-krypto", "ZakatAufAktienEtfKrypto.tsx"),

  // VG24-05 (Elias 03.12.2026: „Diese Vorlagen, Slash Vorlagen. Das kann alles weg“): Aktien-Check und Top 100 sind raus aus der
  // Sitemap, ihre Adressen leiten auf die Startseite (src/data/entfernteFreebies.ts). Die übrigen Freebies sind seit SEO92 bei
  // Google aus, siehe FREEBIES_AUS.

  // RN19 (19.11.2026, Elias RN18-20): „alles Mögliche findest du bei Dokumente“. Hauptwort „depotübertrag formular“.
  { pfad: "/dokumente", quelle: ["src/pages/Dokumente.tsx", "src/data/dokumente.ts"], changefreq: "monthly", prioritaet: "0.8" },

  { pfad: "/newsletter", quelle: ["src/pages/Newsletter.tsx"], changefreq: "monthly", prioritaet: "0.6" },
  ...(deals.length > 0 ? [{ pfad: "/deals", quelle: ["src/pages/Deals.tsx", "src/data/deals.ts"], changefreq: "weekly" as const, prioritaet: "0.6" }] : []),
  { pfad: "/ueber-mich", quelle: ["src/pages/UeberMich.tsx"], changefreq: "yearly", prioritaet: "0.6" },
  { pfad: "/kooperationen", quelle: ["src/pages/Kooperationen.tsx"], changefreq: "monthly", prioritaet: "0.4" },
  { pfad: "/wie-ich-geld-verdiene", quelle: ["src/pages/WieIchGeldVerdiene.tsx"], changefreq: "yearly", prioritaet: "0.5" },
  { pfad: "/impressum", quelle: ["src/pages/Impressum.tsx"], changefreq: "yearly", prioritaet: "0.3" },
  { pfad: "/datenschutz", quelle: ["src/pages/Datenschutz.tsx"], changefreq: "yearly", prioritaet: "0.3" },
];

/**
 * Eine Seite je Anlage, direkt aus den Anlagedaten. Kein zweites Verzeichnis,
 * das gepflegt werden müsste.
 *
 * Die Kursdatei steht bewusst NICHT in `quelle`. Sie wird alle paar Wochen neu
 * geholt, und dann wäre jede der 27 Seiten „geändert", ohne dass sich am
 * Inhalt etwas geändert hat. Ein lastmod, das bei jedem Datenlauf springt,
 * verliert seine Aussage.
 */
export const anlagenRouten = (): Route[] =>
  halalAnlagen.map((a) => ({
    pfad: `/halal-anlagen/${a.slug}`,
    quelle: [
      "src/data/halalAnlagen.ts",
      "src/pages/halal-anlagen/AnlageDetail.tsx",
      "src/data/zusammensetzung.ts",
    ],
    changefreq: "monthly" as const,
    prioritaet: "0.7",
  }));

/** Alle indexierbaren Adressen, feste und erzeugte. */
/**
 * Länderversionen (DACH1, 23.11.2026): `/at/…` und `/ch/…` für die Übersicht und jeden Vergleich mit Länderliste. Eine
 * Version steht nur mit fertiger Liste in der Sitemap und wird indexiert; sonst wird sie vorgerendert, setzt noindex und
 * steht nicht in der Sitemap („in Vorbereitung“). Die Routen selbst stehen fest in `src/App.tsx`.
 */
const LAND_ZIELE: ("at" | "ch")[] = ["at", "ch"];
const LAND_SEITEN: string[] = ["/vergleiche", ...Object.keys(LAND_VERGLEICHE)];
const landDatei = (land: Land) => (land === "at" ? "src/data/land/oesterreich.ts" : "src/data/land/schweiz.ts");
const landFertig = (land: "at" | "ch", grund: string) =>
  grund === "/vergleiche" ? landHatFreigegebenes(land) : landFreigegeben(land, grund);

export const landRouten = (): Route[] =>
  LAND_ZIELE.flatMap((land) =>
    LAND_SEITEN.filter((grund) => landFertig(land, grund)).map((grund): Route => ({
      pfad: landPfad(grund, land),
      quelle: [landDatei(land), "src/components/vergleich/VergleichsSeite.tsx"],
      changefreq: "monthly",
      prioritaet: "0.8",
    })),
  );

/** Länderseiten ohne fertige Liste: werden vorgerendert, mit noindex, ohne Sitemap. */
export const landEntwuerfe = (): string[] =>
  LAND_ZIELE.flatMap((land) => LAND_SEITEN.filter((grund) => !landFertig(land, grund)).map((grund) => landPfad(grund, land)));

export const alleRouten = (): Route[] => [...festeRouten, ...landRouten(), ...anlagenRouten()];

/**
 * Adressen, die es gibt, die aber bewusst draußen bleiben. Steht hier, damit
 * die Prüfung beim Build erkennt, ob eine Route im Router auftaucht, die weder
 * aufgenommen noch ausdrücklich ausgeschlossen wurde.
 */
/**
 * Adressen, die ausgeliefert werden müssen, aber nicht in den Index gehören.
 *
 * Der Unterschied zu `bewusstDraussen` ist wichtig: dort steht, was nicht in
 * die Sitemap gehört. Hier steht, was trotzdem als Datei existieren muss.
 *
 * Warum das nötig ist: Ohne SPA-Umleitung liefert ein statischer Hoster nur
 * aus, was als Datei da liegt. Alles andere wird zu einer echten 404, und
 * genau das wollen wir für Tippfehler. Eine Seite, die es nur im Router gibt,
 * fällt damit aber ebenfalls aus. Beim ersten Auslieferungstest traf das die
 * Guide-Adressen und die Partnerweiterleitung, also ausgerechnet die beiden
 * Wege, über die Geld und Leser hereinkommen.
 *
 * Diese Seiten werden vorgerendert wie jede andere, setzen aber noindex und
 * stehen nicht in der Sitemap.
 */
/**
 * Freebies, die bei Google aus sind (SEO92, Regelbuch seo-und-blog „Freebies bei Google aus“, Elias 31.10.2026; am 30.11.2026
 * für den Guide bestätigt: „Nein, ich würde mal sagen nicht.“). Search Console 90 Tage: zusammen 7 Klicks. Sie kommen über
 * Instagram, ManyChat und Mails. Vorgerendert mit „noindex, follow“, damit ihre Links auf Vergleiche und Beiträge weiter zählen.
 */
export const FREEBIES_AUS: string[] = [
  // "/vorlagen" (die alte Übersicht) ist seit VG24-02 eine Weiterleitung auf die Startseite, siehe weiterleitungen.
  // VG24-05: Vertrags-Ampel, Rizq, Baraka-Blocker, Gold-Check und Auto-Abo-Check (offene Seiten) sind weg, siehe entfernteFreebies.ts.
  "/vorlagen/girokonto-bonus",
  // VG26: Österreich-Fassung des KONTO-Freebies.
  "/at/vorlagen/girokonto-bonus",
  "/vorlagen/broker-vergleich",
  // VG27: Österreich-Fassung des BROKER-Freebies.
  "/at/vorlagen/broker-vergleich",
  "/vorlagen/geschaeftskonto-vergleich",
];

export const nichtIndexiert: string[] = [
  ...landEntwuerfe(),
  ...(deals.length === 0 ? ["/deals"] : []),
  "/dein-investmentstart",
  ...startPartner.filter((p) => p.kurzname !== "scalable" && p.kurzname !== "norisbank" && startSeiteOffen(p)).map((p) => p.pfad),
  // Halal-Portfolio-Plan zum Wort „Invest“ (MC3), nur über den Link aus dem Instagram-Chat
  PLAN_PFAD,
  // Persönlicher Portfolioplan, die Belohnung auf FERTIG (CV26P), nur über den Link aus der Antwort-Mail
  QUIZ_PFAD,
  // Boykott-Liste zum Wort „Boykott“ (BK1), ebenso nur über den Link aus dem Instagram-Chat
  BOYKOTT_PFAD,
  // Gold-Plan zum Wort „Gold“ (MC4b), ebenso nur über den Link aus dem Instagram-Chat
  GOLD_PFAD,
  // ETF-Plan zum Wort „ETF“ (MC4e), ebenso nur über den Link aus dem Instagram-Chat
  ETF_PFAD,
  // Sukuk-Plan zum Wort „Sukuk“ (MC7f), ebenso nur über den Link aus dem Instagram-Chat
  SUKUK_PFAD,
  // Opt-in-Seite (DM), Danke-Seite und volle Fassung je gesperrtem Freebie, siehe src/data/optin.ts; ohne die entfernten (VG24-05)
  ...optinAdressen().filter((p) => !ENTFERNTE_FREEBIE_ADRESSEN.includes(p)),
  "/newsletter/archiv",
  // Halal Starter Guide (SEO92, Elias 30.11.2026 auf „Soll die Guide-Seite bei Google gefunden werden?“: „Nein, ich würde mal sagen
  // nicht.“): Anmeldeseite wie jedes Freebie bei Google aus, Leser kommen über Instagram, Mails und Startseite.
  "/guide",
  // SEO108: Erfahrungsseiten erst mit Elias' eigenem Test (KT Bank, Norisbank), Traders Place nie (src/data/zurueckgestellt.ts ERFAHRUNG_NICHT_LIVE): Route bleibt, noindex, keine Sitemap.
  ...ERFAHRUNG_NICHT_LIVE,
  // 06.12.2026: Halal-Kredit-Guide nicht im ersten Release (RATGEBER_NICHT_LIVE): Route bleibt, noindex, keine Sitemap.
  ...RATGEBER_NICHT_LIVE,
  ...FREEBIES_AUS,
  ...ausgaben.map(ausgabePfad),
  // Halal-Finanz-Check (RN5, RN7): Ziel fast jedes Knopfs der Seite. Ohne eigene Datei antwortete der Hoster mit 404,
  // nur das Skript der Fehlerseite zeigte die Seite doch. Jetzt vorgerendert mit noindex (RN19).
  "/check",
  // Geschäftskonto-Check (SEO89, Elias SEO89-01: „Nur diesen Funnel.“): eigene Fragerunde, Ziel von „Match finden“ auf den
  // Geschäftskonto-Seiten, vorgerendert mit noindex wie /check.
  GESCHAEFT_CHECK_PFAD,
  // Großer Vergleich zum Selbsttest (31.12.2026): Ziel des Links in der Mail, eigene Datei erst mit dem Schalter (src/config/checkAusbau.ts).
  ...(CHECK_AUSBAU.dokument ? [VERGLEICH_PFAD] : []),
  // DM2 (30.11.2026): „Warum die Norisbank meine Nummer 1 ist“ zum Verschicken in DMs. Ohne Eintrag hier keine eigene Datei, der Hoster antwortet mit 404.
  "/norisbank",
  // GG1 (20.12.2026): Anmeldeseite des Girokonto Guide (YouTube-Lead-Magnet), noindex wie /guide.
  "/girokonto-guide",
  // LGA6 (LGA-10, 23.12.2026): Verkaufsseiten je Anbieter für die DMs, eine Route je Datei in src/data/anbieterSeiten/seiten/.
  ...anbieterSeiten.map((s) => s.pfad),
  // VW6 (16.12.2026, Elias): schlanke Link-Seite für die Instagram-Bio, noindex, nicht in der Sitemap.
  "/links",
  // Aufbau a4 (31.12.2026): Abhakliste „Girokonto fertig eröffnen“, nur mit Schalter (src/config/aufbauKonto.ts); aus = keine Datei, der Hoster antwortet mit 404.
  ...(AUFBAU_KONTO.kontoFertig ? [KONTO_FERTIG_PFAD] : []),
  // Freebie „Halal und boykottfrei“ (RN20, Wort FREE): volle Liste unter geheimem Pfad, noindex. Die kurze Seite ist seit VG24-05 weg.
  BF_VOLL_PFAD,
  // SEO99: neuer Blog-Aufbau, Wechsel-Anleitung im Entwurf, noindex und nicht in der Sitemap.
  "/blog/trade-republic-depotuebertrag",
];

/**
 * Von den nicht indexierten Adressen die, deren Links trotzdem zählen sollen („noindex, follow“). Alle anderen setzen
 * „noindex, nofollow“. Die Seite setzt das selbst über `Seo` (`noindexFolgen`), scripts/prerender.mjs liest diese Liste, damit
 * der Build es nicht wieder auf „nofollow“ zurücksetzt. SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.6.
 */
export const noindexFolgen: string[] = [...FREEBIES_AUS];

/**
 * Adressen, die nur weiterleiten. Auf einem statischen Hoster gibt es kein
 * 301, deshalb bekommt jede eine winzige eigene Datei, die sofort weiterschickt
 * und per Canonical auf das Ziel zeigt.
 *
 * Seit SEO43 (03.11.2026) ist /blog der Ordner aller Beiträge und /wissen die
 * alte Adresse (Vault ADRESSEN.md, Elias SEO19). Jede alte Adresse zeigt direkt
 * aufs Endziel, nie auf eine zweite Weiterleitung.
 */
/** Alte Adresse unter /wissen und neue unter /blog (SEO43). */
export const wissenUmzug: [string, string][] = [
  ["/wissen", "/blog"],
  ...[
    "zinsen-im-islam", "halal-gold-kaufen", "sukuk", "ist-bitcoin-halal", "nisab", "ertraege-reinigen", "gharar",
    "maysir", "haeufige-fehler", "erbe", "haus-kaufen-ohne-zinsen", "girokonto-ohne-zinsen",
    "ist-leasing-haram", "ratenzahlung-haram", "kreditkarte-halal",
    "dispo-und-schulden", "zakat-auf-aktien-etf-krypto",
  ].map((s): [string, string] => [`/wissen/${s}`, `/blog/${s}`]),
  // Adresse wortgleich mit dem Hauptbegriff „sind aktien haram“ (ADRESSEN.md, D49)
  ["/wissen/sind-aktien-halal", "/blog/sind-aktien-haram"],
  // Titel und Adresse tragen die meistgesuchte Schreibweise „sind versicherungen haram“ (Elias SEO69, 07.11.2026)
  ["/wissen/ist-versicherung-haram", "/blog/sind-versicherungen-haram"],
  // Titel und Adresse nach „halal kredit“ (250 Suchen vor „halal kredit ohne zinsen“ 40, Elias SEO69, SEITENKARTE Z. 45)
  // SEO115 M8 leitete die alte Adresse auf /blog/haus-kaufen-ohne-zinsen, solange /blog/halal-kredit noindex war. SEO118 Runde 14 (09.12.2026): Die Seite ist frei,
  // die Signale („halal kredit“, „kredit ohne zinsen halal“) gehen wieder an /blog/halal-kredit.
  ["/wissen/halal-kredit-ohne-zinsen", "/blog/halal-kredit"],
  // B7 Paket 1 (Top-Level-Plan v2): der Umzug nach -halal (SEO86) ist zurückgenommen, die live Adresse bleibt wie auf main.
  ["/wissen/auto-kaufen-ohne-zinsen", "/blog/auto-kaufen-ohne-zinsen"],
  // SEO118 R10: Titel und Adresse nach dem Hauptwort „ist trading haram“ (140 Suchen), die alte /wissen-Adresse direkt aufs Endziel, keine Doppel-Weiterleitung.
  ["/wissen/trading-forex-cfd", "/blog/ist-trading-haram"],
];

/** Entfernte Freebie-Adressen, die auf einen indexierten Beitrag statt auf die Startseite führen (SEO115 M5, M6; SEO116 Hebel 2). */
const ENTFERNTE_ZIELE: Record<string, string> = {
  "/vorlagen/halal-anlagen": "/blog/halal-aktien",
  "/vorlagen/aktien-check": "/blog/halal-aktien",
  "/vorlagen/auto-abo-check": "/blog/auto-kaufen-ohne-zinsen",
  // SEO116 Hebel 2 (maximum-urteil.md): beide sprangen auf die Startseite mit noindex, Perplexity zitierte sie noch bei „halal aktien liste“ und „gold kaufen“.
  "/vorlagen/top-100-halal-aktien": "/blog/halal-aktien",
  "/vorlagen/gold-check": "/blog/goldsparplan",
};

export const weiterleitungen: { von: string; nach: string; seo?: boolean }[] = [
  { von: "/zakatrechner", nach: "/zakat-rechner" },
  { von: "/tools", nach: "/rechner" },
  { von: "/dein-investment-start", nach: "/dein-investmentstart" },
  // LGC 14 (Elias 29.12.2026: „die alte Seite ist nur noch Ballast“): eine norisbank-Seite statt zwei. Alte Links aus DMs und PDFs gehen weiter.
  { von: "/dein-investmentstart/norisbank", nach: "/norisbank" },
  // Invesco Physical Gold II hat noch kein Shariah-Zertifikat (aufgelegt 16.06.2026, das Zertifikat vom 01.06.2026
  // nennt nur Gold ETC und Silver ETC). Raus aus der Datenbank am 21.09.2026, die alte Adresse zeigt auf Gold ETC.
  // SEO90: ohne noindex (seo: true), damit Google die Signale der alten Adresse an das Ziel weitergibt; noindex auf einer Weiterleitung sagt das Gegenteil.
  { von: "/halal-anlagen/invesco-physical-gold-ii", nach: "/halal-anlagen/invesco-physical-gold-etc", seo: true },
  { von: "/wissen/was-ist-riba", nach: "/blog/zinsen-im-islam" },
  { von: "/reinigungsrechner", nach: "/bereinigungsrechner" },
  // LGA6 (24.12.2026): Es gab zwei S-Broker-Seiten für die DMs. /s-broker ist die neue (Verkaufsseite aus dem Vergleich), die alte DM2-Brücke leitet dorthin, noindex wie bisher.
  { von: "/sparkassen-broker", nach: "/s-broker" },
  // SEO117 R4 (08.12.2026, Elias: nichts bauen, was Haram voraussetzt): der Kreditkostenrechner ist weg, ohne noindex (seo: true) an den Halal-Gegenpart.
  { von: "/kreditkostenrechner", nach: "/sparzielrechner", seo: true },
  // RN6 (15.11.2026, Elias: „Check ersetzt Quiz“): das alte Quiz führt in den Halal-Finanz-Check.
  { von: "/vergleich/start", nach: "/check?quelle=quiz" },
  // VG8-02 (25.11.2026, Elias VG8-01: „Ja, beide sollen raus, Studenten.“): Studenten- und Umrah-Konto-Vergleich sind weg,
  // die beiden indexierten Adressen geben ihre Signale ohne noindex an den Girokonto-Vergleich weiter.
  { von: "/vergleich/girokonto/studenten", nach: "/vergleich/girokonto", seo: true },
  { von: "/vergleich/girokonto/umrah-und-urlaub", nach: "/vergleich/girokonto", seo: true },
  /* Umzug einer indexierten Seite (SEO24, 01.11.2026): ohne noindex, damit Google die Signale der alten
     Adresse an die neue weitergibt. noindex auf einer Weiterleitung sagt das Gegenteil. */
  { von: "/wissen/halal-etfs", nach: "/blog/halal-etf", seo: true },
  // /wissen wird /blog (SEO43): Übersicht und alle Beiträge, ohne noindex wie /wissen/halal-etfs.
  ...wissenUmzug.map(([von, nach]) => ({ von, nach, seo: true })),
  // Alte Blog-Adresse der Versicherung (SEO69, Titel und Adresse nach „sind versicherungen haram“), ohne noindex wie oben.
  { von: "/blog/ist-versicherung-haram", nach: "/blog/sind-versicherungen-haram", seo: true },
  { von: "/blog/halal-kredit-ohne-zinsen", nach: "/blog/halal-kredit", seo: true },
  // SEO118 R10 (09.12.2026): alte Blog-Adresse des Trading-Beitrags, ohne noindex wie oben (Adresse nach dem Hauptwort „ist trading haram“, J7).
  { von: "/blog/trading-forex-cfd", nach: "/blog/ist-trading-haram", seo: true },
  // SEO116 (08.12.2026): die Weiterleitung /blog/trade-republic-alternative auf /blog/trade-republic-halal (B1 Paket 1) ist weg, die Adresse ist wieder eine eigene Seite (festeRouten).
  // AG4 (23.11.2026, Elias: „bei der Anmeldung zum Guide kriegt man jetzt nur noch einen … finanzmuslim.com/guide“):
  // Es gibt einen Guide, den Halal Starter Guide. Jede alte Guide-Adresse führt auf /guide. Die alten PDF-Dateien
  // bleiben liegen (ein statischer Hoster kann ein PDF nicht umleiten) und enthalten jetzt denselben Guide.
  // SEO92: /guide ist noindex (Elias 30.11.2026), darum gibt /halal-guide keine Signale mehr weiter und setzt wieder noindex.
  { von: "/halal-guide", nach: "/guide" },
  { von: "/gratis/guide", nach: "/guide" },
  { von: "/anfaengerguide", nach: "/guide" },
  ...ALTE_GUIDE_SCHLUESSEL.map((s) => ({ von: `/dein-guide/${s}`, nach: "/guide" })),
  // Inaktive Partner (aktiv: false) haben keine Startseite, ihr /out/-Weg wird nicht erzeugt (RN20, Prüfbericht RN19 Punkt 2).
  ...partnerLinks.filter((p) => p.aktiv).map((p) => ({ von: `/out/${p.kurzname}`, nach: p.ziel })),
  // /weiter/<kurzname> als echte Datei (RN20, Prüfbericht RN19 Punkt 2): Ziel der Knöpfe, die ein Werbeblocker sonst
  // versteckt (src/lib/direktLink.ts). Ohne Datei antwortete ein direkter Aufruf mit 404, nur das Skript der Fehlerseite
  // leitete weiter. Ziel ist der echte Partnerlink, {SUBID} wie in src/pages/Weiter.tsx als „startw“.
  ...Object.entries(START_LINKS).map(([kurzname, link]) => ({ von: `/weiter/${kurzname}`, nach: link.replace("{SUBID}", "startw") })),
  // Direkter Weg aus dem Girokonto-Guide zum bestehenden BBBank-Werbemittel, ohne Website-Zwischenseite; Quelle als feste SubID.
  { von: "/weiter/guide-bbbank", nach: START_LINKS["bbbank-bettersmart"].replace("{SUBID}", "ggbbd") },
  // Kurze Adresse der Nummer 1 aus den Guide-PDFs: ohne eigene Datei antwortete der Hoster mit 404, nur das Skript der
  // Fehlerseite leitete weiter (Hermes ASSETS-URTEIL, CV15F 06.11.2026). Ziel beim Bau aus der Rangfolge.
  { von: "/depot-nummer-1", nach: depotNummerEinsZiel() },
  // VG24-02 (Elias 03.12.2026: „Übersicht aller Freebies sieht nicht gut aus … Mach das mal komplett raus. Die Freebies sollen gar
  // nicht auf meiner Webseite sein“): die alte Übersicht ist weg. Alte Mails („Alle Listen ansehen“) und Make (leeres Feld liste)
  // zeigen noch auf /vorlagen, darum leitet die Adresse auf die Startseite statt 404.
  { von: "/vorlagen", nach: "/" },
  // VG24-05 (Elias 03.12.2026: „Vorlagen gibt es, sollten wir gar nicht mehr haben“): nur die Freebies aus den Instagram-Abläufen
  // bleiben. Die übrigen Adressen leiten auf die Startseite, alte Mails landen so nicht im 404.
  // SEO115 M5 und M6 (80-20-upgrades.md): drei dieser Adressen trugen Suchwörter (GSC: „aktien halal“, „islamische aktien“, „halal auto
  // finanzieren“) und leiteten mit noindex auf die Startseite. Sie führen jetzt auf den passenden indexierten Beitrag, ohne noindex
  // (seo: true), damit Google die Signale weitergibt. /vorlagen und alle übrigen bleiben bei der Startseite.
  ...ENTFERNTE_FREEBIE_ADRESSEN.map((von) =>
    von in ENTFERNTE_ZIELE ? { von, nach: ENTFERNTE_ZIELE[von], seo: true } : { von, nach: "/" },
  ),
];

export const bewusstDraussen: { pfad: string; grund: string }[] = [
  ...landEntwuerfe().map((pfad) => ({ pfad, grund: "Länderversion ohne fertige Liste, in Vorbereitung, setzt noindex (DACH1)" })),
  ...(deals.length === 0 ? [{ pfad: "/deals", grund: "keine belegten Angebote, setzt noindex" }] : []),
  { pfad: "/zakatrechner", grund: "Zweitschreibweise von /zakat-rechner" },
  { pfad: "/tools", grund: "Zweitschreibweise von /rechner" },
  { pfad: "/dein-investmentstart", grund: "setzt noindex" },
  { pfad: "/dein-investmentstart/:partner", grund: "Startseite je Partner, setzt noindex" },
  ...FREEBIES_AUS.map((pfad) => ({ pfad, grund: "Freebie bei Google aus, setzt noindex, follow (SEO92)" })),
  { pfad: "/guide", grund: "Anmeldeseite Halal Starter Guide, setzt noindex (SEO92, Elias 30.11.2026: bei Google aus)" },
  ...(AUFBAU_KONTO.kontoFertig ? [{ pfad: KONTO_FERTIG_PFAD, grund: "Abhakliste zum Antrag bei der norisbank (Aufbau a4), setzt noindex" }] : []),
  { pfad: "/links", grund: "Link-Seite für die Instagram-Bio (VW6, Elias 16.12.2026), setzt noindex" },
  ...ERFAHRUNG_NICHT_LIVE.map((pfad) => ({ pfad, grund: "Erfahrungsseite geht nicht live (Elias SEO108-01: erst mit eigenem Test; Traders Place nie), setzt noindex" })),
  ...RATGEBER_NICHT_LIVE.map((pfad) => ({ pfad, grund: "Guide geht mit dem ersten Release nicht live (Elias, Rückmeldung 06.12.2026), setzt noindex" })),
  { pfad: "/halal-guide", grund: "Weiterleitung auf /guide (AG4), gehört nicht in den Index" },
  { pfad: "/gratis/guide", grund: "Weiterleitung auf /guide (AG4), gehört nicht in den Index" },
  { pfad: "/anfaengerguide", grund: "Weiterleitung auf /guide (AG4), gehört nicht in den Index" },
  { pfad: "/dein-guide/:schluessel", grund: "Weiterleitung auf /guide (AG4): die vier alten Schlüssel, gehört nicht in den Index" },
  { pfad: "/dein-plan/:schluessel", grund: "Portfolio-Plan nur ueber den Link aus dem Instagram-Chat, setzt noindex" },
  { pfad: "/dein-portfolioplan/:schluessel", grund: "Persoenlicher Portfolioplan nur ueber den Link aus der FERTIG-Antwort, setzt noindex" },
  { pfad: "/deine-boykottliste/:schluessel", grund: "Boykott-Liste nur ueber den Link aus dem Instagram-Chat, setzt noindex" },
  { pfad: "/dein-gold/:schluessel", grund: "Gold-Plan nur ueber den Link aus dem Instagram-Chat, setzt noindex" },
  { pfad: "/dein-etf/:schluessel", grund: "ETF-Plan nur ueber den Link aus dem Instagram-Chat, setzt noindex" },
  { pfad: "/dein-sukuk/:schluessel", grund: "Sukuk-Plan nur ueber den Link aus dem Instagram-Chat, setzt noindex" },
  { pfad: "/hol/*", grund: "Weiterleitung auf die Startseite (VG24-05), die Zwischenseiten /hol/<wort> sind weg" },
  { pfad: "/vorlagen", grund: "Weiterleitung auf die Startseite (VG24-02), die alte Übersicht der Freebies ist weg" },
  { pfad: "/gratis/:freebie", grund: "Opt-in-Seite fuer die Instagram-DM, kein eigener Suchbegriff, setzt noindex" },
  { pfad: "/danke/:freebie", grund: "Danke-Seite nach der Anmeldung, setzt noindex" },
  { pfad: "/vorlagen/:slug/:schluessel", grund: "volle Fassung nur ueber den Link aus der Mail, setzt noindex" },
  { pfad: "/dein-investment-start", grund: "Zweitschreibweise, setzt noindex" },
  { pfad: "/dein-investmentstart/norisbank", grund: "Weiterleitung auf /norisbank (LGC 14)" },
  { pfad: "/newsletter/archiv", grund: "Liste der Ausgaben, setzt noindex" },
  { pfad: "/newsletter/:slug", grund: "eine Ausgabe der Halal-News, setzt noindex" },
  { pfad: "/wissen", grund: "Weiterleitung auf /blog (SEO43), ohne noindex" },
  { pfad: "/wissen/*", grund: "Weiterleitungen auf /blog/… (SEO43), ohne noindex" },
  { pfad: "/wissen/was-ist-riba", grund: "Weiterleitung auf /blog/zinsen-im-islam" },
  { pfad: "/blog/ist-versicherung-haram", grund: "Weiterleitung auf /blog/sind-versicherungen-haram (SEO69), ohne noindex" },
  { pfad: "/blog/halal-kredit-ohne-zinsen", grund: "Weiterleitung auf /blog/halal-kredit (SEO69, SEO118 Runde 14), ohne noindex" },
  { pfad: "/blog/trading-forex-cfd", grund: "Weiterleitung auf /blog/ist-trading-haram (SEO118), ohne noindex" },
  { pfad: "/wissen/halal-etfs", grund: "Weiterleitung auf /blog/halal-etf (SEO24), ohne noindex" },
  { pfad: "/reinigungsrechner", grund: "Weiterleitung auf /bereinigungsrechner, seit 05.09.2026 umbenannt" },
  { pfad: "/out/:kurzname", grund: "Partner-Weiterleitung, gehört nicht in den Index" },
  { pfad: "/weiter/:kurzname", grund: "Partner-Weiterleitung für Knöpfe, die Werbeblocker sonst verstecken" },
  { pfad: "/sparkassen-broker", grund: "Weiterleitung auf /s-broker (LGA6), die alte Brücke aus DM2 ist ersetzt, setzt noindex" },
  { pfad: "/depot-nummer-1", grund: "Weiterleitung auf die Nummer 1 des Depot-Vergleichs (Guides), gehört nicht in den Index" },
  { pfad: "/norisbank", grund: "Seite „Warum die Norisbank meine Nummer 1 ist“ für die DMs (DM2), nimmt dem Girokonto-Vergleich die Suchen weg, setzt noindex" },
  { pfad: "/girokonto-guide", grund: "Anmeldeseite Girokonto Guide für das YouTube-Video (GG1), setzt noindex wie /guide" },
  ...anbieterSeiten.map((s) => ({ pfad: s.pfad, grund: "Verkaufsseite für die DMs (LGA-10)" })),
  { pfad: BF_VOLL_PFAD, grund: "volle Liste des Freebies Halal und boykottfrei, geheimer Pfad, setzt noindex (RN20)" },
  { pfad: "/blog/trade-republic-depotuebertrag", grund: "Wechsel-Anleitung im Entwurf, setzt noindex (SEO99)" },
  { pfad: "/check", grund: "Halal-Finanz-Check mit Verkaufsseite vor den Fragen (RN5, RN7), setzt noindex" },
  { pfad: GESCHAEFT_CHECK_PFAD, grund: "Geschäftskonto-Check, eigene Fragerunde nur für Geschäftskonten (SEO89), setzt noindex" },
  { pfad: VERGLEICH_PFAD, grund: "persönlicher großer Vergleich zum Selbsttest, hinter dem Schalter in checkAusbau.ts, setzt noindex" },
  { pfad: "/kreditkostenrechner", grund: "Weiterleitung auf /sparzielrechner (SEO117 R4), ohne noindex" },
  { pfad: "/vergleich/girokonto/studenten", grund: "Weiterleitung auf /vergleich/girokonto (VG8-02), ohne noindex" },
  { pfad: "/vergleich/girokonto/umrah-und-urlaub", grund: "Weiterleitung auf /vergleich/girokonto (VG8-02), ohne noindex" },
  { pfad: "/vergleich/start", grund: "Weiterleitung auf /check?quelle=quiz (RN6), gehört nicht in den Index" },
  { pfad: "*", grund: "Fehlerseite" },
];
