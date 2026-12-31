import { startTransition } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { skripteNachCss } from "../../scripts/skripte-spaeter.mjs";

const seite = (canonical: boolean) => {
  document.head.innerHTML = canonical ? '<link rel="canonical" href="https://finanzmuslim.com/impressum">' : "";
  document.body.innerHTML = '<div id="root"><h1>Vorab</h1></div>';
  return document.getElementById("root")!;
};

/** Startet die App wie main.tsx und sammelt, ob #root je ohne H1 dastand. */
const starte = async (canonical: boolean) => {
  vi.resetModules();
  window.history.replaceState(null, "", "/impressum");
  const wurzel = seite(canonical);
  const { pruefeVorabInhalt } = await import("./vorabInhalt");
  const { default: App } = await import("../App");
  let leer = false;
  new MutationObserver(() => (leer ||= !wurzel.querySelector("h1"))).observe(wurzel, { childList: true, subtree: true });
  pruefeVorabInhalt(wurzel);
  const root = createRoot(wurzel);
  startTransition(() => root.render(<App />));
  await vi.waitFor(() => expect(wurzel.querySelector("h1")?.textContent).toMatch(/Impressum/), { timeout: 30000 });
  root.unmount();
  return leer;
};

describe("vorgerenderter Inhalt beim ersten Zeichnen (LGB9, 31.12.2026)", () => {
  afterEach(() => vi.restoreAllMocks());

  it("bleibt stehen, bis die Seite fertig ist", async () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    expect(await starte(true)).toBe(false);
    expect(window.scrollTo).not.toHaveBeenCalled();
  }, 60000);

  it("bleibt bei der 404.html (ohne Canonical) nicht stehen", async () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    expect(await starte(false)).toBe(true);
  }, 60000);
});

describe("Skripte nach dem CSS (scripts/skripte-spaeter.mjs)", () => {
  const html =
    '<html><head><script type="module" crossorigin="" src="/assets/index-A.js"></script><link rel="modulepreload" as="script" crossorigin="" href="/assets/b-B.js"></head><body><h1>Text</h1></body></html>';

  it("nimmt Startpaket und Hinweise aus dem Kopf und behält den Inhalt", () => {
    for (const pfad of ["/vergleich/depot", "/at/vergleich/girokonto"]) {
      const neu = skripteNachCss(html, pfad);
      expect(neu).not.toMatch(/<link rel="modulepreload"|<script type="module"/);
      expect(neu).toContain("<h1>Text</h1>");
      expect(neu).toContain('"/assets/index-A.js"');
      expect(neu).toContain('["/assets/b-B.js"]');
    }
  });

  it("lädt die Pakete des Landes nur auf der deutschen Adresse und nur für Besucher von dort vor", () => {
    const pakete = ["oesterreich-O.js", "schweiz-S.js", "BeschreibungLand-L.js", "index-A.js"];
    const lade = (pfad: string, sprache: string) => {
      document.head.innerHTML = "";
      vi.spyOn(navigator, "languages", "get").mockReturnValue([sprache]);
      vi.spyOn(Intl.DateTimeFormat.prototype, "resolvedOptions").mockReturnValue({ timeZone: sprache === "de-AT" ? "Europe/Vienna" : "Europe/Berlin" } as Intl.ResolvedDateTimeFormatOptions);
      const skript = skripteNachCss(html, pfad, pakete).match(/<script>(.*)<\/script>/)![1];
      new Function(skript)();
      const hrefs = [...document.head.querySelectorAll('link[rel="modulepreload"]')].map((l) => l.getAttribute("href"));
      expect(document.head.querySelector("script")?.getAttribute("src")).toBe("/assets/index-A.js");
      vi.restoreAllMocks();
      return hrefs;
    };
    expect(lade("/vergleich/depot", "de-DE")).toEqual(["/assets/b-B.js"]);
    expect(lade("/vergleich/depot", "de-AT")).toEqual(["/assets/b-B.js", "/assets/oesterreich-O.js", "/assets/BeschreibungLand-L.js"]);
    expect(skripteNachCss(html, "/at/vergleich/depot", pakete)).not.toContain("oesterreich-O");
  });

  it("lässt andere Seiten unverändert und hält ohne Startpaket an", () => {
    expect(skripteNachCss(html, "/blog")).toBe(html);
    expect(() => skripteNachCss("<body></body>", "/vergleich/depot")).toThrow();
  });
});
