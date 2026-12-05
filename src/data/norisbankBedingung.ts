/**
 * Prüfung 8 M1 (05.12.2026): Riegel für Sätze über die Norisbank. Seit 01.12.2026 kostet sie 0 € ohne Bedingung und ohne Altersgrenze
 * (girokontoBonus.ts, Startseite und Preisaushang der Bank). Ein Satz, der die Norisbank nennt, darf keine Bedingung mehr tragen: keinen Betrag,
 * der eingehen muss, kein Gehalt oder Geldeingang, keine Altersgrenze, nicht den alten Preis 3,90 € und kein „sonst“. Genutzt von den Tests
 * norisbankOhneBedingung.test.ts (ganzes Repo) und bestesBankkontoFuerMuslime.test.tsx (gerenderte Seite).
 */
export const NORIS_BEDINGUNG =
  /\d[\d.]*\s?(?:€|Euro)\s+(?:Gehalt|Geld|Eingang|Geldeingang|Gehaltseingang)|Geldeingang|Gehaltseingang|Mindest(?:geld|gehalts)?eingang|Gehalt auf das Konto|kein(?:\s+festes)?\s+Gehalt|mit Gehalt|unter\s+\d{2}\b|bis\s+\d{2}\s+Jahre|3,90|andernfalls|sonst\s+\d|\bab\s+\d[\d.]*\s?(?:€|Euro)/i;

/** Verneinte Wendungen zählen nicht („ohne Mindestgeldeingang“, „ohne Mindestaltersgrenze und Geldeingang“, „ohne Bedingung“): so zitiert die Bank selbst. */
export const ohneVerneinung = (s: string) => s.replace(/\bohne\s+\S+(?:\s+und\s+\S+)?/gi, " ");

/** true, wenn der Satz die Norisbank nennt und eine Bedingung trägt. */
export const norisMitBedingung = (satz: string) => /norisbank/i.test(satz) && NORIS_BEDINGUNG.test(ohneVerneinung(satz.replace(/\u00a0/g, " ")));
