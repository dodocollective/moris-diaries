// Builds the standalone prototype: src.html + ../content.json -> index.html (data inlined in #dkData),
// and copies ../assets into ./assets so the page runs from a static server in this folder.
// Usage: node build.js
const fs = require('fs'), path = require('path');
const here = __dirname;
const content = JSON.parse(fs.readFileSync(path.join(here, '..', 'content.json'), 'utf8'));

// A fake team hand so #island-deck/h/demo1234 works without Supabase (prototype only).
content.hands = [{
  code: 'demo1234',
  title: 'Your ten days, December',
  note: 'Turtles first, rum last. We have held the catamaran for day 5.',
  cards: ['turtle-morning', 'sunday-beach-hop', 'sugar-rum-lilies', 'river-at-dawn', 'dolphin-crystal-rock', 'art-of-nothing', 'seven-colours', 'twilight-bonfire', 'mahebourg-monday', 'five-islands-waterfall'],
  start_date: '2026-12-06'
}];

const json = JSON.stringify(content).replace(/</g, '\\u003c'); // never close the script tag early
let src = fs.readFileSync(path.join(here, 'src.html'), 'utf8');
const re = /(<script type="application\/json" id="dkData">)[\s\S]*?(<\/script>)/;
if (!re.test(src)) { console.error('dkData tag not found in src.html'); process.exit(1); }
src = src.replace(re, (m, a, b) => a + json + b);
fs.writeFileSync(path.join(here, 'index.html'), src);

const from = path.join(here, '..', 'assets'), to = path.join(here, 'assets');
fs.mkdirSync(to, { recursive: true });
for (const f of fs.readdirSync(from)) fs.copyFileSync(path.join(from, f), path.join(to, f));
console.log('index.html', (src.length / 1024).toFixed(0) + ' KB,', content.cards.length, 'cards, assets copied');
