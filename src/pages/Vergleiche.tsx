import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import Seo from "@/components/Seo";
import { LandWahl } from "@/components/land/LandWahl";
import VergleichKarte, { CREME, TINTE } from "@/components/vergleich/VergleichKarte";
import { hatLandVersion, landFreigegeben, landHatFreigegebenes } from "@/data/land";
import { vergleicheMeta } from "@/data/dienstleistung";
import { VERGLEICH_KARTEN, type VergleichKarteDaten } from "@/data/vergleichKarten";
import { LAENDER, landPfad, type Land } from "@/lib/land";
import { useLand } from "@/lib/useLand";
import { ANZAHL_HALAL_ANLAGEN } from "@/data/anzahlen";
import StartAnker from "@/components/StartAnker";
import { cn } from "@/lib/utils";

/*
 * SN2 (Elias 22.12.2026, raw/2026-12-22-elias-sn2-01-startseite-urteil-too-much-titel-top3-beige.md im Vault: „diese Anbieter, wo du dir
 * jeden Vergleich angucken kannst. Die sehen irgendwie nicht so gut aus … geh mal all out … clean und easy“): die Übersicht im Look der
 * neuen Startseite. Blauer erster Schirm mit Länderwahl, darunter dieselben Karten wie auf der Startseite (`VergleichKarte`, Top 3 als
 * Logos), wenig Text. Reihenfolge wie die Startseite (Regelbuch 25.11.), nicht mehr in Gruppen. Halal-Aktien-Apps und Steuersoftware
 * stehen weiter klein dahinter (VG1, 23.11.2026: „Dann kommt das halt später erst“).
 */
/** Hinten, ohne Karte (VG1, 23.11.2026). */
const WEITERE = [
  { name: "Halal-Aktien-Apps", to: "/vergleich/screening-apps" },
  { name: "Steuersoftware", to: "/vergleich/steuersoftware" },
];

const bewertung = [
  "Zuerst wird geprüft, dann wird über eine Partnerschaft gesprochen. Nie umgekehrt.",
  "Anbieter ohne Partnerschaft werden trotzdem gelistet.",
  "Wessen Zinsen sich nicht abschalten lassen, steht ganz hinten (im Krypto-Vergleich bekommt er keine Note). Was nicht belegt ist, steht als „Offen“ da und ist kein Urteil.",
  "Jede Angabe ist mit Stand geprüft.",
  "Mit Stern markierte Links sind Werbe- oder Affiliate-Links.",
];

/**
 * DACH1 Prüfung 2 (S-8, S-9): In Österreich zählt im Edelmetall-Vergleich nur Gold, und „Dispo“ heißt dort Überziehung.
 * Kacheltexte, die im Land anders lauten, nach Name der Kachel.
 */
/* SEO117 Runde 8: Nebenwörter der österreichischen Suche im Kacheltext (Semrush AT, sichtbarkeit-landkarte 1d): „broker vergleich österreich“ 590,
   „etf sparplan österreich“ 170, „gold kaufen österreich“ 2.900, „girokonto österreich“ 140. Kachelname bleibt (Linkplan SEO106). */
const DESC_LAND: Partial<Record<Land, Partial<Record<VergleichKarteDaten["id"], string>>>> = {
  at: {
    depot: "Broker-Vergleich für Österreich: finde das Depot, bei dem du zinsfrei in Halal-Anlagen investierst.",
    "etf-sparplan": "ETF-Sparplan in Österreich: jeden Monat automatisch in Halal-ETFs anlegen, ohne Kosten für den Sparplan.",
    edelmetalle: "Finde das Depot, in dem du in Österreich Gold zinsfrei kaufst.",
    girokonto: "Finde das Girokonto in Österreich ohne Zins, ohne Überziehung und mit Karte ohne Kredit.",
  },
  /* neon CH 04.12.2026: in der Schweiz das Wort „Dispo“ meiden (data/stand/rebrand.md, VG26). */
  ch: { girokonto: "Ein Konto ohne Zinsen und ohne Überziehung." },
};

/** Was unter „Wie wir bewerten“ im Land anders lautet. Österreich: Lücken stehen als Strich, nicht alles ist geprüft. */
const BEWERTUNG_LAND: Partial<Record<Land, Record<string, string>>> = {
  at: { "Jede Angabe ist mit Stand geprüft.": "Jede Angabe hat einen Beleg mit Stand. Fehlt einer, steht ein Strich." },
};

/** Ziel einer Karte im Land (DACH1): die fertige Länderversion, sonst keins (Karte grau mit „bald“). Deutschland nimmt die deutsche Seite. */
const zielImLand = (toDe: string, land: Land): string | undefined =>
  land === "de" ? toDe : hatLandVersion(toDe) && landFreigegeben(land, toDe) ? landPfad(toDe, land) : undefined;

/** Eine Karte, deren Länderversion noch nicht fertig ist: grau, ohne Link. */
const BaldKarte = ({ titel, zeile }: { titel: string; zeile: string }) => (
  <div aria-disabled="true" className={cn("relative flex min-h-[128px] flex-col gap-1.5 rounded-[20px] p-4 opacity-60 lg:min-h-[208px] lg:rounded-[28px] lg:p-6", CREME, TINTE)}>
    <span className="badge-soon absolute right-3 top-3">bald</span>
    <span className="block pr-12 text-[18px] font-bold leading-[1.15] lg:text-[26px]">{titel}</span>
    <span className="block text-[15px] leading-[22px] opacity-80 lg:text-[17px] lg:leading-[26px]">{zeile}</span>
  </div>
);

const Vergleiche = () => {
  const land = useLand();
  /* Eine Länderübersicht ohne einen einzigen fertigen Vergleich bleibt aus dem Index (noindex, nicht in der Sitemap). */
  const leer = land !== "de" && !landHatFreigegebenes(land);
  /* DACH1 Prüfung S-4: Die Länderübersicht zeigt nur Ländervergleiche (kein Geschäftskonto, keine Halal-Anlagen, keine Steuersoftware). */
  const karten = VERGLEICH_KARTEN.filter((k) => land === "de" || hatLandVersion(k.to));
  return (
  <main className="bg-background pb-6 lg:pb-10">
    <Seo
      /* SEO115 M9 und Soll 8 (80-20-upgrades.md): kein „Halal Depot“ vorn, das Wort gehört /vergleich/depot; Länder unter 60 Zeichen. */
      title={land === "de" ? "Alle Vergleiche: Depot, Girokonto, Gold | finanzmuslim" : `Alle Vergleiche für ${LAENDER[land].mitArtikel} | finanzmuslim`}
      /* SEO116 S1 und S4: Die Beschreibung sagt, was wir anbieten (Semrush: Dienstleister-Seiten werden am häufigsten zitiert). */
      description={vergleicheMeta(land)}
      path={landPfad("/vergleiche", land)}
      noindex={leer}
      /* SEO116 S4: hreflang de-DE und de-AT, wo es die Gegenstücke gibt (Deutschland und Österreich); jede Seite nennt sich selbst, x-default ist Deutschland.
         Die Schweiz hat keinen fertigen Vergleich und steht nicht darin. */
      alternates={
        land !== "ch" && landHatFreigegebenes("at")
          ? [
              { hreflang: LAENDER.de.hreflang, path: landPfad("/vergleiche", "de") },
              { hreflang: LAENDER.at.hreflang, path: landPfad("/vergleiche", "at") },
              { hreflang: "x-default", path: landPfad("/vergleiche", "de") },
            ]
          : undefined
      }
      locale={LAENDER[land].hreflang.replace("-", "_")}
      brotkrumen={[{ name: "Vergleiche", path: landPfad("/vergleiche", land) }]}
    />

    {/* Erster Schirm wie auf der Startseite: blau, runde Ecken unten, Brotkrumen leise oben (P7 bleibt: Link „finanzmuslim Startseite“). */}
    <section aria-labelledby="vergleiche-titel" className="rounded-b-[32px] bg-primary text-white lg:rounded-b-[40px]">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-8 pt-4 sm:px-6 lg:pb-14 lg:pt-6">
        <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-1 text-[13px] text-white/75">
          <Link to="/" className="hover:text-white hover:underline">
            <StartAnker />
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-white">Vergleiche</span>
        </nav>
        <h1 id="vergleiche-titel" className="mt-5 text-[42px] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance] sm:text-[52px] lg:mt-8 lg:text-[64px]">
          Alle Vergleiche
        </h1>
        <p className="mt-3 max-w-[520px] text-[17px] leading-[26px] text-white/90 lg:mt-5 lg:text-[19px] lg:leading-[30px]">
          Wir prüfen Anbieter nach Kriterien, die in normalen Vergleichen fehlen.
        </p>
        {/* SEO117 Runde 9 (Semrush On Page SEO Checker /at/vergleiche: „konto österreich eröffnen“, „konto eröffnen“, „online eröffnen“): Aussage wie in den
            Vergleichen für Österreich („die du mit Wohnsitz in Österreich eröffnen kannst“, „mit einem gültigen Ausweis und einer Adresse in Österreich“). */}
        {land === "at" && (
          <p className="mt-3 max-w-[620px] text-[16px] leading-[25px] text-white/80">
            Ein Konto in Österreich eröffnen: Jedes Girokonto und Depot hier kannst du mit Wohnsitz in Österreich eröffnen. Du brauchst einen gültigen
            Ausweis, die Bestätigung läuft meist online über die Kamera deines Smartphones.
          </p>
        )}
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:mt-8">
          <LandWahl aufBlau />
          {land === "de" && (
            <Link
              to="/check?quelle=quiz"
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-primary transition-colors hover:bg-[#EBF2FF] sm:w-auto"
            >
              Selbsttest starten
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          )}
        </div>
      </div>
    </section>

    <div className="mx-auto mt-4 w-full max-w-[1200px] px-4 sm:px-6 lg:mt-8">
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 lg:gap-4">
        {karten.map((k) => {
          const to = zielImLand(k.to, land);
          const zeile = DESC_LAND[land]?.[k.id] ?? k.zeile;
          return to ? (
            <VergleichKarte key={k.id} titel={k.titel} zeile={zeile} to={to} ankerZusatz={k.ankerZusatz} logos={land === "de" ? k.logos : []} zeileAmHandy />
          ) : (
            <BaldKarte key={k.id} titel={k.titel} zeile={zeile} />
          );
        })}
      </div>

      {land === "de" && (
        <Link
          to="/halal-anlagen"
          className={cn(
            "group mt-2 flex min-h-[88px] items-center justify-between gap-4 rounded-[20px] p-4 transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none lg:mt-4 lg:rounded-[28px] lg:px-6",
            CREME,
            TINTE,
          )}
        >
          <span>
            <span className="block text-[18px] font-bold leading-[1.15] group-hover:underline group-hover:underline-offset-4 lg:text-[26px]">
              Halal-Anlagen<span className="sr-only"> finden</span>
            </span>
            <span className="mt-1 block text-[15px] leading-[22px] opacity-80 lg:text-[17px]">{ANZAHL_HALAL_ANLAGEN} geprüfte ETFs, Sukuk, Gold und Krypto.</span>
          </span>
          <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#13233A] text-white group-hover:bg-primary lg:h-11 lg:w-11 dark:bg-primary">
            <ArrowRight className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
          </span>
        </Link>
      )}

      {land === "de" && (
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] lg:mt-6">
          <span className="text-muted-foreground">Auch im Vergleich:</span>
          {WEITERE.map((w) => (
            <Link key={w.to} to={w.to} className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-primary hover:underline">
              {w.name}
              <ChevronRight className="h-4 w-4" aria-hidden />
            </Link>
          ))}
        </p>
      )}

      <section className="mt-10 border-t border-border pt-8 lg:mt-14 lg:pt-12">
        <h2 className="text-[24px] font-bold tracking-[-0.02em] lg:text-[30px]">Wie wir bewerten</h2>
        <ul className="mt-5 grid gap-x-10 gap-y-3 lg:grid-cols-2">
          {bewertung.map((p) => BEWERTUNG_LAND[land]?.[p] ?? p).map((punkt) => (
            <li key={punkt} className="flex gap-3 text-[15px] leading-[23px] text-foreground lg:text-[16px] lg:leading-[25px]">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <span>{punkt}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  </main>
  );
};

export default Vergleiche;
