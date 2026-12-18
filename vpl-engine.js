/* VPL engine - reads vpl-data.js and powers every page. You never edit this file. */
(function () {
var V = window.VPL; if (!V) return;
var C = V.CFG, T = V.TEAMS, S = V.SQUADS, R = V.R, F = V.FIX, RD = V.ROUNDS;
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function fx(id) { for (var i = 0; i < F.length; i++) if (F[i][0] == id) return F[i]; }
function nm(k) { return k && T[k] ? T[k].short : 'TBD'; }
/* round team badge: logo image, falls back to the team code if the image is missing */
V.av = function (k) { var l = T[k] && T[k].logo; return '<span class="team-avatar" style="padding:0;overflow:hidden;background:transparent">' + (l ? '<img src="' + l + '" alt="' + nm(k) + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block" onerror="this.parentNode.removeAttribute(\'style\');this.parentNode.textContent=\'' + nm(k) + '\'">' : nm(k)) + '</span>'; };
function capOf(t, id) {
  var h = C.captainHistory && C.captainHistory[t], c = S[t] && S[t].captain;
  if (h && h.length && id != null) { c = h[0][1]; h.slice().sort(function (a, b) { return a[0] - b[0]; }).forEach(function (x) { if (x[0] <= id) c = x[1]; }); }
  return c;
}

/* ---------- core scoring ---------- */
function sc(id, side, t) {
  var r = R[id] && R[id][side]; if (!r) return [];
  var tm = t[side == 'h' ? 0 : 1], cap = capOf(tm, id);
  return Object.keys(r).map(function (n) {
    var v = r[n], m = n == cap ? C.capMult : 1;
    var nt = v[3] || '', rn = v[4] != null ? v[4] : ((/^(\d+)\(/.exec(nt)) || [0, 0])[1], wk = v[5] != null ? v[5] : ((/^(\d+)\//.exec(nt)) || [0, 0])[1];
    return { name: n, team: tm, runs: +rn, wkts: +wk, bat: v[0] * m, bowl: v[1] * m, field: v[2] * m, note: (v[3] || '') + (m > 1 ? ' (C x' + m + ')' : ''), total: (v[0] + v[1] + v[2]) * m };
  });
}
function sum(a) { return a.reduce(function (x, y) { return x + y.total; }, 0); }
function calc(id, t) {
  var r = R[id]; if (!r || !t || !t[0] || !t[1]) return null;
  var hr = sc(id, 'h', t), ar = sc(id, 'a', t), hs = sum(hr), as = sum(ar), dn = r.s == 'Completed';
  var tie = dn && hs == as && !r.so, w = null, l = null;
  if (dn) { w = r.so || (hs > as ? t[0] : as > hs ? t[1] : null); if (w) l = w == t[0] ? t[1] : t[0]; }
  return { id: id, t: t, hr: hr, ar: ar, hs: hs, as: as, done: dn, live: r.s == 'Live', w: w, l: l, tie: tie, margin: Math.abs(hs - as), potm: r.potm };
}
function league() { return F.map(function (f) { return calc(f[0], [f[1], f[2]]); }).filter(Boolean); }
function dn(a) { return a.filter(function (c) { return c.done; }); }

function table() {
  var o = {}, L = dn(league());
  Object.keys(T).forEach(function (k) { o[k] = { k: k, m: 0, w: 0, l: 0, t: 0, p: 0, f: 0, a: 0, form: [] }; });
  L.forEach(function (c) {
    [0, 1].forEach(function (i) {
      var x = o[c.t[i]], me = i ? c.as : c.hs, op = i ? c.hs : c.as;
      x.m++; x.f += me; x.a += op;
      if (c.tie) { x.t++; x.p += C.drawPts; x.form.push('T'); }
      else if (c.w == c.t[i]) { x.w++; x.p += C.winPts; x.form.push('W'); }
      else { x.l++; x.form.push('L'); }
    });
  });
  function h2h(a, b) { var n = 0; L.forEach(function (c) { if (c.t.indexOf(a) > -1 && c.t.indexOf(b) > -1) { if (c.w == a) n++; else if (c.w == b) n--; } }); return n; }
  var arr = Object.keys(o).map(function (k) { var x = o[k]; x.nrr = x.m ? (x.f - x.a) / x.m : 0; return x; });
  arr.sort(function (a, b) { return b.p - a.p || b.w - a.w || b.nrr - a.nrr || h2h(b.k, a.k); });
  return arr;
}

function all() { return dn(league()); }
function champion() { return dn(league()).length == F.length ? table()[0].k : null; }
function nextMatch() { for (var i = 0; i < F.length; i++) if (!(R[F[i][0]] && R[F[i][0]].s == 'Completed')) return F[i]; }

/* ---------- player stats ---------- */
function idx() {
  var o = {};
  Object.keys(S).forEach(function (t) { var s = S[t]; Object.keys(s).forEach(function (g) { if (!Array.isArray(s[g])) return; s[g].forEach(function (p) { o[p.name] = { name: p.name, team: t, price: p.price || 0, foreign: p.foreign, img: p.img, grp: g }; }); }); });
  return o;
}
function pstats() {
  var I = idx(), P = {};
  all().forEach(function (c) {
    c.hr.concat(c.ar).forEach(function (r) {
      var p = P[r.name] || (P[r.name] = { name: r.name, team: r.team, bat: 0, bowl: 0, field: 0, runs: 0, wkts: 0, tot: 0, m: 0, log: [], price: (I[r.name] || {}).price || 0 });
      p.runs += r.runs; p.wkts += r.wkts; p.bat += r.bat; p.bowl += r.bowl; p.field += r.field; p.tot += r.total; p.m++; p.log.push(r.total);
    });
  });
  return P;
}
function best(c) { return c.hr.concat(c.ar).sort(function (a, b) { return b.total - a.total; })[0]; }

/* ---------- styles ---------- */
var css = '.vpl-bar{position:fixed;left:0;right:0;bottom:0;z-index:900;background:rgba(3,21,11,.96);border-top:1px solid rgba(255,215,0,.3);color:#e2e8f0;font:600 .82rem Rajdhani,sans-serif;letter-spacing:.06em;padding:9px 56px 9px 14px;text-align:center}.vpl-bar a{color:#ffd700;text-decoration:none}.vpl-bar .lv{color:#ef4444;animation:vplp 1.2s infinite}@keyframes vplp{50%{opacity:.3}}' +
  '.vpl-fab{position:fixed;right:10px;bottom:5px;z-index:901;width:38px;height:38px;border-radius:50%;border:1px solid #ffd700;background:#06210f;color:#ffd700;cursor:pointer}' +
  '.vpl-ov{position:fixed;inset:0;z-index:1000;background:rgba(0,0,0,.78);display:flex;align-items:flex-start;justify-content:center;padding:8vh 14px}.vpl-md{width:min(520px,100%);max-height:80vh;overflow:auto;background:#06210f;border:1px solid rgba(255,215,0,.35);border-radius:18px;padding:20px;color:#e2e8f0}' +
  '.vpl-md input{width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.35);color:#fff;font-size:1rem}.vpl-md .it{padding:9px 6px;border-bottom:1px solid rgba(255,255,255,.08);cursor:pointer}' +
  '.vpl-dot{display:inline-block;width:20px;height:20px;line-height:20px;border-radius:50%;font-size:.65rem;font-weight:800;text-align:center;margin:0 1px;color:#03150b}.vpl-W{background:#4ade80}.vpl-L{background:#f87171}.vpl-T{background:#fbbf24}' +
  '.vpl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:26px}.vpl-pc{padding:14px;border-radius:14px;border:1px solid rgba(255,215,0,.25);background:rgba(5,20,12,.9);text-align:center}.vpl-pc.w b{color:#ffd700}' +
  '.vpl-btn{padding:6px 12px;border-radius:8px;border:1px solid rgba(255,215,0,.4);background:rgba(0,0,0,.3);color:#ffd700;font:700 .75rem Rajdhani,sans-serif;cursor:pointer;margin:2px}.vpl-btn.on{background:#ffd700;color:#03150b}' +
  '.vpl-res{text-align:center;font:700 .85rem Rajdhani,sans-serif;color:#ffd700;padding:6px 0}.vpl-sec{margin-top:34px}.vpl-sec h3{font-family:Orbitron,sans-serif;color:#fff;margin-bottom:12px}';
var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

/* ---------- bottom bar: live / countdown / announcement ---------- */
function dur(ms) { var m = Math.floor(ms / 6e4), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? d + 'd ' + h + 'h' : h + 'h ' + (m % 60) + 'm'; }
function bar() {
  var b = $('.vpl-bar'); if (!b) { b = document.createElement('div'); b.className = 'vpl-bar'; document.body.appendChild(b); document.body.style.paddingBottom = '44px'; }
  var live = league().filter(function (c) { return c.live; })[0], ch = champion(), n = nextMatch(), h = '';
  if (live) h = '<span class="lv">&#9679; LIVE</span> <a href="m' + live.id + 's2.html">' + nm(live.t[0]) + ' ' + live.hs + ' - ' + live.as + ' ' + nm(live.t[1]) + '</a>';
  else if (ch) h = '&#127942; Season 02 champions: <a href="points.html">' + T[ch].name + '</a>';
  else if (n) {
    var s = new Date(RD[n[3] - 1][0] + 'T00:00:00'), now = new Date();
    h = 'Next: <a href="m' + n[0] + 's2.html">M' + n[0] + ' ' + nm(n[1]) + ' vs ' + nm(n[2]) + '</a> &middot; Round ' + n[3] + (s > now ? ' starts in ' + dur(s - now) : ' in progress');
  } else h = 'League stage complete';
  var an = (C.announce || [])[0]; if (an) h += ' &nbsp;|&nbsp; ' + esc(an);
  b.innerHTML = h;
}

/* ---------- player search + profile ---------- */
function form(log) { return log.slice(-5).map(function (x) { return '<span class="vpl-dot" style="background:rgba(255,215,0,' + Math.min(1, .25 + x / 120) + ')">' + Math.round(x) + '</span>'; }).join(''); }
function profile(p) {
  var I = idx()[p] || {}, s = pstats()[p] || { bat: 0, bowl: 0, field: 0, tot: 0, m: 0, log: [] }, inj = (C.injuries || {})[p];
  return '<h3 style="font-family:Orbitron,sans-serif;color:#fff;margin:0 0 6px">' + esc(p) + '</h3><div style="color:#67e8f9">' + (T[I.team] ? T[I.team].name : '') + ' &middot; ' + esc(I.grp || '') + (I.foreign ? ' &middot; Overseas' : '') + ' &middot; Price ' + (I.price || 0) + (capOf(I.team) == p ? ' &middot; Captain' : '') + '</div>' +
    (inj ? '<div style="color:#f87171;margin-top:6px">&#9888; ' + esc(inj) + '</div>' : '') +
    '<div style="margin:14px 0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center"><div><b style="color:#ffd700">' + s.tot + '</b><br><small>Total</small></div><div><b>' + s.bat + '</b><br><small>Bat</small></div><div><b>' + s.bowl + '</b><br><small>Bowl</small></div><div><b>' + s.field + '</b><br><small>Field</small></div></div>' +
    '<div>Matches: ' + s.m + (s.m ? ' &middot; Avg ' + (s.tot / s.m).toFixed(1) : '') + '</div><div style="margin-top:8px">Form (last 5): ' + (s.log.length ? form(s.log) : '-') + '</div>' + (I.price && s.m ? '<div style="margin-top:8px">Value: ' + (s.tot / I.price).toFixed(1) + ' pts per price unit</div>' : '');
}
function modal(html, onin) {
  var o = document.createElement('div'); o.className = 'vpl-ov'; o.innerHTML = '<div class="vpl-md">' + html + '</div>';
  o.addEventListener('click', function (e) { if (e.target == o) o.remove(); }); document.body.appendChild(o); return o;
}
function openSearch(pre) {
  var I = idx(), o = modal('<input placeholder="Search any player..." autofocus><div class="res"></div>'), inp = $('input', o), res = $('.res', o);
  function go() {
    var q = inp.value.toLowerCase(), l = Object.keys(I).filter(function (n) { return !q || n.toLowerCase().indexOf(q) > -1; }).slice(0, 8);
    res.innerHTML = l.map(function (n) { return '<div class="it" data-n="' + esc(n) + '">' + esc(n) + ' <span style="color:#67e8f9">' + nm(I[n].team) + '</span></div>'; }).join('');
    $$('.it', res).forEach(function (e) { e.onclick = function () { res.innerHTML = profile(e.getAttribute('data-n')); }; });
  }
  inp.oninput = go; if (pre) { inp.value = pre; } go(); if (pre) res.innerHTML = profile(pre);
}

/* ---------- points page ---------- */
function renderPoints() {
  var tb = $('.points-table'); if (!tb) return;
  var L = dn(league()); if (!L.length) return;
  var t = table(), tot = F.length, e = $('.empty-state'); if (e) e.style.display = 'none';
  tb.innerHTML = '<thead><tr><th>Pos</th><th>Team</th><th>M</th><th>W</th><th>L</th><th>T</th><th>Pts</th><th>NRR</th><th>For</th><th>Ag</th><th>Form</th></tr></thead><tbody>' +
    t.map(function (x, i) {
      return '<tr' + (i == 0 ? ' style="box-shadow:inset 3px 0 0 #ffd700"' : '') + '><td class="pos">' + (i + 1) + '</td><td class="team-cell">' + V.av(x.k) + '' + esc(T[x.k].name) + (champion() == x.k ? ' &#127942;' : '') + '</td><td>' + x.m + '</td><td>' + x.w + '</td><td>' + x.l + '</td><td>' + x.t + '</td><td class="pts">' + x.p + '</td><td>' + (x.nrr >= 0 ? '+' : '') + x.nrr.toFixed(2) + '</td><td>' + x.f + '</td><td>' + x.a + '</td><td>' + x.form.slice(-5).map(function (f) { return '<span class="vpl-dot vpl-' + f + '">' + f + '</span>'; }).join('') + '</td></tr>';
    }).join('') + '</tbody>';
  var ch = champion(), w = $('.table-wrap');
  w.insertAdjacentHTML('afterend', '<div class="vpl-sec">' + (ch ? '<div class="vpl-res" style="font-size:1.3rem">&#127942; Season 02 Champions: ' + esc(T[ch].name) + '</div>' : '') + '<small style="color:#94a3b8">No playoffs: the team on top after all ' + tot + ' matches is the champion. ' + L.length + '/' + tot + ' matches completed. 2 pts for a win, 1 for a tie, 0 for a loss. Ranked by points, then wins, then NRR (average fantasy-point margin per match), then head-to-head.</small></div>');
}

/* ---------- stats page ---------- */
function card(t, ic, list, f) {
  return '<div class="card award-card" style="text-align:left"><div class="award-icon" style="text-align:center"><i class="fas fa-' + ic + '"></i></div><h4 style="text-align:center">' + t + '</h4>' +
    (list.length ? '<ol style="margin:12px 0 0 18px;padding:0;font-size:.88rem;line-height:1.9;color:#e2e8f0">' + list.slice(0, 5).map(function (p) { return '<li><a href="#" data-p="' + esc(p.name) + '" style="color:inherit">' + esc(p.name) + '</a> <span style="color:#67e8f9">' + nm(p.team) + '</span> <b style="float:right;color:#ffd700">' + f(p) + '</b></li>'; }).join('') + '</ol>' : '<p style="text-align:center;color:#94a3b8">No data yet</p>') + '</div>';
}
function renderStats() {
  if (!/Stats \|/.test(document.title)) return;
  var A = all(), P = pstats(), L = Object.keys(P).map(function (k) { return P[k]; }), I = idx();
  function top(k) { return L.filter(function (p) { return p[k] > 0; }).sort(function (a, b) { return b[k] - a[k]; }); }
  var val = L.filter(function (p) { return p.price > 0; }).map(function (p) { p.v = p.tot / p.price; return p; }).sort(function (a, b) { return b.v - a.v; });
  var rise = L.filter(function (p) { return p.price > 0 && p.price <= 1; }).sort(function (a, b) { return b.tot - a.tot; });
  var pm = {}; A.forEach(function (c) { var b = c.potm ? { name: c.potm, team: (I[c.potm] || {}).team } : best(c); if (b) { pm[b.name] = pm[b.name] || { name: b.name, team: b.team, n: 0 }; pm[b.name].n++; } });
  var pml = Object.keys(pm).map(function (k) { return pm[k]; }).sort(function (a, b) { return b.n - a.n; });
  var h = '<div class="award-grid">' + card('V-Power &middot; Most Runs', 'bolt', top('runs'), function (p) { return p.runs; }) + card('V-Strike &middot; Most Wickets', 'baseball', top('wkts'), function (p) { return p.wkts; }) + card('V-Prime &middot; Most VPL Points', 'star', top('tot'), function (p) { return p.tot; }) +
    card('Best Fielder', 'hand', top('field'), function (p) { return p.field; }) + card('Best Value Pick', 'coins', val, function (p) { return p.v.toFixed(1) + '/cr'; }) + card('Rising Star (price &le; 1)', 'seedling', rise, function (p) { return p.tot; }) + card('Most POTM Awards', 'trophy', pml, function (p) { return p.n; }) + '</div>';
  if (A.length) {
    var hi = A.map(function (c) { return c.hs >= c.as ? [c.hs, c.t[0], c.id] : [c.as, c.t[1], c.id]; }).sort(function (a, b) { return b[0] - a[0]; })[0];
    var bw = A.slice().sort(function (a, b) { return b.margin - a.margin; })[0], bp = A.map(best).sort(function (a, b) { return b.total - a.total; })[0];
    var br = L.slice().sort(function (a, b) { return b.runs - a.runs; })[0];
    h += '<div class="vpl-sec"><h3>Records</h3><div class="vpl-grid"><div class="vpl-pc"><small>Highest team score</small><br><b>' + hi[0] + '</b> ' + nm(hi[1]) + ' (M' + hi[2] + ')</div><div class="vpl-pc"><small>Biggest win</small><br><b>' + bw.margin + ' pts</b> ' + (bw.w ? nm(bw.w) : 'tie') + ' (M' + bw.id + ')</div><div class="vpl-pc"><small>Best single-match score</small><br><b>' + bp.total + '</b> ' + esc(bp.name) + '</div></div></div>';
  } else h += '<div class="vpl-sec"><h3>Records</h3><p style="color:#94a3b8">Records appear once the first match is completed (starts 12 Dec 2026).</p></div>';
  var e = $('.empty-state'); if (!e) return;
  $$('.award-card').forEach(function (c) { if (/TBA/.test(c.textContent)) c.remove(); });
  var box = document.createElement('div'); box.innerHTML = h; e.parentNode.replaceChild(box, e);
}

/* ---------- matches page: status, scores, predictor, calendar ---------- */
function ics() {
  function d(s, add) { var x = new Date(s + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + add); return x.toISOString().slice(0, 10).replace(/-/g, ''); }
  var ev = RD.map(function (r, i) { return ['VPL Season 02 - Round ' + (i + 1), r[0], r[1]]; });
  var s = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//VPL//S02//EN\r\n' + ev.map(function (e, i) { return 'BEGIN:VEVENT\r\nUID:vpl' + i + '@vpl\r\nDTSTAMP:20261210T000000Z\r\nDTSTART;VALUE=DATE:' + d(e[1], 0) + '\r\nDTEND;VALUE=DATE:' + d(e[2], 1) + '\r\nSUMMARY:' + e[0] + '\r\nEND:VEVENT\r\n'; }).join('') + 'END:VCALENDAR';
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); a.download = 'vpl-season-02.ics'; a.click();
}
function pred(g, v) { try { if (v) { var o = pred('g') || {}; o[g] = v; localStorage.setItem('vpl_pred_s2', JSON.stringify(o)); } return JSON.parse(localStorage.getItem('vpl_pred_s2') || '{}'); } catch (e) { return {}; } }
function renderMatches() {
  var cards = $$('.match-card'); if (!cards.length) return;
  var p = pred(), ok = 0, n = 0;
  cards.forEach(function (el) {
    var id = parseInt(el.id.replace('match-', ''), 10), f = fx(id); if (!f) return;
    var c = calc(id, [f[1], f[2]]), bd = $('.badge', el), cta = $('.mc-cta', el), st = c ? (c.done ? 'done' : c.live ? 'live' : 'up') : 'up', h = '';
    if (c && bd) { bd.className = 'badge ' + (c.done ? 'badge-cyan' : 'badge-gold'); bd.innerHTML = c.done ? '<i class="fas fa-circle-check"></i>Completed' : '<i class="fas fa-circle"></i>LIVE'; }
    if (c) h += '<div class="vpl-res">' + nm(f[1]) + ' ' + c.hs + ' - ' + c.as + ' ' + nm(f[2]) + (c.done ? ' &middot; ' + (c.tie ? 'Match tied' : nm(c.w) + ' won by ' + c.margin + ' pts') : ' &middot; LIVE') + '</div>';
    var pv = p[id];
    if (st == 'up') h += '<div style="text-align:center;font-size:.75rem;color:#94a3b8">Predict: ' + [f[1], f[2]].map(function (k) { return '<button class="vpl-btn' + (pv == k ? ' on' : '') + '" data-m="' + id + '" data-t="' + k + '">' + nm(k) + '</button>'; }).join('') + '</div>';
    else if (pv) { n++; var hit = c && c.done && c.w == pv; if (hit) ok++; h += '<div class="vpl-res" style="color:' + (c && c.done ? (hit ? '#4ade80' : '#f87171') : '#94a3b8') + '">Your pick: ' + nm(pv) + (c && c.done ? (hit ? ' &#10004;' : ' &#10008;') : '') + '</div>'; }
    if (cta && h) cta.insertAdjacentHTML('beforebegin', h);
  });
  var g = $('.match-grid'), b = '<div class="vpl-pc" style="margin-bottom:20px">Your predictions: <b style="color:#ffd700">' + ok + '/' + n + '</b> correct &nbsp; <button class="vpl-btn" id="vpl-ics"><i class="fas fa-calendar-plus"></i> Add rounds &amp; playoffs to calendar</button></div>';
  if (g) g.parentNode.insertAdjacentHTML('beforebegin', b);
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('.vpl-btn[data-m]');
    if (t) { pred(t.getAttribute('data-m'), t.getAttribute('data-t')); $$('.vpl-btn[data-m="' + t.getAttribute('data-m') + '"]').forEach(function (x) { x.classList.toggle('on', x == t); }); }
    if (e.target.closest && e.target.closest('#vpl-ics')) ics();
  });
  var ch = champion(), gb = $('#grand-final .badge'); if (ch && gb) gb.innerHTML = '<i class="fas fa-trophy"></i>Champions: ' + esc(T[ch].name);
}

/* ---------- match page: prev/next + head-to-head ---------- */
function renderMatchPage() {
  var m = location.pathname.match(/m(\d+)s2\.html$/), hero = $('#mp-hero'); if (!m || !hero) return;
  var n = +m[1], f = fx(n); if (!f) return;
  var h2 = dn(league()).filter(function (c) { return c.id != n && c.t.indexOf(f[1]) > -1 && c.t.indexOf(f[2]) > -1; });
  var a = h2.filter(function (c) { return c.w == f[1]; }).length, b = h2.filter(function (c) { return c.w == f[2]; }).length;
  var h = '<div class="container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:14px 0;font:700 .85rem Rajdhani,sans-serif">' +
    (n > 1 ? '<a class="vpl-btn" href="m' + (n - 1) + 's2.html">&larr; Match ' + (n - 1) + '</a>' : '<span></span>') +
    '<span style="color:#e2e8f0">Head-to-head this season: ' + nm(f[1]) + ' <b style="color:#ffd700">' + a + '</b> - <b style="color:#ffd700">' + b + '</b> ' + nm(f[2]) + '</span>' +
    (n < F.length ? '<a class="vpl-btn" href="m' + (n + 1) + 's2.html">Match ' + (n + 1) + ' &rarr;</a>' : '<span></span>') + '</div>';
  hero.insertAdjacentHTML('afterend', h);
}

/* ---------- hook used by match pages ---------- */
V.apply = function (M) {
  var n = M.meta.matchNo, f = fx(n), r = R[n]; if (!f || !r) return;
  var c = calc(n, [f[1], f[2]]); if (!c) return;
  function row(x) { return { name: x.name, bat: x.bat, bowl: x.bowl, field: x.field, note: x.note }; }
  M.meta.status = r.s; M.points = { home: c.hr.map(row), away: c.ar.map(row) };
  if (c.done) M.result = c.tie ? 'Match tied - ' + c.hs + ' pts each' : T[c.w].name + ' won by ' + c.margin + ' pts (' + c.hs + ' - ' + c.as + ')';
  if (r.potm) { var i = idx()[r.potm] || {}; M.potm.name = r.potm; M.potm.team = M.potm.team || (T[i.team] || {}).short || ''; }
};
V._t = { table: table, pstats: pstats, calc: calc, champion: champion, idx: idx };

function init() {
  bar(); setInterval(bar, 6e4);
  var fb = document.createElement('button'); fb.className = 'vpl-fab'; fb.title = 'Search players'; fb.innerHTML = '<i class="fas fa-magnifying-glass"></i>'; fb.onclick = function () { openSearch(); }; document.body.appendChild(fb);
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[data-p]'); if (a) { e.preventDefault(); openSearch(a.getAttribute('data-p')); } });
  [renderPoints, renderStats, renderMatches, renderMatchPage].forEach(function (f) { try { f(); } catch (e) { console.error('VPL', f.name, e); } });
}
function ext() { var s = document.createElement('script'); s.src = 'vpl-extras.js'; document.body.appendChild(s); }
if (document.readyState == 'loading') document.addEventListener('DOMContentLoaded', function () { init(); ext(); }); else { init(); ext(); }
})();
