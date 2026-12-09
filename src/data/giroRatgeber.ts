import type { ReactNode } from "react";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { GIRO_FINANZ_MAX } from "@/data/finanzMax";
import { kostenKurz } from "@/data/kostenKurz";
import { anzahlOhneZinsen, type RohAnbieter } from "@/data/vergleichHelfer";
import { zinsHinweis } from "@/data/zinsHinweise";
import { auslandWerte } from "@/data/girokontoAusland";
import { beitragName } from "@/data/wissenBeitraege";
import { rangfolge } from "@/lib/rangfolge";
import { anzeigeNote } from "@/lib/anzeigeNote";
import { siegerDerSeite } from "@/lib/vergleichAssistent";

/**
 * Der Blogteil unter dem Girokonto-Vergleich, gebaut wie der Depot-Teil (`depotRatgeber.ts`), den Elias an Finanzfluss
 * ausgerichtet hat (RN1, 12.11.2026: „wie beim Depot, guck 1:1, wie es Finanzfluss gemacht hat“). Jeder Satz entsteht aus
 * denselben Daten wie die Tabelle und nennt nie einen Platz: Ändert sich die Rangfolge, ziehen Reihenfolge, Überschriften
 * und Texte mit. Nichts ist geschätzt; was nicht belegt ist, steht nicht da.
 */

const rang = rangfolge(girokontoAnzeige, "girokonto", { finanzMax: GIRO_FINANZ_MAX });
const sieger = siegerDerSeite(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX);

/** Reihenfolge wie in der Tabelle: die Nummer 1 zuerst, dann nach Platz. */
export const giroReihe: RohAnbieter[] = [
  ...(sieger ? [sieger] : []),
  ...rang.gerankt.map((b) => b.anbieter).filter((a) => a.id !== sieger?.id),
];
export const giroVorn = giroReihe.slice(0, 5);
/** „Konten im Test“: die drei vorn, aus der laufenden Rangfolge (PH2-01, 15.11.2026), nie von Hand eingetragen. */
export const giroTop3 = giroReihe.slice(0, 3);
export const giroSiegerId = sieger?.id ?? null;
// Seit VG2-04 (Regel 10) stehen auch Angebote mit belegtem, nicht abschaltbarem Zins auf der Liste, ganz hinten. Offen heißt: kein Beleg, kein Urteil.
const zins = (a: RohAnbieter) => a.werte.zinsfreiAbStart;
export const giroAbgeraten = rang.gerankt
  .filter((b) => zins(b.anbieter) === "schlecht")
  .map((b) => ({ anbieter: b.anbieter, grund: "Zinsen nicht abschaltbar" }));
export const giroOffen = rang.gerankt.filter((b) => zins(b.anbieter) !== "gut" && zins(b.anbieter) !== "teils" && zins(b.anbieter) !== "schlecht").length;
export const giroAnzahl = girokontoAnzeige.length;
export const giroOhneZinsen = anzahlOhneZinsen(girokontoAnzeige);

/** „51 der 57 Konten kannst du ohne Zinsen nutzen. Bei 6 zahlt der Anbieter Zinsen, …“: ein Satz für den Ratgeber. */
export const giroOhneZinsenSatz = (): string =>
  `${giroOhneZinsen} der ${giroAnzahl} Konten kannst du ohne Zinsen nutzen.` +
  (giroAbgeraten.length > 0
    ? ` Bei ${giroAbgeraten.length} zahlt der Anbieter Zinsen, die sich nicht abschalten lassen: Sie stehen ganz hinten.`
    : "");

const text = (a: RohAnbieter, key: string) => String(a.werte[key] ?? "").trim();
/** „0 €“ und „0€“ sind dasselbe: Kontoführung ohne Bedingung kostenlos. */
const gratis = (wert: string) => /^0\s?€$/.test(wert);
export const kontofuehrung = (a: RohAnbieter) => kostenKurz(a.id, "kontofuehrung") ?? text(a, "kontofuehrung");
export const kontofuehrungGratis = (a: RohAnbieter) => gratis(text(a, "kontofuehrung"));
const keineAngabe = (wert: string) => wert === "" || wert === "–";

export type Nachteil = { art: "girocard" | "debitkarte" | "einzahlen"; text: string };

/** Höchstens ein Nachteil, in fester Folge: Girocard kostet, Debitkarte kostet, Bargeld einzahlen nicht möglich. Ohne Treffer kein Kreuz. */
export const nachteil = (a: RohAnbieter): Nachteil | null => {
  const gc = text(a, "girocard");
  if (/^\d/.test(gc) && !gratis(gc)) return { art: "girocard", text: `Girocard kostet ${gc.replace(/€$/, " €")} im Monat` };
  const dk = text(a, "debitkarte");
  const preis = /([\d.,]+\s?€)\s*$/.exec(dk)?.[1];
  if (preis && !gratis(preis)) return { art: "debitkarte", text: `Debitkarte kostet ${preis.replace(/€$/, " €").replace(/\s+€/, " €")} im Monat` };
  if (text(a, "bargeldEinzahlen") === "nicht möglich") return { art: "einzahlen", text: "Bargeld einzahlen nicht möglich" };
  return null;
};

export const vorteile = (a: RohAnbieter): Array<{ text: string }> => {
  const p: Array<{ text: string }> = [];
  if (a.werte.zinsfreiAbStart === "gut") p.push({ text: "Ohne Zinsen nutzbar" });
  if (a.werte.keinDispoAbStart === "gut") p.push({ text: "Kein Dispo ab Start" });
  if (a.werte.karteOhneKredit === "gut") p.push({ text: "Karte ohne Kredit" });
  const kf = kontofuehrung(a);
  if (!keineAngabe(kf)) p.push({ text: kontofuehrungGratis(a) ? "Kostenlose Kontoführung" : `Kontoführung: ${kf}` });
  if (text(a, "abhebungen") === "Unbegrenzt") p.push({ text: "Unbegrenzt kostenlos Bargeld abheben" });
  if (a.werte.applePay === true) p.push({ text: "Apple Pay oder Google Pay" });
  return p;
};

/**
 * Der Text je Konto, je Satz ein Absatz (SEO86 reviewer, am Handy höchstens vier Zeilen): was du für null Zinsen tust und das Wichtigste
 * zum Dispo. Kontoführung und Karten stehen in der Häkchenliste und in der Kostentabelle und fallen aus dem Absatz.
 */
export const kontoText = (a: RohAnbieter): string[] => {
  const dispo =
    a.werte.keinDispoAbStart === "gut"
      ? "Ein Dispo wird dir nach der Eröffnung nicht eingeräumt."
      : a.werte.keinDispoAbStart === "teils"
        ? "Der Dispo wird dir ab Start eingeräumt und lässt sich abschalten."
        : "";
  return [zinsHinweis("girokonto", a) ?? "", dispo].filter((s): s is string => s !== "");
};

/**
 * Gebühren im Ausland eines Kontos als Satz, für die Porträts: Abheben im Euro-Ausland, Abheben in Fremdwährung, Bezahlen in
 * Fremdwährung. Die Werte stammen aus dem Finanzfluss-Vergleich (Stand 19.09.2026), dieselben wie in der Tabelle und in der Note.
 */
export const auslandSatz = (a: RohAnbieter): string | null => {
  const w = auslandWerte(a);
  if (!w) return null;
  if (w.every((x) => /^0\s*[€%]$/.test(x))) return "Im Ausland kosten Abheben und Bezahlen nichts, auch nicht in Fremdwährung.";
  return `Im Ausland kostet Abheben im Euro-Raum ${w[0]}, Abheben in Fremdwährung ${w[1]} und Bezahlen in Fremdwährung ${w[2]}.`;
};

/** Konten der Tabelle „Geld abheben im Ausland“: die fünf vorn, dazu bis zu zwei weitere aus den ersten fünfzehn, die im Ausland etwas kosten. */
export const giroAuslandListe: RohAnbieter[] = [
  ...giroVorn,
  ...giroReihe
    .slice(5, 15)
    .filter((a) => (auslandWerte(a) ?? []).some((x) => !/^0\s*[€%]$/.test(x)))
    .slice(0, 2),
];

/** Zeilen der Tabelle „Geld abheben im Ausland“: Konto und die drei Gebühren. `name` setzt den Namen der Zeile (Standard Text, in der Seite ein Partnerlink). */
export const auslandZeilen = (
  liste: RohAnbieter[],
  name: (a: RohAnbieter) => ReactNode = (a) => `${a.name} ${a.produkt}`,
): ReactNode[][] =>
  liste.flatMap((a) => {
    const w = auslandWerte(a);
    return w ? [[name(a), w[0], w[1], w[2]]] : [];
  });

/**
 * SEO118 Runde 13 (Elias SEO118-03, 09.12.2026, raw/2026-12-09-elias-seo118-03-plan-komplett-chatgpt-zwei-chats-gameplan.md im Vault: „dass die Tabelle
 * direkt auch das Endergebnis klar macht … warum ist Trade Republic 4. Platz? … Bargeld einzahlen … Ausland“): kurze Zellen für die Tabelle im Überblick.
 * Nur Anzeige: Jeder Wert steht schon in den Daten des Vergleichs (Finanzfluss-Vergleich mit Quelle je Feld) und zählt schon heute in der Note
 * (GIRO_FINANZ_MAX: girocard, einzahlen, ohneBedingung, ausland). Note, Gewichte und Reihenfolge bleiben unverändert.
 */
const giroNoten = new Map(rang.gerankt.map((b) => [b.anbieter.id, b.note]));
/** Die Note, wie sie im Vergleich steht (abgerundet, mit Komma), oder ein Strich. */
export const giroNoteText = (a: RohAnbieter): string => {
  const n = giroNoten.get(a.id);
  return n === undefined ? "–" : anzeigeNote(n).toFixed(1).replace(".", ",");
};
/** Girocard: „0 €“, ein Preis im Monat oder „keine“. */
export const girocardKurz = (a: RohAnbieter): string => {
  const gc = text(a, "girocard");
  if (keineAngabe(gc)) return "–";
  if (/^keine/i.test(gc)) return "keine";
  const preis = gc.replace(/\s?€$/, " €");
  return gratis(gc) ? preis : `${preis} im Monat`;
};
/** Bargeld einzahlen in wenigen Wörtern, aus dem Wert des Vergleichs. */
export const einzahlenKurz = (a: RohAnbieter): string => {
  const e = text(a, "bargeldEinzahlen");
  if (keineAngabe(e)) return "–";
  if (/nicht möglich/i.test(e)) return "nicht möglich";
  if (/^kostenlos/i.test(e) && /automat/i.test(e)) return "kostenlos am Automaten";
  if (/^kostenlos/i.test(e) && /filiale/i.test(e)) return "kostenlos in der Filiale";
  if (/^kostenlos/i.test(e) && /schalter/i.test(e)) return "kostenlos am Schalter";
  // DKB: „1,5% per Cash im Shop“ → „1,5 % im Shop“ (Prüfer A Runde 13: Rohwert liest sich schwer).
  return e.replace(/\.$/, "").replace(/(\d)%/, "$1 %").replace(/per Cash im Shop/i, "im Shop");
};
/** Im Ausland: „0 €“, wenn Abheben und Bezahlen auch in Fremdwährung nichts kosten, sonst „kostet“ mit dem ersten Preis. */
export const auslandKurz = (a: RohAnbieter): string => {
  const w = auslandWerte(a);
  if (!w) return "–";
  if (w.every((x) => /^0\s*[€%]$/.test(x))) return "0 €";
  return `ab ${w.find((x) => !/^0\s*[€%]$/.test(x))}`;
};

/** Konten mit Kontoführung ohne Bedingung kostenlos, in der Reihenfolge der Rangfolge. */
const gratisKonten = giroReihe.filter(kontofuehrungGratis);

/**
 * PH1 (15.11.2026, Elias: „Girokonto … als SEO-Beitrag extrem gut“, Finanzfluss 1:1): Abschnitte, die Finanzfluss im
 * Girokonto-Vergleich hat und die unsere Daten tragen. Nebenwörter aus Ahrefs (31.10. und 15.11.) und Google-Vorschlägen:
 * kostenloses girokonto ohne mindesteingang, girokonto für junge leute (unter 30), girokonto ohne zinsen, ohne dispo,
 * girokonto wechseln, girokonto eröffnen.
 */

/** Kostenlos ohne Bedingung, also ohne Mindesteingang und ohne Altersgrenze; höchstens fünf. */
export const giroOhneMindesteingang = gratisKonten.slice(0, 5);
export const giroOhneMindesteingangAnzahl = gratisKonten.length;

/** Altersgrenze aus der Kontoführung, etwa „unter 30“ oder „unter 31“. */
export const altersGrenze = (a: RohAnbieter): number | null => {
  const m = /unter (\d{2})/.exec(text(a, "kontofuehrung"));
  return m ? Number(m[1]) : null;
};
/** Mindesteingang in Euro aus der Kontoführung, etwa „ab 500 € Geldeingang“. */
export const mindestEingang = (a: RohAnbieter): string | null => {
  const m = /ab ([\d.]+) ?€ Geldeingang/.exec(text(a, "kontofuehrung"));
  return m ? `${m[1]} €` : null;
};
/** Was die Kontoführung ohne Bedingung kostet, etwa „sonst 3,90 €“. */
export const sonstPreis = (a: RohAnbieter): string | null => {
  const m = /sonst ([\d,]+) ?€/.exec(text(a, "kontofuehrung"));
  return m ? `${m[1]} €` : null;
};

/** Konten vorn im Vergleich, die für junge Leute ohne Geldeingang kostenlos sind. */
export const giroJung = giroReihe.filter((a) => altersGrenze(a) !== null).slice(0, 5);

/** Konten vorn im Vergleich mit Girocard und Debitkarte, beide 0 €. */
export const giroBeideKarten = giroReihe.filter(
  (a) => a.werte.karteOhneKredit === "gut" && gratis(text(a, "girocard")) && /,\s?0\s?€$/.test(text(a, "debitkarte")),
);

export const giroMitWechsel = girokontoAnzeige.filter((a) => a.werte.kontowechsel === true).length;
export const giroOhneDispo = girokontoAnzeige.filter((a) => a.werte.keinDispoAbStart === "gut").length;

/** Ident-Verfahren der Konten vorn, ohne Doppel, in der Folge ihres ersten Auftretens. */
export const giroIdents = Array.from(
  new Set(giroVorn.flatMap((a) => text(a, "ident").split(",").map((s) => s.trim()).filter(Boolean))),
);

/* H9 (01.12.2026), Elias VG19-01 („guck auch nochmal den Blogbeitrag darunter von Finanzfluss an … Da gibt es auch da ist so viel“): Zahlen für die
   neuen Abschnitte (Bargeld, Ausländer, Welches Konto passt), alle aus derselben Liste wie die Tabelle. */
/** Konten, bei denen du kein Bargeld einzahlen kannst. */
export const giroOhneEinzahlen = girokontoAnzeige.filter((a) => text(a, "bargeldEinzahlen") === "nicht möglich").length;
/** Konten, die du mit einem Foto von Ausweis und Gesicht in der App eröffnest. */
export const giroFotoIdent = girokontoAnzeige.filter((a) => /Ausweisfoto|Ausweis-Scan/.test(text(a, "ident"))).length;
/** Konten, bei denen du online per Video, E-Ident oder Ausweisfoto eröffnen kannst. */
export const giroOnlineIdent = girokontoAnzeige.filter((a) =>
  /Video-Ident|E-Ident|Ausweisfoto|Ausweis-Scan/.test(text(a, "ident")),
).length;
/** Konten, die Post-Ident anbieten. */
export const giroPostIdent = girokontoAnzeige.filter((a) => text(a, "ident").includes("Post-Ident")).length;
/** Konten mit Apple Pay oder Google Pay. */
export const giroApplePay = girokontoAnzeige.filter((a) => a.werte.applePay === true).length;
/** Konten mit Filialen. */
export const giroMitFiliale = girokontoAnzeige.filter((a) => a.werte.filialen === true).length;
/** Konten, bei denen du unbegrenzt kostenlos abhebst. */
export const giroUnbegrenztAbheben = girokontoAnzeige.filter((a) => text(a, "abhebungen") === "Unbegrenzt").length;
/** Spanne des Mindesteingangs bei den Konten vorn, etwa „500 € und 1.000 €“. Ohne zwei Werte null. */
export const giroEingangSpanne = (): { von: string; bis: string } | null => {
  const werte = giroVorn
    .map((a) => mindestEingang(a))
    .filter((w): w is string => !!w)
    .map((w) => ({ w, n: Number(w.replace(/[^\d]/g, "")) }))
    .sort((p, q) => p.n - q.n);
  if (werte.length < 2 || werte[0].n === werte[werte.length - 1].n) return null;
  return { von: werte[0].w, bis: werte[werte.length - 1].w };
};
/** Spanne der Altersgrenzen der Konten für junge Leute, etwa 28 bis 31. Ohne Werte null. */
export const giroAlterSpanne = (): { von: number; bis: number } | null => {
  const g = giroJung.map(altersGrenze).filter((n): n is number => n !== null);
  return g.length ? { von: Math.min(...g), bis: Math.max(...g) } : null;
};

/** Merkmale eines Kontos, die ein Leser sofort versteht, aus den Daten: für den Sieger-Satz und das Fazit. */
export const giroMerkmale = (a: RohAnbieter): string[] =>
  [
    a.werte.zinsfreiAbStart === "gut" ? "ohne Zinsen nutzbar" : "",
    a.werte.keinDispoAbStart === "gut" ? "kein Dispo ab Start" : "",
    a.werte.karteOhneKredit === "gut" ? "die Karte ohne Kredit" : "",
  ].filter(Boolean);

/** Der Sieger-Satz für den Anfang des Ratgebers, nie von Hand. Ohne Sieger kein Satz. */
export const giroSiegerSatz = (): string | null => {
  const a = giroVorn.find((x) => x.id === giroSiegerId);
  if (!a) return null;
  const m = giroMerkmale(a);
  const liste = m.length > 1 ? `${m.slice(0, -1).join(", ")} und ${m[m.length - 1]}` : (m[0] ?? "");
  return `In unserem Vergleich liegt ${a.name} vorn${liste ? `: ${liste}` : ""}.`;
};

const halalSatz = (a: RohAnbieter) =>
  [
    zinsHinweis("girokonto", a),
    a.werte.keinDispoAbStart === "gut" ? "Ein Dispo wird dir nach der Eröffnung nicht eingeräumt." : "",
    a.werte.karteOhneKredit === "gut" ? "Die Standardkarte kommt ohne Kreditrahmen." : "",
  ]
    .filter(Boolean)
    .join(" ");

export const giroFragen = (): Array<{ frage: string; antwort: string }> => {
  const f: Array<{ frage: string; antwort: string }> = [];
  const eins = giroVorn[0];
  if (eins) {
    const merkmale = [
      eins.werte.zinsfreiAbStart === "gut" ? "ohne Zinsen nutzbar" : "",
      eins.werte.keinDispoAbStart === "gut" ? "kein Dispo ab Start" : "",
      eins.werte.karteOhneKredit === "gut" ? "Karte ohne Kredit" : "",
    ].filter(Boolean);
    f.push({
      frage: "Welches ist das beste Girokonto für Muslime?",
      antwort: `In unserem Vergleich liegt ${eins.name} vorn${merkmale.length ? `: ${merkmale.join(", ")}` : ""}. Welches Konto zu dir passt, hängt auch davon ab, ob du Bargeld einzahlen willst, eine Filiale brauchst oder mit Apple Pay zahlst. Die Tabelle oben zeigt alle ${giroAnzahl} Konten.`,
    });
  }
  /* SEO117 R1 (Prüfung SOLL, Landkarte Abschnitt 6 Punkt 2): „girokonto ohne schufa“ 1.600 als Frage; Antwort wie giroSchufaFragen (Zahlungskontengesetz § 31). */
  f.push({
    frage: "Gibt es ein Girokonto ohne Schufa?",
    antwort: "Ja, ein Basiskonto. Jede Bank, die Girokonten für Privatkunden anbietet, muss es dir eröffnen, auch bei einem negativen Schufa-Eintrag. Es läuft nur auf Guthabenbasis, einen Dispo gibt es nicht.",
  });
  f.push({
    frage: "Was ist ein halal Girokonto?",
    /* SEO118 Runde 10, A4b: einmal „Konto für Muslime“ (Elias SEO117-14: „dominieren für muslime/halal überall egal welche schreibweise“, Landkarte Abschnitt 6
       Punkt 1). Nicht mehr: jede weitere Variante wäre Stopfen (SEO117-10). */
    antwort: `Ein Girokonto ist nicht von sich aus ein halal Konto oder halal Bankkonto. Es zählt, ob dein Guthaben ohne Zinsen liegt, ob dir kein Dispo ab Start eingeräumt wird und ob die Karte ohne Kredit kommt. Genau darauf achtest du, wenn du ein Konto für Muslime suchst. Von den ${giroAnzahl} Konten in unserem Vergleich kannst du ${giroOhneZinsen} ohne Zinsen nutzen.`,
  });
  /* VG22 (SEO99, vg22/seo-vergleiche.md 2.3): „Welches Bankkonto ist halal?“ und „Gibt es ein islamisches Girokonto in Deutschland?“. Antworten nur aus den
     Vergleichsdaten, kein eigenes Halal-Urteil. KT Bank so, wie das Repo sie beschreibt: ihre eigene Aussage über sich (wörtlich wie im Abschnitt
     „Das KT Bank Geschäftskonto als Islamic-Konto“, GeschaeftsRatgeber.tsx), das Etikett „Islamic-Konto“ ist nur die Bezeichnung der Kontoart (islamicKonto.ts). */
  if (eins) {
    f.push({
      frage: "Welches Bankkonto ist halal?",
      antwort: `Ob ein Girokonto halal ist, hängt davon ab, ob dein Guthaben Zinsen bringt, ob dir ein Dispo eingeräumt wird und ob die Karte ohne Kredit kommt. Bei ${giroOhneZinsen} der ${giroAnzahl} Girokonten in unserem Vergleich kannst du das Guthaben ohne Zinsen nutzen, bei ${giroOhneDispo} wird dir ab Start kein Dispo eingeräumt. Vorn liegt ${eins.name}.`,
    });
  }
  const kt = girokontoAnzeige.find((x) => x.id === "kt-bank-girokonto");
  if (kt) {
    /* SEO117 Runde 3 (Vault data/seo/seo117/wettbewerb-runde3.md, Punkt 8.1): unsere Antwort mit Zahl zuerst, danach das Zitat der KT Bank (kt-bank.de, KT_EINZIGE_QUELLE).
       Kosten und Dispo aus den Daten (Quelle je Feld in girokontoVergleich.ts), die Zahl der übrigen Konten ohne Zinsen gezählt ohne die KT Bank. Höchstens zwei Sätze
       (doppelteFragenSeo112.test.tsx). Kein eigenes Halal-Urteil: „islamisch“ ist die Selbstbeschreibung der Bank. */
    const ktGratis = /^0\s?€$/.test(String(kt.werte.kontofuehrung ?? "").trim());
    const ktOhneDispo = kt.werte.keinDispoAbStart === "gut";
    const uebrigeOhneZins = giroOhneZinsen - (kt.werte.zinsfreiAbStart === "gut" ? 1 : 0);
    const ktKurz = [ktGratis ? "mit 0 € Kontoführung" : "", ktOhneDispo ? "ohne Dispo" : ""].filter(Boolean).join(" und ");
    f.push({
      frage: "Gibt es ein islamisches Girokonto in Deutschland?",
      antwort: `Ja, eins: das ${kt.produkt} der KT Bank in Frankfurt${ktKurz ? ` ${ktKurz}` : ""}, von der Bank, die sich als „erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell“ beschreibt. Die übrigen ${giroAnzahl - 1} Girokonten in unserem Vergleich sind normale Girokonten, ${uebrigeOhneZins} davon nutzt du ohne Zinsen, mehr dazu unter [${beitragName("/blog/islamische-bank-deutschland")}](/blog/islamische-bank-deutschland).`,
    });
  }
  for (const id of ["norisbank-top-girokonto", "bbbank-bettersmart"]) {
    const a = girokontoAnzeige.find((x) => x.id === id);
    if (!a) continue;
    f.push({
      frage: `Ist ${a.name} halal?`,
      antwort: ["Ob ein Konto halal ist, hängt davon ab, ob dein Guthaben Zinsen bringt, ob dir ein Dispo eingeräumt wird und ob die Karte ohne Kredit kommt.", `Bei ${a.name}: ${halalSatz(a)}`].join(" "),
    });
  }
  /* SEO112 (Prüfer B, Plan Punkt 2; Elias SEO111-02): „N26 Alternative“ (390 Suchen), „Revolut Alternative“ (1.000), „Sparkasse Alternative“ (110) gehören vorerst in diese FAQ und nicht auf
     die Bank-Seite. Platz 1 bis 3 und die Merkmale kommen aus den Daten. */
  {
    const drei = giroVorn.slice(0, 3);
    if (drei.length === 3) {
      const alleOhneZins = drei.every((a) => a.werte.zinsfreiAbStart === "gut");
      const alleOhneDispo = drei.every((a) => a.werte.keinDispoAbStart === "gut");
      const merkmal = alleOhneZins && alleOhneDispo ? " Alle drei zahlen keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : "";
      f.push({
        frage: "Was ist eine gute N26 oder Revolut Alternative für Muslime?",
        antwort: `In unserem Vergleich liegen vorn: Platz 1 ${drei[0].name}, Platz 2 ${drei[1].name}, Platz 3 ${drei[2].name}.${merkmal} Dasselbe gilt, wenn du eine Sparkasse Alternative suchst.`,
      });
    }
  }
  f.push({
    frage: "Gibt es Girokonten ohne Dispo?",
    antwort: `Bei ${giroOhneDispo} der ${giroAnzahl} Konten in unserem Vergleich wird dir nach der Eröffnung kein Dispo eingeräumt. Bei den übrigen lässt er sich abschalten. Wie du aus dem Minus kommst: [${beitragName("/blog/dispo-und-schulden")}](/blog/dispo-und-schulden).`,
  });
  // SEO112 (Prüfer B 4): „Ist ein Dispokredit haram?“ ist die Frage von /blog/dispo-und-schulden und steht nur dort (Quelle der Aussage dort); hier der Link in „Gibt es Girokonten ohne Dispo?“.
  if (giroOhneMindesteingang.length >= 2) {
    const namen = giroOhneMindesteingang.slice(0, 3).map((a) => a.name);
    f.push({
      frage: "Gibt es ein kostenloses Girokonto ohne Mindesteingang?",
      antwort: `Ja. Bei ${giroOhneMindesteingangAnzahl} Konten ohne Zinsen kostet die Kontoführung 0 €, egal wie viel Geld eingeht, zum Beispiel bei ${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}. Bei vielen anderen gilt 0 € erst ab einem monatlichen Geldeingang: Die Tabelle nennt die Bedingung beim Konto.`,
    });
  }
  // SEO86 (A14, höchstens 10 Fragen): „Welches Girokonto lohnt sich im Vergleich?“ (doppelt zu „Welches ist das beste“), „Bei welcher Bank zahlt man die
  // wenigsten Kontoführungsgebühren?“ (jetzt in der Frage zu Mindesteingang), „Was muss man beim Girokonto-Wechsel beachten?“ und „Wie eröffne ich ein
  // Girokonto?“ (stehen als Abschnitte im Ratgeber) fielen weg.
  return f;
};

/* ------------------------------------------------------------------------------------------------ Fragen zu einzelnen Banken (SEO116) */

/**
 * SEO116 (08.12.2026), Lücke 1 aus Vault data/seo/seo116/dm-themen.md (ca. 88 Gespräche in DMs und Kommentaren: „Was ist mit Targobank, Volksbank, ING, C24 …?“).
 * Je Bank eine Frage als H3 im Girokonto-Vergleich, der erste Satz ist die Antwort. Alles aus denselben Daten wie die Tabelle (Platz, Zins-Satz, Dispo, Kontoführung);
 * Banken ohne Konto im Vergleich (Sparda, andere Volksbanken und Sparkassen) stehen nicht da (fakten.md „Darf der Lauf nie behaupten“). Die KT Bank fehlt bewusst: Ihre Frage
 * hat eine eigene Seite (/blog/islamische-bank-deutschland); Trade Republic auch: „Trade Republic Zinsen deaktivieren“ ist das Hauptwort von /blog/trade-republic-halal.
 * Kein Halal-Urteil: „ohne Zinsen nutzbar“ ist das Merkmal des Vergleichs.
 */
export type BankFrage = { id: string; bank: string; frage: string; antwort: string[]; konto: RohAnbieter };

/** Bank, wie Leute sie nennen, und wie sie im Vergleich heißt (Muster auf `name`). */
const BANKEN: { id: string; bank: string; muster: RegExp; artikel: "die" | ""; dativ?: string }[] = [
  { id: "targobank", bank: "Targobank", muster: /^Targobank$/, artikel: "die" },
  { id: "volksbank", bank: "Volksbank", muster: /Volksbank/, artikel: "die" },
  { id: "sparkasse", bank: "Sparkasse", muster: /Sparkasse/, artikel: "die" },
  { id: "ing", bank: "ING", muster: /^ING$/, artikel: "die" },
  { id: "commerzbank", bank: "Commerzbank", muster: /^Commerzbank$/, artikel: "die" },
  { id: "deutsche-bank", bank: "Deutsche Bank", muster: /^Deutsche Bank$/, artikel: "die", dativ: "Deutschen Bank" },
  { id: "revolut", bank: "Revolut", muster: /^Revolut$/, artikel: "" },
  { id: "c24", bank: "C24", muster: /^C24$/, artikel: "" },
  { id: "openbank", bank: "Openbank", muster: /^Openbank$/, artikel: "die" },
];

const PREIS = /^(\d+(?:,\d+)?) ?€$/;
/** „4,90 €“ im Monat wird „58,80 €“ im Jahr; nur bei einem festen Preis ohne Bedingung. */
const jahrespreis = (a: RohAnbieter): string | null => {
  const m = PREIS.exec(kontofuehrung(a).trim());
  if (!m) return null;
  const n = Number(m[1].replace(",", ".")) * 12;
  return `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
};
const platzIn = (a: RohAnbieter) => giroReihe.findIndex((x) => x.id === a.id) + 1;
const abgeratenIds = new Set(giroAbgeraten.map((x) => x.anbieter.id));

export const giroBankFragen = (): BankFrage[] =>
  BANKEN.flatMap((b): BankFrage[] => {
    const konten = giroReihe.filter((a) => b.muster.test(a.name));
    if (konten.length === 0) return [];
    const a = konten[0];
    const frage = `Kann ich ${b.artikel ? `${b.artikel} ${b.bank}` : b.bank} als Muslim ohne Zinsen nutzen?`;
    /** „bei der Targobank“, „bei Revolut“, „bei der Berliner Volksbank“ */
    const bei = `bei ${b.artikel === "die" ? "der " : ""}${b.dativ && a.name === b.bank ? b.dativ : a.name}`;
    const kontoText = (k: RohAnbieter) => (/konto$/i.test(k.produkt ?? "") ? `das ${k.produkt}` : `das Konto ${k.produkt}`);
    if (abgeratenIds.has(a.id) || a.werte.zinsfreiAbStart === "schlecht") {
      const produkte = konten.map((k) => k.produkt).filter(Boolean);
      return [
        {
          id: `bank-${b.id}`,
          bank: b.bank,
          frage,
          konto: a,
          antwort: [
            produkte.length > 1
              ? `Nein. Bei den Konten ${produkte.slice(0, -1).join(", ")} und ${produkte[produkte.length - 1]} von ${a.name} bekommst du Zinsen auf dein Guthaben und kannst sie nicht abschalten.`
              : `Nein. ${bei.charAt(0).toUpperCase()}${bei.slice(1)} bekommst du Zinsen auf dein Guthaben und kannst sie nicht abschalten.`,
            `Darum ${konten.length > 1 ? "stehen diese Girokonten" : "steht das Girokonto"} in unserem Vergleich ganz hinten, unter „Diese Girokonten empfehlen wir nicht“.`,
          ],
        },
      ];
    }
    const zins = zinsHinweis("girokonto", a);
    if (a.werte.zinsfreiAbStart !== "gut" || !zins) return [];
    const preis = kontofuehrung(a);
    const jahr = jahrespreis(a);
    const dispo =
      a.werte.keinDispoAbStart === "gut"
        ? "Ein Dispo wird dir nach der Eröffnung nicht eingeräumt."
        : a.werte.keinDispoAbStart === "teils"
          ? "Den Dispo räumt dir die Bank ab Start ein, du kannst ihn abschalten."
          : "";
    const einzige = a.name !== b.bank ? ` Von den ${b.bank === "Volksbank" ? "Volksbanken" : "Sparkassen"} steht nur sie in unserem Vergleich.` : "";
    return [
      {
        id: `bank-${b.id}`,
        bank: b.bank,
        frage,
        konto: a,
        antwort: [
          `Ja, ${bei} kannst du ${kontoText(a)} ohne Zinsen nutzen. In unserem Vergleich liegt es auf Platz ${platzIn(a)} von ${giroAnzahl}.${einzige}`,
          zins,
          [dispo, preis ? (jahr ? `Die Kontoführung kostet ${preis} im Monat${/^0/.test(preis) ? "" : `, also ${jahr} im Jahr`}.` : `Die Kontoführung kostet ${preis.replace(/ ab /, " im Monat ab ")}.`) : ""].filter(Boolean).join(" "),
        ].filter(Boolean),
      },
    ];
  });

/**
 * SEO116 (08.12.2026, Lücke 10 aus Vault data/seo/seo116/dm-themen.md: „guthabenkonto“ 720, „konto trotz schufa“ 590 Suchen; Auftrag SEO116 Punkt 5).
 * Als Frage-H3 im Abschnitt „Girokonto trotz Schufa-Eintrag“, nicht in der FAQ: Die FAQ der Vergleiche hat höchstens 10 Fragen (SEO86/VG22, Tests
 * doppelteFragenSeo112, beschreibungsBlock, vergleichTitelZielwort), und die Girokonto-Seite hat genau 10. Antworten nur aus den Gesetzen, die der Abschnitt schon nennt
 * (gelesen 01.12.2026): https://www.gesetze-im-internet.de/zkg/__31.html (Pflicht zum Basiskonto, Angebot spätestens zehn Geschäftstage nach dem Antrag),
 * https://www.gesetze-im-internet.de/zkg/__34.html (Ablehnung nur aus den Gründen der §§ 35 bis 37, dort kein Schufa-Grund), https://www.gesetze-im-internet.de/zkg/__38.html
 * („Zahlungsdienste ohne Kreditgeschäft“), https://www.gesetze-im-internet.de/zpo/__850k.html (Pfändungsschutzkonto nur auf Guthabenbasis). Die Zahl ohne Dispo aus den Daten.
 */
export const giroSchufaFragen = (): { id: string; frage: string; antwort: string[] }[] => [
  {
    id: "girokonto-trotz-schufa",
    frage: "Bekomme ich ein Girokonto trotz Schufa-Eintrag?",
    antwort: [
      "Ja, ein Basiskonto. Jede Bank, die Girokonten für Privatkunden anbietet, muss es dir eröffnen, und ein schlechter Schufa-Eintrag ist nach dem Zahlungskontengesetz kein Grund, es abzulehnen.",
    ],
  },
  {
    id: "guthabenkonto",
    frage: "Was ist ein Guthabenkonto?",
    antwort: [
      "Ein Guthabenkonto ist ein Girokonto ohne Dispo: Du gibst nur aus, was auf dem Konto liegt.",
      "So ein Konto ist das Basiskonto, das Gesetz beschreibt es als Konto ohne Kreditgeschäft. Auch ein Pfändungsschutzkonto läuft nur auf Guthabenbasis.",
      `Willst du von Anfang an keinen Dispo: Bei ${giroOhneDispo} der ${giroAnzahl} Girokonten in unserem Vergleich wird dir nach der Eröffnung keiner eingeräumt.`,
    ],
  },
];
