import { describe, expect, it } from "vitest";
import { partnerLinks } from "@/data/partnerLinks";
import { START_LINKS } from "@/data/startLinks";
import { startPartner } from "@/data/investmentStart";
import { kurznameZurueckgestellt, idZurueckgestellt } from "./zurueckgestellt";
import { landFreigegeben, landHatFreigegebenes, landVergleich, landSchluessel, hatLandVersion } from "./index";
import { LAND_VERGLEICHE, landVonKurzname } from "./typen";
import { OESTERREICH } from "./oesterreich";
import { SCHWEIZ } from "./schweiz";
import { BEISPIEL_EINTRAG } from "./beispiel";
import { alleRouten, bewusstDraussen, landEntwuerfe, nichtIndexiert } from "@/data/routen";
import { zeilenFuerLand, finanzMaxFuerLand } from "./landTexte";
import { GIRO_FINANZ_MAX } from "@/data/finanzMax";
import { zinsDispoZeile } from "@/components/vergleich/GiroKarten";

const LISTEN = [
  ["at", OESTERREICH],
  ["ch", SCHWEIZ],
] as const;

describe("Länderlisten (DACH1)", () => {
  it("kennt genau die Vergleiche mit Länderversion", () => {
    expect(Object.keys(LAND_VERGLEICHE).sort()).toEqual([
      "/vergleich/depot",
      "/vergleich/edelmetalle",
      "/vergleich/etf-sparplan",
      "/vergleich/girokonto",
      "/vergleich/krypto",
    ]);
    expect(landSchluessel("/at/vergleich/depot")).toBe("depot");
    expect(hatLandVersion("/vergleich/steuersoftware")).toBe(false);
    expect(landVergleich("de", "/vergleich/depot")).toBeNull();
  });

  it("zeigt nur, was fertig ist: Entwurf oder leere Liste ist nie öffentlich", () => {
    for (const [land, daten] of LISTEN) {
      for (const [schluessel, liste] of Object.entries(daten)) {
        const pfad = Object.entries(LAND_VERGLEICHE).find(([, s]) => s === schluessel)![0];
        const fertig = !liste.entwurf && liste.anbieter.length > 0;
        expect(landFreigegeben(land, pfad)).toBe(fertig);
      }
    }
    expect(landFreigegeben("de", "/vergleich/depot")).toBe(true);
  });

  it("jede fertige Liste hat Stand, Quelle, eigene Links und ein Land in jedem Kurznamen", () => {
    for (const [land, daten] of LISTEN) {
      for (const liste of Object.values(daten)) {
        if (liste.entwurf) continue;
        expect(liste.stand, "fertige Liste braucht ein Prüfdatum").toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
        expect(liste.quellenHinweis, "fertige Liste braucht einen Quellenhinweis").toBeTruthy();
        for (const a of liste.anbieter) {
          if (!a.link) continue;
          const kurz = a.link.replace("/out/", "");
          const partner = partnerLinks.find((p) => p.kurzname === kurz);
          expect(partner, `${a.id}: Partnerlink ${kurz} fehlt in partnerLinks.ts`).toBeTruthy();
          expect(landVonKurzname(kurz)).toBe(land);
          expect(partner!.land).toBe(land);
        }
      }
    }
  });

  it("Länder-Partnerlinks tragen ihr Land und deutsche Links tragen keins", () => {
    for (const p of partnerLinks) {
      const land = landVonKurzname(p.kurzname);
      if (land) expect(p.land, `${p.kurzname}`).toBe(land);
      else expect(p.land ?? "de", `${p.kurzname}`).toBe("de");
    }
  });

  it("der Beispiel-Eintrag steht in keiner Liste", () => {
    for (const [, daten] of LISTEN) {
      for (const liste of Object.values(daten)) {
        expect(liste.anbieter.some((a) => a.id === BEISPIEL_EINTRAG.id)).toBe(false);
      }
    }
  });

  it("Sitemap und Index: unfertige Länderseiten sind noindex und nicht in der Sitemap", () => {
    const sitemap = new Set(alleRouten().map((r) => r.pfad));
    const draussen = new Set(bewusstDraussen.map((d) => d.pfad));
    for (const pfad of landEntwuerfe()) {
      expect(sitemap.has(pfad), pfad).toBe(false);
      expect(nichtIndexiert).toContain(pfad);
      expect(draussen.has(pfad), pfad).toBe(true);
    }
    // Länderübersicht erscheint nur mit mindestens einem fertigen Vergleich im Land.
    expect(sitemap.has("/at/vergleiche")).toBe(landHatFreigegebenes("at"));
    expect(sitemap.has("/ch/vergleiche")).toBe(landHatFreigegebenes("ch"));
  });
});

describe("Länderlisten: Belege und Reihenfolge (DACH1, 23.11.2026)", () => {
  const HALAL = ["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit", "echteCoins", "eigeneWallet", "zinsfreiesModell", "halalEtfsFonds", "halalSukuk", "halalEdelmetalle", "royalMint"];

  it("jedes belegte Halal-Feld hat eine Quelle mit Adresse und Zitat, nie grün ohne Beleg", () => {
    for (const [, daten] of LISTEN) {
      for (const liste of Object.values(daten)) {
        for (const a of liste.anbieter) {
          for (const k of HALAL) {
            const w = a.werte[k];
            if (w === null || w === undefined) continue;
            const quelle = a.quellen?.[k];
            expect(quelle?.url, `${a.id} ${k}`).toMatch(/^https:\/\//);
            expect(quelle?.hinweis?.length ?? 0, `${a.id} ${k}`).toBeGreaterThan(20);
          }
        }
      }
    }
  });

  it("keine deutschen Steuerversprechen und keine Gedankenstriche in sichtbaren Werten", () => {
    for (const [, daten] of LISTEN) {
      for (const liste of Object.values(daten)) {
        const texte = [...(liste.einleitung ?? []), liste.quellenHinweis ?? "", ...liste.anbieter.flatMap((a) => Object.values(a.werte).filter((w): w is string => typeof w === "string"))];
        for (const t of texte) {
          expect(t, t).not.toMatch(/steuerfrei|Abgeltungs/i);
          expect(t, t).not.toMatch(/[–—]/);
        }
      }
    }
  });

  it("die feste Reihenfolge nennt jeden Anbieter genau einmal", () => {
    for (const [, daten] of LISTEN) {
      for (const liste of Object.values(daten)) {
        if (liste.entwurf) continue;
        expect([...(liste.reihenfolge ?? [])].sort()).toEqual(liste.anbieter.map((a) => a.id).sort());
      }
    }
  });
});

describe("Länderlisten: nur im Land zugelassene Papiere zählen (DACH1, Korrektur 23.11.2026)", () => {
  it("„x von y“ nennt als y genau die Zahl zugelassener Papiere des Landes", () => {
    for (const [, daten] of LISTEN) {
      for (const liste of Object.values(daten)) {
        if (liste.entwurf || !liste.anteilN) continue;
        for (const a of liste.anbieter) {
          for (const [k, n] of Object.entries(liste.anteilN)) {
            const w = a.werte[k];
            if (typeof w !== "string") continue;
            // Nie „mind.“ auf der Seite (Regelbuch Nie), offene Papiere heißen „x von y bestätigt“ (Prüfung S-5).
            expect(w, `${a.id} ${k}`).toMatch(new RegExp(`^\\d+ von ${n}( bestätigt)?$`));
          }
        }
      }
    }
  });

  it("Österreich nennt nie USA- oder EM-Islamic oder HSBC als kaufbar", () => {
    for (const liste of Object.values(OESTERREICH)) {
      for (const a of liste.anbieter) {
        for (const k of ["halalEtfsFonds", "halalSukuk", "halalEdelmetalle"]) {
          const h = a.quellen?.[k]?.hinweis ?? "";
          const kaufbar = h.split("Nicht zugelassen")[0];
          expect(kaufbar, `${a.id} ${k}`).not.toMatch(/USA Islamic|Emerging Markets Islamic|HSBC/);
        }
      }
    }
  });
});

/* LG3c (Elias 21.12.2026, raw/2026-12-21-elias-lg3-02 im Vault): In der Schweiz steht niemand mit einer offenen wichtigen Angabe. */
describe("Schweiz: keine offene wichtige Angabe (LG3c)", () => {
  it("jede Halal-Angabe und die Kontoführung sind belegt", () => {
    const wichtig = {
      "/vergleich/depot": ["zinsfreiAbStart", "kreditAbStart", "halalEtfsFonds", "halalSukuk", "halalEdelmetalle"],
      "/vergleich/girokonto": ["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit", "kontofuehrung"],
    };
    for (const [pfad, felder] of Object.entries(wichtig))
      for (const a of landVergleich("ch", pfad)!.anbieter)
        for (const f of felder) {
          // LG3 CH (25.12.2026): Bank WIR ist nur ab 1.500 CHF Eingang gratis, den Preis bei 1.000 CHF nennt die Bank nicht. Offen mit Grund in der Quelle, darum grau.
          if (a.id === "bank-wir-privatkonto-top-ch" && f === "kontofuehrung") {
            expect(a.quellen?.kontofuehrung?.hinweis).toMatch(/1\.000 CHF/);
            continue;
          }
          expect(a.werte[f] ?? null, `${a.id} ${f}`).not.toBeNull();
        }
    expect(landVergleich("ch", "/vergleich/depot")!.anbieter.map((a) => a.id).sort()).toEqual(["degiro-depot-ch", "flatex-depot-ch"]); // LG3d 22.12.: Interactive Brokers zurückgestellt (Elias: kein niedriger Stern wegen fehlender Infos)
  });
});

/* VG16 (30.11.2026): vier Girokonten Österreich, fünfzehn Privatkonten und sechs Depots Schweiz aus den geprüften Helferdaten. */
describe("Länderlisten VG16: neue Girokonten und Schweizer Depots", () => {
  const NEU_AT = ["dadat-girokonto-at", "bank-austria-online-konto-at", "raiffeisen-girokonto-smart-at", "bank-direkt-gehaltskonto-at"];
  const NEU_CH_GIRO = [
    "yuh-konto-ch", "postfinance-privatkonto-ch", "raiffeisen-privatkonto-ch", "zkb-privatkonto-ch", "bekb-privatkonto-ch", "lukb-privatkonto-ch",
    "sgkb-privatkonto-ch", "bcv-privatkonto-ch", "valiant-privatkonto-ch", "bkb-privatkonto-ch", "blkb-privatkonto-ch", "shkb-privatkonto-ch",
    "abs-privatkonto-ch", "bps-suisse-privatkonto-ch", "appkb-privatkonto-ch",
  ];
  const NEU_CH_DEPOT = ["neon-invest-depot-ch", "yuh-depot-ch", "postfinance-etrading-depot-ch", "migros-bank-depot-ch", "degiro-depot-ch", "zkb-depot-ch"];
  const NEUE = [
    ...NEU_AT.map((id) => OESTERREICH.girokonto.anbieter.find((a) => a.id === id)),
    ...NEU_CH_GIRO.map((id) => SCHWEIZ.girokonto.anbieter.find((a) => a.id === id)),
    ...NEU_CH_DEPOT.map((id) => SCHWEIZ.depot.anbieter.find((a) => a.id === id)),
  ];

  it("zählt Einträge; Schweiz: seit VW6 (Elias 16.12.2026) Girokonto und Depot öffentlich, der Rest Entwurf", () => {
    // VG21-03 (02.12.2026): 15 neue Konten (7 österreichische Banken, bunq, Revolut, Vivid), ohne Link.
    expect(OESTERREICH.girokonto.anbieter).toHaveLength(25);
    expect(OESTERREICH.girokonto.entwurf).toBe(false);
    expect(SCHWEIZ.girokonto.anbieter).toHaveLength(46);
    expect(SCHWEIZ.depot.anbieter).toHaveLength(10); // LG3d: Interactive Brokers neu
    expect(SCHWEIZ.edelmetalle.anbieter).toHaveLength(2);
    expect(SCHWEIZ.edelmetalle.entwurf).toBe(true);
    expect(SCHWEIZ.krypto.anbieter).toHaveLength(0);
    expect(SCHWEIZ["etf-sparplan"].anbieter).toHaveLength(0);
    expect(SCHWEIZ.girokonto.entwurf, "VW6: Schweiz online (Elias 16.12.2026)").toBe(false);
    expect(landHatFreigegebenes("ch")).toBe(true);
    expect(SCHWEIZ.depot.entwurf).toBe(false);
    expect(OESTERREICH.girokonto.stand).toBe("06.12.2026");
    // VW6-05 (16.12.2026): Schweizer Girokonto um zehn Banken ergänzt, Stand 16.12.
    expect(SCHWEIZ.girokonto.stand).toBe("17.12.2026");
    expect(SCHWEIZ.depot.stand).toBe("21.12.2026");
    expect(SCHWEIZ.depot.anbieter.some((a) => a.id === "revolut-depot-ch"), "Revolut Depot CH: fast nichts belegt, nicht eingebaut").toBe(false);
  });

  it("die feste Reihenfolge nennt jeden Anbieter genau einmal, auch im Entwurf", () => {
    for (const l of [OESTERREICH.girokonto, SCHWEIZ.girokonto, SCHWEIZ.depot]) {
      expect([...(l.reihenfolge ?? [])].sort()).toEqual(l.anbieter.map((a) => a.id).sort());
    }
    // VG17: Reihenfolge = Ergebnis von rangfolge() (Stufe, Note), Beweis im Test „Schweiz: feste Reihenfolge“ in landRangfolge.test.ts.
    // VG27-01 (06.12.2026): „Überzug“ zählt nur grün, wenn die Bank belegt, dass das Konto nicht ins Minus gehen kann; N26 und UBS sind gelb, neon führt.
    // VW6F (17.12.2026): Yuh belegt schriftlich „Guthaben werden nicht verzinst.“ und führt nach Note (data/vergleiche-ausbau/vw6f/yuh-antwort-zins.md im Vault).
    expect(SCHWEIZ.girokonto.reihenfolge!.slice(0, 5)).toEqual(["yuh-konto-ch", "neon-free-ch", "n26-standard-ch", "ubs-privatkonto-easy-ch", "zkb-privatkonto-ch"]);
    // Ganz unten die drei roten (Zins läuft automatisch).
    expect(SCHWEIZ.girokonto.reihenfolge!.slice(-3)).toEqual(["zak-privatkonto-ch", "cic-privatkonto-ch", "bank-linth-privatkonto-ch"]);
    // LG3d (22.12.2026): flatex mit dem Stand des deutschen Vergleichs (10 von 10, Sukuk), ZKB und Interactive Brokers im Eintrag, aber zurückgestellt: Reihenfolge der Formel über alle Einträge.
    expect(SCHWEIZ.depot.reihenfolge).toEqual([
      "trading-212-depot-ch", "flatex-depot-ch", "degiro-depot-ch", "zkb-depot-ch", "interactive-brokers-depot-ch", "yuh-depot-ch", "neon-invest-depot-ch",
      "swissquote-depot-ch", "postfinance-etrading-depot-ch", "migros-bank-depot-ch",
    ]);
    // VG16 (30.11.2026, Rangfolge): Die Reihenfolge folgt der Note, die vier neuen Konten stehen darin, nicht mehr am Ende.
    for (const id of NEU_AT) expect(OESTERREICH.girokonto.reihenfolge, id).toContain(id);
    // VG21-03: Die Reihenfolge folgt der angezeigten Note (nach dem Füllen aller Notenzeilen), Vivid Standard (2,0) steht am Ende, DADAT (2,2) davor.
    expect(OESTERREICH.girokonto.reihenfolge!.at(-1)).toBe("vivid-standard-at");
    expect(OESTERREICH.girokonto.reihenfolge!.at(-2)).toBe("dadat-girokonto-at");
  });

  it("neue Einträge: kein Link, keine Hilfsfelder, keine ausgeblendeten Zeilen, Abheben nie 5 ohne Beleg einer Höchstzahl", () => {
    for (const a of NEUE) {
      expect(a, "Eintrag fehlt").toBeTruthy();
      expect(a!.link, `${a!.id} Link`).toBeUndefined();
      expect(Object.keys(a!).filter((k) => k.startsWith("_")), a!.id).toEqual([]);
      expect(a!.werte, a!.id).not.toHaveProperty("kontowechsel");
      expect(a!.werte, a!.id).not.toHaveProperty("ident");
      // LG3 (24.12.2026): volle Punkte beim Abheben nur mit Beleg der Bank zum Abheben (Preisliste, gelesen 24.12.).
      if (a!.finanzPunkte?.abheben === 5) expect(a!.quellen?.abhebungen?.url, `${a!.id} abheben ohne Beleg`).toMatch(/^https:\/\//);
    }
  });

  it("jede Ampel der neuen Girokonten hat Adresse und Zitat; offen bleibt null", () => {
    for (const a of NEUE.filter((x) => x && "keinDispoAbStart" in x.werte)) {
      for (const k of ["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit"]) {
        const w = a!.werte[k];
        if (w === null || w === undefined) continue;
        expect(a!.quellen?.[k]?.url, `${a!.id} ${k}`).toMatch(/^https:\/\//);
        expect(a!.quellen?.[k]?.hinweis?.length ?? 0, `${a!.id} ${k}`).toBeGreaterThan(20);
      }
    }
  });

  it("VG21-03: bei den 15 neuen Konten ist jede Notenzeile belegt gesetzt (Wert 0 nur mit Quelle oder Grund), nicht aus Nichtwissen leer", () => {
    const NEU15 = [
      "hypo-tirol-konto-pur-at", "bank-burgenland-active-at", "vkb-kontopaket-smart-at", "hypo-ooe-konto-smart-at", "btv-btvkonto-at", "schelhammer-kontopaket-basis-at",
      "rlb-kaernten-smart-konto-at", "bunq-free-at", "bunq-core-at", "bunq-pro-at", "bunq-elite-at", "vivid-standard-at", "vivid-plus-at", "vivid-prime-at", "revolut-standard-at",
    ];
    // Wert- und Quellenschlüssel, die eine Notenzeile tragen (Punkte-Schlüssel siehe GIRO_FINANZ_MAX).
    const QUELLE_JE_PUNKT: Record<string, string[]> = {
      abheben: ["abhebungen"], einzahlen: ["bargeldEinzahlen"], mobilesBezahlen: ["applePay"], sepa: ["sepaKostenlos"], support: ["kundenservice"], app: ["appIos"],
      ausland: ["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"],
    };
    const max = finanzMaxFuerLand(GIRO_FINANZ_MAX, "at");
    for (const id of NEU15) {
      const a = OESTERREICH.girokonto.anbieter.find((x) => x.id === id)!;
      for (const k of Object.keys(max)) expect(a.finanzPunkte, `${id} ${k}`).toHaveProperty(k);
      for (const [punkt, schluessel] of Object.entries(QUELLE_JE_PUNKT)) {
        // Punkte über 0 brauchen eine Quelle mit Adresse und Zitat.
        if ((a.finanzPunkte![punkt] ?? 0) > 0) {
          const beleg = schluessel.some((k) => a.quellen?.[k]?.url?.startsWith("https://") && (a.quellen[k].hinweis?.length ?? 0) > 20);
          expect(beleg, `${id} ${punkt} hat Punkte ohne Quelle`).toBe(true);
        }
      }
      for (const k of ["abhebungen", "bargeldEinzahlen", "sepaKostenlos", "kundenservice", "appIos", "applePay", "auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"]) {
        if (a.werte[k] === undefined) throw new Error(`${id}: Schlüssel ${k} fehlt (null setzen, wenn offen)`);
        if (a.werte[k] !== null) expect(a.quellen?.[k]?.stand, `${id} ${k}`).toBe("02.12.2026");
      }
    }
    // RLB Kärnten: Zins aus dem eigenen Preisblatt der Bank, nicht nur vom Bankenrechner.
    const rlb = OESTERREICH.girokonto.anbieter.find((x) => x.id === "rlb-kaernten-smart-konto-at")!;
    expect(rlb.werte.zinsfreiAbStart).toBe("gut");
    expect(rlb.quellen!.zinsfreiAbStart.hinweis).toMatch(/Preisblatt .Smart Gehaltekonto./);
  });

  it("Einzelfälle: DADAT Girokonto Überziehung offen, ABS SEPA nicht kostenlos, DEGIRO zählt wie flatex", () => {
    const dadat = OESTERREICH.girokonto.anbieter.find((a) => a.id === "dadat-girokonto-at")!;
    expect(dadat.werte.keinDispoAbStart).toBeNull();
    expect(dadat.werte.zinsfreiAbStart).toBe("gut");
    expect(dadat.quellen?.keinDispoAbStart?.hinweis).toMatch(/6,8%/);
    expect(dadat.quellen?.keinDispoAbStart?.hinweis).toMatch(/Verrechnungskonto des Depots/);
    const abs = SCHWEIZ.girokonto.anbieter.find((a) => a.id === "abs-privatkonto-ch")!;
    // LG3 CH (25.12.2026): in der Schweiz zählt die Inlandzahlung in CHF als Überweisung, bei der ABS kostenlos.
    expect(abs.werte.sepaKostenlos).toBe(true);
    expect(abs.finanzPunkte?.sepa).toBe(4);
    const degiro = SCHWEIZ.depot.anbieter.find((a) => a.id === "degiro-depot-ch")!;
    // VG17: HSBC USA Islamic ist laut HSBC-Factsheet in der Schweiz zum Vertrieb zugelassen, DEGIRO führt sechs von zehn.
    // VG27-01 (06.12.2026): DEGIRO bestätigt schriftlich (02.12.2026) drei weitere für Schweizer Konten, Royal Mint nicht.
    expect(degiro.werte.halalEtfsFonds).toBe("9 von 10 bestätigt");
    expect(degiro.halalAnlagenPunkte?.halalEtfsFonds).toBe(9);
    expect(degiro.werte.halalEdelmetalle).toBe("0 von 1");
    expect(degiro.quellen?.halalEdelmetalle?.hinweis).toMatch(/not available for Swiss DEGIRO accounts/);
    expect(degiro.quellen?.kreditAbStart?.hinweis).toMatch(/Basic/);
  });
});

/* LG3d (21.12.2026, Elias: „Das ist kein anständiger Vergleich“, aufstocken, aber nur mit Belegen): Schweizer Depot nach dem belegten Stand. */
describe("Schweiz LG3d: Depot aufgestockt, nur mit belegtem Stand", () => {
  const depot = (id: string) => SCHWEIZ.depot.anbieter.find((a) => a.id === id)!;
  const PFLICHT = ["zinsfreiAbStart", "kreditAbStart", "halalEtfsFonds", "halalSukuk", "halalEdelmetalle"];

  it("flatex trägt den Stand des deutschen Vergleichs (dasselbe Depot): zehn von zehn ETFs und Sukuk, Royal Mint Gold von der flatex-Seite (Elias 22.12.2026: kein niedriger Stern wegen fehlender Infos)", () => {
    const f = depot("flatex-depot-ch");
    expect(f.werte.halalEtfsFonds).toBe("10 von 10");
    expect(f.halalAnlagenPunkte?.halalEtfsFonds).toBe(10);
    expect(f.werte.halalSukuk).toBe("1 von 1");
    expect(f.halalAnlagenPunkte?.halalSukuk).toBe(1);
    expect(f.werte.halalEdelmetalle).toBe("1 von 1");
    expect(f.quellen?.halalEdelmetalle?.url).toBe("https://www.flatex.de/produkte-handel/produkte/edelmetalle/");
    expect(f.quellen?.halalEdelmetalle?.stand).toBe("21.12.2026");
    expect(f.quellen?.halalEtfsFonds?.hinweis).toMatch(/alle zehn Halal-ETFs der Liste kaufbar/);
  });

  it("Interactive Brokers: alle fünf wichtigen Angaben mit Adresse, Zitat und Datum 21.12.2026; Zins gelb (per Ticket abschaltbar), Kredit grün (Cash-Konto)", () => {
    const i = depot("interactive-brokers-depot-ch");
    expect(i.werte.zinsfreiAbStart).toBe("teils");
    expect(i.werte.kreditAbStart).toBe("gut");
    expect(i.werte.halalEtfsFonds).toBe("10 von 10");
    expect(i.werte.halalSukuk).toBe("1 von 1");
    expect(i.werte.halalEdelmetalle).toBe("1 von 1");
    for (const f of PFLICHT) {
      expect(i.quellen?.[f]?.url, f).toMatch(/^https:\/\/www\.interactivebrokers\./);
      expect(i.quellen?.[f]?.stand, f).toBe("21.12.2026");
      expect(i.quellen?.[f]?.hinweis ?? "", f).toMatch(/[„"]/);
    }
    expect(i.quellen?.zinsfreiAbStart?.hinweis).toMatch(/disable interest earnings/);
    expect(i.quellen?.zinsfreiAbStart?.hinweis).toMatch(/CHF „0 ≤ 100,000 0%“/);
    expect(i.quellen?.kreditAbStart?.hinweis).toMatch(/a cash account cannot borrow money/);
    expect(i.quellen?.halalEtfsFonds?.hinweis).toMatch(/alle zehn Halal-ETFs/);
    for (const isin of ["IE00B27YCN58", "IE00B296QM64", "IE00B27YCP72", "IE000X9FTI22", "IE000LFC57H7", "IE000UOXRAM8", "IE00BMYMHS24", "IE000I5NV504", "IE000AGFZM58", "IE0009BC6K22"]) {
      expect(i.quellen?.halalEtfsFonds?.hinweis, isin).toContain(isin);
    }
    expect(i.quellen?.halalSukuk?.hinweis).toContain("IE000929U2U9");
    expect(i.quellen?.halalEdelmetalle?.hinweis).toMatch(/Kaufbar: Royal Mint/);
    expect(i.link).toBeUndefined();
    expect(idZurueckgestellt("interactive-brokers-depot-ch")).toBe(true);
  });

  it("Zürcher Kantonalbank: Halal-Angaben belegt, aber der Kredit ab Start fehlt, darum zurückgestellt und nicht in der Liste", () => {
    const z = depot("zkb-depot-ch");
    expect(z.werte.halalEtfsFonds).toBe("10 von 10");
    expect(z.werte.halalSukuk).toBe("1 von 1");
    expect(z.werte.halalEdelmetalle).toBe("1 von 1");
    expect(z.werte.kreditAbStart ?? null).toBeNull();
    expect(idZurueckgestellt("zkb-depot-ch")).toBe(true);
    expect(landVergleich("ch", "/vergleich/depot")!.anbieter.some((a) => a.id === "zkb-depot-ch")).toBe(false);
  });

  it("die Liste: flatex und DEGIRO; jeder hat alle fünf wichtigen Angaben, die Zählung zeigt nichts Unbelegtes als nicht kaufbar", () => {
    const l = landVergleich("ch", "/vergleich/depot")!;
    expect(l.stand).toBe("21.12.2026");
    expect(l.anzeige?.halalSukuk?.["0 von 1"]).toBe("nicht belegt");
    for (const a of l.anbieter) for (const f of PFLICHT) expect(a.werte[f] ?? null, `${a.id} ${f}`).not.toBeNull();
  });
});

/* VG17 (30.11.2026): Schweiz, Reihenfolge und Beschlüsse von Elias vom 30.11.2026. */
describe("Schweiz VG17: Beschlüsse und Belege", () => {
  const alle = () => [SCHWEIZ.depot, SCHWEIZ.girokonto, SCHWEIZ.edelmetalle].flatMap((l) => l.anbieter);

  it("kein Cornèrtrader, kein Anbieter mit CFD; Bank Linth, Bank CIC und Zak stehen rot und sichtbar (Elias VG27-01, 06.12.2026)", () => {
    for (const a of alle()) {
      expect(a.id, a.id).not.toMatch(/cornertrader|etoro|xtb/);
      // Rot ist nur, wer automatisch verzinst: genau diese drei.
      const rot = /^(bank-linth|cic|zak)-/.test(a.id);
      expect(a.werte.zinsfreiAbStart === "schlecht", a.id).toBe(rot);
    }
    for (const id of ["bank-linth-privatkonto-ch", "cic-privatkonto-ch", "zak-privatkonto-ch"]) {
      const a = SCHWEIZ.girokonto.anbieter.find((x) => x.id === id)!;
      expect(a, id).toBeTruthy();
      expect(a.quellen?.zinsfreiAbStart?.url, id).toMatch(/^https:\/\//);
      expect(a.quellen?.zinsfreiAbStart?.hinweis, id).toMatch(/[„"]/);
      // LG3c (Elias 21.12.2026: „Die können alle raus“): Offenes steht nicht mehr in der Liste, die Daten bleiben.
      expect(landVergleich("ch", "/vergleich/girokonto")!.anbieter.some((x) => x.id === id), `${id} steht nicht in der Liste`).toBe(false);
    }
    expect(idZurueckgestellt("cornertrader-depot-ch")).toBe(true);
  });

  it("A1: UBS und Migros Bank zählen mit 0,000 % als ohne Zinsen, Elias' Wort steht im Beleg", () => {
    for (const id of ["ubs-privatkonto-easy-ch", "migros-bank-privatkonto-ch"]) {
      const a = SCHWEIZ.girokonto.anbieter.find((x) => x.id === id)!;
      expect(a.werte.zinsfreiAbStart, id).toBe("gut");
      expect(a.quellen?.zinsfreiAbStart?.hinweis, id).toContain("Elias 06.12.2026 (VG27-01): 0,000 % zählt als ohne Zinsen.");
    }
  });

  it("Trade Republic steht nicht in der Schweizer Liste, solange der Beleg zum Wohnsitz Schweiz fehlt", () => {
    for (const a of alle()) expect(a.id, a.id).not.toMatch(/trade-republic/);
  });

  it("kein Text spricht von Tabellenwert, Vorbehalt oder Widerspruch (nur das Endergebnis)", () => {
    for (const l of [SCHWEIZ.depot, SCHWEIZ.girokonto, SCHWEIZ.edelmetalle]) {
      const text = JSON.stringify([l.quellenHinweis, l.einleitung, l.kriterien, l.anbieter.map((a) => a.quellen)]);
      expect(text).not.toMatch(/Tabellenwert|Vorbehalt|Widerspruch|widerspricht|keine Zulassung|Länderwiderspruch|kein Schweizer Vertreter|weder Vertreter/);
    }
  });

  it("Trading 212 steht im Depot: Zins nur nach Aktivierung, Schweiz in der Länderliste des Anbieters", () => {
    const t = SCHWEIZ.depot.anbieter.find((a) => a.id === "trading-212-depot-ch")!;
    expect(t.werte.zinsfreiAbStart).toBe("gut");
    expect(t.quellen?.zinsfreiAbStart?.hinweis).toMatch(/Enable/);
    expect(t.quellen?.zinsfreiAbStart?.hinweis).toMatch(/Switzerland/);
    expect(t.link).toBeUndefined();
  });

  it("gezählt werden zehn Halal-ETFs (auch HSBC USA, Factsheet Art. 120 KAG), ein Sukuk, Royal Mint mit Beleg", () => {
    for (const l of [SCHWEIZ.depot, SCHWEIZ.edelmetalle]) {
      expect(l.anteilN).toEqual({ halalEtfsFonds: 10, halalSukuk: 1, halalEdelmetalle: 1 });
    }
    for (const a of SCHWEIZ.edelmetalle.anbieter) {
      expect(a.werte.halalEdelmetalle, a.id).toBe("1 von 1");
      expect(a.werte.royalMint, a.id).toBe("ja");
      expect(a.quellen?.halalEdelmetalle?.hinweis, a.id).toMatch(/HANetf nennt die Schweiz/);
      expect(a.quellen?.halalEdelmetalle?.hinweis, a.id).toMatch(/Trading 212|Flatex/);
    }
    // Royal Mint im Depot nur dort „1 von 1“, wo ein Kaufbeleg steht.
    for (const a of SCHWEIZ.depot.anbieter) {
      if (a.werte.halalEdelmetalle === "1 von 1") expect(a.quellen?.halalEdelmetalle?.hinweis, a.id).toMatch(/Kaufbar: Royal Mint/);
    }
  });

  it("Saxo steht nicht im Depot: Saxo nennt den CHF-Zins nicht", () => {
    expect(SCHWEIZ.depot.anbieter.some((a) => a.id === "saxo-depot-ch")).toBe(false);
  });

  it("ein Überzug-Maßstab (LG3e, wie DE und AT: Elias VG20-01 und DR33-02): ohne Rahmen ab Start grün, auch mit Sollzins für ungeplantes Minus, sonst offen", () => {
    const w = (id: string) => SCHWEIZ.girokonto.anbieter.find((a) => a.id === id)!;
    for (const id of ["neon-free-ch", "yuh-konto-ch", "postfinance-privatkonto-ch", "shkb-privatkonto-ch", "abs-privatkonto-ch", "appkb-privatkonto-ch", "n26-standard-ch", "ubs-privatkonto-easy-ch", "zkb-privatkonto-ch", "migros-bank-privatkonto-ch", "sgkb-privatkonto-ch", "akb-privatkonto-ch"]) expect(w(id).werte.keinDispoAbStart, id).toBe("gut");
    for (const a of SCHWEIZ.girokonto.anbieter) expect(a.werte.keinDispoAbStart, a.id).not.toBe("teils");
    // LG3 CH (25.12.2026): Avera belegt („Kontoüberziehung: Nicht vorgesehen“), BCN bleibt ohne Beleg offen.
    expect(w("bank-avera-privatkonto-ch").werte.keinDispoAbStart).toBe("gut");
    expect(w("bcn-compte-prive-ch").werte.keinDispoAbStart).toBeNull();
    // Jede gesetzte Ampel hat Adresse und Zitat.
    for (const a of SCHWEIZ.girokonto.anbieter) {
      if (a.werte.keinDispoAbStart == null) continue;
      expect(a.quellen?.keinDispoAbStart?.url, a.id).toMatch(/^https:\/\//);
      expect(a.quellen?.keinDispoAbStart?.hinweis ?? "", a.id).toMatch(/[„"]/);
    }
  });

  it("ZKB: Preise aus der Preisübersicht ab 16.11.2026", () => {
    const z = SCHWEIZ.girokonto.anbieter.find((a) => a.id === "zkb-privatkonto-ch")!;
    expect(z.werte.sepaKostenlos).toBe(true);
    expect(z.quellen?.debitkarte?.url).toMatch(/preisuebersicht-konditionen-privatkunden\.pdf$/);
    expect(z.quellen?.debitkarte?.hinweis).toMatch(/16\.11\.2026/);
  });
});

/* VG17 (30.11.2026): Links der am 30.11.2026 bei financeAds angenommenen Programme (flatex AT 335, BAWAG 500, easybank 338). */
describe("Österreich VG17: neue Partnerlinks", () => {
  const eintrag = (liste: typeof OESTERREICH.depot, id: string) => liste.anbieter.find((a) => a.id === id)!;

  it("flatex Depot und Gold tragen den Textlink 12949 über /out/flatex-at, nie den deutschen", () => {
    expect(eintrag(OESTERREICH.depot, "flatex-depot-at").link).toBe("/out/flatex-at");
    expect(eintrag(OESTERREICH.edelmetalle, "flatex-depot-gold-at").link).toBe("/out/flatex-at");
    expect(START_LINKS["flatex-at"]).toBe("https://www.financeads.net/tc.php?t=87591C33512949T");
    expect(START_LINKS["flatex-at"]).not.toBe(START_LINKS["flatex"]);
    expect(partnerLinks.find((p) => p.kurzname === "flatex-at")).toMatchObject({ aktiv: true, land: "at" });
    // flatex steht nicht im Sparplan und nicht im Krypto Österreichs: dort gibt es keinen Eintrag und keinen Link.
    expect(OESTERREICH["etf-sparplan"].anbieter.some((a) => /flatex/.test(a.id))).toBe(false);
    expect(OESTERREICH.krypto.anbieter.some((a) => /flatex/.test(a.id))).toBe(false);
  });

  it("flatex-Pflichthinweise stehen an jeder Depotgebühr 0 € und jedem Sparplan 0 € der Österreich-Einträge und auf der Startseite", () => {
    for (const [liste, id] of [[OESTERREICH.depot, "flatex-depot-at"], [OESTERREICH.edelmetalle, "flatex-depot-gold-at"]] as const) {
      const w = eintrag(liste, id).werte;
      expect(w.depotgebuehr, id).toMatch(/exkl\. Verwahrgebühr für Xetra-Gold, ADRs, GDRs/);
      expect(w.etfSparplanKosten, id).toMatch(/zzgl\. marktüblicher Spreads, Zuwendungen und Produktkosten/);
    }
    const s = startPartner.find((p) => p.kurzname === "flatex-at")!;
    expect(s.pflichthinweis).toBe("Investieren birgt Verlustrisiken.");
    expect(JSON.stringify(s.fakten)).toMatch(/exkl\. Verwahrgebühr für Xetra-Gold, ADRs, GDRs/);
    expect(JSON.stringify(s.fakten)).toMatch(/zzgl\. marktüblicher Spreads, Zuwendungen und Produktkosten/);
    expect(JSON.stringify(s)).not.toMatch(/CFD|Forex|Gutschein/i);
  });

  it("BAWAG KontoBox Small und easybank easy gratis tragen ihren Link, easybank Depot bleibt ohne (Halal-Angaben offen)", () => {
    expect(eintrag(OESTERREICH.girokonto, "bawag-kontobox-small-at").link).toBe("/out/bawag-kontobox-small-at");
    expect(START_LINKS["bawag-kontobox-small-at"]).toBe("https://www.financeads.net/tc.php?t=87591C500114260T");
    expect(eintrag(OESTERREICH.girokonto, "easybank-easy-gratis-at").link).toBe("/out/easybank-girokonto-at");
    expect(kurznameZurueckgestellt("easybank-girokonto-at")).toBe(false);
    expect(eintrag(OESTERREICH.depot, "easybank-depot-at").link).toBeUndefined();
    expect(kurznameZurueckgestellt("easybank-depot-at")).toBe(true);
  });

  it("Scalable Österreich läuft seit VW5 über cpid 6, Smartbroker+ seit LG3b (Programm 2968, Gebiet DE und AT), Vivid Business läuft seit VG20 über financeAds 3448 (Textlink 120568 unter dem Kurznamen vivid-business), der Eintrag vivid-business-financeads bleibt inaktive Notiz", () => {
    expect(kurznameZurueckgestellt("scalable-at")).toBe(false);
    expect(START_LINKS["scalable-at"]).toContain("cpid=6");
    expect(kurznameZurueckgestellt("smartbroker-at")).toBe(false);
    expect(partnerLinks.find((p) => p.kurzname === "smartbroker-at")).toMatchObject({ aktiv: true, land: "at" });
    for (const [liste, id] of [[OESTERREICH.depot, "smartbroker-plus-depot-at"], [OESTERREICH.edelmetalle, "smartbroker-plus-depot-gold-at"], [OESTERREICH["etf-sparplan"], "smartbroker-plus-sparplan-at"]] as const) {
      expect(eintrag(liste, id).link, id).toBe("/out/smartbroker-at");
    }
    expect(partnerLinks.find((p) => p.kurzname === "scalable-at")?.aktiv).toBe(true);
    const v = partnerLinks.find((p) => p.kurzname === "vivid-business-financeads");
    expect(v?.aktiv).toBe(false);
    expect(partnerLinks.find((p) => p.kurzname === "vivid-business")?.aktiv).toBe(true);
    expect(Object.keys(START_LINKS)).not.toContain("vivid-business-financeads");
    expect(START_LINKS["vivid-business"]).toBe("https://www.financeads.net/tc.php?t=87591C3448120568T");
  });
});

describe("Österreich nach VG20 (Elias 01.12.2026)", () => {
  const at = (liste: typeof OESTERREICH.depot, id: string) => liste.anbieter.find((a) => a.id === id)!;

  it("flatex Österreich zählt wie Deutschland: 6 von 6, 1 von 1, 8 von 8, mit Punkten", () => {
    for (const [liste, id] of [[OESTERREICH.depot, "flatex-depot-at"], [OESTERREICH.edelmetalle, "flatex-depot-gold-at"]] as const) {
      const a = at(liste, id);
      expect(a.werte.halalEtfsFonds).toBe("6 von 6");
      expect(a.werte.halalSukuk).toBe("1 von 1");
      expect(a.werte.halalEdelmetalle).toBe("8 von 8");
      // vier ETFs zählen 1, die beiden Fonds mit Ausgabeaufschlag halb: 5; Sukuk 1; Edelmetalle 8
      expect(a.halalAnlagenPunkte).toEqual({ halalEtfsFonds: 5, halalSukuk: 1, halalEdelmetalle: 8 });
      expect(a.quellen!.halalEdelmetalle.url).toBe("https://www.flatex.at/produkte-handel/produkte/edelmetalle/");
      expect(a.quellen!.halalEdelmetalle.stand).toBe("01.12.2026");
      expect(a.quellen!.halalSukuk.hinweis).toContain("Elias wertet sie wie Deutschland (01.12.2026)");
      expect(a.quellen!.halalEtfsFonds.hinweis).toContain("07.10.2026");
    }
  });

  it("Bitpanda: iShares USD Sukuk zählt nicht (0 von 1), solange kein Beleg von Bitpanda vorliegt", () => {
    for (const [liste, id] of [[OESTERREICH.depot, "bitpanda-depot-at"], [OESTERREICH.edelmetalle, "bitpanda-depot-gold-at"], [OESTERREICH["etf-sparplan"], "bitpanda-sparplan-at"]] as const) {
      const a = at(liste, id);
      expect(a.werte.halalSukuk, id).toBe("0 von 1");
      expect(a.halalAnlagenPunkte?.halalSukuk, id).toBe(0);
      expect(a.quellen!.halalSukuk.hinweis, id).toContain("Finanzfluss");
    }
  });

  it("Girokonto (LG3e, Elias VG20-01 und DR33-02): ohne Rahmen ab Start grün, auch mit Zins für die Überschreitung; Bank Direkt (Kontorahmen ausgewählt) gelb, DADAT offen", () => {
    const g = OESTERREICH.girokonto;
    for (const id of ["dkb-girokonto-at", "trade-republic-girokonto-at", "revolut-standard-at", "bunq-free-at", "n26-standard-at", "easybank-easy-gratis-at", "bank99-smartkonto99-at", "bawag-kontobox-small-at", "bank-austria-online-konto-at", "raiffeisen-girokonto-smart-at"]) {
      expect(at(g, id).werte.keinDispoAbStart, id).toBe("gut");
    }
    for (const id of ["n26-standard-at", "easybank-easy-gratis-at"]) expect(at(g, id).quellen!.keinDispoAbStart.hinweis, id).toContain("VG20-01");
    expect(at(g, "dkb-girokonto-at").quellen!.keinDispoAbStart.url).toBe("https://www.dkb.de/privatkunden/girokonto");
    expect(at(g, "bank-direkt-gehaltskonto-at").werte.keinDispoAbStart).toBe("teils");
    expect(at(g, "dadat-girokonto-at").werte.keinDispoAbStart).toBeNull();
    expect(g.reihenfolge).toEqual([
      "dkb-girokonto-at",
      "n26-standard-at",
      "trade-republic-girokonto-at",
      "revolut-standard-at",
      "bunq-free-at",
      "bank-austria-online-konto-at",
      "raiffeisen-girokonto-smart-at",
      "bunq-core-at",
      "bunq-pro-at",
      "bunq-elite-at",
      "rlb-kaernten-smart-konto-at",
      "easybank-easy-gratis-at",
      "bank-direkt-gehaltskonto-at",
      "bank-burgenland-active-at",
      "vkb-kontopaket-smart-at",
      "bank99-smartkonto99-at",
      "bawag-kontobox-small-at",
      "hypo-ooe-konto-smart-at",
      "hypo-tirol-konto-pur-at",
      "btv-btvkonto-at",
      "vivid-plus-at",
      "vivid-prime-at",
      "schelhammer-kontopaket-basis-at",
      "dadat-girokonto-at",
      "vivid-standard-at",
    ]);
  });

  it("Schweiz online (VW6, Elias 16.12.2026): Girokonto und Depot freigegeben, Krypto, Edelmetalle und ETF-Sparplan bleiben Entwurf", () => {
    const offen = ["/vergleich/girokonto", "/vergleich/depot"];
    for (const pfad of Object.keys(LAND_VERGLEICHE)) expect(landFreigegeben("ch", pfad), pfad).toBe(offen.includes(pfad));
    expect(landHatFreigegebenes("ch")).toBe(true);
    expect(SCHWEIZ.girokonto.entwurf).toBe(false);
    expect(SCHWEIZ.depot.entwurf).toBe(false);
    for (const k of ["krypto", "edelmetalle", "etf-sparplan"] as const) expect(SCHWEIZ[k].entwurf, k).toBe(true);
  });

  it("Traders Place: Kosten ETF-Sparplan in Kurzform wie in Deutschland", () => {
    for (const [liste, id] of [[OESTERREICH.depot, "traders-place-depot-at"], [OESTERREICH.edelmetalle, "traders-place-depot-gold-at"], [OESTERREICH["etf-sparplan"], "traders-place-sparplan-at"]] as const) {
      expect(at(liste, id).werte.etfSparplanKosten, id).toBe("0€");
    }
  });

  it("A5 (Elias VG27-01): keine eigene Royal-Mint-Zeile und kein Royal-Mint-Filter für die Schweiz, Österreich behält sie", () => {
    const z = (key: string) => ({ key, label: key, art: "ampel" }) as Parameters<typeof zeilenFuerLand>[0][number];
    expect(zeilenFuerLand([z("royalMint")], "ch")).toHaveLength(0);
    expect(zeilenFuerLand([z("royalMint")], "at")).toHaveLength(1);
    expect(zeilenFuerLand([z("halalEdelmetalle")], "ch")).toHaveLength(1);
  });

  it("Gelb bei der Überziehung heißt in Österreich und der Schweiz „ungeplantes Minus möglich“, das Kriterium ist positiv benannt, in Deutschland bleibt „abschaltbar“", () => {
    const zeile = { key: "keinDispoAbStart", label: "Kein Dispo ab Start", art: "ampel" } as Parameters<typeof zeilenFuerLand>[0][number];
    expect(zeilenFuerLand([zeile], "at")[0].teilsText).toBe("ungeplantes Minus möglich");
    expect(zeilenFuerLand([zeile], "ch")[0].teilsText).toBe("ungeplantes Minus möglich");
    expect(zeilenFuerLand([zeile], "de")[0].teilsText).toBeUndefined();
    expect(zeilenFuerLand([zeile], "at")[0].label).toBe("Keine Überziehung möglich");
    expect(zeilenFuerLand([zeile], "ch")[0].label).toBe("Kein Überzug möglich");
    expect(zeilenFuerLand([zeile], "de")[0].label).toBe("Kein Dispo ab Start");
    expect(zeilenFuerLand([zeile], "ch")[0].hinweis ?? "").not.toMatch(/Dispo/);
    expect(zinsDispoZeile("gut", "gut", "at").text).toBe("Ohne Zinsen, keine Überziehung möglich");
    expect(zinsDispoZeile("gut", "gut", "ch").text).toBe("Ohne Zinsen, kein Überzug möglich");
    expect(zinsDispoZeile("gut", "teils", "at").text).toBe("Ohne Zinsen, ungeplantes Minus möglich");
    expect(zinsDispoZeile("gut", "teils", "ch").text).toBe("Ohne Zinsen, ungeplantes Minus möglich");
    expect(zinsDispoZeile("gut", "teils", "de").text).toBe("Ohne Zinsen, Dispo abschaltbar");
    expect(zinsDispoZeile("gut", "gut", "de").text).toBe("Ohne Zinsen, ohne Dispo");
    expect(zinsDispoZeile(undefined, undefined, "ch").text).toBe("Zinsen und Überzug: nicht geprüft");
  });
});

/* VG21-03 (02.12.2026, Elias: „Jetzt haben wir nur zehn drin. Es gibt deutlich, deutlich, deutlich mehr Banken“): 15 neue Girokonten Österreich ohne Partnerlink. */
describe("Girokonto Österreich VG21-03: 15 neue Konten", () => {
  const NEU = [
    "hypo-tirol-konto-pur-at", "bank-burgenland-active-at", "vkb-kontopaket-smart-at", "hypo-ooe-konto-smart-at", "btv-btvkonto-at", "schelhammer-kontopaket-basis-at",
    "rlb-kaernten-smart-konto-at", "bunq-free-at", "bunq-core-at", "bunq-pro-at", "bunq-elite-at", "vivid-standard-at", "vivid-plus-at", "vivid-prime-at", "revolut-standard-at",
  ];
  const REGION: Record<string, string> = {
    "hypo-tirol-konto-pur-at": "online österreichweit", "btv-btvkonto-at": "online österreichweit", "bank-burgenland-active-at": "Filialen im Burgenland",
    "vkb-kontopaket-smart-at": "Filialen in Oberösterreich", "hypo-ooe-konto-smart-at": "Filialen in Oberösterreich", "schelhammer-kontopaket-basis-at": "Privatbank in Wien",
    "rlb-kaernten-smart-konto-at": "Filialen in Kärnten",
  };
  it("alle 15 stehen in der Liste und der festen Reihenfolge, ohne Link, ohne Hilfsfelder; die österreichischen Banken nennen ihre Region", () => {
    const g = OESTERREICH.girokonto;
    for (const id of NEU) {
      const a = g.anbieter.find((x) => x.id === id)!;
      expect(a, id).toBeTruthy();
      expect(a.link, `${id} Link`).toBeUndefined();
      expect(g.reihenfolge, id).toContain(id);
      expect(Object.keys(a).filter((k) => ["status", "region", "zusatz", "kommentar", "vorschlagZins", "dispoHinweis", "vg21"].includes(k)), id).toEqual([]);
      if (REGION[id]) expect(a.produkt, id).toContain(REGION[id]);
    }
    expect(g.reihenfolge).toHaveLength(25);
    expect(g.anbieter.some((a) => /klarna|wise/i.test(a.id)), "Klarna und Wise bleiben draußen").toBe(false);
  });
});
