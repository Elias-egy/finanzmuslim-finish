import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ZellInhalt } from "@/components/vergleich/VergleichsBausteine";
import type { VergleichsZeile } from "@/components/vergleich/vergleichTypen";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { kaufstatus } from "@/data/kaufstatus";
import { brokerVergleich, DEPOT_ZEILEN } from "@/data/brokerVergleich";
import { girokontoVergleich, GIRO_ZEILEN } from "@/data/girokontoVergleich";
import { kryptoVergleich, KRYPTO_ZEILEN } from "@/data/kryptoVergleich";
import { screenerVergleich, SCREENER_ZEILEN } from "@/data/screenerVergleich";
import { steuersoftwareVergleich, STEUER_ZEILEN } from "@/data/steuersoftwareVergleich";
import { halalAnlagen, type Kategorie } from "@/data/halalAnlagen";
import type { StartPartner } from "@/data/investmentStart";
import { baueSpalten } from "@/data/vergleichHelfer";
import { flatexWertHinweis } from "@/data/flatexHinweise";

/**
 * „Dein Check“ auf der Startseite je Partner (Elias, 15.09.2026): Halal-Merkmale, Kosten und bei Depots die
 * Halal-Anlagen, die dort nachweislich kaufbar sind. Alles kommt aus den Vergleichsdaten, nichts wird hier
 * eingetragen. Was dort fehlt, steht als „noch nicht geprüft“ da.
 */

const KOSTEN_KEYS = {
  depot: ["depotgebuehr", "orderkosten", "etfSparplanKosten", "sparrate"],
  girokonto: ["kontofuehrung", "debitkarte", "girocard", "applePay"],
  krypto: ["gesamtkosten", "auszahlungBitcoin", "anzahlCoins", "mindestbetrag"],
  steuer: ["preis", "zahlung", "abgaben"],
  app: ["kostenlos", "preis", "depot", "zakat"],
} as const;

/** Steuersoftware hat keine Halal-Merkmale, dort stehen stattdessen die Leistungen. */
const LEISTUNGEN_STEUER = ["plattform", "kapital", "selbststaendige", "vermietung", "belegabruf"];

const VERGLEICH = {
  depot: { daten: brokerVergleich, zeilen: DEPOT_ZEILEN, wort: "Depot" },
  girokonto: { daten: girokontoVergleich, zeilen: GIRO_ZEILEN, wort: "Girokonto" },
  krypto: { daten: kryptoVergleich, zeilen: KRYPTO_ZEILEN, wort: "Krypto" },
  steuer: { daten: steuersoftwareVergleich, zeilen: STEUER_ZEILEN, wort: "Steuersoftware" },
  app: { daten: screenerVergleich, zeilen: SCREENER_ZEILEN, wort: "Screening-App" },
} as const;

const KATEGORIE_TITEL: { titel: string; kategorien: Kategorie[] }[] = [
  { titel: "Aktien-ETFs und Fonds", kategorien: ["aktien"] },
  { titel: "Sukuk", kategorien: ["sukuk"] },
  { titel: "Gold und Silber", kategorien: ["gold", "silber"] },
  { titel: "Platin und Palladium", kategorien: ["rohstoffe"] },
];

const Zeile = ({
  zeile,
  wert,
  anbieterId,
}: {
  zeile: VergleichsZeile;
  wert: Parameters<typeof ZellInhalt>[0]["wert"];
  anbieterId?: string;
}) => (
  <div className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-b-0">
    <span className="text-[15px] text-foreground/85">{zeile.label}</span>
    <span className="min-w-0 text-right text-[15px] font-semibold [&_svg]:mx-0">
      <ZellInhalt wert={wert} art={zeile.art} mitQuelle teilsText={zeile.teilsText} zusatz={flatexWertHinweis(anbieterId, zeile.key)} />
    </span>
  </div>
);

const AnbieterCheck = ({ partner }: { partner: StartPartner }) => {
  const istDepot = partner.art === "depot";
  const istSteuer = partner.art === "steuer";
  const istApp = partner.art === "app";
  const istKrypto = partner.art === "krypto";
  const { daten, zeilen, wort } = VERGLEICH[partner.art];
  const roh = daten.find((a) => a.link === `/out/${partner.kurzname}`);
  if (!roh) return null;
  const [spalte] = baueSpalten([roh], zeilen);

  const halal = istSteuer
    ? LEISTUNGEN_STEUER.map((k) => zeilen.find((z) => z.key === k)).filter((z): z is VergleichsZeile => Boolean(z))
    : zeilen.filter((z) => z.gruppe === "halal");
  const kosten = KOSTEN_KEYS[partner.art]
    .map((k) => zeilen.find((z) => z.key === k))
    .filter((z): z is VergleichsZeile => Boolean(z));

  const mitIsin = halalAnlagen.filter((a) => a.isin && ANLAGEN_KAUFBAR[a.isin]);
  const kaufbar = mitIsin.filter((a) => kaufstatus(a.isin!, roh) === "kaufbar");

  return (
    <section className="bg-background py-12 md:py-16">
      <div className="container max-w-[960px]">
        <div className="reveal text-center">
          <span className="eyebrow">Dein Check</span>
          <h2 className="headline mt-3 text-3xl md:text-4xl">
            Das bekommst du bei {partner.kurz}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[16px] text-muted-foreground md:text-[17px]">
            {istApp ? (
              "Prüfe, nach welchem Maßstab die App urteilt und was sie kostet: dieselben Daten wie im Screening-App-Vergleich."
            ) : (
              <>
                Prüfe {istSteuer ? "Leistungen" : "die Halal-Merkmale"} und Kosten, bevor du startest: dieselben
                Daten wie im {wort}-Vergleich.
              </>
            )}
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="reveal card-surface p-5 md:p-6">
            <h3 className="text-[17px] font-bold text-foreground">
              {istSteuer ? "Leistungen" : istApp ? "So urteilt die App" : "Halal-Merkmale"}
            </h3>
            <div className="mt-2">
              {halal.map((z) => (
                <Zeile key={z.key} zeile={z} wert={spalte.werte[z.key]} />
              ))}
            </div>
          </div>
          <div className="reveal card-surface p-5 md:p-6">
            <h3 className="text-[17px] font-bold text-foreground">Kosten</h3>
            <div className="mt-2">
              {kosten.map((z) => (
                <Zeile key={z.key} zeile={z} wert={spalte.werte[z.key]} anbieterId={roh.id} />
              ))}
            </div>
          </div>
        </div>

        {/* Unter 3 belegten Anlagen sagt die Karte mehr über die Recherche als über den Anbieter. */}
        {istDepot && kaufbar.length >= 3 && (
          <div className="reveal card-surface mt-4 p-5 md:p-6">
            <h3 className="text-[17px] font-bold text-foreground">
              Diese Halal-Anlagen gibt es bei {partner.kurz}
            </h3>
            <div className="mt-3 space-y-4">
              {KATEGORIE_TITEL.map(({ titel, kategorien }) => {
                const liste = kaufbar.filter((a) =>
                  kategorien.includes(a.kategorie),
                );
                if (liste.length === 0) return null;
                return (
                  <div key={titel}>
                    <p className="text-[13px] font-semibold text-muted-foreground">
                      {titel}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {liste.map((a) => (
                        <Link
                          key={a.slug}
                          to={`/halal-anlagen/${a.slug}`}
                          className="rounded-lg border border-border bg-card px-3 py-1.5 text-[14px] text-foreground transition-colors hover:border-primary hover:text-primary"
                        >
                          {a.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link
            to={
              istDepot
                ? "/vergleich/depot"
                : istSteuer
                  ? "/vergleich/steuersoftware"
                  : istApp
                    ? "/vergleich/screening-apps"
                    : istKrypto
                      ? "/vergleich/krypto"
                      : "/vergleich/girokonto"
            }
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:underline"
          >
            Alle Anbieter im Vergleich <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AnbieterCheck;
