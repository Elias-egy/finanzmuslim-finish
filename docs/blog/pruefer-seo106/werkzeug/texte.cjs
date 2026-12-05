// Liest eine TSX/TS-Datei (Pfad als Argument, Inhalt über stdin) und gibt den sichtbaren Text aus:
// Strings, Template-Strings und JSX-Absätze, je Einheit eine Zeile. Ohne Kommentare, Importe, className, Pfade.
const ts = require(process.env.TS_PATH);
const fs = require("fs");
const name = process.argv[2] || "x.tsx";
const src = fs.readFileSync(0, "utf8");
const sf = ts.createSourceFile(name, src, ts.ScriptTarget.Latest, true, name.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
const verbraucht = new Set();
const aus = [];
const SKIP_ATTR = new Set(["className", "to", "href", "path", "key", "id", "slug", "motiv", "icon", "linkZiel", "domain", "src", "rel", "target", "type", "variant", "size", "pfad", "kategorie", "data-vorlage", "data-liste", "handy", "as", "role"]);
const norm = (s) => s.replace(/\s+/g, " ").trim();
const codeArtig = (s) => /^[\s]*$/.test(s) || /^(\/|https?:|#|@|\.\/)/.test(s) || /^[a-z0-9_.:\-\/#\[\]()=>%,!]+$/.test(s) || /^[A-Z_0-9]+$/.test(s);

function tmpl(n) {
  if (ts.isNoSubstitutionTemplateLiteral(n)) return n.text;
  let t = n.head.text;
  for (const sp of n.templateSpans) t += "…" + sp.literal.text;
  return t;
}
function markAll(n) { verbraucht.add(n); ts.forEachChild(n, markAll); }
function flach(n) {
  if (ts.isJsxText(n)) {
    const t = n.text;
    if (/^\s*$/.test(t) && /\n/.test(t)) return "";
    return t.replace(/\s*\n\s*/g, " ");
  }
  if (ts.isJsxExpression(n)) {
    markAll(n);
    const e = n.expression;
    if (!e) return "";
    if (ts.isStringLiteral(e)) return e.text;
    if (ts.isNoSubstitutionTemplateLiteral(e) || ts.isTemplateExpression(e)) return tmpl(e);
    return "…";
  }
  if (ts.isJsxElement(n)) {
    verbraucht.add(n);
    const tag = n.openingElement.tagName.getText(sf);
    let t = n.children.map(flach).join("");
    if (/^(p|li|h[1-6]|div|td|th|tr|summary|figcaption|section)$/.test(tag)) t = " " + t + " ";
    return t;
  }
  if (ts.isJsxSelfClosingElement(n)) { verbraucht.add(n); return " "; }
  if (ts.isJsxFragment(n)) { verbraucht.add(n); return n.children.map(flach).join(""); }
  return "";
}
function besuch(n) {
  if (verbraucht.has(n)) return;
  if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return;
  if (ts.isJsxAttribute(n) && SKIP_ATTR.has(n.name.getText(sf))) return;
  if (ts.isPropertyAssignment(n) && SKIP_ATTR.has(n.name.getText(sf).replace(/["']/g, ""))) return;
  if (ts.isCallExpression(n) && /^(require|import|describe|it|expect|test)$/.test(n.expression.getText(sf))) return;
  if (ts.isElementAccessExpression(n)) return;
  if ((ts.isJsxElement(n) || ts.isJsxFragment(n)) && n.children.some((c) => ts.isJsxText(c) && /[A-Za-zÄÖÜäöüß]/.test(c.text))) {
    const t = norm(flach(n));
    if (t) aus.push(t);
    return;
  }
  if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateExpression(n)) {
    const p = n.parent;
    if (p && (ts.isImportDeclaration(p) || ts.isExternalModuleReference(p))) return;
    const t = norm(ts.isStringLiteral(n) ? n.text : tmpl(n));
    if (t && !codeArtig(t) && /[A-Za-zÄÖÜäöüß]{2}/.test(t)) aus.push(t);
    if (ts.isTemplateExpression(n)) n.templateSpans.forEach((sp) => besuch(sp.expression));
    return;
  }
  ts.forEachChild(n, besuch);
}
besuch(sf);
process.stdout.write(aus.join("\n") + "\n");
