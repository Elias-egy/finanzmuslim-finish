import { act, fireEvent, render } from "@testing-library/react";
import { MemoryRouter, Link } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AufrufBlock, BeitragsKopf, BildMitUnterzeile, DasWichtigsteListe, FragenOffen, GoogleKastenRuhig, InhaltLinks, RuhigeTabelle, SchlussAufruf, TitelbildBlau, antwortText, faqSchema, topDrei, type Frage } from "./bausteine2";
import { GOOGLE_QUELLE, INSTAGRAM, YOUTUBE } from "./bausteine";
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
    const texte = Array.from(container.querySelectorAll('aside[aria-label="Inhaltsverzeichnis"] ol a')).map((a) => a.textContent);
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

  it("AufrufBlock top3 nimmt Oberzeile und Titel und bleibt als Werbung gekennzeichnet", () => {
    const { container } = render(
      <MemoryRouter>
        <AufrufBlock variante="top3" oberzeile="Halal anlegen" titel="Eigener Titel" knopfText="Top 3 Depots ansehen" ziel="/vergleich/depot" />
      </MemoryRouter>,
    );
    expect(container.textContent).toContain("Halal anlegen");
    expect(container.textContent).toContain("Eigener Titel");
    expect(container.textContent).toContain("Werbung");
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
