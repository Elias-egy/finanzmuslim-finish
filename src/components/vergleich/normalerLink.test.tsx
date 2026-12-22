import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AngebotsKnopf } from "./VergleichsBausteine";
import EmpfehlungsBox from "@/components/EmpfehlungsBox";
import { normalerLink, normalerLinkVorn, websiteAdresse } from "@/lib/anbieterZiel";

/**
 * SEO115 (Elias 07.12.2026, Regel 20 in `rangfolge.ts`): Steht ein Anbieter ohne Partnerlink vorn, führt sein Knopf als normaler Link auf seine Seite: `https://` plus Domain,
 * ohne /out/, ohne Stern, ohne „Werbung“, `rel="nofollow noopener"`. Nur ein Partnerweg (/out/) trägt Stern, `sponsored` und „Werbung“. Fehlt die Domain, gibt es keinen Knopf.
 */
const zeige = (el: JSX.Element) => render(<MemoryRouter>{el}</MemoryRouter>).container;

describe("Normaler Link zum Anbieter ohne Partnerlink", () => {
  it("baut die Adresse aus der Domain, nie bei einem Partnerlink und nie ohne Domain", () => {
    expect(websiteAdresse("bitvavo.com")).toBe("https://bitvavo.com");
    expect(websiteAdresse("https://bitvavo.com")).toBe("https://bitvavo.com");
    expect(websiteAdresse("")).toBeNull();
    expect(websiteAdresse(undefined)).toBeNull();
    // LG3d (Elias 22.12.2026: „alles wo wir keinen Partnerlink haben, auch nicht dahinführen“): kein normaler Link mehr.
    expect(normalerLink({ name: "Bitvavo", domain: "bitvavo.com" })).toBeNull();
    expect(normalerLink({ name: "Finst", domain: "finst.com", link: "/out/finst" })).toBeNull();
    expect(normalerLink({ name: "Ohne Domain" })).toBeNull();
  });

  it("führt seit LG3d (22.12.2026) auch auf Platz 1 und 2 nicht mehr zum Anbieter ohne Partnerlink", () => {
    const s = { anbieter: "Trading 212", domain: "trading212.com" };
    expect(normalerLinkVorn({ ...s, platz: 1 })).toBeNull();
    expect(normalerLinkVorn({ ...s, platz: 2 })).toBeNull();
    expect(normalerLinkVorn({ ...s, platz: 3 })).toBeNull();
    expect(normalerLinkVorn({ ...s })).toBeNull();
    expect(normalerLinkVorn({ ...s, platz: 1, abgeraten: true })).toBeNull();
    expect(normalerLinkVorn({ ...s, platz: 1, link: "/out/t212" })).toBeNull();
  });

  it("Knopf: Text „Zu {Name}“, kein Stern, kein sponsored, neuer Tab, kein /out/", () => {
    const c = zeige(<AngebotsKnopf normal={{ href: "https://bitvavo.com", name: "Bitvavo" }} />);
    const a = c.querySelector("a")!;
    expect(a.textContent).toBe("Zu Bitvavo");
    expect(a.getAttribute("href")).toBe("https://bitvavo.com");
    expect(a.getAttribute("rel")).toBe("nofollow noopener");
    expect(a.getAttribute("target")).toBe("_blank");
    expect(c.textContent).not.toMatch(/\*|Werbung|Anzeige/);
    expect(c.innerHTML).not.toContain("/out/");
  });

  it("Knopf mit Partnerlink bleibt wie bisher: Stern und sponsored; ohne Link und ohne Domain bleibt der ausgegraute Hinweis", () => {
    const mit = zeige(<AngebotsKnopf link="/out/finst" normal={{ href: "https://finst.com", name: "Finst" }} />);
    expect(mit.querySelector("a")!.textContent).toBe("Zum Angebot*");
    expect(mit.querySelector("a")!.getAttribute("rel")).toContain("sponsored");
    const leer = zeige(<AngebotsKnopf />);
    expect(leer.querySelector("a")).toBeNull();
    expect(leer.querySelector("button[disabled]")).not.toBeNull();
  });

  it("Empfehlungsbox: „Werbung“ und sponsored nur beim Partnerweg, der normale Link trägt keins von beiden", () => {
    const partner = zeige(<EmpfehlungsBox kategorie="Depot" anbieter="flatex" linkZiel="/out/flatex" />);
    expect(partner.textContent).toContain("Werbung. Für dich entstehen keine Mehrkosten.");
    expect(partner.querySelector('a[rel~="sponsored"]')).not.toBeNull();
    const normal = zeige(<EmpfehlungsBox kategorie="Krypto" anbieter="Bitvavo" linkZiel="https://bitvavo.com" />);
    expect(normal.textContent).not.toContain("Werbung");
    const a = normal.querySelector("a[href='https://bitvavo.com']")!;
    expect(a.getAttribute("rel")).toBe("nofollow noopener");
    expect(a.textContent).toBe("Zu Bitvavo");
    expect(normal.querySelector('a[rel~="sponsored"]')).toBeNull();
  });
});
