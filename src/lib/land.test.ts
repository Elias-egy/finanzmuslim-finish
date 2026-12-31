import { describe, expect, it } from "vitest";
import {
  LAND_COOKIE,
  erkenneLand,
  istRobot,
  landAusCookie,
  landAusPfad,
  landCookieText,
  landPfad,
  ohneLandPraefix,
  besucherLand,
  landAusAbfrage,
  partnerLinkMitLand,
} from "./land";

describe("Länderadressen (DACH1)", () => {
  it("erkennt das Land aus der Adresse", () => {
    expect(landAusPfad("/vergleich/depot")).toBe("de");
    expect(landAusPfad("/at/vergleich/depot")).toBe("at");
    expect(landAusPfad("/ch/vergleiche")).toBe("ch");
    expect(landAusPfad("/at")).toBe("at");
    // Eine Adresse, die nur so anfängt, ist keine Länderadresse.
    expect(landAusPfad("/atlas")).toBe("de");
    expect(landAusPfad("/chronik/x")).toBe("de");
  });

  it("wechselt das Land und behält die Seite", () => {
    expect(landPfad("/vergleich/depot", "at")).toBe("/at/vergleich/depot");
    expect(landPfad("/at/vergleich/depot", "ch")).toBe("/ch/vergleich/depot");
    expect(landPfad("/ch/vergleich/depot", "de")).toBe("/vergleich/depot");
    expect(landPfad("/", "at")).toBe("/at");
    expect(ohneLandPraefix("/at")).toBe("/");
    expect(ohneLandPraefix("/vergleiche")).toBe("/vergleiche");
  });
});

describe("Länderwahl merken (DACH1)", () => {
  it("liest und schreibt nur die Wahl", () => {
    expect(landAusCookie("a=1; fm_land=at; b=2")).toBe("at");
    expect(landAusCookie("fm_land=xx")).toBeNull();
    expect(landAusCookie("")).toBeNull();
    const text = landCookieText("ch");
    expect(text.startsWith(`${LAND_COOKIE}=ch;`)).toBe(true);
    expect(text).toContain("SameSite=Lax");
    /* SN4g-11: Österreich und Schweiz nur für die Sitzung, Deutschland ein Jahr. */
    expect(text).not.toContain("Max-Age");
    expect(landCookieText("at")).not.toContain("Max-Age");
    expect(landCookieText("de")).toContain("Max-Age=31536000");
  });
});

describe("Land erkennen (DACH1)", () => {
  it("erkennt AT/CH nur bei übereinstimmender primärer Browsersprache und Zeitzone", () => {
    expect(erkenneLand(["de-AT", "de"], "Europe/Vienna")).toBe("at");
    expect(erkenneLand(["de-CH"], "Europe/Zurich")).toBe("ch");
    expect(erkenneLand(["de-AT"], "Europe/Berlin")).toBe("de");
    expect(erkenneLand(["de-CH"], "Europe/Berlin")).toBe("de");
    expect(erkenneLand(["de-DE", "de-CH"], "Europe/Berlin")).toBe("de");
    expect(erkenneLand(["en-US", "de-AT"], "Europe/Vienna")).toBe("de");
    expect(erkenneLand(["de-DE"], "Europe/Vienna")).toBe("de");
    expect(erkenneLand(["de"], "Europe/Zurich")).toBe("de");
  });
  it("bleibt bei Deutschland, wenn nichts eindeutig ist (auch für Crawler aus den USA)", () => {
    expect(erkenneLand(["en-US"], "America/Los_Angeles")).toBe("de");
    expect(erkenneLand([], undefined)).toBe("de");
    expect(erkenneLand(["de-DE"], "Europe/Berlin")).toBe("de");
  });
});

describe("Roboter nie umleiten (DACH1)", () => {
  it("erkennt Crawler, Vorschauen und den Build", () => {
    expect(istRobot("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")).toBe(true);
    expect(istRobot("Mozilla/5.0 AppleWebKit HeadlessChrome/120.0")).toBe(true);
    expect(istRobot("WhatsApp/2.23")).toBe(true);
    expect(istRobot("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Safari/604.1", true)).toBe(true);
    expect(istRobot("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit Safari/604.1")).toBe(false);
  });
});

describe("Besucherland (VG21)", () => {
  const SAFARI = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit Safari/604.1";
  const basis = { suche: "", cookie: "", sprachen: ["de-DE"], zeitzone: "Europe/Berlin", userAgent: SAFARI, hatFreigegebenes: (l: string) => l !== "ch" };
  const land = (o: Partial<typeof basis> & { webdriver?: boolean } = {}) => besucherLand({ ...basis, ...o } as Parameters<typeof besucherLand>[0]);

  it.each([
    ["Wien, deutsche Sprache", { zeitzone: "Europe/Vienna", sprachen: ["de-AT"] }, "at"],
    ["Berlin", {}, "de"],
    ["de-AT in Berliner Zeitzone", { sprachen: ["de-AT"] }, "de"],
    ["Zürich, Schweiz ist Entwurf", { zeitzone: "Europe/Zurich" }, "de"],
    ["de-CH, Schweiz ist Entwurf", { sprachen: ["de-CH"] }, "de"],
    ["keine Angabe", { zeitzone: null, sprachen: [] }, "de"],
  ])("%s", (_name, o, erwartet) => {
    expect(land(o as never)).toBe(erwartet);
  });

  it("?land= geht vor Cookie und Zeichen, Cookie vor den Zeichen", () => {
    expect(land({ suche: "?land=de", zeitzone: "Europe/Vienna", cookie: "fm_land=at" })).toBe("de");
    expect(land({ suche: "?land=at" })).toBe("at");
    expect(land({ cookie: "fm_land=de", zeitzone: "Europe/Vienna" })).toBe("de");
    expect(land({ cookie: "fm_land=at" })).toBe("de");
    expect(land({ suche: "?land=xx", zeitzone: "Europe/Vienna", sprachen: ["de-AT"] })).toBe("at");
  });

  it("generischer YouTube-Einstieg bleibt Deutschland trotz altem CH-Cookie oder Nebensprache", () => {
    const frei = () => true;
    expect(besucherLand({ ...basis, suche: "?src=yt", cookie: "fm_land=ch", hatFreigegebenes: frei })).toBe("de");
    expect(besucherLand({ ...basis, suche: "?src=yt", sprachen: ["de-DE", "de-CH"], hatFreigegebenes: frei })).toBe("de");
    expect(besucherLand({ ...basis, suche: "?src=yt", cookie: "fm_land=ch", pfad: "/ch/vergleich/depot", hatFreigegebenes: frei })).toBe("ch");
    expect(besucherLand({ ...basis, suche: "?land=ch", hatFreigegebenes: frei })).toBe("ch");
    expect(besucherLand({ ...basis, cookie: "fm_land=de", sprachen: ["de-CH"], zeitzone: "Europe/Zurich", hatFreigegebenes: frei })).toBe("de");
    expect(besucherLand({ ...basis, ausgangspfad: "/vergleich/girokonto", pfad: "/out/norisbank", sprachen: ["de-CH"], zeitzone: "Europe/Zurich", hatFreigegebenes: frei })).toBe("de");
    expect(besucherLand({ ...basis, ausgangspfad: "/ch/vergleich/depot", pfad: "/out/scalable", hatFreigegebenes: frei })).toBe("ch");
    expect(besucherLand({ ...basis, suche: "?land=de", pfad: "/at/vergleich/depot", hatFreigegebenes: frei })).toBe("at");
  });

  it("trägt Land nur an internen Partnerlinks, ohne Src oder externe URLs zu verändern", () => {
    expect(partnerLinkMitLand("/out/norisbank?src=abc", "de")).toBe("/out/norisbank?src=abc&land=de");
    expect(partnerLinkMitLand("https://example.com/?src=abc", "de")).toBe("https://example.com/?src=abc");
  });

  it("die Schweiz bleibt still, auch mit Cookie oder ?land=ch, solange kein Vergleich fertig ist", () => {
    expect(land({ cookie: "fm_land=ch" })).toBe("de");
    expect(land({ suche: "?land=ch" })).toBe("de");
    expect(besucherLand({ ...basis, suche: "?land=ch", hatFreigegebenes: () => true })).toBe("ch");
  });

  it("Roboter sehen immer Deutschland", () => {
    expect(land({ userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1)", zeitzone: "Europe/Vienna", cookie: "fm_land=at" })).toBe("de");
    expect(land({ zeitzone: "Europe/Vienna", webdriver: true })).toBe("de");
  });

  it("liest ?land= nur mit gültigem Wert", () => {
    expect(landAusAbfrage("?a=1&land=at")).toBe("at");
    expect(landAusAbfrage("?land=")).toBeNull();
    expect(landAusAbfrage("")).toBeNull();
  });
});
