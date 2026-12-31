/**
 * Der vorgerenderte Inhalt beim ersten Aufruf (LGB9, 31.12.2026).
 *
 * Jede Seite kommt fertig als HTML an (scripts/prerender.mjs). `createRoot` ersetzt sie beim ersten Zeichnen ganz. Weil die Seiten
 * erst nachladen (`lazy`), war das erste Zeichnen der leere weiße Platzhalter: Der Leser sah die Seite, dann Weiß, dann dieselbe
 * Seite noch einmal, und Chrome zählte die zweite Überschrift als größtes Element (6,5 bis 8,1 s statt 4,4 s, sobald die erste noch in der Ersatzschrift stand). Solange hier `true`
 * steht, zeichnet React darum nichts, bis die Seite fertig ist (`RouteFallback` in App.tsx, `startTransition` in main.tsx).
 */
let steht = false;

/** Einmal vor dem ersten Zeichnen. Ohne Canonical ist es die 404.html, die für jede Adresse ohne eigene Datei kommt: nie stehen lassen. */
export const pruefeVorabInhalt = (wurzel: HTMLElement): void => {
  steht = wurzel.childElementCount > 0 && document.querySelector('link[rel="canonical"]') !== null;
};

export const vorabInhaltSteht = (): boolean => steht;

/** Nach dem ersten Zeichnen: ab jetzt gilt beim Seitenwechsel wieder der Platzhalter. */
export const vorabInhaltErsetzt = (): void => {
  steht = false;
};
