import { Link } from "react-router-dom";
import {
  Banknote,
  Briefcase,
  Bitcoin,
  ChevronRight,
  Coins,
  FileText,
  LineChart,
  Repeat,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Seo from "@/components/Seo";
import { LandWahl } from "@/components/land/LandWahl";
import { hatLandVersionSchlank as hatLandVersion, landFreigegebenSchlank as landFreigegeben, landHatFreigegebenesSchlank as landHatFreigegebenes } from "@/data/land/freigabe";
import { vergleicheMeta } from "@/data/dienstleistung";
import { LAENDER, landPfad, type Land } from "@/lib/land";
import { useLand } from "@/lib/useLand";
import { ANZAHL_APPS, ANZAHL_HALAL_ANLAGEN, ANZAHL_STEUERPROGRAMME, zahlwort } from "@/data/anzahlen";
import StartAnker from "@/components/StartAnker";

type Vergleich = { name: string; desc: string; icon: LucideIcon; to?: string };
type Gruppe = { titel: string; eintraege: Vergleich[] };

/* VG1 (Elias 23.11.2026: „Also 8 immer draußen haben“, raw/2026-11-23-elias-vg1-01-rankings-acht-vergleiche-naeher-am-sale.md
   im Vault): acht Vergleiche oben, sortiert nach Nähe zur Eröffnung. Halal-Aktien-Apps und Steuersoftware brachten keinen
   Abschluss und stehen klein unter „Weitere Vergleiche“ („Dann kommt das halt später erst“). */
/* VG2 (Elias 23.11.2026: „Geschäftskonto könnte aber noch ganz oben sein.“): Geschäftskonto ganz oben. */
/* SEO106 (Linkplan, Zeilen „Übersicht“): Kachelnamen mit dem Zielwort der Zielseite. Der Name ist auch der Schlüssel in DESC_LAND. */
const gruppen: Gruppe[] = [
  {
    titel: "Für Selbstständige",
    eintraege: [
      {
        name: "Geschäftskonto Vergleich",
        desc: "Finde das Geschäftskonto ohne Zins, ohne Dispo und mit Karte ohne Kredit.",
        icon: Briefcase,
        to: "/vergleich/geschaeftskonto",
      },
    ],
  },
  {
    titel: "Investieren",
    eintraege: [
      {
        name: "Halal Depot Vergleich",
        desc: "Finde das Depot, bei dem du zinsfrei in Halal-Anlagen investierst.",
        icon: LineChart,
        to: "/vergleich/depot",
      },
      {
        name: "ETF Sparplan Vergleich",
        desc: "Jeden Monat automatisch in Halal-ETFs anlegen, ohne Kosten für den Sparplan.",
        icon: Repeat,
        to: "/vergleich/etf-sparplan",
      },
      {
        name: "Edelmetalle kaufen im Depot",
        desc: "Finde das Depot, in dem du Gold und Silber zinsfrei kaufst.",
        icon: Coins,
        to: "/vergleich/edelmetalle",
      },
      {
        name: "Halal-Anlagen finden",
        desc: `${ANZAHL_HALAL_ANLAGEN} Anlagen: ETFs, Sukuk, Gold, Silber, Platin und Krypto, mit dem Nachweis dazu.`,
        icon: ShieldCheck,
        to: "/halal-anlagen",
      },
      {
        name: "Krypto-Vergleich",
        desc: "Finde die Börse, bei der du echte Coins zinsfrei kaufst.",
        icon: Bitcoin,
        to: "/vergleich/krypto",
      },
    ],
  },
  {
    titel: "Konto",
    eintraege: [
      {
        name: "Halal Girokonto Vergleich",
        desc: "Finde das Konto ohne Zins, ohne Dispo und mit Karte ohne Kredit.",
        icon: Banknote,
        to: "/vergleich/girokonto",
      },
    ],
  },
];

/** Hinten, ohne Kachel (VG1, 23.11.2026). */
const weitere: Vergleich[] = [
  {
    name: "Halal-Aktien-Apps",
    desc: `Vergleiche ${zahlwort(ANZAHL_APPS)} Apps, die einzelne Aktien auf Halal prüfen.`,
    icon: ScanSearch,
    to: "/vergleich/screening-apps",
  },
  {
    name: "Steuersoftware",
    desc: `Vergleiche ${ANZAHL_STEUERPROGRAMME} Programme für die Steuererklärung.`,
    icon: FileText,
    to: "/vergleich/steuersoftware",
  },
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
const DESC_LAND: Partial<Record<Land, Record<string, string>>> = {
  at: {
    "Halal Depot Vergleich": "Broker-Vergleich für Österreich: finde das Depot, bei dem du zinsfrei in Halal-Anlagen investierst.",
    "ETF Sparplan Vergleich": "ETF-Sparplan in Österreich: jeden Monat automatisch in Halal-ETFs anlegen, ohne Kosten für den Sparplan.",
    "Edelmetalle kaufen im Depot": "Finde das Depot, in dem du in Österreich Gold zinsfrei kaufst.",
    "Halal Girokonto Vergleich": "Finde das Girokonto in Österreich ohne Zins, ohne Überziehung und mit Karte ohne Kredit.",
  },
};

/** Was unter „Wie wir bewerten“ im Land anders lautet. Österreich: Lücken stehen als Strich, nicht alles ist geprüft. */
const BEWERTUNG_LAND: Partial<Record<Land, Record<string, string>>> = {
  at: { "Jede Angabe ist mit Stand geprüft.": "Jede Angabe hat einen Beleg mit Stand. Fehlt einer, steht ein Strich." },
};

const Kachel = ({ name, desc: descDe, icon: Icon, to: toDe, land = "de" }: Vergleich & { land?: Land }) => {
  const desc = DESC_LAND[land]?.[name] ?? descDe;
  /* DACH1: In Österreich und der Schweiz führt die Kachel in die Länderversion, wenn es sie gibt und sie fertig ist.
     Ohne Länderversion bleibt die Kachel bei Deutschland (Halal-Anlagen, Check), eine unfertige steht grau mit „bald“. */
  const hatVersion = toDe ? hatLandVersion(toDe) : false;
  const to = toDe && land !== "de" && hatVersion && landFreigegeben(land, toDe) ? landPfad(toDe, land) : toDe && land !== "de" && hatVersion ? undefined : toDe;
  const inhalt = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon className={`h-5 w-5 ${to ? "text-primary" : "text-muted-foreground"}`} aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold text-foreground">{name}</span>
        <span className="mt-1 block text-[14px] text-muted-foreground">{desc}</span>
      </span>
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className="flex min-h-[88px] items-start gap-3 card-surface p-4 transition-colors hover:border-primary"
      >
        {inhalt}
      </Link>
    );
  }

  return (
    <div
      aria-disabled="true"
      className="relative flex min-h-[88px] items-start gap-3 rounded-lg border border-border bg-muted p-4 opacity-70"
    >
      <span className="badge-soon absolute right-2 top-2">bald</span>
      {inhalt}
    </div>
  );
};

const Vergleiche = () => {
  const land = useLand();
  /* Eine Länderübersicht ohne einen einzigen fertigen Vergleich bleibt aus dem Index (noindex, nicht in der Sitemap). */
  const leer = land !== "de" && !landHatFreigegebenes(land);
  return (
  <main className="bg-background">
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
    <div className="container py-10 md:py-14">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-1 text-[13px] text-muted-foreground">
        <Link to="/" className="hidden hover:text-primary sm:inline">
          <StartAnker />
        </Link>
        <ChevronRight className="hidden h-3.5 w-3.5 sm:block" aria-hidden />
        <span className="text-foreground">Vergleiche</span>
      </nav>
      <LandWahl />
      </div>

      <header className="mt-6 max-w-3xl">
        <h1 className="text-3xl font-bold leading-tight text-foreground md:text-4xl">Anbieter im Vergleich</h1>
        <p className="mt-3 text-[17px] text-muted-foreground">
          Wir prüfen Anbieter nach Kriterien, die in normalen Vergleichen fehlen. Was zählt, ist nicht
          nur der Preis, sondern ob das Produkt zu deinem Glauben passt.
        </p>
        {/* SEO117 Runde 9 (Semrush On Page SEO Checker /at/vergleiche: „konto österreich eröffnen“, „konto eröffnen“, „online eröffnen“): Aussage wie in den
            Vergleichen für Österreich („die du mit Wohnsitz in Österreich eröffnen kannst“, „mit einem gültigen Ausweis und einer Adresse in Österreich“). */}
        {land === "at" && (
          <p className="mt-3 text-[17px] text-muted-foreground">
            Ein Konto in Österreich eröffnen: Jedes Girokonto und Depot hier kannst du mit Wohnsitz in Österreich eröffnen. Du brauchst einen gültigen
            Ausweis, die Bestätigung läuft meist online über die Kamera deines Smartphones.
          </p>
        )}
        {land === "de" && (
        <Link
          to="/check?quelle=quiz"
          className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center rounded-lg bg-primary px-8 text-[17px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover sm:w-auto"
        >
          Selbsttest starten
        </Link>
        )}
        {land === "de" && <p className="mt-2 text-[14px] text-muted-foreground">Finde in 3 Fragen, was zu dir passt. 60 Sekunden, kostenlos.</p>}
      </header>

      <div className="mt-12 space-y-12">
        {gruppen.map((gruppe) => (
          <section key={gruppe.titel}>
            <h2 className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">
              {gruppe.titel}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gruppe.eintraege.filter((v) => v.to && (land === "de" || hatLandVersion(v.to))).map((v) => (
                <Kachel key={v.name} {...v} land={land} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* DACH1 Prüfung S-4: Die Länderübersicht zeigt nur Ländervergleiche. Steuersoftware, der
          Check und die Halal-Anlagen sind deutsche Seiten und stehen dort nicht. */}
      {land === "de" && (
      <section className="mt-12">
        <h2 className="text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">Weitere Vergleiche</h2>
        <ul className="mt-3 space-y-2">
          {weitere.map((v) => (
            <li key={v.name}>
              <Link to={v.to!} className="text-[15px] font-semibold text-primary hover:underline">
                {v.name}
              </Link>
              <span className="text-[15px] text-muted-foreground">: {v.desc}</span>
            </li>
          ))}
        </ul>
      </section>
      )}

      <section className="card-surface mt-14 p-6 md:p-8">
        <h2 className="text-xl font-bold text-foreground">Wie wir bewerten</h2>
        <ul className="mt-4 space-y-3">
          {bewertung.map((p) => BEWERTUNG_LAND[land]?.[p] ?? p).map((punkt) => (
            <li key={punkt} className="flex gap-3 text-[15px] text-foreground">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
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
