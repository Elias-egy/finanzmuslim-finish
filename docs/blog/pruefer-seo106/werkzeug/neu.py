"""Neue sichtbare Sätze je Datei: Text der Datei heute (Arbeitsbaum) gegen den Stand vor der Nacht SEO106 (5921b16).
K-Korr4 (Prüfung 5, M2): Basis von 8a69883d auf 5921b16 gezogen, damit auch die ersten vier Commits (ecf87cb6 bis 8a69883d) zählen.
Aufruf: python3 neu.py <repo> <ausgabe.json> [basis]"""
import json, os, subprocess, sys
sys.path.insert(0, os.path.expanduser("~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/fundament/audit"))
import halal_aussagen as ha

REPO, AUS = sys.argv[1], sys.argv[2]
BASIS = sys.argv[3] if len(sys.argv) > 3 else "5921b16"
HIER = os.path.dirname(os.path.abspath(__file__))
TS = os.path.join(REPO, "node_modules/typescript/lib/typescript.js")
NODE = os.path.expanduser("~/.nvm/versions/node/v24.16.0/bin/node")
liste = ha.wortliste()

def texte(pfad, inhalt):
    if pfad.endswith(".txt"):
        return inhalt
    r = subprocess.run([NODE, os.path.join(HIER, "texte.cjs"), pfad], input=inhalt, capture_output=True, text=True,
                       env=dict(os.environ, TS_PATH=TS))
    if r.returncode:
        raise SystemExit(r.stderr)
    return r.stdout

def saetze(t):
    return [s["satz"] for s in ha.saetze(t)]

dateien = subprocess.run(["git", "diff", "--name-only", BASIS, "--", "src", "public/llms.txt"], cwd=REPO, capture_output=True,
                         text=True).stdout.split()
dateien = [d for d in dateien if not d.endswith((".css",)) and ".test." not in d and d.endswith((".ts", ".tsx", ".txt"))]
ergebnis = {}
for d in dateien:
    alt = subprocess.run(["git", "show", "%s:%s" % (BASIS, d)], cwd=REPO, capture_output=True, text=True).stdout
    if not os.path.exists(os.path.join(REPO, d)):
        continue  # Paket 1 (B1): gelöschte Seite, ihre Sätze stehen nicht mehr auf der Seite
    neu = open(os.path.join(REPO, d), encoding="utf-8").read()
    alt_s = {" ".join(s.split()) for s in saetze(texte(d, alt))}
    neue = []
    for s in saetze(texte(d, neu)):
        k = " ".join(s.split())
        if k not in alt_s and k not in neue:
            neue.append(k)
    treffer = [s for s in neue if any(m.search(s) for _, m in liste)]
    ergebnis[d] = {"neu": neue, "treffer": treffer}
json.dump(ergebnis, open(AUS, "w"), ensure_ascii=False, indent=1)
for d, e in ergebnis.items():
    print("%3d neu %3d Treffer  %s" % (len(e["neu"]), len(e["treffer"]), d))
print("Summe Treffer:", sum(len(e["treffer"]) for e in ergebnis.values()))
