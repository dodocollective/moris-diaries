// Validates the deck, writes content.json (resolved for the prototype), schema.sql and seed.sql.
const fs = require('fs');
const acts = require('./acts'), P = require('./places');
const cards = [...require('./cards-1'), ...require('./cards-2')];
const SUITS = { water:{n:"Water",sym:"🌊",c:"#1F7C80"}, wild:{n:"Wild",sym:"⛰️",c:"#C9551F"}, roots:{n:"Roots",sym:"🌺",c:"#A46F10"}, slow:{n:"Slow",sym:"🌅",c:"#3F6E9C"}, joker:{n:"Joker",sym:"🃏",c:"#10262E"} };
const err = []; const slugs = new Set(cards.map(c => c.s));
if (slugs.size !== cards.length) err.push('duplicate slug');
const seen = {};
cards.forEach((c, i) => {
  if (!/^[a-z0-9-]+$/.test(c.s)) err.push('bad slug ' + c.s);
  if (c.suit !== 'joker') { const k = c.suit + c.r; if (seen[k]) err.push('dup rank ' + k); seen[k] = 1; }
  (c.pairs || []).forEach(p => { if (!slugs.has(p)) err.push(c.s + ' pairs unknown ' + p); });
  c.stops.forEach(st => {
    if (st.p && !P[st.p]) err.push(c.s + ' unknown place ' + st.p);
    if (st.a && !acts[st.a]) err.push(c.s + ' unknown activity ' + st.a);
  });
});
['water','wild','roots','slow'].forEach(s => { const n = cards.filter(c => c.suit === s).length; if (n !== 13) err.push(s + ' has ' + n); });
if (err.length) { console.error(err.join('\n')); process.exit(1); }

const out = cards.map((c, i) => ({
  slug: c.s, suit: c.suit, rank: c.r, emoji: c.e, title: c.title, hook: c.hook, intro: c.intro,
  kind: c.kind, coast: c.coast, base: c.base, duration: c.dur, start: c.start, intensity: c.int, budget: c.bud,
  best_for: c.best, tags: c.tags, months: c.months, book_ahead: !!c.ahead, season: c.season, secret: c.secret,
  rain: c.rain, pairs: c.pairs || [], needs_check: !!c.verify, sort_order: (i + 1) * 10,
  stops: c.stops.map((st, j) => {
    const pl = st.p ? P[st.p] : null, a = st.a ? acts[st.a] : null;
    return { sort_order: (j + 1) * 10, time: st.t || '', title: st.h, body: st.b || '',
      place: pl ? pl[0] : null, lat: pl ? pl[1] : null, lng: pl ? pl[2] : null, approx: pl ? !!pl[3] : false,
      activity_id: st.a || null, link_url: st.u || null,
      // resolved for the prototype only (live reads these through the activities join)
      activity: a ? { title: a.t, provider: a.p, url: a.u || null, price: a.price || null } : null };
  })
}));
const content = { deck: { title: "The Island Deck", subtitle: "52 days in Mauritius, and two jokers", checked: "2026-12-16", gyg_code: "MAURITIUSEDITS5" }, suits: SUITS, cards: out };
fs.writeFileSync('content.json', JSON.stringify(content, null, 1));

const q = v => v === null || v === undefined ? 'null' : typeof v === 'number' ? String(v) : typeof v === 'boolean' ? String(v) : "'" + String(v).replace(/'/g, "''") + "'";
const arr = (v, t) => v && v.length ? "array[" + v.map(q).join(',') + "]::" + t + "[]" : "'{}'::" + t + "[]";
let seed = "-- Island Deck seed: " + out.length + " cards, " + out.reduce((n, c) => n + c.stops.length, 0) + " stops\n";
seed += "insert into public.web_deck_cards (slug,suit,rank,emoji,title,hook,intro,kind,coast,base_coast,duration_label,start_label,intensity,budget,best_for,tags,best_months,book_ahead,season_note,local_secret,rain_plan,pairs_with,needs_check,sort_order) values\n" +
  out.map(c => "(" + [q(c.slug), q(c.suit), c.rank, q(c.emoji), q(c.title), q(c.hook), q(c.intro), q(c.kind), q(c.coast), q(c.base), q(c.duration), q(c.start), c.intensity, c.budget, arr(c.best_for, 'text'), arr(c.tags, 'text'), arr(c.months, 'smallint'), c.book_ahead, q(c.season), q(c.secret), q(c.rain), arr(c.pairs, 'text'), c.needs_check, c.sort_order].join(',') + ")").join(',\n') + ";\n\n";
seed += "insert into public.web_deck_stops (card_slug,sort_order,time_label,title,body,place_name,lat,lng,is_approx,activity_id,link_url) values\n" +
  out.flatMap(c => c.stops.map(s => "(" + [q(c.slug), s.sort_order, q(s.time), q(s.title), q(s.body), q(s.place), q(s.lat), q(s.lng), s.approx, s.activity_id ? q(s.activity_id) + '::uuid' : 'null', q(s.link_url)].join(',') + ")")).join(',\n') + ";\n";
fs.writeFileSync('seed.sql', seed);
console.log('ok', out.length, 'cards;', out.reduce((n, c) => n + c.stops.length, 0), 'stops;', out.filter(c => c.needs_check).length, 'need checking');
