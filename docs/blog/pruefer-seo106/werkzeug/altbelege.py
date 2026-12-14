import glob, os, sys
sys.path.insert(0, os.path.expanduser('~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/fundament/audit'))
import halal_aussagen as ha
ALT = {}
for f in sorted(glob.glob(os.path.expanduser('~/Documents/dev/fm-blog-acht/docs/**/*.belege.md'), recursive=True)):
    for k, b in ha.KENNUNG_BELEG.findall(open(f, encoding='utf-8').read()):
        ALT.setdefault(k, (f, b.strip()))
if __name__ == '__main__':
    for k in sys.argv[1:]:
        f, b = ALT.get(k, ('-', '-'))
        print(k, f.split('docs/')[-1], '\n  ', b, '\n')
