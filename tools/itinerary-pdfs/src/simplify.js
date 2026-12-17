// Douglas-Peucker simplification of the deck's coastline (absolute M/l/z paths in 10 m units).
function parse(d) {
  const subs = []; let cur = null, x = 0, y = 0;
  d.replace(/([Mlz])([^Mlz]*)/g, (_, c, a) => {
    const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : [];
    if (c === 'M') { x = n[0]; y = n[1]; cur = [[x, y]]; subs.push(cur); for (let i = 2; i < n.length; i += 2) { x += n[i]; y += n[i + 1]; cur.push([x, y]); } }
    else if (c === 'l') { for (let i = 0; i < n.length; i += 2) { x += n[i]; y += n[i + 1]; cur.push([x, y]); } }
  });
  return subs;
}
function dp(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const st = [[0, pts.length - 1]];
  while (st.length) {
    const [a, b] = st.pop(); let md = 0, mi = -1; const [ax, ay] = pts[a], [bx, by] = pts[b], dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1;
    for (let i = a + 1; i < b; i++) { const d = (dx || dy) ? Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / L : Math.hypot(pts[i][0] - ax, pts[i][1] - ay); if (d > md) { md = d; mi = i; } }
    if (md > tol) { keep[mi] = 1; st.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
function simplify(d, tol, minLen) {
  return parse(d).map(s => dp(s, tol)).filter(s => s.length >= (minLen || 3)).map(s => 'M' + s.map(p => p[0] + ' ' + p[1]).join('L') + 'z').join('');
}
module.exports = { simplify, parse };
if (require.main === module) {
  const C = require('./coast.json');
  [1, 2, 4, 8, 16].forEach(t => console.log(t, simplify(C.coast, t).length, simplify(C.isl, t).length));
}
