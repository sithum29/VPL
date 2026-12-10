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
      s.rows.map(function (r, i) { return '<tr><td class="pos">' + (i + 1) + '</td><td class="team-cell">' + esc(r.name) + (r.k == s.champ ? ' &#127942;' : '') + '</td><td>' + esc(AR.owners[r.k] || '') + '</td><td>' + r.m + '</td><td>' + r.w + '</td><td>' + r.l + '</td><td>' + r.t + '</td><td class="pts">' + r.p + '</td><td>' + nrr(r.nrr) + '</td></tr>'; }).join('') + '</tbody></table></div>';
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

[shareButtons, pwa, compare, archive].forEach(function (f) { try { f(); } catch (e) { console.error('VPL extras', f.name, e); } });
})();
