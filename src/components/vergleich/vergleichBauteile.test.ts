import { readFileSync } from "node:fs";
import { join } from "node:path";
import postcss, { type AtRule, type Rule } from "postcss";
import tailwindcss from "tailwindcss";
import { beforeAll, describe, expect, it } from "vitest";
import tailwindConfig from "../../../tailwind.config";
import { auszeichnungGrund } from "./VergleichsBausteine";
import { STIL_BLAU, STIL_GRUEN, STIL_ORANGE } from "./karteStil";

// SEO106 K3b (05.12.2026): Die Vergleiche schrieben dieselben langen Tailwind-Ketten tausendfach ins Markup (die Zelle der Tabelle
// 1.088 Mal auf /vergleich/depot, 142 KB). Jetzt trägt je Kette EINE Bauteil-Klasse in src/index.css (@layer components) per @apply
// genau dieselben Utilities. Dieser Test hält fest, welche Utility-Liste jede Bauteil-Klasse ersetzt, und prüft am kompilierten CSS:
// 1. Die Bauteil-Klasse erzeugt genau dieselben Deklarationen (Eigenschaft, Wert, Variante, Media-Query) wie die Utilities.
// 2. Sie steht im CSS vor den Utilities (Schicht components), damit Zusätze am Element sie weiter überschreiben.
// 3. Kein Zusatz, der am selben Element steht, hat vorher gegen eine der ersetzten Utilities verloren und gewänne jetzt
//    (sonst änderte sich das Aussehen). Darum behalten die Zeilen „So entsteht der Platz“ ihre Utilities (text-[12px]).

/** Bauteil-Klasse → die Utilities, die vorher wortgleich am Element standen (Reihenfolge wie vorher). */
const BAUTEILE: Record<string, string> = {
  "fm-vz": "flex min-h-[60px] items-center justify-center border-b border-border px-3 py-2 text-center text-[13px] border-r last:border-r-0",
  "fm-vk": "flex flex-col border-r border-border bg-card last:border-r-0",
  "fm-vk-logo": "flex flex-1 flex-col items-center justify-center gap-1.5 px-3 pb-2.5 pt-1.5",
  "fm-vk-platz": "flex min-w-[28px] items-center justify-center rounded-br-lg border-b border-r px-1.5 text-[13px] font-semibold",
  "fm-knopf": "flex w-full shrink-0 items-center justify-center text-center",
  "fm-logo": "flex h-9 w-[134px] max-w-full shrink-0 items-center justify-center rounded-[4px]",
  "fm-kachel": "flex min-h-[64px] flex-col justify-between border border-border bg-card px-2.5 py-2",
  "fm-stern-platz": "relative inline-block h-4 w-4",
  "fm-stern-leer": "absolute inset-0 h-4 w-4 text-muted-foreground/35",
  "fm-stern-gelb": "block h-4 w-4 text-warning",
};

const spalten = [STIL_BLAU, STIL_ORANGE, STIL_GRUEN].map((s) => s.spalte).join(" ");

/** Was am selben Element neben der Bauteil-Klasse stehen kann (aus den Komponenten). */
const ZUSAETZE: Record<string, string> = {
  "fm-vz": [
    "!items-start pt-3 flex-col gap-1 bg-warning/15 ring-1 ring-inset ring-warning/50",
    "bg-zinc-200 text-zinc-600 dark:bg-muted dark:text-muted-foreground",
    spalten,
    Object.values(auszeichnungGrund).join(" "),
  ].join(" "),
  "fm-vk-platz": "border-primary bg-primary text-primary-foreground border-border text-foreground",
  "fm-knopf":
    "min-h-[44px] text-[15px] min-h-[52px] text-[14px] rounded-lg px-3 font-bold leading-tight cursor-not-allowed bg-primary px-2 text-[12px] font-normal leading-[14px] text-primary-foreground opacity-40 border border-border bg-muted text-muted-foreground transition-colors hover:bg-primary-hover",
  "fm-logo": "bg-[#111] dark:bg-white",
  "fm-kachel": "rounded-lg",
  "fm-stern-leer": "fm-stern",
  "fm-stern-gelb": "fm-stern fm-stern-voll",
};

const woerter = (s: string) => s.split(/\s+/).filter(Boolean);
const esc = (klasse: string) => klasse.replace(/[^a-zA-Z0-9_-]/g, (z) => `\\${z}`);
const selektorRe = (klasse: string) => new RegExp(`\\.${esc(klasse).replace(/[\\[\]().*+?^${}|/]/g, (z) => `\\${z}`)}(?![\\w\\\\-])`);

type Regel = { ctx: string; sel: string; decl: Map<string, string>; pos: number; wichtig: boolean };

let css = "";
/** Jede Regel des kompilierten CSS; `pos` ist ihre Stelle in der Ausgabe (dort entscheidet bei gleicher Spezifität die Reihenfolge). */
const regeln: Array<{ ctx: string; selektor: string; decl: Map<string, string>; pos: number; wichtig: boolean }> = [];

beforeAll(async () => {
  const quelle = readFileSync(join(__dirname, "../../index.css"), "utf8");
  const roh = [...Object.keys(BAUTEILE), ...Object.values(BAUTEILE), ...Object.values(ZUSAETZE)].join(" ");
  const ergebnis = await postcss([tailwindcss({ ...tailwindConfig, content: [{ raw: roh, extension: "html" }] })]).process(quelle, {
    from: join(__dirname, "../../index.css"),
  });
  css = ergebnis.css;
  ergebnis.root.walkRules((r: Rule) => {
    const kette: string[] = [];
    for (let p = r.parent; p && p.type !== "root"; p = p.parent as typeof p) {
      if (p.type === "atrule") kette.unshift(`@${(p as AtRule).name} ${(p as AtRule).params}`);
    }
    const decl = new Map<string, string>();
    let wichtig = false;
    r.walkDecls((d) => {
      decl.set(d.prop, d.value + (d.important ? " !important" : ""));
      wichtig ||= d.important;
    });
    regeln.push({ ctx: kette.join(" | "), selektor: r.selector, decl, pos: regeln.length, wichtig });
  });
}, 60000);

/** Alle Regeln einer Klasse, der Selektor mit `&` an ihrer Stelle. */
const regelnVon = (klasse: string): Regel[] => {
  const re = selektorRe(klasse);
  return regeln
    .filter((r) => r.selektor.split(",").some((s) => re.test(s)))
    .map((r) => ({ ctx: r.ctx, sel: r.selektor.replace(new RegExp(re.source, "g"), "&"), decl: r.decl, pos: r.pos, wichtig: r.wichtig }));
};

const zusammen = (liste: Regel[]) => {
  const m = new Map<string, Map<string, string>>();
  for (const r of liste) {
    const k = `${r.ctx} :: ${r.sel}`;
    const d = m.get(k) ?? new Map<string, string>();
    for (const [p, v] of r.decl) {
      expect(d.has(p) && d.get(p) !== v, `${k} ${p} doppelt mit anderem Wert`).toBe(false);
      d.set(p, v);
    }
    m.set(k, d);
  }
  return Object.fromEntries([...m].map(([k, d]) => [k, Object.fromEntries([...d].sort())]));
};

describe("Bauteil-Klassen der Vergleiche (SEO106 K3b)", () => {
  it("jede Bauteil-Klasse steht genau einmal in index.css, mit wortgleicher @apply-Liste", () => {
    const quelle = readFileSync(join(__dirname, "../../index.css"), "utf8");
    for (const [klasse, liste] of Object.entries(BAUTEILE)) {
      expect(quelle.match(new RegExp(`\\.${klasse}\\s*\\{`, "g"))?.length, klasse).toBe(1);
      expect(quelle, klasse).toContain(`.${klasse} {\n    @apply ${liste};\n  }`);
    }
  });

  for (const [klasse, liste] of Object.entries(BAUTEILE)) {
    it(`${klasse}: dieselben Deklarationen wie ${liste}`, () => {
      const bauteil = regelnVon(klasse);
      expect(bauteil.length, klasse).toBeGreaterThan(0);
      const utilities = woerter(liste).flatMap((u) => {
        const r = regelnVon(u);
        expect(r.length, `Utility ${u} fehlt im CSS`).toBeGreaterThan(0);
        return r;
      });
      expect(zusammen(bauteil)).toEqual(zusammen(utilities));
    });

    it(`${klasse}: steht vor den Utilities, kein Zusatz am Element gewinnt jetzt, wo er vorher verlor`, () => {
      const bauteil = regelnVon(klasse);
      const ersteUtility = Math.min(...woerter(liste).flatMap((u) => regelnVon(u).map((r) => r.pos)));
      for (const r of bauteil) expect(r.pos, `${klasse} ${r.sel}`).toBeLessThan(ersteUtility);
      for (const z of woerter(ZUSAETZE[klasse] ?? "")) {
        for (const rz of regelnVon(z)) {
          for (const u of woerter(liste)) {
            for (const ru of regelnVon(u)) {
              if (ru.ctx !== rz.ctx) continue;
              const gemeinsam = [...rz.decl.keys()].filter((p) => ru.decl.has(p));
              if (gemeinsam.length === 0) continue;
              // Vorher entschied die Reihenfolge der Utilities (gleiche Spezifität); jetzt gewinnt der Zusatz immer.
              // Also muss er vorher schon gewonnen haben: wichtig oder später im CSS, bei gleichem Selektor-Muster.
              expect(rz.sel, `${klasse}: ${z} gegen ${u} (${gemeinsam.join(", ")})`).toBe(ru.sel);
              expect(rz.wichtig || rz.pos > ru.pos, `${klasse}: ${z} verlor vorher gegen ${u} (${gemeinsam.join(", ")})`).toBe(true);
            }
          }
        }
      }
    });
  }

  it("Gegenprobe: text-[12px] verliert gegen text-[13px], darum behalten die Platz-Zeilen ihre Utilities", () => {
    const zwoelf = regelnVon("text-[12px]")[0];
    const dreizehn = regelnVon("text-[13px]")[0];
    expect(zwoelf.pos).toBeLessThan(dreizehn.pos);
    expect(css.length).toBeGreaterThan(0);
  });
});
