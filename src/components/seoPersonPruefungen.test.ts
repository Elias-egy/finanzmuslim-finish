import { describe, expect, it } from "vitest";
import { PERSON_ID, PERSON_PRUEFUNGEN, organizationJsonLd, vergleichJsonLd } from "@/components/Seo";

/**
 * SEO118 Runde 10, C2: die abgeschlossenen Sachkundeprüfungen (§ 34d und § 34f GewO) hängen als hasCredential an der Person im Schema der Vergleiche
 * und am Gründer der Organisation, mit derselben @id wie auf /ueber-mich. Nur Wahres und Positives (Elias SEO115-12), nie „Berater“ oder „Vermittler“ als Titel.
 */
describe("SEO118 R10 C2: hasCredential an der Person", () => {
  it("zwei Prüfungen, wie sie auf /ueber-mich stehen, nur abgeschlossen, ohne Verneinung", () => {
    expect(PERSON_PRUEFUNGEN.map((c) => [c.name, c.dateCreated, c.recognizedBy.name])).toEqual([
      ["Sachkundeprüfung Versicherungsvermittlung (§ 34d GewO)", "2025-10", "IHK Ostbrandenburg"],
      ["Sachkundeprüfung Finanzanlagenvermittlung (§ 34f GewO)", "2026-03", "Handelskammer Hamburg"],
    ]);
    for (const c of PERSON_PRUEFUNGEN) {
      expect(c.description).toMatch(/abgeschlossen\.$/);
      expect(c.description).not.toMatch(/\b(keine?|nicht|kein)\b|Erlaubnis|Vermittlerregister|Berater/i);
    }
  });

  it("die Person im Schema der Vergleiche trägt sie, mit @id der Personenseite", () => {
    const knoten = vergleichJsonLd({ titel: "T", beschreibung: "B", path: "/vergleich/girokonto", faq: [], stand: "09.12.2026", autor: true }) as Record<string, any>[];
    const autor = knoten.find((k) => k.author)!.author;
    expect(autor["@id"]).toBe(PERSON_ID);
    expect(autor.hasCredential).toEqual(PERSON_PRUEFUNGEN);
  });

  it("der Gründer der Organisation trägt sie", () => {
    expect(organizationJsonLd.founder["@id"]).toBe(PERSON_ID);
    expect(organizationJsonLd.founder.hasCredential).toEqual(PERSON_PRUEFUNGEN);
  });
});
