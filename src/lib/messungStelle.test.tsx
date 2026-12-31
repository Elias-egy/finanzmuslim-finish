import { act, fireEvent, render, screen } from "@testing-library/react";
import { useEffect } from "react";
import { BrowserRouter, Link, useLocation } from "react-router-dom";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { captureSrc } from "./attribution";
import { merkeHerkunft, setzeWahl, starteMessung } from "./messung";

/**
 * T-006 A3 (31.12.2026): mit dem echten PostHog, ohne Netz. Die Kennung aus ?src muss schon am Seitenaufruf stehen, nicht erst an dem, was
 * danach kommt. Gemessen wird, was PostHog wirklich verschicken würde (`eventCaptured`).
 */
type Gesendet = { event: string; properties: Record<string, unknown> };
const gesendet: Gesendet[] = [];
const letzter = (name: string) => gesendet.filter((e) => e.event === name).at(-1)?.properties;
const warte = () => new Promise((r) => setTimeout(r, 30));

/** Wie `SrcCapture` in App.tsx. */
const SrcCapture = () => {
  const { search } = useLocation();
  useEffect(() => {
    captureSrc();
    merkeHerkunft();
  }, [search]);
  return null;
};

const tippe = async (text: string) => {
  await act(async () => {
    fireEvent.click(screen.getByText(text));
    await warte();
  });
};

describe("Stelle und Herkunft am Seitenaufruf (T-006 A3)", () => {
  beforeAll(async () => {
    localStorage.clear();
    sessionStorage.clear();
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}")));
    const { default: posthog } = await import("posthog-js");
    setzeWahl("ja");
    await starteMessung();
    posthog.on("eventCaptured", (e: Gesendet) => gesendet.push(e));
  });
  beforeEach(async () => {
    render(
      <BrowserRouter>
        <SrcCapture />
        <Link to="/halal-anlagen/x?src=glkarte">Karte</Link>
        <Link to="/check?start=2&src=danke">Danke</Link>
        <Link to="/vergleiche?src=bio">Bio</Link>
      </BrowserRouter>,
    );
    await act(warte);
  });
  afterAll(() => vi.unstubAllGlobals());

  it("der Aufruf aus der Liste trägt stelle glkarte, und was danach kommt auch", async () => {
    const { default: posthog } = await import("posthog-js");
    await tippe("Karte");
    expect(letzter("$pageview")).toMatchObject({ $pathname: "/halal-anlagen/x", stelle: "glkarte" });
    posthog.capture("danach");
    expect(letzter("danach")).toMatchObject({ stelle: "glkarte" });
  });

  it("der Aufruf aus der Glückwunsch-Seite trägt stelle danke", async () => {
    await tippe("Danke");
    expect(letzter("$pageview")).toMatchObject({ $pathname: "/check", stelle: "danke" });
  });

  it("eine neue Herkunft steht am Aufruf, die alte Stelle hängt nirgends mehr", async () => {
    const { default: posthog } = await import("posthog-js");
    await tippe("Bio");
    expect(letzter("$pageview")).toMatchObject({ $pathname: "/vergleiche", quelle: "bio" });
    expect(letzter("$pageview")).not.toHaveProperty("stelle");
    posthog.capture("danach");
    expect(letzter("danach")).toMatchObject({ quelle: "bio" });
    expect(letzter("danach")).not.toHaveProperty("stelle");
  });
});
