/**
 * Ausbau des Selbsttests (Elias 31.12.2026: „viel mehr in den Selbsttest führen“, „dass die Leute ein kleines Ergebnis bekommen und sagen, hey, du kriegst
 * was Größeres“; Vault raw/2026-12-31-elias-dot-audit-13-freigabe-website-selbsttest-dokument-sn4.md). Start und kurzes Ergebnis sind seit 31.12.2026 an (Elias: „alle 17 Entwürfe bauen“).
 *
 * - `start`: die erste Frage steht sofort im ersten Schirm von /check (Entwurf b1).
 * - `kurz`: dichteres Ergebnis, der Knopf zum Anbieter ohne Scrollen sichtbar (Entwürfe b2 und b3).
 * - `dokument`: unter dem Ergebnis das Angebot des großen Vergleichs und die Seite /check/vergleich.
 * - `weiter`: Wer das passende Konto oder Depot schon hat, bekommt einen nächsten Schritt statt nur „Check neu starten“ (Entwurf e2). Aus, bis Elias die Vorschläge vom 31.12.2026 gesehen hat.
 * - `wege`: unter dem Vergleich „Passt etwas nicht?“ mit drei Wegen und ganz unten der Weg zum Depot (Entwurf e1, Elias 31.12.2026: „mehrere Call to
 *   Actions“). Frühestens nach dem Prüftag von `kurz` am 28.01.2027 und mit seinem Ja: Am 15. und 16.11.2026 wollte er dort nur den Abschluss.
 * - `mail`: schickt Vorname und Adresse an Make. Erst einschalten, wenn dort und in MailerLite die zwei Kennungen
 *   `vergleich-girokonto` und `vergleich-depot` angelegt sind. Solange aus ist, verlässt keine Adresse das Gerät, auch nicht in der Vorschau.
 */
export type CheckAusbau = { start: boolean; kurz: boolean; weiter: boolean; wege: boolean; dokument: boolean; mail: boolean };

<<<<<<< HEAD
export const CHECK_AUSBAU: CheckAusbau = { start: true, kurz: true, weiter: true, wege: true, dokument: false, mail: false };
=======
export const CHECK_AUSBAU: CheckAusbau = { start: true, kurz: true, weiter: false, wege: false, dokument: false, mail: false };
>>>>>>> aufbau-live

/** Das Angebot verspricht eine Mail, darum erscheint es live nur zusammen mit dem Versand. Nur im Entwicklungsmodus: `?neu=1` zeigt den Ausbau zum Ansehen. Der Mailversand bleibt dabei immer, wie er oben steht. */
export const checkAusbau = (abfrage: string = "", dev: boolean = import.meta.env.DEV): CheckAusbau =>
  dev && new URLSearchParams(abfrage).get("neu") === "1" ? { ...CHECK_AUSBAU, start: true, kurz: true, weiter: true, wege: true, dokument: true } : { ...CHECK_AUSBAU, dokument: CHECK_AUSBAU.dokument && CHECK_AUSBAU.mail };
