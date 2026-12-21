import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Layout from "@/components/site/Layout";
import { nichtIndexiert, alleRouten, bewusstDraussen } from "@/data/routen";
import { ereignis } from "@/lib/messung";
import Links from "@/pages/Links";

vi.mock("@/lib/messung", async (original) => ({ ...(await original<typeof import("@/lib/messung")>()), ereignis: vi.fn() }));

/**
 * VW6 (16.12.2026, Elias: „Instagram-Bio: eine schlichte Link-Seite auf finanzmuslim.com (Vergleich Deutschland, Vergleich Österreich,
 * Vergleich Schweiz, Impressum)“).
 */
const zeige = () =>
  render(
    <MemoryRouter initialEntries={["/links"]}>
      <Layout>
        <Links />
      </Layout>
    </MemoryRouter>,
  );

beforeEach(() => {
  document.cookie = "fm_land=; Max-Age=0; Path=/";
  vi.mocked(ereignis).mockClear();
});

describe("Link-Seite /links (VW6)", () => {
  it("drei große Knöpfe mit Flagge auf die Vergleiche mit src=bio, darunter klein das Impressum", () => {
    const { container } = zeige();
    const knoepfe = [...container.querySelectorAll("[data-links-knopf]")] as HTMLAnchorElement[];
    expect(knoepfe.map((a) => a.textContent)).toEqual(["Vergleich Deutschland", "Vergleich Österreich", "Vergleich Schweiz"]);
    expect(knoepfe.map((a) => a.getAttribute("href"))).toEqual(["/vergleiche?src=bio", "/at/vergleiche?src=bio", "/ch/vergleiche?src=bio"]);
    for (const a of knoepfe) expect(a.querySelector("svg"), a.textContent ?? "").toBeTruthy();
    expect(screen.getByRole("link", { name: "Impressum" }).getAttribute("href")).toBe("/impressum");
  });

  it("oben die Wortmarke und ein Satz, ohne Menü und ohne Guide-Leiste", () => {
    const { container } = zeige();
    expect(container.querySelectorAll("header, nav").length).toBe(0);
    expect(screen.queryAllByText(/Halal Starter Guide/)).toHaveLength(0);
    expect(screen.getAllByText("finanzmuslim")).toHaveLength(1);
    expect(container.querySelector("p")!.textContent).toBe("Wähle dein Land und finde Girokonto und Depot.");
  });

  it("kein Gedankenstrich im Text", () => {
    const { container } = zeige();
    expect(container.textContent).not.toMatch(/[–—]/);
  });

  it("der Klick merkt das Land und misst land_wechsel mit stelle links", () => {
    const { container } = zeige();
    fireEvent.click(container.querySelector('[data-links-knopf="ch"]')!);
    expect(document.cookie).toContain("fm_land=ch");
    expect(ereignis).toHaveBeenCalledWith("land_wechsel", { nach: "ch", stelle: "links" });
  });

  it("noindex, nicht in der Sitemap", () => {
    zeige();
    expect(document.head.querySelector('meta[name="robots"]')!.getAttribute("content")).toMatch(/^noindex/);
    expect(alleRouten().some((r) => r.pfad === "/links")).toBe(false);
    expect(nichtIndexiert).toContain("/links");
    expect(bewusstDraussen.some((r) => r.pfad === "/links")).toBe(true);
  });
});
