// Build the three Island Deck PDFs: node build.js [ft|hny|gb ...]
// Writes src/<name>.html, renders <name>.pdf with headless Chrome (DevTools Page.printToPDF), and runs layout checks.
const fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const getJSON = u => new Promise((res, rej) => http.get(u, r => { let b = ''; r.on('data', d => b += d); r.on('end', () => { try { res(JSON.parse(b)); } catch (e) { rej(e); } }); }).on('error', rej));

const R = require('./src/routes');
const JOBS = {
  ft: h => ({ name: R.FT.file, html: R.build(R.FT, h) }),
  hny: h => ({ name: R.HNY.file, html: R.build(R.HNY, h) }),
  gb: h => { const G = require('./src/guidebook'); return { name: 'Mauritius-Ultimate-Itinerary-Guidebook', html: G.build(h) }; }
};

// layout checks, run inside the page
// free height in each day card's side column -> map height (mm) for the second pass
const MEASURE = `(() => { const mm = 96 / 25.4, mapH = {}, wide = {}; document.querySelectorAll('.pg').forEach((pg, i) => {
  const body = pg.querySelector('.bc-body'); if (!body) return; const side = body.querySelector('.side'), tl = body.querySelector('.tl'), mw = side.querySelector('.mapwrap');
  let used = 0, kids = [...side.children].filter(ch => ch !== mw); kids.forEach(ch => used += ch.getBoundingClientRect().height); used += Math.max(0, kids.length - 1) * 3.6 * mm;
  const avail = body.clientHeight, need = tl.lastElementChild.getBoundingClientRect().bottom - tl.getBoundingClientRect().top;
  const hz = body.dataset.hz === '1';
  if (need < avail * .6) wide[i + 1] = Math.max(70, Math.min(128, Math.floor((avail - Math.max(need, used) - 9 * mm) / mm)));
  else if (hz && need < avail * .8) wide[i + 1] = Math.max(58, Math.min(100, Math.floor((avail - Math.max(need * .86, used) - 9 * mm) / mm)));
  else mapH[i + 1] = Math.max(52, Math.min(122, Math.floor((side.clientHeight - used - (kids.length ? 3.6 * mm : 0)) / mm) - 1));
}); return { mapH, wide }; })()`;
const CHECK = `(() => {
  const mm = 96 / 25.4, out = [];
  document.querySelectorAll('.pg').forEach((pg, i) => {
    const pr = pg.getBoundingClientRect(), n = i + 1;
    const safe = { l: pr.left + 10 * mm, r: pr.right - 10 * mm, t: pr.top + 10 * mm, b: pr.bottom - 10 * mm };
    // containers that must not overflow
    pg.querySelectorAll('.bc-body,.tl,.side,.boats,.items,.hand,.sh-in,.safe').forEach(el => {
      if (el.scrollHeight > el.clientHeight + 2) out.push('p' + n + ' overflow ' + el.className + ' by ' + ((el.scrollHeight - el.clientHeight) / mm).toFixed(1) + 'mm');
    });
    // every text element inside the safe area and inside its page
    const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT);
    let t; while ((t = walker.nextNode())) {
      if (!t.textContent.trim()) continue;
      const el = t.parentElement; if (el.closest('svg') || el.closest('.fanc') || el.closest('.card')) continue;
      const rg = document.createRange(); rg.selectNodeContents(t);
      for (const r of rg.getClientRects()) {
        if (r.width < 1) continue;
        if (r.left < safe.l - .5 || r.right > safe.r + .5 || r.top < safe.t - .5 || r.bottom > safe.b + .5) { out.push('p' + n + ' outside safe: "' + t.textContent.trim().slice(0, 40) + '" ' + [(r.left - pr.left) / mm, (r.top - pr.top) / mm, (r.right - pr.left) / mm, (r.bottom - pr.top) / mm].map(v => v.toFixed(1)).join(',')); break; }
        const box = el.closest('.bc-body,.boat,.item,.cta,.stuck,.step');
        if (box) { const b = box.getBoundingClientRect(); if (r.bottom > b.bottom + 1 || r.right > b.right + 1) { out.push('p' + n + ' spills ' + box.className + ': "' + t.textContent.trim().slice(0, 40) + '"'); break; } }
      }
    }
    pg.querySelectorAll('.when b,.btn,.stamp,.dl,h4,h3').forEach(el => { if (el.scrollWidth > el.clientWidth + 1) out.push('p' + n + ' wide text ' + el.tagName + ': ' + el.textContent.slice(0, 40)); });
    pg.querySelectorAll('.btn').forEach(el => { const b = el.parentElement.getBoundingClientRect(), r = el.getBoundingClientRect(); if (r.right > b.right + 1) out.push('p' + n + ' button past its row: ' + el.textContent.slice(0, 40)); });
    // clamped card titles/hooks
    pg.querySelectorAll('.card .ttl,.card .hook').forEach(el => { if (el.scrollHeight > el.clientHeight + 1) out.push('p' + n + ' clamped ' + el.className + ': ' + el.textContent.slice(0, 40)); });
  });
  const ks = [...document.querySelectorAll('.bigcard')].map(c => c.style.getPropertyValue('--k') || '-').join(' ');
  return { pages: document.querySelectorAll('.pg').length, issues: out, links: document.querySelectorAll('a[href]').length, ks };
})()`;

(async () => {
  const which = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(JOBS);
  const port = 9400 + Math.floor(Math.random() * 300), prof = path.join(__dirname, '.prof' + port);
  const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
  console.log('chrome pid', ch.pid);
  try {
    let tabs; for (let i = 0; i < 60; i++) { try { tabs = await getJSON('http://127.0.0.1:' + port + '/json'); break; } catch (e) { await sleep(200); } }
    const page = tabs.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl); let id = 0; const pend = {}; const logs = [];
    ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } else if (m.method === 'Runtime.exceptionThrown') logs.push(JSON.stringify(m.params.exceptionDetails.text)); };
    await new Promise(r => ws.onopen = r);
    const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); return r.result.result && r.result.result.value; };
    await send('Runtime.enable'); await send('Page.enable');
    await send('Emulation.setEmulatedMedia', { media: 'print' });
    for (const w of which) {
      const load = async job => {
        const htmlPath = path.join(__dirname, 'src', job.name + '.html'); fs.writeFileSync(htmlPath, job.html);
        await send('Page.navigate', { url: 'file:///' + htmlPath.replace(/\\/g, '/') });
        for (let i = 0; i < 50; i++) { await sleep(200); if (await ev('document.readyState') === 'complete') break; }
        await ev('document.fonts.ready.then(() => true)'); await ev('window.fitDone || true'); await sleep(300);
      };
      let job = JOBS[w](); await load(job);
      const hints = await ev(MEASURE); job = JOBS[w](hints); await load(job);
      const chk = await ev(CHECK);
      const r = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0, scale: 1 });
      if (!r.result) { console.log('print failed', JSON.stringify(r.error)); continue; }
      const out = path.join(__dirname, job.name + '.pdf'); fs.writeFileSync(out, Buffer.from(r.result.data, 'base64'));
      require('child_process').spawnSync('python', ['-I', path.join(__dirname, 'compact.py'), out], { stdio: 'ignore' });
      console.log(`${job.name}.pdf  ${(fs.statSync(out).size / 1048576).toFixed(2)} MB  html pages ${chk.pages}  anchors ${chk.links}  fit k: ${chk.ks}`);
      chk.issues.forEach(s => console.log('  ! ' + s));
      if (logs.length) console.log('  errors: ' + logs.join(' | '));
    }
    ws.close();
  } catch (e) { console.error(e); }
  ch.kill(); await sleep(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) {}
})();
