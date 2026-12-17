# Seamless suit-pattern tiles (opaque PNG, sea colour baked in) for the map backgrounds -> src/tiles.json
import sys, os, json, base64
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'pyl'))
import pymupdf
def hx(c): c = c.lstrip('#'); return [int(c[i:i+2], 16) / 255 for i in (0, 2, 4)]
def mix(a, b, t): A, B = hx(a), hx(b); return [A[i] * t + B[i] * (1 - t) for i in range(3)]
PAPER = '#FFFDF7'
SUITS = {'water': '#1F7C80', 'wild': '#C9551F', 'roots': '#A46F10', 'slow': '#3F6E9C'}
out = {}
def tile(name, w, h, sea, ink, draw):
    doc = pymupdf.open(); pg = doc.new_page(width=w, height=h)
    sh = pg.new_shape(); sh.draw_rect(pg.rect); sh.finish(fill=sea, color=None); sh.commit()
    sh = pg.new_shape(); draw(sh, w, h); sh.finish(color=ink, fill=None, width=draw.lw, lineCap=1, lineJoin=1, closePath=False) if draw.stroke else sh.finish(fill=ink, color=None); sh.commit()
    pix = pg.get_pixmap(dpi=72 * 6, alpha=False)
    out[name] = {'w': w, 'h': h, 'png': base64.b64encode(pix.tobytes('png')).decode()}
def waves(sh, w, h):
    for dx in (-w, 0, w):
        for y, ox in ((h * .5, 0), (h * 1.5, w / 2), (-h * .5, w / 2)):
            x = dx + ox
            p0 = pymupdf.Point(x, y); sh.draw_curve(p0, pymupdf.Point(x + w * .25, y - h * .42), pymupdf.Point(x + w * .5, y)) if False else None
            sh.draw_bezier(pymupdf.Point(x, y), pymupdf.Point(x + w * .1667, y - h * .28), pymupdf.Point(x + w * .3333, y - h * .28), pymupdf.Point(x + w * .5, y))
            sh.draw_bezier(pymupdf.Point(x + w * .5, y), pymupdf.Point(x + w * .6667, y + h * .28), pymupdf.Point(x + w * .8333, y + h * .28), pymupdf.Point(x + w, y))
waves.stroke = True; waves.lw = .75
def zig(sh, w, h):
    for dx in (-w, 0, w):
        sh.draw_polyline([pymupdf.Point(dx, h * .72), pymupdf.Point(dx + w / 2, h * .32), pymupdf.Point(dx + w, h * .72)])
zig.stroke = True; zig.lw = .75
def dots(sh, w, h):
    for dx in (-w, 0, w):
        for dy in (-h, 0, h):
            sh.draw_circle(pymupdf.Point(dx + w * .25, dy + h * .25), w * .1); sh.draw_circle(pymupdf.Point(dx + w * .75, dy + h * .75), w * .1)
            sh.draw_circle(pymupdf.Point(dx + w * .75, dy + h * .25), w * .035); sh.draw_circle(pymupdf.Point(dx + w * .25, dy + h * .75), w * .035)
dots.stroke = False
def stripes(sh, w, h):
    sh.draw_rect(pymupdf.Rect(0, h * .17, w, h * .28)); sh.draw_rect(pymupdf.Rect(0, h * .53, w, h * .59)); sh.draw_rect(pymupdf.Rect(0, h * .83, w, h * .86))
stripes.stroke = False
def stars(sh, w, h):
    for dx in (-w, 0, w):
        for dy in (-h, 0, h):
            sh.draw_circle(pymupdf.Point(dx + w * .15, dy + h * .17), w * .045); sh.draw_circle(pymupdf.Point(dx + w * .65, dy + h * .4), w * .025); sh.draw_circle(pymupdf.Point(dx + w * .37, dy + h * .8), w * .03)
stars.stroke = False
GEO = {'water': (waves, 11.3, 5.6), 'wild': (zig, 8.3, 6.8), 'roots': (dots, 7.2, 7.2), 'slow': (stripes, 10.5, 6.3)}
for s, c in SUITS.items():
    sea = mix(c, PAPER, .13); ink = mix(c, '#%02x%02x%02x' % tuple(int(v * 255) for v in sea), .26)
    f, w, h = GEO[s]; tile(s, w, h, sea, ink, f)
tile('joker', 11, 11, hx('#0B1D23'), mix('#E3C27E', '#0B1D23', .45), stars)
json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tiles.json'), 'w'))
print({k: len(v['png']) for k, v in out.items()})
