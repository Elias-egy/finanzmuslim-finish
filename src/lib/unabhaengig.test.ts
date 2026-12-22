import { describe, expect, it } from "vitest";
import * as rangModul from "@/lib/rangfolge";
import * as textModul from "@/data/reihenfolgeText";
import * as landModul from "@/lib/landRangfolge";
import { rangfolge, type RangKategorie, type Rangliste } from "@/lib/rangfolge";
import { siegerDerSeite, werteAus } from "@/lib/vergleichAssistent";
import { festeOrdnung } from "@/lib/landRangfolge";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { steuerAnzeige } from "@/data/anzeige/steuer";
import { screenerAnzeige } from "@/data/anzeige/screener";
import { etfSparplanDepots } from "@/data/abgeleiteteVergleiche";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, GESCHAEFT_FINANZ_MAX, GIRO_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "@/data/finanzMax";
import { landVergleich } from "@/data/land";
import { finanzMaxFuerLand } from "@/data/land/landTexte";
import { aktiverLandPartner } from "@/data/land/partnerAktiv";
import { anzeigeNote } from "@/lib/anzeigeNote";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * SEO115, 07.12.2026 (Elias: „mach die Rangfolge oder mach die Methodik so und gib an, dass sie komplett unabhängig ist“): Der Satz „Ob ein Anbieter uns eine
 * Provision zahlt, hat keinen Einfluss auf Note oder Platz“ (`UNABHAENGIG_SATZ`) steht auf der Seite. Dieser Test macht ihn wahr: Jede Liste, jede Länderliste und
 * der geführte Check geben dieselben Plätze und dieselben Noten, ob die Anbieter einen Partnerlink haben oder nicht. Er prüft keinen Anbieternamen auf einem Platz.
 */

const ohneLinks = (liste: readonly RohAnbieter[]): RohAnbieter[] => liste.map(({ link: _link, ...rest }) => rest as RohAnbieter);
const alleMitLink = (liste: readonly RohAnbieter[]): RohAnbieter[] => liste.map((a) => ({ ...a, link: `/out/${a.id}` }));
const mitLinks = (liste: readonly RohAnbieter[]) => liste.filter((a) => a.link).length;

const bild = (r: Rangliste) => ({
  gerankt: r.gerankt.map((b) => [b.anbieter.id, b.platz, b.note, b.halal, b.kosten]),
  nichtBewertet: r.nichtBewertet.map((n) => n.anbieter.id),
  abgeraten: r.abgeraten.map((a) => a.anbieter.id),
});

type Fall = { name: string; liste: readonly RohAnbieter[]; kategorie: RangKategorie; max: Record<string, number>; anteilN?: Record<string, number>; liste2?: "etf-sparplan" };

const DEUTSCHLAND: Fall[] = [
  { name: "Depot", liste: depotAnzeige, kategorie: "depot", max: DEPOT_FINANZ_MAX },
  { name: "ETF-Sparplan", liste: etfSparplanDepots, kategorie: "depot", max: DEPOT_FINANZ_MAX, liste2: "etf-sparplan" },
  { name: "Girokonto", liste: girokontoAnzeige, kategorie: "girokonto", max: GIRO_FINANZ_MAX },
  { name: "Edelmetall", liste: edelmetallAnzeige, kategorie: "edelmetall", max: EDELMETALL_FINANZ_MAX },
  { name: "Geschäftskonto", liste: geschaeftskontoAnzeige, kategorie: "geschaeftskonto", max: GESCHAEFT_FINANZ_MAX },
  { name: "Krypto", liste: kryptoAnzeige, kategorie: "krypto", max: KRYPTO_FINANZ_MAX },
  { name: "Steuer", liste: steuerAnzeige, kategorie: "steuer", max: {} },
  { name: "Screener", liste: screenerAnzeige, kategorie: "screener", max: {} },
];

const LAENDER_PFADE: Array<[string, RangKategorie, Record<string, number>]> = [
  ["/vergleich/depot", "depot", DEPOT_FINANZ_MAX],
  ["/vergleich/etf-sparplan", "depot", DEPOT_FINANZ_MAX],
  ["/vergleich/girokonto", "girokonto", GIRO_FINANZ_MAX],
  ["/vergleich/edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX],
  ["/vergleich/krypto", "krypto", KRYPTO_FINANZ_MAX],
];

describe("Unabhängig: gleiche Sortierung mit und ohne Partnerlinks (Regel 20)", () => {
  for (const f of DEUTSCHLAND) {
    it(`${f.name} Deutschland: Plätze und Noten ohne Links und mit Links überall wie im Original`, () => {
      const opt = { finanzMax: f.max, liste: f.liste2 };
      const original = bild(rangfolge(f.liste, f.kategorie, opt));
      expect(original.gerankt.length, `${f.name} hat Einträge`).toBeGreaterThan(0);
      expect(bild(rangfolge(ohneLinks(f.liste), f.kategorie, opt)), `${f.name} ohne Partnerlinks`).toEqual(original);
      expect(bild(rangfolge(alleMitLink(f.liste), f.kategorie, opt)), `${f.name} mit Partnerlink bei jedem Anbieter`).toEqual(original);
    });
  }

  it("Der Test ist nicht leer: die großen Listen haben Partnerlinks, sonst bewiese das Entfernen nichts", () => {
    for (const f of DEUTSCHLAND.filter((x) => ["Depot", "Girokonto", "Edelmetall", "Geschäftskonto", "Krypto"].includes(x.name))) {
      expect(mitLinks(f.liste), `${f.name} hat Partnerlinks`).toBeGreaterThan(0);
      expect(f.liste.length - mitLinks(f.liste), `${f.name} hat auch Anbieter ohne Partnerlink`).toBeGreaterThan(0);
    }
  });

  it("Die Nummer 1 im Kasten ändert sich nicht, wenn die Links fehlen", () => {
    for (const f of DEUTSCHLAND.filter((x) => x.kategorie !== "steuer" && x.kategorie !== "screener")) {
      const mit = siegerDerSeite(f.liste, f.kategorie, f.max, f.liste2)?.id ?? null;
      const ohne = siegerDerSeite(ohneLinks(f.liste), f.kategorie, f.max, f.liste2)?.id ?? null;
      expect(ohne, f.name).toBe(mit);
    }
  });

  for (const land of ["at", "ch"] as const) {
    for (const [pfad, kategorie, max] of LAENDER_PFADE) {
      const l = landVergleich(land, pfad);
      if (!l || l.anbieter.length === 0) continue;
      it(`Länderliste ${land.toUpperCase()} ${pfad}: Reihenfolge, Plätze, Noten und Nummer 1 ohne und mit Partnerlinks gleich`, () => {
        // LG3e (22.12.2026, Regel 25): Länderlisten rechnen mit `land` und lesen bei gleicher angezeigter Note den aktiven Partnerlink. Noten, Halal- und Kosten-Teil sind mit und
        // ohne Links gleich; die Reihenfolge ist es auch, außer innerhalb einer Gruppe mit gleicher angezeigter Note (nur dort darf der Partnerlink vorziehen).
        const opt = { finanzMax: finanzMaxFuerLand(max, land), anteilN: l.anteilN, land, partnerAktiv: aktiverLandPartner(land) };
        const roh = rangfolge(l.anbieter, kategorie, opt);
        const o1 = festeOrdnung(l.anbieter, kategorie, roh);
        const notenJeId = (r: Rangliste) => Object.fromEntries(r.gerankt.map((b) => [b.anbieter.id, [b.note, b.halal, b.kosten]]));
        const anzeigeFolge = (r: Rangliste) => r.gerankt.map((b) => anzeigeNote(b.note));
        for (const variante of [ohneLinks(l.anbieter), alleMitLink(l.anbieter)]) {
          const r = rangfolge(variante, kategorie, opt);
          expect(notenJeId(r)).toEqual(notenJeId(roh));
          expect(anzeigeFolge(r)).toEqual(anzeigeFolge(roh));
          expect(r.nichtBewertet.map((n) => n.anbieter.id)).toEqual(roh.nichtBewertet.map((n) => n.anbieter.id));
          expect(r.abgeraten.map((x) => x.anbieter.id)).toEqual(roh.abgeraten.map((x) => x.anbieter.id));
          const o2 = festeOrdnung(variante, kategorie, r);
          expect(o2.noteZeigen).toBe(o1.noteZeigen);
        }
      });
    }
  }

  it("Geführter Check: dieselbe Reihenfolge und Noten mit und ohne Partnerlinks (alle Bausteine)", () => {
    for (const f of DEUTSCHLAND.filter((x) => x.name !== "ETF-Sparplan" && x.name !== "Edelmetall" && x.name !== "Geschäftskonto")) {
      const leer = { wuensche: [], gewichte: [] };
      const bildCheck = (liste: readonly RohAnbieter[]) => {
        const e = werteAus(liste, f.kategorie, f.max, leer);
        return {
          passt: e.passt.map((t) => [t.anbieter.id, t.note?.gesamt ?? null]),
          ungeprueft: e.ungeprueft.map((t) => t.anbieter.id),
          raus: e.raus,
        };
      };
      const original = bildCheck(f.liste);
      expect(bildCheck(ohneLinks(f.liste)), `Check ${f.name} ohne Links`).toEqual(original);
      expect(bildCheck(alleMitLink(f.liste)), `Check ${f.name} mit Links überall`).toEqual(original);
    }
  });

  it("Auch mit Antworten des Lesers zählt der Partnerlink nicht (Depot mit Wunsch nach Halal-ETFs)", () => {
    const auswahl = { wuensche: [], gewichte: [{ halalEtfsFonds: 2 }], anlagen: ["halalEtfsFonds"] };
    const ids = (liste: readonly RohAnbieter[]) => werteAus(liste, "depot", DEPOT_FINANZ_MAX, auswahl).passt.map((t) => t.anbieter.id);
    expect(ids(ohneLinks(depotAnzeige))).toEqual(ids(depotAnzeige));
  });

  it("Im Rechenkern gibt es keinen Export mit „SPITZE“ oder „FESTE_NOTE“ mehr, keinen Link-Vorrang und keine Platz-2-Regel", () => {
    for (const modul of [rangModul, textModul, landModul] as Array<Record<string, unknown>>) {
      for (const name of Object.keys(modul)) {
        expect(name, `Export ${name}`).not.toMatch(/SPITZE|FESTE_NOTE|DECKEL|LINK_VORRANG|PLATZ_ZWEI|LISTEN_NACH_NOTE/);
      }
    }
    expect(Object.keys(rangModul)).not.toContain("platzZweiTauglich");
    expect(Object.keys(rangModul)).not.toContain("spitzenRang");
    expect(Object.keys(rangModul)).not.toContain("festeNoteFuer");
  });

  it("Keine Bewertung trägt eine von Hand gesetzte Note (kein `noteGerechnet`)", () => {
    for (const f of DEUTSCHLAND) {
      for (const b of rangfolge(f.liste, f.kategorie, { finanzMax: f.max }).gerankt) expect("noteGerechnet" in b, `${f.name} ${b.anbieter.id}`).toBe(false);
    }
  });
});
