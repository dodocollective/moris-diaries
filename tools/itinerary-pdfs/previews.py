# python -I previews.py <pdf> [dpi] : PNG of every page into previews/, plus page count, /URI count and sizes
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pyl'))
import pymupdf
f = sys.argv[1]; dpi = int(sys.argv[2]) if len(sys.argv) > 2 else 70
d = pymupdf.open(f); base = os.path.splitext(os.path.basename(f))[0]
os.makedirs('previews', exist_ok=True)
uris = []
for i, p in enumerate(d):
    p.get_pixmap(dpi=dpi).save(f"previews/{base}-{i+1:02d}.png")
    uris += [l['uri'] for l in p.get_links() if l.get('uri')]
raw = open(f, 'rb').read()
print(base, 'pages', d.page_count, 'size %.2f MB' % (len(raw)/1048576), 'links', len(uris), 'unique', len(set(uris)), 'page size', d[0].rect)
if len(sys.argv) > 3: print('\n'.join(sorted(set(uris))))
