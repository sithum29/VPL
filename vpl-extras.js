/* VPL extras: share-result images, installable app (PWA), player comparison, season archive. Do not edit. */
(function () {
var V = window.VPL; if (!V || !V._t) return;
var t = V._t, T = V.TEAMS;
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function nm(k) { return k && T[k] ? T[k].short : 'TBD'; }
function mk(html) { var o = document.createElement('div'); o.className = 'vpl-ov'; o.innerHTML = '<div class="vpl-md">' + html + '</div>'; o.addEventListener('click', function (e) { if (e.target == o) o.remove(); }); document.body.appendChild(o); return o; }
var LOGO = { js: 'JS2.png', hs: 'HS2.jpeg', rcb: 'RCB2.jpeg', srh: 'SRH2.png', aba: 'ABA2.png' };

/* ---------- 1) share-result image ---------- */
function img(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
function share(n) {
  var f = V.FIX.filter(function (x) { return x[0] == n; })[0], c = f && t.calc(n, [f[1], f[2]]); if (!c) return;
  Promise.all([img(LOGO[c.t[0]]), img(LOGO[c.t[1]])]).then(function (L) {
    var cv = document.createElement('canvas'); cv.width = cv.height = 1080; var x = cv.getContext('2d');
    var g = x.createLinearGradient(0, 0, 1080, 1080); g.addColorStop(0, '#03150b'); g.addColorStop(1, '#0b3a22'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
    x.strokeStyle = '#ffd700'; x.lineWidth = 8; x.strokeRect(28, 28, 1024, 1024);
    function tx(s, X, Y, z, col, al) { x.font = '800 ' + z + 'px Orbitron,Arial,sans-serif'; x.fillStyle = col; x.textAlign = al || 'center'; x.fillText(s, X, Y); }
    tx('VPL SEASON 02', 540, 120, 46, '#ffd700'); tx('MATCH ' + n + ' \u00b7 ROUND ' + f[3] + (c.live ? ' \u00b7 LIVE' : ''), 540, 172, 26, '#67e8f9');
    [0, 1].forEach(function (i) {
      var X = i ? 810 : 270, win = c.done && c.w == c.t[i];
      x.save(); x.beginPath(); x.arc(X, 320, 90, 0, 7); x.clip(); x.fillStyle = 'rgba(255,255,255,.08)'; x.fill(); if (L[i]) x.drawImage(L[i], X - 90, 230, 180, 180); x.restore();
      x.lineWidth = 5; x.strokeStyle = win ? '#ffd700' : 'rgba(255,255,255,.25)'; x.beginPath(); x.arc(X, 320, 92, 0, 7); x.stroke();
      x.font = '700 26px Arial'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(T[c.t[i]].name, X, 450);
      tx(String(i ? c.as : c.hs), X, 590, 104, win ? '#ffd700' : '#e2e8f0');
    });
    tx('VS', 540, 330, 40, '#94a3b8');
    tx(c.done ? (c.tie ? 'MATCH TIED' : T[c.w].name.toUpperCase() + ' WON BY ' + c.margin + ' PTS') : c.live ? 'LIVE SCORE' : 'UPCOMING', 540, 665, 30, '#4ade80');
    [c.hr, c.ar].forEach(function (rows, i) {
      var X = i ? 600 : 90, top = rows.slice().sort(function (a, b) { return b.total - a.total; }).slice(0, 3);
      tx(nm(c.t[i]) + ' TOP PERFORMERS', X, 740, 22, '#67e8f9', 'left');
      top.forEach(function (r, j) { x.font = '700 28px Arial'; x.fillStyle = '#fff'; x.textAlign = 'left'; x.fillText(r.name, X, 795 + j * 52); x.fillStyle = '#ffd700'; x.textAlign = 'right'; x.fillText(String(r.total), X + 390, 795 + j * 52); });
    });
    var all = c.hr.concat(c.ar).sort(function (a, b) { return b.total - a.total; })[0], pm = c.potm || (all && all.name);
    if (pm) tx('PLAYER OF THE MATCH: ' + pm.toUpperCase(), 540, 990, 26, '#ffd700');
    cv.toBlob(function (b) {
      var file = new File([b], 'vpl-match-' + n + '.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: 'VPL Season 02' }).catch(function () {});
      else { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = file.name; a.click(); }
    });
  });
}
function shareButtons() {
  var m = location.pathname.match(/m(\d+)s2\.html$/), btn = function (n) { return '<button class="vpl-btn" data-share="' + n + '"><i class="fas fa-share-nodes"></i> Share result image</button>'; };
  function ok(n) { var f = V.FIX.filter(function (x) { return x[0] == n; })[0], c = f && t.calc(n, [f[1], f[2]]); return c && (c.done || c.live); }
  if (m && ok(+m[1]) && $('#mp-hero')) $('#mp-hero').insertAdjacentHTML('afterend', '<div style="text-align:center;padding:6px">' + btn(+m[1]) + '</div>');
  $$('.match-card').forEach(function (el) { var n = parseInt(el.id.replace('match-', ''), 10), cta = $('.mc-cta', el); if (ok(n) && cta) cta.insertAdjacentHTML('beforebegin', '<div style="text-align:center">' + btn(n) + '</div>'); });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-share]'); if (b) share(+b.getAttribute('data-share')); });
}

/* ---------- 2) installable app (PWA) ---------- */
function pwa() {
  var l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.appendChild(l);
  var a = document.createElement('link'); a.rel = 'apple-touch-icon'; a.href = 'logo2.png'; document.head.appendChild(a);
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') == 0) navigator.serviceWorker.register('sw.js').catch(function () {});
  var ev; window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); ev = e; var b = document.createElement('button'); b.className = 'vpl-btn on'; b.style.cssText = 'position:fixed;right:10px;bottom:52px;z-index:901'; b.innerHTML = '<i class="fas fa-download"></i> Install app';
    b.onclick = function () { ev.prompt(); b.remove(); }; document.body.appendChild(b);
  });
}

/* ---------- 3) player comparison ---------- */
function compare() {
  var I = t.idx(), names = Object.keys(I).sort();
  var f = document.createElement('button'); f.className = 'vpl-fab'; f.style.right = '54px'; f.title = 'Compare players'; f.innerHTML = '<i class="fas fa-scale-balanced"></i>'; document.body.appendChild(f);
  f.onclick = function () {
    var o = mk('<h3 style="font-family:Orbitron,sans-serif;color:#fff;margin:0 0 10px">Compare players</h3><datalist id="vpl-dl">' + names.map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist><input id="vpl-ca" list="vpl-dl" placeholder="Player A"><div style="height:8px"></div><input id="vpl-cb" list="vpl-dl" placeholder="Player B"><div id="vpl-cr" style="margin-top:14px"></div>');
    function go() {
      var P = t.pstats(), A = $('#vpl-ca', o).value, B = $('#vpl-cb', o).value; if (!I[A] || !I[B]) return;
      function d(n) { var s = P[n] || { tot: 0, bat: 0, bowl: 0, field: 0, m: 0, log: [] }, i = I[n]; return { Team: T[i.team].short, Role: i.grp, Price: i.price, Overseas: i.foreign ? 'Yes' : 'No', Matches: s.m, Total: s.tot, Batting: s.bat, Bowling: s.bowl, Fielding: s.field, Average: s.m ? +(s.tot / s.m).toFixed(1) : 0, 'Pts per price': i.price && s.m ? +(s.tot / i.price).toFixed(1) : 0, 'Last 5': s.log.slice(-5).join(', ') || '-' }; }
      var a = d(A), b = d(B);
      $('#vpl-cr', o).innerHTML = '<table style="width:100%;text-align:center;border-collapse:collapse"><tr><th></th><th style="color:#ffd700">' + esc(A) + '</th><th style="color:#ffd700">' + esc(B) + '</th></tr>' + Object.keys(a).map(function (k) {
        var n = typeof a[k] == 'number' && k != 'Price' && k != 'Matches', ba = n && a[k] > b[k], bb = n && b[k] > a[k];
        return '<tr style="border-top:1px solid rgba(255,255,255,.08)"><td style="text-align:left;color:#94a3b8;padding:6px 0">' + k + '</td><td style="' + (ba ? 'color:#4ade80;font-weight:800' : '') + '">' + a[k] + '</td><td style="' + (bb ? 'color:#4ade80;font-weight:800' : '') + '">' + b[k] + '</td></tr>';
      }).join('') + '</table>';
    }
    $('#vpl-ca', o).oninput = go; $('#vpl-cb', o).oninput = go;
  };
}

/* ---------- 4) season archive + all-time leaderboard ---------- */
function archive() {
  var el = $('#vpl-archive'), AR = V.ARCHIVE; if (!el || !AR) return;
  var tb = t.table(), ch = t.champion(), played = tb.reduce(function (s, x) { return s + x.m; }, 0) > 0;
  var s2 = { season: 'Season 02', live: !ch, champ: ch, runner: ch ? tb[1].k : null, rows: tb.map(function (x) { return { k: x.k, name: T[x.k].name, m: x.m, w: x.w, l: x.l, t: x.t, p: x.p, nrr: +x.nrr.toFixed(2) }; }) };
  var S = AR.seasons.concat(played || ch ? [s2] : []), cur = S.length - 1;
  function nrr(v) { return (v >= 0 ? '+' : '') + v; }
  function show() {
    var s = S[cur];
    $('#vpl-sw').innerHTML = S.map(function (x, i) { return '<button class="vpl-btn' + (i == cur ? ' on' : '') + '" data-i="' + i + '">' + x.season + '</button>'; }).join('');
    $('#vpl-sd').innerHTML = '<h3>' + s.season + (s.live ? ' <small style="color:#fbbf24">(in progress)</small>' : '') + '</h3>' + (s.champ ? '<div class="vpl-res" style="font-size:1.1rem">&#127942; Champions: ' + esc(T[s.champ].name + (s.champ == 'hs' && s.season == 'Season 01' ? '' : '')) + (s.runner ? ' &nbsp;|&nbsp; Runner-up: ' + nm(s.runner) : '') + '</div>' : '') +
      '<div class="table-wrap"><table class="points-table"><thead><tr><th>Pos</th><th>Franchise</th><th>Owner</th><th>M</th><th>W</th><th>L</th><th>T</th><th>Pts</th><th>NRR</th></tr></thead><tbody>' +
      s.rows.map(function (r, i) { return '<tr><td class="pos">' + (i + 1) + '</td><td class="team-cell">' + V.av(r.k) + esc(r.name) + (r.k == s.champ ? ' &#127942;' : '') + '</td><td>' + esc(AR.owners[r.k] || '') + '</td><td>' + r.m + '</td><td>' + r.w + '</td><td>' + r.l + '</td><td>' + r.t + '</td><td class="pts">' + r.p + '</td><td>' + nrr(r.nrr) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }
  var A = {}; Object.keys(AR.owners).forEach(function (k) { A[k] = { k: k, s: 0, ti: 0, ru: 0, m: 0, w: 0, l: 0, t: 0, p: 0 }; });
  S.forEach(function (s) { s.rows.forEach(function (r) { var a = A[r.k]; if (!a) return; a.s++; a.m += r.m; a.w += r.w; a.l += r.l; a.t += r.t; a.p += r.p; }); if (s.champ) A[s.champ].ti++; if (s.runner) A[s.runner].ru++; });
  var L = Object.keys(A).map(function (k) { var a = A[k]; a.pct = a.m ? a.w / a.m * 100 : 0; return a; }).sort(function (a, b) { return b.ti - a.ti || b.ru - a.ru || b.pct - a.pct; });
  el.innerHTML = '<div id="vpl-sw" style="margin-bottom:14px"></div><div id="vpl-sd" class="vpl-sec" style="margin-top:0"></div>' +
    '<div class="vpl-sec"><h3>All-time leaderboard</h3><div class="table-wrap"><table class="points-table"><thead><tr><th>#</th><th>Owner</th><th>Franchise (S2)</th><th>Seasons</th><th>Titles</th><th>Runner-up</th><th>M</th><th>W</th><th>L</th><th>Pts</th><th>Win %</th></tr></thead><tbody>' +
    L.map(function (a, i) { return '<tr><td class="pos">' + (i + 1) + '</td><td class="team-cell">' + esc(AR.owners[a.k]) + '</td><td>' + T[a.k].name + '</td><td>' + a.s + '</td><td class="pts">' + (a.ti ? '&#127942;'.repeat(a.ti) : '-') + '</td><td>' + a.ru + '</td><td>' + a.m + '</td><td>' + a.w + '</td><td>' + a.l + '</td><td>' + a.p + '</td><td>' + a.pct.toFixed(0) + '%</td></tr>'; }).join('') + '</tbody></table></div><small style="color:#94a3b8">Franchises are linked to their owners across seasons (e.g. Jaffna Sharks = Anuhas). Ranked by titles, runner-ups, then win %. Every season uses the same ladder: 2 points for a win, 1 for a tie, 0 for a loss. The champion is the team on top after all matches (no playoffs).</small></div>';
  el.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-i]'); if (b) { cur = +b.getAttribute('data-i'); show(); } });
  show();
}

/* ---------- 5) auction results page ---------- */
function auction() {
  var el = $('#vpl-auction'); if (!el) return;
  var C = V.CFG.auction || {}, U = C.unit ? ' ' + C.unit : '', RL = { batters: 'Batter', bowlers: 'Bowler', wk: 'Wicketkeeper', allrounders: 'All-rounder' };
  var all = [], tm = {};
  Object.keys(V.SQUADS).forEach(function (k) {
    var s = V.SQUADS[k]; tm[k] = { k: k, n: 0, sp: 0, mx: null, fo: 0 };
    Object.keys(s).forEach(function (g) { if (!Array.isArray(s[g])) return; s[g].forEach(function (p) {
      var o = { name: p.name, team: k, role: RL[g] || g, fo: !!p.foreign, price: p.price || 0 }; all.push(o);
      var a = tm[k]; a.n++; a.sp += o.price; if (o.fo) a.fo++; if (!a.mx || o.price > a.mx.price) a.mx = o; }); });
  });
  var sorted = all.slice().sort(function (a, b) { return b.price - a.price; }), tot = all.reduce(function (s, p) { return s + p.price; }, 0);
  function f(n) { return (Math.round(n * 100) / 100) + U; }
  function pl(p) { return '<a href="#" data-p="' + esc(p.name) + '" style="color:inherit">' + esc(p.name) + '</a>'; }
  function cardx(l, v, s) { return '<div class="vpl-pc"><small>' + l + '</small><div style="font:800 1.3rem Orbitron,sans-serif;color:#ffd700;margin:6px 0">' + v + '</div><small>' + s + '</small></div>'; }
  var h = '<div class="vpl-grid" style="margin-top:0">' + cardx('Players sold', all.length, Object.keys(tm).length + ' franchises') + cardx('Total spent', f(tot), 'avg ' + f(tot / all.length) + ' per player') + cardx('Most expensive', f(sorted[0].price), esc(sorted[0].name) + ' (' + nm(sorted[0].team) + ')') + cardx('Overseas signings', all.filter(function (p) { return p.fo; }).length, 'of ' + all.length + ' players') + '</div>';
  h += '<div class="vpl-sec"><h3>Top 10 buys</h3><div class="table-wrap"><table class="points-table"><thead><tr><th>#</th><th>Player</th><th>Team</th><th>Role</th><th>Price</th></tr></thead><tbody>' + sorted.slice(0, 10).map(function (p, i) { return '<tr><td class="pos">' + (i + 1) + '</td><td class="team-cell">' + pl(p) + (p.fo ? ' <small style="color:#ffd700">OVERSEAS</small>' : '') + '</td><td>' + nm(p.team) + '</td><td>' + p.role + '</td><td class="pts">' + f(p.price) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
  var tl = Object.keys(tm).map(function (k) { return tm[k]; }).sort(function (a, b) { return b.sp - a.sp; }), mxs = tl[0].sp || 1;
  h += '<div class="vpl-sec"><h3>Team spending</h3><div class="table-wrap"><table class="points-table"><thead><tr><th>Team</th><th>Players</th><th>Spent</th>' + (C.purse ? '<th>Purse left</th>' : '') + '<th>Avg</th><th>Top buy</th><th>Overseas</th><th style="min-width:120px"></th></tr></thead><tbody>' + tl.map(function (a) {
    return '<tr><td class="team-cell">' + V.av(a.k) + '' + esc(T[a.k].name) + '</td><td>' + a.n + '</td><td class="pts">' + f(a.sp) + '</td>' + (C.purse ? '<td>' + f(C.purse - a.sp) + '</td>' : '') + '<td>' + f(a.sp / a.n) + '</td><td>' + (a.mx ? pl(a.mx) + ' (' + f(a.mx.price) + ')' : '-') + '</td><td>' + a.fo + '</td><td><div style="height:8px;border-radius:4px;background:linear-gradient(90deg,#ffd700,#4ade80);width:' + Math.round(a.sp / mxs * 100) + '%"></div></td></tr>'; }).join('') + '</tbody></table></div></div>';
  var br = [['20+', 20, 1e9], ['10 - 20', 10, 20], ['5 - 10', 5, 10], ['2 - 5', 2, 5], ['Under 2', 0, 2]], bm = 1;
  br = br.map(function (b) { var n = all.filter(function (p) { return p.price >= b[1] && p.price < b[2]; }).length; bm = Math.max(bm, n); return [b[0], n]; });
  h += '<div class="vpl-sec"><h3>Price brackets</h3>' + br.map(function (b) { return '<div style="display:flex;align-items:center;gap:10px;margin:6px 0"><span style="width:80px;color:#94a3b8">' + b[0] + U + '</span><div style="height:14px;border-radius:7px;background:#ffd700;width:' + Math.max(2, Math.round(b[1] / bm * 70)) + '%"></div><b>' + b[1] + '</b></div>'; }).join('') + '</div>';
  h += '<div class="vpl-sec"><h3>Squads by price</h3><div id="vpl-at" style="margin-bottom:12px"></div><div id="vpl-ad"></div></div>';
  el.innerHTML = h; var cur = tl[0].k;
  function sq() {
    $('#vpl-at').innerHTML = Object.keys(T).map(function (k) { return '<button class="vpl-btn' + (k == cur ? ' on' : '') + '" data-k="' + k + '">' + nm(k) + '</button>'; }).join('');
    $('#vpl-ad').innerHTML = '<div class="table-wrap"><table class="points-table"><thead><tr><th>#</th><th>Player</th><th>Role</th><th>Overseas</th><th>Price</th></tr></thead><tbody>' + all.filter(function (p) { return p.team == cur; }).sort(function (a, b) { return b.price - a.price; }).map(function (p, i) { return '<tr><td class="pos">' + (i + 1) + '</td><td class="team-cell">' + pl(p) + '</td><td>' + p.role + '</td><td>' + (p.fo ? 'Yes' : '') + '</td><td class="pts">' + f(p.price) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }
  el.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-k]'); if (b) { cur = b.getAttribute('data-k'); sq(); } }); sq();
}

/* ---------- 6) venues page ---------- */
function venues() {
  var el = $('#vpl-venues'), VN = V.VENUES; if (!el) return;
  if (!VN) { VN = {}; Object.keys(T).forEach(function (k) { VN[k] = { img: k.toUpperCase() + 'stadium2.png', name: '', city: '', capacity: '', pitch: '', boundary: '', note: '' }; }); }
  var LG = V.FIX.map(function (f) { return [f, t.calc(f[0], [f[1], f[2]])]; }), dn = LG.filter(function (x) { return x[1] && x[1].done; });
  var lt = dn.reduce(function (s, x) { return s + x[1].hs + x[1].as; }, 0), la = dn.length ? lt / (dn.length * 2) : 0;
  function row(l, v) { return v ? '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)"><span style="color:#94a3b8">' + l + '</span><b>' + esc(v) + '</b></div>' : ''; }
  el.innerHTML = '<div class="vpl-grid" style="grid-template-columns:repeat(auto-fit,minmax(310px,1fr));margin-top:0">' + Object.keys(VN).map(function (k) {
    var v = VN[k], tm = T[k], mine = LG.filter(function (x) { return x[0][1] == k; }), pl = mine.filter(function (x) { return x[1] && x[1].done; });
    var w = pl.filter(function (x) { return x[1].w == k; }).length, tie = pl.filter(function (x) { return x[1].tie; }).length, sc = [];
    pl.forEach(function (x) { sc.push(x[1].hs, x[1].as); });
    var avg = sc.length ? sc.reduce(function (a, b) { return a + b; }, 0) / sc.length : 0, ty = !pl.length ? '' : avg > la * 1.1 ? 'High-scoring' : avg < la * .9 ? 'Low-scoring' : 'Balanced';
    var up = mine.filter(function (x) { return !(x[1] && x[1].done); }).slice(0, 4);
    return '<div class="vpl-pc" style="text-align:left;padding:0;overflow:hidden"><div style="height:170px;background:#06210f"><img src="' + esc(v.img) + '" alt="" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display=\'none\'"></div><div style="padding:16px">' +
      '<div style="font:800 1.1rem Orbitron,sans-serif;color:#ffd700">' + esc(v.name || tm.name + ' Home Ground') + '</div><div style="color:#67e8f9;margin:2px 0 10px">' + esc(v.city ? v.city + ' \u00b7 ' : '') + 'Home of ' + esc(tm.name) + '</div>' +
      row('Capacity', v.capacity) + row('Pitch', v.pitch) + row('Boundary', v.boundary) + row('Pitch behaviour (so far)', ty) +
      row('Matches hosted', pl.length + ' of ' + mine.length) + row('Home record (W-L-T)', pl.length ? w + '-' + (pl.length - w - tie) + '-' + tie : '') + row('Avg team score', sc.length ? avg.toFixed(1) : '') + row('Highest team score', sc.length ? String(Math.max.apply(null, sc)) : '') +
      (v.note ? '<p style="color:#94a3b8;margin:10px 0 0">' + esc(v.note) + '</p>' : '') +
      (up.length ? '<div style="margin-top:12px;color:#94a3b8;font-size:.8rem">NEXT HERE</div>' + up.map(function (x) { return '<div><a href="m' + x[0][0] + 's2.html" style="color:#ffd700;text-decoration:none">M' + x[0][0] + '</a> ' + nm(k) + ' vs ' + nm(x[0][2]) + ' <small style="color:#94a3b8">Round ' + x[0][3] + '</small></div>'; }).join('') : '') + '</div></div>';
  }).join('') + '</div>';
}

function warn(m) { var d = document.createElement('div'); d.style.cssText = 'background:#7f1d1d;color:#fff;padding:12px 16px;text-align:center;font:600 .9rem Rajdhani,sans-serif;position:relative;z-index:950'; d.textContent = m; document.body.insertBefore(d, document.body.firstChild); }
if ((V.VERSION || 0) < 7) warn('VPL: your vpl-data.js is out of date. Upload the latest vpl-data.js, then hard-refresh (Ctrl+Shift+R).');
[shareButtons, pwa, compare, archive, auction, venues].forEach(function (f) { try { f(); } catch (e) { console.error('VPL extras', f.name, e); warn('VPL: ' + f.name + ' could not load (' + e.message + '). Re-upload vpl-engine.js, vpl-extras.js and vpl-data.js together.'); } });
})();
