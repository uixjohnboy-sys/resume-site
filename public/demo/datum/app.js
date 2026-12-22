/* Datum Residential demo: listings with drawn plans, the Saturday planner, the plan reader and the appraisal form.
   Plain JavaScript, no framework, no tracking, nothing leaves the page. */
(function () {
  'use strict';
  var D = window.DATUM;
  var HOMES = D.homes;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var FULL = { Ldry: 'Laundry', Ens: 'Ensuite', Robe: 'Walk-in robe', WC: 'Toilet' };
  var STATUS = { sale: 'For sale', contract: 'Under contract', sold: 'Sold' };

  /* ---------- Dates: the next open-home Saturday on Brisbane time (no daylight saving) ---------- */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function brisbaneToday() {
    var p = {};
    new Intl.DateTimeFormat('en-AU', { timeZone: 'Australia/Brisbane', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hour12: false })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month - 1, d: +p.day, h: +p.hour % 24 };
  }
  function addDays(o, n) { var t = new Date(Date.UTC(o.y, o.m, o.d + n)); return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate() }; }
  function dow(o) { return new Date(Date.UTC(o.y, o.m, o.d)).getUTCDay(); }
  var SAT = (function () {
    var t = brisbaneToday();
    var ahead = (6 - dow(t) + 7) % 7;
    if (ahead === 0 && t.h >= 12) ahead = 7;
    var s = addDays(t, ahead), paused = false;
    /* open homes pause over Christmas and New Year: Saturdays from 20 December to 8 January move to the next Saturday on or after 9 January */
    var inBreak = function (o) { return (o.m === 11 && o.d >= 20) || (o.m === 0 && o.d <= 8); };
    while (inBreak(s)) { s = addDays(s, 7); paused = true; }
    return { y: s.y, m: s.m, d: s.d, paused: paused };
  })();
  var satLong = 'Saturday ' + SAT.d + ' ' + MONTHS[SAT.m];
  var AUCTION = addDays(SAT, 21);
  var auctionLong = 'Saturday ' + AUCTION.d + ' ' + MONTHS[AUCTION.m];

  function mins(t) { var a = t.split(':'); return +a[0] * 60 + +a[1]; }
  function clock(m, withPeriod) {
    var h = Math.floor(m / 60), mm = m % 60, h12 = ((h + 11) % 12) + 1;
    return h12 + ':' + (mm < 10 ? '0' : '') + mm + (withPeriod === false ? '' : (h < 12 ? ' am' : ' pm'));
  }
  function range(o) {
    var a = mins(o[0]), b = mins(o[1]);
    var samePeriod = (a < 720) === (b < 720);
    return clock(a, !samePeriod) + ' to ' + clock(b);
  }
  function drive(a, b) { return D.drive[a + '|' + b] || D.drive[b + '|' + a] || 30; }
  function priceLine(h) { return h.price === 'Auction' ? 'Auction ' + auctionLong + ', ' + h.auctionTime + ', on site' : h.price; }
  function fmtNum(n) { return n.toLocaleString('en-AU', { maximumFractionDigits: 1 }); }
  function m2(n) { return (Math.round(n * 10) / 10).toFixed(1); }

  /* ---------- Plan drawing ---------- */
  var T = 0.22;            /* outer wall thickness, m */
  var LEVEL_GAP = 2.6;
  var HEAD = 1.5;           /* band above the plan for the scale bar and north arrow, m */     /* space between two levels drawn side by side, m */
  var CW = 0.62;           /* Fragment Mono advance, as a share of the font size */
  function levelsOf(h) { return h.plan.upper ? [h.plan, h.plan.upper] : [h.plan]; }
  function roomsBox(L) {
    var W = 0, H = 0;
    L.rooms.forEach(function (r) { W = Math.max(W, r[1] + r[3]); H = Math.max(H, r[2] + r[4]); });
    return { W: W, H: H };
  }
  function levelBox(L) {
    var b = roomsBox(L), x0 = 0, y0 = 0, x1 = b.W, y1 = b.H;
    L.extras.forEach(function (e) { x0 = Math.min(x0, e[1]); y0 = Math.min(y0, e[2]); x1 = Math.max(x1, e[1] + e[3]); y1 = Math.max(y1, e[2] + e[4]); });
    L.stairs.forEach(function (s) { y1 = Math.max(y1, s[1] + s[3]); });
    return { W: b.W, H: b.H, x0: x0, y0: y0, x1: x1, y1: y1 };
  }
  /* levels laid out left to right; returns each level's x offset and the overall box */
  function layout(h) {
    var ls = levelsOf(h), cur = 0, out = [], box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    ls.forEach(function (L, i) {
      var b = levelBox(L), ox = cur - b.x0;
      out.push({ L: L, b: b, ox: ox });
      box.x0 = Math.min(box.x0, ox + b.x0); box.x1 = Math.max(box.x1, ox + b.x1);
      box.y0 = Math.min(box.y0, b.y0); box.y1 = Math.max(box.y1, b.y1);
      cur = ox + b.x1 + LEVEL_GAP;
    });
    box.cap = ls.length > 1 ? 1.2 : 0;
    return { levels: out, box: box };
  }
  function extent(h) { var b = layout(h).box; return { w: b.x1 - b.x0, h: b.y1 - b.y0 + b.cap }; }
  var COMMON = HOMES.reduce(function (m, h) { var e = extent(h); return { w: Math.max(m.w, e.w), h: Math.max(m.h, e.h) }; }, { w: 0, h: 0 });
  document.documentElement.style.setProperty('--plan-ratio', (COMMON.w + 3.2) + ' / ' + (COMMON.h + 3.2 + HEAD));

  function footprintOf(L) { var b = roomsBox(L); return L.footprint || [[0, 0], [b.W, 0], [b.W, b.H], [0, b.H]]; }
  function inside(fp, x, y) {
    var c = false;
    for (var i = 0, j = fp.length - 1; i < fp.length; j = i++) {
      var xi = fp[i][0], yi = fp[i][1], xj = fp[j][0], yj = fp[j][1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  function onEdge(fp, x, y) {
    for (var i = 0; i < fp.length; i++) {
      var a = fp[i], b = fp[(i + 1) % fp.length], e = 0.001;
      if (Math.abs(a[1] - b[1]) < e && Math.abs(y - a[1]) < e && x >= Math.min(a[0], b[0]) - e && x <= Math.max(a[0], b[0]) + e) return true;
      if (Math.abs(a[0] - b[0]) < e && Math.abs(x - a[0]) < e && y >= Math.min(a[1], b[1]) - e && y <= Math.max(a[1], b[1]) + e) return true;
    }
    return false;
  }
  /* outer line of the wall: each corner moves T along both outward normals (walls are square to each other) */
  function offsetPoly(fp, d) {
    var normal = function (a, b) {
      var dx = Math.sign(b[0] - a[0]), dy = Math.sign(b[1] - a[1]), nx = dy, ny = -dx;
      var mx = (a[0] + b[0]) / 2 + nx * 0.01, my = (a[1] + b[1]) / 2 + ny * 0.01;
      return inside(fp, mx, my) ? [-nx, -ny] : [nx, ny];
    };
    return fp.map(function (p, i) {
      var prev = fp[(i - 1 + fp.length) % fp.length], next = fp[(i + 1) % fp.length];
      var n1 = normal(prev, p), n2 = normal(p, next);
      return [p[0] + d * (n1[0] + n2[0]), p[1] + d * (n1[1] + n2[1])];
    });
  }
  /* which side of an outside wall is outdoors: +1 or -1 along y (wall 'h') or x (wall 'v'); 0 when the wall is inside */
  function outSide(fp, wall, x, y, w) {
    var mx = wall === 'h' ? x + w / 2 : x, my = wall === 'h' ? y : y + w / 2;
    if (!onEdge(fp, mx, my)) return 0;
    return wall === 'h' ? (inside(fp, mx, my - 0.05) ? 1 : -1) : (inside(fp, mx - 0.05, my) ? 1 : -1);
  }
  /* the square a door leaf sweeps */
  function swingBox(d) {
    var a = d.wall === 'h' ? [d.x, d.y, d.x + d.w, d.y + d.s * d.w] : [d.x, d.y, d.x + d.s * d.w, d.y + d.w];
    return { x0: Math.min(a[0], a[2]), y0: Math.min(a[1], a[3]), x1: Math.max(a[0], a[2]), y1: Math.max(a[1], a[3]) };
  }
  /* the parts of a room left free once every door swing is taken out */
  function freeRects(r, doors) {
    var pad = 0.12, list = [{ x0: r[1] + pad, y0: r[2] + pad, x1: r[1] + r[3] - pad, y1: r[2] + r[4] - pad }];
    doors.forEach(function (d) {
      var q = swingBox(d), m = 0.06;
      q = { x0: q.x0 - m, y0: q.y0 - m, x1: q.x1 + m, y1: q.y1 + m };
      var next = [];
      list.forEach(function (a) {
        if (q.x1 <= a.x0 || q.x0 >= a.x1 || q.y1 <= a.y0 || q.y0 >= a.y1) { next.push(a); return; }
        if (q.x0 > a.x0) next.push({ x0: a.x0, y0: a.y0, x1: q.x0, y1: a.y1 });
        if (q.x1 < a.x1) next.push({ x0: q.x1, y0: a.y0, x1: a.x1, y1: a.y1 });
        if (q.y0 > a.y0) next.push({ x0: a.x0, y0: a.y0, x1: a.x1, y1: q.y0 });
        if (q.y1 < a.y1) next.push({ x0: a.x0, y0: q.y1, x1: a.x1, y1: a.y1 });
      });
      list = next.filter(function (a) { return a.x1 - a.x0 > 0.2 && a.y1 - a.y0 > 0.2; });
    });
    return list;
  }
  /* largest free rectangle that holds the label; turned only for long narrow rooms */
  function placeLabel(r, doors, lines, fs) {
    var cands = freeRects(r, doors), best = null;
    var lw = Math.max.apply(null, lines.map(function (t) { return t.length; })) * CW * fs + 0.08, lh = lines.length * fs * 1.3;
    var canTurn = r[4] > r[3] * 1.8;
    cands.forEach(function (a) {
      var w = a.x1 - a.x0, hh = a.y1 - a.y0, area = w * hh, turn = null;
      if (w >= lw && hh >= lh) turn = false; else if (canTurn && hh >= lw && w >= lh) turn = true;
      if (turn === null) return;
      if (!best || area > best.area + 0.01) best = { a: a, area: area, turn: turn };
    });
    if (!best) return null;
    return { cx: (best.a.x0 + best.a.x1) / 2, cy: (best.a.y0 + best.a.y1) / 2, turn: best.turn };
  }

  function planSVG(h, opt) {
    opt = opt || {};
    var lay = layout(h), B = lay.box;
    var pad = 1.1, dimGap = 1.0;
    var top = B.y0 - pad - HEAD - B.cap;
    var vb = [B.x0 - pad, top, (B.x1 - B.x0) + pad * 2 + dimGap, (B.y1 - top) + pad + dimGap];
    /* on the listing sheet every plan shares one scale: same box, each plan centred in it */
    if (opt.common) {
      var cw = COMMON.w + pad * 2 + dimGap, ch = COMMON.h + pad * 2 + dimGap + HEAD;
      vb = [vb[0] - (cw - vb[2]) / 2, vb[1] - (ch - vb[3]) / 2, cw, ch];
    }
    /* one text height per plan, and one smaller size for rooms under 2.5 m wide */
    var FS = opt.big ? 0.36 : 0.5, FS_SMALL = opt.big ? 0.3 : 0.42;
    var id = (opt.idp || 'p') + h.id;
    var o = [];
    var n = function (v) { return Math.round(v * 1000) / 1000; };
    var line = function (x1, y1, x2, y2, cls) { o.push('<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '"' + (cls ? ' class="' + cls + '"' : '') + '/>'); };
    var rect = function (x, y, w, hh, cls) { o.push('<rect x="' + n(Math.min(x, x + w)) + '" y="' + n(Math.min(y, y + hh)) + '" width="' + n(Math.abs(w)) + '" height="' + n(Math.abs(hh)) + '"' + (cls ? ' class="' + cls + '"' : '') + '/>'); };
    var poly = function (pts, cls) { o.push('<polygon class="' + cls + '" points="' + pts.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ') + '"/>'); };
    var text = function (x, y, fs, s, cls, rot) { o.push('<text class="t' + (cls ? ' ' + cls : '') + '"' + (rot ? ' transform="rotate(-90 ' + n(rot[0]) + ' ' + n(rot[1]) + ')"' : '') + ' x="' + n(x) + '" y="' + n(y) + '" font-size="' + n(fs) + '">' + s + '</text>'); };

    if (opt.grid) {
      for (var gx = Math.ceil(vb[0]); gx < vb[0] + vb[2]; gx++) line(gx, vb[1], gx, vb[1] + vb[3], 'g');
      for (var gy = Math.ceil(vb[1]); gy < vb[1] + vb[3]; gy++) line(vb[0], gy, vb[0] + vb[2], gy, 'g');
    }

    lay.levels.forEach(function (lv) {
      var L = lv.L, b = lv.b, fp = footprintOf(L);
      o.push('<g transform="translate(' + n(lv.ox) + ' 0)">');
      L.extras.forEach(function (e) { rect(e[1], e[2], e[3], e[4], 'x'); });
      L.stairs.forEach(function (s) {
        var x = s[0], y = s[1], w = s[2], hh = s[3], dir = s[4], k;
        if (!s[5]) rect(x, y, w, hh, 'w');
        var len = dir === 'v' ? hh : w;
        for (k = 0.28; k < len - 0.05; k += 0.28) { if (dir === 'v') line(x, y + k, x + w, y + k, 'w'); else line(x + k, y, x + k, y + hh, 'w'); }
      });
      poly(fp, 'w');
      poly(offsetPoly(fp, T), 'w');
      L.rooms.forEach(function (r) { rect(r[1], r[2], r[3], r[4], 'w'); });
      /* windows: the wall is cut and drawn as three lines */
      L.windows.forEach(function (wd) {
        var s = outSide(fp, wd.wall, wd.x, wd.y, wd.w) || 1, out = s * T;
        if (wd.wall === 'h') {
          rect(wd.x, wd.y - 0.02 * s, wd.w, out + 0.04 * s, 'm');
          [0, 0.5, 1].forEach(function (f) { line(wd.x, wd.y + out * f, wd.x + wd.w, wd.y + out * f, 'w'); });
          line(wd.x, wd.y, wd.x, wd.y + out, 'w'); line(wd.x + wd.w, wd.y, wd.x + wd.w, wd.y + out, 'w');
        } else {
          rect(wd.x - 0.02 * s, wd.y, out + 0.04 * s, wd.w, 'm');
          [0, 0.5, 1].forEach(function (f) { line(wd.x + out * f, wd.y, wd.x + out * f, wd.y + wd.w, 'w'); });
          line(wd.x, wd.y, wd.x + out, wd.y, 'w'); line(wd.x, wd.y + wd.w, wd.x + out, wd.y + wd.w, 'w');
        }
      });
      /* openings and doors: cut the wall (both lines on an outside wall) */
      var cut = function (d) {
        var s = outSide(fp, d.wall, d.x, d.y, d.w), a = s ? (s > 0 ? -0.05 : -T - 0.03) : -0.05, c = s ? (s > 0 ? T + 0.03 : 0.05) : 0.05;
        if (d.wall === 'h') rect(d.x, d.y + a, d.w, c - a, 'm'); else rect(d.x + a, d.y, c - a, d.w, 'm');
      };
      (L.openings || []).forEach(cut);
      L.doors.forEach(function (d) {
        cut(d);
        var x = d.x, y = d.y, w = d.w, s = d.s;
        if (d.wall === 'h') {
          o.push('<g class="door"><line class="w" x1="' + n(x) + '" y1="' + n(y) + '" x2="' + n(x) + '" y2="' + n(y + s * w) + '"/><path class="w" d="M' + n(x + w) + ' ' + n(y) + ' A' + w + ' ' + w + ' 0 0 ' + (s > 0 ? 1 : 0) + ' ' + n(x) + ' ' + n(y + s * w) + '"/></g>');
        } else {
          o.push('<g class="door"><line class="w" x1="' + n(x) + '" y1="' + n(y) + '" x2="' + n(x + s * w) + '" y2="' + n(y) + '"/><path class="w" d="M' + n(x) + ' ' + n(y + w) + ' A' + w + ' ' + w + ' 0 0 ' + (s > 0 ? 0 : 1) + ' ' + n(x + s * w) + ' ' + n(y) + '"/></g>');
        }
      });
      /* room labels: placed clear of every door swing; the size drops before the name does */
      L.rooms.forEach(function (r) {
        if (r[0] === 'Stair') return;
        var fs = Math.min(r[3], r[4]) < 2.5 ? FS_SMALL : FS;
        var dims = m2(r[3]) + ' \u00d7 ' + m2(r[4]);
        var lines = opt.sizes ? [r[0], dims] : [r[0]];
        var p = placeLabel(r, L.doors, lines, fs);
        if (!p && lines.length > 1) { lines = [r[0]]; p = placeLabel(r, L.doors, lines, fs); }
        if (!p) p = { cx: r[1] + r[3] / 2, cy: r[2] + r[4] / 2, turn: r[4] > r[3] * 1.8 };
        var y0 = p.cy - (lines.length - 1) * fs * 0.65 + fs * 0.35, rot = p.turn ? [p.cx, p.cy] : null;
        text(p.cx, y0, fs, esc(r[0]), 'r', rot);
        if (lines.length > 1) text(p.cx, y0 + fs * 1.3, fs, dims, 'r d', rot);
      });
      L.extras.forEach(function (e) {
        var fs = Math.min(FS * 0.9, (e[3] - 0.3) / (e[0].length * CW), (e[4] - 0.2) / 1.4);
        if (fs < 0.16) return;
        text(e[1] + e[3] / 2, e[2] + e[4] / 2 + fs * 0.35, fs, esc(e[0]), 'e');
      });
      /* overall dimensions, outside face to outside face */
      var dfs = opt.big ? 0.34 : 0.44, tk = 0.18, W = b.W, H = b.H;
      var dy = b.y1 + dimGap * 0.55, dx = b.x1 + dimGap * 0.55;
      line(-T, dy, W + T, dy, 'w'); line(-T - tk, dy + tk, -T + tk, dy - tk, 'w'); line(W + T - tk, dy + tk, W + T + tk, dy - tk, 'w');
      line(-T, dy - 0.3, -T, dy + 0.3, 'w'); line(W + T, dy - 0.3, W + T, dy + 0.3, 'w');
      text(W / 2, dy + dfs * 1.3, dfs, (W + T * 2).toFixed(1) + ' m', 'd');
      line(dx, -T, dx, H + T, 'w'); line(dx - tk, -T + tk, dx + tk, -T - tk, 'w'); line(dx - tk, H + T + tk, dx + tk, H + T - tk, 'w');
      line(dx - 0.3, -T, dx + 0.3, -T, 'w'); line(dx - 0.3, H + T, dx + 0.3, H + T, 'w');
      o.push('<text class="t d" transform="translate(' + n(dx + dfs * 1.25) + ' ' + n(H / 2) + ') rotate(90)" x="0" y="0" font-size="' + dfs + '">' + (H + T * 2).toFixed(1) + ' m</text>');
      if (L.caption) text(b.W / 2, B.y0 - 0.5, FS, esc(L.caption) + ' level', 'cap');
      o.push('</g>');
    });
    /* north arrow, top right */
    var nx = vb[0] + vb[2] - 0.9, ny = vb[1] + 0.95, nr = 0.55;
    o.push('<g transform="translate(' + n(nx) + ' ' + n(ny) + ') rotate(' + h.north + ')"><circle class="w" r="' + nr + '"/><path class="w" d="M0 ' + (-nr - 0.25) + ' L0 ' + nr + '"/><path class="nf" d="M0 ' + (-nr - 0.25) + ' L0.22 0 L-0.22 0 Z"/></g>');
    text(nx, ny + nr + 0.6, 0.42, 'N');
    /* scale bar, top left: 0 to 5 m */
    var sx = vb[0] + 0.5, sy = vb[1] + 0.9;
    line(sx, sy, sx + 5, sy, 'w');
    [0, 1, 2, 3, 4, 5].forEach(function (k) { line(sx + k, sy - (k % 5 ? 0.12 : 0.25), sx + k, sy + (k % 5 ? 0.12 : 0.25), 'w'); });
    text(sx, sy + 0.75, 0.38, '0', 'd'); text(sx + 5, sy + 0.75, 0.38, '5 m', 'd');

    var ls = levelsOf(h);
    var title = 'Floor plan of ' + h.street + ', ' + h.suburb + (ls.length > 1 ? ', both levels' : (h.levels.indexOf('shown') > -1 ? ' (' + h.levels.split('.')[0].toLowerCase() + ')' : ''));
    var desc = ls.map(function (L) {
      return (L.caption ? L.caption + ' level: ' : '') + L.rooms.filter(function (r) { return r[0] !== 'Stair' && r[0] !== 'Hall' && r[0] !== 'Landing'; })
        .map(function (r) { return (FULL[r[0]] || r[0]) + ' ' + m2(r[3]) + ' by ' + m2(r[4]) + ' metres'; }).join(', ');
    }).join('. ') + '. ' + h.facing;
    return '<svg class="plan' + (opt.sizes ? ' plan--sizes' : '') + '" viewBox="' + vb.map(n).join(' ') + '" role="img" aria-labelledby="' + id + 't ' + id + 'd" preserveAspectRatio="xMidYMid meet">' +
      '<title id="' + id + 't">' + esc(title) + '</title><desc id="' + id + 'd">' + esc(desc) + '</desc>' + o.join('') + '</svg>';
  }

  /* ---------- State ---------- */
  var state = { suburb: 'all', beds: 0, status: 'all', sizes: false, picked: [] };
  var openHomes = HOMES.filter(function (h) { return h.open; });

  /* ---------- Hero facts ---------- */
  function fillFacts() {
    var c = { sale: 0, contract: 0, sold: 0 };
    HOMES.forEach(function (h) { c[h.status]++; });
    $('#tb-count').textContent = HOMES.length + ': ' + c.sale + ' for sale, ' + c.contract + ' under contract, ' + c.sold + ' sold';
    $('#tb-sat').textContent = satLong;
    $$('[data-sat]').forEach(function (el) { el.textContent = satLong; });
    if (SAT.paused) { var p = $('#pause-note'); p.hidden = false; p.textContent = 'Open homes pause over Christmas and New Year. The times below are for ' + satLong + '.'; }
  }

  /* ---------- Listings ---------- */
  function specCells(h) {
    return '<dl class="spec">' +
      '<div><dt>Bed</dt><dd>' + h.beds + '</dd></div>' +
      '<div><dt>Bath</dt><dd>' + h.baths + '</dd></div>' +
      '<div><dt>Car</dt><dd>' + h.car + '</dd></div>' +
      (h.land ? '<div><dt>Land</dt><dd>' + h.land + '&nbsp;m\u00b2</dd></div>' : '<div><dt>Body corporate</dt><dd>' + levies(h) + ' <span class="spec__unit">a quarter</span></dd></div>') + '</dl>';
  }
  function levies(h) { return '$' + h.bodyCorp.toLocaleString('en-AU');
  }
  function openLine(h) {
    if (h.open) return 'Open ' + satLong.replace('Saturday', 'Sat') + ', ' + range(h.open);
    return h.status === 'sold' ? 'Sold. No open homes.' : 'Under contract. No open homes.';
  }
  function cardHTML(h) {
    var picked = state.picked.indexOf(h.id) > -1;
    return '<article class="sheet" id="home-' + h.id + '" aria-labelledby="ad-' + h.id + '">' +
      '<div class="sheet__plan">' + planSVG(h, { sizes: state.sizes, idp: 'c', common: true }) + '</div>' +
      '<div class="sheet__block">' +
        '<div class="sheet__row sheet__row--top"><span class="mono">No. ' + h.no + '</span><span class="status status--' + h.status + '">' + STATUS[h.status] + '</span></div>' +
        '<h3 class="sheet__addr" id="ad-' + h.id + '">' + esc(h.street) + '<span>' + esc(h.suburb) + ' ' + D.suburbs[h.suburb] + '</span></h3>' +
        specCells(h) +
        '<p class="sheet__price">' + esc(priceLine(h)) + '</p>' +
        '<p class="sheet__open mono">' + esc(openLine(h)) + '</p>' +
        (h.status === 'sale' ? '<p class="sheet__disc">Seller disclosure statement available on request.</p>' : '') +
        '<div class="sheet__actions">' +
          '<button type="button" class="btn btn--line" data-view="' + h.id + '">View plan<span class="vh">: ' + esc(h.street) + '</span></button>' +
          (h.open ? '<button type="button" class="btn btn--pick" data-pick="' + h.id + '" aria-pressed="' + picked + '">Add to Saturday<span class="vh">: ' + esc(h.street) + '</span></button>' : '') +
        '</div>' +
      '</div></article>';
  }
  function applyFilters() {
    var list = HOMES.filter(function (h) {
      return (state.suburb === 'all' || h.suburb === state.suburb) && h.beds >= state.beds && (state.status === 'all' || h.status === state.status);
    });
    var grid = $('#grid');
    grid.innerHTML = list.map(cardHTML).join('');
    $('#empty').hidden = list.length > 0;
    grid.hidden = list.length === 0;
    $('#count').textContent = 'Showing ' + list.length + ' of ' + HOMES.length + ' homes';
    $('#clear-filters').hidden = state.suburb === 'all' && state.beds === 0 && state.status === 'all';
  }
  function initFilters() {
    var sel = $('#flt-suburb');
    Object.keys(D.suburbs).sort().forEach(function (s) { var op = document.createElement('option'); op.value = s; op.textContent = s; sel.appendChild(op); });
    sel.addEventListener('change', function () { state.suburb = sel.value; applyFilters(); });
    $$('input[name="beds"]').forEach(function (r) { r.addEventListener('change', function () { state.beds = +r.value; applyFilters(); }); });
    $$('input[name="status"]').forEach(function (r) { r.addEventListener('change', function () { state.status = r.value; applyFilters(); }); });
    var sz = $('#f-sizes');
    sz.addEventListener('click', function () {
      state.sizes = !state.sizes; sz.setAttribute('aria-pressed', String(state.sizes)); applyFilters();
    });
    var clear = function () {
      state.suburb = 'all'; state.beds = 0; state.status = 'all';
      sel.value = 'all'; $('input[name="beds"][value="0"]').checked = true; $('input[name="status"][value="all"]').checked = true;
      applyFilters(); sel.focus();
    };
    $('#clear-filters').addEventListener('click', clear);
    $('#empty-clear').addEventListener('click', clear);
    $('#grid').addEventListener('click', function (e) {
      var v = e.target.closest('[data-view]'), p = e.target.closest('[data-pick]');
      if (v) openPlan(v.getAttribute('data-view'), v);
      if (p) togglePick(p.getAttribute('data-pick'), p);
    });
  }

  /* ---------- Plan reader (dialog) ---------- */
  var dlg, dlgHome = null, dlgOpener = null, dlgSizes = true;
  function renderDialog() {
    var h = dlgHome;
    $('#dlg-title').textContent = h.street + ', ' + h.suburb;
    $('#dlg-sub').textContent = h.kind + '. ' + STATUS[h.status] + '.';
    $('#dlg-plan').innerHTML = planSVG(h, { sizes: dlgSizes, big: true, grid: true, idp: 'd' });
    $$('[data-mode]', dlg).forEach(function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-mode') === 'sizes') === dlgSizes)); });
    var ls = levelsOf(h), area = 0;
    $('#dlg-rooms').innerHTML = ls.map(function (L) {
      area += L.rooms.reduce(function (a, r) { return a + r[3] * r[4]; }, 0);
      return (ls.length > 1 ? '<tr class="rooms__lvl"><th scope="rowgroup" colspan="3">' + esc(L.caption) + ' level</th></tr>' : '') +
        L.rooms.filter(function (r) { return r[0] !== 'Stair' && r[0] !== 'Hall' && r[0] !== 'Landing'; }).map(function (r) {
          return '<tr><th scope="row">' + esc(FULL[r[0]] || r[0]) + '</th><td>' + m2(r[3]) + ' \u00d7 ' + m2(r[4]) + '</td><td>' + m2(r[3] * r[4]) + '</td></tr>';
        }).join('');
    }).join('');
    var a = D.agents[h.agent];
    $('#dlg-facts').innerHTML =
      '<div><dt>Price</dt><dd>' + esc(priceLine(h)) + '</dd></div>' +
      '<div><dt>Open home</dt><dd>' + esc(h.open ? satLong + ', ' + range(h.open) : 'None') + '</dd></div>' +
      '<div><dt>Bed, bath, car</dt><dd>' + h.beds + ', ' + h.baths + ', ' + h.car + '</dd></div>' +
      (h.land ? '<div><dt>Land</dt><dd>' + h.land + ' m\u00b2</dd></div>' : '<div><dt>Body corporate</dt><dd>Levies ' + levies(h) + ' a quarter. No land of its own.</dd></div>') +
      '<div><dt>Floor area drawn</dt><dd>' + fmtNum(Math.round(area)) + ' m\u00b2, rooms and halls inside the walls</dd></div>' +
      '<div><dt>Which way it faces</dt><dd>' + esc(h.facing) + '</dd></div>' +
      '<div><dt>Levels</dt><dd>' + esc(h.levels) + '</dd></div>' +
      '<div><dt>Agent</dt><dd>' + esc(a.name) + ', ' + a.mobile + '</dd></div>' +
      (h.status === 'sale' ? '<div><dt>Disclosure</dt><dd>Seller disclosure statement available on request.</dd></div>' : '');
    var pk = $('#dlg-pick');
    if (h.open) {
      var on = state.picked.indexOf(h.id) > -1;
      pk.hidden = false; pk.setAttribute('aria-pressed', String(on));
    } else pk.hidden = true;
  }
  function openPlan(id, opener) {
    dlgHome = HOMES.filter(function (h) { return h.id === id; })[0];
    dlgOpener = opener; dlgSizes = true;
    renderDialog();
    dlg.showModal();
    $('#dlg-title').focus();
  }
  function initDialog() {
    dlg = $('#plan-dialog');
    $('#dlg-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () {
      var back = dlgOpener && document.body.contains(dlgOpener) ? dlgOpener : $('[data-view="' + (dlgHome && dlgHome.id) + '"]');
      if (back) back.focus();
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    $$('[data-mode]', dlg).forEach(function (b) { b.addEventListener('click', function () { dlgSizes = b.getAttribute('data-mode') === 'sizes'; renderDialog(); b.focus(); }); });
    $('#dlg-pick').addEventListener('click', function () { togglePick(dlgHome.id); renderDialog(); });
  }

  /* ---------- Saturday planner ---------- */
  function togglePick(id, btn) {
    var i = state.picked.indexOf(id);
    if (i > -1) state.picked.splice(i, 1); else state.picked.push(id);
    var cb = $('#pk-' + id); if (cb) cb.checked = state.picked.indexOf(id) > -1;
    renderPlanner();
    $$('[data-pick="' + id + '"]').forEach(function (b) {
      var on = state.picked.indexOf(id) > -1;
      b.setAttribute('aria-pressed', String(on));
    });
    if (btn) btn.focus();
  }
  var AX0 = 8 * 60 + 45, AX1 = 12 * 60 + 15;
  var pct = function (m) { return ((m - AX0) / (AX1 - AX0) * 100).toFixed(3) + '%'; };
  var span = function (d) { return (d / (AX1 - AX0) * 100).toFixed(3) + '%'; };
  function initPlanner() {
    var box = $('#pk-list');
    box.innerHTML = openHomes.slice().sort(function (a, b) { return mins(a.open[0]) - mins(b.open[0]); }).map(function (h) {
      return '<li><input type="checkbox" id="pk-' + h.id + '" value="' + h.id + '"><label for="pk-' + h.id + '"><span class="mono">' + range(h.open) + '</span><span>' + esc(h.street) + ', ' + esc(h.suburb) + '</span></label></li>';
    }).join('');
    $$('input', box).forEach(function (cb) { cb.addEventListener('change', function () { togglePick(cb.value); cb.focus(); }); });
    /* the time axis */
    var ax = [];
    for (var m = AX0; m <= AX1; m += 15) {
      var hour = m % 60 === 0;
      ax.push('<span class="axis__tick' + (hour ? ' axis__tick--h' : '') + '" style="left:' + pct(m) + '">' + (hour ? '<b>' + clock(m).replace(':00', '') + '</b>' : '') + '</span>');
    }
    $('#axis').innerHTML = ax.join('');
    $('#pl-clear').addEventListener('click', function () {
      state.picked.slice().forEach(function (id) { togglePick(id); });
      $('#pk-list input').focus();
    });
    $('#pl-ics').addEventListener('click', downloadICS);
    renderPlanner();
  }
  function plan() {
    var list = state.picked.map(function (id) { return HOMES.filter(function (h) { return h.id === id; })[0]; })
      .sort(function (a, b) { return mins(a.open[0]) - mins(b.open[0]) || mins(a.open[1]) - mins(b.open[1]); });
    return list.map(function (h, i) {
      var s = mins(h.open[0]), e = mins(h.open[1]), leg = null;
      if (i > 0) {
        var p = list[i - 1], pe = mins(p.open[1]), dv = drive(p.suburb, h.suburb), gap = s - pe;
        var kind = gap < 0 ? 'clash' : (gap < dv ? 'tight' : 'ok');
        leg = { from: p, drive: dv, gap: gap, kind: kind, overlap: Math.min(e, pe) - s, late: dv - gap, spare: gap - dv, pe: pe };
      }
      return { h: h, s: s, e: e, leg: leg };
    });
  }
  function renderPlanner() {
    var rows = plan(), out = [], clashes = 0, tight = 0;
    rows.forEach(function (r, i) {
      if (r.leg) {
        var L = r.leg, msg;
        if (L.kind === 'clash') { clashes++; msg = '<strong>Clash.</strong> Overlaps ' + esc(L.from.street) + ' by ' + L.overlap + ' min, then about ' + L.drive + ' min to drive. Choose one, or plan to arrive late.'; }
        else if (L.kind === 'tight') { tight++; msg = '<strong>Tight.</strong> About ' + L.drive + ' min to drive, ' + L.gap + ' min between opens. You would arrive about ' + L.late + ' min after it opens.'; }
        else msg = 'About ' + L.drive + ' min to drive, ' + L.spare + ' min to spare.';
        out.push('<li class="leg leg--' + L.kind + '"><p>' + msg + '</p></li>');
      }
      out.push('<li class="stop' + (r.leg && r.leg.kind === 'clash' ? ' stop--clash' : '') + '"><div class="stop__txt"><span class="mono">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span> <span class="stop__time">' + range(r.h.open) + '</span> <span class="stop__addr">' + esc(r.h.street) + ', ' + esc(r.h.suburb) + '</span></div>' +
        '<span class="stop__track" aria-hidden="true">' +
          (r.leg ? '<span class="stop__drive" style="left:' + pct(r.leg.pe) + ';width:' + span(Math.min(r.leg.drive, AX1 - r.leg.pe)) + '"></span>' : '') +
          '<span class="stop__bar" style="left:' + pct(r.s) + ';width:' + span(r.e - r.s) + '"></span></span></li>');
    });
    $('#itin').innerHTML = out.join('');
    var n = rows.length;
    $('#pl-empty').hidden = n > 0;
    $('#pl-body').hidden = n === 0;
    $('#pl-ics').disabled = n === 0;
    $('#pl-clear').disabled = n === 0;
    var sum = 'No homes ticked yet.';
    if (n) {
      sum = n + (n === 1 ? ' home' : ' homes') + ', ' + clock(rows[0].s) + ' to ' + clock(Math.max.apply(null, rows.map(function (r) { return r.e; }))) + '. ';
      sum += clashes ? clashes + (clashes === 1 ? ' clash' : ' clashes') : 'No clashes';
      sum += tight ? ', ' + tight + ' tight ' + (tight === 1 ? 'gap' : 'gaps') + '.' : (n > 1 ? ', no tight gaps.' : '.');
    }
    $('#pl-sum').textContent = sum;
  }
  function pad2(v) { return (v < 10 ? '0' : '') + v; }
  function icsTime(o, m) {
    /* Brisbane is UTC+10 all year */
    var t = new Date(Date.UTC(o.y, o.m, o.d, Math.floor(m / 60) - 10, m % 60));
    return t.getUTCFullYear() + pad2(t.getUTCMonth() + 1) + pad2(t.getUTCDate()) + 'T' + pad2(t.getUTCHours()) + pad2(t.getUTCMinutes()) + '00Z';
  }
  function fold(line) {
    var outp = [], s = line;
    while (s.length > 73) { outp.push(s.slice(0, 73)); s = ' ' + s.slice(73); }
    outp.push(s); return outp.join('\r\n');
  }
  function icsText(t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  function buildICS() {
    var rows = plan(), now = new Date(), stamp = now.getUTCFullYear() + pad2(now.getUTCMonth() + 1) + pad2(now.getUTCDate()) + 'T' + pad2(now.getUTCHours()) + pad2(now.getUTCMinutes()) + '00Z';
    var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Datum Residential demo//Saturday planner//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Open homes (demo)'];
    rows.forEach(function (r) {
      var h = r.h, a = D.agents[h.agent];
      var note = 'Demo calendar file from a made-up agency site. This home does not exist.';
      if (r.leg && r.leg.kind !== 'ok') note += ' ' + (r.leg.kind === 'clash' ? 'Clashes with ' + r.leg.from.street + '.' : 'Tight drive from ' + r.leg.from.street + '.');
      L.push('BEGIN:VEVENT', 'UID:' + h.id + '-' + SAT.y + pad2(SAT.m + 1) + pad2(SAT.d) + '@datum-residential.example', 'DTSTAMP:' + stamp,
        'DTSTART:' + icsTime(SAT, r.s), 'DTEND:' + icsTime(SAT, r.e),
        fold('SUMMARY:' + icsText('Open home: ' + h.street + ', ' + h.suburb)),
        fold('LOCATION:' + icsText(h.street + ', ' + h.suburb + ' QLD ' + D.suburbs[h.suburb] + ' (made-up address)')),
        fold('DESCRIPTION:' + icsText(note + ' Agent: ' + a.name + '.')), 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.join('\r\n') + '\r\n';
  }
  function downloadICS() {
    var blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'open-homes-' + SAT.y + '-' + pad2(SAT.m + 1) + '-' + pad2(SAT.d) + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    $('#pl-status').textContent = 'Calendar file downloaded with ' + plan().length + (plan().length === 1 ? ' open home.' : ' open homes.');
  }

  /* ---------- Appraisal form ---------- */
  function initForm() {
    var form = $('#appraisal'), steps = $$('.step', form), cur = 0;
    var summary = $('#err-summary'), list = $('#err-list');
    var progress = $$('#steps li');
    var none = $('#ch-none');
    $$('input[name="changes"]', form).forEach(function (c) {
      c.addEventListener('change', function () {
        if (c === none && c.checked) $$('input[name="changes"]', form).forEach(function (o) { if (o !== none) o.checked = false; });
        if (c !== none && c.checked) none.checked = false;
      });
    });
    var leaseWrap = $('#lease-wrap');
    $$('input[name="tenant"]', form).forEach(function (r) { r.addEventListener('change', function () { leaseWrap.hidden = !$('#ten-yes').checked; }); });
    var note = $('#f-note'), cnt = $('#note-count');
    note.addEventListener('input', function () { cnt.textContent = note.value.length + ' of 400 characters'; });

    function show(i, focusHead) {
      cur = i;
      steps.forEach(function (s, k) { s.hidden = k !== i; });
      progress.forEach(function (li, k) {
        li.classList.toggle('is-done', k < i);
        if (k === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      $('#f-back').hidden = i === 0;
      $('#f-next').textContent = i === steps.length - 1 ? 'Send request' : 'Continue';
      $('#step-of').textContent = 'Step ' + (i + 1) + ' of ' + steps.length;
      if (focusHead) $('h3', steps[i]).focus();
    }
    function setErr(field, msg) {
      var el = typeof field === 'string' ? $('#' + field) : field;
      var box = el.closest('.field, fieldset');
      var p = $('#' + el.id + '-err');
      p.textContent = msg; p.hidden = !msg;
      var targets = el.tagName === 'FIELDSET' ? $$('input', el) : [el];
      targets.forEach(function (t) { if (msg) t.setAttribute('aria-invalid', 'true'); else t.removeAttribute('aria-invalid'); });
      box.classList.toggle('has-err', !!msg);
    }
    var val = function (id) { return $('#' + id).value.trim(); };
    function check(i) {
      var errs = [];
      var add = function (id, msg, focusId) { errs.push({ id: id, msg: msg, focus: focusId || id }); };
      if (i === 0) {
        var st = val('f-street');
        if (!st) add('f-street', 'Enter the street address.');
        else if (!/\d/.test(st)) add('f-street', 'Include the street number, like 12 Example Street.');
        if (!val('f-suburb')) add('f-suburb', 'Enter the suburb.');
        var pc = val('f-postcode');
        if (!pc) add('f-postcode', 'Enter the postcode.');
        else if (!/^4\d{3}$/.test(pc)) add('f-postcode', 'Queensland postcodes have 4 digits and start with 4, like 4064.');
        if (!val('f-type')) add('f-type', 'Choose the type of home.');
        if (!val('f-beds')) add('f-beds', 'Choose the number of bedrooms.');
        if (!$('input[name="owner"]:checked', form)) add('fs-owner', 'Choose whether you own the home.', 'o-yes');
        ['f-street', 'f-suburb', 'f-postcode', 'f-type', 'f-beds', 'fs-owner'].forEach(function (id) { setErr(id, ''); });
      }
      if (i === 1) {
        setErr('fs-changes', '');
        if (!$$('input[name="changes"]:checked', form).length) add('fs-changes', 'Tick at least one, or tick Nothing major.', 'ch-kitchen');
      }
      if (i === 2) {
        setErr('fs-timing', ''); setErr('fs-tenant', '');
        if (!$('input[name="timing"]:checked', form)) add('fs-timing', 'Choose when you might sell.', 't-3');
        if (!$('input[name="tenant"]:checked', form)) add('fs-tenant', 'Choose whether the home is tenanted.', 'ten-no');
      }
      if (i === 3) {
        ['f-name', 'f-mobile', 'f-email'].forEach(function (id) { setErr(id, ''); });
        if (!val('f-name')) add('f-name', 'Enter your name.');
        var mob = val('f-mobile').replace(/[\s()-]/g, '').replace(/^\+61/, '0');
        if (!mob) add('f-mobile', 'Enter your mobile number.');
        else if (!/^04\d{8}$/.test(mob)) add('f-mobile', 'Enter an Australian mobile number, 10 digits starting with 04, like 0491 570 156.');
        var em = val('f-email'), wantsEmail = $('#c-email').checked;
        if (!em && wantsEmail) add('f-email', 'Enter your email, or choose call or text.');
        else if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) add('f-email', 'Enter an email address like name@example.com.');
      }
      errs.forEach(function (e) { setErr(e.id, e.msg); });
      if (errs.length) {
        list.innerHTML = errs.map(function (e) { return '<li><a href="#' + e.focus + '">' + esc(e.msg) + '</a></li>'; }).join('');
        $('#err-title').textContent = errs.length === 1 ? 'Check 1 thing before you continue' : 'Check ' + errs.length + ' things before you continue';
        summary.hidden = false; summary.focus();
      } else summary.hidden = true;
      return errs.length === 0;
    }
    list.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      e.preventDefault();
      var t = $(a.getAttribute('href')); if (t) { t.focus(); t.scrollIntoView({ block: 'center' }); }
    });
    $('#f-back').addEventListener('click', function () { summary.hidden = true; show(cur - 1, true); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!check(cur)) return;
      if (cur < steps.length - 1) { show(cur + 1, true); return; }
      /* demo: nothing is sent. On a live build this posts to a GoHighLevel form (DESIGN.md section 6). */
      var changes = $$('input[name="changes"]:checked', form).map(function (c) { return $('label[for="' + c.id + '"]').textContent; });
      var t = $('input[name="timing"]:checked', form), how = $('input[name="how"]:checked', form);
      var lab = function (el) { return $('label[for="' + el.id + '"]').textContent; };
      var ten = $('#ten-yes').checked ? 'Yes' + (val('f-lease') ? ', lease ends ' + val('f-lease') : ', lease end not given') : 'No';
      $('#ok-name').textContent = val('f-name').split(/\s+/)[0];
      $('#ok-sum').innerHTML =
        '<div><dt>Home</dt><dd>' + esc(val('f-street') + ', ' + val('f-suburb') + ' ' + val('f-postcode')) + '</dd></div>' +
        '<div><dt>Type and bedrooms</dt><dd>' + esc(val('f-type') + ', ' + val('f-beds') + (val('f-beds') === '1' ? ' bedroom' : ' bedrooms')) + '</dd></div>' +
        '<div><dt>Owner</dt><dd>' + esc(lab($('input[name="owner"]:checked', form))) + '</dd></div>' +
        '<div><dt>What has changed</dt><dd>' + esc(changes.join(', ')) + '</dd></div>' +
        '<div><dt>When you might sell</dt><dd>' + esc(lab(t)) + '</dd></div>' +
        '<div><dt>Tenanted</dt><dd>' + esc(ten) + '</dd></div>' +
        '<div><dt>Best way to reach you</dt><dd>' + esc($('label[for="' + how.id + '"]').textContent) + '</dd></div>';
      form.hidden = true; $('#steps').hidden = true; $('#step-of').hidden = true;
      var ok = $('#f-ok'); ok.hidden = false; $('h3', ok).focus();
    });
    $('#f-again').addEventListener('click', function () {
      form.reset(); cnt.textContent = '0 of 400 characters'; leaseWrap.hidden = true;
      $$('[aria-invalid]', form).forEach(function (x) { x.removeAttribute('aria-invalid'); });
      $$('.err', form).forEach(function (x) { x.hidden = true; });
      $$('.has-err', form).forEach(function (x) { x.classList.remove('has-err'); });
      summary.hidden = true; $('#f-ok').hidden = true; form.hidden = false; $('#steps').hidden = false; $('#step-of').hidden = false;
      show(0, true);
    });
    show(0, false);
  }

  /* ---------- Office ---------- */
  function fillOffice() {
    $('#agents').innerHTML = Object.keys(D.agents).map(function (k) {
      var a = D.agents[k];
      return '<tr><th scope="row">' + esc(a.name) + '</th><td>' + esc(a.area) + '</td><td><a href="tel:' + a.mobile.replace(/\s/g, '') + '">' + a.mobile + '</a></td><td><a href="mailto:' + a.email + '">' + a.email + '</a></td></tr>';
    }).join('');
  }

  fillFacts(); initFilters(); applyFilters(); initDialog(); initPlanner(); initForm(); fillOffice();
  document.documentElement.classList.add('js');
})();
