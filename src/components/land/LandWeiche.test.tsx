import { act, fireEvent, render } from "@testing-library/react";
import { Link, MemoryRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LandWahl } from "@/components/land/LandWahl";
import { LandWeiche } from "@/components/land/LandWeiche";

/** Alle Adressen, die je gezeichnet wurden: Die deutsche Seite darf für Wien nie dabei sein (kein Aufblitzen). */
let gezeichnet: string[] = [];
const Ort = () => {
  const { pathname, search } = useLocation();
  gezeichnet.push(pathname);
  return <p data-testid="ort" data-search={search}>{pathname}</p>;
};

let geheZu: (pfad: string) => void = () => {};
const Navigator = () => {
  const navigate = useNavigate();
  geheZu = (pfad) => navigate(pfad);
  return null;
};

const sitzung = (start: string) =>
  render(
    <MemoryRouter initialEntries={[start]}>
      <Navigator />
      <LandWahl />
      <LandWeiche>
        <Routes>
          <Route path="/gratis/:x" element={<Link to="/vergleich/depot">Zum Vergleich</Link>} />
          <Route path="*" element={<Ort />} />
        </Routes>
      </LandWeiche>
    </MemoryRouter>,
  );

const SAFARI = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit Safari/604.1";
/** Browser in einer Zeitzone und Sprache (Zeitzone über Intl, wie die Seite sie liest). */
const setzeBrowser = (zeitzone: string, sprachen: string[] = [zeitzone === "Europe/Vienna" ? "de-AT" : zeitzone === "Europe/Zurich" ? "de-CH" : "de-DE"], ua = SAFARI) => {
  Object.defineProperty(window.navigator, "languages", { value: sprachen, configurable: true });
  Object.defineProperty(window.navigator, "userAgent", { value: ua, configurable: true });
  const echt = Intl.DateTimeFormat;
  vi.spyOn(Intl, "DateTimeFormat").mockImplementation(((l?: string | string[], o?: Intl.DateTimeFormatOptions) => echt(l, { ...o, timeZone: zeitzone })) as never);
};

describe("Stille Ländererkennung (VG21)", () => {
  beforeEach(() => {
    gezeichnet = [];
    sessionStorage.clear();
    document.cookie = "fm_land=; Max-Age=0; Path=/";
  });
  afterEach(() => vi.restoreAllMocks());

  it("Wien: der Vergleich öffnet sofort die Österreich-Fassung, die deutsche Seite wird nie gezeichnet", () => {
    setzeBrowser("Europe/Vienna");
    const { getByTestId } = sitzung("/vergleich/depot");
    expect(getByTestId("ort").textContent).toBe("/at/vergleich/depot");
    expect(gezeichnet).not.toContain("/vergleich/depot");
  });

  it("Berlin: alles wie heute", () => {
    setzeBrowser("Europe/Berlin");
    const { getByTestId } = sitzung("/vergleich/depot");
    expect(getByTestId("ort").textContent).toBe("/vergleich/depot");
    act(() => geheZu("/vergleich/girokonto"));
    expect(getByTestId("ort").textContent).toBe("/vergleich/girokonto");
    act(() => geheZu("/out/norisbank"));
    expect(getByTestId("ort").textContent).toBe("/out/norisbank");
  });

  it("Zürich (VW6, Elias 16.12.2026: Schweiz online): Depot und Girokonto gehen in die Schweiz-Fassung, Krypto bleibt deutsch (Entwurf)", () => {
    setzeBrowser("Europe/Zurich", ["de-CH"]);
    const { getByTestId } = sitzung("/vergleich/depot");
    expect(getByTestId("ort").textContent).toBe("/ch/vergleich/depot");
    expect(gezeichnet).not.toContain("/vergleich/depot");
    act(() => geheZu("/vergleich/krypto"));
    expect(getByTestId("ort").textContent).toBe("/vergleich/krypto");
  });

  it("jeder weitere Vergleich derselben Sitzung ist ebenfalls Österreich, auch ohne Merkzettel", () => {
    setzeBrowser("Europe/Vienna");
    const { getByTestId } = sitzung("/vergleich/depot");
    act(() => geheZu("/vergleich/girokonto"));
    expect(getByTestId("ort").textContent).toBe("/at/vergleich/girokonto");
    act(() => geheZu("/vergleich/krypto"));
    expect(getByTestId("ort").textContent).toBe("/at/vergleich/krypto");
    act(() => geheZu("/vergleiche"));
    expect(getByTestId("ort").textContent).toBe("/at/vergleiche");
    expect(sessionStorage.getItem("fm_land_geprueft")).toBeNull();
  });

  it("Klick vom Freebie zum Depot-Vergleich zeigt in Wien nie die deutsche Seite", () => {
    setzeBrowser("Europe/Vienna");
    const { getByText, getByTestId } = sitzung("/gratis/x");
    fireEvent.click(getByText("Zum Vergleich"));
    expect(getByTestId("ort").textContent).toBe("/at/vergleich/depot");
    expect(gezeichnet).not.toContain("/vergleich/depot");
  });

  it("?land=de bleibt Deutschland, auch in Wien und ohne Cookie (keine Schleife)", () => {
    setzeBrowser("Europe/Vienna");
    const { getByTestId } = sitzung("/vergleich/depot?land=de");
    expect(getByTestId("ort").textContent).toBe("/vergleich/depot");
  });

  it("gemerktes Deutschland bleibt, altes Österreich-Cookie gilt nicht in Berlin", () => {
    setzeBrowser("Europe/Vienna");
    document.cookie = "fm_land=de; Path=/";
    expect(sitzung("/vergleich/depot").getByTestId("ort").textContent).toBe("/vergleich/depot");
    document.cookie = "fm_land=at; Path=/";
    vi.restoreAllMocks();
    setzeBrowser("Europe/Berlin");
    expect(sitzung("/vergleich/girokonto").getAllByTestId("ort").pop()?.textContent).toBe("/vergleich/girokonto");
  });

  it("Sprache de-AT allein genügt in einer deutschen Zeitzone nicht", () => {
    setzeBrowser("Europe/Berlin", ["de-AT"]);
    expect(sitzung("/vergleich/depot").getByTestId("ort").textContent).toBe("/vergleich/depot");
  });

  it("generischer YouTube-Einstieg bleibt DE trotz alter CH-Präferenz und sekundärer CH-Sprache", () => {
    setzeBrowser("Europe/Berlin", ["de-DE", "de-CH"]);
    document.cookie = "fm_land=ch; Path=/";
    const { getByTestId } = sitzung("/vergleich/girokonto?src=yt");
    expect(getByTestId("ort").textContent).toBe("/vergleich/girokonto");
    expect(getByTestId("ort").getAttribute("data-search")).toBe("?src=yt");
    expect(document.cookie).toContain("fm_land=ch");
  });

  it("explizite CH-Adresse bzw. AT-Parameter bleiben gültig trotz deutscher Erkennung", () => {
    setzeBrowser("Europe/Berlin");
    const { getByTestId } = sitzung("/ch/vergleich/depot?src=yt");
    expect(getByTestId("ort").textContent).toBe("/ch/vergleich/depot");
    act(() => geheZu("/vergleich/girokonto?src=yt&land=at"));
    expect(getByTestId("ort").textContent).toBe("/at/vergleich/girokonto");
    expect(getByTestId("ort").getAttribute("data-search")).toBe("?src=yt&land=at");
  });

  it.each(["at", "ch"] as const)("bewusste Länderadresse %s bleibt im internen Selbsttest auf deutschem Browser", (land) => {
    setzeBrowser("Europe/Berlin");
    const { getByTestId } = sitzung(`/${land}/vergleich/depot`);
    act(() => geheZu("/check?src=pdf"));
    expect(getByTestId("ort").textContent).toBe("/check");
    expect(getByTestId("ort").getAttribute("data-search")).toBe(`?src=pdf&land=${land}`);
    act(() => geheZu("/vergleich/girokonto?src=yt"));
    expect(getByTestId("ort").textContent).toBe(`/${land}/vergleich/girokonto`);
  });

  it("bewusstes DE bleibt auch ohne Cookie im internen Vergleich und Selbsttest", () => {
    setzeBrowser("Europe/Zurich", ["de-CH"]);
    const { getByTestId } = sitzung("/vergleich/depot?land=de");
    act(() => geheZu("/vergleich/girokonto?src=yt"));
    expect(getByTestId("ort").textContent).toBe("/vergleich/girokonto");
    expect(getByTestId("ort").getAttribute("data-search")).toBe("?src=yt&land=de");
    act(() => geheZu("/check"));
    expect(getByTestId("ort").getAttribute("data-search")).toBe("?land=de");
  });

  it("Crawler und Vorschauen sehen nie etwas anderes als Deutschland", () => {
    setzeBrowser("Europe/Vienna", ["de-AT"], "Mozilla/5.0 (compatible; Googlebot/2.1)");
    document.cookie = "fm_land=at; Path=/";
    expect(sitzung("/vergleich/depot").getByTestId("ort").textContent).toBe("/vergleich/depot");
  });

  it("deutsche /out-Links der Vergleiche führen in Wien zum Österreich-Vergleich, andere nicht", () => {
    setzeBrowser("Europe/Vienna");
    expect(sitzung("/out/norisbank").getByTestId("ort").textContent).toBe("/at/vergleich/girokonto");
    expect(sitzung("/out/zoya?src=x").getAllByTestId("ort").pop()?.textContent).toBe("/out/zoya");
  });

  it("Seiten ohne Länderliste bleiben unberührt", () => {
    setzeBrowser("Europe/Vienna");
    for (const p of ["/vergleich/steuersoftware", "/vergleich/geschaeftskonto", "/blog/x", "/check", "/"]) {
      expect(sitzung(p).getAllByTestId("ort").pop()?.textContent, p).toBe(p);
    }
  });

  it("die Länderwahl führt von Österreich zu Deutschland und bleibt dort (Cookie und ?land=de)", () => {
    setzeBrowser("Europe/Vienna");
    const { getByTestId, getByLabelText } = sitzung("/vergleich/depot");
    expect(getByTestId("ort").textContent).toBe("/at/vergleich/depot");
    fireEvent.click(getByLabelText("Deutschland"));
    expect(document.cookie).toContain("fm_land=de");
    expect(getByTestId("ort").textContent).toBe("/vergleich/depot");
    act(() => geheZu("/vergleich/girokonto"));
    expect(getByTestId("ort").textContent).toBe("/vergleich/girokonto");
  });
});

describe("Knopf-Weiche zu /out (VG21)", () => {
  beforeEach(() => {
    document.cookie = "fm_land=; Max-Age=0; Path=/";
  });
  afterEach(() => vi.restoreAllMocks());

  it("bunq vom Geschäftskonto bleibt bunq, auch für Österreicher", async () => {
    setzeBrowser("Europe/Vienna");
    const { merkeSeite } = await import("@/lib/messung");
    merkeSeite("/vergleich/geschaeftskonto");
    const { getByTestId } = sitzung("/out/bunq");
    expect(getByTestId("ort").textContent).toBe("/out/bunq");
    merkeSeite("/vergleich/girokonto");
    expect(sitzung("/out/bunq").getAllByTestId("ort").pop()?.textContent).toBe("/out/bunq");
  });
});
