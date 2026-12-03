import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Seo from "./Seo";
import BrokerVergleich from "@/pages/vorlagen/BrokerVergleich";
import { nichtIndexiert, noindexFolgen } from "@/data/routen";
import { aufNoindex } from "../../scripts/noindex-robots.mjs";

/* SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.6: Freebies auf „noindex, follow“, alle anderen
   noindex-Seiten bleiben bei „noindex, nofollow“. Die offene Seite /vorlagen/halal-anlagen ist seit VG24-05 weg. */
const robots = () => document.head.querySelector('meta[name="robots"]')?.getAttribute("content");

describe("noindex, follow", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  afterEach(() => cleanup());

  it("Seo: noindex allein bleibt „noindex, nofollow“, mit noindexFolgen „noindex, follow“, ohne noindex „index, follow“", () => {
    const a = render(<Seo title="T" description="D" path="/x" noindex />);
    expect(robots()).toBe("noindex, nofollow");
    a.unmount();
    const b = render(<Seo title="T" description="D" path="/x" noindex noindexFolgen />);
    expect(robots()).toBe("noindex, follow");
    b.unmount();
    render(<Seo title="T" description="D" path="/x" noindexFolgen />);
    expect(robots()).toBe("index, follow");
  });

  it("die Freebie-Seite /vorlagen/broker-vergleich setzt „noindex, follow“", () => {
    render(
      <MemoryRouter initialEntries={["/vorlagen/broker-vergleich"]}>
        <BrokerVergleich />
      </MemoryRouter>,
    );
    expect(robots()).toBe("noindex, follow");
  });

  it("routen.ts: noindexFolgen enthält die Vorlage und die Freebies (SEO92) und steht in der Liste der nicht indexierten Adressen", () => {
    expect(noindexFolgen).toContain("/vorlagen/broker-vergleich");
    expect(noindexFolgen).toContain("/vorlagen/girokonto-bonus");
    expect(noindexFolgen).not.toContain("/vorlagen/halal-anlagen");
    for (const p of noindexFolgen) expect(nichtIndexiert).toContain(p);
  });

  it("Prerender: aufNoindex lässt bei folgen „noindex, follow“ stehen, sonst „noindex, nofollow“, mit und ohne vorhandenen Tag", () => {
    const mit = '<html><head><meta name="robots" content="index, follow"></head></html>';
    const ohne = "<html><head><title>x</title></head></html>";
    expect(aufNoindex(mit)).toContain('content="noindex, nofollow"');
    expect(aufNoindex(mit, true)).toContain('content="noindex, follow"');
    expect(aufNoindex(mit, true)).not.toContain("nofollow");
    expect(aufNoindex(ohne)).toContain('<head><meta name="robots" content="noindex, nofollow">');
    expect(aufNoindex(ohne, true)).toContain('<head><meta name="robots" content="noindex, follow">');
    // Die Seite selbst setzt schon „noindex, follow“: der Build lässt es so
    expect(aufNoindex('<head><meta name="robots" content="noindex, follow"></head>', true)).toBe(
      '<head><meta name="robots" content="noindex, follow"></head>',
    );
  });
});
