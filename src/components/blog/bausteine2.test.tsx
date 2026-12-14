import { BROKER_PLAETZE } from "@/data/brokerSeitePlaetze";
import { act, fireEvent, render } from "@testing-library/react";
import { MemoryRouter, Link } from "react-router-dom";
import { describe, expect, it } from "vitest";
import {
  AufrufBlock,
  BeitragsKopf,
  BeitragsRahmen,
  BildMitUnterzeile,
  DasWichtigsteListe,
  FragenOffen,
  GoogleKastenRuhig,
  InhaltLinks,
  MATCH_ZIEL,
  RuhigeTabelle,
  SchlussAufruf,
  TOP3_ZIEL,
  TitelbildBlau,
  TitelbildStartseiten,
  antwortText,
  brotkrumenSchema,
  faqSchema,
  topDreiSeite,
  type Frage,
} from "./bausteine2";
import { GOOGLE_QUELLE, INSTAGRAM, YOUTUBE } from "./bausteine";
import { depotAnzahl } from "@/data/depotRatgeber";
import { depotAnzeige } from "@/data/anzeige/depot";
import { DEPOT_FINANZ_MAX } from "@/data/finanzMax";
import { werteAus } from "@/lib/vergleichAssistent";
import { festeRouten, nichtIndexiert } from "@/data/routen";

describe("bausteine2: Fragen mit Absätzen und Links, Das Wichtigste, Schluss-Aufruf", () => {
  const fragen: Frage[] = [
    { frage: "Eins?", antwort: ["Erster Absatz.", "Zweiter Absatz."] },
    {
      frage: "Zwei?",
      antwort: (
        <>
          Siehe <Link to="/blog/halal-etf">Beste Halal ETFs 2026</Link>.
        </>
      ),
    },
    { frage: "Drei?", antwort: "Nur Text." },
  ];

  it("FragenOffen zeigt je Antwort einen oder mehrere Absätze und erhält Links", () => {
    const { container } = render(
      <MemoryRouter>
        <FragenOffen fragen={fragen} />
      </MemoryRouter>,
    );
    const blocke = container.querySelectorAll('[data-vorlage="fragen-offen"] > div');
    expect(blocke.length).toBe(3);
    expect(blocke[0].querySelectorAll("p").length).toBe(2);
    expect(blocke[1].querySelector('a[href="/blog/halal-etf"]')?.textContent).toBe("Beste Halal ETFs 2026");
    expect(blocke[2].querySelectorAll("p").length).toBe(1);
  });

  it("faqSchema nimmt den reinen Text, Absätze mit Leerzeichen verbunden", () => {
    const schema = faqSchema(fragen, "https://finanzmuslim.com/blog/x");
    const texte = schema.mainEntity.map((q) => q.acceptedAnswer.text);
    expect(texte).toEqual(["Erster Absatz. Zweiter Absatz.", "Siehe Beste Halal ETFs 2026.", "Nur Text."]);
    expect(antwortText(["a", <b key="b">b</b>])).toBe("a b");
  });

  it("DasWichtigsteListe: Kasten mit blauer Linie, H2 mit Kennung, ganze Sätze oder Leitwort plus Text", () => {
    const { container } = render(<DasWichtigsteListe punkte={["Erster Satz.", { lead: "Leitwort.", text: "Rest." }]} />);
    const kasten = container.querySelector('[data-vorlage="das-wichtigste"]');
    expect(kasten?.className).toContain("border-l-2");
    expect(container.querySelector("h2#das-wichtigste")?.textContent).toBe("Das Wichtigste");
    const punkte = container.querySelectorAll("li");
    expect(punkte.length).toBe(2);
    expect(punkte[0].textContent).toBe("Erster Satz.");
    expect(punkte[1].querySelector("strong")?.textContent).toBe("Leitwort.");
    expect(punkte[1].textContent).toBe("Leitwort. Rest.");
  });

  it("Teilen im Kopf: LinkedIn, WhatsApp, Facebook und Link kopieren mit der Beitragsadresse, kein X, dazu unsere Kanäle", () => {
    const url = "https://finanzmuslim.com/blog/x";
    const { container } = render(
      <MemoryRouter>
        <BeitragsKopf rubrik="Depot" titel="Titel" bild={<div />} veroeffentlicht={{ text: "1", iso: "2026-12-01" }} aktualisiert={{ text: "2", iso: "2026-12-02" }} url={url} />
      </MemoryRouter>,
    );
    const teilen = container.querySelector('[data-vorlage="teilen"]');
    const links = Array.from(teilen?.querySelectorAll("a") ?? []).map((a) => a.getAttribute("href") ?? "");
    expect(links.some((h) => h.startsWith("https://www.linkedin.com/sharing/") && h.includes(encodeURIComponent(url)))).toBe(true);
    expect(links.some((h) => h.startsWith("https://wa.me/") && h.includes(encodeURIComponent(url)))).toBe(true);
    expect(links.some((h) => h.startsWith("https://www.facebook.com/sharer/") && h.includes(encodeURIComponent(url)))).toBe(true);
    expect(links.some((h) => /twitter\.com|x\.com/.test(h))).toBe(false);
    expect(links).toContain(INSTAGRAM);
    expect(links).toContain(YOUTUBE);
    expect(teilen?.querySelector('button[aria-label="Link kopieren"]')).not.toBeNull();
    expect(teilen?.textContent).toContain("Teilen");
  });

  it("InhaltLinks: Karte R2 führt zur Top-3-Seite, R1 zum Match, Ring P2 zählt die Minuten aus dem Text", async () => {
    document.body.innerHTML = "";
    const r2 = render(
      <MemoryRouter>
        <BeitragsRahmen kopf={<div />} leiste={<InhaltLinks eintraege={[{ id: "a", titel: "A" }]} />}>
          <p>{Array.from({ length: 1000 }, () => "Wort").join(" ")}</p>
        </BeitragsRahmen>
      </MemoryRouter>,
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    const karte = r2.container.querySelector('[data-vorlage="karte-r2"]');
    expect(karte?.textContent).toContain("Unsere Top 3 Depots für Muslime");
    expect(karte?.textContent).toContain(`Zur Top 3 aus ${depotAnzahl} Depots`);
    expect(Array.from(karte?.querySelectorAll("a") ?? []).every((a) => a.getAttribute("href") === TOP3_ZIEL)).toBe(true);
    expect(r2.container.querySelector('[data-vorlage="lese-ring"]')?.getAttribute("aria-label")).toBe("Noch etwa 5 Minuten Lesezeit");
    r2.unmount();
    const r1 = render(
      <MemoryRouter>
        <InhaltLinks eintraege={[{ id: "a", titel: "A" }]} karte="r1" lesezeit={7} />
      </MemoryRouter>,
    );
    expect(r1.container.querySelector('[data-vorlage="karte-r1"] a[data-aufruf-fassung="r1"]')?.getAttribute("href")).toBe(MATCH_ZIEL);
    expect(r1.container.textContent).not.toContain("60 Sekunden");
  });

  it("BeitragsRahmen: Einstieg steht vor dem Text; Kopf mit Pfad „Finanzmuslim Blog / Rubrik / Titel“, Rubrik mit Ziel als Link", () => {
    const { container } = render(
      <MemoryRouter>
        <BeitragsRahmen
          einstieg="Der Einstieg."
          kopf={
            <BeitragsKopf rubrik="Vergleich" rubrikZiel="/vergleich/depot" titel="A vs B" bild={<div />} veroeffentlicht={{ text: "1", iso: "2026-12-01" }} aktualisiert={{ text: "2", iso: "2026-12-02" }} />
          }
        >
          <p>Text</p>
        </BeitragsRahmen>
      </MemoryRouter>,
    );
    expect(container.querySelector('[data-vorlage="einstieg"]')?.textContent).toBe("Der Einstieg.");
    const pfad = container.querySelector('nav[aria-label="Brotkrumen"]');
    expect(pfad?.textContent?.replace(/\s+/g, " ")).toBe("Finanzmuslim Blog / Vergleich / A vs B");
    expect(pfad?.querySelector('a[href="/blog"]')).not.toBeNull();
    expect(pfad?.querySelector('a[href="/vergleich/depot"]')?.textContent).toBe("Vergleich");
    const kopf = container.querySelector('[data-vorlage="beitragskopf"]');
    expect(kopf?.querySelectorAll("p").length).toBeLessThanOrEqual(4);
  });

  it("brotkrumenSchema: Rubrik nur mit Ziel, Titel mit Beitragsadresse", () => {
    const mit = brotkrumenSchema({ rubrik: "Vergleich", rubrikZiel: "/vergleich/depot", titel: "T", url: "https://finanzmuslim.com/blog/x" });
    expect(mit.itemListElement.map((s) => s.name)).toEqual(["Start", "Finanzmuslim Blog", "Vergleich", "T"]);
    expect(mit.itemListElement[2].item).toBe("https://finanzmuslim.com/vergleich/depot");
    const ohne = brotkrumenSchema({ rubrik: "Investieren", titel: "T", url: "https://finanzmuslim.com/blog/x" });
    expect(ohne.itemListElement.map((s) => s.name)).toEqual(["Start", "Finanzmuslim Blog", "T"]);
  });

  it("TitelbildStartseiten (Podest, Runde 3): Platz 1 in der Mitte, größer und höher, „Nr. 1“ darüber, kein „vs“, kein Band, Zuschnitt oben", () => {
    const { container } = render(
      <TitelbildStartseiten
        bilder={[{ src: "/a.jpg", name: "A Bank", oben: 0.125 }, { src: "/b.jpg", name: "B Bank" }, { src: "/c.jpg", name: "C Bank" }]}
        alt="t"
      />,
    );
    // Reihenfolge im Bild: Platz 2 links, Platz 1 Mitte, Platz 3 rechts
    const kacheln = [...container.querySelectorAll("[data-platz]")];
    expect(kacheln.map((k) => k.getAttribute("data-platz"))).toEqual(["2", "1", "3"]);
    expect([...container.querySelectorAll("img[src$='.jpg']")].map((i) => i.getAttribute("src"))).toEqual(["/b.jpg", "/a.jpg", "/c.jpg"]);
    const breite = (k: Element) => parseFloat((k as HTMLElement).style.width);
    const oben = (k: Element) => parseFloat((k as HTMLElement).style.top);
    expect(breite(kacheln[1]) / breite(kacheln[0])).toBeGreaterThan(1.1);
    expect(oben(kacheln[1])).toBeLessThan(oben(kacheln[0]));
    expect(oben(kacheln[0])).toBe(oben(kacheln[2]));
    expect(container.querySelector('[data-vorlage="nr-eins"]')?.textContent).toBe("Nr. 1");
    expect(container.textContent).not.toMatch(/vs/);
    expect(container.querySelector('[data-vorlage="muslim-bezug"]')).toBeNull();
    // Zuschnitt: das Foto ist um den abgeschnittenen Anteil höher und nach oben verschoben (nur zugeschnitten, nichts übermalt)
    const foto = container.querySelector("img[src='/a.jpg']") as HTMLElement;
    expect(parseFloat(foto.style.height)).toBeCloseTo(100 / 0.875, 1);
    expect(parseFloat(foto.style.top)).toBeLessThan(0);
    // Handy: Rand in der Hintergrundfarbe der Seite, 20 px links und rechts wie der Text
    const huelle = container.querySelector('[data-vorlage="titelbild-startseiten"]')!;
    expect(huelle.className).toContain("bg-[hsl(var(--blog-grund))]");
    expect(huelle.className).toContain("px-5");
  });

  it("TitelbildStartseiten: ohne Domain steht der Name als Text in der weißen Kachel", () => {
    const { container } = render(<TitelbildStartseiten bilder={[{ src: "/a.jpg", name: "ETF A" }, { src: "/b.jpg", name: "ETF B" }, { src: "/c.jpg", name: "ETF C" }]} alt="t" />);
    expect(container.textContent).toContain("ETF A");
    expect(container.textContent).toContain("ETF C");
  });

  it("RuhigeTabelle: die Spalte der Nummer 1 trägt die Marke „Unsere Nr. 1“ im Kopf und eine leichte Tönung", () => {
    const { container } = render(
      <RuhigeTabelle beschriftung="t" spalten={["A", "B"]} nrEinsSpalte={1} zeilen={[{ schluessel: "x", merkmal: "M", werte: ["1", "2"] }]} />,
    );
    const kopf = container.querySelector("th[data-nr-eins]")!;
    expect(kopf.textContent).toBe("Unsere Nr. 1 B");
    expect(container.querySelectorAll("th[data-nr-eins]").length).toBe(1);
    expect(container.querySelectorAll("tbody td")[1].className).toContain("--blog-akzent");
    expect(container.querySelectorAll("tbody td")[0].className).not.toContain("--blog-akzent");
  });

  it("InhaltLinks zeigt die volle Überschrift: aus `voll`, sonst aus dem Dokument, sonst den kurzen Titel", async () => {
    document.body.innerHTML = "";
    const quelle = document.createElement("h2");
    quelle.id = "b";
    quelle.textContent = "Die ganze Überschrift aus dem Text";
    document.body.appendChild(quelle);
    const { container } = render(
      <MemoryRouter>
        <InhaltLinks
          eintraege={[
            { id: "a", titel: "Kurz", voll: "Volle Überschrift von Hand" },
            { id: "b", titel: "Kurz B" },
            { id: "c", titel: "Nur kurz" },
          ]}
          aufruf={{ titel: "T", knopfText: "K", ziel: "/vergleich/depot" }}
        />
      </MemoryRouter>,
    );
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    const texte = Array.from(container.querySelectorAll('[data-vorlage="toc-kasten"] ol a')).map((a) => a.textContent);
    expect(texte).toEqual(["Volle Überschrift von Hand", "Die ganze Überschrift aus dem Text", "Nur kurz"]);
    expect(container.querySelector('[data-vorlage="toc-viereck"]')).not.toBeNull();
    expect(container.textContent).toContain("Inhalt");
    const knopf = container.querySelector("nav button");
    if (knopf) fireEvent.click(knopf);
    expect(container.querySelectorAll("nav ol a").length).toBe(3);
  });

  it("GoogleKastenRuhig führt auf denselben Link wie der alte Google-Kasten", () => {
    const { container } = render(<GoogleKastenRuhig />);
    const a = container.querySelector("a");
    expect(a?.getAttribute("href")).toBe(GOOGLE_QUELLE);
    expect(a?.textContent).toContain("bevorzugte Quelle");
  });

  it("SchlussAufruf trägt Oberzeile, Überschrift, Satz und Knopf mit Ziel", () => {
    const { container } = render(
      <MemoryRouter>
        <SchlussAufruf oberzeile="Dein nächster Schritt" titel="Jetzt vergleichen" satz="Ein Satz." knopfText="Zum Vergleich" ziel="/vergleich/depot" kacheln={false} />
      </MemoryRouter>,
    );
    const t = container.textContent ?? "";
    expect(t).toContain("Dein nächster Schritt");
    expect(t).toContain("Jetzt vergleichen");
    expect(t).toContain("Ein Satz.");
    expect(container.querySelector("a")?.getAttribute("href")).toBe("/vergleich/depot");
  });

  it("BildMitUnterzeile gibt ohne Bild nichts aus, mit Schalter den Platzhalter, mit Bild das Bild samt Unterzeile", () => {
    const leer = render(<BildMitUnterzeile alt="a" unterzeile="Unterzeile ohne Bild" />);
    expect(leer.container.innerHTML).toBe("");
    const schalter = render(<BildMitUnterzeile alt="a" platzhalter="App" unterzeile="u" />);
    expect(schalter.container.textContent).toContain("Bild folgt");
    const echt = render(<BildMitUnterzeile src="/x.webp" alt="Beschreibung" unterzeile="Echte Unterzeile" />);
    expect(echt.container.querySelector("img")?.getAttribute("src")).toBe("/x.webp");
    expect(echt.container.querySelector("figure")?.getAttribute("data-rahmen")).toBe("f2");
    expect(render(<BildMitUnterzeile src="/y.webp" format="hoch" alt="a" unterzeile="u" />).container.querySelector("figure")?.getAttribute("data-rahmen")).toBe("i1");
    expect(echt.container.textContent).toContain("Echte Unterzeile");
    expect(echt.container.textContent).not.toContain("Bild folgt");
  });

  it("TitelbildBlau: Versus mit „vs“, Anleitung mit Pfeil, Bestenliste nur mit Themenwort, alter Name logos gilt weiter", () => {
    const drei = [{ name: "A Bank" }, { name: "B Bank" }, { name: "C Bank" }];
    const versus = render(<TitelbildBlau zeilen={drei} alt="v" />);
    expect(versus.container.textContent?.match(/vs/g)?.length).toBe(2);
    const alt = render(<TitelbildBlau logos={drei} alt="v" />);
    expect(alt.container.textContent?.match(/vs/g)?.length).toBe(2);
    const anleitung = render(<TitelbildBlau zeilen={["Trade Republic", "neues Depot"]} trenner="→" alt="a" />);
    expect(anleitung.container.textContent).toContain("Trade Republic");
    expect(anleitung.container.textContent).toContain("neues Depot");
    expect(anleitung.container.textContent).toContain("→");
    expect(anleitung.container.textContent).not.toContain("vs");
    const ohneTrenner = render(<TitelbildBlau zeilen={["A", "B"]} trenner="" alt="o" />);
    expect(ohneTrenner.container.textContent).toBe("AB");
    const liste = render(<TitelbildBlau themenwort="Halal ETFs" alt="l" />);
    expect(liste.container.textContent).toBe("Halal ETFs");
  });

  const aufruf = (el: JSX.Element) => render(<MemoryRouter>{el}</MemoryRouter>).container;

  it("AufrufBlock: genau die Fassungen c1, c3, c5, c6; ohne „Öffnet unseren …“ und ohne „3 Fragen, 60 Sekunden“", () => {
    for (const v of ["c1", "c3", "c5", "c6"] as const) {
      const c = aufruf(<AufrufBlock variante={v} danach="Öffnet unseren Depot-Vergleich." />);
      expect(c.querySelector(`[data-variante="${v}"]`)).not.toBeNull();
      expect(c.textContent).not.toContain("Öffnet unseren");
      expect(c.textContent).not.toContain("60 Sekunden");
      expect(c.textContent).not.toMatch(/\d+\s?%/);
      const knopf = c.querySelector("a[data-aufruf-fassung]");
      expect(knopf?.getAttribute("data-aufruf-fassung")).toBe(v);
      expect(knopf?.querySelector("svg")).not.toBeNull();
    }
  });

  it("AufrufBlock: Top 3 (c3, c5) führt auf die Top-3-Seite, Match (c1, c6) auf den Check; alte Namen gelten weiter", () => {
    expect(aufruf(<AufrufBlock variante="c3" />).querySelector("a")?.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(aufruf(<AufrufBlock variante="c5" />).querySelector("a")?.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(aufruf(<AufrufBlock variante="c1" />).querySelector("a")?.getAttribute("href")).toBe(MATCH_ZIEL);
    expect(aufruf(<AufrufBlock variante="c6" />).querySelector("a")?.getAttribute("href")).toBe(MATCH_ZIEL);
    const alt = { voll: "c5", top3: "c3", hell: "c5", zeile: "c3" } as const;
    for (const [name, neu] of Object.entries(alt)) {
      const c = aufruf(<AufrufBlock variante={name as keyof typeof alt} knopfText="K" ziel="/vergleich/depot" />);
      expect(c.querySelector(`[data-variante="${neu}"]`)).not.toBeNull();
      expect(c.querySelector("a")?.getAttribute("href")).toBe("/vergleich/depot");
    }
  });

  it("Die Top-3-Seite gibt es, und C3 zeigt ihre drei Anbieter und die Zahl der Depots aus den Daten", () => {
    expect(nichtIndexiert).toContain(TOP3_ZIEL);
    expect(festeRouten.some((r) => r.pfad === TOP3_ZIEL)).toBe(false);
    const c = aufruf(<AufrufBlock variante="c3" />);
    expect(c.textContent).toContain(`Aus unserem Depot-Vergleich mit ${depotAnzahl} Depots`);
    expect(c.querySelectorAll('[data-variante="c3"] ol > li').length).toBe(3);
    // Seit 07.12.2026 (Regel 20): die ersten drei Depots in der Reihenfolge der Formel (Platz 1 bis 3 des Depot-Vergleichs), mit oder ohne Partnerweg, kein Name fest.
    const formel = werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] }).passt.filter((t) => !t.kredit).slice(0, 3);
    expect(topDreiSeite().map((k) => k.id)).toEqual(formel.map((t) => t.anbieter.id));
    // Die Nummern im Block sind genau diese Plätze.
    expect(Array.from(c.querySelectorAll('[data-variante="c3"] ol > li')).map((li) => li.textContent?.charAt(0))).toEqual(["1", "2", "3"]);
    expect(topDreiSeite().map((k) => k.id)).toEqual(BROKER_PLAETZE.map((k) => k.id));
  });

  it("Match-Bild zeigt Smartbroker+ statt flatex", () => {
    const c = aufruf(<AufrufBlock variante="c1" />);
    expect(c.innerHTML).toContain("smartbrokerplus");
    expect(c.innerHTML).not.toContain("flatex");
  });

  it("RuhigeTabelle markiert die hervorgehobene Spalte", () => {
    const { container } = render(
      <RuhigeTabelle beschriftung="t" spalten={["A", "B", "C"]} hervorgehobeneSpalte={2} zeilen={[{ schluessel: "x", merkmal: "M", werte: ["1", "2", "3"] }]} />,
    );
    const zellen = container.querySelectorAll("tbody td");
    expect(zellen.length).toBe(3);
    expect(zellen[2].className).toContain("bg-primary/[0.07]");
    expect(zellen[0].className).not.toContain("bg-primary/[0.07]");
  });
});
