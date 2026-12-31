import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HalalFinanzCheck from "@/pages/HalalFinanzCheck";
import GeschaeftskontoCheck from "@/pages/GeschaeftskontoCheck";
import { SiteHeader } from "@/components/site/SiteHeader";
import { gMatch } from "@/data/geschaeftskontoCheck";

/** Diese Datei prüft die Fassung mit allen Schaltern aus (src/config/checkAusbau.ts), auf die sich jederzeit zurückschalten lässt. Live seit 31.12.2026: HalalFinanzCheckAusbau.test.tsx. */
vi.mock("@/config/checkAusbau", () => {
  const aus = { start: false, kurz: false, dokument: false, mail: false };
  return { CHECK_AUSBAU: aus, checkAusbau: () => aus };
});

/**
 * Geschäftskonto-Runde im einen Selbsttest (VG24-02, vorher eigene Seite SEO89): Der Chat in /check geht nach der Antwort „Geschäftskonto“ weiter,
 * nach zwei oder drei Antworten kommt der Ladescreen, dann das Ergebnis mit einem Knopf zum Anbieter. Die alte Adresse /check/geschaeftskonto
 * leitet mit vorgewähltem Geschäftskonto in den Selbsttest weiter. Auf der Geschäftskonto-Seite führt „Selbsttest starten“ weiter dorthin.
 */
const Ort = () => <output data-testid="ort">{useLocation().pathname + useLocation().search}</output>;

const zeige = (adresse: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[adresse]}>
        <Routes>
          <Route path="/check" element={<HalalFinanzCheck />} />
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
const ladeFertig = async () => {
  await act(async () => {
    vi.advanceTimersByTime(10000);
  });
};

beforeEach(() => {
  vi.useFakeTimers();
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  vi.useRealTimers();
  window.localStorage.clear();
});

describe("Geschäftskonto im einen Selbsttest", () => {
  it("die erste Frage hat vier Antworten in der Reihenfolge Bankkonto, Depot, Geschäftskonto, unsicher; Geschäftskonto führt in die Runde", async () => {
    const { container } = zeige("/check?schritt=fragen");
    expect(frage()).toBe("Was suchst du gerade?");
    expect([...container.querySelectorAll(".hc-wahlen .hc-wahl")].map((b) => b.textContent)).toEqual([
      "Neues Girokontoam beliebtesten",
      "Depot zum Investieren",
      "Geschäftskonto",
      "Noch unsicher",
    ]);
    await tippe("Geschäftskonto");
    expect(frage()).toBe("Was für ein Geschäft hast du?");
    expect(container.textContent).toMatch(/Assalamu alaikum! Ich habe \d+ Geschäftskonten verglichen/);
    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Freiberufler", "Gewerbe", "GbR, UG oder GmbH", "Zurück"]);
    // Die Striche zählen weiter: Frage 1 war „Was suchst du gerade?“, danach zwei oder drei Fragen der Runde.
    expect(container.querySelectorAll(".hc-striche li")).toHaveLength(4);
    expect(container.querySelectorAll(".hc-striche li[data-an]")).toHaveLength(2);
  });

  it("drei Antworten, Ladescreen, dann das Ergebnis mit zwei Knöpfen (Partner: /out mit der Kennung der Herkunft, sonst normaler Link zur Website)", async () => {
    const { container } = zeige("/check?quelle=kopf&schritt=fragen");
    await tippe("Geschäftskonto");
    await tippe("Freiberufler");
    expect(frage()).toBe("Zahlst du Bargeld auf das Konto ein?");
    await tippe("Selten oder nie");
    expect(frage()).toBe("Was ist dir wichtiger?");
    expect(container.querySelectorAll(".hc-striche li[data-an]")).toHaveLength(4);
    await tippe("Unterkonten für die Steuer");
    expect(container.textContent).toContain("Dein passendes Geschäftskonto wird gesucht");
    await ladeFertig();
    const m = gMatch({ rechtsform: "freiberufler", bargeld: "nein", wichtig: "unterkonten" })!;
    // Die Antwort war „Unterkonten für die Steuer“, nicht „im Monat nichts zahlen“: „kostenloses“ steht nur, wenn das Konto wirklich 0 € Kontoführung hat (Daten, nicht fest).
    // Ein kostenloses Konto ist nur dann Pflicht, wenn der Leser es verlangt („Im Monat nichts zahlen“, geprüft in geschaeftskontoCheck.test.ts).
    const gratis = m.werte.kontofuehrung === "0 €";
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(`Dein Ergebnis: ein ${gratis ? "kostenloses " : ""}Geschäftskonto bei ${m.name}`);
    const knoepfe = [...container.querySelectorAll<HTMLAnchorElement>("a.hc-erg-btn")];
    expect(knoepfe.length).toBe(2);
    if (m.link) {
      for (const k of knoepfe) expect(k.getAttribute("href")).toMatch(new RegExp(`^${m.link}\\?src=fgko[a-z]{2}$`));
      expect(container.textContent).toContain("Werbelink");
    } else {
      // Regel 20: ohne Partnerlink ein normaler Link zur Website, kein /out/, kein Stern, kein „Werbung“.
      for (const k of knoepfe) {
        expect(k.getAttribute("href")).toBe(`https://${m.domain}`);
        expect(k.getAttribute("rel")).toBe("nofollow noopener");
        expect(k.textContent).toBe(`Zu ${m.name}`);
      }
      expect(container.textContent).not.toContain("Werbelink");
      expect(container.querySelector(".hc-wb-werbung")).toBeNull();
    }
    expect(container.textContent).not.toMatch(/Passt auch gut/);
  });

  it("ohne Herkunft (direkt gewählt) heißt die Kennung fghp und am Ergebnis steht kein Etikett", async () => {
    const { container } = zeige("/check?schritt=fragen");
    await tippe("Geschäftskonto");
    await tippe("GbR, UG oder GmbH");
    await tippe("Ja, regelmäßig");
    await ladeFertig();
    const m = gMatch({ rechtsform: "gesellschaft", bargeld: "ja" })!;
    expect(container.querySelector("a.hc-erg-btn")!.getAttribute("href")).toMatch(m.link ? new RegExp(`^${m.link}\\?src=fghp`) : new RegExp(`^https://${m.domain}$`));
    expect(container.querySelector(".hc-erg-anfrage")).toBeNull();
  });

  it("Zurück auf der ersten Frage der Runde führt zu „Was suchst du gerade?“, von dort weiter zum Bankkonto-Weg", async () => {
    zeige("/check?schritt=fragen");
    await tippe("Geschäftskonto");
    fireEvent.click(screen.getByText("Zurück").closest("button")!);
    expect(frage()).toBe("Was suchst du gerade?");
    await tippe("Neues Girokonto");
    expect(frage()).toBe("Wie bezahlst du meistens?");
  });

  it("Check neu starten am Ergebnis führt zur ersten Frage", async () => {
    const { container } = zeige("/check?schritt=fragen");
    await tippe("Geschäftskonto");
    await tippe("Gewerbe");
    await tippe("Ja, regelmäßig");
    await ladeFertig();
    fireEvent.click(container.querySelector(".hc-neu")!);
    expect(frage()).toBe("Was suchst du gerade?");
  });
});

describe("Alte Adresse /check/geschaeftskonto", () => {
  it.each([
    ["/check/geschaeftskonto?quelle=kopf", "/check?start=2&a1=geschaeft&quelle=kopf", "fgko"],
    ["/check/geschaeftskonto?quelle=menue", "/check?start=2&a1=geschaeft&quelle=menue", "fgme"],
    ["/check/geschaeftskonto?quelle=blog", "/check?start=2&a1=geschaeft&quelle=blog", "fgbl"],
    ["/check/geschaeftskonto?quelle=freebie", "/check?start=2&a1=geschaeft&quelle=freebie", "fgfr"],
    ["/check/geschaeftskonto?quelle=business", "/check?start=2&a1=geschaeft&quelle=business", "fgbu"],
    ["/check/geschaeftskonto", "/check?start=2&a1=geschaeft", "fghp"],
  ])("%s leitet nach %s, startet bei der Runde und behält die Kennung %s", async (von, nach, kennung) => {
    const { container } = zeige(von);
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    expect(screen.getByTestId("ort").textContent).toBe(nach);
    expect(frage()).toBe("Was für ein Geschäft hast du?");
    // VW6D: Bei „Bargeld ja“ ist das Match seit 16.12.2026 ein Konto ohne Partnerlink; die Kennung prüft der Weg zu einem Partnerkonto.
    await tippe("Gewerbe");
    await tippe("Selten oder nie");
    await tippe("Im Monat nichts zahlen");
    await ladeFertig();
    expect(container.querySelector("a.hc-erg-btn")!.getAttribute("href")).toMatch(new RegExp(`\\?src=${kennung}[a-z]{2}$`));
    if (kennung !== "fghp" && kennung !== "fgko" && kennung !== "fgme") {
      expect(container.querySelector(".hc-erg-anfrage")!.textContent).toBe("passt zu deiner Anfrage");
    }
  });

  it("ist noindex wie der Selbsttest", async () => {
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
    const depot = ["halal-gold-kaufen", "ist-leasing-haram", "sind-versicherungen-haram", "auto-kaufen-ohne-zinsen", "sind-aktien-haram"];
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
