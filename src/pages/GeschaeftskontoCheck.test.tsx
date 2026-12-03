import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import GeschaeftskontoCheck from "@/pages/GeschaeftskontoCheck";
import { SiteHeader } from "@/components/site/SiteHeader";
import { gMatch } from "@/data/geschaeftskontoCheck";

/**
 * Geschäftskonto-Check (SEO89): der Chat startet ohne Verkaufsseite mit Frage 1, nach zwei oder drei Antworten kommt der Ladescreen,
 * dann das Match mit einem Knopf zum Anbieter. Auf der Geschäftskonto-Seite führt „Selbsttest starten“ hierher, sonst in den allgemeinen Check.
 */
const Ort = () => <output data-testid="ort">{useLocation().pathname + useLocation().search}</output>;

const zeige = (adresse: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[adresse]}>
        <Routes>
          <Route path="/check/geschaeftskonto" element={<GeschaeftskontoCheck />} />
          <Route path="*" element={null} />
        </Routes>
        <Ort />
      </MemoryRouter>
    </HelmetProvider>,
  );

const tippe = async (text: string) => {
  fireEvent.click(screen.getByText(text).closest("button")!);
  await act(async () => {
    vi.advanceTimersByTime(300);
  });
};
const frage = () => screen.getByRole("heading", { level: 1 }).textContent;

beforeEach(() => {
  vi.useFakeTimers();
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  vi.useRealTimers();
  window.localStorage.clear();
});

describe("Geschäftskonto-Check", () => {
  it("startet sofort mit der ersten Frage, ohne Verkaufsseite und ohne die Fragen des allgemeinen Checks", () => {
    const { container } = zeige("/check/geschaeftskonto?quelle=kopf");
    expect(frage()).toBe("Was für ein Geschäft hast du?");
    expect(container.textContent).toMatch(/Assalamu alaikum! Ich habe \d+ Geschäftskonten verglichen/);
    expect(container.textContent).toMatch(/Hat \d+ Geschäftskonten verglichen/);
    expect(container.textContent).not.toMatch(/Was suchst du gerade|Depot|Girokonto/);
    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Freiberufler", "Gewerbe", "GbR, UG oder GmbH", "Zurück"]);
  });

  it("drei Antworten, Ladescreen, dann das Match mit einem Knopf über /out und der Kennung des Einstiegs", async () => {
    const { container } = zeige("/check/geschaeftskonto?quelle=kopf");
    await tippe("Freiberufler");
    expect(frage()).toBe("Zahlst du Bargeld auf das Konto ein?");
    await tippe("Selten oder nie");
    expect(frage()).toBe("Was ist dir wichtiger?");
    expect(container.querySelectorAll(".hc-striche li[data-an]")).toHaveLength(3);
    await tippe("Unterkonten für die Steuer");
    expect(container.textContent).toContain("Dein passendes Geschäftskonto wird gesucht");
    await act(async () => {
      vi.advanceTimersByTime(10000);
    });
    const m = gMatch({ rechtsform: "freiberufler", bargeld: "nein", wichtig: "unterkonten" })!;
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(`Dein Ergebnis: ein kostenloses Geschäftskonto bei ${m.name}`);
    const knoepfe = [...container.querySelectorAll<HTMLAnchorElement>("a.hc-erg-btn")];
    expect(knoepfe.length).toBe(2);
    for (const k of knoepfe) expect(k.getAttribute("href")).toMatch(new RegExp(`^${m.link}\\?src=fgko[a-z]{2}$`));
    expect(container.textContent).toContain("Werbelink");
    expect(container.textContent).not.toMatch(/Passt auch gut/);
  });

  it("Herkunft Beitrag, Freebie und Stichwort: Kennung fgbl, fgfr, fgbu und das Etikett „passt zu deiner Anfrage“ am Ergebnis", async () => {
    for (const [q, vorn] of [["blog", "fgbl"], ["freebie", "fgfr"], ["business", "fgbu"]] as const) {
      const { container, unmount } = zeige(`/check/geschaeftskonto?quelle=${q}`);
      await tippe("Gewerbe");
      await tippe("Ja, regelmäßig");
      await act(async () => {
        vi.advanceTimersByTime(10000);
      });
      expect(container.querySelector(".hc-erg-anfrage")!.textContent).toBe("passt zu deiner Anfrage");
      expect(container.querySelector("a.hc-erg-btn")!.getAttribute("href")).toMatch(new RegExp(`\\?src=${vorn}[a-z]{2}$`));
      unmount();
    }
  });

  it("ohne Herkunft steht am Ergebnis kein Etikett", async () => {
    const { container } = zeige("/check/geschaeftskonto");
    await tippe("Gewerbe");
    await tippe("Ja, regelmäßig");
    await act(async () => {
      vi.advanceTimersByTime(10000);
    });
    expect(container.querySelector(".hc-erg-anfrage")).toBeNull();
  });

  it("„Ja, regelmäßig“ beim Bargeld führt nach zwei Fragen zum Ergebnis", async () => {
    const { container } = zeige("/check/geschaeftskonto");
    await tippe("GbR, UG oder GmbH");
    await tippe("Ja, regelmäßig");
    await act(async () => {
      vi.advanceTimersByTime(10000);
    });
    const m = gMatch({ rechtsform: "gesellschaft", bargeld: "ja" })!;
    expect(container.querySelector("a.hc-erg-btn")!.getAttribute("href")).toMatch(new RegExp(`^${m.link}\\?src=fghp`));
  });

  it("Zurück auf der ersten Frage führt auf den Geschäftskonto-Vergleich, nie in den allgemeinen Check", () => {
    zeige("/check/geschaeftskonto?quelle=menue");
    fireEvent.click(screen.getByText("Zurück").closest("button")!);
    expect(screen.getByTestId("ort").textContent).toBe("/vergleich/geschaeftskonto");
  });

  it("setzt noindex", async () => {
    zeige("/check/geschaeftskonto");
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "").toMatch(/noindex/);
  });
});

describe("Kopfknopf „Selbsttest starten“ (VG23-02, 03.12.2026)", () => {
  const kopf = (pfad: string) =>
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[pfad]}>
          <SiteHeader />
        </MemoryRouter>
      </HelmetProvider>,
    );
  const ziele = (c: HTMLElement) =>
    [...c.querySelectorAll<HTMLAnchorElement>("a")].filter((a) => a.textContent === "Selbsttest starten").map((a) => a.getAttribute("href"));

  it("führt auf dem Geschäftskonto-Vergleich in den Geschäftskonto-Check", () => {
    const { container } = kopf("/vergleich/geschaeftskonto");
    expect(ziele(container)).toContain("/check/geschaeftskonto?quelle=kopf");
    expect(ziele(container).some((z) => z?.startsWith("/check?"))).toBe(false);
  });

  it("führt auf dem Geschäftskonto-Beitrag und im Freebie in die Runde, mit der Herkunft blog und freebie", () => {
    expect(ziele(kopf("/blog/geschaeftskonto-fuer-muslime").container)).toContain("/check/geschaeftskonto?quelle=blog");
    expect(ziele(kopf("/vorlagen/geschaeftskonto-vergleich").container)).toContain("/check/geschaeftskonto?quelle=freebie");
  });

  it("die sechs Beitragsköpfe mit Ziel einer Vergleichsseite führen in den Check: Depot-Art oder Bankkonto-Art, Herkunft kopf", () => {
    const depot = ["halal-gold-kaufen", "ist-leasing-haram", "sind-versicherungen-haram", "auto-kaufen-ohne-zinsen-halal", "sind-aktien-haram"];
    for (const slug of depot) {
      const { container, unmount } = kopf(`/blog/${slug}`);
      expect(ziele(container), slug).toContain("/check?art=depot&quelle=kopf");
      expect(ziele(container).some((z) => z?.startsWith("/vergleich")), slug).toBe(false);
      unmount();
    }
    const { container } = kopf("/blog/halal-kredit");
    expect(ziele(container)).toContain("/check?art=konto&quelle=kopf");
    expect(ziele(container).some((z) => z?.startsWith("/vergleich"))).toBe(false);
  });

  it("führt auf den anderen Seiten weiter in den allgemeinen Check", () => {
    for (const p of ["/vergleich/girokonto", "/vergleich/depot", "/"]) {
      const { container, unmount } = kopf(p);
      expect(ziele(container)).toContain("/check?quelle=kopf");
      expect(ziele(container).some((z) => z?.includes("geschaeftskonto"))).toBe(false);
      unmount();
    }
  });
});
