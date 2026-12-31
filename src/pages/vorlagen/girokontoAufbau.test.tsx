import { act, fireEvent, render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** Entwürfe a1, a2 und a3 auf /vorlagen/girokonto-bonus: Schalter aus = Seite wie vorher, Schalter an = Baustein da und richtig. */
const ereignis = vi.fn();
let wahl: string | null = null;
vi.mock("@/lib/messung", () => ({ ereignis: (...a: unknown[]) => ereignis(...a), leseWahl: () => wahl }));
let land = "de";
vi.mock("@/lib/besucherLand", async (original) => ({ ...(await original<object>()), besucherLandJetzt: () => land }));

const { AUFBAU_KONTO } = await import("@/config/aufbauKonto");
const { default: GirokontoBonus } = await import("./GirokontoBonus");
const { vergissSpeicher } = await import("@/lib/rueckkehrKarte");
const { EIGENE_BANKEN } = await import("@/components/konto/EigeneBank");
const { bankNachId } = await import("@/data/bankSuche");

const AUS = { kontoOben: false, eigeneBank: false, rueckkehr: false, kontoFertig: false };
const LIVE = { ...AUFBAU_KONTO };

const zeige = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/vorlagen/girokonto-bonus"]}>
        <GirokontoBonus />
      </MemoryRouter>
    </HelmetProvider>,
  ).container;

let sicht: "visible" | "hidden" = "visible";
const setzeSicht = (s: "visible" | "hidden") => {
  sicht = s;
  act(() => void document.dispatchEvent(new Event("visibilitychange")));
};
/** Tipp auf den Knopf einer Karte, ohne dass jsdom den Partnerlink öffnet. */
const tippe = (c: HTMLElement, wo: string) => {
  const a = c.querySelector<HTMLAnchorElement>(wo)!;
  vi.stubGlobal("location", { ...window.location, assign: () => {} });
  a.addEventListener("click", (e) => e.preventDefault());
  fireEvent.click(a);
};

beforeEach(() => {
  Object.assign(AUFBAU_KONTO, AUS);
  ereignis.mockClear();
  wahl = null;
  land = "de";
  sicht = "visible";
  sessionStorage.clear();
  vergissSpeicher();
  vi.spyOn(document, "visibilityState", "get").mockImplementation(() => sicht);
  vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
  vi.stubGlobal("ResizeObserver", class { observe() {} unobserve() {} disconnect() {} });
});
afterEach(() => {
  Object.assign(AUFBAU_KONTO, LIVE);
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("alle Schalter aus", () => {
  it("die Seite trägt nichts von den Entwürfen und meldet die Ereignisse wie vorher", () => {
    const c = zeige();
    expect(c.querySelector("[data-bank-sprung], [data-eigene-bank], [data-rueckkehr], [id^='bank-'], #selbsttest")).toBeNull();
    expect(c.querySelector("[data-gb-versprechen]")!.textContent).toContain("So schneiden die drei im Vergleich ab.");
    expect(c.querySelector("[data-vk1-mass]")!.textContent).toContain("Filialen, wenn du Bargeld einzahlen willst");
    expect(c.innerHTML).not.toContain("scroll-mt-[72px]");
    tippe(c, "[data-vk1-hauptknopf] a");
    expect(ereignis).toHaveBeenCalledWith("partner_klick", { anbieter: "norisbank", knopf: "vk1noris", weg: "direkt", ziel: "anbieter", von: "girokonto-bonus", fassung: "vk1" });
    setzeSicht("hidden");
    setzeSicht("visible");
    expect(c.querySelector("[data-rueckkehr]")).toBeNull();
    expect(sessionStorage.getItem("fm-rueckkehr")).toBeNull();
  });
});

describe("a1: Vorspann und Sprung zur Bank", () => {
  beforeEach(() => void (AUFBAU_KONTO.kontoOben = true));

  it("sagt oben, dass alle drei ohne Zinsen sind und das alte Girokonto bleibt", () => {
    const kopf = zeige().querySelector("[data-gb-versprechen]")!;
    expect(kopf.textContent).toContain("Alle drei Girokonten sind ohne Zinsen. Dein altes Girokonto kannst du behalten.");
    expect(kopf.textContent).not.toContain("So schneiden die drei");
  });

  it("jeder Spaltenkopf führt zur Karte genau dieser Bank", () => {
    const c = zeige();
    const koepfe = [...c.querySelectorAll<HTMLAnchorElement>("thead a[data-bank-sprung]")];
    expect(koepfe.map((a) => a.getAttribute("href"))).toEqual(["#bank-norisbank", "#bank-bbbank", "#bank-consorsbank"]);
    for (const a of koepfe) {
      const ziel = c.querySelector(a.getAttribute("href")!)!;
      expect(ziel.getAttribute("data-bonus-karte")).toBe(a.dataset.bankSprung);
      expect(ziel.className).toContain("scroll-mt-[72px]");
    }
  });

  it("kein neuer Knopf zu einer Bank, die Reihenfolge bleibt; das Ereignis trägt a1", () => {
    const c = zeige();
    expect(c.querySelectorAll("a[rel~='sponsored']").length).toBe(4);
    expect([...c.querySelectorAll("[data-bonus-karte]")].map((k) => k.getAttribute("data-bonus-karte"))).toEqual(["norisbank", "bbbank-bettersmart", "consorsbank-girokonto"]);
    tippe(c, "[data-vk1-hauptknopf] a");
    expect(ereignis).toHaveBeenCalledWith("partner_klick", expect.objectContaining({ fassung: "vk1", aufbau: "a1" }));
  });
});

describe("a2: Bei welcher Bank bist du gerade?", () => {
  beforeEach(() => void (AUFBAU_KONTO.eigeneBank = true));

  it("steht direkt unter der Nummer 1, ist zu und lässt den ersten Bankknopf an seiner Stelle", () => {
    const c = zeige();
    const block = c.querySelector("[data-eigene-bank]")!;
    expect(block.previousElementSibling!.hasAttribute("data-vk1-nummer-eins")).toBe(true);
    expect(block.querySelector("table")).toBeNull();
    expect(c.querySelector("a[rel~='sponsored']")!.closest("[data-vk1-hauptknopf]")).not.toBeNull();
    expect(EIGENE_BANKEN.map((b) => b.name)).toEqual(EIGENE_BANKEN.map((b) => bankNachId(b.id)!.name));
  });

  const oeffne = async (id: string) => {
    const c = zeige();
    fireEvent.click(c.querySelector(`[data-eigene-bank-wahl="${id}"]`)!);
    await waitFor(() => expect(c.querySelector("[data-eigene-bank] table")).not.toBeNull(), { timeout: 20000 });
    const zeilen = [...c.querySelectorAll("[data-eigene-bank] tbody tr")].map((tr) => [...tr.children].map((z) => z.textContent));
    return { c, zeilen };
  };

  it("Sparkasse: Werte aus dem Selbsttest, Bargeld ohne Kreuz, danach der Knopf zur norisbank", async () => {
    const { c, zeilen } = await oeffne("grp-sparkasse");
    expect(zeilen).toEqual([
      ["Dispo", "Dispo an", "nur auf Antrag"],
      ["Kontoführung", "steht in deinem Kontoauszug", expect.stringMatching(/^0\s€$/)],
      ["Bargeld einzahlen", "je nach Sparkasse", "kostenlos"],
    ]);
    expect(c.querySelectorAll("[data-eigene-bank] tbody tr:nth-child(3) td:nth-child(2) svg").length).toBe(0);
    expect(c.querySelector("[data-eigene-bank-wahl='grp-sparkasse']")!.getAttribute("aria-pressed")).toBe("true");
    // Regel RN21: die grüne Meldung zum Tagesgeld steht direkt über jedem Girokonto-Knopf.
    expect(c.querySelector("[data-eigene-bank-knopf]")!.previousElementSibling!.getAttribute("data-giro-knopf-hinweis")).toBe("norisbank");
    tippe(c, "[data-eigene-bank-knopf] a");
    expect(ereignis).toHaveBeenCalledWith("partner_klick", expect.objectContaining({ anbieter: "norisbank", knopf: "vk1bank", aufbau: "a2" }));
  }, 30000);

  it("ING: sagt dazu, dass beide halal nutzbar sind (Satz aus dem Selbsttest)", async () => {
    const { c, zeilen } = await oeffne("ing");
    expect(zeilen.map((z) => z[0])).toEqual(["Kostenlos ab Geldeingang", "Girocard im Monat", "Bargeld einzahlen"]);
    expect(zeilen[0][2]).toBe("immer");
    expect(c.querySelector("[data-eigene-bank]")!.textContent).toContain("ING und norisbank: beide halal nutzbar");
  }, 30000);

  it("„andere“ führt sofort in den Selbsttest; aus Österreich ist der Block weg", () => {
    const c = zeige();
    expect(c.querySelector("[data-eigene-bank-wahl='andere']")!.getAttribute("href")).toBe("/check?start=2&a1=konto&src=vk1bank");
    land = "at";
    expect(zeige().querySelector("[data-eigene-bank]")).toBeNull();
  });
});

describe("a3 (r1): der Bankknopf fragt nach der Rückkehr", () => {
  let jetzt = 1_800_000_000_000;
  beforeEach(() => {
    AUFBAU_KONTO.rueckkehr = true;
    vi.spyOn(Date, "now").mockImplementation(() => jetzt);
  });
  const zurueck = (c: HTMLElement, sekunden = 40, knopf = "[data-vk1-hauptknopf] a") => {
    tippe(c, knopf);
    setzeSicht("hidden");
    jetzt += sekunden * 1000;
    setzeSicht("visible");
  };
  const karte = (c: HTMLElement) => c.querySelector<HTMLElement>("[data-rueckkehr]");
  const waehle = (c: HTMLElement, a: string) => {
    fireEvent.click(c.querySelector(`[data-rueckkehr-wahl='${a}']`)!);
    return karte(c)!;
  };

  it("steht am angetippten Knopf, sagt, wo man war, und lässt die anderen Knöpfe stehen", () => {
    const c = zeige();
    zurueck(c);
    expect(karte(c)!.closest("[data-vk1-hauptknopf]")).not.toBeNull();
    expect(karte(c)!.textContent).toContain("Du warst gerade bei der norisbank");
    expect(karte(c)!.textContent).toContain("Ist noch etwas offen?");
    expect(c.querySelectorAll("[data-rueckkehr]").length).toBe(1);
    expect(c.querySelector("[data-vk1-hauptknopf]")!.textContent).not.toContain("Bei norisbank eröffnen");
    expect(c.querySelector("[data-vk1-zweiter-knopf]")!.textContent).toContain("Bei norisbank eröffnen*");
    // „Weiter zur norisbank“ ist derselbe Partnerlink mit Stern.
    const weiter = karte(c)!.querySelector("a[rel~='sponsored']")!;
    expect(weiter.textContent).toContain("Weiter zur norisbank*");
    expect(weiter.getAttribute("href")).toBe(zeige().querySelector("[data-vk1-zweiter-knopf] a")!.getAttribute("href")!.replace("vk1noris2", "vk1noris"));
  });

  it("nicht beim bloßen Tabwechsel, nicht nach der BBBank, nicht unter 10 Sekunden", () => {
    const c = zeige();
    setzeSicht("hidden");
    jetzt += 60_000;
    setzeSicht("visible");
    expect(karte(c)).toBeNull();
    zurueck(c, 60, "[data-bonus-karte='bbbank-bettersmart'] a");
    expect(karte(c)).toBeNull();
    zurueck(c, 5);
    expect(karte(c)).toBeNull();
    setzeSicht("hidden");
    jetzt += 60_000;
    setzeSicht("visible");
    expect(karte(c)).toBeNull();
  });

  it("nach mehr als zwei Minuten und beim zweiten Mal fragt sie nach dem Antrag, ohne etwas zu behaupten", () => {
    const c = zeige();
    zurueck(c, 300);
    expect(karte(c)!.textContent).toContain("Hast du den Antrag abgeschickt?");
    expect(karte(c)!.textContent).toContain("Das sehe ich von hier aus nicht.");
    const ja = waehle(c, "ja");
    expect(ja.textContent).toContain("Ausweisen, falls das noch offen ist");
    expect(ja.querySelector("a")!.getAttribute("href")).toBe("/check?quelle=quiz&start=2&a1=invest&src=rueckkehr");
    vergissSpeicher();
    const d = zeige();
    zurueck(d, 40);
    expect(karte(d)!.dataset.rueckkehr).toBe("kurz");
    zurueck(d, 40, "[data-rueckkehr] a[rel~='sponsored']");
    expect(karte(d)!.textContent).toContain("Hast du den Antrag abgeschickt?");
    expect(waehle(d, "offen").textContent).toContain("Was ist noch offen?");
  });

  it("die Antworten zeigen belegte Sätze und bestehende Wege; „selbstständig“ wird nie gemeldet", () => {
    const c = zeige();
    zurueck(c);
    ereignis.mockClear();
    const selbst = waehle(c, "selbst");
    expect(selbst.textContent).toContain("Die Norisbank nimmt nur Privatpersonen, die nicht selbstständig sind.");
    expect(selbst.querySelector("a")!.getAttribute("href")).toBe("/vergleich/geschaeftskonto");
    expect(selbst.querySelector("a")!.closest(".ph-no-capture")).not.toBeNull();
    expect(ereignis).not.toHaveBeenCalled();
    fireEvent.click([...selbst.querySelectorAll("button")].find((b) => b.textContent === "Etwas anderes")!);
    expect(c.querySelector("[data-rueckkehr-wahl='selbst']")!.classList.contains("ph-no-capture")).toBe(true);
    const ausweis = waehle(c, "ausweis");
    expect(ausweis.textContent).toContain("Video-Ident oder Post-Ident");
    expect(ausweis.querySelector("a[href='/vorlagen/girokonto-fertig']")).toBeNull(); // Abhakliste (a4) ist aus
    expect(ereignis).toHaveBeenCalledWith("rueckkehr_karte", { was: "ausweis", dauer: "kurz", stelle: "vk1noris" });
    fireEvent.click([...ausweis.querySelectorAll("button")].find((b) => b.textContent === "Etwas anderes")!);
    const zinsen = waehle(c, "zinsen");
    // Regel RN21: die grüne Meldung zum Tagesgeld steht direkt über dem Knopf.
    expect(zinsen.querySelector("[data-giro-knopf-hinweis='norisbank']")).not.toBeNull();
  });

  it("kennt die Bank, die man vorher angetippt hat", () => {
    AUFBAU_KONTO.eigeneBank = true;
    const c = zeige();
    fireEvent.click(c.querySelector("[data-eigene-bank-wahl='grp-sparkasse']")!);
    zurueck(c);
    expect(waehle(c, "schaue").textContent).toContain("Weiter unten steht Sparkasse neben der norisbank.");
    expect(c.querySelector("[data-rueckkehr] a[href='#eigene-bank']")).not.toBeNull();
    expect(c.querySelector("#eigene-bank")).not.toBeNull();
  });

  it("verweist auf die Abhakliste, sobald a4 an ist", () => {
    AUFBAU_KONTO.kontoFertig = true;
    const c = zeige();
    zurueck(c);
    expect(waehle(c, "ausweis").querySelector("a")!.getAttribute("href")).toBe("/vorlagen/girokonto-fertig");
  });

  it("einmal weggetippt ist der alte Knopf wieder da und bleibt", () => {
    const c = zeige();
    zurueck(c);
    fireEvent.click(c.querySelector("[data-rueckkehr-zu]")!);
    expect(karte(c)).toBeNull();
    expect(c.querySelector("[data-vk1-hauptknopf]")!.textContent).toContain("Bei norisbank eröffnen*");
    zurueck(c);
    expect(karte(c)).toBeNull();
  });

  it("ohne Cookie-Ja kommt nichts aufs Gerät, mit Ja übersteht der Merker ein neues Laden", () => {
    tippe(zeige(), "[data-vk1-hauptknopf] a");
    setzeSicht("hidden");
    expect(sessionStorage.getItem("fm-rueckkehr")).toBeNull();
    setzeSicht("visible");
    vergissSpeicher();
    wahl = "ja";
    const c = zeige();
    expect(karte(c)).toBeNull();
    tippe(c, "[data-vk1-hauptknopf] a");
    act(() => void window.dispatchEvent(new Event("pagehide")));
    vergissSpeicher();
    jetzt += 40_000;
    expect(karte(zeige())).not.toBeNull();
    // Widerruf: der alte Merker zählt nicht mehr.
    wahl = "nein";
    vergissSpeicher();
    expect(karte(zeige())).toBeNull();
    expect(sessionStorage.getItem("fm-rueckkehr")).toBeNull();
  });

  it("aus Österreich keine Rückfrage", () => {
    land = "at";
    const c = zeige();
    zurueck(c);
    expect(karte(c)).toBeNull();
  });
});
