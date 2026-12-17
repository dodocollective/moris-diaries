# python -I compact.py <pdf>...: rewrite each PDF with object streams and full deflate (links and text untouched)
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pyl'))
import pymupdf
for f in sys.argv[1:]:
    d = pymupdf.open(f); before = os.path.getsize(f)
    d.set_metadata(dict(d.metadata, producer='Moris Diaries', creator='Moris Diaries'))
    d.save(f + '.tmp', garbage=4, deflate=True, deflate_images=True, deflate_fonts=True, use_objstms=1); d.close()
    os.replace(f + '.tmp', f)
    print(os.path.basename(f), '%.2f -> %.2f MB' % (before / 1048576, os.path.getsize(f) / 1048576))
