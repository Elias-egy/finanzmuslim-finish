import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { kontoDetail } from "@/data/kontoDetail";
import KontoDetail from "./KontoDetail";
import GirokontoGuide from "./GirokontoGuide";
import GirokontoCheck from "./GirokontoCheck";
import NorisbankNummerEins from "./NorisbankNummerEins";

// YT13 (06.12.2026): Detailseiten und Anmeldeseiten der zwei YouTube-Videos (Skripte der Agentur ScaleRetain vom 05.12.2026).
const zeige = (el: React.ReactElement, pfad = "/x") => render(<MemoryRouter initialEntries={[pfad]}>{el}</MemoryRouter>);

describe("Detailseite KT Bank", () => {
  it("zeigt Platz, Note und woran die KT Bank Punkte verliert, ohne Partnerknopf und ohne Halal-Urteil", () => {
    const d = kontoDetail("kt-bank");
    const { container } = zeige(<KontoDetail slug="kt-bank" />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain("KT Bank GiroKonto");
    expect(container.querySelector("[data-konto-platz]")?.textContent).toContain(`Platz ${d.platz} von ${d.von}`);
    expect(container.querySelector("[data-konto-platz]")?.textContent).toContain(d.note);
    expect(screen.getByText("Wo Punkte fehlen")).toBeTruthy();
    expect(container.querySelectorAll("[data-konto-verlust]").length).toBe(d.verluste.length);
    expect(container.querySelector("a[rel~=sponsored]")).toBeNull();
    expect(screen.getByText(/Ein Halal-Urteil gebe ich hier nicht ab/)).toBeTruthy();
    expect(container.textContent).not.toMatch(/[—–]/);
    expect(container.textContent).not.toMatch(/Bankkonto/);
  });
});

describe("Detailseiten Consorsbank, BBBank, Trade Republic", () => {
  it("Consorsbank und BBBank haben einen Partnerknopf mit gültiger Zählkennung, Trade Republic keinen", () => {
    const c = zeige(<KontoDetail slug="consorsbank" />);
    const knopf = c.container.querySelector("a[rel~=sponsored]") as HTMLAnchorElement;
    expect(knopf.getAttribute("href")).toBe("/out/consorsbank-girokonto?src=yt13cons1");
    expect(c.container.querySelector("[data-konto-praemie]")?.textContent).toContain("200");
    c.unmount();
    const b = zeige(<KontoDetail slug="bbbank" />);
    expect((b.container.querySelector("a[rel~=sponsored]") as HTMLAnchorElement).getAttribute("href")).toBe("/out/bbbank-bettersmart?src=yt13bb1");
    expect(b.container.querySelector("[data-konto-praemie]")?.textContent).toContain("50");
    b.unmount();
    const t = zeige(<KontoDetail slug="trade-republic" />);
    expect(t.container.querySelector("a[rel~=sponsored]")).toBeNull();
    expect(t.container.querySelector("[data-werbehinweis]")).toBeNull();
  });
});

describe("Norisbank: zwei Konten, eine Bank", () => {
  it("zeigt das Top-Girokonto und das Girokonto Plus getrennt, mit der Angabe zu den Zinsen", () => {
    const { container } = zeige(<NorisbankNummerEins />);
    const plus = container.querySelector("[data-noris-plus]");
    const top = container.querySelector("[data-noris-top]");
    expect(plus?.textContent).toContain("Girokonto Plus");
    expect(plus?.textContent).toContain("Zinsen auf dein Guthaben");
    expect(plus?.textContent).toContain("0,05");
    expect(plus?.textContent).toContain("Davon rate ich ab");
    expect(top?.textContent).toContain("Keine Zinsen auf dein Guthaben");
  });
});

describe("So entsteht die Note (YT13-04)", () => {
  it("Norisbank: Halal, Kosten und Ergebnis in einer Reihe, die echte gerechnete Note 5,0 ohne Satz zur festgelegten Note", () => {
    const { container } = zeige(<NorisbankNummerEins />);
    const reihe = container.querySelector("[data-note-reihe]");
    expect(reihe?.querySelector("[data-note-kachel=halal]")?.textContent).toContain("5 von 5");
    expect(reihe?.querySelector("[data-note-kachel=kosten]")?.textContent).toContain("88 von 88 Punkten");
    expect(reihe?.querySelector("[data-note-kachel=kosten]")?.textContent).toContain("Es fehlt kein Punkt");
    expect(reihe?.querySelector("[data-note-kachel=kosten]")?.textContent).toContain("ohne Bedingung");
    expect(reihe?.querySelector("[data-note-kachel=ergebnis]")?.textContent).toContain("5,0");
    // YT13-10 (Elias: „Wir können ja echt die echten Noten machen“): kein Satz „Rechnerisch käme …“, keine festgelegte Note.
    expect(container.querySelector("[data-note-festgelegt]")).toBeNull();
    expect(container.textContent).not.toMatch(/Rechnerisch käme|lege ich selbst fest/);
    expect(container.textContent).not.toMatch(/[—–]/);
  });

  it("KT Bank: Halal-Extra als vierte Kachel, Kosten nennen die größten fehlenden Posten, keine festgelegte Note", () => {
    const { container } = zeige(<KontoDetail slug="kt-bank" />);
    expect(container.querySelector("[data-note-reihe] [data-note-kachel=extra]")?.textContent).toContain("halber Stern");
    const kosten = container.querySelector("[data-note-kachel=kosten]")?.textContent ?? "";
    expect(kosten).toMatch(/Es fehlen \d+ Punkte\./);
    expect(container.querySelector("[data-note-abzuege]")?.textContent).toMatch(/Abzüge bei den Kosten: 20 Punkte, weil es keine Girocard gibt/);
    expect(container.querySelector("[data-note-festgelegt]")).toBeNull();
  });

  it("Consorsbank: die gerechnete 4,8 kommt über die Kostenpunkte (Kontoführung nur mit Bedingung, kein Einzahlen), ohne Satz zur festgelegten Note", () => {
    const { container } = zeige(<KontoDetail slug="consorsbank" />);
    expect(container.querySelector("[data-note-kachel=kosten]")?.textContent).toContain("81 von 88 Punkten");
    const abzug = container.querySelector("[data-note-abzuege]")?.textContent ?? "";
    expect(abzug).toContain("4 Punkte, weil die Kontoführung nur mit Bedingung kostenlos ist");
    expect(abzug).toContain("3 Punkte, weil du kein Bargeld einzahlen kannst");
    expect(container.querySelector("[data-note-festgelegt]")).toBeNull();
    expect(container.querySelector("[data-note-kachel=ergebnis]")?.textContent).toContain("4,8");
  });

  it("BBBank: 84 von 88 Punkten, Abzug nur wegen der Bedingung (ab 1.000 € Geldeingang), gerechnet 4,89, angezeigt 4,8 (abgerundet wie überall)", () => {
    const { container } = zeige(<KontoDetail slug="bbbank" />);
    expect(container.querySelector("[data-note-kachel=kosten]")?.textContent).toContain("84 von 88 Punkten");
    expect(container.querySelector("[data-note-abzuege]")?.textContent).toContain("4 Punkte, weil die Kontoführung nur mit Bedingung kostenlos ist");
    expect(container.querySelector("[data-note-kachel=ergebnis]")?.textContent).toContain("4,8");
    expect(container.querySelector("[data-note-festgelegt]")).toBeNull();
  });

  it("YT13-10: Das Logo der Bank steht links neben dem Titel (Detailseiten und /norisbank) und in der Ergebnis-Kachel", () => {
    for (const slug of ["kt-bank", "consorsbank", "bbbank", "trade-republic"] as const) {
      const { container, unmount } = zeige(<KontoDetail slug={slug} />);
      const h1 = container.querySelector("h1");
      const logo = h1?.parentElement?.querySelector("[data-titel-logo]");
      expect(logo, slug).not.toBeNull();
      expect(h1?.previousElementSibling).toBe(logo);
      expect(container.querySelector("[data-note-kachel=ergebnis] [data-titel-logo]"), slug).not.toBeNull();
      unmount();
    }
    const n = zeige(<NorisbankNummerEins />);
    expect(n.container.querySelector("h1")?.previousElementSibling?.hasAttribute("data-titel-logo")).toBe(true);
  });

  it("YT14-03: /norisbank trägt die Überschrift wie die anderen Detailseiten, „Norisbank Girokonto im Check.“", () => {
    const n = zeige(<NorisbankNummerEins />);
    expect(n.container.querySelector("h1")?.textContent).toBe("Norisbank Girokonto im Check.");
    n.unmount();
    const c = zeige(<KontoDetail slug="consorsbank" />);
    expect(c.container.querySelector("h1")?.textContent).toBe("Consorsbank Girokonto im Check.");
  });

  it("Der erste Abschnitt ist nur Titel mit Platz und Note, die Note-Aufschlüsselung folgt direkt, Haken und Knopf kommen danach", () => {
    const { container } = zeige(<KontoDetail slug="consorsbank" />);
    const kopf = container.querySelector("[data-konto-kopf]");
    expect(kopf?.querySelector("a")).toBeNull();
    expect(kopf?.querySelector("[data-konto-punkte]")).toBeNull();
    expect(kopf?.nextElementSibling?.hasAttribute("data-konto-sterne")).toBe(true);
    expect(container.querySelector("[data-konto-kurz] [data-konto-punkte]")).not.toBeNull();
    expect(container.textContent).not.toMatch(/direkt beim Anbieter abschließen/);
  });
});

describe("Anmeldeseiten", () => {
  it("/girokonto-guide: Vorname, E-Mail, Knopf „Guide schicken“, Dreier-Mockup, kein Newsletter-Haken", () => {
    const { container } = zeige(<GirokontoGuide />, "/girokonto-guide");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Dein Girokonto ohne Zinsen, in 10 Minuten umgestellt");
    expect(screen.getByRole("img", { name: /Girokonto Guide/ })).toBeTruthy();
    expect(screen.getByPlaceholderText("Vorname")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Guide schicken/ })).toBeTruthy();
    expect(container.querySelector("input[type=checkbox]")).toBeNull();
    expect(container.textContent).not.toMatch(/Newsletter/);
    expect(container.textContent).not.toMatch(/Bankkonto/);
  });

  it("/girokonto-check: Name genau „Halal Girokonto Check“, Vorname, E-Mail, Knopf „Check schicken“", () => {
    const { container } = zeige(<GirokontoCheck />, "/girokonto-check");
    expect(container.textContent).toContain("Halal Girokonto Check");
    expect(screen.getByRole("img", { name: /Halal Girokonto Check/ })).toBeTruthy();
    expect(screen.getByPlaceholderText("Vorname")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Check schicken/ })).toBeTruthy();
    expect(container.querySelector("input[type=checkbox]")).toBeNull();
    expect(container.textContent).not.toMatch(/[—–]/);
  });
});
