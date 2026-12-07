import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { GIRO_FINANZ_MAX } from "@/data/girokontoVergleich";
import { deals } from "@/data/deals";
import { noteWort, noteZahl } from "@/components/vergleich/vergleichTypen";
import { anzeigeNote } from "@/lib/anzeigeNote";
import { rangfolge } from "@/lib/rangfolge";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * YT13 (06.12.2026): Detailseiten der Girokonten, die Skript 1 der Agentur ScaleRetain im Bildschirm zeigt (Teil 4 KT Bank,
 * Teil 5 Top 3 plus Trade Republic). Muster ist /norisbank (DM2): ein Konto, Platz und Note aus dem Girokonto-Vergleich,
 * die Kriterien als Check, ein Knopf nur dort, wo wir einen Partnerlink haben. Jede Zahl wird hier aus den Vergleichsdaten
 * gelesen (`girokontoAnzeige`, Platz und Note aus `rangfolge`), nichts ist von Hand eingetragen. Kein Halal-Urteil.
 *
 * Zeilen und Belege kommen aus `werte` und `quellen` des Vergleichs; die Prämie aus `deals.ts` (Beleg und Stand dort).
 */

export type DetailSlug = "kt-bank" | "consorsbank" | "bbbank" | "trade-republic";

export const DETAIL_SLUGS: Record<DetailSlug, string> = {
  "kt-bank": "kt-bank-girokonto",
  consorsbank: "consorsbank-girokonto",
  bbbank: "bbbank-bettersmart",
  "trade-republic": "trade-republic-girokonto",
};

/** Stellen der Knöpfe für die SubID (src/lib/attribution.ts VALID_SRC), höchstens zwölf Zeichen. */
export const DETAIL_SRC = {
  consorsbank: { oben: "yt13cons1", mitte: "yt13cons2", ende: "yt13cons3" },
  bbbank: { oben: "yt13bb1", mitte: "yt13bb2", ende: "yt13bb3" },
} as const;

export type DetailZeile = {
  titel: string;
  /** Rechts in der Zeile: ein Wert, oder null für einen grünen Haken. */
  wert: string | null;
  /** Eine kurze Zeile unter dem Titel, nur wo sie etwas sagt. */
  zusatz?: string;
  /** Rot-Ton für „nicht vorhanden“, damit man den Verlust sieht. */
  minus?: boolean;
};

export type DetailGruppe = { titel: string; zeilen: DetailZeile[] };

/** `weil` ergänzt „… Punkte, weil“ im kurzen Abzüge-Satz („die Kontoführung nur mit Bedingung kostenlos ist“). */
export type Verlust = { titel: string; punkte: number; max: number; grund: string; weil: string };

export type KontoDetail = {
  slug: DetailSlug;
  id: string;
  name: string;
  produkt: string;
  domain: string;
  /** `/out/<kurzname>` im Vergleich, nur mit Partnerlink. */
  link: string | null;
  platz: number;
  von: number;
  noteWert: number;
  note: string;
  /** Kosten-Punkte und Höchstzahl, für „holt X von Y Punkten“. */
  kostenPunkte: number;
  kostenMax: number;
  /** Halal-Teil der Note (0 bis 5), nur Merkmale des Vergleichs. */
  halalNote: number;
  halalExtra: boolean;
  werte: Record<string, unknown>;
  gruppen: DetailGruppe[];
  verluste: Verlust[];
  /** Wie sich die Note zusammensetzt (Sterne-Abschnitt). */
  aufbau: NoteAufbau;
  /** Die drei Fragen des Vergleichs in kurzen Haken-Sätzen. */
  kurz: string[];
  praemie: { titel: string; betrag: number; bedingungen: string; stand: string; url: string } | null;
  belege: { titel: string; text: string; stand: string; url: string }[];
};

const KEY_TITEL: Record<string, string> = {
  zinsfreiAbStart: "Zinsen",
  keinDispoAbStart: "Dispo",
  karteOhneKredit: "Karte",
  kontofuehrung: "Kontoführung",
  girocard: "Girocard",
  debitkarte: "Debitkarte",
  abhebungen: "Abheben",
  bargeldEinzahlen: "Einzahlen",
  auslandAbheben: "Abheben im Euro-Ausland",
  auslandFremdAbheben: "Abheben in Fremdwährung",
  auslandFremdZahlen: "Bezahlen in Fremdwährung",
  applePay: "Apple Pay und Google Pay",
  kontowechsel: "Kontowechsel-Service",
  appIos: "App",
  ident: "Ident",
  kundenservice: "Support",
};

const leer = (s: unknown) => (typeof s === "string" ? s.replace(/ /g, " ").trim() : "");

/** „0€“ und „0 €“ gleich schreiben, Leerzeichen vor dem Euro. */
const euroText = (s: unknown) => leer(s).replace(/(\d)€/g, "$1 €");

const istNichtVorhanden = (s: unknown) => /^(keine|nicht möglich)/i.test(leer(s));

const zeileText = (key: string, werte: Record<string, unknown>): string => euroText(werte[key]);

/** Ein Satz je verlorenem Kriterium, nur aus den Werten des Vergleichs. */
const verlustGrund = (key: string, werte: Record<string, unknown>): string => {
  switch (key) {
    case "karten": {
      const g = zeileText("girocard", werte);
      const d = zeileText("debitkarte", werte);
      return [istNichtVorhanden(g) ? "Keine Girocard" : `Girocard ${g}`, `Debitkarte: ${d}`].join(". ");
    }
    case "abheben":
      return `Abheben: ${zeileText("abhebungen", werte)} kostenlos im Monat`;
    case "einzahlen":
      return `Einzahlen: ${zeileText("bargeldEinzahlen", werte)}`;
    case "mobilesBezahlen":
      return werte.applePay === false ? "Kein Apple Pay und kein Google Pay" : "Apple Pay und Google Pay nur teilweise";
    case "ausland":
      return `Ausland: Abheben in Fremdwährung ${zeileText("auslandFremdAbheben", werte)}, Bezahlen in Fremdwährung ${zeileText("auslandFremdZahlen", werte)}`;
    case "app":
      return `App-Bewertung ${leer(werte.appIos).replace(" / 5", "")} im App Store, ${leer(werte.appAndroid).replace(" / 5", "")} bei Google Play`;
    case "kontofuehrung":
      return `Kontoführung ${zeileText("kontofuehrung", werte)}`;
    case "sepa":
      return "Überweisungen kosten Geld";
    case "support":
      return `Support: ${zeileText("kundenservice", werte)}`;
    case "kontowechsel":
      return "Kein Kontowechsel-Service";
    case "ident":
      return `Ident: ${zeileText("ident", werte)}`;
    case "ohneBedingung":
      return `Kontoführung ${zeileText("kontofuehrung", werte)}`;
    default:
      return "";
  }
};

/** Kurzer Grund für den Abzüge-Satz, nur aus den Werten des Vergleichs. Fortsetzung von „… Punkte, weil“. */
const verlustWeil = (key: string, werte: Record<string, unknown>): string => {
  switch (key) {
    case "ohneBedingung":
      return "die Kontoführung nur mit Bedingung kostenlos ist";
    case "einzahlen":
      return istNichtVorhanden(werte.bargeldEinzahlen) ? "du kein Bargeld einzahlen kannst" : "Bargeld einzahlen nur eingeschränkt geht";
    case "karten": {
      const g = istNichtVorhanden(werte.girocard);
      return g ? "es keine Girocard gibt" : "die Karten Geld kosten";
    }
    case "abheben":
      return "Bargeld abheben im Monat nicht unbegrenzt kostenlos ist";
    case "mobilesBezahlen":
      return werte.applePay === false ? "Apple Pay und Google Pay fehlen" : "Apple Pay und Google Pay nur teilweise gehen";
    case "ausland":
      return "im Ausland Gebühren anfallen";
    case "app":
      return "die App schlechter bewertet ist";
    case "kontofuehrung":
      return "die Kontoführung Geld kostet";
    case "sepa":
      return "Überweisungen Geld kosten";
    case "support":
      return "der Support eingeschränkt ist";
    case "kontowechsel":
      return "es keinen Kontowechsel-Service gibt";
    case "ident":
      return "das Ident-Verfahren eingeschränkt ist";
    default:
      return "Punkte fehlen";
  }
};

const VERLUST_TITEL: Record<string, string> = {
  karten: "Karten",
  abheben: "Bargeld abheben",
  einzahlen: "Bargeld einzahlen",
  mobilesBezahlen: "Apple Pay und Google Pay",
  ausland: "Im Ausland",
  app: "App",
  kontofuehrung: "Kontoführung",
  sepa: "Überweisungen",
  support: "Support",
  kontowechsel: "Kontowechsel-Service",
  ident: "Ident-Verfahren",
  ohneBedingung: "Ohne Bedingung kostenlos",
};

/** YT13-03 (Elias 07.12.2026: „im Alltag und im Ausland ist auch schlecht, das kannst du auch in Rot markieren. Mastercard auch in Rot“):
 *  Eine Zeile ist rot, wenn das Konto beim zugehörigen Kosten-Kriterium Punkte verliert (finanzPunkte unter GIRO_FINANZ_MAX). */
const baueGruppen = (werte: Record<string, unknown>, punkte: Record<string, number> = {}): DetailGruppe[] => {
  const wert = (key: string) => zeileText(key, werte);
  const verliert = (key: string) => key in GIRO_FINANZ_MAX && (punkte[key] ?? 0) < GIRO_FINANZ_MAX[key] - 0.001;
  const kostenlos = (s: string) => /^(0 €|0,00 €|kostenlos|–|)$/i.test(s.trim());
  const auslandRot = (key: string) => verliert("ausland") && !kostenlos(wert(key));
  const kf = wert("kontofuehrung");
  const kfKurz = kf.match(/^[\d.,]+ €/)?.[0] ?? kf;
  const abheben = wert("abhebungen");
  const einzahlenNein = istNichtVorhanden(werte.bargeldEinzahlen);
  const girocardNein = istNichtVorhanden(werte.girocard);
  const halal: DetailZeile[] = [];
  if (werte.zinsfreiAbStart === "gut") halal.push({ titel: "Keine Zinsen auf dein Guthaben", wert: null });
  if (werte.keinDispoAbStart === "gut") halal.push({ titel: "Kein Dispo ab Start", wert: null });
  if (werte.karteOhneKredit === "gut") halal.push({ titel: "Karte ohne Kredit", wert: null, zusatz: "Die Karte bucht direkt von deinem Konto ab." });
  const gruppen: DetailGruppe[] = [
    { titel: "Ohne Zinsen", zeilen: halal },
    {
      titel: "Kosten",
      zeilen: [
        { titel: "Kontoführung", wert: kfKurz, zusatz: kf !== kfKurz ? kf : undefined, minus: verliert("kontofuehrung") || verliert("ohneBedingung") },
        { titel: "Girocard", wert: girocardNein ? "keine" : wert("girocard"), minus: girocardNein || verliert("girocard") },
        { titel: "Debitkarte", wert: wert("debitkarte") || "–", minus: verliert("debitkarte") },
        { titel: "Überweisungen", wert: werte.sepaKostenlos ? "0 €" : "kostet", minus: verliert("sepa") },
      ],
    },
    {
      titel: "Bargeld",
      zeilen: [
        { titel: "Abheben", wert: abheben === "Unbegrenzt" ? "unbegrenzt" : `${abheben} im Monat`, zusatz: "Kostenlose Abhebungen im Monat", minus: verliert("abheben") },
        { titel: "Einzahlen", wert: einzahlenNein ? "nicht möglich" : null, minus: einzahlenNein, zusatz: einzahlenNein ? undefined : wert("bargeldEinzahlen") },
      ],
    },
    {
      titel: "Im Ausland",
      zeilen: [
        { titel: "Abheben im Euro-Ausland", wert: wert("auslandAbheben") || "–", minus: auslandRot("auslandAbheben") },
        { titel: "Abheben in Fremdwährung", wert: wert("auslandFremdAbheben") || "–", minus: auslandRot("auslandFremdAbheben") },
        { titel: "Bezahlen in Fremdwährung", wert: wert("auslandFremdZahlen") || "–", minus: auslandRot("auslandFremdZahlen") },
      ],
    },
    {
      titel: "Im Alltag",
      zeilen: [
        { titel: "Apple Pay und Google Pay", wert: werte.applePay ? null : "nein", minus: !werte.applePay },
        { titel: "Kontowechsel-Service", wert: werte.kontowechsel ? null : "nein", minus: !werte.kontowechsel },
        { titel: "App", wert: `${leer(werte.appIos).replace(" / 5", "")} von 5`, zusatz: `Im App Store. Bei Google Play ${leer(werte.appAndroid).replace(" / 5", "")}.`, minus: verliert("app") },
        { titel: "Ident-Verfahren", wert: null, zusatz: leer(werte.ident), minus: verliert("ident") },
        { titel: "Support", wert: null, zusatz: leer(werte.kundenservice), minus: verliert("support") },
      ],
    },
  ];
  return gruppen.filter((g) => g.zeilen.length > 0);
};

const rang = rangfolge(girokontoAnzeige, "girokonto", { finanzMax: GIRO_FINANZ_MAX });

/** Die Prämie aus deals.ts, wenn für das Konto eine mit Betrag und Beleg steht. */
const praemieFuer = (id: string) => {
  const d = deals.find((x) => x.anbieterIds?.includes(id) && x.betrag && x.quelle);
  return d ? { titel: d.titel, betrag: d.betrag!, bedingungen: d.bedingungen, stand: d.quelle!.stand, url: d.quelle!.url } : null;
};

/**
 * Wie sich die Note eines Girokontos zusammensetzt (YT13-04, Elias 07.12.2026: „wie sich die 4,8 durchsetzt … bei den Sternen ein bisschen mehr
 * machen, dass es auch hilfreich ist für Leute“). Alles aus dem Girokonto-Vergleich: Halal-Sterne, Kosten-Punkte, Halal-Extra, und ob die Note
 * festgelegt ist (Regel 18 der Rangfolge: die ersten drei Plätze legt Elias selbst fest, `noteGerechnet` hält, was gerechnet käme).
 */
export type NoteAufbau = {
  id: string;
  platz: number;
  von: number;
  noteWert: number;
  note: string;
  halalNote: number;
  kostenPunkte: number;
  kostenMax: number;
  /** Kosten auf der Fünf-Sterne-Skala. */
  kostenSterne: number;
  halalExtra: boolean;
  /** Nur wenn die angezeigte Note festgelegt ist und von der gerechneten abweicht: die gerechnete Note als Text, etwa „5,0“. */
  gerechnet: string | null;
  /** Die fehlenden Kosten-Posten, größter Verlust zuerst. */
  verluste: Verlust[];
};

const gelesen = (id: string) => {
  const a = girokontoAnzeige.find((x) => x.id === id) as (RohAnbieter & { finanzPunkte?: Record<string, number> }) | undefined;
  const b = rang.gerankt.find((x) => x.anbieter.id === id);
  if (!a || !b) throw new Error(`Konto ${id} fehlt im Girokonto-Vergleich`);
  return { a, b, werte: a.werte as Record<string, unknown>, punkte: (a.finanzPunkte ?? {}) as Record<string, number> };
};

export const noteAufbau = (id: string): NoteAufbau => {
  const { b, werte, punkte } = gelesen(id);
  // Karten zusammenfassen: bankkarte + girocard + debitkarte als ein Posten.
  const posten: { key: string; punkte: number; max: number }[] = [];
  const kartenKeys = ["bankkarte", "girocard", "debitkarte"];
  posten.push({ key: "karten", punkte: kartenKeys.reduce((s, k) => s + (punkte[k] ?? 0), 0), max: kartenKeys.reduce((s, k) => s + (GIRO_FINANZ_MAX[k] ?? 0), 0) });
  for (const [k, max] of Object.entries(GIRO_FINANZ_MAX)) if (!kartenKeys.includes(k)) posten.push({ key: k, punkte: punkte[k] ?? 0, max });
  const verluste: Verlust[] = posten
    .filter((p) => p.punkte < p.max - 0.001 && VERLUST_TITEL[p.key])
    .map((p) => ({ titel: VERLUST_TITEL[p.key], punkte: Math.round(p.punkte * 10) / 10, max: p.max, grund: verlustGrund(p.key, werte), weil: verlustWeil(p.key, werte) }))
    .sort((x, y) => y.max - y.punkte - (x.max - x.punkte));
  const kostenMax = Object.values(GIRO_FINANZ_MAX).reduce((s, v) => s + v, 0);
  const kostenPunkte = Object.entries(GIRO_FINANZ_MAX).reduce((s, [k]) => s + (punkte[k] ?? 0), 0);
  const gerechnet = (b as { noteGerechnet?: number }).noteGerechnet;
  return {
    id,
    platz: b.platz,
    von: rang.gerankt.length,
    noteWert: b.note,
    note: `${noteWort(b.note)} (${noteZahl(b.note)})`,
    halalNote: b.halal,
    kostenPunkte: Math.round(kostenPunkte * 10) / 10,
    kostenMax,
    kostenSterne: kostenMax ? (kostenPunkte / kostenMax) * 5 : 0,
    halalExtra: Boolean((b as { halalExtra?: number }).halalExtra),
    gerechnet: gerechnet !== undefined && anzeigeNote(gerechnet) !== anzeigeNote(b.note) ? (noteZahl(gerechnet) ?? null) : null,
    verluste,
  };
};

export const kontoDetail = (slug: DetailSlug): KontoDetail => {
  const id = DETAIL_SLUGS[slug];
  const { a, werte, punkte } = gelesen(id);
  const aufbau = noteAufbau(id);
  const { platz, von, noteWert, note, kostenPunkte, kostenMax, halalNote, halalExtra, verluste } = aufbau;

  const kurz: string[] = [];
  if (werte.zinsfreiAbStart === "gut") kurz.push("Keine Zinsen aufs Guthaben");
  if (werte.keinDispoAbStart === "gut") kurz.push("Kein Dispo ab Start");
  if (werte.karteOhneKredit === "gut") kurz.push("Karte ohne Kredit");
  kurz.push(`Kontoführung: ${euroText(werte.kontofuehrung)}`);

  const belege = Object.entries(a.quellen ?? {})
    .filter(([k]) => KEY_TITEL[k] && !/Finanzfluss-Vergleich, Stand/.test(((a.quellen as Record<string, { hinweis?: string }>)[k]?.hinweis ?? "")))
    .map(([k, q]) => {
      const qq = q as { url?: string; stand?: string; hinweis?: string };
      return { titel: KEY_TITEL[k], text: qq.hinweis ?? "", stand: qq.stand ?? "", url: qq.url ?? "" };
    });

  return {
    slug,
    id,
    name: a.name,
    produkt: a.produkt,
    domain: a.domain ?? "",
    link: a.link ?? null,
    platz,
    von,
    noteWert,
    note,
    kostenPunkte,
    kostenMax,
    halalNote,
    halalExtra,
    aufbau,
    werte,
    gruppen: baueGruppen(werte, punkte),
    verluste,
    kurz,
    praemie: praemieFuer(id),
    belege,
  };
};

export const knopfSrc = (slug: DetailSlug, stelle: "oben" | "mitte" | "ende") =>
  slug === "consorsbank" || slug === "bbbank" ? DETAIL_SRC[slug][stelle] : "";
