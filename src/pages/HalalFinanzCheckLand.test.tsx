import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HalalFinanzCheck from "@/pages/HalalFinanzCheck";
import { CHECK_SRC } from "@/data/halalFinanzCheck";
import { istGueltigeQuelle } from "@/lib/attribution";

/**
 * Halal-Finanz-Check für Besucher aus Österreich (VG21, Plan Schritt 9): keine Frage nach der Bank von heute, der Match nennt nur
 * Anbieter mit -at und Link aus der Länderliste, keine Prozent-Passung, oben die Zeile „Vergleich für Österreich · Deutschland
 * ansehen“. Deutsche Besucher sehen alles wie bisher (HalalFinanzCheck.test.tsx).
 */
const SAFARI = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit Safari/604.1";
const setzeBrowser = (zeitzone: string) => {
  Object.defineProperty(window.navigator, "languages", { value: ["de-DE"], configurable: true });
  Object.defineProperty(window.navigator, "userAgent", { value: SAFARI, configurable: true });
  const echt = Intl.DateTimeFormat;
  vi.spyOn(Intl, "DateTimeFormat").mockImplementation(((l?: string | string[], o?: Intl.DateTimeFormatOptions) => echt(l, { ...o, timeZone: zeitzone })) as never);
};

const zeige = (adresse: string) => {
  window.localStorage.setItem("fm_ab_check-depotfrage", "a");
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
    await tippeText("Neues Bankkonto");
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
    // Regel 20 (Variante A): Smartbroker+ ist in Österreich Nummer 1 der Formel, hat dort aber keinen Partnerlink. Es bleibt Match und bekommt den normalen Link
    // zur Website (kein /out/, kein Stern).
    const alle = screen.getAllByRole("link");
    const out = alle.map((a) => a.getAttribute("href") ?? "").filter((h) => h.startsWith("/out/"));
    // SEO117 (Österreich nach der Methodik Dezember, ohne Trading 212): Platz 1 Smartbroker+ und Platz 2 Trade Republic haben in Österreich beide keinen aktiven Partnerlink,
    // darum stehen beide mit normalem Link; ein /out/-Link kommt nur vor, wenn der zweite Eintrag einen aktiven hat.
    for (const h of out) expect(h).toMatch(/^\/out\/[a-z0-9-]+-at\?src=fchpat(z)?a$/);
    const normal = alle.filter((a) => a.hasAttribute("data-normaler-link"));
    expect(normal.length).toBeGreaterThanOrEqual(2);
    for (const a of normal) {
      expect(a.getAttribute("href")).toMatch(/^https:\/\/[a-z0-9.-]+$/);
      expect(a.getAttribute("rel")).toBe("nofollow noopener");
      expect(a.textContent).toMatch(/^Zu /);
      expect(a.textContent).not.toContain("*");
    }
    expect(container.querySelector("h1")?.textContent).toMatch(/Smartbroker\+/);
    expect(container.querySelector(".hc-auch-h")?.textContent).toBe("Passt auch gut");
    expect(container.querySelector(".hc-auch-fit")).toBeNull();
    expect(container.textContent).not.toMatch(/%|Prozent/);
    // Kein Partnerknopf mit Stern für Smartbroker+ (dort kein Partnerlink): sein Knopf ist der normale Link.
    expect(screen.queryByRole("link", { name: /Smartbroker\+ eröffnen\*/ })).toBeNull();
  });

  it("Deutschland wählen (?land=de) zeigt wieder den deutschen Check mit der Bank-Frage", async () => {
    setzeBrowser("Europe/Vienna");
    zeige("/check?art=konto&schritt=fragen&land=de");
    await tippeText("Neues Bankkonto");
    await tippeText("Fast nur mit Karte");
    expect(titel()).toBe("Bei welcher Bank bist du heute?");
  });

  it("Berlin: der deutsche Check wie bisher", async () => {
    setzeBrowser("Europe/Berlin");
    zeige("/check?art=konto&schritt=fragen");
    await tippeText("Neues Bankkonto");
    await tippeText("Fast nur mit Karte");
    expect(titel()).toBe("Bei welcher Bank bist du heute?");
  });
});
