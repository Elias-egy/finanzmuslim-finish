import { useState } from "react";
import { ANBIETER_LOGOS, logoMass } from "@/data/anbieterLogos";
import { LOGO_MASSE } from "@/data/anbieterLogoMasse";

const logoToken = import.meta.env.VITE_LOVABLE_CONNECTOR_LOGO_DEV_API_KEY;

/** Kürzel als Rückfall, wenn kein Logo lädt. Zwei Buchstaben reichen. */
const kuerzelAus = (name: string) => {
  const teile = name.split(/[\s-]+/).filter(Boolean);
  if (teile.length >= 2) return (teile[0][0] + teile[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
};

/**
 * Rundes Anbieterlogo für die Vergleiche. Holt das Bild über die Domain bei
 * Logo.dev. Der Rückfall auf das Kürzel bleibt dauerhaft nötig, weil nicht
 * jeder Anbieter ein Logo herausgibt und der Schlüssel im Build fehlen kann.
 */
export const AnbieterLogo = ({
  name,
  domain,
  gross = false,
  klein = false,
  rand = false,
}: {
  name: string;
  domain?: string;
  gross?: boolean;
  /** Kleines Logo als Beispiel neben einem Satz, kein Anbieter zum Anklicken. */
  klein?: boolean;
  /** Feiner Kreis um das Logo, damit weiße Logos wie Trade Republic auf weißen Karten nicht verschwimmen. */
  rand?: boolean;
}) => {
  const [fehler, setFehler] = useState(false);
  const schriftzug = domain ? ANBIETER_LOGOS[domain] : undefined;

  /* Schriftzug wie bei Finanzfluss (Elias SEO74), ohne Rahmen in einer festen Fläche von 134 × 36 px, so steht jedes
     Logo gleich groß (SEO80 gemessen, Elias: „warum hast du immer so einen anderen Kasten darum?“). Nur ein Logo, das
     beim Anbieter weiß auf Schwarz steht (`dunkel`), bekommt seine schwarze Fläche. Nur in den Vergleichen (gross),
     kleine Beispiel-Logos neben einem Satz bleiben rund. */
  /* PH4: Schrift optisch gleich groß wie bei Finanzfluss (logoMass in src/data/anbieterLogos.ts). Ein Rahmen in der
     Größe der Schrift zeigt nur den Ausschnitt der Datei, so fallen Ränder und Zusätze („Das kann Bank“) weg. */
  const mass = schriftzug && gross ? logoMass(schriftzug, LOGO_MASSE[schriftzug.datei]) : undefined;
  if (schriftzug && mass && !fehler) {
    const [x0, y0, x1, y1] = mass.ausschnitt;
    /* Natürliche Größe der Datei (SEO92): als width und height nur Seitenverhältnis für den Browser, die Darstellung
       bestimmt weiter das style unten (Breite und Höhe in Prozent des Rahmens), darum ändert sich optisch nichts. */
    const [bildBreite, bildHoehe] = LOGO_MASSE[schriftzug.datei].bild;
    return (
      <span
        /* SEO106 K3b: .fm-logo in index.css = flex h-9 w-[134px] max-w-full shrink-0 items-center justify-center rounded-[4px]. */
        className={`fm-logo ${
          schriftzug.dunkel ? "bg-[#111]" : "dark:bg-white"
        }`}
        title={name}
      >
        <span
          className="relative block max-w-full overflow-hidden"
          style={{ width: `${mass.breite}px`, aspectRatio: `${mass.breite} / ${mass.hoehe}` }}
        >
          <img
            src={schriftzug.datei}
            alt={`${name} Logo`}
            width={bildBreite}
            height={bildHoehe}
            loading="lazy"
            data-ohne-platte
            onError={() => setFehler(true)}
            className="absolute max-w-none"
            style={{
              width: `${100 / (x1 - x0)}%`,
              height: `${100 / (y1 - y0)}%`,
              left: `${(-x0 / (x1 - x0)) * 100}%`,
              top: `${(-y0 / (y1 - y0)) * 100}%`,
            }}
          />
        </span>
      </span>
    );
  }
  if (schriftzug && gross && !fehler) {
    return (
      <span
        className={`flex h-9 w-[134px] max-w-full shrink-0 items-center justify-center ${
          schriftzug.dunkel ? "rounded-md bg-[#111] px-2.5 py-1.5" : "dark:rounded-md dark:bg-white dark:px-2.5 dark:py-1"
        }`}
        title={name}
      >
        <img
          src={schriftzug.datei}
          alt={`${name} Logo`}
          loading="lazy"
          data-ohne-platte
          onError={() => setFehler(true)}
          className="max-h-full max-w-full object-contain"
        />
      </span>
    );
  }
  const rund = gross ? "h-12 w-12" : klein ? "h-6 w-6" : "h-10 w-10";
  const url =
    !fehler && logoToken && domain
      ? `https://img.logo.dev/${domain}?token=${logoToken}&size=96&format=png&retina=true`
      : undefined;

  return (
    <span
      className={`flex ${rund} shrink-0 items-center justify-center overflow-hidden rounded-full bg-hero dark:bg-white${rand ? " ring-1 ring-black/15" : ""}`}
      title={name}
    >
      {url ? (
        <img
          src={url}
          alt={`${name} Logo`}
          width={gross ? 48 : klein ? 24 : 40}
          height={gross ? 48 : klein ? 24 : 40}
          loading="lazy"
          onError={() => setFehler(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className={`font-bold text-foreground ${gross ? "text-[15px]" : "text-[13px]"}`}>
          {kuerzelAus(name)}
        </span>
      )}
    </span>
  );
};

export default AnbieterLogo;
