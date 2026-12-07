import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { BROKER_KARTEN, BROKER_SRC, FLATEX_SPARPLAN, brokerLink } from "./brokerFreebie";
import { BROKER_PLAETZE, DEPOT_VERGLEICH_PFAD } from "./brokerSeitePlaetze";
import { TOP3 } from "./depotTop3";
import { depotAnzeige } from "./vergleichAnzeige";
import { DEPOT_FINANZ_MAX, brokerVergleich } from "./brokerVergleich";
import { werteAus } from "@/lib/vergleichAssistent";
import { findPartnerLink } from "./partnerLinks";
import { istGueltigeQuelle } from "@/lib/attribution";
import { festeRouten, nichtIndexiert, noindexFolgen } from "./routen";

const vergleich = (id: string) => depotAnzeige.find((a) => a.id === id)!;
const roh = (id: string) => brokerVergleich.find((a) => a.id === id)!;
const rang = werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] }).passt;

describe("Broker-Freebie /vorlagen/broker-vergleich (BT1, 13.11.2026)", () => {
  it("zeigt als Top 3 die ersten drei Depots mit Partnerweg in der Rangfolge des Depot-Vergleichs (VG23; seit 07.12.2026 nach Formel, kein Name fest)", () => {
    // Elias (SEO99-17, 02.12.): „Die Top 3 soll an die neuen Vergleich angeglichen werden. Ja, soll sie.“ S Broker ist im Depot-Vergleich Platz 1.
    // Die Seite liest die Plätze aus derselben Quelle wie der Vergleich; der Test hält die Gleichheit mit der Rangfolge fest.
    expect(rang.length).toBeGreaterThan(0);
    const ersteDrei = rang.filter((t) => !t.kredit && t.anbieter.link).slice(0, 3);
    expect(BROKER_PLAETZE.map((k) => k.id)).toEqual(ersteDrei.map((t) => t.anbieter.id));
    expect(BROKER_PLAETZE.map((k) => k.id)).toEqual(TOP3.map((t) => t.id));
    // Platz 1 ist die Nummer 1 des Depot-Vergleichs nach Formel (S Broker, Beleg Vault data/seo/seo115/rangfolge-vorher-nachher.md).
    expect(rang.filter((t) => t.anbieter.link)[0].anbieter.id).toBe(rang.filter((t) => !t.kredit)[0].anbieter.id);
    expect(BROKER_PLAETZE[0].id).toBe("s-broker-direkt-depot");
  });

  it("jede der drei Karten hat eine eigene Kennung und denselben Partnerweg wie der Depot-Vergleich; Scalable steht nicht darunter", () => {
    expect(new Set(BROKER_PLAETZE.map((k) => k.src)).size).toBe(3);
    expect(BROKER_PLAETZE.map((k) => k.src)).not.toContain(BROKER_SRC.vergleich);
    for (const k of BROKER_PLAETZE) expect(vergleich(k.id).link, k.id).toBe(`/out/${k.out}`);
    expect(BROKER_PLAETZE.map((k) => k.id)).not.toContain("scalable-capital-free-broker");
    expect(DEPOT_VERGLEICH_PFAD).toBe("/vergleich/depot");
  });

  it("alle drei Plätze sind ohne Zinsen ab Start belegt (die Seite sagt: Alle drei zahlen keine Zinsen auf dein Guthaben)", () => {
    for (const k of BROKER_PLAETZE) expect(k.zinsfrei, k.id).toBe(true);
  });

  it("hält Scalable Capital nur als Karte für den Check, nicht auf der Seite (Elias 03.12.2026: „Scalable nicht“)", () => {
    expect(BROKER_KARTEN).toHaveLength(5);
    expect(BROKER_KARTEN.find((k) => k.rolle === "honorable")?.id).toBe("scalable-capital-free-broker");
    const seite = readFileSync("src/pages/vorlagen/BrokerVergleich.tsx", "utf8");
    expect(/Scalable|Honorable/i.test(seite)).toBe(false);
  });

  it("führt jeden Broker über einen aktiven Partnerlink des Vergleichs", () => {
    for (const k of BROKER_KARTEN) {
      expect(findPartnerLink(k.out)?.aktiv, k.out).toBe(true);
      expect(vergleich(k.id).link, k.id).toBe(`/out/${k.out}`);
    }
  });

  it("nimmt jede Zahl aus dem Depot-Vergleich", () => {
    for (const k of BROKER_KARTEN) {
      const w = vergleich(k.id).werte as Record<string, unknown>;
      expect(k.etfs, k.id).toBe(w.halalEtfsFonds);
      expect(k.gold, k.id).toBe(w.halalEdelmetalle);
      expect(k.sukuk, k.id).toBe(w.halalSukuk);
      expect(k.depotgebuehr.replace(/\s/g, ""), k.id).toBe(String(w.depotgebuehr).replace(/\s/g, ""));
      expect(k.zinsfrei, k.id).toBe(w.zinsfreiAbStart === "gut");
    }
  });

  it("belegt Zinsen, ETFs, Gold und Depotgebühr je Broker mit Anbieter-Adresse und Wortlaut", () => {
    for (const k of BROKER_KARTEN)
      for (const feld of ["zinsfreiAbStart", "halalEtfsFonds", "halalEdelmetalle", "halalSukuk"] as const) {
        const b = (roh(k.id).quellen as Record<string, { url: string; stand: string; hinweis: string } | null>)[feld];
        expect(b, `${k.id} ${feld}`).toBeTruthy();
        expect(b!.url, `${k.id} ${feld}`).toMatch(/^https:\/\//);
        expect(b!.stand, `${k.id} ${feld}`).toMatch(/^\d{2}\.\d{2}\.2026$/);
        expect(b!.hinweis.length, `${k.id} ${feld}`).toBeGreaterThan(20);
      }
  });

  it("flatex: Kreditrahmen ist belegt und steht auf der Karte, bei den anderen nicht", () => {
    const fx = BROKER_KARTEN.find((k) => k.id === "flatex-depot")!;
    expect(fx.kreditAutomatisch).toBe(true);
    expect(BROKER_KARTEN.filter((k) => k.kreditAutomatisch).map((k) => k.id)).toEqual(["flatex-depot"]);
    const b = (roh("flatex-depot").quellen as Record<string, { hinweis: string } | null>).kreditAbStart;
    expect(b?.hinweis).toContain("Kreditvergabe: Für Neukunden mit Kontoeröffnung automatisch");
  });

  it("flatex-Sparplan ab 1 € hat einen eigenen Beleg mit Datum", () => {
    expect(BROKER_KARTEN.find((k) => k.id === "flatex-depot")!.sparplanAb.replace(/\s/g, " ")).toBe("1 €");
    expect(FLATEX_SPARPLAN.url).toMatch(/^https:\/\/www\.flatex\.de\//);
    expect(FLATEX_SPARPLAN.stand).toBe("07.11.2026");
    expect(FLATEX_SPARPLAN.wortlaut).toContain("ab 1 €");
  });

  it("zählt jede Stelle mit gültiger Kennung und baut den Link mit ?src", () => {
    for (const s of Object.values(BROKER_SRC)) expect(istGueltigeQuelle(s), s).toBe(true);
    for (const s of Object.values(BROKER_SRC)) expect(s.length, s).toBeLessThanOrEqual(12);
    for (const k of BROKER_KARTEN) expect(brokerLink(k.out, k.src)).toBe(`/out/${k.out}?src=${k.src}`);
  });

  // SEO92: Freebies bei Google aus (Regelbuch seo-und-blog, 31.10.), vorgerendert mit „noindex, follow“.
  it("ist vorgerendert, aber nicht in der Sitemap (noindex, follow)", () => {
    expect(festeRouten.some((r) => r.pfad === "/vorlagen/broker-vergleich")).toBe(false);
    expect(nichtIndexiert).toContain("/vorlagen/broker-vergleich");
    expect(noindexFolgen).toContain("/vorlagen/broker-vergleich");
  });

  it("nennt keine Prämie, keinen 60-Euro-Bonus, kein Amanah und hat keine Gedankenstriche in den Seitentexten", () => {
    for (const f of ["src/pages/vorlagen/BrokerVergleich.tsx"]) {
      const text = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
      expect(/amanah/i.test(text)).toBe(false);
      expect(/[–—]/.test(text)).toBe(false);
      expect(/\b60\s?€|bonus|prämie|exklusiv|beste[nr]? (halal )?broker/i.test(text)).toBe(false);
    }
  });
});
