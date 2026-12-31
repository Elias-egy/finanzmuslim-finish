import "@/test/landDaten";
import { render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeAll, describe, expect, it } from "vitest";
import { LandWahl } from "@/components/land/LandWahl";
import VergleichDepot from "@/pages/VergleichDepot";
import VergleichKrypto from "@/pages/VergleichKrypto";
import VergleichGirokonto from "@/pages/VergleichGirokonto";
import VergleichEdelmetalle from "@/pages/VergleichEdelmetalle";
import { VergleichEtfSparplan } from "@/pages/VergleichAbgeleitet";
import { findPartnerLink } from "@/data/partnerLinks";
import { findStartPartner } from "@/data/investmentStart";
import { ZURUECKGESTELLT } from "@/data/land/zurueckgestellt";
import { landFreigegeben, landVergleich } from "@/data/land";
import Vergleiche from "@/pages/Vergleiche";
import { rangfolge } from "@/lib/rangfolge";
import { festeOrdnung } from "@/lib/landRangfolge";
import { DEPOT_FINANZ_MAX } from "@/data/finanzMax";
import { finanzMaxFuerLand } from "@/data/land/landTexte";

/** Die Nummer 1 der Österreich-Liste nach Formel (Regel 20, 07.12.2026), kein Name fest: dieselbe Rechnung wie die Seite. */
const siegerAt = (pfad: string, kategorie: "depot" | "edelmetall") => {
  const liste = landVergleich("at", pfad)!;
  const rang = rangfolge(liste.anbieter, kategorie, { finanzMax: finanzMaxFuerLand(DEPOT_FINANZ_MAX, "at"), anteilN: liste.anteilN });
  return liste.anbieter.find((a) => a.id === festeOrdnung(liste.anbieter, kategorie, rang).siegerId)!;
};

beforeAll(() => {
  // jsdom kennt ResizeObserver und IntersectionObserver nicht; die Vergleichstabelle braucht ihn nur zum Messen der Wischstelle.
  const leer = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver ??= leer;
  (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver ??= leer;
});

const zeige = (pfad: string, element: JSX.Element) =>
  render(
    <MemoryRouter initialEntries={[pfad]}>
      <Routes>
        <Route path="*" element={element} />
      </Routes>
    </MemoryRouter>,
  );


/** Text der Seite ohne den Beschreibungsblock unter dem Vergleich (SEO94, Rahmen `VergleichsRatgeber` mit Inhaltsverzeichnis):
 *  dort steht die Steuer bewusst als Unterinfo (Elias VG19-01), und der Text nennt die Preise ausgeschrieben. */
function vergleichsText(container: HTMLElement): string {
  const kopie = container.cloneNode(true) as HTMLElement;
  kopie.querySelectorAll('aside[aria-label="Inhaltsverzeichnis"]').forEach((a) => a.parentElement?.remove());
  return kopie.textContent ?? "";
}

describe("Länderwahl (DACH1)", () => {
  it("Freebie ohne Schweizer Fassung: Die Schweiz führt auf den passenden Vergleich, Österreich und Deutschland auf ihre Fassung (LGC 13)", () => {
    for (const [freebie, vergleich] of [["/vorlagen/girokonto-bonus", "/ch/vergleich/girokonto"], ["/vorlagen/broker-vergleich", "/ch/vergleich/depot"]])
      for (const pfad of [freebie, `/at${freebie}`]) {
        const { container, unmount } = zeige(`${pfad}?src=test`, <LandWahl />);
        const wege = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href")!.split("?")[0]);
        expect(wege, pfad).toEqual([freebie, `/at${freebie}`, vergleich]);
        expect([...container.querySelectorAll("a")][2].getAttribute("href")).toContain("src=test");
        unmount();
      }
  });

  it("zeigt die Länder mit öffentlichem Vergleich mit Flagge, der aktuelle ist markiert und jeder Eintrag ist ein Link auf dieselbe Seite", () => {
    const { container } = zeige("/at/vergleich/depot", <LandWahl />);
    const links = [...container.querySelectorAll("a")] as HTMLAnchorElement[];
    // Schweiz: seit VW6 (16.12.2026, Elias: „Schweiz online“) sind Depot und Privatkonto der Schweiz öffentlich, deshalb steht die Flagge da.
    expect(links.map((a) => a.textContent)).toEqual(["DE", "AT", "CH"]);
    expect(links.map((a) => a.getAttribute("href"))).toEqual(["/vergleich/depot?land=de", "/at/vergleich/depot", "/ch/vergleich/depot"]);
    expect(links.map((a) => a.getAttribute("aria-current"))).toEqual([null, "true", null]);
    expect(container.querySelectorAll("svg").length).toBe(3);
    expect(links[1].getAttribute("aria-label")).toBe("Österreich");
  });
});

describe("Länderseite ohne Liste (DACH1)", () => {
  it("zeigt „In Vorbereitung“ statt erfundener Anbieter und führt zur deutschen Seite", () => {
    // Schweiz Krypto ist noch ein Entwurf (src/data/land/schweiz.ts).
    expect(landFreigegeben("ch", "/vergleich/krypto")).toBe(false);
    const { container } = zeige("/ch/vergleich/krypto", <VergleichKrypto />);
    expect(container.textContent).toContain("In Vorbereitung");
    expect(container.textContent).not.toContain("Bitvavo");
    expect(container.querySelectorAll("table").length).toBe(0);
    const zurueck = [...container.querySelectorAll("a")].find((a) => a.textContent === "Deutschland ansehen") as HTMLAnchorElement;
    expect(zurueck.getAttribute("href")).toBe("/vergleich/krypto");
  });

  it("eine fertige Länderliste zeigt ihre eigenen Anbieter, nie die deutsche Liste", () => {
    const { container } = zeige("/at/vergleich/depot", <VergleichDepot />);
    expect(container.textContent).toContain("Steuereinfach (KESt wird abgeführt)");
    expect(container.textContent).toContain("flatex");
    // VG16 (30.11.2026): DADAT ist zurück (Zins und Papiere schriftlich, Mail 27.11.2026); easybank steht mit „offen“ in der Liste (offen ist nicht draußen), die Erste Bank fehlt, weil ihr Habenzins automatisch läuft.
    expect(container.textContent).toContain("DADAT");
    expect(container.textContent).toContain("easybank");
    expect(container.textContent).not.toContain("Erste Bank");
    expect(container.textContent).not.toContain("norisbank");
    expect(container.textContent).not.toContain("Comdirect");
  });

  it("die deutsche Seite hat ihre Länderwahl und ihre Anbieter", () => {
    const { container } = zeige("/vergleich/depot", <VergleichDepot />);
    expect(container.querySelector('nav[aria-label="Land wählen"]')).toBeTruthy();
    expect(container.textContent).toContain("flatex");
  });

  it("Übersicht Schweiz: Kacheln ohne fertige Version stehen grau, kein Link in eine leere Seite", () => {
    const { container } = zeige("/ch/vergleiche", <Vergleiche />);
    const links = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href") ?? "");
    // VW6 (16.12.2026): Girokonto und Depot der Schweiz sind öffentlich und verlinkt, Krypto, Edelmetalle und ETF-Sparplan bleiben grau.
    for (const pfad of ["/vergleich/girokonto", "/vergleich/depot"]) {
      expect(landFreigegeben("ch", pfad), pfad).toBe(true);
      expect(links.includes(`/ch${pfad}`), pfad).toBe(true);
    }
    for (const pfad of ["/vergleich/krypto", "/vergleich/edelmetalle", "/vergleich/etf-sparplan"]) {
      expect(landFreigegeben("ch", pfad), pfad).toBe(false);
      expect(links.includes(`/ch${pfad}`), pfad).toBe(false);
    }
    expect(container.querySelectorAll('[aria-disabled="true"]').length).toBeGreaterThan(0);
  });

  it("Übersicht Österreich: nur Ländervergleiche, keine deutschen Seiten (Prüfung S-4)", () => {
    const { container } = zeige("/at/vergleiche", <Vergleiche />);
    const links = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href") ?? "");
    for (const pfad of ["/vergleich/depot", "/vergleich/girokonto", "/vergleich/krypto", "/vergleich/edelmetalle", "/vergleich/etf-sparplan"]) {
      expect(links.includes(`/at${pfad}`), pfad).toBe(true);
    }
    for (const de of ["/vergleich/steuersoftware", "/vergleich/screening-apps", "/vergleich/girokonto/studenten", "/vergleich/girokonto/umrah-und-urlaub", "/halal-anlagen"]) {
      expect(links.includes(de), de).toBe(false);
    }
    expect(links.some((l) => l.startsWith("/check"))).toBe(false);
  });

  it("die Österreich-Depotseite zählt in der Beschreibung ihre eigenen Depots (Prüfung S-3)", () => {
    zeige("/at/vergleich/depot", <VergleichDepot />);
    const beschreibung = document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
    // VG7 (25.11.2026): Scalable ist mit dem Zinsbeleg für Österreich wieder im Depot, also 6. VG8-01 (25.11.2026): dazu Trading 212, Bitpanda, N26, Erste Bank, Bank Direkt und Börse Live (offen ist nicht draußen), also 12.
    // VG16 (30.11.2026): DADAT zurück, also 13; seit SEO117 ohne Trading 212, also 12.
    // VG22 (SEO99): Die Beschreibung beginnt mit dem Hauptwort „Depot Vergleich Österreich 2026 für Muslime“ und zählt die Broker der Länderliste.
    expect(beschreibung).toContain("Depot Vergleich Österreich 2026 für Muslime: 12 Broker geprüft");
    expect(beschreibung).not.toContain("38");
    expect(beschreibung).not.toContain("Kredit ab Start");
  });
});

describe("Nummer 1 in Österreich (DACH1, Prüfung S-1)", () => {
  it("trägt im Kasten „Bestes Halal-Depot“ keinen Steuerhinweis; die Steuer steht nur als Zeile „Steuereinfach“ mit ja oder nein je Depot (VG19-01)", () => {
    // VG19 (Elias 01.12.2026: „Die Steuer einmal im Jahr selbst angeben, das bitte nicht da rein … Steuern kommt dann als Unterinfo“).
    const { container } = zeige("/at/vergleich/depot", <VergleichDepot />);
    expect(container.querySelector('[data-steuer-hinweis="at"]')).toBeNull();
    expect(vergleichsText(container)).not.toContain("Steuer einmal im Jahr selbst angeben");
    const kasten = container.querySelector('section[aria-label="Bestes Halal-Depot"]');
    expect(kasten?.textContent).toContain(siegerAt("/vergleich/depot", "depot").name);
    expect(kasten?.textContent).not.toMatch(/Steuer/);
    // Die Zeile der Tabelle trägt für jedes der 13 Depots ein Zeichen „ja“ oder „nein“, passend zu `kapest` der Daten.
    const label = [...container.querySelectorAll("span")].find((e) => e.textContent === "Steuereinfach (KESt wird abgeführt)")!;
    const zeile = label.closest("div.contents")!;
    const zeichen = [...zeile.querySelectorAll("svg[aria-label]")].map((e) => e.getAttribute("aria-label"));
    const daten = landVergleich("at", "/vergleich/depot")!.anbieter;
    expect(zeichen).toHaveLength(daten.length);
    expect(zeichen.filter((z) => z === "nein")).toHaveLength(daten.filter((a) => a.werte.kapest === false).length);
    expect(zeichen.filter((z) => z === "ja")).toHaveLength(daten.filter((a) => a.werte.kapest === true).length);
  });

  it("führt Scalable in Österreich mit Zinsbeleg in Depot, Edelmetallen und ETF-Sparplan, seit VW5 mit Österreich-Link (VG16, VW5)", () => {
    expect(landFreigegeben("at", "/vergleich/edelmetalle")).toBe(true);
    // VG16 (30.11.2026): Scalable schrieb am 26.11.2026 „Zinsen gibt es nur im separaten Tagesgeldkonto.“ und „Mit deinen DE Textlinks, darfst Du AT nicht bewerben.“
    for (const pfad of ["/vergleich/depot", "/vergleich/edelmetalle", "/vergleich/etf-sparplan"]) {
      const liste = landVergleich("at", pfad);
      const s = liste?.anbieter.find((a) => /scalable/i.test(a.id));
      expect(s, pfad).toBeDefined();
      // VW5 (15.12.2026): Scalable schaltete das Österreich-Programm frei (cpid 6, nur AT-Links); seit VW6D hängt der Link an allen drei Einträgen.
      expect(s?.link, pfad).toBe("/out/scalable-at");
    }
    // VG7 (25.11.2026): Der Zinsbeleg für Österreich liegt vor (Preis- und Leistungsverzeichnis Österreich „Verrechnungskonten: 0,00 % p.a.“), Scalable steht wieder im Depot.
    expect(landVergleich("at", "/vergleich/depot")?.anbieter.some((a) => /scalable/i.test(a.id))).toBe(true);
  });
});

const AT_SEITEN = [
  ["/at/vergleich/depot", <VergleichDepot key="d" />],
  ["/at/vergleich/girokonto", <VergleichGirokonto key="g" />],
  ["/at/vergleich/krypto", <VergleichKrypto key="k" />],
  ["/at/vergleich/edelmetalle", <VergleichEdelmetalle key="e" />],
  ["/at/vergleich/etf-sparplan", <VergleichEtfSparplan key="s" />],
] as const;

describe("Österreich nach Prüfung 2 (DACH1, 23.11.2026)", () => {
  it("nimmt zurückgestellte Anbieter aus jeder Liste, schaltet ihren Link ab und ihre Startseite aus", () => {
    const alle = AT_SEITEN.flatMap(([pfad]) => landVergleich("at", pfad.replace(/^\/at/, ""))?.anbieter ?? []);
    for (const z of ZURUECKGESTELLT) {
      for (const id of z.ids) expect(alle.some((a) => a.id === id), id).toBe(false);
      for (const k of z.kurznamen) {
        expect(findPartnerLink(k)?.aktiv, k).toBe(false);
        expect(findStartPartner(k), k).toBeUndefined();
      }
    }
    // VG17 (30.11.2026): Der Girokonto-Link von easybank ist frei (Eintrag sichtbar, Zins und Überziehung belegt), der Depot-Link ruht (Halal-Angaben offen).
    for (const a of alle) expect(a.link ?? "", a.id).not.toMatch(/easybank-depot/);
  });

  it("zählt nur in Österreich zugelassene Papiere (VG19: 6 ETFs und Fonds, 1 Sukuk, 8 Edelmetall-ETCs laut FMA-Register und Emittenten) und zeigt Zähler wie Deutschland", () => {
    for (const pfad of ["/vergleich/depot", "/vergleich/edelmetalle", "/vergleich/etf-sparplan"]) {
      const liste = landVergleich("at", pfad)!;
      expect(liste.anteilN, pfad).toEqual({ halalEtfsFonds: 6, halalSukuk: 1, halalEdelmetalle: 8 });
      expect(liste.anzeige, `${pfad}: kein Namenstext statt des Zählers`).toBeUndefined();
      for (const a of liste.anbieter) {
        expect([null, ...[0, 1, 2, 3, 4, 5, 6].map((n) => `${n} von 6`)], `${a.id} halalEtfsFonds`).toContain(a.werte.halalEtfsFonds ?? null);
        // VG16: „0 von 1“ heißt laut Anbieter nicht kaufbar (DADAT Sukuk).
        expect([null, "1 von 1", "0 von 1"], `${a.id} halalSukuk`).toContain(a.werte.halalSukuk ?? null);
        expect([null, ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => `${n} von 8`)], `${a.id} halalEdelmetalle`).toContain(a.werte.halalEdelmetalle ?? null);
      }
    }
    const { container } = zeige("/at/vergleich/depot", <VergleichDepot />);
    // Kasten „Bestes Halal-Depot“ wie in Deutschland: Zähler statt Namen, Depotgebühr und Kosten pro Order.
    const kasten = container.querySelector('section[aria-label="Bestes Halal-Depot"]')!.textContent!;
    const sieger = siegerAt("/vergleich/depot", "depot");
    expect(kasten).toContain(`Halal-ETFs und Fonds${sieger.werte.halalEtfsFonds}`);
    // LG3d (Elias 22.12.2026): ein einzelnes belegtes Papier zeigt einen grünen Haken statt „1 von 1“.
    if (sieger.werte.halalSukuk === "1 von 1") expect(container.querySelector('[aria-label="ja, kaufbar"]')).not.toBeNull();
    else expect(kasten).toContain(`Sukuk${sieger.werte.halalSukuk}`);
    expect(kasten).toContain("Depotgebühr (Jahr)");
    expect(kasten).toMatch(/Kosten pro Order(ab )?\d/);
    expect(container.textContent).toContain("8 von 8");
    for (const alt of ["Alle 4 Halal-ETFs", "3 Halal-ETFs", "2 Halal-ETFs", "nicht kaufbar"]) expect(container.textContent, alt).not.toContain(alt);
    expect(container.textContent).not.toMatch(/von 4(?!\d)|bestätigt|mind\./);
    // Offene Zellen zeigen wie in Deutschland „Offen“ (easybank, Bank Direkt, Börse Live: nichts belegt).
    expect(container.textContent).toContain("Offen");
    // LG3d (Elias 22.12.2026): Der Sukuk-Zähler „1 von 1“ steht als grüner Haken in der Tabelle, nicht als Text.
    expect(container.textContent).not.toMatch(/Sukuk1 von 1/);
    expect(container.querySelectorAll('[aria-label="ja, kaufbar"]').length).toBeGreaterThan(1);
  });

  it("Kosten pro Order und Depotgebühr stehen als eine kurze Zahl je Depot, der ganze Satz bleibt in den Daten (VG19)", () => {
    const { container } = zeige("/at/vergleich/depot", <VergleichDepot />);
    const text = vergleichsText(container);
    for (const lang of ["0,95€ unter 500€", "1 € (Wiener Börse 2 €)", "0,99 € (gettex), Xetra 1,99 €", "0 € (Wiener Börse 0 €)", "5,90 € bis 3.500 €", "1,90 € + 0,1 % (Wiener Börse"]) {
      expect(text, lang).not.toContain(lang);
    }
    expect(text).toContain("ab 5,90 €");
    expect(text).toContain("ab 1,90 € + 0,1 %");
    expect(text).toContain("0,12 % + 18 €");
    const dkb = landVergleich("at", "/vergleich/depot")!.anbieter.find((a) => a.id === "dkb-depot-at")!;
    expect(dkb.werte.orderkosten).toBe("10€");
  });

  it("sagt bei der DKB in Österreich: nicht steuereinfach", () => {
    for (const pfad of ["/vergleich/depot", "/vergleich/edelmetalle"]) {
      const dkb = landVergleich("at", pfad)!.anbieter.find((a) => a.id.startsWith("dkb-"));
      expect(dkb?.werte.kapest, pfad).toBe(false);
      expect(dkb?.quellen?.kapest?.hinweis, pfad).toContain("Kapitalertragsteuer nicht automatisch");
    }
    expect(findStartPartner("dkb-depot-at")?.fakten.some((f) => f.titel === "Nicht steuereinfach")).toBe(true);
  });

  it("führt auf keiner AT-Seite in den Blog, die Methodik oder den deutschen Check, und sagt nie „Dispo“ oder „Silber“", () => {
    for (const [pfad, Seite] of AT_SEITEN) {
      const { container, unmount } = zeige(pfad, Seite);
      // Die Flagge „DE“ der Länderwahl und „Deutschland ansehen“ in der Zeile über dem Vergleich führen gewollt zur deutschen Fassung, alle anderen Links bleiben in Österreich.
      const links = [...container.querySelectorAll("a")]
        .filter((a) => !a.closest('nav[aria-label="Land wählen"]') && !a.closest("[data-land-zeile]"))
        .map((a) => a.getAttribute("href") ?? "");
      for (const l of links) {
        // SEO117-11 (Elias 08.12.2026: „Methodik … klar angegeben bei jedem Vergleich“): der Link auf /vergleiche/methodik ist erlaubt.
        expect(l, pfad).not.toMatch(/^\/(blog|halal-anlagen|check)/);
        expect(l, pfad).not.toMatch(/^\/vergleich\//);
      }
      expect(container.textContent, pfad).not.toContain("Dispo");
      expect(container.textContent, pfad).not.toContain("Silber");
      unmount();
    }
  });
});

describe("Schweiz in Vorbereitung (DACH1, Prüfung M-3)", () => {
  it("die Schweizer Depot- und Privatkonto-Seite sind seit VW6 (Elias 16.12.2026: „Schweiz online“) öffentlich, ohne Trading 212 (VW6-02)", () => {
    for (const [pfad, Seite, name] of [["/ch/vergleich/depot", <VergleichDepot key="d" />, "DEGIRO"], ["/ch/vergleich/girokonto", <VergleichGirokonto key="g" />, "neon"]] as const) {
      const { container, unmount } = zeige(pfad, Seite);
      expect(container.textContent, pfad).not.toContain("In Vorbereitung");
      expect(container.textContent, pfad).toContain(name);
      expect(container.textContent, pfad).not.toContain("Trading 212");
      unmount();
    }
    expect(landFreigegeben("ch", "/vergleich/girokonto")).toBe(true);
    expect(landFreigegeben("ch", "/vergleich/depot")).toBe(true);
  });

  it("VG17/VG20/VW6: Edelmetalle, Krypto und ETF-Sparplan der Schweiz bleiben bis zur Freigabe von Elias „In Vorbereitung“", () => {
    expect(landVergleich("ch", "/vergleich/edelmetalle")?.anbieter.length).toBe(1);
    expect(landVergleich("ch", "/vergleich/girokonto")?.anbieter.length).toBe(39); // LG3c: sieben Konten mit offener Angabe raus (46 in den Daten)
    expect(landVergleich("ch", "/vergleich/depot")?.anbieter.length).toBe(2); // LG3c: nur flatex, DEGIRO; LG3d 22.12.: Interactive Brokers zurückgestellt
    for (const [pfad, Seite] of [
      ["/ch/vergleich/edelmetalle", <VergleichEdelmetalle key="e" />],
    ] as const) {
      const { container, unmount } = zeige(pfad, Seite);
      expect(container.textContent, pfad).toContain("In Vorbereitung");
      expect(container.querySelectorAll("table").length, pfad).toBe(0);
      unmount();
    }
    const sparplan = zeige("/ch/vergleich/etf-sparplan", <VergleichEtfSparplan key="s" />);
    expect(sparplan.container.textContent).toContain("In Vorbereitung");
    expect(sparplan.container.querySelectorAll("table").length).toBe(0);
    sparplan.unmount();
    expect(landFreigegeben("ch", "/vergleich/edelmetalle")).toBe(false);
    expect(landFreigegeben("ch", "/vergleich/etf-sparplan")).toBe(false);
  });

  /* LG3d (21.12.2026): Die Beschreibung (Google-Vorschau) der Schweizer Seiten kommt aus der Schweizer Liste: richtige Zahl, „Überzug“ statt „Dispo“
     (neon, Mail 04.12.2026), CHF statt Euro. Vorher stand der deutsche Text mit deutschen Kennzahlen („46 Konten geprüft, 51 ohne Zinsen nutzbar, 55 ohne Dispo ab Start … Kosten in Euro“). */
  it("die Beschreibung der Schweizer Depot- und Privatkonto-Seite zählt die Schweizer Liste, sagt Überzug und CHF, nie Dispo oder Euro", () => {
    for (const [pfad, Seite, schluessel, wort] of [
      ["/ch/vergleich/girokonto", <VergleichGirokonto key="g" />, "girokonto", "Privatkonten"],
      ["/ch/vergleich/depot", <VergleichDepot key="d" />, "depot", "Depots"],
    ] as const) {
      const { unmount } = zeige(pfad, Seite);
      const meta = document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
      const anzahl = landVergleich("ch", `/vergleich/${schluessel}`)!.anbieter.length;
      expect(meta, pfad).toContain(`für die Schweiz: ${anzahl} ${wort} geprüft`);
      expect(meta, pfad).toContain("CHF");
      expect(meta, pfad).not.toMatch(/Dispo|Euro|ohne Zinsen nutzbar|ohne Dispo ab Start/);
      for (const deutsch of ["46", "51", "55", "12 "]) expect(meta, `${pfad} ${deutsch}`).not.toContain(deutsch);
      expect(meta.length, pfad).toBeLessThanOrEqual(160);
      unmount();
    }
  });

  /* VG27-01 (06.12.2026): neon hat die Partnerschaft an die Bedingung geknüpft, dass die Schweizer Fassung das Wort „Dispo“ nicht enthält
     („Den Begriff «Dispo» kennt man in der Schweiz zum Beispiel kaum“, Mail 04.12.2026). Der Entwurf (`?entwurf=1`, nur im Entwicklungsserver) zeigt die Listen. */
  it("die Schweizer Entwürfe zeigen ihre Anbieter und sagen nie „Dispo“, sondern „Überzug“", () => {
    for (const [pfad, Seite, mindestens] of [
      ["/ch/vergleich/girokonto?entwurf=1", <VergleichGirokonto key="g" />, 8],
      ["/ch/vergleich/depot?entwurf=1", <VergleichDepot key="d" />, 2],
      ["/ch/vergleich/edelmetalle?entwurf=1", <VergleichEdelmetalle key="e" />, 1],
    ] as const) {
      const { container, unmount } = zeige(pfad, Seite);
      const text = container.textContent ?? "";
      expect(text, pfad).not.toContain("In Vorbereitung");
      expect(text, pfad).not.toContain("Dispo");
      const liste = landVergleich("ch", pfad.split("?")[0].replace("/ch", ""))!;
      expect(liste.anbieter.length, pfad).toBeGreaterThanOrEqual(mindestens);
      if (pfad.includes("girokonto")) {
        expect(text).toContain("Kein Überzug möglich");
        for (const name of ["Bank Linth", "Zak", "Bank CIC"]) expect(text, name).toContain(name);
      }
      unmount();
    }
  });
});
