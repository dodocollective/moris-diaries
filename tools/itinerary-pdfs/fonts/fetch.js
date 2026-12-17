// Downloads static instances of Fraunces + Urbanist (Google Fonts, served as static WOFF to old user agents)
// and writes fonts/embedded.css with base64 @font-face rules. Static fonts embed as real fonts in the PDF (variable ones become Type3).
const fs = require('fs'), path = require('path'), https = require('https');
const API = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Urbanist:wght@500;700;800&display=swap';
const UA = 'Mozilla/5.0 (Windows NT 6.1; WOW64; rv:30.0) Gecko/20100101 Firefox/30.0';
const get = (u, h) => new Promise((res, rej) => https.get(u, { headers: h || {} }, r => { const a = []; r.on('data', d => a.push(d)); r.on('end', () => res(Buffer.concat(a))); }).on('error', rej));
(async () => {
  const css = (await get(API, { 'User-Agent': UA })).toString();
  let out = '';
  for (const b of css.split('@font-face').slice(1)) {
    const fam = b.match(/font-family: '([^']+)'/)[1], st = b.match(/font-style: (\w+)/)[1], w = b.match(/font-weight: (\d+)/)[1], url = b.match(/url\(([^)]+)\)/)[1];
    const buf = await get(url);
    out += `@font-face{font-family:'${fam}';font-style:${st};font-weight:${w};src:url(data:font/woff;base64,${buf.toString('base64')}) format('woff');}\n`;
    console.log(fam, st, w, buf.length);
  }
  fs.writeFileSync(path.join(__dirname, 'embedded.css'), out);
})();
