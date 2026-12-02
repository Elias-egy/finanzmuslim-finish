import { render } from "@testing-library/react";
import { MemoryRouter, Link } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { DasWichtigsteListe, FragenOffen, SchlussAufruf, antwortText, faqSchema, type Frage } from "./bausteine2";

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
});
