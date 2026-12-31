import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HalalFinanzCheck from "@/pages/HalalFinanzCheck";
import { CHECK_SRC } from "@/data/halalFinanzCheck";
import { istGueltigeQuelle } from "@/lib/attribution";

/** Diese Datei prüft die Fassung mit allen Schaltern aus (src/config/checkAusbau.ts), auf die sich jederzeit zurückschalten lässt. Live seit 31.12.2026: HalalFinanzCheckAusbau.test.tsx. */
vi.mock("@/config/checkAusbau", () => {
  const aus = { start: false, kurz: false, dokument: false, mail: false };
  return { CHECK_AUSBAU: aus, checkAusbau: () => aus };
});

/**
 * Halal-Finanz-Check für Besucher aus Österreich (VG21, Plan Schritt 9): keine Frage nach der Bank von heute, der Match nennt nur
 * Anbieter mit -at und Link aus der Länderliste, keine Prozent-Passung, oben die Zeile „Vergleich für Österreich · Deutschland
 * ansehen“. Deutsche Besucher sehen alles wie bisher (HalalFinanzCheck.test.tsx).
 */
const SAFARI = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit Safari/604.1";
const setzeBrowser = (zeitzone: string) => {
  Object.defineProperty(window.navigator, "languages", { value: [zeitzone === "Europe/Vienna" ? "de-AT" : zeitzone === "Europe/Zurich" ? "de-CH" : "de-DE"], configurable: true });
  Object.defineProperty(window.navigator, "userAgent", { value: SAFARI, configurable: true });
  const echt = Intl.DateTimeFormat;
  vi.spyOn(Intl, "DateTimeFormat").mockImplementation(((l?: string | string[], o?: Intl.DateTimeFormatOptions) => echt(l, { ...o, timeZone: zeitzone })) as never);
};

const zeige = (adresse: string) => {
  window.history.replaceState(null, "", "?ab=a");
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[adresse]}>
        <HalalFinanzCheck />
      </MemoryRouter>
    </HelmetProvider>,
  );
};

const tippeText = async (text: string | RegExp) => {
  fireEvent.click(screen.getByText(text).closest("button")!);
  await act(async () => {
    vi.advanceTimersByTime(300);
  });
};
const titel = () => screen.getByRole("heading", { level: 1 }).textContent;
const lade = async () => {
  // Das Österreich-Modul (src/data/landCheck.ts) lädt dynamisch; die Fake-Zeit läuft währenddessen weiter.
  await act(async () => {
    await vi.dynamicImportSettled();
    vi.advanceTimersByTime(50);
  });
};

beforeEach(() => {
  vi.useFakeTimers();
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  document.cookie = "fm_land=; Max-Age=0; Path=/";
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  window.localStorage.clear();
});

describe("Check in Österreich (VG21)", () => {
  it("Bankkonto: keine Frage nach der Bank, Match nur mit -at, Zeile oben, keine Prozent-Passung", async () => {
    setzeBrowser("Europe/Vienna");
    const { container } = zeige("/check?art=konto&quelle=boykottliste&schritt=fragen");
    await lade();
    await tippeText("Neues Girokonto");
    await tippeText("Fast nur mit Karte");
    await lade();
    // Keine Frage „Bei welcher Bank bist du heute?“, gleich das Ergebnis.
    expect(titel()).toMatch(/^Dein Ergebnis: ein Girokonto bei /);
    expect(container.textContent).not.toMatch(/Bei welcher Bank/);
    // Zeile über dem Match.
    const zeile = container.querySelector("[data-land-zeile='at']")!;
    expect(zeile.textContent).toBe("Vergleich für Österreich · Deutschland ansehen");
    // Links: nur /out/…-at mit gültiger Kennung, nie ein deutscher Kurzname.
    const links = screen.getAllByRole("link").map((a) => a.getAttribute("href") ?? "");
    const out = links.filter((h) => h.startsWith("/out/"));
    expect(out.length).toBeGreaterThanOrEqual(2);
    for (const h of out) {
      expect(h).toMatch(/^\/out\/[a-z0-9-]+-at\?src=fcboat(z)?a$/);
      expect(CHECK_SRC.test(h.split("src=")[1]), h).toBe(true);
      expect(istGueltigeQuelle(h.split("src=")[1]), h).toBe(true);
    }
    // Weder Ring noch Prozent, keine deutschen Anbieter.
    expect(container.querySelector(".hc-erg-ring")).toBeNull();
    expect(container.textContent).not.toMatch(/Prozent|%|norisbank|BBBank|Übereinstimmung/);
    // Vergleich im Land.
    expect(links).toContain("/at/vergleich/girokonto");
  });

  it("Depot: Match und „Passt auch gut“ mit -at und aktivem Link, nie ein deutscher Anbieter", async () => {
    setzeBrowser("Europe/Vienna");
    const { container } = zeige("/check?art=depot&schritt=fragen");
    await lade();
    await tippeText("Depot zum Investieren");
    await tippeText("Nein, noch nicht");
    await tippeText("ETFs");
    await tippeText("Möglichst niedrige Kosten");
    await lade();
    expect(titel()).toMatch(/^Dein Ergebnis: ein Depot bei /);
    // LG3e (Elias 22.12.2026: „alles wo wir keinen Partnerlink haben, auch nicht dahinführen“): Match und „Passt auch gut“ führen nur über einen aktiven
    // österreichischen Partnerlink. Smartbroker+ hat seit LG3b (27.12.2026) einen, Trade Republic keinen und steht darum nicht im Check, kein normaler Link.
    const alle = screen.getAllByRole("link");
    const out = alle.map((a) => a.getAttribute("href") ?? "").filter((h) => h.startsWith("/out/"));
    expect(out.length).toBeGreaterThanOrEqual(1);
    for (const h of out) expect(h).toMatch(/^\/out\/[a-z0-9-]+-at\?src=fchpat(z)?a$/);
    expect(alle.filter((a) => a.hasAttribute("data-normaler-link"))).toHaveLength(0);
    expect(container.querySelector("h1")?.textContent).not.toMatch(/Trade Republic/);
    expect(container.querySelector(".hc-auch-h")?.textContent).toBe("Passt auch gut");
    expect(container.querySelector(".hc-auch-fit")).toBeNull();
    expect(container.textContent).not.toMatch(/%|Prozent/);
    expect(screen.queryByRole("link", { name: /Trade Republic/ })).toBeNull();
  });

  it("Deutschland wählen (?land=de) zeigt wieder den deutschen Check mit der Bank-Frage", async () => {
    setzeBrowser("Europe/Vienna");
    zeige("/check?art=konto&schritt=fragen&land=de");
    await tippeText("Neues Girokonto");
    await tippeText("Fast nur mit Karte");
    expect(titel()).toBe("Bei welcher Bank bist du heute?");
  });

  it("DE-Auswahl aus CH-Browser trägt land=de am tatsächlichen Match-Link für neue Tabs", async () => {
    setzeBrowser("Europe/Zurich");
    document.cookie = "fm_land=ch; Path=/";
    zeige("/check?art=konto&schritt=fragen&land=de");
    await tippeText("Neues Girokonto");
    await tippeText("Fast nur mit Karte");
    await tippeText("Noch kein Konto");
    expect(titel()).toBe("Dein Ergebnis: ein kostenloses Girokonto bei norisbank");
    const links = screen.getAllByRole("link").map((a) => a.getAttribute("href") ?? "").filter((h) => h.startsWith("/out/"));
    expect(links.length).toBeGreaterThan(0);
    expect(links.every((h) => h.includes("land=de") && h.includes("src="))).toBe(true);
  });

  /** LGC 13: In der Schweiz empfehlen wir für Depot und Gold noch keinen Anbieter. Vorher endete der Check dort auf einer leeren Seite. */
  for (const [anlage, wunsch, ziel] of [
    ["ETFs", "Möglichst niedrige Kosten", "/ch/vergleich/depot"],
    ["Gold und Silber", "Nur Gold", "/ch/vergleiche"],
  ]) {
    it(`Schweiz, ${anlage}: statt einer leeren Seite der Weg zum Vergleich und ein Neustart`, async () => {
      setzeBrowser("Europe/Zurich");
      const { container } = zeige("/check?art=depot&schritt=fragen&land=ch");
      await lade();
      await tippeText("Depot zum Investieren");
      await tippeText("Nein, noch nicht");
      await tippeText(anlage);
      await tippeText(wunsch);
      await lade();
      expect(container.querySelector("[data-land-ohne-match]")).not.toBeNull();
      expect(titel()).toMatch(/die Schweiz/);
      const links = [...container.querySelectorAll("[data-land-ohne-match] a")].map((a) => a.getAttribute("href") ?? "");
      expect(links).toContain(ziel);
      expect(links.filter((h) => h.startsWith("/out/"))).toHaveLength(0);
      expect(container.textContent).not.toMatch(/in Schweiz|für Schweiz/);
      await tippeText("Check neu starten");
      expect(titel()).toBe("Was suchst du gerade?");
    });
  }

  it("Berlin: der deutsche Check wie bisher", async () => {
    setzeBrowser("Europe/Berlin");
    zeige("/check?art=konto&schritt=fragen");
    await tippeText("Neues Girokonto");
    await tippeText("Fast nur mit Karte");
    expect(titel()).toBe("Bei welcher Bank bist du heute?");
  });
});
