import { cleanup, render } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** Wer etwas auf dem Gerät ablegt, steht mit Namen in der Datenschutzerklärung, sobald sein Schalter an ist, vorher nicht. */
const seite = async (check: object, konto: object) => {
  vi.doMock("@/config/checkAusbau", async (echt) => {
    const m = await echt<typeof import("@/config/checkAusbau")>();
    return { ...m, CHECK_AUSBAU: { ...m.CHECK_AUSBAU, dokument: false, ...check } };
  });
  vi.doMock("@/config/aufbauKonto", async (echt) => {
    const m = await echt<typeof import("@/config/aufbauKonto")>();
    return { ...m, AUFBAU_KONTO: { ...m.AUFBAU_KONTO, rueckkehr: false, kontoFertig: false, ...konto } };
  });
  const { default: Datenschutz } = await import("@/pages/Datenschutz");
  const { container } = render(
    <HelmetProvider>
      <MemoryRouter>
        <Datenschutz />
      </MemoryRouter>
    </HelmetProvider>,
  );
  return container.textContent ?? "";
};

describe("Datenschutz nennt jeden neuen Merker", () => {
  beforeEach(() => vi.resetModules());
  afterEach(cleanup);
  it.each([
    ["fm-mein-vergleich", { dokument: true }, {}],
    ["fm-konto-fertig", {}, { kontoFertig: true }],
    ["fm-rueckkehr", {}, { rueckkehr: true }],
  ])("%s", async (name, check, konto) => {
    expect(await seite({}, {})).not.toContain(name);
    cleanup();
    vi.resetModules();
    expect(await seite(check, konto)).toContain(name);
  });
});
