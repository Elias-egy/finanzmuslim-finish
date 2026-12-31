/**
 * Der vorgerenderte Inhalt beim ersten Aufruf (LGB9, 31.12.2026).
 *
 * Jede Seite kommt fertig als HTML an (scripts/prerender.mjs). `createRoot` ersetzt sie beim ersten Zeichnen ganz. Weil die Seiten
 * erst nachladen (`lazy`), war das erste Zeichnen der leere weiße Platzhalter: Der Leser sah die Seite, dann Weiß, dann dieselbe
 * Seite noch einmal, und Chrome zählte die zweite Überschrift als größtes Element (6,5 bis 8,1 s statt 4,4 s, sobald die erste noch in der Ersatzschrift stand). Solange hier `true`
 * steht, zeichnet React darum nichts, bis die Seite fertig ist (`RouteFallback` in App.tsx, `startTransition` in main.tsx).
 */
let steht = false;

/* Der vorgerenderte Inhalt steht sichtbar da, bevor die App läuft. Wer in dieser Zeit schon etwas eintippt (Mailadresse auf Guide, Newsletter,
   Gratis-Listen), verlor es beim ersten Zeichnen. Die alten Felder behalten ihren Wert auch nach dem Austausch, daher reicht es, sie sich zu
   merken. Ein zu frühes Absenden hält scripts/banner-frueh.mjs auf, bis `fmAppDa` gesetzt ist. */
const FELDER = "input:not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea";
type Feld = HTMLInputElement | HTMLTextAreaElement;
let inhalt: HTMLElement | null = null;
let alteFelder: Feld[] = [];
let zuletzt: EventTarget | null = null;
const merkeFokus = (e: FocusEvent) => {
  zuletzt = e.target;
};
const vergissFokus = (e: FocusEvent) => {
  // Chrome meldet das Verlassen auch, wenn der Austausch das Feld entfernt. Die Übernahme läuft im selben Zug, darum erst danach vergessen.
  const feld = e.target;
  setTimeout(() => {
    if (zuletzt === feld && document.activeElement !== feld) zuletzt = null;
  });
};

const uebernimmEingaben = (): void => {
  const neue = [...(inhalt?.querySelectorAll<Feld>(FELDER) ?? [])];
  alteFelder.forEach((alt, i) => {
    const neu = neue[i];
    if (!neu || neu === alt || neu.type !== alt.type || neu.placeholder !== alt.placeholder) return;
    if (alt.value !== alt.defaultValue && neu.value !== alt.value) {
      // Über den Setter des Browsers, sonst merkt React die Änderung nicht.
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(neu), "value")?.set?.call(neu, alt.value);
      neu.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (zuletzt === alt) neu.focus({ preventScroll: true });
  });
  inhalt = null;
  alteFelder = [];
  zuletzt = null;
};

/** Einmal vor dem ersten Zeichnen. Ohne Canonical ist es die 404.html, die für jede Adresse ohne eigene Datei kommt: nie stehen lassen. */
export const pruefeVorabInhalt = (wurzel: HTMLElement): void => {
  steht = wurzel.childElementCount > 0 && document.querySelector('link[rel="canonical"]') !== null;
  if (!steht) return;
  inhalt = wurzel;
  alteFelder = [...wurzel.querySelectorAll<Feld>(FELDER)];
  zuletzt = wurzel.contains(document.activeElement) ? document.activeElement : null;
  document.addEventListener("focusin", merkeFokus);
  document.addEventListener("focusout", vergissFokus);
};

export const vorabInhaltSteht = (): boolean => steht;

/** Nach dem ersten Zeichnen: ab jetzt gilt beim Seitenwechsel wieder der Platzhalter. */
export const vorabInhaltErsetzt = (): void => {
  (window as Window & { fmAppDa?: boolean }).fmAppDa = true;
  if (!steht) return;
  steht = false;
  document.removeEventListener("focusin", merkeFokus);
  document.removeEventListener("focusout", vergissFokus);
  uebernimmEingaben();
};
