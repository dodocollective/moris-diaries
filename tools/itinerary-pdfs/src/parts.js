// Page templates for the Island Deck PDFs (cover, hand, island map, day card, boats, checklist, closing).
const fs = require('fs'), path = require('path');
const L = require('./lib');
const { SUITS, RANKN, g, ARROW, WA, esc, URL, mapSVG, cardHTML, backHTML } = L;
const DECK = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'island-deck', 'content.json'), 'utf8')).cards;
const deckCard = slug => { const c = DECK.find(x => x.slug === slug); if (!c) throw new Error('no deck card ' + slug); return { slug, title: c.title, name: c.suit === 'joker' ? c.title : RANKN[c.rank] + ' of ' + SUITS[c.suit].n, suit: c.suit }; };

const PCSS = `
/* ---------- day page: the page is the card ---------- */
.bigcard{position:absolute;inset:6mm;border-radius:5.2mm;background:#FFFDF7;box-shadow:.6mm 1mm 0 rgba(3,30,33,.45);color:#10262E}
.bigcard::before{content:'';position:absolute;inset:3mm;border-radius:3.4mm;border:.35mm solid color-mix(in srgb,var(--sc) 55%,transparent);pointer-events:none}
.bigcard::after{content:'';position:absolute;inset:4mm;border-radius:2.6mm;border:.2mm solid color-mix(in srgb,var(--sc) 22%,transparent);pointer-events:none}
.bidx{position:absolute;top:7mm;left:5.4mm;width:13mm;display:flex;flex-direction:column;align-items:center;gap:1mm;color:var(--sc)}
.bidx b{font:600 27pt/.86 'Fraunces',serif;letter-spacing:-.05em;font-variation-settings:'opsz' 144}
.bidx b.ten{font-size:21pt;letter-spacing:-.08em}
.bidx .gl{width:7mm;height:7mm}
.bidx small{font:800 5.4pt/1 'Urbanist';letter-spacing:.2em;margin-top:.4mm}
.bidx.br{top:auto;left:auto;bottom:7mm;right:5.4mm;transform:rotate(180deg)}
.bc-in{position:absolute;inset:8.5mm 19.5mm 8mm 19.5mm;display:flex;flex-direction:column}
.bc-top{display:flex;justify-content:space-between;align-items:center;gap:4mm}
.bc-top .cap{color:var(--sc)}
.suitb{display:inline-flex;align-items:center;gap:1.2mm;padding:.8mm 2.4mm;border-radius:99mm;background:var(--sc);color:#fff;font:800 6.6pt/1.1 'Urbanist';letter-spacing:.16em;text-transform:uppercase}
.suitb .gl{width:3.2mm;height:3.2mm}
.bc-top .brand{color:#10262E;font-size:10.5pt;margin-right:2mm}
.bc-title{margin-top:3.2mm}
.bc-title .h1{color:#10262E}
.bc-hook{margin-top:2mm;font:italic 400 12.4pt/1.32 'Fraunces',serif;color:#334D55;max-width:150mm}
.tags{display:flex;flex-wrap:wrap;gap:1.4mm 1.5mm;margin-top:3.2mm}
.tag{display:inline-flex;align-items:center;padding:.75mm 2.3mm .6mm;border-radius:99mm;background:color-mix(in srgb,var(--sc) 12%,#fff);color:color-mix(in srgb,var(--sc) 82%,#000);font:800 6.5pt/1.2 'Urbanist';letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
.tag.warn{background:transparent;box-shadow:inset 0 0 0 .3mm #C9551F;color:#C9551F}
.tag.code{background:rgba(255,255,255,.6);box-shadow:none;border:.32mm dashed #C9551F;color:#C9551F;border-radius:1.2mm}
.rule{display:flex;align-items:center;gap:2.4mm;margin:4mm 0 4mm;color:var(--sc)}
.rule::before,.rule::after{content:'';flex:1;border-top:.25mm solid color-mix(in srgb,var(--sc) 40%,transparent)}
.rule .gl{width:3.6mm;height:3.6mm}
.bc-body{flex:1;min-height:0;display:grid;grid-template-columns:57mm minmax(0,1fr);gap:7mm;overflow:hidden}
.side{display:flex;flex-direction:column;gap:3.6mm;min-height:0}
.bc-body.wide{grid-template-columns:minmax(0,1fr) 57mm;grid-template-rows:auto 1fr;row-gap:6mm}
.bc-body.wide .mapwrap{grid-column:1/-1;grid-row:1}
.bc-body.wide .tl{grid-column:1;grid-row:2}
.bc-body.wide .side{grid-column:2;grid-row:2}
.mapwrap{height:var(--mh,68mm);flex:none;border-radius:3mm;overflow:hidden;position:relative;box-shadow:inset 0 0 0 .35mm color-mix(in srgb,var(--sc) 70%,transparent)}
.mapwrap::after{content:'';position:absolute;inset:0;border-radius:3mm;box-shadow:inset 0 0 0 .35mm color-mix(in srgb,var(--sc) 70%,transparent),inset 0 0 0 1.2mm rgba(255,253,247,.9),inset 0 0 0 1.45mm color-mix(in srgb,var(--sc) 30%,transparent);pointer-events:none}
.legend h5,.side h5{font:800 6.6pt/1 'Urbanist';letter-spacing:.18em;text-transform:uppercase;color:var(--sc);margin-bottom:1.8mm}
.legend ol{list-style:none;display:flex;flex-direction:column;gap:1.3mm}
.legend li{display:grid;grid-template-columns:4.6mm 1fr;gap:1.8mm;align-items:start;font-size:8.3pt;line-height:1.3;color:#334D55}
.num{display:inline-grid;place-items:center;width:4.6mm;height:4.6mm;border-radius:50%;background:var(--sc);color:#fff;font:800 6.6pt/1 'Urbanist'}
.deckref{display:grid;grid-template-columns:8.6mm 1fr;gap:2.4mm;align-items:center;padding:2.2mm 2.6mm;border-radius:2.2mm;background:#10262E;color:#F7F0DE}
.deckref .mini{width:8.6mm;height:12mm;border-radius:1mm;background:#FFFDF7;box-shadow:inset 0 0 0 .3mm var(--dsc),inset 0 0 0 .7mm #FFFDF7,inset 0 0 0 .85mm color-mix(in srgb,var(--dsc) 40%,transparent);display:grid;place-items:center;color:var(--dsc)}
.deckref .mini .gl{width:4.4mm;height:4.4mm}
.deckref .cap{color:#E3C27E;font-size:6pt}
.deckref b{display:block;font:400 9.6pt/1.1 'Oliver';margin:.6mm 0 .4mm}
.deckref span.u{font-size:7pt;line-height:1.35;color:rgba(247,240,222,.75);display:inline;overflow-wrap:anywhere}
.deckref + .deckref{margin-top:-1.6mm}
.tip{padding:2.4mm 3mm;border-radius:2mm;border:.32mm solid rgba(201,85,31,.55);background:rgba(201,85,31,.04);font-size:8.3pt;line-height:1.4;color:#334D55}
.tip h5{color:#C9551F}
/* timeline */
.tl{display:flex;flex-direction:column;min-height:0}
.bigcard{--k:1}
.tl{overflow:hidden}
.stop{display:grid;grid-template-columns:17.5mm 5.6mm minmax(0,1fr);column-gap:2.4mm;position:relative;padding-bottom:calc(3.4mm * var(--k) * var(--k) * var(--k));break-inside:avoid}
.stop:not(:last-child)::after{content:'';position:absolute;left:calc(17.5mm + 2.4mm + 2.8mm - .15mm);top:6.6mm;bottom:.6mm;border-left:.3mm solid color-mix(in srgb,var(--sc) 35%,transparent)}
.when{text-align:right;padding-top:.3mm}
.when b{display:block;font:600 calc(10.6pt * var(--k))/1.05 'Fraunces',serif;color:var(--sc);letter-spacing:-.01em}
.when b.w{font-size:calc(9.2pt * min(var(--k), 1.06));line-height:1.08}
.when small{display:block;margin-top:.9mm;font:800 5.7pt/1.25 'Urbanist';letter-spacing:.14em;color:#5D7177;text-transform:uppercase}
.dot{width:5.6mm;height:5.6mm;border-radius:50%;background:var(--sc);color:#fff;display:grid;place-items:center;font:800 7pt/1 'Urbanist';position:relative;z-index:1;box-shadow:0 0 0 .7mm #FFFDF7}
.dot.o{background:#FFFDF7;box-shadow:inset 0 0 0 .4mm var(--sc),0 0 0 .7mm #FFFDF7}
.st{min-width:0}
.st h4{font:600 calc(11pt * var(--k))/1.2 'Fraunces',serif;color:#10262E;padding-top:.2mm}
.dur{display:inline-block;margin-left:1.4mm;padding:.35mm 1.6mm .25mm;border-radius:99mm;background:color-mix(in srgb,var(--sc) 11%,#fff);color:color-mix(in srgb,var(--sc) 85%,#000);font:800 5.9pt/1.3 'Urbanist';letter-spacing:.12em;vertical-align:.25em;white-space:nowrap}
.st p{margin-top:calc(1mm * var(--k));color:#334D55;font-size:calc(8.8pt * var(--k));line-height:1.42}
.st p + p{margin-top:.9mm}
.st .kick{margin-top:calc(1mm * var(--k));font:800 6.2pt/1.3 'Urbanist';letter-spacing:.14em;text-transform:uppercase;color:var(--sc)}
.st .codeln{margin-top:1.4mm;font-size:7.6pt;color:#5D7177;display:flex;align-items:center;gap:1.6mm;flex-wrap:wrap}
.box{margin-top:calc(2mm * var(--k));padding:calc(2.3mm * var(--k)) 3mm calc(2.6mm * var(--k));border-radius:2.2mm;background:color-mix(in srgb,var(--sc) 7%,#fff);box-shadow:inset 0 0 0 .25mm color-mix(in srgb,var(--sc) 25%,transparent)}
.box h5{font:800 6.3pt/1.35 'Urbanist';letter-spacing:.16em;text-transform:uppercase;color:var(--sc);margin-bottom:1.7mm;display:flex;flex-wrap:wrap;align-items:center;gap:1mm 1.6mm}
.box h5 .stamp{font-size:6.4pt;padding:.3mm 1.4mm;letter-spacing:.08em}
.box .txt2{font-size:calc(8.3pt * var(--k));line-height:1.42;color:#334D55}
.box .txt2 + .btns{margin-top:1.8mm}
.box.boatx{background:#10262E;color:#F7F0DE;box-shadow:inset 0 0 0 .3mm rgba(227,194,126,.55)}
.box.boatx h5{color:#E3C27E}
.box.boatx .txt2{color:rgba(247,240,222,.88)}
.box.info{background:transparent;box-shadow:inset 0 0 0 .32mm rgba(201,85,31,.6)}
.box.info h5{color:#C9551F}
.box ul.eat{list-style:none;display:flex;flex-wrap:wrap;gap:1.6mm}
.bc-foot{display:flex;justify-content:space-between;align-items:center;margin-top:2.6mm;padding-top:2.2mm;border-top:.25mm solid color-mix(in srgb,var(--sc) 30%,transparent);font:800 6.2pt/1 'Urbanist';letter-spacing:.16em;text-transform:uppercase;color:#5D7177}
.bc-foot b{color:var(--sc);font-weight:800}
/* ---------- felt pages ---------- */
.ftop{display:flex;justify-content:space-between;align-items:center}
.ftop .brand{color:#E3C27E}
.ftop .cap{color:rgba(247,240,222,.7)}
.fh{margin-top:7mm}
.fh .h1,.fh .h2{color:#F7F0DE;margin-top:1.6mm}
.fh p{margin-top:2.4mm;font:italic 400 11.6pt/1.42 'Fraunces',serif;color:rgba(247,240,222,.86);max-width:172mm}
.ffoot{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;font:800 6.2pt/1 'Urbanist';letter-spacing:.16em;text-transform:uppercase;color:rgba(227,194,126,.7)}
/* cover */
.cov{text-align:center}
.cov .eyebrow{font-size:17pt}
.fan{position:relative;height:118mm;margin:10mm auto 0;width:184mm}
.fan .card{position:absolute;left:calc(50% - var(--w)/2);top:4mm;transform-origin:50% 230%}
.cov .h1{font-size:42pt;color:#F7F0DE;margin-top:8mm}
.cov .sub{margin-top:4mm;display:flex;justify-content:center;align-items:center;gap:4mm}
.cov .sub .cap{color:#E3C27E;font-size:8pt}
.stamp.f{border-color:#E3C27E;color:#E3C27E;background:rgba(0,0,0,.14)}
.idea{margin:10mm auto 0;width:128mm;padding:4.4mm 6mm 5mm;border-radius:3mm;border:.3mm solid rgba(227,194,126,.45);background:rgba(0,0,0,.14)}
.idea .cap{color:#E3C27E}
.idea b{display:block;margin-top:2mm;font:400 15pt/1.2 'Fraunces',serif;font-style:italic;color:#F7F0DE}
.idea span{display:block;margin-top:1.2mm;font-size:9.6pt;color:rgba(247,240,222,.78)}
/* the hand */
.hand{display:grid;grid-template-columns:repeat(4,41mm);justify-content:space-between;row-gap:7mm;margin-top:8mm}
.hcell{display:flex;flex-direction:column;align-items:center;gap:1.8mm}
.hcell .dl{font:400 12pt/1 'Oliver';color:#E3C27E;display:flex;align-items:baseline;gap:1.6mm}
.hcell .dl small{font:800 5.8pt/1 'Urbanist';letter-spacing:.18em;color:rgba(247,240,222,.7);text-transform:uppercase}
.howto{margin-top:8mm;display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}
.howto>div{display:grid;grid-template-columns:6mm 1fr;column-gap:2.4mm;row-gap:.6mm}
.howto .hn{grid-row:1/3;width:6mm;height:6mm;border-radius:50%;border:.3mm solid #E3C27E;color:#E3C27E;display:grid;place-items:center;font:800 7.5pt/1 'Urbanist'}
.howto b{font:400 10.5pt/1.1 'Oliver';color:#F7F0DE}
.howto span:last-child{font-size:8pt;line-height:1.4;color:rgba(247,240,222,.78)}
.cta{margin-top:7mm;display:grid;grid-template-columns:1fr auto;gap:6mm;align-items:center;padding:5mm 6mm;border-radius:3mm;background:#F7F0DE;color:#10262E}
.cta .cap{color:#C9551F}
.cta p{margin-top:1.6mm;font-size:9pt;line-height:1.5;color:#334D55}
.cta a.u{color:#1F7C80;font-weight:800;border-bottom:.25mm solid currentColor}
/* island map page */
.isl{display:grid;grid-template-columns:112mm 1fr;gap:7mm;margin-top:7mm}
.islmap{height:166mm;border-radius:3.4mm;overflow:hidden;position:relative;background:#F7F0DE;box-shadow:.5mm .8mm 0 rgba(3,30,33,.4)}
.islmap::after{content:'';position:absolute;inset:2mm;border-radius:2.2mm;border:.3mm solid rgba(16,38,46,.25);pointer-events:none}
.dlist{list-style:none;display:flex;flex-direction:column;gap:3.4mm}
.dlist li{display:grid;grid-template-columns:8mm 1fr;gap:2.6mm;align-items:start}
.dlist .chip{width:8mm;height:11.2mm;border-radius:1mm;background:#FFFDF7;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4mm;color:var(--sc);box-shadow:inset 0 0 0 .3mm var(--sc)}
.dlist .chip b{font:600 9pt/1 'Fraunces',serif}
.dlist .chip .gl{width:3.4mm;height:3.4mm}
.dlist h4{font:400 10.4pt/1.1 'Oliver';color:#F7F0DE}
.dlist p{font-size:8pt;line-height:1.35;color:rgba(247,240,222,.75);margin-top:.6mm}
.suitkey{margin-top:8mm;display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}
.sk{display:grid;grid-template-columns:7mm 1fr;gap:2.2mm;align-items:center;padding:2.4mm 2.8mm;border-radius:2.4mm;background:rgba(0,0,0,.16);box-shadow:inset 0 0 0 .25mm rgba(227,194,126,.3)}
.sk .gi{width:7mm;height:7mm;border-radius:50%;background:var(--sc);display:grid;place-items:center;color:#fff}
.sk .gi .gl{width:4mm;height:4mm}
.sk b{display:block;font:400 10pt/1 'Oliver';color:#F7F0DE}
.sk span{display:block;font-size:7pt;line-height:1.25;color:rgba(247,240,222,.75);margin-top:.6mm}
/* boats: landscape joker cards */
.boats{display:flex;flex-direction:column;gap:3.6mm;margin-top:5mm}
.boat{position:relative;display:grid;grid-template-columns:44mm 1fr;gap:5mm;padding:4mm;border-radius:3.6mm;background:radial-gradient(90% 140% at 0% 0%,#22444C 0%,#10262E 65%);box-shadow:.5mm .8mm 0 rgba(3,30,33,.45);color:#F7F0DE}
.boat::before{content:'';position:absolute;inset:1.6mm;border-radius:2.6mm;border:.3mm solid rgba(227,194,126,.45);pointer-events:none}
.boat .bm{border-radius:2.2mm;overflow:hidden;position:relative;min-height:36mm;box-shadow:inset 0 0 0 .3mm rgba(227,194,126,.6)}
.boat .bm .mapbox{position:absolute;inset:0}
.boat .bi{position:relative;padding:1mm 14mm 1mm 0}
.boat .jk{position:absolute;right:3.6mm;top:3.6mm;display:flex;flex-direction:column;align-items:center;gap:.5mm;color:#E3C27E;font:800 5.6pt/1.05 'Urbanist';letter-spacing:.05em}
.boat .jk .gl{width:4.6mm;height:4.6mm;margin-top:.6mm}
.boat .when{display:flex;align-items:baseline;gap:2.4mm;text-align:left;padding:0;flex-wrap:wrap}
.boat .when b{font:600 12pt/1 'Fraunces',serif;color:#E3C27E}
.boat .when small{margin:0;color:rgba(247,240,222,.66)}
.boat h3{font:400 15pt/1.08 'Oliver';color:#F7F0DE;margin-top:2mm}
.boat .bsub{margin-top:1.2mm;font:800 6.6pt/1.2 'Urbanist';letter-spacing:.16em;text-transform:uppercase;color:#85CED1}
.boat p{margin-top:1.8mm;font-size:8.8pt;line-height:1.45;color:rgba(247,240,222,.88)}
.boat .price{margin-top:2.6mm;display:flex;align-items:baseline;gap:2.4mm;flex-wrap:wrap;padding-top:2.2mm;border-top:.25mm solid rgba(227,194,126,.3)}
.boat .price .cap{color:#E3C27E;font-size:6.2pt}
.boat .price b{font:600 10pt/1.3 'Fraunces',serif;color:#F7F0DE}
.boat .btns{margin-top:2.6mm}
.boat .btn{--sc:#E3C27E;color:#10262E}
.boat .btn.ghost{color:#E3C27E}
.boat.light{background:#FFFDF7;color:#10262E;box-shadow:.5mm .8mm 0 rgba(3,30,33,.45)}
.boat.light::before{border-color:color-mix(in srgb,var(--sc) 50%,transparent)}
.boat.light .bm{box-shadow:inset 0 0 0 .3mm color-mix(in srgb,var(--sc) 70%,transparent)}
.boat.light .jk{color:var(--sc)}
.boat.light .when b{color:var(--sc)}
.boat.light .when small{color:#5D7177}
.boat.light h3{color:#10262E}
.boat.light .bsub{color:var(--sc)}
.boat.light p{color:#334D55}
.boat.light .price{border-color:color-mix(in srgb,var(--sc) 35%,transparent)}
.boat.light .price .cap{color:var(--sc)}.boat.light .price b{color:#10262E}
.boat.light .btn{--sc:inherit;background:var(--sc);color:#fff}
.boat.light .btn.ghost{background:transparent;color:var(--sc)}
.boat .gyg{margin-top:2.4mm;padding-top:2.2mm;border-top:.25mm solid color-mix(in srgb,var(--sc) 25%,transparent)}
.boat .gyg .cap{font-size:6pt;color:var(--sc)}
.boat .gyg .btns{margin-top:1.8mm}
.indeck{display:block;margin-top:2.2mm;font-size:7.4pt;line-height:1.4;color:rgba(247,240,222,.72)}
.indeck b{color:#F7F0DE;font-weight:800}
.indeck .gl{color:#E3C27E;margin-right:.8mm}
.boat.light .indeck{color:#5D7177}.boat.light .indeck b{color:#10262E}.boat.light .indeck .gl{color:var(--sc)}
.boat.light .stamp{border-color:#C9551F;color:#C9551F;background:rgba(255,255,255,.55)}
.reserve{margin-top:4mm;display:flex;justify-content:space-between;align-items:center;gap:5mm;padding:3.6mm 5mm;border-radius:3mm;background:rgba(0,0,0,.18);box-shadow:inset 0 0 0 .25mm rgba(227,194,126,.35);font-size:9pt;color:rgba(247,240,222,.86)}
/* ---------- sheet (checklists) ---------- */
.sheet{position:absolute;inset:6mm;border-radius:5mm;background:#FFFDF7;box-shadow:.6mm 1mm 0 rgba(3,30,33,.45);color:#10262E}
.sheet::before{content:'';position:absolute;inset:3mm;border-radius:3.4mm;border:.35mm solid rgba(16,38,46,.22)}
.sh-in{position:absolute;inset:11mm 12.5mm 12mm;color:#10262E}
.sh-in .eyebrow{color:#C9551F}
.sh-in .h1,.sh-in .h2{color:#10262E;margin-top:1.4mm}
.sh-in .lead{margin-top:2.2mm;font:italic 400 11.4pt/1.42 'Fraunces',serif;color:#334D55}
.sh-top{display:flex;justify-content:space-between;align-items:center}
.sh-top .brand{color:#10262E;font-size:10.5pt}
.sh-top .cap{color:#5D7177}
.items{display:grid;grid-template-columns:1fr 1fr;gap:6mm;margin-top:7mm}
.item{position:relative;padding:4mm 4.2mm 4.4mm;border-radius:3mm;background:#fff;box-shadow:inset 0 0 0 .3mm color-mix(in srgb,var(--sc) 40%,transparent)}
.item .ih{display:grid;grid-template-columns:5mm 1fr auto;gap:2.4mm;align-items:center}
.box5{width:5mm;height:5mm;border:.45mm solid #10262E;border-radius:1mm}
.item .no{font:600 15pt/1 'Fraunces',serif;color:var(--sc)}
.daychip{display:inline-flex;align-items:center;gap:1mm;font:800 6.4pt/1 'Urbanist';letter-spacing:.14em;text-transform:uppercase;color:var(--sc)}
.daychip .gl{width:3.2mm;height:3.2mm}
.item h4{margin-top:2.4mm;font:600 12pt/1.2 'Fraunces',serif}
.item p{margin-top:1.2mm;font-size:8.6pt;line-height:1.45;color:#334D55}
.item h5{margin-top:2.6mm;margin-bottom:1.6mm;font:800 6.3pt/1 'Urbanist';letter-spacing:.18em;text-transform:uppercase;color:var(--sc)}
.walk{margin-top:10mm;display:grid;grid-template-columns:1fr 62mm;gap:6mm}
.plist{list-style:none}
.plist li{display:grid;grid-template-columns:6mm 1fr;gap:2mm;padding:2.1mm 0;border-bottom:.25mm solid #D5DFE0;font-size:9pt;line-height:1.4}
.plist li::before{content:'';width:4mm;height:4mm;border:.4mm solid #10262E;border-radius:.8mm;margin-top:.4mm}
.plist li b{font-weight:800}
.stuck{padding:4.6mm 5mm;border-radius:3mm;background:#10262E;color:#F7F0DE;display:flex;flex-direction:column;gap:2.4mm;align-self:start}
.stuck .cap{color:#E3C27E}
.stuck p{font:italic 400 11pt/1.4 'Fraunces',serif}
.sh-foot{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;font:800 6.2pt/1 'Urbanist';letter-spacing:.16em;text-transform:uppercase;color:#5D7177;padding-top:2.2mm;border-top:.25mm solid #C9D5D7}
/* closing */
.close{text-align:center}
.backs{position:relative;height:84mm;width:120mm;margin:16mm auto 0}
.backs .card{position:absolute;left:calc(50% - var(--w)/2);top:0}
.close .h1{font-size:34pt;color:#F7F0DE;margin-top:6mm}
.close .lead{margin:4mm auto 0;width:150mm;font:italic 400 11.6pt/1.5 'Fraunces',serif;color:rgba(247,240,222,.86)}
.steps{margin:7mm auto 0;width:150mm;display:grid;grid-template-columns:1fr 1fr;gap:5mm;text-align:left}
.step{padding:4mm 4.4mm;border-radius:3mm;background:rgba(0,0,0,.16);box-shadow:inset 0 0 0 .25mm rgba(227,194,126,.35)}
.step .n{display:inline-grid;place-items:center;width:6mm;height:6mm;border-radius:50%;background:#E3C27E;color:#10262E;font:800 8pt/1 'Urbanist'}
.step h4{margin-top:2mm;font:400 12pt/1.1 'Oliver';color:#F7F0DE}
.step p{margin-top:1.2mm;font-size:8.8pt;line-height:1.45;color:rgba(247,240,222,.82)}
.step a.u{color:#E3C27E;font-weight:800;border-bottom:.25mm solid currentColor}
.legal{position:absolute;left:0;right:0;bottom:2mm;text-align:center}
.legal .brand{color:#E3C27E;font-size:13pt}
.legal .co{margin-top:1.4mm;font-size:8.6pt;color:rgba(247,240,222,.85)}
.legal .ct{margin-top:1.4mm;font-size:8.6pt;color:#F7F0DE}
.legal .ct a{border-bottom:.25mm solid rgba(227,194,126,.6)}
.legal .fine{margin-top:3mm;font-size:7.4pt;line-height:1.45;color:rgba(247,240,222,.62)}
`;

/* ------------------------------------------------------------------ bits */
const tagHTML = t => {
  const u = t.toUpperCase();
  if (/DISCOUNT CODE/.test(u)) return `<span class="tag code">${esc(t)}</span>`;
  if (/BOOK|TAKE CARE|NO SWIMMING|SPLURGE/.test(u)) return `<span class="tag warn">${esc(t)}</span>`;
  return `<span class="tag">${esc(t)}</span>`;
};
const linkBtn = (text, url, ghost) => `<a class="btn${ghost ? ' ghost' : ''}" href="${esc(url)}">${esc(text)}${ARROW}</a>`;
const appBtn = () => linkBtn('Get the app for the discount', URL.app, true);
const waBtn = (text) => `<a class="btn wa" href="${URL.wa}">${esc(text || 'Message the Moris Diaries team')}${ARROW}</a>`;
const codeStamp = () => `<span class="stamp">MAURITIUSEDITS5</span>`;

function boxHTML(b) {
  if (b.type === 'gyg') return `<div class="box"><h5>Book here <span>· use code</span> ${codeStamp()} <span>in the GetYourGuide app for an extra 5% off</span></h5><div class="btns">${b.links.map(l => linkBtn(l[0], l[1])).join('')}${b.noApp ? '' : appBtn()}</div></div>`;
  if (b.type === 'partner') return `<div class="box"><h5>${esc(b.head || 'Book with our partner')}</h5><div class="btns">${b.links.map(l => linkBtn(l[0], l[1])).join('')}</div></div>`;
  if (b.type === 'link') return `<div class="box"><h5>${esc(b.head || 'Link')}</h5>${b.text ? `<div class="txt2">${b.text}</div>` : ''}<div class="btns">${b.links.map(l => linkBtn(l[0], l[1], true)).join('')}</div></div>`;
  if (b.type === 'eat') return `<div class="box"><h5>Eat and drink</h5><div class="btns">${b.links.map(l => linkBtn(l[0], l[1], true)).join('')}</div></div>`;
  if (b.type === 'boat') return `<div class="box boatx"><h5>${g('joker')} ${esc(b.head)}</h5><div class="txt2">${b.text}</div><div class="btns">${waBtn()}</div></div>`;
  if (b.type === 'moonbark') return `<div class="box info"><h5>Moon Bar’k, Tamarin</h5><div class="txt2"><a class="ilink" style="--sc:#C9551F" href="https://moonbark.mu/">moonbark.mu</a> · Wed–Sat 17:00–23:00, Sun 17:00–22:00<br><a href="https://wa.me/23055196831">WhatsApp +230 5519 6831</a></div></div>`;
  if (b.type === 'info') return `<div class="box info"><h5>${esc(b.head)}</h5><div class="txt2">${b.text}</div></div>`;
  return '';
}
function stopHTML(s) {
  const word = s.when && !/^\d/.test(s.when);
  return `<div class="stop"><div class="when"><b class="${word ? 'w' : ''}">${esc(s.when)}</b>${s.tag ? `<small>${esc(s.tag)}</small>` : ''}</div>` +
    `<div><span class="dot${s.pin ? '' : ' o'}">${s.pin || ''}</span></div>` +
    `<div class="st"><h4>${esc(s.title)}${s.dur ? `<span class="dur">${esc(s.dur)}</span>` : ''}</h4>${s.kick ? `<div class="kick">${esc(s.kick)}</div>` : ''}${(Array.isArray(s.body) ? s.body : [s.body]).filter(Boolean).map(p => `<p>${p}</p>`).join('')}` +
    (s.code ? `<div class="codeln">5% off in the GetYourGuide app with code ${codeStamp()} <span>(first booking only)</span></div>` : '') +
    (s.boxes || []).map(boxHTML).join('') + `</div></div>`;
}
function deckRefHTML(slug) {
  const d = deckCard(slug), sc = SUITS[d.suit] ? SUITS[d.suit].c : '#10262E';
  return `<a class="deckref" href="${URL.deck(slug)}" style="--dsc:${sc}"><span class="mini">${g(d.suit)}</span><span><span class="cap">In the deck · ${esc(d.name)}</span><b>${esc(d.title)}</b><span class="u">morisdiaries.com/#island-deck-<wbr>${esc(slug)} ${ARROW}</span></span></a>`;
}

/* ------------------------------------------------------------------ day page */
// d: {idx, suit, eyebrow, title, hook, tags, pins, stops, deck:[slugs], tips:[{h,t}], footL, label, empty, minKm, mapTall}
function dayPage(d, ctx) {
  const sc = SUITS[d.suit].c, I = String(d.idx);
  const tsize = d.title.length > 40 ? 22 : d.title.length > 30 ? 25 : 30;
  const H = ctx.hints || {}, wide = H.wide && H.wide[ctx.page], mh = wide || (H.mapH && H.mapH[ctx.page]) || 68;
  const order = d.order || []; if (!d.order) d.stops.forEach(st => { if (st.pin && order[order.length - 1] !== st.pin) order.push(st.pin); });
  const map = mapSVG({ order, wmm: wide ? 160 : 57, hmm: mh, minKm: wide ? (d.minKm || 6) * 1.6 : (d.minKm || 6), suit: d.suit, pins: d.pins || [], label: d.mapLabel || 'The route', empty: d.empty, island: d.island || (!!d.empty && !(d.pins || []).length), pad: 300, shift: d.shift });
  const legend = (d.pins || []).length ? `<div class="legend"><h5>On the map</h5><ol>${uniqPins(d.pins).map(p => `<li><span class="num">${p.n}</span><span>${esc(p.label)}</span></li>`).join('')}</ol></div>` : '';
  const sideRest = legend + (d.tips || []).map(t => `<div class="tip"><h5>${esc(t.h)}</h5>${t.t}</div>`).join('') + (d.deck || []).map(deckRefHTML).join('');
  return `<section class="pg felt nofr"><div class="bigcard" style="--sc:${sc}">
<span class="bidx"><b class="${I.length > 1 ? 'ten' : ''}">${esc(I)}</b>${g(d.suit)}</span><span class="bidx br"><b class="${I.length > 1 ? 'ten' : ''}">${esc(I)}</b>${g(d.suit)}</span>
<div class="bc-in">
 <div class="bc-top"><span class="cap">${esc(d.eyebrow)}</span><span style="display:flex;align-items:center;gap:1.6mm"><span class="brand">Moris Diaries</span><span class="suitb">${g(d.suit)}${esc(SUITS[d.suit].n)}</span></span></div>
 <div class="bc-title"><div class="h1" style="font-size:${tsize}pt">${esc(d.title)}</div><div class="bc-hook">${esc(d.hook)}</div><div class="tags">${(d.tags || []).map(tagHTML).join('')}</div></div>
 <div class="rule">${g(d.suit)}</div>
 <div class="bc-body${wide ? ' wide' : ''}" data-hz="${hz(d.pins || [])}">
  ${wide ? '' : `<aside class="side"><div class="mapwrap" style="--mh:${mh}mm">${map}</div>${sideRest}</aside>`}
  ${wide ? `<div class="mapwrap wide" style="--mh:${mh}mm">${map}</div>` : ''}<div class="tl">${d.stops.map(stopHTML).join('')}</div>${wide ? `<aside class="side">${sideRest}</aside>` : ''}
 </div>
 <div class="bc-foot"><span><b>${esc(d.footL)}</b></span><span>${esc(d.label || '')}</span><span>One planner · Endless escapes · ${String(ctx.page).padStart(2, '0')}</span></div>
</div></div></section>`;
}
function hz(pins) { if (pins.length < 2) return 0; const x = pins.map(p => p.lng * 10444), y = pins.map(p => -p.lat * 11057); const sx = Math.max(...x) - Math.min(...x), sy = Math.max(...y) - Math.min(...y); return sx > 1.6 * sy ? 1 : 0; }
function uniqPins(pins) { const s = {}, o = []; pins.forEach(p => { if (s[p.n]) return; s[p.n] = 1; o.push(p); }); return o; }

/* ------------------------------------------------------------------ felt pages */
function feltTop(left, right) { return `<div class="ftop"><span class="brand">Moris Diaries</span><span class="cap">${esc(right || '')}</span></div>`; }
function feltFoot(left, page) { return `<div class="ffoot"><span>${esc(left)}</span><span>One planner · Endless escapes · ${String(page).padStart(2, '0')}</span></div>`; }

function coverPage(o) {
  const n = o.cards.length, step = o.step || (n > 7 ? 7.2 : 8.4), w = o.cw || 52;
  const fan = o.cards.map((c, i) => `<span style="position:absolute;inset:0;transform:rotate(${((i - (n - 1) / 2) * step).toFixed(2)}deg);transform-origin:50% ${o.pivot || 150}mm">${cardHTML(c, w).replace('class="card', 'class="card fanc')}</span>`).join('');
  return `<section class="pg felt"><div class="safe cov">
${feltTop('', o.topRight)}
<div class="eyebrow" style="margin-top:14mm">${esc(o.eyebrow)}</div>
<div class="fan">${fan}</div>
${o.kicker ? `<div class="cap" style="color:#E3C27E;font-size:8pt;margin-top:2mm;letter-spacing:.3em">${esc(o.kicker)}</div>` : ''}
<div class="h1">${o.titleHTML}</div>
<div class="sub">${o.subHTML}</div>
${o.ideaHTML || ''}
<div class="ffoot" style="justify-content:center"><span>${esc(o.foot)}</span></div>
</div></section>`;
}

function handPage(o) {
  const cells = o.days.map((d, i) => `<div class="hcell"><span class="dl">Day ${i + 1}<small>${esc(SUITS[d.suit].n)}</small></span>${cardHTML({ suit: d.suit, rank: String(i + 1), title: d.cardTitle || d.title, hook: d.cardSub || d.sub, meta: d.kind, pins: d.pins }, 41)}</div>`).join('') +
    `<div class="hcell"><span class="dl">Swap one in<small>Signature</small></span>${cardHTML({ suit: 'joker', rank: '★', title: 'Signature days', hook: o.jokerHook, meta: 'Our own boats', pins: o.jokerPins }, 41)}</div>`;
  return `<section class="pg felt"><div class="safe">
${feltTop('', o.topRight)}
<div class="fh"><div class="eyebrow">Overview · your hand</div><div class="h1">At a glance</div><p>${esc(o.intro)}</p></div>
<div class="hand">${cells}</div>
<div class="howto">${[['The corner', 'The day number and its suit. Water, Wild, Roots or Slow sets the mood of the day.'], ['The art', 'The day’s route on the real coastline, with the stops pinned and numbered.'], ['The back pages', 'Signature days on our own boats, everything to book, and what you can just turn up to.']].map((h, i) => `<div><span class="hn">${i + 1}</span><b>${h[0]}</b><span>${h[1]}</span></div>`).join('')}</div>
<div class="cta"><div><div class="cap">Want this built around your exact dates?</div><p>Email <a class="u" href="${URL.mail}">hello@thedodocollective.com</a> and a real person on the team will map it for you. Save 5% on your first GetYourGuide booking with code <span class="stamp">MAURITIUSEDITS5</span> in the app (<a class="u" href="${URL.app}">gyg.me/mauritiusedits-app</a>), and 15% on a car with <a class="u" href="${URL.hertz}">Hertz Mauritius</a>, code <span class="stamp">MORISD</span>.</p></div></div>
${feltFoot('Overview', o.page)}
</div></section>`;
}

function islandPage(o) {
  const days = o.days.map((d, i) => ({ suit: d.suit, n: String(i + 1), pins: d.pins, at: d.badgeAt || 0, off: d.badgeOff }));
  const map = mapSVG({ wmm: 112, hmm: 166, island: true, pad: 220, days, suit: 'water', pinR: 3.1, routeW: 1.6, routeGap: 4, inset: false, scale: false, coastW: 1, patScale: 1 });
  return `<section class="pg felt"><div class="safe">
${feltTop('', o.topRight)}
<div class="fh"><div class="eyebrow">The table · the whole week</div><div class="h2">Seven cards, one island</div><p>${esc(o.intro)}</p></div>
<div class="isl"><div class="islmap">${map}</div>
<ol class="dlist">${o.days.map((d, i) => `<li style="--sc:${SUITS[d.suit].c}"><span class="chip"><b>${i + 1}</b>${g(d.suit)}</span><div><h4>${esc(d.title)}</h4><p>${esc(uniqPins(d.pins).map(p => p.label).join(' · '))}</p></div></li>`).join('')}</ol></div>
<div class="suitkey">${['water', 'wild', 'roots', 'slow'].map(s => `<div class="sk" style="--sc:${SUITS[s].c}"><span class="gi">${g(s)}</span><div><b>${SUITS[s].n}</b><span>${SUITS[s].means}</span></div></div>`).join('')}</div>
${feltFoot('The whole week', o.page)}
</div></section>`;
}

// b: {when, alt, kind, title, sub, body, price, pins, empty, links, wa}
function boatCard(b) {
  const light = !!b.light, bs = b.suit || 'water';
  const map = mapSVG({ wmm: 44, hmm: b.mapH || 44, suit: light ? bs : 'joker', dark: !light, pins: b.pins || [], minKm: b.minKm || 5, empty: b.empty, island: !(b.pins || []).length, pad: 300, label: b.mapLabel, inset: false, scale: false, pinR: 2.4 });
  const jk = light ? `<span class="jk">${(b.jk || 'GETYOURGUIDE').split('').map(l => `<span>${l}</span>`).join('')}${g(bs)}</span>` : `<span class="jk">${'SIGNATURE'.split('').map(l => `<span>${l}</span>`).join('')}${g('joker')}</span>`;
  return `<div class="boat${light ? ' light' : ''}" style="--sc:${SUITS[bs].c}"><div class="bm">${map}</div><div class="bi">${jk}
<div class="when"><b>${esc(b.when)}</b>${b.kind ? `<small>${esc(b.kind)}</small>` : ''}</div>
<h3>${esc(b.title)}</h3>${b.sub ? `<div class="bsub">${esc(b.sub)}</div>` : ''}
${b.body.map(p => `<p>${p}</p>`).join('')}
${b.price ? `<div class="price"><span class="cap">Price</span><b>${esc(b.price)}</b></div>` : ''}
${b.links || b.wa ? `<div class="btns">${b.wa ? waBtn() : ''}${(b.links || []).map(l => linkBtn(l[0], l[1], l[2])).join('')}</div>` : ''}
${b.gyg ? `<div class="gyg"><span class="cap">Book here · use code</span> ${codeStamp()} <span class="cap">in the GetYourGuide app for an extra 5% off</span><div class="btns">${b.gyg.map(l => linkBtn(l[0], l[1])).join('')}${appBtn()}</div></div>` : ''}
${(b.deck || []).map(slug => { const dc = deckCard(slug); return `<a class="indeck" href="${URL.deck(slug)}">${g(dc.suit)} In the deck: <b>${esc(dc.title)}</b>, ${esc(dc.name)} · morisdiaries.com/#island-deck-${esc(slug)} ${ARROW}</a>`; }).join('')}
</div></div>`;
}
function boatsPage(o) {
  return `<section class="pg felt"><div class="safe">
${feltTop('', o.topRight)}
<div class="fh"><div class="eyebrow">${esc(o.eyebrow)}</div><div class="h2">${esc(o.title)}</div>${o.intro ? `<p>${o.intro}</p>` : ''}</div>
<div class="boats">${o.boats.map(boatCard).join('')}</div>
${o.reserve ? `<div class="reserve"><span>${o.reserve}</span>${waBtn()}</div>` : ''}
${feltFoot(o.foot, o.page)}
</div></section>`;
}

// checklist: items [{day, suit, title, text, head, links:[[t,u,ghost]], wa, extra}], walk:[html], stuck
function checklistPage(o) {
  const items = o.items.map((it, i) => `<div class="item" style="--sc:${SUITS[it.suit].c}"><div class="ih"><span class="box5"></span><span class="daychip">${g(it.suit)}${esc(it.day)}</span><span class="no">${i + 1}</span></div>
<h4>${esc(it.title)}</h4><p>${it.text}</p><h5>${esc(it.head || 'Book here')}</h5><div class="btns">${it.wa ? waBtn() : ''}${(it.links || []).map(l => linkBtn(l[0], l[1], l[2])).join('')}</div>${it.extra || ''}</div>`).join('');
  return `<section class="pg felt nofr"><div class="sheet"></div><div class="sh-in">
<div class="sh-top"><span class="brand">Moris Diaries</span><span class="cap">${esc(o.topRight)}</span></div>
<div style="margin-top:6mm"><div class="eyebrow">Checklist · to book ahead</div><div class="h2">Everything to book</div><div class="lead">${esc(o.intro)}</div></div>
<div class="items">${items}</div>
<div class="walk"><div><div class="eyebrow" style="font-size:13pt">No booking</div><div class="h2" style="font-size:18pt">Walk in or just turn up</div><ul class="plist" style="margin-top:2.6mm">${o.walk.map(w => `<li><span>${w}</span></li>`).join('')}</ul></div>
<div class="stuck"><span class="cap">Stuck on any of it?</span><p>Send us a message and we will book it for you. That is what we are here for.</p><div class="btns">${waBtn('Message the team')}</div></div></div>
<div class="sh-foot"><span>Bookings</span><span>One planner · Endless escapes · ${String(o.page).padStart(2, '0')}</span></div>
</div></section>`;
}

function closingPage(o) {
  return `<section class="pg felt"><div class="safe close">
${feltTop('', o.topRight)}
<div class="backs">${backHTML(50, '', 'transform:rotate(-12deg) translateX(-30mm);transform-origin:50% 100%')}${backHTML(50, '', 'transform:rotate(12deg) translateX(30mm);transform-origin:50% 100%')}${backHTML(56, '', 'top:-3mm')}</div>
<div class="h1">Have the trip.<br>We’ll handle the rest.</div>
<div class="lead">Everything here is a suggestion, not a schedule. The best days on this island are usually the ones where you stop somewhere that wasn’t on the list. Drop anything that isn’t working. If you’d like something changed while you’re here, we’re a message away.</div>
<div class="steps"><div class="step"><span class="n">1</span><h4>Download the app</h4><p>Get Moris Diaries at <a class="u" href="https://www.morisdiaries.com/">www.morisdiaries.com</a></p></div>
<div class="step"><span class="n">2</span><h4>Ask us for your trip code</h4><p>Message us and we’ll send it over. Enter it in the app to open this itinerary on your phone: maps, stops and all.</p><p style="margin-top:1.6mm"><a class="u" href="${URL.wa}">WhatsApp +44 7355 172471</a></p></div></div>
<div class="legal"><div class="brand">Moris Diaries</div><div class="co">The Dodo Collective Co Ltd</div>
<div class="ct"><a href="${URL.mail}">hello@thedodocollective.com</a> · <a href="${URL.site}">morisdiaries.com</a> · <a href="${URL.ig}">@mauritiusedits</a> on Instagram</div>
<div class="fine">Prepared December 2026 · Recommendations only.<br>All bookings are contracted directly between you and the supplier.</div></div>
</div></section>`;
}

module.exports = { PCSS, dayPage, coverPage, handPage, islandPage, boatsPage, boatCard, checklistPage, closingPage, feltTop, feltFoot, linkBtn, appBtn, waBtn, codeStamp, boxHTML, deckRefHTML, deckCard, tagHTML, uniqPins };
