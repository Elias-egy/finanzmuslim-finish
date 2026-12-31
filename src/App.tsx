import { lazy, Suspense, useEffect, useLayoutEffect, useRef, type ComponentType } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { checkZielAusVorhaben } from "@/lib/checkZiel";
import { captureSrc } from "@/lib/attribution";
import { anbieterSeiten } from "@/data/anbieterSeiten";
import Layout from "@/components/site/Layout";
import Einwilligung from "@/components/site/Einwilligung";
import { LandWeiche } from "@/components/land/LandWeiche";
import { merkeHerkunft, merkeSeite } from "@/lib/messung";
import { ladePartnerSprung, partnerKlick } from "@/lib/partnerKlick";
import { vorabInhaltErsetzt, vorabInhaltSteht } from "@/lib/vorabInhalt";
import { ladeLandPaket } from "@/components/vergleich/landPaket";
import { BF_VOLL_PFAD } from "@/data/boykottfreiPfad";
import { AUFBAU_KONTO, KONTO_FERTIG_PFAD } from "@/config/aufbauKonto";
import { ENTFERNTE_FREEBIE_ADRESSEN } from "@/data/entfernteFreebies";
import { ALTE_GUIDE_SCHLUESSEL } from "@/data/alteGuideAdressen";

// Lazy: haelt recharts (Renditerechner) aus dem Homepage-Bundle heraus.
// A10 (08.11.2026): auch die Startseite, sonst laden die Kursreihen aus kurse.json (rund 350 KB) auf jeder Seite mit.
const Index = lazy(() => import("./pages/StartNeu.tsx"));
const InvestmentStart = lazy(() => import("./pages/InvestmentStart.tsx"));
const DepotNummerEins = lazy(() => import("./pages/DepotNummerEins.tsx"));
const NorisbankNummerEins = lazy(() => import("./pages/NorisbankNummerEins.tsx"));
const AnbieterVerkaufsseite = lazy(() => import("./components/anbieter/AnbieterVerkaufsseite.tsx"));
const Guide = lazy(() => import("./pages/Guide.tsx"));
const GirokontoGuide = lazy(() => import("./pages/GirokontoGuide.tsx"));
const Impressum = lazy(() => import("./pages/Impressum.tsx"));
// VW6 (16.12.2026): schlanke Link-Seite für die Instagram-Bio, noindex.
const Links = lazy(() => import("./pages/Links.tsx"));
const Datenschutz = lazy(() => import("./pages/Datenschutz.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const Tools = lazy(() => import("./pages/Tools.tsx"));
const Renditerechner = lazy(() => import("./pages/Renditerechner.tsx"));
const Zakatrechner = lazy(() => import("./pages/Zakatrechner.tsx"));
const WieIchGeldVerdiene = lazy(() => import("./pages/WieIchGeldVerdiene.tsx"));
const UeberMich = lazy(() => import("./pages/UeberMich.tsx"));
const Kooperationen = lazy(() => import("./pages/Kooperationen.tsx"));
const PortfolioPlan = lazy(() => import("./pages/PortfolioPlan.tsx"));
const MeinPortfolioPlan = lazy(() => import("./pages/MeinPortfolioPlan.tsx"));
const BoykottListe = lazy(() => import("./pages/BoykottListe.tsx"));
const GoldPlan = lazy(() => import("./pages/GoldPlan.tsx"));
const EtfPlan = lazy(() => import("./pages/EtfPlan.tsx"));
const SukukPlan = lazy(() => import("./pages/SukukPlan.tsx"));
const VergleichGirokonto = lazy(() => import("./pages/VergleichGirokonto.tsx"));
const VergleichDepot = lazy(() => import("./pages/VergleichDepot.tsx"));
const VergleichKrypto = lazy(() => import("./pages/VergleichKrypto.tsx"));
const VergleichScreener = lazy(() => import("./pages/VergleichScreener.tsx"));
const VergleichSteuersoftware = lazy(() => import("./pages/VergleichSteuersoftware.tsx"));
const VergleichGeschaeftskonto = lazy(() => import("./pages/VergleichGeschaeftskonto.tsx"));
const VergleichEdelmetalle = lazy(() => import("./pages/VergleichEdelmetalle.tsx"));
/* VG1 (23.11.2026): drei Vergleiche aus den Daten von Girokonto und Depot. */
const VergleichEtfSparplan = lazy(() => import("./pages/VergleichAbgeleitet.tsx").then((m) => ({ default: m.VergleichEtfSparplan })));
// RN6 (15.11.2026): /vergleich/start leitet in den Halal-Finanz-Check; die alte Seite pages/VergleichAssistent.tsx bleibt im Code.
const QuizZumCheck = () => {
  const { search } = useLocation();
  return <Navigate to={checkZielAusVorhaben(new URLSearchParams(search).get("vorhaben"))} replace />;
};
const HalalFinanzCheck = lazy(() => import("./pages/HalalFinanzCheck.tsx"));
// SEO89: eigene Fragerunde nur für Geschäftskonten (Elias SEO89-01: „Nur diesen Funnel.“).
const GeschaeftskontoCheck = lazy(() => import("./pages/GeschaeftskontoCheck.tsx"));
const VergleichMethodik = lazy(() => import("./pages/VergleichMethodik.tsx"));
const Rechner = lazy(() => import("./pages/Rechner.tsx"));
const Vergleiche = lazy(() => import("./pages/Vergleiche.tsx"));
const HalalAnlagen = lazy(() => import("./pages/HalalAnlagen.tsx"));
const AnlageDetail = lazy(() => import("./pages/halal-anlagen/AnlageDetail.tsx"));
const Blog = lazy(() => import("./pages/Blog.tsx"));
const AlteAdresse = lazy(() => import("./pages/AlteAdresse.tsx"));
const ZinsenImIslam = lazy(() => import("./pages/wissen/ZinsenImIslam.tsx"));
const HalalGoldKaufen = lazy(() => import("./pages/wissen/HalalGoldKaufen.tsx"));
const IstLeasingHaram = lazy(() => import("./pages/wissen/IstLeasingHaram.tsx"));
const GirokontoOhneZinsen = lazy(() => import("./pages/wissen/GirokontoOhneZinsen.tsx"));
const IstVersicherungHaram = lazy(() => import("./pages/wissen/IstVersicherungHaram.tsx"));
const SindAktienHalal = lazy(() => import("./pages/wissen/SindAktienHalal.tsx"));
const HausKaufenOhneZinsen = lazy(() => import("./pages/wissen/HausKaufenOhneZinsen.tsx"));
const HalalKreditOhneZinsen = lazy(() => import("./pages/wissen/HalalKreditOhneZinsen.tsx"));
const Nisab = lazy(() => import("./pages/wissen/Nisab.tsx"));
const Sukuk = lazy(() => import("./pages/wissen/Sukuk.tsx"));
const HalalEtf = lazy(() => import("./pages/blog/HalalEtf.tsx"));
const IslamischeBankDeutschland = lazy(() => import("./pages/blog/IslamischeBankDeutschland.tsx"));
const HalalInvestieren = lazy(() => import("./pages/blog/HalalInvestieren.tsx"));
const TradeRepublicHalal = lazy(() => import("./pages/blog/TradeRepublicHalal.tsx"));
const TradeRepublicAlternative = lazy(() => import("./pages/blog/TradeRepublicAlternative.tsx"));
// SEO117 R5: zwei neue Seiten (Hauptwörter „depot eröffnen“ 2.400 und „kinderdepot“ 3.600).
const DepotEroeffnen = lazy(() => import("./pages/blog/DepotEroeffnen.tsx"));
const Kinderdepot = lazy(() => import("./pages/blog/Kinderdepot.tsx"));
// GS1 Nr. 6 (13.12.2026): neue Seite „altersvorsorge halal“ (Muslim-Variante, Google-Familie; „altersvorsorgedepot“ 33.100 nur Nebenwort).
const AltersvorsorgeHalal = lazy(() => import("./pages/blog/AltersvorsorgeHalal.tsx"));
// GS2 Nr. 7 (14.12.2026): neue Seite „vermögenswirksame leistungen halal“ (Muslim-Variante, Ahrefs 0 bis 10; „vermögenswirksame leistungen“ 37.000 nur Nebenwort).
const VermoegenswirksameLeistungenHalal = lazy(() => import("./pages/blog/VermoegenswirksameLeistungenHalal.tsx"));
// SEO118 Runde 14 (09.12.2026, Elias SEO118-07: Freigabe nach Umsetzung, S Broker als Erstes): die zwei Versus-Seiten wieder eingehängt (vorher SEO106 B7 zurückgestellt).
const ScalableVsTradeRepublic = lazy(() => import("./pages/blog/ScalableVsTradeRepublic.tsx"));
const SBrokerErfahrungen = lazy(() => import("./pages/blog/SBrokerErfahrungen.tsx"));
const SBrokerVsTradeRepublic = lazy(() => import("./pages/blog/SBrokerVsTradeRepublic.tsx"));
// SEO106 B4a: Bank-Seite und KT-Bank-Seite (Plan v3 B2, B5); die Alternativen-Seiten Revolut, N26, Sparkasse, KT Bank waren nie live und sind weggefallen.
const KtBankHalal = lazy(() => import("./pages/blog/KtBankHalal.tsx"));
const RevolutHalal = lazy(() => import("./pages/blog/RevolutHalal.tsx"));
const N26Halal = lazy(() => import("./pages/blog/N26Halal.tsx"));
// SEO107 E3 (06.12.2026): sechs neue Beiträge der Nacht (Bau-Helfer N1 bis N3).
const NorisbankErfahrungen = lazy(() => import("./pages/blog/NorisbankErfahrungen.tsx"));
const TradersPlaceErfahrungen = lazy(() => import("./pages/blog/TradersPlaceErfahrungen.tsx"));
const Zakat = lazy(() => import("./pages/blog/Zakat.tsx"));
const SpendenImIslam = lazy(() => import("./pages/blog/SpendenImIslam.tsx"));
const Goldsparplan = lazy(() => import("./pages/blog/Goldsparplan.tsx"));
const HalalAktien = lazy(() => import("./pages/blog/HalalAktien.tsx"));
const TradeRepublicDepotuebertrag = lazy(() => import("./pages/blog/TradeRepublicDepotuebertrag.tsx"));
const Gharar = lazy(() => import("./pages/wissen/Gharar.tsx"));
const HaeufigeFehler = lazy(() => import("./pages/wissen/HaeufigeFehler.tsx"));
const ErtraegeReinigen = lazy(() => import("./pages/wissen/ErtraegeReinigen.tsx"));
const Maysir = lazy(() => import("./pages/wissen/Maysir.tsx"));
const Erbe = lazy(() => import("./pages/wissen/Erbe.tsx"));
const Inflationsrechner = lazy(() => import("./pages/Inflationsrechner.tsx"));
const Bereinigungsrechner = lazy(() => import("./pages/Bereinigungsrechner.tsx"));
const Auswanderungsrechner = lazy(() => import("./pages/Auswanderungsrechner.tsx"));
const Budgetrechner = lazy(() => import("./pages/Budgetrechner.tsx"));
const Sparzielrechner = lazy(() => import("./pages/Sparzielrechner.tsx"));
const RatenzahlungHaram = lazy(() => import("./pages/wissen/RatenzahlungHaram.tsx"));
const IstBitcoinHalal = lazy(() => import("./pages/wissen/IstBitcoinHalal.tsx"));
const HalalSparen = lazy(() => import("./pages/wissen/HalalSparen.tsx"));
const AutoKaufenOhneZinsen = lazy(() => import("./pages/wissen/AutoKaufenOhneZinsen.tsx"));
const KreditkarteHalal = lazy(() => import("./pages/wissen/KreditkarteHalal.tsx"));
const DispoUndSchulden = lazy(() => import("./pages/wissen/DispoUndSchulden.tsx"));
const TradingForexCfd = lazy(() => import("./pages/wissen/TradingForexCfd.tsx"));
const ZakatAufAktienEtfKrypto = lazy(() => import("./pages/wissen/ZakatAufAktienEtfKrypto.tsx"));
const Out = lazy(() => import("./pages/Out.tsx"));
const Weiter = lazy(() => import("./pages/Weiter.tsx"));
const Deals = lazy(() => import("./pages/Deals.tsx"));
// RN19 (19.11.2026): Sammelseite für Formulare, Check, Listen und Rechner (Elias RN18-20).
const Dokumente = lazy(() => import("./pages/Dokumente.tsx"));
const MeinVergleich = lazy(() => import("./pages/MeinVergleich.tsx"));
const VorlageBoykottfreiVoll = lazy(() => import("./pages/vorlagen/BoykottfreieAktienVoll.tsx"));
const VorlageGirokontoBonus = lazy(() => import("./pages/vorlagen/GirokontoBonus.tsx"));
const GirokontoFertig = lazy(() => import("./pages/vorlagen/GirokontoFertig.tsx"));
const VorlageBrokerVergleich = lazy(() => import("./pages/vorlagen/BrokerVergleich.tsx"));
// VG26: Österreich-Fassung des KONTO-Freebies (Elias 06.12.2026).
const VorlageGirokontoBonusAt = lazy(() => import("./pages/vorlagen/at/GirokontoBonusAt.tsx"));
const VorlageBrokerVergleichAt = lazy(() => import("./pages/vorlagen/at/BrokerVergleichAt.tsx"));
const VorlageGeschaeftskontoVergleich = lazy(() => import("./pages/vorlagen/GeschaeftskontoVergleich.tsx"));
const Newsletter = lazy(() => import("./pages/Newsletter.tsx"));
const NewsletterArchiv = lazy(() => import("./pages/NewsletterArchiv.tsx"));
const NewsletterAusgabe = lazy(() => import("./pages/NewsletterAusgabe.tsx"));
// Opt-in-Strecke (27.09.2026): Opt-in-Seite für die DM, Danke-Seite, volle Fassung hinter der Schranke.
const Gratis = lazy(() => import("./pages/Gratis.tsx"));
const Danke = lazy(() => import("./pages/Danke.tsx"));
const VorlageVoll = lazy(() => import("./pages/VorlageVoll.tsx"));

/** Länderseite eines Vergleichs (LGB9, 31.12.2026): dieselbe Seite, die zusätzlich auf Liste und Text ihres Landes wartet. */
const landSeite = (land: "at" | "ch", seite: () => Promise<{ default: ComponentType }>) =>
  lazy(() => Promise.all([seite(), ladeLandPaket(land)]).then(([m]) => m));
const VergleichDepotAt = landSeite("at", () => import("./pages/VergleichDepot.tsx"));
const VergleichGirokontoAt = landSeite("at", () => import("./pages/VergleichGirokonto.tsx"));
const VergleichKryptoAt = landSeite("at", () => import("./pages/VergleichKrypto.tsx"));
const VergleichEdelmetalleAt = landSeite("at", () => import("./pages/VergleichEdelmetalle.tsx"));
const VergleichEtfSparplanAt = landSeite("at", () => import("./pages/VergleichAbgeleitet.tsx").then((m) => ({ default: m.VergleichEtfSparplan })));
const VergleichDepotCh = landSeite("ch", () => import("./pages/VergleichDepot.tsx"));
const VergleichGirokontoCh = landSeite("ch", () => import("./pages/VergleichGirokonto.tsx"));
const VergleichKryptoCh = landSeite("ch", () => import("./pages/VergleichKrypto.tsx"));
const VergleichEdelmetalleCh = landSeite("ch", () => import("./pages/VergleichEdelmetalle.tsx"));
const VergleichEtfSparplanCh = landSeite("ch", () => import("./pages/VergleichAbgeleitet.tsx").then((m) => ({ default: m.VergleichEtfSparplan })));

/** Wird nie fertig: Das Nachladen der Seite selbst stößt das nächste Zeichnen an. */
const NIE = new Promise<never>(() => {});

/**
 * Platzhalter, solange eine Seite nachlädt. Beim ersten Aufruf wartet er mit: Dann zeichnet React gar nichts, und der vorgerenderte
 * Inhalt bleibt stehen, statt kurz weiß zu werden (`src/lib/vorabInhalt.ts`).
 */
const RouteFallback = () => {
  if (vorabInhaltSteht()) throw NIE;
  return <div className="min-h-screen bg-background" aria-hidden />;
};

/** Meldet das erste Zeichnen. */
const ErstesZeichnen = () => {
  useLayoutEffect(vorabInhaltErsetzt, []);
  return null;
};

// F3: captured ?src auf jeder Route (nicht nur InvestmentStart), damit die
// Attributionskette Bio/DM -> Guide -> Investmentstart nicht reißt.
const SrcCapture = () => {
  const { search, pathname } = useLocation();
  useEffect(() => {
    captureSrc();
    merkeHerkunft();
  }, [search]);
  useEffect(() => {
    merkeSeite(pathname);
  }, [pathname]);
  return null;
};

// PH4 (16.11.2026): Knöpfe zu /out/<kurzname> springen beim Tippen sofort zum Anbieter (src/lib/partnerKlick.ts).
// Die kleine Tabelle dafür lädt, sobald der Browser Luft hat, und kostet den ersten Seitenaufbau nichts.
const PartnerSprung = () => {
  useEffect(() => {
    document.addEventListener("click", partnerKlick, true);
    const laden = () => void ladePartnerSprung();
    const w = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(laden, { timeout: 1500 });
    else setTimeout(laden, 800);
    return () => document.removeEventListener("click", partnerKlick, true);
  }, []);
  return null;
};

// Bei jedem Routenwechsel oben starten — außer wenn ein Anker (#…) angesprungen wird.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  // LGB9: Steht der vorgerenderte Inhalt, kann der Leser schon gescrollt haben. Das erste Zeichnen wirft ihn nicht nach oben.
  const bleibt = useRef(vorabInhaltSteht());
  useEffect(() => {
    if (bleibt.current) {
      bleibt.current = false;
      return;
    }
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  // Nacht-Tempo (RN25L, 20.11.2026): QueryClientProvider, Toaster, Sonner und TooltipProvider sind raus. Nirgends im
  // Code läuft useQuery, toast() oder ein Radix-Tooltip (die Tooltips der Rechner sind die von recharts), sie
  // luden aber auf jeder Seite rund 200 KB Code im Hauptpaket. Wer sie braucht, setzt den Provider an der Stelle selbst.
  <>
      <BrowserRouter>
        <SrcCapture />
        <PartnerSprung />
        <ScrollToTop />
        <ErstesZeichnen />
        <Einwilligung />
        <Layout>
        <Suspense fallback={<RouteFallback />}>
          <LandWeiche>
          <Routes>
            {/* Öffentlich zugängliche Seiten (Launch: 23.7.26) */}
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
            <Route path="/" element={<Index />} />
            <Route path="/dein-investmentstart" element={<InvestmentStart />} />
            <Route path="/dein-investmentstart/norisbank" element={<AlteAdresse />} />
            <Route path="/dein-investmentstart/:partner" element={<InvestmentStart />} />
            <Route path="/dein-investment-start" element={<InvestmentStart />} key="is-alias" />
            <Route path="/guide" element={<Guide />} />
            {/* AG4: ein Guide. Alte Adressen leiten auf /guide (Liste `weiterleitungen`, wie /wissen). */}
            <Route path="/halal-guide" element={<AlteAdresse />} />
            <Route path="/gratis/guide" element={<AlteAdresse />} />
            <Route path="/anfaengerguide" element={<AlteAdresse />} />
            {ALTE_GUIDE_SCHLUESSEL.map((s) => (
              <Route key={s} path={`/dein-guide/${s}`} element={<AlteAdresse />} />
            ))}
            <Route path="/tools" element={<Tools />} />
            <Route path="/renditerechner" element={<Renditerechner />} />
            <Route path="/inflationsrechner" element={<Inflationsrechner />} />
            <Route path="/bereinigungsrechner" element={<Bereinigungsrechner />} />
            <Route path="/auswanderungsrechner" element={<Auswanderungsrechner />} />
            {/* SEO117 R4 (08.12.2026, Elias: nichts bauen, was Haram voraussetzt): der Kreditkostenrechner ist weg, die Adresse leitet auf /sparzielrechner. */}
            <Route path="/kreditkostenrechner" element={<AlteAdresse />} />
            <Route path="/budgetrechner" element={<Budgetrechner />} />
            <Route path="/sparzielrechner" element={<Sparzielrechner />} />
            <Route path="/zakat-rechner" element={<Zakatrechner />} />
            <Route path="/zakatrechner" element={<Zakatrechner />} />
            <Route path="/rechner" element={<Rechner />} />
            <Route path="/wie-ich-geld-verdiene" element={<WieIchGeldVerdiene />} />
            <Route path="/ueber-mich" element={<UeberMich />} />
            <Route path="/kooperationen" element={<Kooperationen />} />
            {/* Alle Beiträge liegen unter /blog (SEO43, 03.11.2026; vorher /wissen). Eine unbekannte
                /blog/…-Adresse fällt in die Fehlerseite, nicht auf die Übersicht. */}
            <Route path="/blog/halal-etf" element={<HalalEtf />} />
            <Route path="/blog/islamische-bank-deutschland" element={<IslamischeBankDeutschland />} />
            <Route path="/blog/kt-bank-erfahrungen" element={<KtBankHalal />} />
            <Route path="/blog/norisbank-erfahrungen" element={<NorisbankErfahrungen />} />
            {/* GS1 Nr. 4 (13.12.2026): „revolut halal“ zieht von der Karte revolut-alternative auf diese Seite um (D36). */}
            <Route path="/blog/revolut-halal" element={<RevolutHalal />} />
            {/* GS1 Nr. 5 (13.12.2026): „n26 halal“ zieht von der Karte n26-alternative auf diese Seite um (D36). */}
            <Route path="/blog/n26-halal" element={<N26Halal />} />
            <Route path="/blog/traders-place-erfahrungen" element={<TradersPlaceErfahrungen />} />
            <Route path="/blog/zakat" element={<Zakat />} />
            <Route path="/blog/spenden-im-islam" element={<SpendenImIslam />} />
            <Route path="/blog/goldsparplan" element={<Goldsparplan />} />
            <Route path="/blog/halal-aktien" element={<HalalAktien />} />
            {/* B1 Paket 1: zusammengelegt mit /blog/trade-republic-halal, die alte Adresse leitet dorthin (routen.ts weiterleitungen). */}
            <Route path="/blog/trade-republic-alternative" element={<TradeRepublicAlternative />} />
            <Route path="/blog/depot-eroeffnen" element={<DepotEroeffnen />} />
            <Route path="/blog/kinderdepot" element={<Kinderdepot />} />
            <Route path="/blog/altersvorsorge-halal" element={<AltersvorsorgeHalal />} />
            <Route path="/blog/vermoegenswirksame-leistungen-halal" element={<VermoegenswirksameLeistungenHalal />} />
            <Route path="/blog/halal-investieren" element={<HalalInvestieren />} />
            <Route path="/blog/trade-republic-halal" element={<TradeRepublicHalal />} />
            <Route path="/blog/scalable-capital-vs-trade-republic" element={<ScalableVsTradeRepublic />} />
            <Route path="/blog/s-broker-erfahrungen" element={<SBrokerErfahrungen />} />
            <Route path="/blog/s-broker-vs-trade-republic" element={<SBrokerVsTradeRepublic />} />
            {/* SEO99: neuer Blog-Aufbau, beide noindex und nicht in der Sitemap (routen.ts, nichtIndexiert). */}
            <Route path="/blog/trade-republic-depotuebertrag" element={<TradeRepublicDepotuebertrag />} />
            {/* RN6: Check ersetzt das alte Quiz (VergleichAssistent bleibt im Code, rückholbar). */}
            <Route path="/vergleich/start" element={<QuizZumCheck />} />
            {/* RN5: Halal-Finanz-Check, Einstiege ?quelle=aktienliste|halal-anlagen|boykottliste|homepage */}
            <Route path="/check" element={<HalalFinanzCheck />} />
            {/* Großer Vergleich zum Selbsttest, hinter dem Schalter in src/config/checkAusbau.ts; ausgeschaltet führt er auf /check. */}
            <Route path="/check/vergleich" element={<MeinVergleich />} />
            {/* SEO89: Geschäftskonto-Check, eigener Funnel, Einstiege ?quelle=kopf|menue */}
            <Route path="/check/geschaeftskonto" element={<GeschaeftskontoCheck />} />
            <Route path="/vergleich/depot" element={<VergleichDepot />} />
            <Route path="/depot-nummer-1" element={<DepotNummerEins />} />
            {/* DM2 (30.11.2026): „Warum die Norisbank meine Nummer 1 ist“, Seite für die DMs, noindex. */}
            <Route path="/norisbank" element={<NorisbankNummerEins />} />
            {/* LGA6 (LGA-10, 23.12.2026): Verkaufsseiten je Anbieter für die DMs, noindex. Eine Route je Datei in src/data/anbieterSeiten/seiten/, nichts hier eintragen. */}
            {anbieterSeiten.map((seite) => (
              <Route key={seite.pfad} path={seite.pfad} element={<AnbieterVerkaufsseite seite={seite} />} />
            ))}
            {/* GG1 (20.12.2026): Anmeldeseite des Girokonto Guide (YouTube-Lead-Magnet), nirgends verlinkt, noindex wie /guide. */}
            <Route path="/girokonto-guide" element={<GirokontoGuide />} />
            {/* VW6 (16.12.2026): Link-Seite für die Instagram-Bio (Vergleich Deutschland, Österreich, Schweiz, Impressum), noindex, nicht in der Sitemap. */}
            <Route path="/links" element={<Links />} />
            <Route path="/sparkassen-broker" element={<AlteAdresse />} />
            <Route path="/vergleich/girokonto" element={<VergleichGirokonto />} />
            <Route path="/vergleich/krypto" element={<VergleichKrypto />} />
            <Route path="/vergleich/screening-apps" element={<VergleichScreener />} />
            <Route path="/vergleich/steuersoftware" element={<VergleichSteuersoftware />} />
            <Route path="/vergleich/geschaeftskonto" element={<VergleichGeschaeftskonto />} />
            <Route path="/vergleich/edelmetalle" element={<VergleichEdelmetalle />} />
            {/* VG8-02 (25.11.2026): Studenten- und Umrah-Konto sind raus, die alten Adressen leiten auf /vergleich/girokonto. */}
            <Route path="/vergleich/girokonto/umrah-und-urlaub" element={<AlteAdresse />} />
            <Route path="/vergleich/girokonto/studenten" element={<AlteAdresse />} />
            <Route path="/vergleich/etf-sparplan" element={<VergleichEtfSparplan />} />
            <Route path="/vergleiche/methodik" element={<VergleichMethodik />} />
            {/* DACH1 (23.11.2026): Länderversionen. Ohne fertige Liste zeigen sie „in Vorbereitung“ (noindex). */}
            <Route path="/at/vergleiche" element={<Vergleiche />} />
            <Route path="/at/vergleich/depot" element={<VergleichDepotAt />} />
            <Route path="/at/vergleich/girokonto" element={<VergleichGirokontoAt />} />
            <Route path="/at/vergleich/krypto" element={<VergleichKryptoAt />} />
            <Route path="/at/vergleich/edelmetalle" element={<VergleichEdelmetalleAt />} />
            <Route path="/at/vergleich/etf-sparplan" element={<VergleichEtfSparplanAt />} />
            <Route path="/ch/vergleiche" element={<Vergleiche />} />
            <Route path="/ch/vergleich/depot" element={<VergleichDepotCh />} />
            <Route path="/ch/vergleich/girokonto" element={<VergleichGirokontoCh />} />
            <Route path="/ch/vergleich/krypto" element={<VergleichKryptoCh />} />
            <Route path="/ch/vergleich/edelmetalle" element={<VergleichEdelmetalleCh />} />
            <Route path="/ch/vergleich/etf-sparplan" element={<VergleichEtfSparplanCh />} />
            {/* Nicht verlinkt, noindex, nicht in der Sitemap. Freigeschaltet
                wird ueber Instagram und die bestehende Mailkette. */}
            <Route path="/dein-plan/:schluessel" element={<PortfolioPlan />} />
            <Route path="/dein-portfolioplan/:schluessel" element={<MeinPortfolioPlan />} />
            <Route path="/deine-boykottliste/:schluessel" element={<BoykottListe />} />
            <Route path="/dein-gold/:schluessel" element={<GoldPlan />} />
            <Route path="/dein-etf/:schluessel" element={<EtfPlan />} />
            <Route path="/dein-sukuk/:schluessel" element={<SukukPlan />} />
            <Route path="/vergleiche" element={<Vergleiche />} />
            <Route path="/halal-anlagen" element={<HalalAnlagen />} />
            <Route path="/halal-anlagen/:slug" element={<AnlageDetail />} />
            <Route path="/blog" element={<Blog />} />
            {/* Alte Adressen /wissen und /wissen/… leiten direkt aufs Ziel aus der Liste `weiterleitungen`. */}
            <Route path="/wissen" element={<AlteAdresse />} />
            <Route path="/wissen/*" element={<AlteAdresse />} />
            <Route path="/reinigungsrechner" element={<Navigate to="/bereinigungsrechner" replace />} />
            <Route path="/blog/zinsen-im-islam" element={<ZinsenImIslam />} />
            <Route path="/blog/halal-gold-kaufen" element={<HalalGoldKaufen />} />
            <Route path="/blog/ist-leasing-haram" element={<IstLeasingHaram />} />
            <Route path="/blog/girokonto-ohne-zinsen" element={<GirokontoOhneZinsen />} />
            <Route path="/blog/halal-sparen" element={<HalalSparen />} />
            <Route path="/blog/sind-versicherungen-haram" element={<IstVersicherungHaram />} />
            <Route path="/blog/ist-versicherung-haram" element={<AlteAdresse />} />
            <Route path="/blog/sind-aktien-haram" element={<SindAktienHalal />} />
            <Route path="/blog/haus-kaufen-ohne-zinsen" element={<HausKaufenOhneZinsen />} />
            <Route path="/blog/halal-kredit" element={<HalalKreditOhneZinsen />} />
            <Route path="/blog/halal-kredit-ohne-zinsen" element={<AlteAdresse />} />
            <Route path="/blog/nisab" element={<Nisab />} />
            <Route path="/blog/sukuk" element={<Sukuk />} />
            <Route path="/blog/gharar" element={<Gharar />} />
            <Route path="/blog/haeufige-fehler" element={<HaeufigeFehler />} />
            <Route path="/blog/ertraege-reinigen" element={<ErtraegeReinigen />} />
            <Route path="/blog/maysir" element={<Maysir />} />
            <Route path="/blog/erbe" element={<Erbe />} />
            <Route path="/blog/ratenzahlung-haram" element={<RatenzahlungHaram />} />
            <Route path="/blog/ist-bitcoin-halal" element={<IstBitcoinHalal />} />
            {/* B7 Paket 1: Umzug nach -halal zurückgenommen, live bleibt /blog/auto-kaufen-ohne-zinsen (wie main). */}
            <Route path="/blog/auto-kaufen-ohne-zinsen" element={<AutoKaufenOhneZinsen />} />
            <Route path="/blog/kreditkarte-halal" element={<KreditkarteHalal />} />
            <Route path="/blog/dispo-und-schulden" element={<DispoUndSchulden />} />
            <Route path="/blog/ist-trading-haram" element={<TradingForexCfd />} />
            <Route path="/blog/trading-forex-cfd" element={<AlteAdresse />} />
            <Route path="/blog/zakat-auf-aktien-etf-krypto" element={<ZakatAufAktienEtfKrypto />} />
            <Route path="/dokumente" element={<Dokumente />} />
            {/* VG24-02 (Elias 03.12.2026: „Übersicht aller Freebies … Mach das mal komplett raus.“): die alte Übersicht leitet auf die Startseite. */}
            <Route path="/vorlagen" element={<AlteAdresse />} />
            {/* VG24-05 (Elias 03.12.2026: „Diese Vorlagen, Slash Vorlagen. Das kann alles weg … Ich will nur … alle Freebies, die wir per
                Insta verschicken“): Es bleiben nur die Seiten, die ManyChat wirklich verschickt. Alle anderen Adressen unter /vorlagen
                leiten auf die Startseite (alte Mails), siehe src/data/entfernteFreebies.ts. */}
            {ENTFERNTE_FREEBIE_ADRESSEN.map((p) => (
              <Route key={p} path={p} element={<AlteAdresse />} />
            ))}
            <Route path={BF_VOLL_PFAD} element={<VorlageBoykottfreiVoll />} />
            <Route path="/vorlagen/girokonto-bonus" element={<VorlageGirokontoBonus />} />
            {/* Entwurf a4 (31.12.2026): Abhakliste „Girokonto fertig eröffnen“, Route nur mit Schalter (src/config/aufbauKonto.ts), noindex. */}
            {AUFBAU_KONTO.kontoFertig && <Route path={KONTO_FERTIG_PFAD} element={<GirokontoFertig />} />}
            <Route path="/at/vorlagen/girokonto-bonus" element={<VorlageGirokontoBonusAt />} />
            <Route path="/at/vorlagen/broker-vergleich" element={<VorlageBrokerVergleichAt />} />
            <Route path="/vorlagen/broker-vergleich" element={<VorlageBrokerVergleich />} />
            <Route path="/vorlagen/geschaeftskonto-vergleich" element={<VorlageGeschaeftskontoVergleich />} />
            {/* Nicht verlinkt, noindex, nicht in der Sitemap: Opt-in, Danke, volle Fassung. */}
            <Route path="/vorlagen/:slug/:schluessel" element={<VorlageVoll />} />
            {/* VG24-05 (Elias 03.12.2026: „slash hol … macht ja gar keinen Sinn“): die Zwischenseiten /hol/<wort> sind weg. */}
            <Route path="/hol/*" element={<Navigate to="/" replace />} />
            <Route path="/gratis/:freebie" element={<Gratis />} />
            <Route path="/danke/:freebie" element={<Danke />} />
            <Route path="/newsletter" element={<Newsletter />} />
            <Route path="/newsletter/archiv" element={<NewsletterArchiv />} />
            <Route path="/newsletter/:slug" element={<NewsletterAusgabe />} />
            <Route path="/out/:kurzname" element={<Out />} />
            <Route path="/weiter/:kurzname" element={<Weiter />} />
            <Route path="/deals" element={<Deals />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </LandWeiche>
        </Suspense>
        </Layout>
      </BrowserRouter>
  </>
);

export default App;
