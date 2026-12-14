import { readFileSync, readdirSync, statSync } from "fs";
import path from "path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { NORIS_BEDINGUNG, norisMitBedingung, ohneVerneinung } from "./norisbankBedingung";

/**
 * Prüfung 8 M1 (05.12.2026): Die Norisbank kostet seit 01.12.2026 0 € ohne Bedingung und ohne Altersgrenze (main 61a54e48, girokontoBonus.ts;
 * Memory „Norisbank seit 01.12. bedingungslos kostenlos“: überall sagen). Der alte Test prüfte nur „500 € Geldeingang“ und ließ „Gehen im Monat
 * 500 € Gehalt auf das Konto, passt die Norisbank“ durch. Dieser Test liest jeden sichtbaren Text im Repo (Strings, Template-Strings und JSX-Text
 * aus src ohne Kommentare, dazu public/*.txt und die Prüftexte docs/blog/pruefer-seo106/*.txt) und findet jeden Satz, der die Norisbank nennt
 * und eine Bedingung trägt: einen Betrag, der eingehen muss, Gehalt oder Geldeingang, eine Altersgrenze, den alten Preis 3,90 € oder ein „sonst“.
 * Ausgenommen: verneinte Wendungen („ohne Mindestgeldeingang“, „ohne Bedingung“), die Belegzitate der Bank selbst sind genau so formuliert.
 */
const WURZEL = path.resolve(__dirname, "../..");

/** Sichtbarer Text einer TS/TSX-Datei, je Einheit (JSX-Absatz, String, Template) ein Eintrag, ohne Kommentare. */
const texteAus = (datei: string, quelle: string): string[] => {
  const sf = ts.createSourceFile(datei, quelle, ts.ScriptTarget.Latest, true, datei.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const aus: string[] = [];
  const tmpl = (n: ts.TemplateExpression | ts.NoSubstitutionTemplateLiteral) =>
    ts.isNoSubstitutionTemplateLiteral(n) ? n.text : n.head.text + n.templateSpans.map((s) => "…" + s.literal.text).join("");
  const flach = (n: ts.Node): string => {
    if (ts.isJsxText(n)) return n.text.replace(/\s*\n\s*/g, " ");
    if (ts.isJsxExpression(n)) {
      const e = n.expression;
      if (!e) return "";
      if (ts.isStringLiteral(e)) return e.text;
      if (ts.isNoSubstitutionTemplateLiteral(e) || ts.isTemplateExpression(e)) return tmpl(e);
      besuch(e); // Strings in Bedingungen und Aufrufen zählen einzeln
      return "…";
    }
    if (ts.isJsxElement(n) || ts.isJsxFragment(n)) return n.children.map(flach).join("");
    if (ts.isJsxSelfClosingElement(n)) return " ";
    return "";
  };
  const besuch = (n: ts.Node): void => {
    if (ts.isJsxElement(n) || ts.isJsxFragment(n)) {
      aus.push(flach(n));
      return;
    }
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      aus.push(n.text);
      return;
    }
    if (ts.isTemplateExpression(n)) {
      aus.push(tmpl(n));
      n.templateSpans.forEach((s) => besuch(s.expression));
      return;
    }
    ts.forEachChild(n, besuch);
  };
  besuch(sf);
  return aus;
};

const dateien = (ordner: string, endung: RegExp): string[] =>
  readdirSync(ordner).flatMap((n) => {
    const p = path.join(ordner, n);
    if (statSync(p).isDirectory()) return n === "node_modules" ? [] : dateien(p, endung);
    return endung.test(n) ? [p] : [];
  });

/** Verlauf der Anfragen an Anbieter (internes Protokoll mit Datum, keine Aussage über heute, Prüfung 8 H12). */
const VERLAUF = new Set(["src/data/anfragenLog.ts"]);

const saetze = (text: string) =>
  text
    .split(/\n+/)
    .flatMap((z) => z.replace(/\s+/g, " ").split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„])/))
    .map((s) => s.trim())
    .filter(Boolean);

describe("Norisbank ohne Bedingung im ganzen Repo (Prüfung 8 M1)", () => {
  it("der Riegel erkennt jede alte Formulierung und lässt die neue durch", () => {
    for (const alt of [
      "Gehen im Monat 500 € Gehalt auf das Konto, passt die Norisbank.",
      "Norisbank: 0 € im Monat bei 500 € Geldeingang oder unter 30 Jahren, andernfalls 3,90 €.",
      "Die Norisbank kostet 0 € ab 500 € Geldeingang.",
      "Die Norisbank ist kostenlos, wenn du unter 30 bist.",
      "Norisbank 0 €, sonst 3,90 €",
      "Kommt kein festes Gehalt, ist die Norisbank nicht kostenlos.",
    ])
      expect(NORIS_BEDINGUNG.test(ohneVerneinung(alt)), alt).toBe(true);
    for (const neu of [
      "Die Norisbank kostet 0 € im Monat, egal wie viel Geld eingeht und wie alt du bist.",
      "0 € im Monat, ohne Bedingung und für jedes Alter.",
      "Norisbank: „Du zahlst 0 € im Monat für die Kontoführung – auch ohne Mindestgeldeingang.“ und „Konto ohne Mindestaltersgrenze und Geldeingang.“",
    ])
      expect(NORIS_BEDINGUNG.test(ohneVerneinung(neu)), neu).toBe(false);
  });

  it("kein sichtbarer Satz über die Norisbank nennt eine Bedingung (src, public, Prüftexte SEO106)", () => {
    const funde: string[] = [];
    const quellen = [
      ...dateien(path.join(WURZEL, "src"), /\.tsx?$/).filter((d) => !/\.test\.tsx?$/.test(d)),
      ...dateien(path.join(WURZEL, "public"), /\.txt$/),
      ...dateien(path.join(WURZEL, "docs/blog/pruefer-seo106"), /\.txt$/),
    ];
    for (const d of quellen) {
      const rel = path.relative(WURZEL, d);
      if (VERLAUF.has(rel)) continue;
      const inhalt = readFileSync(d, "utf8");
      if (!/norisbank/i.test(inhalt)) continue;
      const einheiten = /\.tsx?$/.test(d) ? texteAus(d, inhalt) : [inhalt];
      for (const e of einheiten)
        for (const s of saetze(e)) if (norisMitBedingung(s)) funde.push(`${rel}: ${s.slice(0, 200)}`);
    }
    expect(funde).toEqual([]);
  });
});
