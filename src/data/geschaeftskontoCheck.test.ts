import { describe, expect, it } from "vitest";
import {
  ANFRAGE_HINWEIS,
  GESCHAEFT_CHECK_PFAD,
  GESCHAEFT_SRC,
  G_FRAGEN,
  G_PASSUNG_MAX,
  gErgebnisAus,
  gHinweis,
  gFragenGesamt,
  gKandidaten,
  gLadenTexte,
  gMatch,
  gNaechsteFrage,
  gPassung,
  gQuelleAus,
  gSrc,
  istGeschaeftskontoSeite,
  passtRechtsform,
  type GAntworten,
  type GQuelle,
} from "@/data/geschaeftskontoCheck";
import { geschaeftEinstiegAusCheck, geschaeftEinstiegFuer, geschaeftSelbsttestLink, geschaeftZielAusCheck } from "@/data/geschaeftskontoCheckPfad";
import { geschaeftsAnzahl, geschaeftsReihe, geschaeftsWasPasst } from "@/data/geschaeftsRatgeber";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { FRAGEN, UEBERSCHRIFT, UNTERZEILE, UNSICHER_SATZ } from "@/data/halalFinanzCheckKern";
import { istGueltigeQuelle } from "@/lib/attribution";
import { alleRouten, bewusstDraussen, nichtIndexiert } from "@/data/routen";

/**
 * Geschäftskonto-Check (SEO89, Elias SEO89-01: „die Leute, die Geschäftskonten wollen, nur das bekommen. Nur diesen Funnel.“).
 * Das Match kommt immer aus den Daten des Vergleichs, nie von Hand; die Wege decken genau die Zeilen der Ratgeber-Tabelle.
 */
const ALLE_WEGE: GAntworten[] = (["freiberufler", "gewerbe", "gesellschaft"] as const).flatMap((rechtsform) => [
  { rechtsform, bargeld: "ja" as const },
  { rechtsform, bargeld: "nein" as const, wichtig: "unterkonten" as const },
  { rechtsform, bargeld: "nein" as const, wichtig: "kosten" as const },
]);

describe("Fragen und Weg", () => {
  it("Rechtsform, dann Bargeld; „Was ist dir wichtiger?“ nur nach „Selten oder nie“", () => {
    expect(gNaechsteFrage({})).toBe("rechtsform");
    expect(gNaechsteFrage({ rechtsform: "gewerbe" })).toBe("bargeld");
    expect(gNaechsteFrage({ rechtsform: "gewerbe", bargeld: "nein" })).toBe("wichtig");
    expect(gNaechsteFrage({ rechtsform: "gewerbe", bargeld: "ja" })).toBeNull();
    expect(gNaechsteFrage({ rechtsform: "gewerbe", bargeld: "nein", wichtig: "kosten" })).toBeNull();
    expect(gFragenGesamt({})).toBe(3);
    expect(gFragenGesamt({ rechtsform: "freiberufler", bargeld: "ja" })).toBe(2);
  });

  it("jede Frage hat eine erste Blase, einen Titel und zwei bis drei Antworten; die erste grüßt mit „Assalamu alaikum“ und nennt die Zahl der Konten im Vergleich", () => {
    for (const f of Object.values(G_FRAGEN)) {
      expect(f.warum.length).toBeGreaterThan(10);
      expect(f.titel).toMatch(/\?$/);
      expect(f.optionen.length).toBeGreaterThanOrEqual(2);
      expect(f.optionen.length).toBeLessThanOrEqual(3);
    }
    expect(G_FRAGEN.rechtsform.warum).toBe(
      `Assalamu alaikum! Ich habe ${geschaeftsAnzahl} Geschäftskonten verglichen und bei jedem auf Zinsen, Dispo, Karte und Kosten geachtet.`,
    );
  });

  it("die Quelle aus der Adresse: kopf, menue, blog, freebie und business, alles andere läuft als homepage", () => {
    expect(gQuelleAus("kopf")).toBe("kopf");
    expect(gQuelleAus("menue")).toBe("menue");
    expect(gQuelleAus("blog")).toBe("blog");
    expect(gQuelleAus("freebie")).toBe("freebie");
    expect(gQuelleAus("business")).toBe("business");
    expect(gQuelleAus("quiz")).toBe("homepage");
    expect(gQuelleAus(null)).toBe("homepage");
  });
});

describe("Match aus den Daten des Vergleichs", () => {
  // LG3e (Elias 22.12.2026, raw/2026-12-22-elias-lg3-07-oesterreich-zweifel-grau-statt-note.md Z. 7 im Vault: „alles wo wir keinen Partnerlink haben, auch nicht dahinführen“):
  // Der Check führt nur noch über einen aktiven Partnerlink. Die Reihenfolge bleibt die der Formel (Regel 20), der Link hebt niemanden.
  it("Kandidaten sind nur Konten mit allen drei Halal-Merkmalen grün und einem Partnerlink, in der Reihenfolge des Vergleichs", () => {
    const k = gKandidaten();
    expect(k.length).toBeGreaterThan(0);
    for (const a of k) {
      expect(a.werte.zinsfreiAbStart).toBe("gut");
      expect(a.werte.keinDispoAbStart).toBe("gut");
      expect(a.werte.karteOhneKredit).toBe("gut");
      expect(a.link).toMatch(/^\/out\//);
    }
    const plaetze = k.map((a) => geschaeftsReihe.indexOf(a));
    expect([...plaetze].sort((x, y) => x - y)).toEqual(plaetze);
  });

  it("jeder Weg führt zu einem Konto, das die Rechtsform eröffnen darf, und kein Konto ohne Knopf oder ohne grünen Beleg kommt heraus (auch nicht die KT Bank)", () => {
    for (const a of ALLE_WEGE) {
      const m = gMatch(a)!;
      expect(m, JSON.stringify(a)).toBeTruthy();
      expect(passtRechtsform(m, a.rechtsform!)).toBe(true);
      expect(m.link).toMatch(/^\/out\//);
      expect(m.haus).not.toBe("kt-bank");
    }
  });

  it("die Wege decken die Tabelle „Welches Geschäftskonto ohne Zinsen passt zu dir?“ des Ratgebers", () => {
    const tabelle = new Map(geschaeftsWasPasst.map((z) => [z.wenn, z.a.id]));
    const erwartet: [GAntworten, string][] = [
      [{ rechtsform: "freiberufler", bargeld: "nein", wichtig: "unterkonten" }, "Freiberufler oder Gewerbe bist und Unterkonten für die Steuer willst"],
      [{ rechtsform: "gewerbe", bargeld: "nein", wichtig: "kosten" }, "Freiberufler oder Gewerbe bist und im Monat nichts zahlen willst"],
      [{ rechtsform: "gesellschaft", bargeld: "nein", wichtig: "kosten" }, "eine GbR, UG oder GmbH führst"],
      [{ rechtsform: "gewerbe", bargeld: "ja" }, "Freiberufler oder Gewerbe bist und Bargeld einzahlen willst"],
      [{ rechtsform: "gesellschaft", bargeld: "ja" }, "eine GbR, UG oder GmbH führst und Bargeld einzahlen willst"],
    ];
    const kandidaten = new Set(gKandidaten().map((a) => a.id));
    for (const [a, wenn] of erwartet) {
      if (!tabelle.has(wenn)) continue;
      // Die Tabelle nennt das beste Konto der Rangfolge. Hat es einen Partnerlink, ist es auch das Match; ohne Partnerlink führt der Check nicht hin (LG3e)
      // und nimmt nach den Antworten ein Konto mit Partnerlink.
      const id = tabelle.get(wenn)!;
      const m = gMatch(a)!;
      if (kandidaten.has(id)) expect(m.id, wenn).toBe(id);
      else expect(kandidaten.has(m.id), wenn).toBe(true);
    }
  });

  it("die Antworten wirken: Bargeld ja nimmt das günstigste Konto, das Bargeld annimmt, nichts zahlen eins mit 0 € Kontoführung, Unterkonten eins mit Unterkonten", () => {
    // VG24-05 (Elias: „8 Euro im Monat bei Bonk. Ist das nicht viel?“): kein Konto mit Bargeld, das im Monat weniger kostet, steht dahinter.
    for (const rechtsform of ["freiberufler", "gewerbe", "gesellschaft"] as const) {
      const m = gMatch({ rechtsform, bargeld: "ja" })!;
      expect(m.werte.einzahlen).not.toMatch(/^(Nicht möglich|Nicht angegeben)$/);
      const preis = (a: typeof m) => Number(String(a.werte.kontofuehrung).replace(",", ".").match(/[\d.]+/)![0]);
      const billiger = gKandidaten().filter(
        (a) => passtRechtsform(a, rechtsform) && !["Nicht möglich", "Nicht angegeben"].includes(String(a.werte.einzahlen)) && preis(a) < preis(m),
      );
      expect(billiger.map((a) => a.id), rechtsform).toEqual([]);
    }
    // „Im Monat nichts zahlen“ nimmt ein Konto mit 0 €, wenn eins mit Partnerlink da ist (LG3e: nur Konten mit Partnerlink sind Kandidaten).
    const nullEuro = gKandidaten().some((a) => passtRechtsform(a, "freiberufler") && a.werte.kontofuehrung === "0 €");
    if (nullEuro) expect(gMatch({ rechtsform: "freiberufler", bargeld: "nein", wichtig: "kosten" })!.werte.kontofuehrung).toBe("0 €");
    expect(gMatch({ rechtsform: "freiberufler", bargeld: "nein", wichtig: "unterkonten" })!.werte.unterkonten).not.toBe("Keine");
  });

  it("passt kein Konto zu allen Antworten, fallen erst „wichtiger“, dann Bargeld weg; die Rechtsform bleibt", () => {
    const ohneBargeld = geschaeftsReihe.map((a) => ({ ...a, werte: { ...a.werte, einzahlen: "Nicht möglich" } }));
    const m = gMatch({ rechtsform: "gesellschaft", bargeld: "ja" }, ohneBargeld)!;
    expect(m).toBeTruthy();
    expect(passtRechtsform(m, "gesellschaft")).toBe(true);
  });

  it("Regel 20 und LG3e: Der Partnerlink hebt kein Konto, aber ohne Partnerlink führt der Check nicht hin", () => {
    for (const a of ALLE_WEGE) {
      const m = gMatch(a)!;
      const ohneLink = geschaeftsReihe.map((x) => (x.id === m.id ? { ...x, link: undefined } : x));
      const ersatz = gMatch(a, ohneLink);
      if (ersatz) expect(ersatz.id, JSON.stringify(a)).not.toBe(m.id);
      const e = gErgebnisAus(a, "kopf")!;
      expect(e.partner).toBe(true);
      expect(e.link).toMatch(/^\/out\//);
    }
  });

  it("wer ein kostenloses Konto will, bekommt eins: „Im Monat nichts zahlen“ führt zu 0 € Kontoführung und zur Überschrift „kostenloses“", () => {
    for (const rechtsform of ["freiberufler", "gewerbe", "gesellschaft"] as const) {
      const e = gErgebnisAus({ rechtsform, bargeld: "nein", wichtig: "kosten" }, "kopf")!;
      expect(e.anbieter.werte.kontofuehrung, rechtsform).toBe("0 €");
      expect(e.ueberschrift).toBe(`Dein Ergebnis: ein kostenloses Geschäftskonto bei ${e.anbieter.name}`);
    }
    // Ohne diesen Wunsch steht „kostenloses“ nur, wenn das Konto wirklich 0 € Kontoführung hat.
    const e = gErgebnisAus({ rechtsform: "freiberufler", bargeld: "nein", wichtig: "unterkonten" }, "kopf")!;
    expect(e.ueberschrift.includes("kostenloses")).toBe(e.anbieter.werte.kontofuehrung === "0 €");
  });
});

describe("Ergebnis", () => {
  it("Überschrift, Satz aus den Antworten, Preis und Haken kommen aus den Daten; ein Knopf „Konto eröffnen“ über /out mit Kennung", () => {
    const e = gErgebnisAus({ rechtsform: "freiberufler", bargeld: "nein", wichtig: "unterkonten" }, "kopf")!;
    // „kostenloses“ steht nur, wenn das Konto 0 € Kontoführung hat (Daten, nicht fest); Platz 1 kommt seit 07.12.2026 aus der Formel (Regel 20).
    const gratis = e.preis === "0 € im Monat";
    expect(e.ueberschrift).toBe(`Dein Ergebnis: ein ${gratis ? "kostenloses " : ""}Geschäftskonto bei ${e.anbieter.name}`);
    expect(e.satz).toMatch(/^Du bist Freiberufler und willst Unterkonten für die Steuer\. Dafür passt /);
    expect(e.preis).toMatch(/ im Monat$/);
    expect(e.vorteile[0]).toMatch(/^Unterkonten: /);
    expect(e.vorteile).toContain("Ohne Zinsen und ohne Dispo");
    expect(e.vorteile.length).toBeLessThanOrEqual(4);
    expect(e.knopf).toBe("Konto eröffnen");
    expect(e.link).toBe(e.partner ? `${e.anbieter.link}?src=${gSrc("kopf", e.anbieter)}` : `https://${e.anbieter.domain}`);
    expect(gErgebnisAus({ rechtsform: "freiberufler" }, "kopf")).toBeNull();
  });

  it("die Passung ist gerechnet, höchstens 98, und hängt am Konto (nicht fest)", () => {
    const werte = new Set<number>();
    for (const a of ALLE_WEGE) {
      const e = gErgebnisAus(a, "homepage")!;
      expect(e.passung).toBeGreaterThan(50);
      expect(e.passung).toBeLessThanOrEqual(G_PASSUNG_MAX);
      werte.add(e.passung);
    }
    expect(werte.size).toBeGreaterThan(1);
    // Ein Konto ohne Bargeld-Einzahlung passt zu „Ja, regelmäßig“ schlechter als eins mit Einzahlen 0 €.
    const mitBar = gMatch({ rechtsform: "gewerbe", bargeld: "ja" })!;
    const ohneBar = geschaeftskontoAnzeige.find((a) => a.werte.einzahlen === "Nicht möglich" && a.werte.gewerbe === true)!;
    expect(gPassung(mitBar, { rechtsform: "gewerbe", bargeld: "ja" })).toBeGreaterThan(gPassung(ohneBar, { rechtsform: "gewerbe", bargeld: "ja" }));
  });

  it("die Kennung hat die Form fg + Einstieg + Anbieter und wird von der Zuordnung angenommen", () => {
    for (const q of ["kopf", "menue", "blog", "freebie", "business", "homepage"] as GQuelle[])
      for (const a of ALLE_WEGE) {
        const e = gErgebnisAus(a, q)!;
        // Ein Konto ohne Partnerlink (Regel 20) führt über den normalen Link und hat keine Kennung.
        if (!e.partner) continue;
        const src = new URL(e.link, "https://finanzmuslim.com").searchParams.get("src")!;
        expect(src).toMatch(GESCHAEFT_SRC);
        expect(istGueltigeQuelle(src)).toBe(true);
        expect(src.length).toBeLessThanOrEqual(20);
      }
  });

  it("der Ladescreen zählt bis zur Zahl der Geschäftskonten im Vergleich und hat genau vier Zeilen", () => {
    const t = gLadenTexte({ rechtsform: "gesellschaft", bargeld: "nein", wichtig: "kosten" });
    expect(t.zaehlerMax).toBe(geschaeftsAnzahl);
    expect(t.schritte).toHaveLength(4);
    expect(t.schritte[2]).toContain("{n} von {max}");
  });
});

describe("Getrennte Wege", () => {
  it("VG24-02: ein Selbsttest, Geschäftskonto steht genau als dritte Antwort der ersten Frage, alle anderen Fragen des Checks nennen nichts davon", () => {
    expect(FRAGEN.ziel.optionen.map((o) => o.titel)).toEqual(["Neues Bankkonto", "Depot zum Investieren", "Geschäftskonto", "Noch unsicher"]);
    const texte = [
      ...Object.values(FRAGEN).flatMap((f) =>
        [f.warum, f.titel, ...f.optionen.filter((o) => !(f.id === "ziel" && o.wert === "geschaeft")).flatMap((o) => [o.titel, o.unter ?? ""])],
      ),
      ...Object.values(UEBERSCHRIFT),
      UNTERZEILE,
      UNSICHER_SATZ,
    ].join(" ");
    expect(texte).not.toMatch(/Geschäft|Gewerbe|GmbH|Freiberuf|Business/i);
  });

  it("nur die Geschäftskonto-Seite gilt als Geschäftskonto-Seite", () => {
    expect(istGeschaeftskontoSeite("/vergleich/geschaeftskonto")).toBe(true);
    for (const p of ["/vergleich/girokonto", "/vergleich/depot", "/", "/check", "/blog/girokonto-ohne-zinsen"]) expect(istGeschaeftskontoSeite(p)).toBe(false);
  });

  it("die neue Adresse wird vorgerendert mit noindex, steht nicht in der Sitemap und ist bewusst draußen eingetragen", () => {
    expect(nichtIndexiert).toContain(GESCHAEFT_CHECK_PFAD);
    expect(alleRouten().map((r) => r.pfad)).not.toContain(GESCHAEFT_CHECK_PFAD);
    expect(bewusstDraussen.map((b) => b.pfad)).toContain(GESCHAEFT_CHECK_PFAD);
  });
});

describe("Herkunft Geschäftskonto (VG23-09, 03.12.2026)", () => {
  const alle = { rechtsform: "gewerbe", bargeld: "ja" } as const;

  it("jede Herkunft hat ihr eigenes Kürzel in der Kennung: Beitrag fgbl, Freebie fgfr, Stichwort Business fgbu", () => {
    const kurz = { blog: "fgbl", freebie: "fgfr", business: "fgbu", kopf: "fgko", menue: "fgme", homepage: "fghp" } as const;
    // VW6D: Bei „Bargeld ja“ ist das Match seit N26 Business „teils“ ein Konto ohne Partnerlink (ING), darum hier der Weg zum Partnerkonto
    const mitPartner = { rechtsform: "gewerbe", bargeld: "nein", wichtig: "kosten" } as const;
    for (const [q, vorn] of Object.entries(kurz)) {
      const src = new URL(gErgebnisAus(mitPartner, q as GQuelle)!.link, "https://finanzmuslim.com").searchParams.get("src")!;
      expect(src.startsWith(vorn), q).toBe(true);
    }
  });

  it("wer von einer Geschäftskonto-Seite kommt, sieht „passt zu deiner Anfrage“, ohne Herkunft steht keins", () => {
    expect(ANFRAGE_HINWEIS).toBe("passt zu deiner Anfrage");
    for (const q of ["kopf", "menue", "blog", "freebie", "business"] as GQuelle[]) expect(gErgebnisAus(alle, q)!.hinweis, q).toBe(ANFRAGE_HINWEIS);
    expect(gErgebnisAus(alle, "homepage")!.hinweis).toBeUndefined();
    expect(gHinweis("blog")).toBe(ANFRAGE_HINWEIS);
    expect(gHinweis("homepage")).toBeUndefined();
  });

  it("das Match selbst hängt nicht von der Herkunft ab (dieselbe Rangfolge wie im Vergleich)", () => {
    const ids = (["kopf", "blog", "freebie", "business", "homepage"] as GQuelle[]).map((q) => gErgebnisAus(alle, q)!.anbieter.id);
    expect(new Set(ids).size).toBe(1);
  });

  it("geschaeftEinstiegFuer: Vergleich bleibt kopf oder menue, Beitrag blog, Freebie freebie, sonst null", () => {
    expect(geschaeftEinstiegFuer("/vergleich/geschaeftskonto", "kopf")).toBe("kopf");
    expect(geschaeftEinstiegFuer("/vergleich/geschaeftskonto/", "menue")).toBe("menue");
    expect(geschaeftEinstiegFuer("/blog/geschaeftskonto-fuer-muslime", "kopf")).toBe("blog");
    expect(geschaeftEinstiegFuer("/vorlagen/geschaeftskonto-vergleich", "menue")).toBe("freebie");
    expect(geschaeftEinstiegFuer("/vergleich/girokonto", "kopf")).toBeNull();
    expect(geschaeftEinstiegFuer("/", "kopf")).toBeNull();
  });

  it("geschaeftEinstiegAusCheck: nur Geschäftskonto-Herkunft hat die erste Frage schon beantwortet (VG24-02)", () => {
    expect(geschaeftEinstiegAusCheck("geschaeftskonto", null)).toBe("business");
    expect(geschaeftEinstiegAusCheck("geschaeftskonto", "blog")).toBe("blog");
    expect(geschaeftEinstiegAusCheck(null, "business")).toBe("business");
    expect(geschaeftEinstiegAusCheck(null, "geschaeftskonto-blog")).toBe("blog");
    expect(geschaeftEinstiegAusCheck(null, "geschaeftskonto-freebie")).toBe("freebie");
    expect(geschaeftEinstiegAusCheck(null, "kopf", "geschaeft")).toBe("kopf");
    expect(geschaeftEinstiegAusCheck(null, null, "geschaeft")).toBe("homepage");
    for (const [art, q] of [[null, null], ["konto", "kopf"], ["depot", "aktienliste"], [null, "quiz"], [null, "blog"]] as const) expect(geschaeftEinstiegAusCheck(art, q), `${art} ${q}`).toBeNull();
  });

  it("geschaeftSelbsttestLink: die alte Adresse leitet in /check mit Geschäftskonto vorgewählt, die Herkunft bleibt", () => {
    expect(geschaeftSelbsttestLink("kopf")).toBe("/check?start=2&a1=geschaeft&quelle=kopf");
    expect(geschaeftSelbsttestLink("blog")).toBe("/check?start=2&a1=geschaeft&quelle=blog");
    expect(geschaeftSelbsttestLink(null)).toBe("/check?start=2&a1=geschaeft");
    expect(geschaeftZielAusCheck("geschaeftskonto", null)).toBe("/check?start=2&a1=geschaeft&quelle=business");
    expect(geschaeftZielAusCheck("konto", "kopf")).toBeNull();
  });
});
