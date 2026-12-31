import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import DokumentAngebot, { angebotSatz } from "@/components/dokument/DokumentAngebot";
import { dokumentAus } from "@/data/vergleichsDokument";
import { antwortenAus, vergleichLesen, vergleichMerken } from "@/lib/meinVergleich";
import { gemerktLesen } from "@/lib/merken";
import MeinVergleich from "@/pages/MeinVergleich";

const senden = vi.hoisted(() => vi.fn(async () => undefined));
vi.mock("@/lib/optin", async (orig) => ({ ...(await orig<typeof import("@/lib/optin")>()), optinAnmelden: senden }));

const CODE = "k1.karte.grp-sparkasse";
const Ort = () => <output data-testid="ort">{useLocation().pathname}</output>;
const zeige = (eintrag: string | { pathname: string; search?: string; state?: unknown }, an = true, code = CODE) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[eintrag]}>
        <Routes>
          <Route path="/check" element={<DokumentAngebot antworten={antwortenAus(code)!} />} />
          <Route path="/check/vergleich" element={<MeinVergleich an={an} />} />
        </Routes>
        <Ort />
      </MemoryRouter>
    </HelmetProvider>,
  );

beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = vi.fn();
  senden.mockClear();
});

describe("Angebot unter dem kleinen Ergebnis", () => {
  it("sagt, was kommt, und öffnet nach der Adresse sofort das eigene Dokument", async () => {
    zeige("/check");
    expect(screen.getByText(/Sparkasse und fünf Girokonten in 20 Punkten/)).toBeTruthy();
    expect(screen.getByText(/Du bekommst dein Dokument und danach ein paar Mails von mir, abmelden geht jederzeit/)).toBeTruthy();
    expect(screen.queryByRole("checkbox")).toBeNull();
    fireEvent.change(screen.getByLabelText("Vorname"), { target: { value: "elif" } });
    fireEvent.change(screen.getByLabelText("E-Mail-Adresse"), { target: { value: "elif@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Schick mir den Vergleich/ }));
    await screen.findByRole("heading", { level: 1, name: "Elif, dein Girokonto-Vergleich" });
    expect(vergleichLesen()?.code).toBe(CODE);
    expect(gemerktLesen()?.geholt).toContain("vergleich-girokonto");
    // Der Versand ist aus, bis Make und MailerLite die Kennung kennen.
    expect(senden).not.toHaveBeenCalled();
  });
  it("verspricht Schritte nur, wenn das Dokument welche zeigt", () => {
    let schon = 0;
    for (const code of [CODE, "k1.karte.-", "k1.karte.norisbank", "k1.bar.norisbank", "k1.karte.grp-norisbank", "d1.nein.etf.mix.-.-", "d1.ja.etf.mix.scalable.-", "d1.ja.etf.mix.smartbroker.-", "d1.ja.offen.kosten.scalable.-"]) {
      const a = antwortenAus(code);
      const d = a && dokumentAus(a);
      if (!d) continue;
      if (d.schonDa) schon++;
      expect([code, /jeder Schritt/.test(angebotSatz(d))]).toEqual([code, !d.schonDa]);
      expect(angebotSatz(d)).toMatch(/^[A-ZÄÖÜ]|^[a-z]+bank/);
    }
    expect(schon).toBeGreaterThan(0);
  });
  it("lässt eine falsche Adresse nicht durch und speichert dann nichts", () => {
    zeige("/check");
    fireEvent.change(screen.getByLabelText("E-Mail-Adresse"), { target: { value: "elif" } });
    fireEvent.click(screen.getByRole("button", { name: /Schick mir den Vergleich/ }));
    expect(screen.getByRole("alert").textContent).toMatch(/gültige E-Mail/);
    expect(vergleichLesen()).toBeNull();
    expect(screen.getByTestId("ort").textContent).toBe("/check");
  });
});

describe("/check/vergleich", () => {
  it("zeigt ohne bekannte Antworten nie eine leere Seite, sondern den Weg in den Selbsttest", () => {
    zeige("/check/vergleich?art=depot");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Der große Depot-Vergleich");
    expect(screen.getByRole("link", { name: /Selbsttest starten/ }).getAttribute("href")).toContain("/check?quelle=vergleich");
    expect(screen.queryByText(/passt zu dir/)).toBeNull();
    // Nie Antworten in den Mund legen, die niemand gegeben hat.
    expect(document.querySelector(".vd-chat")).toBeNull();
    expect(screen.queryByText("dir wichtig")).toBeNull();
    expect(screen.queryByText("Für dich")).toBeNull();
  });
  it("merkt sich Häkchen und löscht alles vom Gerät", () => {
    vergleichMerken(CODE);
    zeige("/check/vergleich?art=konto");
    fireEvent.click(screen.getByRole("checkbox", { name: /Ausweis bereitlegen/ }));
    expect(vergleichLesen()?.erledigt).toEqual(["ausweis"]);
    fireEvent.click(screen.getByRole("button", { name: "Von diesem Gerät löschen" }));
    expect(vergleichLesen()).toBeNull();
    expect(screen.queryByRole("button", { name: "Von diesem Gerät löschen" })).toBeNull();
  });
  it("öffnet aus der Mail zum Girokonto das Girokonto, auch wenn danach der Depot-Test kam", () => {
    vergleichMerken(CODE);
    vergleichMerken("d1.nein.etf.mix.-.50bis200");
    zeige("/check/vergleich?art=konto");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(/Girokonto-Vergleich/);
    expect(within(document.querySelector(".vd-tabelle") as HTMLElement).getAllByText("Heute").length).toBeGreaterThan(0);
  });
  it("ein geteilter Link schreibt nichts auf das Gerät", () => {
    zeige({ pathname: "/check/vergleich", state: { code: CODE } });
    fireEvent.click(screen.getByRole("checkbox", { name: /Ausweis bereitlegen/ }));
    expect(window.localStorage.length).toBe(0);
    expect(within(document.querySelector(".vd-tabelle") as HTMLElement).getAllByText("Heute").length).toBeGreaterThan(0);
  });
  it("rechnet die eigene Gebühr um", () => {
    zeige({ pathname: "/check/vergleich", state: { code: CODE } });
    expect(document.querySelector("[data-spar-jahr]")?.textContent).toMatch(/119,40/);
    fireEvent.change(screen.getByRole("slider"), { target: { value: "5" } });
    expect(document.querySelector("[data-spar-jahr]")?.textContent).toMatch(/^60/);
  });
  it("führt mit Schalter aus auf den Selbsttest", async () => {
    zeige("/check/vergleich", false);
    await waitFor(() => expect(screen.getByTestId("ort").textContent).toBe("/check"));
  });
});
