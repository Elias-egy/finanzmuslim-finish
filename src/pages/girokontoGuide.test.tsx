import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { KONTO_LEAD } from "@/data/kontoLeadMagnets";
import { optinAdressen, optinFreebie } from "@/data/optin";
import { festeRouten, nichtIndexiert } from "@/data/routen";
import { istGueltigeQuelle } from "@/lib/attribution";
import { merken } from "@/lib/merken";
import { EINWILLIGUNG } from "@/lib/optin";
import Danke from "./Danke";
import GirokontoGuide from "./GirokontoGuide";

// GG1 (20.12.2026): Anmeldeseite und Danke-Seite des Girokonto Guide, gleiche Form wie /guide und /danke/guide.
const Ort = () => <p data-testid="ort">{useLocation().pathname}</p>;

const zeige = (pfad = "/girokonto-guide") =>
  render(
    <MemoryRouter initialEntries={[pfad]}>
      <Ort />
      <Routes>
        <Route path="/girokonto-guide" element={<GirokontoGuide />} />
        <Route path="/danke/:freebie" element={<Danke />} />
      </Routes>
    </MemoryRouter>,
  );

describe("Seite /girokonto-guide", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("ist noindex, nicht in der Sitemap und nicht in llms.txt", () => {
    expect(nichtIndexiert).toContain("/girokonto-guide");
    expect(festeRouten.some((x) => x.pfad === "/girokonto-guide")).toBe(false);
    expect(readFileSync("public/llms.txt", "utf8")).not.toContain("/girokonto-guide");
    expect(optinAdressen()).not.toContain("/gratis/girokonto-guide");
    expect(optinAdressen()).toContain("/danke/girokonto-guide");
  });

  it("zeigt wie /guide: Überschrift Satz, blätternder Guide, Vorname, E-Mail, ein Knopf, Datenschutz-Satz, kein Häkchen", () => {
    const { container } = zeige();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Girokonto ohne Zinsen in unter 15 Minuten");
    expect(screen.getByRole("img", { name: /Girokonto Guide/ })).toBeTruthy();
    expect(screen.getByLabelText("Vorname")).toBeTruthy();
    expect(screen.getByLabelText("E-Mail-Adresse")).toBeTruthy();
    expect(screen.getByRole("button", { name: /^Guide schicken$/ })).toBeTruthy();
    expect(container.querySelector("input[type=checkbox]")).toBeNull();
    expect(container.textContent).toMatch(/Mit dem Absenden hast du die Datenschutzerklärung zur Kenntnis genommen/);
    expect(container.textContent).not.toMatch(/Newsletter|Bankkonto|[–—]/);
    // Das Layout setzt main, die Seite bringt kein zweites mit.
    expect(container.querySelector("main")).toBeNull();
  });

  it("schickt nach Vorname und E-Mail direkt auf /danke/girokonto-guide, freebie „girokonto-guide“", async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, status: 200, text: async () => "{}" }));
    vi.stubGlobal("fetch", fetchMock);
    zeige();
    fireEvent.change(screen.getByLabelText("Vorname"), { target: { value: "lea" } });
    fireEvent.change(screen.getByLabelText("E-Mail-Adresse"), { target: { value: "lea@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /^Guide schicken$/ }));
    await waitFor(() => expect(screen.getByTestId("ort").textContent).toBe("/danke/girokonto-guide"));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain("hook.eu1.make.com");
    expect(JSON.parse(init.body as string)).toMatchObject({ email: "lea@example.com", vorname: "lea", freebie: "girokonto-guide" });
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Glückwunsch, Lea!");
  });

  it("zeigt Wiederkehrern leere Felder und die letzte Adresse nur als Vorschlag zum Antippen (GG2-10)", () => {
    merken({ email: "lea@example.com", vorname: "Lea", einwilligung: EINWILLIGUNG, freebie: "guide" });
    zeige();
    const mail = screen.getByLabelText("E-Mail-Adresse") as HTMLInputElement;
    expect(mail.value).toBe("");
    expect(screen.queryByText("lea@example.com")).toBeNull();
    fireEvent.focus(mail);
    fireEvent.click(screen.getByRole("button", { name: "lea@example.com" }));
    expect(mail.value).toBe("lea@example.com");
    expect((screen.getByLabelText("Vorname") as HTMLInputElement).value).toBe("Lea");
    expect(screen.queryByRole("button", { name: "lea@example.com" })).toBeNull();
    fireEvent.change(mail, { target: { value: "andere@example.com" } });
    expect(mail.value).toBe("andere@example.com");
  });
});

describe("Danke-Seite Girokonto Guide", () => {
  it("bestätigt groß, nennt den Bestätigungslink und genau einen nächsten Schritt", () => {
    const { container } = zeige("/danke/girokonto-guide");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Glückwunsch!");
    expect(container.textContent).toContain("Dein Girokonto Guide ist da. Öffne ihn gleich hier.");
    // YT178: der Guide geht sofort auf, auch ohne Bestätigung.
    expect(screen.getByRole("link", { name: /^Guide öffnen$/ }).getAttribute("href")).toBe(KONTO_LEAD["girokonto-guide"].pdf);
    expect(container.textContent).toContain("Schau bei Gmail unter „Werbung“");
    expect(container.textContent).toContain("Steht dort ein Bestätigungslink, tippe einmal darauf.");
    expect(container.textContent).toContain(KONTO_LEAD["girokonto-guide"].pdfZeile);
    expect(screen.getAllByRole("link", { name: /Selbsttest starten/ })).toHaveLength(1);
    expect(container.textContent).not.toMatch(/Bankkonto|[–—]/);
  });
});

describe("Girokonto Guide: Daten", () => {
  it("Name, Knopf und PDF stimmen, das PDF liegt in public/guides", () => {
    const g = optinFreebie("girokonto-guide")!;
    expect(g.name).toBe("Girokonto Guide");
    expect(g.knopf).toBe("Guide schicken");
    expect(g.direkt).toBe(true);
    expect(KONTO_LEAD["girokonto-guide"].pdf).toBe("/guides/finanzmuslim-girokonto-guide.pdf");
    expect(readFileSync("public/guides/finanzmuslim-girokonto-guide.pdf").subarray(0, 5).toString()).toBe("%PDF-");
  });

  it("die Zählkennungen der drei Knöpfe im PDF sind gültig", () => {
    for (const s of ["ggnoris", "ggbb", "ggcons", "pdf"]) expect(istGueltigeQuelle(s), s).toBe(true);
  });
});
