import { fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { KopfLand } from "@/components/land/KopfLand";
import { LandKnopf, NurDeutschlandZeile, kategorieAusZiel } from "@/components/land/LandKnopf";
import { LandZeile } from "@/components/land/LandZeile";

const SAFARI = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit Safari/604.1";
const setzeBrowser = (zeitzone: string, ua = SAFARI) => {
  Object.defineProperty(window.navigator, "languages", { value: [zeitzone === "Europe/Vienna" ? "de-AT" : zeitzone === "Europe/Zurich" ? "de-CH" : "de-DE"], configurable: true });
  Object.defineProperty(window.navigator, "userAgent", { value: ua, configurable: true });
  const echt = Intl.DateTimeFormat;
  vi.spyOn(Intl, "DateTimeFormat").mockImplementation(((l?: string | string[], o?: Intl.DateTimeFormatOptions) => echt(l, { ...o, timeZone: zeitzone })) as never);
};
const zeige = (el: JSX.Element, pfad = "/vergleich/depot") => render(<MemoryRouter initialEntries={[pfad]}>{el}</MemoryRouter>);

beforeEach(() => {
  document.cookie = "fm_land=; Max-Age=0; Path=/";
});
afterEach(() => vi.restoreAllMocks());

describe("Hinweise für Österreich (VG21)", () => {
  it("Zeile: Flagge, „Vergleich für Österreich · Deutschland ansehen“, der Link trägt ?land=de und merkt Deutschland", () => {
    const { container } = zeige(<LandZeile land="at" />, "/at/vergleich/depot");
    expect(container.textContent).toBe("Vergleich für Österreich · Deutschland ansehen");
    expect(container.querySelector("svg")).toBeTruthy();
    const a = container.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("/vergleich/depot?land=de");
    fireEvent.click(a);
    expect(document.cookie).toContain("fm_land=de");
  });

  it("Zeile: Schweiz würde „die Schweiz“ nennen, Deutschland nichts (kein Text für Deutsche)", () => {
    expect(zeige(<LandZeile land="ch" />).container.textContent).toBe("Vergleich für die Schweiz · Deutschland ansehen");
    expect(zeige(<LandZeile land="de" />).container.textContent).toBe("");
  });

  it("Flagge im Kopf: nur für erkannte Österreicher, ein Tipp wechselt zu Deutschland", () => {
    setzeBrowser("Europe/Berlin");
    expect(zeige(<KopfLand />).container.querySelector("[data-kopf-land]")).toBeNull();
    vi.restoreAllMocks();
    setzeBrowser("Europe/Vienna");
    const { container } = zeige(<KopfLand />, "/blog/x");
    const a = container.querySelector("[data-kopf-land='at']")!;
    expect(a).toBeTruthy();
    expect(a.getAttribute("href")).toBe("/blog/x?land=de");
    fireEvent.click(a);
    expect(document.cookie).toContain("fm_land=de");
  });

  it("Flagge im Kopf: nie für Roboter, für die Schweiz seit VW6 (Elias 16.12.2026) wie für Österreich", () => {
    setzeBrowser("Europe/Vienna", "Mozilla/5.0 (compatible; Googlebot/2.1)");
    expect(zeige(<KopfLand />).container.querySelector("[data-kopf-land]")).toBeNull();
    vi.restoreAllMocks();
    setzeBrowser("Europe/Zurich");
    expect(zeige(<KopfLand />).container.querySelector("[data-kopf-land='ch']")).toBeTruthy();
  });

  it("Knopf „Depots für Österreich ansehen“ nur in Wien, nie in Berlin, in Zürich für die Schweiz (VW6)", () => {
    setzeBrowser("Europe/Berlin");
    expect(zeige(<LandKnopf kategorie="depot" />).container.textContent).toBe("");
    vi.restoreAllMocks();
    setzeBrowser("Europe/Zurich");
    expect(zeige(<LandKnopf kategorie="depot" />).container.textContent).toBe("Depots für die Schweiz ansehen");
    vi.restoreAllMocks();
    setzeBrowser("Europe/Vienna");
    const k = zeige(<LandKnopf kategorie="depot" />).container;
    expect(k.textContent).toBe("Depots für Österreich ansehen");
    expect(k.querySelector("a")!.getAttribute("href")).toBe("/at/vergleich/depot");
    expect(zeige(<LandKnopf kategorie="girokonto" />).container.querySelector("a")!.getAttribute("href")).toBe("/at/vergleich/girokonto");
    expect(zeige(<LandKnopf ziel="/vergleich/edelmetalle" />).container.querySelector("a")!.getAttribute("href")).toBe("/at/vergleich/edelmetalle");
    expect(zeige(<LandKnopf ziel="/vergleich/steuersoftware" />).container.textContent).toBe("");
  });

  it("Zeile auf Seiten nur für Deutschland: Text und Link zum Vergleich, die Seite selbst bleibt", () => {
    setzeBrowser("Europe/Berlin");
    expect(zeige(<NurDeutschlandZeile kategorie="girokonto" />).container.textContent).toBe("");
    vi.restoreAllMocks();
    setzeBrowser("Europe/Vienna");
    const { container } = zeige(<NurDeutschlandZeile kategorie="girokonto" />, "/norisbank");
    expect(container.textContent).toBe("Dieses Angebot gilt mit Wohnsitz in Deutschland · Deine Girokonten für Österreich");
    expect(container.querySelector("a")!.getAttribute("href")).toBe("/at/vergleich/girokonto");
  });

  it("LGB11: Handy in Wien auf „de-DE“ sieht die Zeile, wird aber nicht umgestellt; Berlin, gewähltes Deutschland und Roboter sehen nichts", () => {
    const zeile = (pfad = "/vorlagen/girokonto-bonus") => zeige(<NurDeutschlandZeile kategorie="girokonto" ohneAngebot />, pfad).container.textContent;
    const deutsch = () => Object.defineProperty(window.navigator, "languages", { value: ["de-DE"], configurable: true });
    setzeBrowser("Europe/Vienna");
    deutsch();
    expect(zeile()).toBe("Du bist in Österreich · Deine Girokonten für Österreich");
    expect(zeige(<LandKnopf kategorie="girokonto" />).container.textContent).toBe("");
    expect(zeile("/vorlagen/girokonto-bonus?land=de")).toBe("");
    document.cookie = "fm_land=de; Path=/";
    expect(zeile()).toBe("");
    document.cookie = "fm_land=; Max-Age=0; Path=/";
    vi.restoreAllMocks();
    setzeBrowser("Europe/Zurich");
    deutsch();
    expect(zeile()).toBe("Du bist in der Schweiz · Deine Girokonten für die Schweiz");
    vi.restoreAllMocks();
    setzeBrowser("Europe/Berlin");
    expect(zeile()).toBe("");
    vi.restoreAllMocks();
    setzeBrowser("Europe/Vienna", "Mozilla/5.0 (compatible; Googlebot/2.1)");
    expect(zeile()).toBe("");
  });

  it("kategorieAusZiel", () => {
    expect(kategorieAusZiel("/vergleich/etf-sparplan")).toBe("depot");
    expect(kategorieAusZiel("/vergleich/depot#tabelle")).toBe("depot");
    expect(kategorieAusZiel("/vergleich/geschaeftskonto")).toBeNull();
    expect(kategorieAusZiel("/at/vergleich/depot")).toBeNull();
  });
});
