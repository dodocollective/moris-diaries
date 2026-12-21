// Island Deck print system: shared CSS, maps, cards and page parts for the Moris Diaries PDFs.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const { simplify } = require('./simplify');
const TILES = JSON.parse(fs.readFileSync(path.join(__dirname, 'tiles.json'), 'utf8'));
const COAST = JSON.parse(fs.readFileSync(path.join(__dirname, 'coast.json'), 'utf8'));
const b64 = f => fs.readFileSync(path.join(ROOT, 'fonts', f)).toString('base64');

const SUITS = {
  water: { n: 'Water', c: '#1F7C80', means: 'Boats, lagoon and reef' },
  wild: { n: 'Wild', c: '#C9551F', means: 'Hikes, cliffs, falls and adrenaline' },
  roots: { n: 'Roots', c: '#A46F10', means: 'Culture, food, markets and museums' },
  slow: { n: 'Slow', c: '#3F6E9C', means: 'Beaches, sunsets and rest' },
  joker: { n: 'Signature', c: '#E3C27E', means: 'Our own boats' }
};
const RANKN = ['', 'Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Jack', 'Queen', 'King'];

function flowerPath() {
  let p = 'M13.1 12.3a1.1 1.1 0 1 0 -2.2 0a1.1 1.1 0 1 0 2.2 0z'; const cx = 12, cy = 12.3, R = 5.3, r = 4.05;
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); p += 'M' + (x - r).toFixed(2) + ' ' + y.toFixed(2) + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0z'; }
  return p;
}
const GLYPH = {
  water: 'M1.5 7.6c2.1-2.6 4.6-2.6 6.8 0s4.6 2.6 6.8 0 4.6-2.6 7.4 0v3.3c-2.8-2.6-5.2-2.6-7.4 0s-4.6 2.6-6.8 0-4.7-2.6-6.8 0zM1.5 14.4c2.1-2.6 4.6-2.6 6.8 0s4.6 2.6 6.8 0 4.6-2.6 7.4 0v3.3c-2.8-2.6-5.2-2.6-7.4 0s-4.6 2.6-6.8 0-4.7-2.6-6.8 0z',
  wild: 'M1 20.5 9 4.2l4.6 9.2 3-4.6 6.4 11.7z',
  roots: flowerPath(),
  slow: 'M4.6 14.6a7.4 7.4 0 0 1 14.8 0zM1.5 16.6h21v2.1h-21zM5.5 20h13v1.8h-13zM11 2.6h2v3.6h-2zM3.6 6.2l1.5-1.5 2.5 2.5-1.5 1.5zM20.4 6.2l-1.5-1.5-2.5 2.5 1.5 1.5z',
  joker: 'M12 2.4l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.4l-6 3.3 1.3-6.7-5-4.6 6.8-.8z',
  crown: 'M3 18.5 1.8 7.8l5.6 4.1L12 4l4.6 7.9 5.6-4.1L21 18.5z',
  pin: 'M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z'
};
const g = (k, cls) => `<svg class="gl ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true"><use href="#g-${k}"/></svg>`;
const ARROW = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/></svg>';
const WA = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/></svg>';
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const URL = {
  app: 'https://gyg.me/mauritiusedits-app',
  wa: 'https://wa.me/447355172471',
  mail: 'mailto:hello@thedodocollective.com',
  site: 'https://morisdiaries.com/',
  ig: 'https://www.instagram.com/mauritiusedits/',
  hertz: 'https://www.hertz.mu/',
  deck: slug => 'https://morisdiaries.com/#island-deck-' + slug
};

/* ------------------------------------------------------------------ geography */
const proj = (lat, lng) => [(lng - 57.28) * 10444, (-19.93 - lat) * 11057];
const ISLAND_BB = [297, 66, 5536, 6585];
let UID = 0;

function routeD(pts, bend) {
  if (pts.length < 2) return '';
  let d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], k = (i % 2 ? 1 : -1) * (bend || .18);
    d += 'Q' + (mx - dy * k).toFixed(1) + ' ' + (my + dx * k).toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1);
  }
  return d;
}
// push overlapping markers apart (positions in map units), keep true spot for a leader line
function relax(items, minD, box) {
  for (let it = 0; it < 160; it++) {
    let moved = false;
    if (box) items.forEach(m => { const nx = Math.max(box.x0, Math.min(box.x1, m.x)), ny = Math.max(box.y0, Math.min(box.y1, m.y)); if (nx !== m.x || ny !== m.y) { m.x = nx; m.y = ny; }
      if (box.lab && m.x < box.lab.x && m.y < box.lab.y) { if (box.lab.y - m.y < box.lab.x - m.x) m.y = box.lab.y; else m.x = box.lab.x; } });
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j]; let dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d >= minD) continue;
      if (d < 1e-6) { dx = Math.cos(j * 2.1); dy = Math.sin(j * 2.1); d = 1; }
      const push = (minD - d) / 2 + minD * .01, ux = dx / d, uy = dy / d;
      a.x -= ux * push; a.y -= uy * push; b.x += ux * push; b.y += uy * push; moved = true;
    }
    if (!moved) break;
  }
  return items;
}
function hex(c) { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); }
function mix(a, b, t) { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v * t + B[i] * (1 - t)).toString(16).padStart(2, '0')).join(''); }
// explicit (opaque) suit pattern over a view box: no SVG <pattern>, no transparency, so the PDF stays vector and small
function patternGeo(suit, vb, s, col, k) {
  k = k || 1; const [x0, y0, W, H] = vb, sw = (0.75 * k).toFixed(2);
  let o = '';
  if (suit === 'water') { const tw = 15 * s * k, th = 7.4 * s * k; let d = ''; for (let y = y0 + th / 2, r = 0; y < y0 + H + th; y += th, r++) { let x = x0 - tw + (r % 2) * tw / 2; d += `M${x.toFixed(0)} ${y.toFixed(0)}`; for (; x < x0 + W + tw; x += tw) d += `q${(tw / 4).toFixed(0)} ${(-th * .42).toFixed(0)} ${(tw / 2).toFixed(0)} 0t${(tw / 2).toFixed(0)} 0`; } o = `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}px" vector-effect="non-scaling-stroke"/>`; }
  else if (suit === 'wild') { const tw = 11 * s * k, th = 9 * s * k; let d = ''; for (let y = y0 + th * .7; y < y0 + H + th; y += th) { d += `M${(x0 - tw).toFixed(0)} ${y.toFixed(0)}`; for (let x = x0 - tw; x < x0 + W + tw; x += tw) d += `l${(tw / 2).toFixed(0)} ${(-th * .4).toFixed(0)}l${(tw / 2).toFixed(0)} ${(th * .4).toFixed(0)}`; } o = `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}px" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`; }
  else if (suit === 'roots') { const t = 9.5 * s * k, px = v => (v / s).toFixed(2); let d1 = '', d2 = ''; for (let y = y0, r = 0; y < y0 + H + t; y += t / 2, r++) { const x = x0 - t + (r % 2) * t / 2; (r % 2 ? d2 : d1); d1 += `M${x.toFixed(0)} ${(y + t * .25).toFixed(0)}H${(x0 + W + t).toFixed(0)}`; } let d3 = ''; for (let y = y0, r = 0; y < y0 + H + t; y += t / 2, r++) { const x = x0 - t + ((r + 1) % 2) * t / 2; d3 += `M${x.toFixed(0)} ${(y + t * .25).toFixed(0)}H${(x0 + W + t).toFixed(0)}`; }
    o = `<path d="${d1}" fill="none" stroke="${col}" stroke-width="${px(t * .2)}px" stroke-linecap="round" stroke-dasharray="0 ${px(t)}" vector-effect="non-scaling-stroke"/>`; }
  else if (suit === 'slow') { const th = 8.4 * s * k; let d = ''; for (let y = y0; y < y0 + H + th; y += th) { d += `M${x0} ${(y + th * .17).toFixed(0)}h${W}v${(th * .11).toFixed(0)}h${-W}zM${x0} ${(y + th * .53).toFixed(0)}h${W}v${(th * .06).toFixed(0)}h${-W}zM${x0} ${(y + th * .83).toFixed(0)}h${W}v${(th * .03).toFixed(0)}h${-W}z`; } o = `<path d="${d}" fill="${col}"/>`; }
  else { const t = 13 * s * k, px = v => (v / s).toFixed(2); let d = ''; for (let y = y0, r = 0; y < y0 + H + t; y += t / 3, r++) d += `M${(x0 - t + (r * .37 % 1) * t).toFixed(0)} ${y.toFixed(0)}H${(x0 + W + t).toFixed(0)}`; o = `<path d="${d}" fill="none" stroke="${col}" stroke-width="${px(t * .07)}px" stroke-linecap="round" stroke-dasharray="0 ${px(t)}" vector-effect="non-scaling-stroke"/>`; }
  return o;
}

/**
 * Map of the real coastline.
 * o: { wmm, hmm, suit, pins:[{lat,lng,n}], route:true, dark:false, inset:true, label:'The route', minKm, island:false,
 *      days:[{suit, pins:[...], n}] (whole-island multi-day), empty:'Wild south' }
 */
function mapSVG(o) {
  const id = 'm' + (++UID), wpx = o.wmm * 3.7795, hpx = o.hmm * 3.7795, asp = o.wmm / o.hmm;
  const dark = !!o.dark, suit = o.suit || 'water', sc = SUITS[suit].c;
  let all = [];
  if (o.days) o.days.forEach(d => d.pins.forEach(p => all.push(p)));
  else all = (o.pins || []).slice();
  let vb;
  if (o.island || !all.length) {
    const pad = o.pad == null ? 260 : o.pad; let [x0, y0, x1, y1] = ISLAND_BB; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
    let w = x1 - x0, h = y1 - y0; if (w / h < asp) { const nw = h * asp; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / asp; y0 -= (nh - h) / 2; h = nh; }
    vb = [x0, y0, w, h];
  } else {
    const P = all.map(p => proj(p.lat, p.lng));
    let x0 = Math.min(...P.map(p => p[0])), x1 = Math.max(...P.map(p => p[0])), y0 = Math.min(...P.map(p => p[1])), y1 = Math.max(...P.map(p => p[1]));
    const minSpan = (o.minKm || 7) * 100; let cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    let w = Math.max((x1 - x0) * 1.5, asp >= 1 ? minSpan * 1.55 : 0, 300), h = Math.max((y1 - y0) * 1.5, asp < 1 ? minSpan * 1.55 : 0, 300) + (asp >= 1 ? 2 * 6 * 3.78 * 0 : 0);
    if (w / h < asp) w = h * asp; else h = w / asp;
    if (o.shift) { cx += o.shift[0] * w; cy += o.shift[1] * h; }
    else if (o.landward !== false) { // lean the frame towards the island so the coast reads as a coast
      const lx = Math.max(-w * .2, Math.min(w * .2, (2900 - cx) * .5)), ly = 0;
      const fx = Math.max(0, (w - (x1 - x0)) / 2 - w * .12) , fy = Math.max(0, (h - (y1 - y0)) / 2 - h * .12);
      cx += Math.max(-fx, Math.min(fx, lx)); cy += Math.max(-fy, Math.min(fy, ly)); }
    vb = [cx - w / 2, cy - h / 2, w, h];
  }
  const s = vb[2] / wpx; // map units per css px
  const sea = dark ? '#0B1D23' : mix(sc, '#FFFDF7', .13);
  const detail = !(o.island || !all.length), cid = detail ? '' : (o.wmm < 50 ? 'T' : 'S');
  const land = dark ? '#183842' : '#FFFDF7', landStroke = dark ? '#E3C27E' : sc;
  let out = `<svg class="map" viewBox="${vb.map(v => v.toFixed(1)).join(' ')}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">>`;
  out += ``;
  out += `<g fill="${land}" stroke="${landStroke}" stroke-width="${o.coastW || 1.2}px" stroke-linejoin="round"><use href="#coast${cid}"/><use href="#isl${cid}"/></g>`;
  const R = (o.pinR || 2.6) * 3.7795 * s; // pin radius in units
  const drawSet = (pins, color, labelFn, big) => {
    const P = pins.map(p => { const q = proj(p.lat, p.lng); return { x: q[0], y: q[1], tx: q[0], ty: q[1], p }; });
    let r = '';
    if (o.route !== false && P.length > 1) {
      const seq = o.order && !o.days ? o.order.map(n => P.find(q => q.p.n === n)).filter(Boolean) : P;
      const pts = []; seq.forEach(q => { const l = pts[pts.length - 1]; if (!q.p.noRoute && !(l && Math.hypot(l[0] - q.x, l[1] - q.y) < R * .3)) pts.push([q.x, q.y]); });
      if (pts.length > 1) r += `<path d="${routeD(pts, .16)}" fill="none" stroke="${color}" stroke-width="${o.routeW || 1.5}px" stroke-linecap="round" stroke-dasharray="0.1 ${o.routeGap || 4.2}" vector-effect="non-scaling-stroke"/>`;
    }
    return { P, r };
  };
  const sets = o.days ? o.days.map(d => ({ d, c: SUITS[d.suit].c })) : [{ d: { pins: o.pins || [] }, c: dark ? '#E3C27E' : sc }];
  let routes = '', markers = [];
  sets.forEach(S => {
    const { P, r } = drawSet(S.d.pins, S.c);
    routes += r;
    if (o.days) { // small stop dots + one badge per day
      P.forEach(q => { routes += `<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${(R * .38).toFixed(1)}" fill="${S.c}" stroke="#FFFDF7" stroke-width="${(R * .14).toFixed(1)}"/>`; });
      const a = P[S.d.at || 0]; markers.push({ x: a.x + (S.d.off ? S.d.off[0] * R : 0), y: a.y + (S.d.off ? S.d.off[1] * R : 0), tx: a.x, ty: a.y, c: S.c, label: S.d.n, glyph: S.d.suit });
    } else {
      // merge pins with the same number
      const seen = {};
      P.forEach(q => { const k = q.p.n; if (seen[k]) return; seen[k] = 1; markers.push({ x: q.x, y: q.y, tx: q.x, ty: q.y, c: S.c, label: q.p.n }); });
    }
  });
  const mg = R * 1.5, labBox = o.label ? { x: vb[0] + (o.label.length * 2.3 + 8) * 3.7795 * s + R, y: vb[1] + 8.5 * 3.7795 * s + R } : null;
  relax(markers, R * 2.25, { x0: vb[0] + mg, x1: vb[0] + vb[2] - mg, y0: vb[1] + mg, y1: vb[1] + vb[3] - mg - (o.inset !== false && !o.island ? 0 : 0), lab: labBox });
  let mk = '';
  markers.forEach(m => {
    const moved = Math.hypot(m.x - m.tx, m.y - m.ty) > R * .5;
    if (moved) mk += `<line x1="${m.tx.toFixed(1)}" y1="${m.ty.toFixed(1)}" x2="${m.x.toFixed(1)}" y2="${m.y.toFixed(1)}" stroke="${m.c}" stroke-width="0.8px" vector-effect="non-scaling-stroke"/><circle cx="${m.tx.toFixed(1)}" cy="${m.ty.toFixed(1)}" r="${(R * .28).toFixed(1)}" fill="${m.c}"/>`;
  });
  markers.forEach(m => {
    const ink = dark ? '#10262E' : '#fff', ring = dark ? '#10262E' : '#FFFDF7';
    mk += `<g transform="translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})"><circle r="${R.toFixed(1)}" fill="${m.c}" stroke="${ring}" stroke-width="${(R * .26).toFixed(1)}"/><text y="${(R * .06).toFixed(1)}" font-size="${(R * 1.12).toFixed(1)}" fill="${ink}" text-anchor="middle" dominant-baseline="central" font-family="Urbanist" font-weight="800">${esc(m.label)}</text></g>`;
  });
  out += routes + mk;
  if (o.empty) {
    const cx = vb[0] + vb[2] / 2, cy = vb[1] + vb[3] / 2, gs = vb[2] * .26;
    out += `<use href="#g-${suit}" x="${cx - gs / 2}" y="${cy - gs * .72}" width="${gs}" height="${gs}" fill="${dark ? '#E3C27E' : sc}" opacity=".85"/><text x="${cx}" y="${cy + gs * .62}" font-size="${(vb[2] * .055).toFixed(0)}" fill="${dark ? '#E3C27E' : sc}" text-anchor="middle" font-family="Urbanist" font-weight="800" letter-spacing="${(vb[2] * .012).toFixed(0)}">${esc(o.empty.toUpperCase())}</text>`;
  }
  // scale bar (km)
  if (o.scale !== false && !o.island) {
    const kmOpts = [0.5, 1, 2, 5, 10]; const target = vb[2] * .22; let km = kmOpts[0]; kmOpts.forEach(k => { if (k * 100 <= target) km = k; });
    const L = km * 100, x = vb[0] + 3.2 * 3.7795 * s, y = vb[1] + vb[3] - 3.6 * 3.7795 * s, col = dark ? '#E3C27E' : '#10262E';
    out += `<g opacity=".75"><path d="M${x} ${y}h${L}" stroke="${col}" stroke-width="1.2px" vector-effect="non-scaling-stroke"/><path d="M${x} ${y - 1.2 * 3.7795 * s}v${2.4 * 3.7795 * s}M${x + L} ${y - 1.2 * 3.7795 * s}v${2.4 * 3.7795 * s}" stroke="${col}" stroke-width="1px" vector-effect="non-scaling-stroke"/><text x="${x + L + 1.4 * 3.7795 * s}" y="${y}" font-size="${(2.3 * 3.7795 * s).toFixed(1)}" fill="${col}" dominant-baseline="central" font-family="Urbanist" font-weight="800">${km < 1 ? km * 1000 + ' m' : km + ' km'}</text></g>`;
  }
  out += '</svg>';
  // locator inset (whole island + frame)
  let inset = '';
  if (o.inset !== false && !o.island) {
    const ib = [ISLAND_BB[0] - 150, ISLAND_BB[1] - 150, ISLAND_BB[2] - ISLAND_BB[0] + 300, ISLAND_BB[3] - ISLAND_BB[1] + 300];
    inset = `<span class="loc${dark ? ' dark' : ''}"><svg viewBox="${ib.join(' ')}" width="100%" height="100%"><g fill="${dark ? '#183842' : mix(sc, '#FFFDF7', .22)}" stroke="${landStroke}" stroke-width=".7px"><use href="#coastT"/></g><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="none" stroke="${dark ? '#E3C27E' : '#C9551F'}" stroke-width="1.3px" vector-effect="non-scaling-stroke"/></svg></span>`;
  }
  const lab = o.label ? `<span class="maplab">${esc(o.label)}</span>` : '';
  const T = TILES[dark ? 'joker' : suit], k = o.patScale || 1;
  return `<span class="mapbox pat-${dark ? 'joker' : suit}${dark ? ' dark' : ''}" style="--sc:${dark ? '#E3C27E' : sc};background-size:${(T.w * k).toFixed(2)}pt ${(T.h * k).toFixed(2)}pt">${out}${inset}${lab}</span>`;
}

/* ------------------------------------------------------------------ playing cards (port of .dk-card) */
function idx(rank, suit, cls) {
  const r = String(rank);
  return `<span class="idx ${cls}"><b class="${r.length > 1 ? 'ten' : ''}">${esc(r)}</b>${g(suit)}</span>`;
}
// c: { suit, rank, title, hook, meta, pins, empty, label(top) }
function cardHTML(c, w) {
  const suit = c.suit, sc = SUITS[suit].c, jok = suit === 'joker';
  const art = mapSVG({ wmm: w * .672, hmm: w * .75, suit, pins: c.pins || [], island: true, pad: 520, inset: false, scale: false, dark: jok, pinR: w * .031, routeW: Math.max(.9, w * .03), routeGap: w * .09, coastW: .7, empty: c.empty, patScale: .62 });
  return `<span class="card${jok ? ' joker' : ''}" style="--sc:${sc};--w:${w}mm"><span class="face">${idx(c.rank, suit, 'tl')}${idx(c.rank, suit, 'br')}<span class="art">${art}</span>` +
    (c.rank === 'A' || c.crown ? `<svg class="crown" viewBox="0 0 24 24"><use href="#g-crown"/></svg>` : '') +
    `<span class="txt"><span class="ttl${c.title.length > 30 ? ' long' : ''}">${esc(c.title)}</span>${c.hook ? `<span class="hook">${esc(c.hook)}</span>` : ''}</span>` +
    (c.meta ? `<span class="meta">${esc(c.meta)}</span>` : '') + `</span></span>`;
}
function backHTML(w, extra, style) {
  return `<span class="card back ${extra || ''}" style="--w:${w}mm;${style || ''}"><span class="bk"><span class="bk-in"><span class="bk-t2">MORIS DIARIES</span><span class="medal"></span><span class="bk-t">ISLAND DECK</span></span></span></span>`;
}

/* ------------------------------------------------------------------ CSS */
function css() {
  return `
@font-face{font-family:'Oliver';src:url(data:font/ttf;base64,${b64('oliver.ttf')}) format('truetype');}
@font-face{font-family:'Starshines';src:url(data:font/ttf;base64,${b64('starshines.ttf')}) format('truetype');}
${fs.readFileSync(path.join(ROOT, 'fonts', 'embedded.css'), 'utf8')}
@page{size:A4;margin:0}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:#0B3A3E;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:'Urbanist',sans-serif;color:#10262E;font-weight:500;font-size:9pt;line-height:1.42;font-feature-settings:'lnum'}
a{color:inherit;text-decoration:none}
.gl{width:1em;height:1em;fill:currentColor;flex:none;display:inline-block;vertical-align:-.12em}
.ar{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:-.16em}
.pg{position:relative;width:210mm;height:296.8mm;overflow:hidden;break-after:page;page-break-after:always}
.pg:last-child{break-after:auto;page-break-after:auto}
/* felt */
.felt{color:#F7F0DE;background:radial-gradient(140% 85% at 50% 0%,#1C6B6F 0%,#13575B 38%,#0E4549 70%,#093236 100%)}
.felt::before{content:'';position:absolute;inset:5mm;border-radius:6mm;border:.3mm solid rgba(227,194,126,.38);pointer-events:none}
.felt::after{content:'';position:absolute;inset:6.6mm;border-radius:4.8mm;border:.25mm solid rgba(227,194,126,.16);pointer-events:none}
.felt.nofr::before,.felt.nofr::after{display:none}
.safe{position:absolute;inset:12mm 13mm}
.eyebrow{font:400 15pt/1 'Starshines',sans-serif;color:#E3C27E;letter-spacing:.01em}
.paper .eyebrow,.sheet .eyebrow{color:#C9551F}
.cap{font:800 7pt/1.2 'Urbanist';letter-spacing:.16em;text-transform:uppercase}
.h1{font:400 30pt/1.02 'Oliver',serif;letter-spacing:.005em}
.h2{font:400 24pt/1.05 'Oliver',serif}
.it{font-family:'Fraunces',serif;font-style:italic;font-weight:400}
.foil{color:#E3C27E}
.brand{font:400 12pt/1 'Oliver';letter-spacing:.03em}
/* stamp chip */
.stamp{display:inline-flex;align-items:center;gap:1.2mm;border:.35mm dashed #C9551F;color:#C9551F;border-radius:1.2mm;padding:.5mm 1.8mm;font:800 7.4pt/1.25 'Urbanist';letter-spacing:.08em;white-space:nowrap;background:rgba(255,255,255,.55)}
.dark .stamp,.boat .stamp{border-color:#E3C27E;color:#E3C27E;background:rgba(0,0,0,.12)}
.stamp.big{font-size:12pt;padding:1.6mm 4mm;border-width:.5mm;letter-spacing:.1em}
/* buttons */
.btn{display:inline-flex;align-items:center;gap:1.4mm;line-height:1.25;padding:1.25mm 3mm;border-radius:99mm;background:var(--sc,#1F7C80);color:#fff;font:700 8pt/1.2 'Urbanist';white-space:nowrap}
.btn.ghost{background:transparent;color:var(--sc,#1F7C80);box-shadow:inset 0 0 0 .3mm var(--sc,#1F7C80)}
.btn.wa{background:#1E8A4C}
.btn.foilb{background:#E3C27E;color:#10262E}
.btns{display:flex;flex-wrap:wrap;gap:1.6mm 1.8mm;min-width:0}
.btns .btn{max-width:100%;white-space:normal}
.ilink{display:inline-flex;align-items:center;gap:.8mm;color:var(--sc);font-weight:800;border-bottom:.25mm solid currentColor;line-height:1.15;white-space:nowrap}
/* ---------- playing card (deck port) ---------- */
.card{display:block;position:relative;width:var(--w);aspect-ratio:5/7;container-type:inline-size;flex:none;color:#10262E}
.face,.bk{position:absolute;inset:0;border-radius:5.6cqw;overflow:hidden;box-shadow:0 0 0 .2mm rgba(0,0,0,.25),.5mm .8mm 0 rgba(3,30,33,.35)}
.face{background:#FFFDF7}
.face::before{content:'';position:absolute;inset:2.6cqw;border-radius:3.6cqw;border:.45cqw solid color-mix(in srgb,var(--sc) 55%,transparent)}
.card .idx{position:absolute;top:4.4cqw;left:3.8cqw;width:11.6cqw;display:flex;flex-direction:column;align-items:center;gap:.6cqw;color:var(--sc);z-index:2}
.card .idx b{font:600 12.6cqw/.86 'Fraunces',serif;letter-spacing:-.05em;font-variation-settings:'opsz' 144}
.card .idx b.ten{font-size:9.6cqw;letter-spacing:-.1em}
.card .idx .gl{width:8cqw;height:8cqw}
.card .idx.br{top:auto;left:auto;bottom:4.4cqw;right:3.8cqw;transform:rotate(180deg)}
.card .art{position:absolute;left:16.4cqw;right:16.4cqw;top:5.2cqw;height:75cqw;border-radius:3.2cqw;overflow:hidden;box-shadow:inset 0 0 0 .45cqw color-mix(in srgb,var(--sc) 70%,transparent)}
.card .art .mapbox{position:absolute;inset:0}
.card .crown{position:absolute;right:19cqw;top:7.4cqw;width:12cqw;height:12cqw;fill:#E3C27E;stroke:color-mix(in srgb,var(--sc) 60%,#000);stroke-width:.6;z-index:3}
.card .txt{position:absolute;left:7cqw;right:7cqw;top:83cqw;bottom:12cqw;display:flex;flex-direction:column;align-items:center;gap:1.8cqw;text-align:center}
.card .ttl{font:400 9cqw/1.04 'Oliver',serif;color:#10262E;text-wrap:balance;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card .ttl.long{font-size:7.6cqw;-webkit-line-clamp:3}
.card .hook{padding:0 6cqw;font:italic 400 5.2cqw/1.28 'Fraunces',serif;color:#3E555C;text-wrap:pretty;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.card .meta{position:absolute;left:17cqw;right:17cqw;bottom:5.4cqw;text-align:center;font:800 3.9cqw/1 'Urbanist';letter-spacing:.1em;text-transform:uppercase;color:var(--sc);white-space:nowrap;overflow:hidden}
.card.joker .face{background:radial-gradient(120% 70% at 50% 0%,#24474F 0%,#10262E 70%)}
.card.joker .ttl{color:#F7F0DE}.card.joker .hook{color:rgba(247,240,222,.8)}
.card.joker .art{box-shadow:inset 0 0 0 .45cqw rgba(227,194,126,.7)}
.bk{background:#F7F0DE}
.bk::before{content:'';position:absolute;inset:0;background:url(data:image/jpeg;base64,${b64('stamp.jpg')}) 0 0/25cqw 25cqw;opacity:.13}
.bk-in{position:absolute;inset:4cqw;border-radius:3.4cqw;border:1.4cqw solid #1F7C80;box-shadow:inset 0 0 0 .7cqw #F7F0DE,inset 0 0 0 1.1cqw #C9551F;overflow:hidden;
 background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Cpath d='M0 0L20 20M20 0L0 20' stroke='%23B9D3CC' stroke-width='1.2'/%3E%3C/svg%3E") 0 0/7cqw 7cqw}
.medal{position:absolute;left:50%;top:50%;width:58cqw;height:58cqw;margin:-29cqw 0 0 -29cqw;border-radius:50%;background:#fff url(data:image/jpeg;base64,${b64('stamp.jpg')}) center/104% no-repeat;
 box-shadow:0 0 0 1.2cqw #F7F0DE,0 0 0 2cqw #1F7C80,0 0 0 3cqw #F7F0DE,0 0 0 3.5cqw #DC9C78}
.bk-t{position:absolute;left:0;right:0;bottom:8.6cqw;text-align:center;font:400 5cqw/1 'Oliver',serif;letter-spacing:.22em;color:#1F7C80}
.bk-t2{position:absolute;left:0;right:0;top:8.6cqw;text-align:center;font:800 3.2cqw/1 'Urbanist';letter-spacing:.4em;color:#C9551F}
/* ---------- maps ---------- */
.mapbox{position:relative;display:block;width:100%;height:100%;overflow:hidden}
${Object.keys(TILES).map(k => `.pat-${k}{background-image:url(data:image/png;base64,${TILES[k].png});background-repeat:repeat}`).join('\n')}
.mapbox>svg.map{position:absolute;inset:0;display:block}
.loc{position:absolute;right:2.4mm;bottom:2.4mm;width:13mm;height:15mm;padding:1mm;border-radius:1.6mm;background:#FFFDF7;box-shadow:0 0 0 .25mm rgba(16,38,46,.25)}
.loc.dark{background:#0B1D23;box-shadow:0 0 0 .25mm rgba(227,194,126,.5)}
.loc svg{display:block}
.maplab{position:absolute;left:2.4mm;top:2.4mm;padding:.9mm 2.2mm .6mm;border-radius:1.4mm;background:#FFFDF7;font:400 10pt/1 'Oliver';color:var(--sc);box-shadow:0 0 0 .25mm rgba(16,38,46,.2)}
.mapbox.dark .maplab{background:#10262E;color:#E3C27E;box-shadow:0 0 0 .25mm rgba(227,194,126,.5)}
`;
}

function defsSVG() {
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<path id="coast" vector-effect="non-scaling-stroke" d="${simplify(COAST.coast, 4)}"/><path id="isl" vector-effect="non-scaling-stroke" d="${simplify(COAST.isl, 3, 4)}"/>
<path id="coastS" vector-effect="non-scaling-stroke" d="${simplify(COAST.coast, 14)}"/><path id="islS" vector-effect="non-scaling-stroke" d="${simplify(COAST.isl, 14, 4)}"/><path id="coastT" vector-effect="non-scaling-stroke" d="${simplify(COAST.coast, 40)}"/><path id="islT" vector-effect="non-scaling-stroke" d="${simplify(COAST.isl, 40, 4)}"/>
${Object.keys(GLYPH).map(k => `<symbol id="g-${k}" viewBox="0 0 24 24"><path d="${GLYPH[k]}"/></symbol>`).join('')}
</defs></svg>`;
}

const FIT = `window.fitDone = document.fonts.ready.then(() => { document.querySelectorAll('.bigcard').forEach(c => { const tl = c.querySelector('.tl'); for (const k of [1.22,1.18,1.14,1.1,1.07,1.04,1.02,1,.98,.96,.94,.92,.9,.88,.86,.84]) { c.style.setProperty('--k', k); if (tl.scrollHeight <= tl.clientHeight + 1) break; } }); return true; });`;
function doc(title, extraCSS, pages) {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${css()}${extraCSS || ''}</style></head><body>${defsSVG()}${pages.join('\n')}<script>${FIT}</script></body></html>`;
}

module.exports = { mix, SUITS, RANKN, GLYPH, g, ARROW, WA, esc, URL, proj, mapSVG, cardHTML, backHTML, idx, doc, relax };
