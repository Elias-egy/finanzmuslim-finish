import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { BROKER_KARTEN, BROKER_SRC, FLATEX_SPARPLAN, brokerLink } from "./brokerFreebie";
import { BROKER_PLAETZE, DEPOT_VERGLEICH_PFAD } from "./brokerSeitePlaetze";
import { TOP3 } from "./depotTop3";
import { depotAnzeige } from "./vergleichAnzeige";
import { DEPOT_FINANZ_MAX, brokerVergleich } from "./brokerVergleich";
import { werteAus } from "@/lib/vergleichAssistent";
import { findPartnerLink } from "./partnerLinks";
import { depotReihe } from "./depotRatgeber";
import { istGueltigeQuelle } from "@/lib/attribution";
import { festeRouten, nichtIndexiert, noindexFolgen } from "./routen";

const vergleich = (id: string) => depotAnzeige.find((a) => a.id === id)!;
const roh = (id: string) => brokerVergleich.find((a) => a.id === id)!;
const rang = werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] }).passt;

describe("Broker-Freebie /vorlagen/broker-vergleich (BT1, 13.11.2026)", () => {
  it("zeigt als Top 3 die ersten drei Depots in der Rangfolge des Depot-Vergleichs, mit oder ohne Partnerweg (VG23; seit 07.12.2026 nach Formel, kein Name fest)", () => {
    // Elias (SEO99-17, 02.12.): „Die Top 3 soll an die neuen Vergleich angeglichen werden. Ja, soll sie.“ S Broker ist im Depot-Vergleich Platz 1.
    // Die Seite liest die Plätze aus derselben Quelle wie der Vergleich; der Test hält die Gleichheit mit der Rangfolge fest.
    expect(rang.length).toBeGreaterThan(0);
    const ersteDrei = rang.filter((t) => !t.kredit).slice(0, 3);
    expect(BROKER_PLAETZE.map((k) => k.id)).toEqual(ersteDrei.map((t) => t.anbieter.id));
    expect(BROKER_PLAETZE.map((k) => k.id)).toEqual(TOP3.map((t) => t.id));
    // Platz 1 ist die Nummer 1 des Depot-Vergleichs nach Formel (S Broker seit Release 2, 08.12.2026: genaue Note 4,65 vor flatex 4,63).
    expect(rang.filter((t) => t.anbieter.link)[0].anbieter.id).toBe(rang.filter((t) => !t.kredit)[0].anbieter.id);
    expect(BROKER_PLAETZE[0].id).toBe("s-broker-direkt-depot");
  });

  it("Regel 20: Die Top 3 hängen nicht am Partnerlink. Mit allen Links, ohne jeden Link und im Ist-Zustand sind es dieselben drei wie die ersten drei der Formel", () => {
    const formel = (liste: typeof depotAnzeige) =>
      werteAus(liste, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] })
        .passt.filter((t) => !t.kredit)
        .slice(0, 3)
        .map((t) => t.anbieter.id);
    const ohneLinks = depotAnzeige.map((a) => ({ ...a, link: undefined })) as typeof depotAnzeige;
    const alleLinks = depotAnzeige.map((a) => ({ ...a, link: `/out/${a.id}` })) as typeof depotAnzeige;
    expect(formel(ohneLinks)).toEqual(formel(depotAnzeige));
    expect(formel(alleLinks)).toEqual(formel(depotAnzeige));
    expect(TOP3.map((t) => t.id)).toEqual(formel(depotAnzeige));
    expect(BROKER_PLAETZE.map((k) => k.id)).toEqual(formel(ohneLinks));
    // Die Nummern „Nr. 1“ bis „Nr. 3“ sind die Plätze im Depot-Vergleich: jede Karte steht dort an genau dieser Stelle der Formel-Reihenfolge, vorn und ohne Lücke.
    const gesamt = rang.filter((t) => !t.kredit).map((t) => t.anbieter.id);
    expect(BROKER_PLAETZE.map((k) => gesamt.indexOf(k.id))).toEqual([0, 1, 2]);
    // Die Zahlen „Nr. 1“ bis „Nr. 3“ auf der Seite, im Blog-Block und im Freebie-Kasten sind die Plätze 1 bis 3 der Liste des Depot-Vergleichs (/vergleich/depot).
    expect(BROKER_PLAETZE.map((k) => depotReihe.findIndex((a) => a.id === k.id) + 1)).toEqual([1, 2, 3]);
    // Ein Depot ohne Partnerlink bekommt einen normalen Link zur Website, nie einen /out/-Weg.
    for (const t of TOP3.filter((x) => !x.partner)) {
      expect(t.link, t.id).toBe(`https://${t.domain}`);
      expect(BROKER_PLAETZE.find((k) => k.id === t.id)!.out, t.id).toBe("");
    }
    for (const t of TOP3.filter((x) => x.partner)) expect(t.link, t.id).toMatch(/^\/out\//);
  });

  it("jede der drei Karten hat eine eigene Kennung und denselben Partnerweg wie der Depot-Vergleich; Scalable steht nicht darunter", () => {
    // Ein Depot ohne eigene Karte (ohne Partnerlink, etwa Trading 212) trägt die Sammel-Kennung; alle mit Karte tragen ihre eigene, verschiedene.
    const mitKarte = BROKER_PLAETZE.filter((k) => BROKER_KARTEN.some((b) => b.id === k.id));
    expect(new Set(mitKarte.map((k) => k.src)).size).toBe(mitKarte.length);
    for (const k of BROKER_PLAETZE) if (!BROKER_KARTEN.some((b) => b.id === k.id)) expect(k.src).toBe(BROKER_SRC.vergleich);
    for (const k of BROKER_PLAETZE) if (BROKER_KARTEN.some((b) => b.id === k.id)) expect(k.src).not.toBe(BROKER_SRC.vergleich);
    for (const k of BROKER_PLAETZE) {
      if (k.out) expect(vergleich(k.id).link, k.id).toBe(`/out/${k.out}`);
      else expect(vergleich(k.id).link, k.id).toBeFalsy();
    }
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

  // VG27 (flatex-Mail 03.12.2026, Elias VG26-02): flatex richtet keinen Kredit mehr automatisch ein.
  it("flatex: kein automatischer Kredit mehr, belegt mit der Mail vom 03.12.2026, keine Karte nennt einen Kredit", () => {
    expect(BROKER_KARTEN.filter((k) => k.kreditAutomatisch).map((k) => k.id)).toEqual([]);
    const b = (roh("flatex-depot").quellen as Record<string, { hinweis: string; stand: string } | null>).kreditAbStart;
    expect(b?.stand).toBe("03.12.2026");
    expect(b?.hinweis).toContain("no longer automatically set up");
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
