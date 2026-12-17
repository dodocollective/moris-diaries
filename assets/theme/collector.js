/* Moris Diaries — Collector's Edition: flip cards and foil levels.
   Cards that carry el._cx (set where they're built in index.html) get a flip button.
   The back shows the card's details; tapping its button books exactly as the front does,
   and tapping anywhere else turns it back over.
   Foil: data-foil="gold|silver" from the builders, overridden by Supabase web_card_foil.
   Event: card_flip (label title; metadata kind, foil). Off entirely with ?theme=classic. */
(function () {
  var root = document.documentElement;
  if (!root.hasAttribute('data-cx')) return;

  var SB = 'https://uyavmmgignbwbfhzwyjl.supabase.co/rest/v1/';
  var KEY = 'sb_publishable_LIKG4Yp7PQ7oCHPzGepuBA_aBsHvsN8';
  var HDR = { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } };
  var CARDS = '.activity-card, .pick, .sa-tiles .sa-card, .rental-card';
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var foil = null; // { 'activity:<id>': 'gold', 'hotel:<slug>': 'silver' }
  var TIER = { gold: 'Gold card', silver: 'Silver card' };

  function track(e, l, m) { if (window.trackEvent) window.trackEvent(e, l, m); }
  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }

  // ---- foil levels
  function applyFoil(card) {
    var k = card.getAttribute('data-cx-kind'), r = card.getAttribute('data-cx-ref');
    if (!card.hasAttribute('data-foil-base')) card.setAttribute('data-foil-base', card.getAttribute('data-foil') || '');
    var t = foil && r && foil[k + ':' + r];
    var v = t ? (t === 'plain' ? '' : t) : card.getAttribute('data-foil-base');
    if (v) card.setAttribute('data-foil', v); else card.removeAttribute('data-foil');
  }
  fetch(SB + 'web_card_foil?select=kind,ref,tier&is_active=eq.true', HDR)
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (rows) {
      foil = {};
      (rows || []).forEach(function (x) { foil[x.kind + ':' + x.ref] = x.tier; });
      [].forEach.call(document.querySelectorAll('[data-cx-kind]'), applyFoil);
    })
    .catch(function () { foil = {}; });

  // ---- flip button on every card that knows its back
  function dress(card) {
    if (!card._cx || card.querySelector(':scope > .cx-flip')) return;
    applyFoil(card);
    var b = el('span', 'cx-flip');
    b.setAttribute('role', 'button');
    b.setAttribute('tabindex', '0');
    b.setAttribute('aria-label', 'Turn over: ' + card._cx.title);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7M20 4v4.7h-4.7M20 12a8 8 0 0 1-13.7 5.6L4 15.3M4 20v-4.7h4.7"/></svg>';
    card.appendChild(b);
  }
  function scan(n) {
    if (!n || n.nodeType !== 1) return;
    if (n.matches(CARDS)) dress(n);
    [].forEach.call(n.querySelectorAll(CARDS), dress);
  }
  var pend = [], queued = false;
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { pend.push(n); }); });
    if (queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; var p = pend; pend = []; p.forEach(scan); });
  }).observe(document.body, { childList: true, subtree: true });
  scan(document.body);

  // ---- the back
  function mrz(card) {
    var s = (card._cx.label + '<' + card._cx.title).toUpperCase().replace(/[^A-Z0-9]+/g, '<');
    return ('MD<' + s + '<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<').slice(0, 44);
  }
  function backOf(card) {
    var x = card._cx, back = card.querySelector(':scope > .cx-back');
    if (back) return back;
    back = el('div', 'cx-back');
    back.setAttribute('aria-hidden', 'true');
    var top = el('div', 'cx-b-top');
    top.appendChild(el('span', 'cx-b-kind', x.label));
    var tier = card.getAttribute('data-foil');
    if (TIER[tier]) top.appendChild(el('span', 'cx-b-tier', TIER[tier]));
    back.appendChild(top);
    back.appendChild(el('div', 'cx-b-title', x.title));
    var dl = el('dl', 'cx-b-rows');
    x.rows.forEach(function (r) {
      if (!r[1]) return;
      var row = el('div');
      row.appendChild(el('dt', '', r[0]));
      row.appendChild(el('dd', '', r[1]));
      dl.appendChild(row);
    });
    back.appendChild(dl);
    var desc = el('p', 'cx-b-desc', x.desc || '');
    back.appendChild(desc);
    if (!x.desc && card.getAttribute('data-cx-kind') === 'activity' && x.id) loadDesc(x, desc);
    back.appendChild(el('div', 'cx-b-mrz', mrz(card)));
    back.appendChild(el('span', 'cx-b-cta', x.cta));
    card.appendChild(back);
    return back;
  }
  // An activity's write-up loads only when someone turns its card over.
  function loadDesc(x, p) {
    p.textContent = '…';
    fetch(SB + 'activities?select=bodyHtml&id=eq.' + encodeURIComponent(x.id), HDR)
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        var html = rows && rows[0] && rows[0].bodyHtml;
        x.desc = html ? firstPara(html) : '';
        p.textContent = x.desc;
      })
      .catch(function () { p.textContent = ''; });
  }
  // First real paragraph, parsed inertly (DOMParser runs no scripts) and used only as text.
  function firstPara(html) {
    if (!window.DOMParser) return '';
    var doc = new DOMParser().parseFromString(html, 'text/html'), out = '';
    [].some.call(doc.querySelectorAll('p, div, li'), function (n) {
      if (n.querySelector('p, div, li')) return false;
      var t = n.textContent.replace(/\s+/g, ' ').trim();
      if (t.length > 60 && !/^[A-Z][A-Za-z ()]+:/.test(t)) { out = t; return true; }
      return false;
    });
    if (!out) out = (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
    return out.length > 260 ? out.slice(0, 257).replace(/\s+\S*$/, '') + '…' : out;
  }

  function flip(card) {
    var on = !card.classList.contains('cx-flipped');
    if (on) backOf(card);
    var b = card.querySelector(':scope > .cx-flip');
    function swap() {
      card.classList.toggle('cx-flipped', on);
      var back = card.querySelector(':scope > .cx-back');
      if (back) back.setAttribute('aria-hidden', on ? 'false' : 'true');
      if (b) b.setAttribute('aria-label', (on ? 'Turn back: ' : 'Turn over: ') + card._cx.title);
    }
    if (on) track('card_flip', card._cx.title, { kind: card.getAttribute('data-cx-kind'), foil: card.getAttribute('data-foil') || 'plain' });
    if (still) { swap(); return; }
    card.classList.remove('cx-turn-in');
    card.classList.add('cx-turn-out');
    setTimeout(function () {
      swap();
      card.classList.remove('cx-turn-out');
      card.classList.add('cx-turn-in');
      setTimeout(function () { card.classList.remove('cx-turn-in'); }, 260);
    }, 170);
  }

  // Capture phase: the flip button and the back never reach the card's own link or
  // click handlers, except the back's button, which books exactly like the front.
  function handle(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var f = t.closest('.cx-flip'), back = t.closest('.cx-back');
    if (back && t.closest('.cx-b-cta')) return;
    if (!f && !back) return;
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    e.stopPropagation();
    var card = (f || back).parentNode;
    if (card && card._cx) flip(card);
  }
  document.addEventListener('click', handle, true);
  document.addEventListener('keydown', function (e) { if (e.target && e.target.classList && e.target.classList.contains('cx-flip')) handle(e); }, true);
})();
