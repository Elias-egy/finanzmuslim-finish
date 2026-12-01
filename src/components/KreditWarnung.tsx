/**
 * CCD II (Verbraucherkreditrichtlinie, gilt seit 20.11.2026; financeAds-Rundmail 17.11., FinanceQuality/DKB 18. und 19.11., norisbank, Deutsche Bank,
 * Postbank 17.11.): Wo bei einem Konto mit Partnerknopf ein Dispo oder eine Überziehung genannt wird, steht der Warnhinweis
 * „Achtung! Kreditaufnahme kostet Geld“ deutlich sichtbar, in Textgröße und nicht grau (Vault data/postfach/compliance-fuer-release.md K2,
 * Schritte 1 bis 3). Der Wortlaut steht hier einmal. Die Datei ist klein, damit die Vergleichsseiten dafür nicht die Blog-Bausteine laden.
 */
export const KREDIT_WARNUNG = "Achtung! Kreditaufnahme kostet Geld";

export const KreditWarnung = ({ className = "" }: { className?: string }) => (
  <p className={`text-[16px] font-semibold leading-snug text-foreground ${className}`} data-kredit-warnung>
    {KREDIT_WARNUNG}
  </p>
);
