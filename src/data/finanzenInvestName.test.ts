import { describe, expect, it } from "vitest";
import { brokerVergleich } from "@/data/brokerVergleich";
import { kryptoVergleich } from "@/data/kryptoVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";

/**
 * Finanzen invest (früher finanzen.net ZERO): Name überall ändern, „Finanzen invest“ mit großem F und kleinem i
 * (financeAds-Rundmail 03.11.2026, Vault data/postfach/compliance-fuer-release.md K4). Interne Kennungen
 * (`finanzen-net-zero`, Link-Schlüssel, Adressen) bleiben, sichtbar ist nur der neue Name.
 */
describe("Finanzen invest statt finanzen.net zero", () => {
  it("die sichtbaren Namen in Depot, Krypto und der Kaufbar-Liste heißen Finanzen invest", () => {
    for (const a of [...brokerVergleich, ...kryptoVergleich, ...depotAnzeige, ...kryptoAnzeige]) {
      expect(a.name, a.id).not.toMatch(/finanzen\.net zero/i);
    }
    const namen = new Set(Object.values(ANLAGEN_KAUFBAR).flatMap((e) => e.kaufbar.map((k) => k.anbieter)));
    expect(namen.has("finanzen.net zero")).toBe(false);
    expect(namen.has("Finanzen invest")).toBe(true);
  });
});
