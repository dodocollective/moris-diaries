# python -I sheet.py <pdf> <out.png> [cols] [dpi]: contact sheet of all pages
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pyl'))
import pymupdf
d = pymupdf.open(sys.argv[1]); cols = int(sys.argv[3]) if len(sys.argv) > 3 else 5; dpi = int(sys.argv[4]) if len(sys.argv) > 4 else 36
pix = [p.get_pixmap(dpi=dpi) for p in d]; w, h = pix[0].width, pix[0].height; rows = (len(pix) + cols - 1) // cols
out = pymupdf.Pixmap(pymupdf.csRGB, pymupdf.IRect(0, 0, cols * (w + 6), rows * (h + 6)), False); out.clear_with(255)
for i, p in enumerate(pix):
    p.set_origin((i % cols) * (w + 6), (i // cols) * (h + 6)); out.copy(p, p.irect)
out.save(sys.argv[2])
