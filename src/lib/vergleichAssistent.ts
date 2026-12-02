import type { RohAnbieter } from "@/data/vergleichHelfer";
import { ANTEIL_N, BASIS, depotGleichstand, depotHalal, LINK_VORRANG, PLATZ_ZWEI_MIT_LINK, platzZweiTauglich, rangfolge, spitzenRang, vorrang, type Bewertet, type RangKategorie, type RangListe } from "@/lib/rangfolge";
import { finanzNote } from "@/lib/vergleichLeser";

export { ANTEIL_N, BASIS, finanzNote };

/**
 * Rechenkern des geführten Vergleichs. Er sitzt auf der Rangfolge (`rangfolge.ts`, P3-Spec
 * Abschnitt 6 und 10): dieselbe Note, dieselbe Reihenfolge, dieselbe Nummer 1 wie auf der
 * Vergleichsseite.
 *
 * Regeln, die hier gelten und getestet sind:
 *
 * 1. Das Fundament wird nicht abgefragt, es gilt immer (Elias, 19.09.2026: "Kein
 *    Mensch will Zinsen"). Vorgeschlagen wird nur, wer ohne Einschränkung ist: ab
 *    Start zinsfrei und ohne voreingestellten Kredit, Dispo oder zinsgebundenes
 *    Bezahlmodell (`BASIS`). Die übrigen stehen im Vergleich, aber nie hier.
 * 2. Ein unbekannter Wert erfüllt nie einen Wunsch. Der Anbieter steht dann
 *    unter "noch nicht geprüft", nicht unter "passt". Dort steht auch, wem die
 *    Rangfolge noch keine Note gibt.
 * 3. Partnerlink, Provision, Startseite und Finanzfluss-Rang fließen in keine Note ein.
 *    Die Reihenfolge folgt Regel 2 der Rangfolge (`vorrang`): In Depot, Girokonto und Krypto
 *    steht bei gleicher Sternzahl zuerst, was über unseren Link eröffnet werden kann.
 * 4. Antworten ändern Filter, die Gewichte des Kosten-Teils und, bei "große Halal-Auswahl",
 *    die Sortierung nach dem Halal-Teil, nie Halal-Teil, Note oder Gruppe selbst. Die
 *    angezeigte Note ist immer die der Rangfolge.
 *    Sagt der Besucher, was er kaufen will (ETFs, Sukuk, Gold und Silber), zählt der Halal-Teil
 *    der Sortierung nur diese Anlagen (`Auswahl.anlagen`), so wie der Edelmetall-Vergleich nur
 *    Gold und Silber zählt. Elias, 13.10.2026: flatex mit zwölf von zwölf ETFs auf Platz 4, wenn
 *    jemand ETFs will, "macht auch relativ wenig Sinn".
 *    Die Note des Vergleichs zählt dabei zu einem Viertel mit (`ANTEIL_NOTE`), damit die
 *    Hauptreihenfolge erkennbar bleibt. Elias, 13.10.2026: "Mach ein Viertel."
 * 5. Gleiche Antworten liefern immer dieselbe Reihenfolge.
 */

/** true erfüllt, false nicht erfüllt, null noch nicht geprüft. */
export type Pruefung = (a: RohAnbieter) => boolean | null;

export type Wunsch = {
  id: string;
  /** Steht im Ergebnis hinter dem Haken, z. B. "Sukuk kaufbar". */
  label: string;
  pruefe: Pruefung;
  /** Erfüllt nicht eigens auflisten, weil ein Grund dasselbe genauer sagt ("Sparplan schon ab 1 €"). */
  still?: boolean;
};

export type Prioritaet = {
  id: string;
  /** Steht über der Liste: "Sortiert nach: niedrige Kosten". */
  label: string;
  /** Faktor je Finanzkriterium. Nicht genannte Kriterien zählen einfach. Wirkt nur auf den Kosten-Teil. */
  gewichte: Record<string, number>;
  /** Sortiert nach der Halal-Note (bei Gleichstand nach der Gesamtnote) statt nach der Gesamtnote. Die angezeigte Note bleibt. */
  nachHalal?: boolean;
  /** Zeilen, deren Werte im Ergebnis als Fakten unter dem Anbieter stehen. */
  fakten: string[];
};

/** Ein Satz, warum der Anbieter zur Antwort passt. Kommt nur aus den Daten, sonst null. */
export type Grund = (a: RohAnbieter) => string | null;

export type Auswahl = {
  wuensche: Wunsch[];
  /** Mehrere Gewichtungen multiplizieren sich, z. B. Sparplan und niedrige Kosten. */
  gewichte: Record<string, number>[];
  prioritaet?: Prioritaet;
  gruende?: Grund[];
  /** Zeilen der Halal-Anlagen (`ANTEIL_N`), die der Besucher kaufen will. Nur diese zählen dann im Halal-Teil der Sortierung. */
  anlagen?: string[];
};

export type Treffer = {
  anbieter: RohAnbieter;
  erfuellt: Wunsch[];
  ungeprueft: Wunsch[];
  /** Sätze aus den Daten, warum der Anbieter zu den Antworten passt. */
  gruende: string[];
  /** Note der Rangfolge. null, solange der Anbieter nicht fertig bewertet ist. */
  note: { gesamt: number; halal: number; finanz: number | null } | null;
  /** Wonach sortiert wird: die Note, mit gewählter Priorität der neu gewichtete Kosten-Teil. */
  sortWert: number;
  /**
   * Räumt Neukunden automatisch einen Kredit ein und darf darum nicht Nummer 1 sein: steht nur über die Ausnahme des
   * geführten Tests hier. Im Depot seit 15.11.2026 immer false (Elias, RN3-07: flatex „als einzige Nummer 1“), nur noch
   * im Edelmetall-Vergleich (`KREDIT_NIE_PLATZ_EINS` in `src/lib/rangfolge.ts`).
   */
  kredit: boolean;
};

export type Ergebnis = {
  passt: Treffer[];
  ungeprueft: Treffer[];
  /** Zahl der Anbieter, die wegen Zinsen, einer Einschränkung oder eines nicht erfüllten Wunsches fehlen. */
  raus: number;
};

/* ------------------------------------------------------------- Prüfhelfer */

/** Ampelzeile: nur "gut" erfüllt. "unbekannt" und null bleiben offen. */
export const ampelGut =
  (key: string): Pruefung =>
  (a) => {
    const w = a.werte[key];
    if (w === "gut") return true;
    if (w === "schlecht" || w === "teils") return false;
    return null;
  };

export const jaNein =
  (key: string): Pruefung =>
  (a) => {
    const w = a.werte[key];
    return typeof w === "boolean" ? w : null;
  };

/** "mind. 4 von 12" -> 4, "0 von 3" -> 0, sonst null. */
export const anzahlVon = (wert: unknown): number | null => {
  if (typeof wert !== "string") return null;
  const m = wert.match(/(\d+)\s+von\s+\d+/);
  return m ? Number(m[1]) : null;
};

export const mindestensEins =
  (key: string): Pruefung =>
  (a) => {
    const n = anzahlVon(a.werte[key]);
    return n === null ? null : n >= 1;
  };

/** "0€", "0,00 €", "4,90€ ..." -> Betrag der ersten Zahl. Ohne Zahl null. */
export const euro = (wert: unknown): number | null => {
  if (typeof wert !== "string") return null;
  const m = wert.match(/(\d+(?:[.,]\d+)?)\s*€/);
  return m ? Number(m[1].replace(",", ".")) : null;
};

/** "1€ bis unbegrenzt" -> 1, "kein Sparplan" -> Infinity, sonst null. */
export const sparplanAb = (wert: unknown): number | null => {
  if (typeof wert !== "string") return null;
  if (/kein/i.test(wert)) return Infinity;
  return euro(wert);
};

export const kostetNichts =
  (key: string): Pruefung =>
  (a) => {
    const e = euro(a.werte[key]);
    return e === null ? null : e === 0;
  };

/* ---------------------------------------------------------------- Rechnen */

const runde = (x: number) => Math.round(x * 100) / 100;

/**
 * Nennt der Besucher eine Anlage, zählt die Note des Vergleichs zu diesem Anteil in die Sortierung, der Rest
 * ist der Wert der gewählten Anlage (halb Halal-Teil dieser Anlage, halb Kosten). Elias, 13.10.2026: ein Viertel.
 */
export const ANTEIL_NOTE = 0.25;

/**
 * Elias, 12.10.2026: Im geführten Test darf ein Depot mit automatischem Kredit bei den Treffern stehen
 * (im Vergleich nie Nummer 1), solange das Guthaben zinsfrei ist. Das Zins-Tor "teils" bleibt draußen.
 */
const imTestErlaubt = (b: Bewertet) => b.kredit && b.anbieter.werte.zinsfreiAbStart === "gut";

const istZinsKategorie = (k: RangKategorie): k is keyof typeof BASIS => k in BASIS;

/** Zwei Antworten können dasselbe belegen. Ein Satz, der ganz in einem anderen steckt, fällt weg. */
const ohneDoppeltes = (saetze: string[]) => {
  const einmal = [...new Set(saetze)];
  return einmal.filter((s) => !einmal.some((t) => t !== s && t.includes(s)));
};

export const werteAus = (
  liste: readonly RohAnbieter[],
  kategorie: RangKategorie,
  finanzMax: Record<string, number>,
  auswahl: Auswahl,
  /** Häuser mit laufender Anfrage, für den Grund in "noch nicht geprüft". */
  offeneAnfragen?: ReadonlySet<string>,
  /** Regel 18: Liste mit eigener fester Spitze (ETF-Sparplan). */
  rangListe?: RangListe,
): Ergebnis => {
  const r = rangfolge(liste, kategorie, { finanzMax, offeneAnfragen, liste: rangListe });
  const gewichte = [...auswahl.gewichte, ...(auswahl.prioritaet ? [auswahl.prioritaet.gewichte] : [])];
  const gewichtet = istZinsKategorie(kategorie) && gewichte.length > 0;
  /** Was der Besucher kaufen will. Leer heißt: alle 22 Anlagen, also der Halal-Teil der Rangfolge. */
  const gewollt = kategorie === "depot" ? [...new Set(auswahl.anlagen ?? [])].filter((k) => k in ANTEIL_N) : [];
  const zeilen = gewollt.length > 0 ? Object.fromEntries(gewollt.map((k) => [k, ANTEIL_N[k]])) : null;

  const eingeschraenkt = (a: RohAnbieter) =>
    istZinsKategorie(kategorie) && (a.werte.zinsfreiAbStart === "teils" || BASIS[kategorie].some((k) => a.werte[k] === "schlecht"));

  const passt: Treffer[] = [];
  const ungeprueft: Treffer[] = [];
  let raus = r.abgeraten.length;
  /** Position in der Rangfolge: Gerankte vor nicht Bewerteten, darin wie dort sortiert. */
  const position = new Map<string, number>();

  const kandidaten = [
    ...r.gerankt.map((b) => ({ anbieter: b.anbieter, bewertet: b, frei: b.uneingeschraenkt || imTestErlaubt(b) })),
    ...r.nichtBewertet.map((n) => ({ anbieter: n.anbieter, bewertet: null, frei: !eingeschraenkt(n.anbieter) })),
  ];
  kandidaten.forEach((k, i) => position.set(k.anbieter.id, i));

  for (const { anbieter: a, bewertet, frei } of kandidaten) {
    if (!frei) {
      raus += 1;
      continue;
    }
    const stand = auswahl.wuensche.map((w) => ({ w, r: w.pruefe(a) }));
    if (stand.some((s) => s.r === false)) {
      raus += 1;
      continue;
    }
    const offen = stand.filter((s) => s.r === null).map((s) => s.w);
    const note = bewertet ? { gesamt: bewertet.note, halal: bewertet.halal, finanz: bewertet.kosten } : null;
    const kosten = gewichtet ? finanzNote(a, finanzMax, gewichte) : null;
    const eigen = zeilen && bewertet ? depotHalal(a, zeilen) : null;
    const treffer: Treffer = {
      anbieter: a,
      erfuellt: stand.filter((s) => s.r === true).map((s) => s.w),
      ungeprueft: offen,
      gruende: ohneDoppeltes((auswahl.gruende ?? []).map((g) => g(a)).filter((g): g is string => !!g)),
      note,
      sortWert: note
        ? auswahl.prioritaet?.nachHalal // Wer möglichst viele Anlagen will, sortiert nach dem Halal-Teil (Elias, 12.10.2026), vor dem Kredit-Abzug (seit 24.11.2026 wieder 10 %, Regel 12).
          ? runde((eigen?.halalVorKredit ?? bewertet!.halalVorKredit) + note.gesamt / 100)
          : eigen
            ? runde(ANTEIL_NOTE * note.gesamt + (1 - ANTEIL_NOTE) * (0.5 * eigen.halal + 0.5 * (kosten ?? note.finanz ?? 0)))
            : kosten !== null
              ? runde(0.5 * note.halal + 0.5 * kosten)
              : note.gesamt
        : 0,
      kredit: bewertet ? bewertet.kredit && !bewertet.uneingeschraenkt : false,
    };
    if (offen.length > 0 || !bewertet) ungeprueft.push(treffer);
    else passt.push(treffer);
  }

  // Regel 13 der Rangfolge: feste Spitze im deutschen Depot, solange der Leser nichts gewählt hat (keine Priorität, kein Wunsch, keine Anlage, keine Gewichtung).
  const spitze = (t: Treffer) => (auswahl.prioritaet || auswahl.wuensche.length > 0 || (auswahl.anlagen?.length ?? 0) > 0 || auswahl.gewichte.length > 0 ? -1 : spitzenRang(kategorie, t.anbieter.id, rangListe));
  const nachSpitze = (p: Treffer, q: Treffer) => {
    const a = spitze(p);
    const b = spitze(q);
    return a >= 0 && b >= 0 ? a - b : a >= 0 ? -1 : b >= 0 ? 1 : 0;
  };
  const ordnung = (p: Treffer, q: Treffer) =>
    nachSpitze(p, q) ||
    vorrang(kategorie, { note: p.sortWert, anbieter: p.anbieter }, { note: q.sortWert, anbieter: q.anbieter }) ||
    depotGleichstand(kategorie, { halal: p.note?.halal ?? 0, anbieter: p.anbieter }, { halal: q.note?.halal ?? 0, anbieter: q.anbieter }) ||
    q.sortWert - p.sortWert ||
    position.get(p.anbieter.id)! - position.get(q.anbieter.id)!;
  passt.sort(ordnung);
  // Regel 7 der Rangfolge steckt in `vorrang`: bei gleicher angezeigter Note zuerst der eigene Link.
  // Regel 6 der Rangfolge: Platz 1 nur ohne Abstellen (Elias, 07.11.2026, CV20F; Kredit ab Start im Depot seit 15.11.2026 frei). Ausnahme: Wer ausdrücklich
  // die größte Auswahl will, bekommt das Depot mit Kredit weiter vorn (Elias, 12.10.2026). Wie in der Rangfolge
  // nur mit eigenem Link, wo Regel 2 gilt (A11: „nicht etwas auf die 1 packen, wo wir keinen Link haben“).
  const mitLink = passt.findIndex((t) => !t.kredit && (!LINK_VORRANG.has(kategorie) || Boolean(t.anbieter.link)));
  const ersterFrei = auswahl.prioritaet?.nachHalal ? 0 : mitLink >= 0 ? mitLink : passt.findIndex((t) => !t.kredit);
  if (ersterFrei > 0) passt.unshift(...passt.splice(ersterFrei, 1));
  // Regel 16 der Rangfolge (Elias, 01.12.2026): Platz 2 hat wie Platz 1 einen Link, solange der Leser nichts gewählt hat. Mit Antworten entscheiden seine Wünsche.
  const ohneWahl = !auswahl.prioritaet && auswahl.wuensche.length === 0 && (auswahl.anlagen?.length ?? 0) === 0 && auswahl.gewichte.length === 0;
  if (ohneWahl && PLATZ_ZWEI_MIT_LINK.has(kategorie) && passt.length > 2 && passt[0].anbieter.link && !passt[1].anbieter.link) {
    const zweiter = passt.findIndex((t, i) => i > 1 && !t.kredit && platzZweiTauglich(kategorie, t.anbieter));
    if (zweiter > 1) passt.splice(1, 0, ...passt.splice(zweiter, 1));
  }
  ungeprueft.sort((p, q) => p.ungeprueft.length - q.ungeprueft.length || position.get(p.anbieter.id)! - position.get(q.anbieter.id)!);

  return { passt, ungeprueft, raus };
};

/**
 * Wer im Kasten „Unsere Nummer 1“ der Vergleichsseite steht: der beste Treffer ohne Wünsche, aber ohne die
 * Ausnahme des geführten Tests. Ein Depot mit automatischem Kredit stand dort bis 15.11.2026 nie (Elias, 12.10.2026:
 * „auf 1 ist schon nicht so geil“); seit RN3-07 („Flatex als einzige Nummer 1“) gilt das nur noch für Edelmetall.
 */
export const siegerDerSeite = (
  liste: readonly RohAnbieter[],
  kategorie: RangKategorie,
  finanzMax: Record<string, number>,
  rangListe?: RangListe,
): RohAnbieter | null =>
  werteAus(liste, kategorie, finanzMax, { wuensche: [], gewichte: [] }, undefined, rangListe).passt.find((t) => !t.kredit)?.anbieter ?? null;

/**
 * `?vorhaben=anlegen,konto` von der Danke-Seite der Opt-in-Strecke: nur bekannte Werte,
 * jeder einmal, in der Reihenfolge der Frage. Alles andere fällt weg.
 */
export const vorhabenAusSuche = (search: string, erlaubt: readonly string[]): string[] => {
  const roh = (new URLSearchParams(search).get("vorhaben") ?? "").split(",");
  return erlaubt.filter((w) => roh.includes(w));
};
