import { render } from "@testing-library/react";
import { MemoryRouter, Link } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AufrufBlock, BildMitUnterzeile, DasWichtigsteListe, FragenOffen, RuhigeTabelle, SchlussAufruf, TitelbildBlau, antwortText, faqSchema, topDrei, type Frage } from "./bausteine2";
import { kreditKurz, zinsHinweis } from "@/data/zinsHinweise";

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

  it("DasWichtigsteListe: H2 mit Kennung und eine Liste ganzer Sätze", () => {
    const { container } = render(<DasWichtigsteListe punkte={["Erster Satz.", "Zweiter Satz."]} />);
    expect(container.querySelector("h2#das-wichtigste")?.textContent).toBe("Das Wichtigste");
    expect(container.querySelectorAll("li").length).toBe(2);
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

  it("AufrufBlock top3 zeigt unter jedem Depot den Hinweis aus den Daten, ohne Hinweis keine Zeile", () => {
    const { container } = render(
      <MemoryRouter>
        <AufrufBlock variante="top3" knopfText="Top 3 Depots ansehen" ziel="/vergleich/depot" />
      </MemoryRouter>,
    );
    const drei = topDrei();
    const zeilen = Array.from(container.querySelectorAll('[data-variante="top3"] ul > li'));
    expect(zeilen.length).toBe(drei.length);
    drei.forEach(({ anbieter }, i) => {
      const erwartet = kreditKurz("depot", anbieter) ?? zinsHinweis("depot", anbieter);
      const hinweis = zeilen[i].querySelector(":scope > p");
      expect(hinweis?.textContent ?? undefined).toBe(erwartet);
    });
    expect(container.textContent).toContain("Werbung");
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
