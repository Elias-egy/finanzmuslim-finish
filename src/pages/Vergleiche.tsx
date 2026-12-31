import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ChevronRight } from "lucide-react";
import Seo from "@/components/Seo";
import { LandWahl } from "@/components/land/LandWahl";
import VergleichKarte, { CREME, TINTE } from "@/components/vergleich/VergleichKarte";
import { hatLandVersionSchlank as hatLandVersion, landFreigegebenSchlank as landFreigegeben, landHatFreigegebenesSchlank as landHatFreigegebenes } from "@/data/land/freigabe";
import { vergleicheMeta } from "@/data/dienstleistung";
import { VERGLEICH_KARTEN } from "@/data/vergleichKarten";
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
/** Hinten, als zwei kleine Karten (VG1, 23.11.2026: „Dann kommt das halt später erst“; SN3 Prüfer: zwei kleine Karten statt Linkzeile). */
const WEITERE = [
  { name: "Halal-Aktien-Apps", to: "/vergleich/screening-apps" },
  { name: "Steuersoftware", to: "/vergleich/steuersoftware" },
];

/**
 * „Wie wir bewerten“ auf drei kurze Zeilen (SN3, Prüfer SN2 MUSS 3; Elias SN2: „ohne zu viel Text … clean und easy“). Der Rest steht in der Methodik,
 * auf die der Link darunter führt. Österreich: Lücken stehen als Strich (DACH1).
 */
const bewertung = (land: Land): string[] => [
  "Erst wird geprüft, dann über Partnerschaft gesprochen.",
  "Wessen Zinsen sich nicht abschalten lassen, steht ganz hinten.",
  land === "at" ? "Jede Angabe hat einen Beleg mit Stand, sonst einen Strich." : "Jede Angabe ist mit Stand geprüft.",
];

/** Ziel einer Karte im Land (DACH1): die fertige Länderversion, sonst keins (Karte grau mit „bald“). Deutschland nimmt die deutsche Seite. */
const zielImLand = (toDe: string, land: Land): string | undefined =>
  land === "de" ? toDe : hatLandVersion(toDe) && landFreigegeben(land, toDe) ? landPfad(toDe, land) : undefined;

/** Eine Karte, deren Länderversion noch nicht fertig ist: grau, ohne Link. */
const BaldKarte = ({ titel }: { titel: string }) => (
  <div aria-disabled="true" className={cn("relative flex min-h-[156px] flex-col gap-1.5 rounded-[20px] p-5 opacity-60 lg:min-h-[208px] lg:rounded-[28px] lg:p-6", CREME, TINTE)}>
    <span className="badge-soon absolute right-4 top-4">bald</span>
    <span className="block pr-12 text-[22px] font-bold leading-[1.15] lg:text-[26px]">{titel}</span>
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

    {/* Erster Schirm wie auf der Startseite, nur Titel, ein Satz und Länderwahl (SN3, Prüfer SN2 MUSS 3). Der Satz nach der H1 ist fest
        (dienstleistungSeo116.test.tsx, Elias SEO117-06). Brotkrumen am Handy leise als „← Start“, ab sm mit Pfad (P7: Link „finanzmuslim Startseite“). */}
    <section aria-labelledby="vergleiche-titel" className="rounded-b-[32px] bg-primary text-white lg:rounded-b-[40px]">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-8 pt-3 sm:px-6 lg:pb-14 lg:pt-6">
        <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-1 text-[13px] text-white/75">
          <Link to="/" className="inline-flex min-h-[32px] items-center gap-1 hover:text-white hover:underline">
            <ArrowLeft className="h-3.5 w-3.5 sm:hidden" aria-hidden />
            <StartAnker />
          </Link>
          <ChevronRight className="hidden h-3.5 w-3.5 sm:block" aria-hidden />
          <span className="hidden text-white sm:inline">Vergleiche</span>
        </nav>
        <h1 id="vergleiche-titel" className="mt-4 text-[42px] font-bold leading-[1.02] tracking-[-0.03em] [text-wrap:balance] sm:text-[52px] lg:mt-8 lg:text-[64px]">
          Alle Vergleiche
        </h1>
        <p className="mt-3 max-w-[520px] text-[17px] leading-[26px] text-white/90 lg:mt-5 lg:text-[19px] lg:leading-[30px]">
          Wir prüfen Anbieter nach Kriterien, die in normalen Vergleichen fehlen.
        </p>
        <LandWahl aufBlau className="mt-5 lg:mt-8" />
      </div>
    </section>

    <div className="mx-auto mt-4 w-full max-w-[1200px] px-4 sm:px-6 lg:mt-8">
      {/* Karten wie auf financemuslim.com: am Handy eine Spalte, groß, mit Titel, Satz, Logos und Pfeil. */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 lg:gap-4">
        {karten.map((k) => {
          const to = zielImLand(k.to, land);
          /* SN4c-01 (Elias 23.12.2026: Kartenzeilen „Ganz weg“, wie auf der Startseite): sichtbar nur Titel, Logos, Pfeil. Das Suchwort
             des Landes (SEO117 Runde 8, z. B. „Broker-Vergleich für Österreich“) bleibt im Linktext für Suchmaschinen und Vorleser. */
          const suchwort = land !== "de" ? k.zeileLand?.[land]?.replace(/\.$/, "") : undefined;
          const logos = land === "de" ? k.logos : (k.logosLand?.[land] ?? []);
          return to ? (
            <VergleichKarte key={k.id} titel={k.titel} zeile={k.zeile} to={to} ankerZusatz={suchwort ?? k.ankerZusatz} logos={logos} gross ohneZeile zeileHandy />
          ) : (
            <BaldKarte key={k.id} titel={k.titel} />
          );
        })}
        {land === "de" && (
          <Link
            to="/halal-anlagen"
            className={cn(
              "group relative flex min-h-[112px] flex-col justify-center rounded-[20px] p-5 transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none sm:col-span-2 lg:col-span-3 lg:min-h-[120px] lg:rounded-[28px] lg:px-6",
              /* SN4e: am Handy dieselbe Zeile wie die Vergleiche darüber (64 px, Pfeil ohne Kreis). */
              "max-sm:min-h-[64px] max-sm:flex-row max-sm:items-center max-sm:justify-between max-sm:gap-3 max-sm:rounded-[16px] max-sm:py-3 max-sm:pl-4 max-sm:pr-3",
              CREME,
              TINTE,
            )}
          >
            <span className="block pr-12 text-[22px] font-bold leading-[1.15] group-hover:underline group-hover:underline-offset-4 max-sm:pr-0 max-sm:text-[17px] max-sm:leading-[1.2] lg:text-[26px]">
              Halal-Anlagen<span className="sr-only"> finden, {ANZAHL_HALAL_ANLAGEN} geprüfte ETFs, Sukuk, Gold und Krypto</span>
            </span>
            <span aria-hidden className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#13233A] text-white group-hover:bg-primary max-sm:static max-sm:h-6 max-sm:w-6 max-sm:shrink-0 max-sm:translate-y-0 max-sm:bg-transparent max-sm:text-[#13233A] max-sm:group-hover:bg-transparent lg:right-5 lg:h-11 lg:w-11 dark:bg-primary dark:max-sm:bg-transparent dark:max-sm:text-foreground">
              <ArrowRight className="h-[18px] w-[18px] lg:h-5 lg:w-5" />
            </span>
          </Link>
        )}
      </div>

      {/* SN4 (Elias SN3-01 zu Österreich: „es ist noch ein bisschen too much“): Kartensätze in einer Zeile, der Zusatzsatz unter den Karten
          (SEO117 Runde 9, Semrush „konto österreich eröffnen“) fällt weg. */}

      {land === "de" && (
        <>
          <h2 className="mt-10 text-[20px] font-bold tracking-[-0.02em] lg:mt-14 lg:text-[24px]">Auch im Vergleich</h2>
          <ul className="mt-3 grid grid-cols-2 gap-3 lg:max-w-[600px] lg:gap-4">
            {WEITERE.map((w) => (
              <li key={w.to}>
                <Link
                  to={w.to}
                  className={cn(
                    "group flex min-h-[64px] items-center justify-between gap-2 rounded-[16px] px-4 py-3 text-[16px] font-bold leading-tight transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none lg:rounded-[20px] lg:text-[17px]",
                    CREME,
                    TINTE,
                  )}
                >
                  <span className="group-hover:underline group-hover:underline-offset-4">{w.name}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Selbsttest am Ende wie auf der Startseite. Nur Deutschland: Länderseiten führen nicht in den deutschen Check (DACH1 Prüfung S-4,
          LandWahl.test.tsx); der Vorschlag des Prüfers SN2 für /at/vergleiche weicht dem. */}
      {land === "de" && (
        <div className="mt-10 rounded-[28px] bg-primary px-5 py-8 text-white sm:px-8 lg:mt-14 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:rounded-[32px] lg:px-14 lg:py-12">
          <div>
            {/* SN4c-01 (Elias 23.12.2026, gewählt), wie auf der Startseite. */}
            <h2 className="text-[28px] font-bold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] lg:text-[40px]">Noch nicht sicher?</h2>
            <p className="mt-3 max-w-[480px] text-[17px] leading-[26px] text-white/90 lg:text-[19px] lg:leading-[30px]">
              Beantworte ein paar Fragen. Nach 60 Sekunden weißt du, mit welchem Girokonto oder Depot du startest.
            </p>
          </div>
          <Link
            to="/check?quelle=quiz"
            className="group mt-6 inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 text-[17px] font-bold text-primary transition-colors hover:bg-[#EBF2FF] sm:w-auto lg:mt-0"
          >
            Selbsttest starten
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      )}

      <section className="mt-10 lg:mt-14">
        <h2 className="text-[20px] font-bold tracking-[-0.02em] lg:text-[24px]">Wie wir bewerten</h2>
        <ul className="mt-4 space-y-2.5">
          {bewertung(land).map((punkt) => (
            <li key={punkt} className="flex gap-3 text-[16px] leading-[24px] text-foreground">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
              <span>{punkt}</span>
            </li>
          ))}
        </ul>
        {land === "de" && (
          <Link to="/vergleiche/methodik" className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-[16px] font-semibold text-primary hover:underline">
            So bewerten wir im Einzelnen
            <ChevronRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </section>
    </div>
  </main>
  );
};

export default Vergleiche;
