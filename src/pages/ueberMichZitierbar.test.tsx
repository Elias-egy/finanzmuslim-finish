import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import UeberMich from "./UeberMich";
import { LINKEDIN_ELIAS, ORGANISATION_ID, ORGANISATION_SAMEAS, PERSON_ID } from "@/components/Seo";
import { LINKEDIN_FIRMA, PROFILE } from "@/components/blog/bausteine";
import { ANZAHL_DEPOTS, ANZAHL_KONTEN } from "@/data/anzahlen";

/**
 * SEO115 Upgrade 6 (Vault data/seo/seo115/entwuerfe-upgrades-3-6.md, Bauvorgabe Punkt 5): /ueber-mich als Entitätsseite. Entitätssatz oben, eine Faktentabelle mit caption und
 * th scope=row, Person mit derselben @id und denselben Profilen wie überall, Organization mit denselben Profilen wie `ORGANISATION_SAMEAS`, keine Fragen über Elias, keine Gedankenstriche.
 */

beforeAll(() => {
  const leer = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  vi.stubGlobal("ResizeObserver", leer);
  vi.stubGlobal("IntersectionObserver", leer);
});
afterEach(() => {
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
});

const nb = (s: string | null | undefined) => (s ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const zeige = () =>
  render(
    <MemoryRouter initialEntries={["/ueber-mich"]}>
      <UeberMich />
    </MemoryRouter>,
  ).container;
const knoten = () =>
  [...document.head.querySelectorAll('script[type="application/ld+json"]')]
    .flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return Array.isArray(j) ? j : [j];
    })
    .flatMap((k) => k["@graph"] ?? [k]) as Array<Record<string, any>>;

describe("/ueber-mich zitierbar", () => {
  it("Entitätssatz in dritter Person unter der H1, Marke in den ersten fünf Wörtern, H1 bleibt", () => {
    const c = zeige();
    expect(c.querySelector("h1")!.textContent).toBe("Assalamu alaikum, ich bin Elias");
    const erster = nb(c.querySelector("h1")!.parentElement!.querySelector("p")!.textContent);
    expect(erster.split(" ").slice(0, 5).join(" ")).toContain("finanzmuslim");
    expect(erster).toMatch(/^finanzmuslim ist ein Vergleichsportal für Muslime in Deutschland/);
    expect(erster).toContain("Elias El-Gendy");
    expect(erster).not.toMatch(/\bseit\b|gegründet (im|in) \d{4}/i);
  });

  it("genau eine Tabelle mit caption und th scope=row, Zahlen aus anzahlen.ts, keine Zahl von Hand und keine unbestätigten Fakten", () => {
    const c = zeige();
    const tabellen = c.querySelectorAll("table");
    expect(tabellen.length).toBe(1);
    expect(nb(tabellen[0].querySelector("caption")!.textContent).length).toBeGreaterThan(20);
    expect(tabellen[0].querySelectorAll('tbody th[scope="row"]').length).toBe(tabellen[0].querySelectorAll("tbody tr").length);
    const t = nb(tabellen[0].textContent);
    expect(t).toContain(`Verglichene Depots${ANZAHL_DEPOTS}`);
    expect(t).toContain(`Verglichene Girokonten${ANZAHL_KONTEN}`);
    // SEO115-08 (Elias 07.12.2026): bestandene Sachkundeprüfungen, Follower und LinkedIn-Firmenseite stehen jetzt in der Tabelle; weiter kein Gründungsjahr und keine Beratung bei TauRes.
    // SEO115-10 (Vault data/seo/seo115/audit-restpunkte.md Punkt 1): Kammer und amtlicher Prüfungstitel nach VersVermV und FinVermV Anlage 2.
    expect(t).toContain(
      "Sachkundeprüfung Versicherungsvermittlung (§ 34d GewO)Abgeschlossen im Oktober 2025 vor der IHK Ostbrandenburg (Prüfung „Geprüfter Fachmann für Versicherungsvermittlung IHK“)",
    );
    expect(t).toContain(
      "Sachkundeprüfung Finanzanlagenvermittlung (§ 34f GewO)Abgeschlossen im März 2026 vor der Handelskammer Hamburg (Prüfung „Geprüfter Finanzanlagenfachmann IHK“)",
    );
    // SEO115-12 (Elias 07.12.2026): nur sagen, was er hat. Keine Zeile über Status, Register oder Erlaubnis.
    expect(t).not.toMatch(/Status|Vermittler registriert|Vermittlerregister|Erlaubnis|Anlageberatung/);
    expect(t).toContain("Über 22.000 Follower auf Instagram");
    expect(t).not.toMatch(/TauRes|Abonnenten|gegründet|seit \d{4}|Gründungsjahr/i);
    const firma = [...tabellen[0].querySelectorAll("a")].find((a) => a.getAttribute("href") === LINKEDIN_FIRMA);
    expect(firma).toBeTruthy();
    expect(tabellen[0].closest("section")!.querySelector("h2")!.textContent).toBe("Kurz und knapp");
  });

  it("Schema: Person mit @id und sameAs gleich PROFILE, Organization mit sameAs gleich ORGANISATION_SAMEAS", () => {
    zeige();
    const alle = knoten();
    const person = alle.find((k) => k["@type"] === "ProfilePage")!.mainEntity;
    expect(person["@id"]).toBe(PERSON_ID);
    expect(person.sameAs).toEqual(PROFILE);
    expect(person.sameAs).toContain(LINKEDIN_ELIAS);
    expect(person.worksFor["@id"]).toBe(ORGANISATION_ID);
    expect(person.address.addressLocality).toBe("Hamburg");
    expect(person.foundingDate).toBeUndefined();
    expect(person.hasCredential.map((c: Record<string, any>) => [c.name, c.dateCreated, c["@type"]])).toEqual([
      ["Sachkundeprüfung Versicherungsvermittlung (§ 34d GewO)", "2025-10", "EducationalOccupationalCredential"],
      ["Sachkundeprüfung Finanzanlagenvermittlung (§ 34f GewO)", "2026-03", "EducationalOccupationalCredential"],
    ]);
    expect(person.hasCredential.map((c: Record<string, any>) => [c.alternateName, c.recognizedBy.name])).toEqual([
      ["Geprüfter Fachmann für Versicherungsvermittlung IHK", "IHK Ostbrandenburg"],
      ["Geprüfter Finanzanlagenfachmann IHK", "Handelskammer Hamburg"],
    ]);
    // SEO115-12: jede Bescheinigung nennt im Schema nur die abgeschlossene Prüfung mit Kammer, keine Verneinung.
    for (const c of person.hasCredential) {
      expect(c.description).toMatch(/vor der (IHK Ostbrandenburg|Handelskammer Hamburg) abgeschlossen\.$/);
      expect(c.description).not.toMatch(/\b(keine?|nicht|kein)\b|Erlaubnis|Vermittlerregister/i);
    }
    expect(ORGANISATION_SAMEAS).toContain(LINKEDIN_FIRMA);
    const org = alle.find((k) => k["@type"] === "Organization")!;
    expect(org["@id"]).toBe(ORGANISATION_ID);
    expect(org.sameAs).toEqual(ORGANISATION_SAMEAS);
    // die Profile der Person und der Organisation sind in der Schreibweise gleich (Instagram, TikTok, YouTube)
    for (const p of PROFILE.slice(0, 3)) expect(ORGANISATION_SAMEAS).toContain(p);
  });

  it("SEO115-12: keine Verneinung über Elias in Text und Schema, Kasten „Qualifikation und Quellen“ statt „Was ich nicht bin“", () => {
    const c = zeige();
    const text = nb(c.textContent);
    expect(text).not.toMatch(/Was ich nicht bin|kein Gelehrter|keine Fatwa|kein Anlageberater|keine Erlaubnis|Vermittlerregister|nicht als Vermittler|ersetzen keine Beratung/i);
    expect([...c.querySelectorAll("h2")].map((h) => nb(h.textContent))).toContain("Qualifikation und Quellen");
    expect(text).toContain("habe ich vor der IHK abgeschlossen");
    expect(JSON.stringify(knoten())).not.toMatch(/Vermittlerregister|Keine Erlaubnis|Nicht als Vermittler/);
  });

  it("keine Fragen über Elias oder die Marke, keine Gedankenstriche", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2, h3")].filter((h) => /\?$/.test(nb(h.textContent)))).toEqual([]);
    expect(nb(c.textContent)).not.toMatch(/[–—]/);
  });
});
