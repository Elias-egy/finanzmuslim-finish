import AnbieterLogo from "@/components/AnbieterLogo";

/**
 * Anbieterlogo in Titelgröße (YT13-10, Elias 07.12.2026: „Logos auf jeden Fall rein … mindestens links neben KT Bank“). Das Logo ist dasselbe wie im
 * Vergleich (`AnbieterLogo` gross, Schriftzug in fester Fläche 134 × 36), nur um `faktor` vergrößert, damit es neben einer Überschrift von 44 Pixeln
 * ruhig steht und im Video am Handy lesbar bleibt. Der äußere Rahmen hat die vergrößerte Größe, damit nichts überlappt.
 */
const TitelLogo = ({ name, domain, faktor = 1.5 }: { name: string; domain?: string; faktor?: number }) => (
  <span
    className="inline-flex shrink-0 items-center justify-center"
    style={{ width: Math.round(134 * faktor), height: Math.round(36 * faktor) }}
    data-titel-logo={name}
  >
    <span className="inline-block h-9 w-[134px] origin-center" style={{ transform: `scale(${faktor})` }}>
      <AnbieterLogo name={name} domain={domain} gross />
    </span>
  </span>
);

export default TitelLogo;
