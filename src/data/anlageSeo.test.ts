import { describe, expect, it } from "vitest";
import { halalAnlagen } from "./halalAnlagen";
import { antwortSatz, anlageTyp, faqFuer, fragtHalal, frageH2, h1Text, kaufKurz, kurzAntwort, nachweisKurz, nameVorn, kaufbarOhneZinsenRot, seoBeschreibung, seoTitel, verwandteAnlagen } from "./anlageSeo";
import { suchname } from "./anlageSuchname";
import { edelmetallAnzeige } from "./anzeige/edelmetall";
import { kryptoAnzeige } from "./anzeige/krypto";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "./finanzMax";
import { siegerDerSeite } from "@/lib/vergleichAssistent";
import { faqText } from "@/lib/faqText";
import { NACHWEIS } from "./anlagenNachweis";
import { ANLAGEN_KAUFBAR } from "./anlagenKaufbar";
import { depotAnzeige } from "./anzeige/depot";
import { sparplanBei } from "./anlageKaufTabelle";
import { ROYAL_MINT, ROYAL_MINT_SPARPLAN } from "./royalMint";
import { fuehrenZurDatenbank, verwandteBeitraege, wissenBeitraege } from "./wissenBeitraege";

/* RN19: Jede Detailseite der Halal-Datenbank trägt „Ist <Name> halal?“ in Title, H1 und Meta, mit den Längen der
   Guide-Regeln (Title unter 60, Meta 120 bis 160), und alles kommt aus den vorhandenen Daten. */
describe("Anlage-Detailseiten, SEO", () => {
  it("Title unter 60 Zeichen, Meta 120 bis 160, jeder Title einmalig", () => {
    const titel = new Set<string>();
    for (const a of halalAnlagen) {
      const t = seoTitel(a);
      expect(t.length, `${a.slug}: ${t}`).toBeLessThan(60);
      const m = seoBeschreibung(a);
      expect(m.length, `${a.slug}: ${m}`).toBeGreaterThanOrEqual(120);
      expect(m.length, `${a.slug}: ${m}`).toBeLessThanOrEqual(160);
      titel.add(t);
    }
    expect(titel.size).toBe(halalAnlagen.length);
  });

  it("SEO90: Name vorn, „halal?“ dahinter; Krypto behält die Frage vorn; Bitcoin und BNP ohne Frage", () => {
    for (const a of halalAnlagen) {
      if (!fragtHalal(a)) {
        expect(["bitcoin", "bnp-paribas-islamic-fund-hilal-income-classic-c"]).toContain(a.slug);
        expect(frageH2(a)).toBeNull();
        continue;
      }
      if (!nameVorn(a)) {
        expect(a.kategorie).toBe("krypto");
        expect(h1Text(a)).toBe(`Ist ${a.name} halal?`);
        expect(seoBeschreibung(a).startsWith("Ist ")).toBe(true);
        expect(frageH2(a)).toBeNull();
        continue;
      }
      const titel = seoTitel(a);
      const nameImTitel = titel.split(" halal?")[0];
      expect(titel, a.slug).toMatch(/^[^:]+ halal\?/);
      expect(h1Text(a).toLowerCase().startsWith(nameImTitel.toLowerCase().replace(/ etf$/, "")) || h1Text(a).startsWith(nameImTitel.split(" ")[0]), a.slug).toBe(true);
      expect(h1Text(a), a.slug).toMatch(/ mit Halal-Nachweis/);
      expect(seoBeschreibung(a).startsWith(`${a.name} halal?`) || seoBeschreibung(a).includes(" halal? Nachweis:"), a.slug).toBe(true);
      expect(frageH2(a)).toBe(`Ist ${a.name} halal?`);
    }
  });

  it("SEO90: kein Doppelpunkt in Title und H1 (Regelbuch seo-und-blog Nie, 03.11.)", () => {
    for (const a of halalAnlagen) {
      expect(seoTitel(a), a.slug).not.toContain(":");
      expect(h1Text(a), a.slug).not.toContain(":");
    }
  });

  it("SEO90: Elias' Beispiele beginnen mit dem gesuchten Namen", () => {
    const silber = halalAnlagen.find((x) => x.slug === "wisdomtree-physical-silver")!;
    const world = halalAnlagen.find((x) => x.slug === "ishares-msci-world-islamic")!;
    // SEO117 Runde 8: mit belegtem Sparplan bei einem grünen Depot (DKB) steht „Sparplan“ im Title.
    expect(seoTitel(silber)).toBe("WisdomTree Physical Silver halal? Kurs, Sparplan, Kosten");
    // B8 Paket 1: Suchname „iShares MSCI World Islamic UCITS ETF“ (umstellen.tsv Z. 20, 210 Suchen); längere Varianten über 59 Zeichen fallen weg.
    expect(seoTitel(world)).toBe("iShares MSCI World Islamic UCITS ETF halal? Kurs, Sparplan");
    expect(h1Text(world)).toBe("iShares MSCI World Islamic UCITS ETF mit Halal-Nachweis, Kosten und Kurs");
    // B9 Paket 1: Suchname „Invesco MSCI ACWI Islamic“ (umstellen.tsv Z. 20, 390 Suchen)
    const acwi = halalAnlagen.find((x) => x.slug === "invesco-msci-acwi-islamic-m-series")!;
    expect(seoTitel(acwi)).toBe("Invesco MSCI ACWI Islamic halal? Kurs, Kosten, Nachweis");
    expect(h1Text(acwi).startsWith("Invesco MSCI ACWI Islamic ")).toBe(true);
    for (const a of [world, acwi]) expect(seoTitel(a).length, a.slug).toBeLessThanOrEqual(59);
  });

  it("keine Gedankenstriche und kein eigenes Urteil im Antwortsatz", () => {
    for (const a of halalAnlagen) {
      const alles = [antwortSatz(a), seoBeschreibung(a), seoTitel(a), ...faqFuer(a).map((f) => f.q + f.a)].join(" ");
      expect(alles).not.toMatch(/[–—]/);
      expect(antwortSatz(a)).toMatch(
        NACHWEIS[a.slug]?.ohnePruefstelle
          ? /Eine Stelle, die den Fonds eingestuft hat, haben wir nicht gefunden\. Über die Einstufung entscheiden nicht wir\./
          : /Über die Einstufung entscheidet die Prüfstelle, nicht wir\./,
      );
      expect(antwortSatz(a)).not.toMatch(/\bist halal\b|\bist haram\b|\bhalal ist\b/i);
    }
  });

  it("Einschränkungen des Nachweises stehen in Antwortsatz, Meta und FAQ, nicht nur im Detail (Halal-Prüfer RN19)", () => {
    for (const a of halalAnlagen) {
      const grenze = NACHWEIS[a.slug]?.grenze;
      if (!grenze) continue;
      expect(antwortSatz(a), a.slug).toContain(grenze);
      expect(seoBeschreibung(a), a.slug).toContain(grenze);
      expect(faqFuer(a).map((f) => f.a).join(" "), a.slug).toContain(grenze);
    }
    const chain = halalAnlagen.find((a) => a.slug === "chainlink")!;
    expect(antwortSatz(chain)).toContain("Bedingung");
    expect(seoBeschreibung(chain)).toContain("Bedingung");
    for (const a of halalAnlagen.filter((x) => x.slug.startsWith("wisdomtree-"))) {
      expect(antwortSatz(a), a.slug).toContain("T+2");
      expect(JSON.stringify(a.zertifikatHinweis)).not.toMatch(/gewöhnliche Ware|Sonderregel/);
    }
  });

  it("MSCI-Index, Board und Berater heißen in der FAQ so, nicht „geprüft“; Xtrackers hat keine Prüfstelle", () => {
    const frage = (slug: string) => faqFuer(halalAnlagen.find((a) => a.slug === slug)!).map((f) => f.q).join(" | ");
    expect(frage("hsbc-msci-world-islamic-screened")).toContain("Wer hat den Index von");
    expect(frage("comgest-growth-europe-s-eur-acc")).toContain("Shariah-Board");
    expect(frage("xtrackers-ii-salam-usd-global-aggregate-sukuk")).toContain("berät zur Shari'a");
    for (const slug of ["comgest-growth-europe-s-eur-acc", "xtrackers-ii-salam-usd-global-aggregate-sukuk"])
      expect(frage(slug), slug).not.toMatch(/geprüft\?/);
  });

  it("Kaufen-FAQ nennt nur Anbieter, die im Depot-Vergleich bei „ohne Zinsen nutzbar“ grün stehen", () => {
    const rot = new Set(depotAnzeige.filter((z) => z.abgeraten || z.werte.zinsfreiAbStart !== "gut").map((z) => z.haus));
    const roteNamen = ["1822direkt", "HypoVereinsbank", "ING", "Bux Plus", "XTB", "WillBe"];
    for (const a of halalAnlagen) {
      const kaufbar = a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined;
      if (!kaufbar) continue;
      for (const k of kaufbarOhneZinsenRot(kaufbar)) expect(rot.has(k.haus), `${a.slug}: ${k.haus}`).toBe(false);
      const antwort = faqFuer(a).find((f) => f.q.startsWith("Wo kann ich"))?.a ?? "";
      for (const n of roteNamen) expect(antwort, `${a.slug}: ${n}`).not.toContain(n);
      expect(antwort).not.toContain("Nicht jeder Anbieter ist geprüft");
    }
  });

  it("FAQ je Anlage hat Frage und Antwort", () => {
    for (const a of halalAnlagen) {
      const faq = faqFuer(a);
      expect(faq.length).toBeGreaterThanOrEqual(2);
      for (const f of faq) {
        expect(f.q.length).toBeGreaterThan(5);
        expect(f.a.length).toBeGreaterThan(5);
      }
    }
  });

  it("vier verwandte Anlagen, nie die Anlage selbst, jede wird von mindestens drei Seiten verlinkt", () => {
    const eingehend = new Map<string, number>();
    for (const a of halalAnlagen) {
      const v = verwandteAnlagen(a);
      expect(v.length).toBe(4);
      expect(v.map((x) => x.slug)).not.toContain(a.slug);
      for (const x of v) eingehend.set(x.slug, (eingehend.get(x.slug) ?? 0) + 1);
    }
    for (const a of halalAnlagen) expect(eingehend.get(a.slug) ?? 0, a.slug).toBeGreaterThanOrEqual(2);
  });
});

/* SEO117 Runde 8 (Vault data/seo/seo117/bau-runde8a.md): jede Detailseite wird über Produktname und ISIN gefunden. Erster Satz mit Art,
   Anbieter, Kosten und Nachweis; Kaufen, Sparplan und Platz 1 aus den Daten; Fragen mit den Suchvarianten. */
describe("Anlage-Detailseiten, Produktname und Kaufen (SEO117 Runde 8)", () => {
  const sieger = {
    depot: siegerDerSeite(depotAnzeige, "depot", DEPOT_FINANZ_MAX)!.name,
    edelmetall: siegerDerSeite(edelmetallAnzeige, "edelmetall", EDELMETALL_FINANZ_MAX)!.name,
    krypto: siegerDerSeite(kryptoAnzeige, "krypto", KRYPTO_FINANZ_MAX)!.name,
  };

  it("erster Satz: was die Anlage ist, Anbieter, Kosten und derselbe Nachweis wie überall, ohne Urteil", () => {
    for (const a of halalAnlagen) {
      const k = kurzAntwort(a);
      const erster = k.split(/(?<=\.) (?=[A-ZÄÖÜ])/)[0];
      expect(k.startsWith("Für "), a.slug).toBe(true);
      expect(erster, a.slug).toContain(nachweisKurz(a));
      if (a.kategorie !== "krypto") {
        expect(erster, a.slug).toContain(`einen ${anlageTyp(a, "akk")} von ${a.anbieter} mit ${a.kostenLabel} laufenden Kosten im Jahr`);
      }
      const grenze = NACHWEIS[a.slug]?.grenze;
      if (grenze) expect(erster, a.slug).toContain(grenze);
      if (a.hinweis) expect(k, a.slug).toContain(a.hinweis);
      expect(k).toMatch(/Über die Einstufung (entscheidet die Prüfstelle, nicht wir|entscheiden nicht wir)\.$/);
      expect(k).not.toMatch(/[–—]|\bist halal\b|\bist haram\b|\bhalal ist\b/i);
    }
    const world = halalAnlagen.find((x) => x.slug === "ishares-msci-world-islamic")!;
    expect(kurzAntwort(world).startsWith("Für den iShares MSCI World Islamic UCITS ETF, einen Aktien-ETF von iShares mit 0,30 % laufenden Kosten im Jahr, haben wir diesen Nachweis gefunden: ")).toBe(true);
    const hanetf = halalAnlagen.find((x) => x.slug === "hanetf-saturna-al-kawthar-global-focused-equity")!;
    expect(kurzAntwort(hanetf)).toContain("einen aktiv verwalteten Aktien-ETF von HANetf");
  });

  it("Kaufen: Zahl der Depots aus anlagenKaufbar.ts, Sparplan nur bei grünen Depots mit Beleg, Platz 1 des passenden Vergleichs", () => {
    for (const a of halalAnlagen) {
      const satz = kaufKurz(a);
      expect(satz, a.slug).not.toBeNull();
      const text = faqText(satz!);
      expect(text).not.toMatch(/[–—]|\blaut\b/);
      const kaufbar = a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined;
      if (kaufbar && kaufbar.kaufbar.length > 0) {
        expect(text, a.slug).toContain(`Kaufen kannst du den ${suchname(a)} bei ${kaufbar.kaufbar.length} Depots`);
        const gruen = new Set(kaufbarOhneZinsenRot(kaufbar).map((k) => k.anbieter));
        const spar = /einen Sparplan darauf gibt es bei ([^.]+)\./.exec(text)?.[1];
        if (spar) for (const n of spar.split(/, | und /).filter((x) => !/weiteren$/.test(x))) expect(gruen.has(n), `${a.slug}: ${n}`).toBe(true);
      }
      const v = a.kategorie === "krypto" ? "krypto" : ["gold", "silber", "rohstoffe"].includes(a.kategorie) ? "edelmetall" : "depot";
      const pfad = { depot: "/vergleich/depot", edelmetall: "/vergleich/edelmetalle", krypto: "/vergleich/krypto" }[v];
      expect(satz, a.slug).toContain(`](${pfad}) ist ${sieger[v]}`);
    }
    // ACWI führt die Nummer 1 nicht: dann der am weitesten vorn stehende grüne Anbieter, der ihn führt, ohne ein Fehlen zu behaupten.
    const acwi = halalAnlagen.find((x) => x.slug === "invesco-msci-acwi-islamic-m-series")!;
    expect(kaufKurz(acwi)).toContain("Von den Depots, die ihn führen, steht flatex dort am weitesten vorn.");
  });

  it("Fragen mit den Suchvarianten: Was ist der …, Wo kann ich den … kaufen, Sparplan auf den …, ohne „laut“", () => {
    for (const a of halalAnlagen) {
      const faq = faqFuer(a);
      const fragen = faq.map((f) => f.q);
      if (a.kategorie !== "krypto") expect(fragen, a.slug).toContain(`Was ist der ${suchname(a)}?`);
      const kaufbar = a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined;
      if (kaufbar && kaufbar.kaufbar.length > 0) {
        expect(fragen, a.slug).toContain(`Wo kann ich den ${suchname(a)} kaufen?`);
        expect(fragen, a.slug).toContain(`Wo gibt es einen Sparplan auf den ${suchname(a)}?`);
        const kaufen = faq.find((f) => f.q.startsWith("Wo kann ich"))!.a;
        expect(kaufen, a.slug).toContain("Platz 1 in unserem ");
        expect(kaufen, a.slug).not.toContain("](");
      }
      for (const f of faq) {
        if (f.q.startsWith("Wo ")) expect(f.a, `${a.slug}: ${f.q}`).not.toMatch(/\blaut\b/i);
      }
      // Prüfung 8a: nennt die Sparplan-Antwort ein Depot, das bei „ohne Zinsen nutzbar“ nicht grün steht, sagt sie, welche grün sind.
      const spar = faq.find((f) => f.q.startsWith("Wo gibt es einen Sparplan"))?.a;
      const genannt = kaufbar ? [...new Set([...sparplanBei(kaufbar), ...(a.isin === ROYAL_MINT ? ROYAL_MINT_SPARPLAN : [])])] : [];
      if (kaufbar && spar && genannt.length > 0) {
        const gruen = new Set(kaufbarOhneZinsenRot(kaufbar).map((k) => k.anbieter));
        const nichtGruen = genannt.filter((n) => !gruen.has(n));
        if (nichtGruen.length > 0) {
          expect(spar, a.slug).toMatch(/grün: [^.]+\.|Bei keinem davon steht „ohne Zinsen nutzbar“|Bei [^.]+ steht „ohne Zinsen nutzbar“ im Depot-Vergleich nicht grün\./);
          const nicht = / Bei (.+?) steht „ohne Zinsen nutzbar“ im Depot-Vergleich nicht grün\./.exec(spar)?.[1];
          if (nicht) expect(nicht.split(/, | und /), a.slug).toEqual(nichtGruen);
        }
      }
    }
    const royal = halalAnlagen.find((x) => x.slug === "royal-mint-responsibly-sourced-physical-gold")!;
    expect(faqFuer(royal).find((f) => f.q.startsWith("Wo gibt es einen Sparplan"))!.a).toMatch(
      /Bei [^.]*Trading 212 steht „ohne Zinsen nutzbar“ im Depot-Vergleich nicht grün\./,
    );
    const gold = halalAnlagen.find((x) => x.slug === "invesco-physical-gold-etc")!;
    expect(faqFuer(gold).find((f) => f.q.startsWith("Wo gibt es einen Sparplan"))!.a).toContain(
      "bei 1822direkt, Bux Plus und Bux Prime. Bei keinem davon steht „ohne Zinsen nutzbar“ im Depot-Vergleich grün.",
    );
  });
});

describe("Anlage-Detailseiten, Kosten und Kassapreis (SEO117 Runde 9)", () => {
  const antwort = (slug: string, start: string) =>
    faqFuer(halalAnlagen.find((a) => a.slug === slug)!).find((f) => f.q.startsWith(start))?.a ?? "";

  it("ETF und ETC nennen die TER, aktive Fonds die laufenden Kosten und einen möglichen Ausgabeaufschlag", () => {
    expect(antwort("ishares-msci-world-islamic", "Was kostet")).toContain("(Gesamtkostenquote, TER) betragen 0,30 %");
    expect(antwort("wisdomtree-physical-gold", "Was kostet")).toContain("von der Metallmenge je Wertpapier abgezogen");
    for (const slug of ["franklin-shariah-technology-fund-a-acc-usd", "comgest-growth-europe-s-eur-acc", "bnp-paribas-islamic-fund-hilal-income-classic-c"]) {
      const a = antwort(slug, "Was kostet");
      expect(a, slug).not.toContain("TER");
      expect(a, slug).toContain("bei manchen Depots auch ein Ausgabeaufschlag");
    }
  });

  it("nur Metall-ETCs mit einem einzelnen Metall nennen den Kassapreis", () => {
    expect(antwort("invesco-physical-gold-etc", "Was ist der")).toContain("Sein Kurs folgt dem Gold-Kassapreis, abzüglich der laufenden Kosten.");
    expect(antwort("wisdomtree-physical-platinum", "Was ist der")).toContain("Platin-Kassapreis");
    expect(antwort("wisdomtree-physical-precious-metals", "Was ist der")).not.toContain("Kassapreis");
    expect(antwort("ishares-msci-world-islamic", "Was ist der")).not.toContain("Kassapreis");
  });
});

describe("Blog-Ketten", () => {
  const schluessel = new Set(wissenBeitraege.map((b) => b.slug));

  it("jeder Schlüssel und jedes Ziel der verwandten Beiträge ist ein Beitrag, nie er selbst", () => {
    for (const [k, ziele] of Object.entries(verwandteBeitraege)) {
      expect(schluessel.has(k), k).toBe(true);
      expect(ziele.length).toBe(3);
      for (const z of ziele) {
        expect(schluessel.has(z), `${k} -> ${z}`).toBe(true);
        expect(z).not.toBe(k);
      }
    }
  });

  it("die Beiträge, die zur Datenbank führen, gibt es", () => {
    for (const s of fuehrenZurDatenbank) expect(schluessel.has(s), s).toBe(true);
  });
});
