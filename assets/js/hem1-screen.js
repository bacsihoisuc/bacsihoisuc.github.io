/* Bác sĩ Hồi sức — màn hình HemoSphere HEM1 bấm được (mô phỏng đào tạo).
   Vẽ lại theo HDSD HEM1 v7.7. Không phải phần mềm của hãng, không dùng cho bệnh nhân.
   Engine: trạng thái S + mô hình sinh lý M -> render() vẽ lại toàn bộ SVG 1024x768.
   Mọi vùng bấm có data-a (hành động) và data-g (đối số). */
(function () {
  "use strict";
  var W = 1024, H = 768, NAV = 76;
  var CX0 = 80, CX1 = 798, CY0 = 60, CY1 = 764, TX = 806, TW = 212;
  var GREEN = "#54c45e", YEL = "#f2d21b", RED = "#e0262d", WHITE = "#ffffff", GRAY = "#8a8f96",
      BLUE = "#2a7fff", PURPLE = "#9b59b6", INK = "#e9eef1", DIM = "#c9ced4", LINE = "#55585e";
  var FF = 'font-family="Arial, Helvetica, sans-serif"';
  // điểm mở rộng cho hem1-tools.js
  var EXT = { params: [], init: [], step: [], sample: [], tick: [], status: [], tileExtra: [], info: [], screens: {}, pops: {}, menuTabs: {}, tools: {}, toolEnabled: null, views: {}, navCo: null, keys: [] };

  /* ---------------- tiện ích vẽ ---------------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f1(n) { return Math.round(n * 10) / 10; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (o.s || 14) + '"' +
      (o.a ? ' text-anchor="' + o.a + '"' : "") + (o.w ? ' font-weight="' + o.w + '"' : "") +
      ' fill="' + (o.c || WHITE) + '" ' + FF + (o.cls ? ' class="' + o.cls + '"' : "") + (o.st ? ' style="' + o.st + '"' : "") +
      ">" + (o.raw ? s : esc(s)) + "</text>";
  }
  function hit(a, g, x, y, w, h, extra) {
    return '<rect data-a="' + a + '"' + (g != null ? ' data-g="' + esc(g) + '"' : "") + ' x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) +
      '" fill="transparent" class="hz"' + (extra || "") + "/>";
  }
  // nút chữ nhật: kind gray | blue | sel | dis | red | green | dark
  function btn(x, y, w, h, label, a, g, kind, o) {
    o = o || {};
    kind = kind || "gray";
    var fill = { gray: "url(#gBtn)", blue: "#4c6a8a", sel: "url(#gSel)", dis: "#4a4c51", red: "#e2343f", green: "#2e9b3e", dark: "#2b2d31" }[kind];
    var tc = { gray: "#17191c", blue: WHITE, sel: "#0d2236", dis: "#8d9096", red: WHITE, green: WHITE, dark: INK }[kind];
    var s = '<g' + (a && kind !== "dis" ? ' data-a="' + a + '"' + (g != null ? ' data-g="' + esc(g) + '"' : "") + ' class="hb"' : "") + ">";
    s += '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + (o.rx == null ? 5 : o.rx) + '" fill="' + fill + '"' +
      (kind === "sel" ? ' stroke="#7fc4ff" stroke-width="2"' : ' stroke="#1d1f22" stroke-width="1"') + "/>";
    if (label) {
      var lines = String(label).split("\n");
      var fs = o.s || 15;
      var y0 = y + h / 2 - (lines.length - 1) * fs * 0.6 + fs * 0.35;
      for (var i = 0; i < lines.length; i++) s += txt(x + w / 2, y0 + i * fs * 1.2, lines[i], { s: fs, a: "middle", w: o.w || 700, c: o.c || tc, raw: o.raw });
    }
    return s + "</g>";
  }
  function iconBtn(x, y, kind, a, g, r) {
    r = r || 22;
    var s = '<g data-a="' + a + '"' + (g != null ? ' data-g="' + esc(g) + '"' : "") + ' class="hb">';
    if (kind === "enter") {
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#2fae3c" stroke="#bfe9c4" stroke-width="2"/>' +
        '<path d="M' + (x + r * 0.4) + " " + (y - r * 0.45) + " v" + r * 0.55 + " h" + -r * 0.85 + '" stroke="#fff" stroke-width="3.2" fill="none"/>' +
        '<path d="M' + (x - r * 0.6) + " " + (y + r * 0.1) + " l" + r * 0.3 + " " + -r * 0.28 + " v" + r * 0.56 + ' Z" fill="#fff"/>';
    } else if (kind === "cancel") {
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#d9262f" stroke="#f5b7ba" stroke-width="2"/>' +
        '<path d="M' + (x - r * 0.38) + " " + (y - r * 0.38) + " L" + (x + r * 0.38) + " " + (y + r * 0.38) + " M" + (x + r * 0.38) + " " + (y - r * 0.38) + " L" + (x - r * 0.38) + " " + (y + r * 0.38) + '" stroke="#fff" stroke-width="3.6"/>';
    } else if (kind === "return") {
      s += '<rect x="' + (x - 22) + '" y="' + (y - 15) + '" width="44" height="30" rx="7" fill="url(#gBtn)" stroke="#1d1f22"/>' +
        '<path d="M' + (x + 12) + " " + y + " H" + (x - 9) + " M" + (x - 2) + " " + (y - 7) + " L" + (x - 10) + " " + y + " L" + (x - 2) + " " + (y + 7) + '" stroke="#26292d" stroke-width="3.4" fill="none"/>';
    } else if (kind === "close") {
      s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#d6d8db" stroke="#6b6f75" stroke-width="2"/>' +
        '<path d="M' + (x - r * 0.4) + " " + (y - r * 0.4) + " L" + (x + r * 0.4) + " " + (y + r * 0.4) + " M" + (x + r * 0.4) + " " + (y - r * 0.4) + " L" + (x - r * 0.4) + " " + (y + r * 0.4) + '" stroke="#4a4e54" stroke-width="4"/>';
    }
    return s + "</g>";
  }
  function panel(x, y, w, h, o) {
    o = o || {};
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx || 6) + '" fill="' + (o.fill || "url(#gPanel)") + '" stroke="' + (o.stroke || "#6d7178") + '" stroke-width="' + (o.sw || 1.5) + '"/>';
  }
  function checkbox(x, y, on, a, g, label) {
    return '<g data-a="' + a + '"' + (g != null ? ' data-g="' + g + '"' : "") + ' class="hb"><rect x="' + x + '" y="' + y + '" width="26" height="26" rx="4" fill="url(#gBtn)" stroke="#1d1f22"/>' +
      (on ? '<path d="M' + (x + 5) + " " + (y + 13) + " l6 7 l11 -14" + '" stroke="#17191c" stroke-width="3.4" fill="none"/>' : "") +
      (label ? txt(x + 36, y + 19, label, { s: 15, w: 700 }) : "") + "</g>";
  }
  function toggleSw(x, y, on, a, g, onLabel, offLabel) {
    return '<g data-a="' + a + '"' + (g != null ? ' data-g="' + g + '"' : "") + ' class="hb"><rect x="' + x + '" y="' + y + '" width="92" height="32" rx="6" fill="' + (on ? "#2f9a3d" : "#202124") + '" stroke="#5b5e64"/>' +
      '<rect x="' + (on ? x + 52 : x + 4) + '" y="' + (y + 3) + '" width="36" height="26" rx="5" fill="url(#gBtn)"/>' +
      txt(on ? x + 26 : x + 66, y + 21, on ? (onLabel || "On") : (offLabel || "OFF"), { s: 13, a: "middle", w: 700 }) + "</g>";
  }

  /* ---------------- thông số ---------------- */
  // lab: [chữ chính, chỉ số dưới], u: đơn vị, d: số lẻ, sc: thang trend mặc định, al: [đỏ dưới, đích dưới, đích trên, đỏ trên] (Bảng D-2, D-4), st: bước chỉnh
  var P = {
    CO: { lab: ["CO"], u: "L/min", d: 1, cat: "FLOW", sc: [0, 12], al: [1.8, 3.6, 7.2, 10.9], st: 0.1, rng: [1, 20] },
    CI: { lab: ["CI"], u: "L/min/m²", d: 1, cat: "FLOW", sc: [0, 12], al: [1.0, 2.0, 4.0, 6.0], st: 0.1, rng: [0, 20] },
    SV: { lab: ["SV"], u: "mL/b", d: 0, cat: "FLOW", sc: [0, 160], al: [36, 54, 91, 127], st: 1, rng: [0, 300] },
    SVI: { lab: ["SVI"], u: "mL/b/m²", d: 0, cat: "FLOW", sc: [0, 80], al: [20, 30, 50, 70], st: 1, rng: [0, 200] },
    SVV: { lab: ["SVV"], u: "%", d: 0, cat: "FLOW", sc: [0, 50], al: [0, 0, 13, 20], st: 1, rng: [0, 99] },
    SVR: { lab: ["SVR"], u: "dyne-s/cm⁵", d: 0, cat: "RESISTANCE", sc: [500, 1500], al: [552, 1088, 1320, 1657], st: 10, rng: [0, 5000] },
    SVRI: { lab: ["SVRI"], u: "dyne-s-m²/cm⁵", d: 0, cat: "RESISTANCE", sc: [500, 3000], al: [1000, 1970, 2390, 3000], st: 10, rng: [0, 9950] },
    EDV: { lab: ["EDV"], u: "mL", d: 0, cat: "RV FUNCTION", sc: [0, 800], al: [72, 109, 181, 362], st: 1, rng: [0, 800] },
    EDVI: { lab: ["EDVI"], u: "mL/m²", d: 0, cat: "RV FUNCTION", sc: [0, 400], al: [40, 60, 100, 200], st: 1, rng: [0, 400] },
    RVEF: { lab: ["RVEF"], u: "%", d: 0, cat: "RV FUNCTION", sc: [0, 100], al: [20, 40, 60, 60], st: 1, rng: [0, 100] },
    HPI: { lab: ["HPI"], u: "/100", d: 0, cat: "ACUMEN", sc: [0, 100], al: [0, null, null, 85], st: 0, rng: [0, 100], noTarget: true, fixed: true },
    Ea: { lab: ["Ea", "dyn"], u: "", d: 1, cat: "ACUMEN", sc: [0.2, 1.5], al: null, st: 0, rng: [0, 3], noAlarm: true },
    dPdt: { lab: ["dP/dt"], u: "mmHg/sec", d: 0, cat: "ACUMEN", sc: [0, 2000], al: [380, 480, 1300, 1800], st: 10, rng: [0, 3000] },
    SYSART: { lab: ["SYS", "ART"], u: "mmHg", d: 0, cat: "PRESSURE", sc: [80, 160], al: [90, 100, 130, 150], st: 1, rng: [10, 300] },
    DIAART: { lab: ["DIA", "ART"], u: "mmHg", d: 0, cat: "PRESSURE", sc: [50, 110], al: [60, 70, 90, 100], st: 1, rng: [10, 300] },
    MAP: { lab: ["MAP"], u: "mmHg", d: 0, cat: "PRESSURE", sc: [50, 130], al: [60, 70, 100, 120], st: 1, rng: [10, 300] },
    SYSPAP: { lab: ["SYS", "PAP"], u: "mmHg", d: 0, cat: "PRESSURE", sc: [0, 55], al: [10, 14, 23, 34], st: 1, rng: [0, 99] },
    DIAPAP: { lab: ["DIA", "PAP"], u: "mmHg", d: 0, cat: "PRESSURE", sc: [0, 35], al: [0, 4, 13, 16], st: 1, rng: [0, 99] },
    MPAP: { lab: ["MPAP"], u: "mmHg", d: 0, cat: "PRESSURE", sc: [0, 45], al: [5, 9, 18, 25], st: 1, rng: [0, 99] },
    PR: { lab: ["PR"], u: "bpm", d: 0, cat: "PRESSURE", sc: [40, 130], al: [60, 70, 100, 120], st: 1, rng: [0, 220] },
    CVP: { lab: ["CVP"], u: "mmHg", d: 0, cat: "PRESSURE", sc: [0, 20], al: [2, 2, 8, 10], st: 1, rng: [0, 50] },
    PPV: { lab: ["PPV"], u: "%", d: 0, cat: "PRESSURE", sc: [0, 50], al: [0, 0, 13, 20], st: 1, rng: [0, 99] },
    ScvO2: { lab: ["ScvO", "2"], u: "%", d: 0, cat: "OXIMETRY", sc: [0, 99], al: [50, 65, 75, 85], st: 1, rng: [0, 99] },
    SvO2: { lab: ["SvO", "2"], u: "%", d: 0, cat: "OXIMETRY", sc: [0, 99], al: [50, 65, 75, 85], st: 1, rng: [0, 99] }
  };
  var MODES = {
    mini: { name: "Minimally-Invasive", tag: "Acumen IQ sensor", params: ["CO", "CI", "SV", "SVI", "SVV", "SVR", "SVRI", "HPI", "Ea", "dPdt", "SYSART", "DIAART", "MAP", "PR", "CVP", "PPV", "ScvO2"],
      keys: ["CO", "SVR", "MAP", "SVV"], gauges: ["ScvO2", "SYSART", "SVRI", "SV"], hpi: true },
    noninv: { name: "Non-Invasive", tag: "Acumen IQ cuff", params: ["CO", "CI", "SV", "SVI", "SVV", "SVR", "SVRI", "HPI", "Ea", "dPdt", "SYSART", "DIAART", "MAP", "PR", "CVP", "PPV"],
      keys: ["CO", "SV", "MAP", "SVV"], gauges: ["PR", "SYSART", "SVR", "PPV"], hpi: true },
    inv: { name: "Invasive", tag: "Swan-Ganz", params: ["CO", "CI", "SV", "SVI", "SVR", "SVRI", "EDV", "EDVI", "RVEF", "SYSART", "DIAART", "MAP", "SYSPAP", "DIAPAP", "MPAP", "PR", "CVP", "SvO2"],
      keys: ["CO", "SvO2", "RVEF", "MAP"], gauges: ["SV", "EDV", "SVR", "MPAP"], hpi: false }
  };
  var IDX = { CO: "CI", SV: "SVI", SVR: "SVRI", EDV: "EDVI" };
  var CATS = ["FLOW", "RESISTANCE", "RV FUNCTION", "ACUMEN", "PRESSURE", "OXIMETRY"];
  var VIEWS = [
    ["main", "Main"], ["trend", "Graphical\nTrend"], ["tabular", "Tabular\nTrend"], ["split", "Graphical /\nTabular Split"],
    ["physio", "Physiology"], ["cockpit", "Cockpit"], ["relation", "Physio\nRelationship"], ["goal", "Goal\nPositioning"]
  ];
  var FVIEWS = [["fmain", "Focused\nMain"], ["fgraph", "Focused\nGraphical Trend"], ["fchart", "Focused\nCharting"]];

  /* ---------------- trạng thái ---------------- */
  var S, M;
  function freshAlarms() {
    var a = {};
    Object.keys(P).forEach(function (k) {
      var p = P[k];
      if (!p.al) return;
      a[k] = { v: p.al.slice(), target: !p.noTarget, audible: true };
    });
    return a;
  }
  function freshScales() { var s = {}; Object.keys(P).forEach(function (k) { s[k] = P[k].sc.slice(); }); return s; }
  function reset(keepScenario) {
    var sc = keepScenario && M ? M.sc : "stable";
    S = {
      mode: "mini", view: "main", keys: MODES.mini.keys.slice(), gauges: MODES.mini.gauges.slice(), nKeys: 4,
      screen: null, pop: null, kp: null, al: freshAlarms(), scales: freshScales(), tmin: 30, tabInc: 5, tabOff: 0,
      avg: 20, indexed: false, wave: false, silence: 0, lock: 0, bright: 4, vol: 3, events: [], alarmLog: [],
      zero: { p1: "ART", p2: null, at: -1800, at2: null, busy: 0, busy2: 0, tx: false, txAt: null }, cvp: 5, coRun: true,
      patient: { id: "Unknown ID", age: 65, sex: "Male", h: 170, w: 70 },
      hpiSet: { always: true, smart: true, thr: 15, intv: 10, pre: "SVV", con: "dP/dt" },
      hpiAlert: { cnt: 0, ack: false }, gdt: null, gdtRecents: [], frt: { tab: "new", type: "plr", par: "SV", dur: 120, ph: "setup", hist: [] },
      dvc: null, goalInt: 5, msgI: 0, explain: false, flash: 0, hpiView: "rel", miniTrends: false
    };
    M = { t: 0, base: Date.now(), sc: sc, scStart: 0, x: { pr: 78, svr: 1120, d: 0.15, c: 1 }, mod: { svr: 0, d: 0, c: 0, pr: 0 }, plrUntil: -1e9, hist: [], acc: 0, cur: null, rng: 12345 };
    EXT.init.forEach(function (f) { f(S, M); });
    prefill();
  }

  /* ---------------- mô hình sinh lý ---------------- */
  function rnd() { M.rng = (M.rng * 1103515245 + 12345) % 2147483648; return M.rng / 2147483648; }
  function nz(a) { var k = S.avg === 5 ? 2 : S.avg === 300 ? 0.4 : 1; return (rnd() * 2 - 1) * a * k; }
  function bsa() { return 0.007184 * Math.pow(S.patient.h, 0.725) * Math.pow(S.patient.w, 0.425); }
  var SCEN = {
    stable: { name: "Ổn định", tg: function () { return { pr: 78, svr: 1120, d: 0.15, c: 1 }; } },
    hypo: { name: "Giãn mạch, tụt huyết áp (HPI tăng dần)", tg: function (el) { var k = clamp(el / 1500, 0, 1); return { pr: 78 + 20 * k, svr: 1120 - 580 * k, d: 0.22, c: 1 }; } },
    hypovol: { name: "Thiếu dịch (SV giảm, SVV tăng)", tg: function (el) { var k = clamp(el / 1200, 0, 1); return { pr: 78 + 30 * k, svr: 1120 + 180 * k, d: 0.15 + 0.7 * k, c: 1 }; } },
    lowcon: { name: "Giảm co bóp cơ tim", tg: function (el) { var k = clamp(el / 1200, 0, 1); return { pr: 78 + 16 * k, svr: 1120 + 330 * k, d: 0.1, c: 1 - 0.52 * k }; } }
  };
  function step20() {
    var el = M.t - M.scStart, tg = SCEN[M.sc].tg(el), x = M.x, md = M.mod;
    function ap(k, v, tau) { x[k] += (v - x[k]) * (1 - Math.exp(-20 / tau)); }
    ap("pr", tg.pr + md.pr, 140); ap("svr", Math.max(380, tg.svr + md.svr), 200); ap("d", clamp(tg.d + md.d, 0, 1), 150); ap("c", clamp(tg.c + md.c, 0.3, 1.6), 220);
    var dEff = Math.max(0, x.d - (M.t < M.plrUntil ? 0.38 : 0));
    var v = {};
    v.PR = x.pr + nz(1.5);
    v.SV = 80 * x.c * (1 - 0.6 * dEff) * (1 + nz(0.025));
    v.SVV = 6 + 20 * Math.pow(dEff, 1.2) + nz(0.8);
    v.PPV = v.SVV * 1.12 + nz(0.8);
    v.CVP = S.zero.p2 === "CVP" ? clamp(9 - 7 * x.d + nz(0.6), 1, 20) : S.cvp;
    v.CO = v.SV * v.PR / 1000;
    var svr = x.svr * (1 + nz(0.02));
    v.MAP = v.CO * svr / 80 + v.CVP;
    v.SVR = 80 * (v.MAP - v.CVP) / v.CO;
    var pp = v.SV * 0.72;
    v.DIAART = v.MAP - pp / 3; v.SYSART = v.DIAART + pp;
    v.dPdt = 960 * x.c * Math.sqrt(v.MAP / 85) * (1 + nz(0.03));
    v.Ea = clamp(v.PPV / Math.max(1, v.SVV), 0.2, 2.5);
    v.ScvO2 = clamp(72 + (v.CO - 5.5) * 4 + nz(0.8), 35, 92);
    v.SvO2 = v.ScvO2 - 3;
    v.RVEF = clamp(38 * x.c + nz(1), 10, 70); v.EDV = v.SV / (v.RVEF / 100);
    v.MPAP = 18 + nz(1); v.SYSPAP = v.MPAP + 11; v.DIAPAP = v.MPAP - 6;
    var b = bsa();
    v.CI = v.CO / b; v.SVI = v.SV / b; v.SVRI = v.SVR * b; v.EDVI = v.EDV / b;
    var hl = M.hist.length;
    function mapAvg(i0) { var s = 0, n = 0; for (var i = i0; i > i0 - 3 && i >= 0; i--) { s += M.hist[i].v.MAP; n++; } return n ? s / n : v.MAP; }
    var now3 = hl >= 2 ? (v.MAP + M.hist[hl - 1].v.MAP + M.hist[hl - 2].v.MAP) / 3 : v.MAP;
    var back = hl >= 16 ? mapAvg(hl - 15) : now3;
    var k = 0.32 * (75 - now3) - 0.28 * (now3 - back) + 0.05 * (v.SVV - 12);
    var hraw = 100 / (1 + Math.exp(-k)), hprev = hl ? M.hist[hl - 1].v.HPI : hraw;
    v.HPI = clamp(Math.round(hprev == null ? hraw : 0.4 * hprev + 0.6 * hraw), 1, 100);
    var coWait = S.mode === "inv" && S.coRun && M.t - (S.coStart || -9999) < 360;
    if (S.mode === "inv" && (!S.coRun || coWait)) { ["CO", "CI", "SV", "SVI", "SVR", "SVRI", "EDV", "EDVI", "RVEF"].forEach(function (q) { v[q] = null; }); }
    if (S.nonPuls || (S.mode === "noninv" && S.csStop)) { ["CO", "CI", "SV", "SVI", "SVR", "SVRI", "SVV", "PPV", "EDV", "EDVI", "RVEF", "HPI", "Ea", "dPdt"].forEach(function (q) { v[q] = null; }); }
    if (S.mode === "noninv" && S.csStop) { ["SYSART", "DIAART", "MAP", "PR"].forEach(function (q) { v[q] = null; }); }
    EXT.step.forEach(function (f) { f(v, x, b); });
    return v;
  }
  function prefill() {
    M.t = -9000; M.scStart = -9000;
    var sc = M.sc; M.sc = "stable";
    while (M.t < 0) { M.t += 20; var v = step20(); M.hist.push({ t: M.t, v: v }); }
    M.sc = sc; M.scStart = 0; M.cur = M.hist[M.hist.length - 1].v;
  }
  function advance(sec) {
    M.acc += sec;
    var changed = false;
    while (M.acc >= 20) {
      M.acc -= 20; M.t += 20;
      var v = step20(); M.hist.push({ t: M.t, v: v }); if (M.hist.length > 1200) M.hist.shift();
      M.cur = v; changed = true; onSample();
    }
    return changed;
  }
  function val(p) { return M.cur ? M.cur[p] : null; }
  function valAgo(p, sec) { var n = Math.round(sec / 20); var h = M.hist[M.hist.length - 1 - n]; return h ? h.v[p] : null; }
  function simNow() { return M.base + (M.t + M.acc) * 1000; }

  /* ---------------- trạng thái thông số ---------------- */
  function status(p, v) {
    if (v == null) v = val(p);
    if (v == null) return "na";
    var a = S.al[p];
    if (!a) return "none";
    var L = a.v;
    if (p === "HPI") return v > L[3] ? "alarm" : "none";
    if (v < L[0] || v > L[3]) return "alarm";
    if (!a.target) return "none";
    if (v < L[1] || v > L[2]) return "warn";
    return "ok";
  }
  function scol(st) { return st === "alarm" ? RED : st === "warn" ? YEL : st === "ok" ? GREEN : st === "na" ? GRAY : WHITE; }
  function fmt(p, v) {
    if (v == null) return "--";
    var d = P[p].d;
    if (p === "HPI") return String(Math.round(v));
    return d ? v.toFixed(d) : String(Math.round(v));
  }
  function labSvg(p, size) {
    var l = P[p].lab;
    return esc(l[0]) + (l[1] ? '<tspan font-size="' + Math.round(size * 0.62) + '" dy="' + Math.round(size * 0.22) + '">' + esc(l[1]) + "</tspan>" : "");
  }
  function labTxt(p) { var l = P[p].lab; return l[1] && !/^\d$/.test(l[1]) && l[0] !== "Ea" ? l[0] + " " + l[1] : l.join(""); }
  function params() {
    var b = MODES[S.mode].params.slice();
    EXT.params.forEach(function (f) { b = f(b, S) || b; });
    return b;
  }
  function avail(p) { return params().indexOf(p) >= 0; }

  /* ---------------- thời gian ---------------- */
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function fDate(ms) { var d = new Date(ms); if (S && S.dfmt === "dmy") return pad(d.getDate()) + "." + pad(d.getMonth() + 1) + "." + d.getFullYear(); return pad(d.getMonth() + 1) + "/" + pad(d.getDate()) + "/" + String(d.getFullYear()).slice(2); }
  function fTime(ms, sec, up) {
    var d = new Date(ms), h = d.getHours(), ap = h >= 12 ? "pm" : "am";
    if (S && S.t24) return pad(h) + ":" + pad(d.getMinutes()) + (sec ? ":" + pad(d.getSeconds()) : "");
    h = h % 12 || 12;
    return h + ":" + pad(d.getMinutes()) + (sec ? ":" + pad(d.getSeconds()) : "") + " " + (up ? ap.toUpperCase() : ap);
  }
  function tAt(t) { return M.base + t * 1000; }
  function mmss(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + pad(s % 60); }

  /* ---------------- báo động ---------------- */
  function activeAlarms() {
    var out = [];
    var shown = params();
    shown.forEach(function (p) {
      if (!S.al[p] || p === "HPI") return;
      var v = val(p); if (v == null) return;
      var L = S.al[p].v;
      if (v < L[0]) out.push({ p: p, msg: "Alarm: " + labTxt(p) + " – below low limit " + fmt(p, L[0]), hi: p === "MAP" || p === "CO" || p === "CI" || p === "SV" || p === "SVI" || p === "ScvO2" || p === "SvO2" });
      else if (v > L[3]) out.push({ p: p, msg: "Alarm: " + labTxt(p) + " – above high limit " + fmt(p, L[3]), hi: false });
    });
    if (MODES[S.mode].hpi && val("HPI") > 85) out.unshift({ p: "HPI", msg: "Alert: HPI – Hypotension Prediction Index > 85", hi: true });
    return out;
  }
  function statusMsgs() {
    var m = activeAlarms().map(function (a) { return { c: a.hi ? "red" : "yellow", t: a.msg }; });
    if (S.zero.busy || S.zero.busy2) m.push({ c: "blue", t: "Zeroing – keep stopcock open to air" });
    if (S.mode === "inv" && !S.coRun) m.push({ c: "blue", t: "CO monitoring stopped – touch Start CO" });
    if (S.mode === "inv" && S.coRun && M.t - (S.coStart || -9999) < 360) m.push({ c: "blue", t: "Cardiac output calculation in progress" });
    if (S.nonPuls) m.push({ c: "yellow", t: "Non-Pulsatile Mode – CO monitoring paused" });
    if (S.mode === "noninv" && S.csStop) m.push({ c: "blue", t: "ClearSight monitoring stopped – touch start monitoring" });
    if (S.gdt && S.gdt.paused) m.push({ c: "blue", t: "GDT tracking paused" });
    if (S.frt.ph === "baseline" || S.frt.ph === "challenge" || S.frt.ph === "count5") m.push({ c: "blue", t: "Fluid Responsiveness Test in progress" });
    EXT.status.forEach(function (f) { f(m); });
    return m;
  }
  function onSample() {
    EXT.sample.forEach(function (f) { f(); });
    // HPI: > 85 hai lần cập nhật liên tiếp hoặc = 100 thì bật popup
    if (MODES[S.mode].hpi) {
      var h = val("HPI");
      if (h > 85) S.hpiAlert.cnt++; else { S.hpiAlert.cnt = 0; S.hpiAlert.ack = false; }
      if (!S.hpiAlert.ack && (S.hpiAlert.cnt >= 2 || h >= 100) && S.hpiSet.always && !S.pop && !S.lock) {
        S.pop = { k: "hpiAlert" }; S.hpiAlert.ack = true; logEv("HPI Alert", "event");
      }
    }
    activeAlarms().forEach(function (a) {
      var last = S.alarmLog[0];
      if (!last || last.t2 !== a.msg || M.t - last.tt > 300) S.alarmLog.unshift({ tt: M.t, t2: a.msg });
    });
    if (S.alarmLog.length > 60) S.alarmLog.length = 60;
    if (S.gdt && !S.gdt.paused) {
      S.gdt.total += 20;
      S.gdt.items.forEach(function (it) { if (it.val != null && inGdt(it, val(it.p))) it.tin += 20; });
    }
  }
  function logEv(t, kind) { S.events.unshift({ tt: M.t, t2: t, k: kind || "event" }); if (S.events.length > 80) S.events.length = 80; }

  /* ---------------- âm thanh ---------------- */
  var AC = null, lastBeep = 0;
  function beep() {
    if (!S.sound || !S.vol) return;
    var now = Date.now(); if (now - lastBeep < 2600) return; lastBeep = now;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var hi = activeAlarms().some(function (a) { return a.hi; });
      var n = hi ? 5 : 3;
      for (var i = 0; i < n; i++) {
        var o = AC.createOscillator(), g = AC.createGain();
        o.frequency.value = hi ? 880 : 660; g.gain.value = 0.04 * S.vol;
        o.connect(g); g.connect(AC.destination);
        var t0 = AC.currentTime + i * 0.2; o.start(t0); o.stop(t0 + 0.13);
      }
    } catch (e) { }
  }

  /* ---------------- DEFS ---------------- */
  var DEFS = '<defs>' +
    '<linearGradient id="gNav" x1="0" x2="1"><stop offset="0" stop-color="#3a3c41"/><stop offset="1" stop-color="#2a2c30"/></linearGradient>' +
    '<linearGradient id="gBtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f5f6"/><stop offset="1" stop-color="#b6bac0"/></linearGradient>' +
    '<linearGradient id="gSel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f3ff"/><stop offset="1" stop-color="#9fcbf0"/></linearGradient>' +
    '<linearGradient id="gPanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46484d"/><stop offset="1" stop-color="#303236"/></linearGradient>' +
    '<linearGradient id="gTab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5d63"/><stop offset="1" stop-color="#3a3c40"/></linearGradient>' +
    '<linearGradient id="gTag" x1="0" x2="1"><stop offset="0" stop-color="#0f6e6a"/><stop offset="0.07" stop-color="#0f6e6a"/><stop offset="0.07" stop-color="#232427"/></linearGradient>' +
    '<radialGradient id="gGlobe" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stop-color="#2b2e33"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient>' +
    '<pattern id="pPause" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#555"/><rect width="5" height="10" fill="#666"/></pattern>' +
    "</defs>";

  /* ---------------- thanh điều hướng ---------------- */
  function navIcon(k, cx, cy) {
    switch (k) {
      case "mode": return '<g transform="translate(' + (cx - 24) + "," + (cy - 18) + ')"><rect x="0" y="4" width="22" height="28" rx="4" fill="#d9b8a3"/><path d="M4 12 h14 M4 18 h14" stroke="#a07c68" stroke-width="2"/><path d="M26 6 q10 4 20 0 M26 14 q10 4 20 0 M26 22 q10 4 20 0" stroke="#e9eef1" stroke-width="2.4" fill="none"/></g>';
      case "zero": return '<g transform="translate(' + (cx - 22) + "," + (cy - 22) + ')"><path d="M4 2 V40 H44" stroke="#e9eef1" stroke-width="2.5" fill="none"/><path d="M6 34 C12 34 13 6 19 6 C25 6 24 24 30 24 C35 24 36 14 41 14" stroke="#ff6a3d" stroke-width="2.6" fill="none"/>' + txt(24, 34, "-0-", { s: 12, a: "middle", w: 700, c: INK }) + "</g>";
      case "gdt": return '<g transform="translate(' + (cx - 22) + "," + (cy - 22) + ')"><line x1="2" y1="42" x2="42" y2="2" stroke="#e9eef1" stroke-width="2"/><circle cx="15" cy="15" r="9" stroke="#e9eef1" stroke-width="2" fill="none"/><circle cx="15" cy="15" r="3" fill="' + (S.gdt ? BLUE : GREEN) + '"/><path d="M15 3 v5 M15 22 v5 M3 15 h5 M22 15 h5" stroke="#e9eef1" stroke-width="2"/><path d="M32 22 q-7 9 0 13 q7 -4 0 -13 Z" fill="#2a7fff"/></g>';
      case "interv": return '<g transform="translate(' + (cx - 22) + "," + (cy - 22) + ')"><path d="M5 30 A18 18 0 1 1 39 30" stroke="#e9eef1" stroke-width="2.6" fill="none"/><line x1="22" y1="26" x2="31" y2="12" stroke="#e9eef1" stroke-width="2.6"/><path d="M15 32 h14 l-7 10 Z" stroke="#e9eef1" stroke-width="2.2" fill="none"/></g>';
      case "wave": return '<g transform="translate(' + (cx - 24) + "," + (cy - 20) + ')"><path d="M2 36 C6 36 7 12 11 12 C15 12 15 28 19 28 C23 28 23 12 27 12 C31 12 32 30 36 30 C40 30 40 14 44 14" stroke="' + (S.wave ? "#ff6a3d" : "#e9eef1") + '" stroke-width="2.4" fill="none"/><path d="M24 0 v10' + (S.wave ? "" : " M19 5 h10") + '" stroke="#e9eef1" stroke-width="2.4"/>' + (S.wave ? '<path d="M19 5 h10" stroke="#e9eef1" stroke-width="2.4"/>' : "") + "</g>";
      case "co": case "cs":
        var run = k === "co" ? S.coRun : !S.csStop, el = M.t - (S.coStart || -9999), cd = "";
        if (k === "co" && run) cd = el < 360 ? mmss(360 - el) : mmss(60 - (el % 60));
        return '<g transform="translate(' + (cx - 22) + "," + (cy - 24) + ')"><circle cx="22" cy="20" r="18" fill="' + (run ? "#d9262f" : "#2fae3c") + '"/>' + (run ? '<rect x="15" y="13" width="14" height="14" fill="#fff"/>' : '<path d="M16 11 L30 20 L16 29 Z" fill="#fff"/>') + "</g>" + (cd ? txt(cx, cy + 30, cd, { s: 12, a: "middle", w: 700 }) : "");
      case "resume": return '<g transform="translate(' + (cx - 22) + "," + (cy - 24) + ')"><circle cx="22" cy="20" r="18" fill="#2fae3c"/><path d="M16 11 L30 20 L16 29 Z" fill="#fff"/></g>' + txt(cx, cy + 30, mmss(M.t - S.nonPuls.t0), { s: 12, a: "middle", w: 700, c: YEL });
      case "patient": return '<g transform="translate(' + (cx - 16) + "," + (cy - 20) + ')" fill="#e9eef1"><circle cx="16" cy="10" r="9"/><path d="M0 40 C0 24 32 24 32 40 Z"/></g>';
      case "home": return '<g transform="translate(' + (cx - 20) + "," + (cy - 20) + ')" fill="#e9eef1"><path d="M20 2 L40 20 H34 V38 H24 V27 H16 V38 H6 V20 H0 Z"/></g>';
      case "settings":
        var s = "";
        [[cx - 6, cy - 3, 17], [cx + 13, cy + 12, 10]].forEach(function (g) {
          var pts = [];
          for (var i = 0; i < 16; i++) { var an = i * Math.PI / 8, rr = i % 2 ? g[2] * 0.78 : g[2]; pts.push(f1(g[0] + rr * Math.cos(an)) + "," + f1(g[1] + rr * Math.sin(an))); }
          s += '<polygon points="' + pts.join(" ") + '" fill="#e9eef1"/><circle cx="' + g[0] + '" cy="' + g[1] + '" r="' + f1(g[2] * 0.38) + '" fill="#2f3135"/>';
        });
        return s;
      case "silence":
        var on = S.silence > M.t;
        return '<g transform="translate(' + (cx - 20) + "," + (cy - 24) + ')"><path d="M8 30 V18 A12 12 0 0 1 32 18 V30 L36 34 H4 Z" stroke="' + (on ? "#e9eef1" : "#e23b3b") + '" stroke-width="2.6" fill="' + (on ? "#e23b3b" : "none") + '"/><circle cx="20" cy="39" r="3.5" fill="#e23b3b"/><path d="M4 4 L36 40 M36 4 L4 40" stroke="' + (on ? "#e9eef1" : "#e23b3b") + '" stroke-width="2.6"/></g>' +
          (on ? txt(cx, cy + 30, mmss(S.silence - M.t), { s: 12, a: "middle", w: 700, c: WHITE }) : "");
    }
    return "";
  }
  function renderNav() {
    var s = '<rect x="0" y="0" width="' + NAV + '" height="' + H + '" fill="url(#gNav)"/>';
    var items = [["mode", 8], [S.mode === "inv" ? "co" : S.mode === "noninv" ? "cs" : null, 78], ["zero", 148], ["interv", 218], ["wave", 288], ["gdt", 358], ["patient", 428], [S.nonPuls ? "resume" : null, 490], ["home", 556], ["settings", 626], ["silence", 694]];
    items.forEach(function (it) {
      var y = it[1];
      s += '<line x1="6" y1="' + (y + 66) + '" x2="' + (NAV - 6) + '" y2="' + (y + 66) + '" stroke="#55585e"/>';
      if (!it[0]) return;
      var act = { mode: "nav.mode", co: "nav.co", cs: "nav.cs", resume: "nav.resume", zero: "nav.zero", interv: "nav.interv", wave: "nav.wave", gdt: "nav.gdt", patient: "nav.patient", home: "nav.home", settings: "nav.settings", silence: "nav.silence" }[it[0]];
      var active = (it[0] === "settings" && S.screen && S.screen.k === "menu") || (it[0] === "zero" && S.screen && S.screen.k === "zero") || (it[0] === "gdt" && S.screen && S.screen.k === "gdtmenu");
      if (active) s += '<rect x="4" y="' + (y + 2) + '" width="' + (NAV - 8) + '" height="62" rx="6" fill="#4d78a6" opacity="0.55"/>';
      var ic = (EXT.navIcon && EXT.navIcon(it[0], NAV / 2, y + 33)) || navIcon(it[0], NAV / 2, y + 33);
      s += '<g data-a="' + act + '" class="hb"><rect x="2" y="' + y + '" width="' + (NAV - 4) + '" height="66" fill="transparent"/>' + ic + "</g>";
    });
    return s;
  }

  /* ---------------- thanh thông tin + trạng thái ---------------- */
  function renderInfo() {
    var s = '<rect x="' + NAV + '" y="0" width="' + (W - NAV) + '" height="30" fill="#111214"/>';
    s += '<rect x="' + (NAV + 4) + '" y="3" width="300" height="24" fill="url(#gTag)"/>' + txt(NAV + 26, 20, MODES[S.mode].tag, { s: 15, w: 700 });
    s += txt(NAV + 330, 20, "HEM-SIM-0001", { s: 12, w: 700, c: DIM });
    var x0 = 650;
    // pin
    s += '<g transform="translate(' + x0 + ',6)"><rect x="0" y="2" width="30" height="15" rx="2" stroke="#54c45e" stroke-width="2" fill="none"/><rect x="30" y="6" width="3" height="7" fill="#54c45e"/><rect x="4" y="6" width="20" height="7" fill="#54c45e"/></g>';
    // chụp màn hình
    s += '<g data-a="info.snap" class="hb"><rect x="' + (x0 + 40) + '" y="0" width="34" height="30" fill="transparent"/><g transform="translate(' + (x0 + 46) + ',5)" stroke="#e9eef1" stroke-width="2" fill="none"><rect x="0" y="5" width="22" height="14" rx="2"/><circle cx="11" cy="12" r="4"/><rect x="6" y="2" width="8" height="3"/></g></g>';
    // độ sáng
    s += '<g data-a="info.bright" class="hb"><rect x="' + (x0 + 76) + '" y="0" width="30" height="30" fill="transparent"/><g transform="translate(' + (x0 + 91) + ',15)" stroke="#e9eef1" stroke-width="2"><circle r="5" fill="#e9eef1"/>';
    for (var i = 0; i < 8; i++) s += '<line x1="' + f1(8 * Math.cos(i * Math.PI / 4)) + '" y1="' + f1(8 * Math.sin(i * Math.PI / 4)) + '" x2="' + f1(11 * Math.cos(i * Math.PI / 4)) + '" y2="' + f1(11 * Math.sin(i * Math.PI / 4)) + '"/>';
    s += "</g></g>";
    // âm lượng
    s += '<g data-a="info.vol" class="hb"><rect x="' + (x0 + 108) + '" y="0" width="30" height="30" fill="transparent"/><g transform="translate(' + (x0 + 112) + ',6)" stroke="#e9eef1" stroke-width="2" fill="none"><path d="M2 6 h5 l6 -5 v18 l-6 -5 h-5 Z" fill="#e9eef1"/>' + (S.vol ? '<path d="M16 5 q4 5 0 10"/>' : '<path d="M16 4 l7 12 M23 4 l-7 12" stroke="#e23b3b"/>') + "</g></g>";
    // khóa
    var lk = S.lock > M.t || S.lock === -1;
    s += '<g data-a="info.lock" class="hb"><rect x="' + (x0 + 140) + '" y="0" width="28" height="30" fill="transparent"/><g transform="translate(' + (x0 + 146) + ',5)" stroke="' + (lk ? "#e23b3b" : "#e9eef1") + '" stroke-width="2" fill="none"><rect x="0" y="9" width="14" height="11" rx="1.5" fill="' + (lk ? "#e23b3b" : "#e9eef1") + '"/><path d="' + (lk ? "M3 9 V5 a4 4 0 0 1 8 0 V9" : "M3 9 V5 a5 5 0 0 1 10 -1") + '"/></g></g>';
    var now = simNow();
    s += txt(x0 + 206, 13, fDate(now), { s: 11, a: "middle", w: 700 }) + txt(x0 + 206, 26, fTime(now, true), { s: 11, a: "middle", w: 700 });
    // trợ giúp
    s += '<g data-a="info.help" class="hb"><rect x="' + (x0 + 252) + '" y="0" width="26" height="30" fill="transparent"/><g transform="translate(' + (x0 + 265) + ',15)"><circle r="9" stroke="#e9eef1" stroke-width="2" fill="none"/>' + txt(0, 5, "i", { s: 13, a: "middle", w: 700, c: INK }) + "</g></g>";
    // event review
    s += '<g data-a="info.events" class="hb"><rect x="' + (x0 + 280) + '" y="0" width="30" height="30" fill="transparent"/><g transform="translate(' + (x0 + 286) + ',6)" fill="#e9eef1"><rect x="0" y="1" width="3" height="3"/><rect x="6" y="1" width="14" height="3"/><rect x="0" y="8" width="3" height="3"/><rect x="6" y="8" width="14" height="3"/><rect x="0" y="15" width="3" height="3"/><rect x="6" y="15" width="14" height="3"/></g></g>';
    EXT.info.forEach(function (f) { s += f() || ""; });
    // dòng trạng thái
    s += '<rect x="' + NAV + '" y="31" width="' + (W - NAV) + '" height="26" fill="#000"/>';
    var msgs = statusMsgs();
    if (msgs.length) {
      var m = msgs[S.msgI % msgs.length];
      var bg = m.c === "red" ? "#c81f27" : m.c === "yellow" ? "#e7c514" : "#2b5f8f";
      s += '<g data-a="status" class="hb"><rect x="' + (NAV + 4) + '" y="33" width="650" height="22" rx="3" fill="' + bg + '"/>' + txt(NAV + 12, 49, m.t, { s: 13, w: 700, c: m.c === "yellow" ? "#1a1a1a" : WHITE }) +
        (msgs.length > 1 ? txt(NAV + 646, 49, (S.msgI % msgs.length + 1) + "/" + msgs.length, { s: 12, a: "end", w: 700, c: m.c === "yellow" ? "#1a1a1a" : WHITE }) : "") + "</g>";
    } else s += '<rect x="' + (NAV + 4) + '" y="33" width="650" height="22" rx="3" stroke="#2c2d31" fill="none"/>';
    if (MODES[S.mode].hpi && S.hpiSet.always) {
      var h = val("HPI"), hs = h > 85;
      s += '<g data-a="hpi.open" class="hb"><rect x="740" y="33" width="96" height="22" fill="' + (hs ? RED : "#000") + '" stroke="#e9eef1" stroke-width="1.2"/>' + txt(748, 50, "HPI " + fmt("HPI", h), { s: 17, w: 700 }) + txt(812, 50, "/", { s: 15 }) + txt(820, 49, "100", { s: 9 }) + "</g>";
    }
    s += '<g data-a="info.avg" class="hb"><rect x="842" y="35" width="50" height="18" fill="#000" stroke="#9aa0a8"/>' + txt(867, 48, S.avg === 300 ? "5 min" : S.avg + " sec", { s: 11, a: "middle" }) + "</g>";
    return s;
  }

  /* ---------------- trend ---------------- */
  function yOf(v, lo, hi, y0, y1) { return y1 - (clamp(v, lo - (hi - lo) * 0.04, hi + (hi - lo) * 0.04) - lo) / (hi - lo) * (y1 - y0); }
  function histWindow(min) {
    var n = Math.round(min * 3), arr = M.hist.slice(-n - 1);
    return arr;
  }
  function trendPlot(p, x0, y0, x1, y1, o) {
    o = o || {};
    var sc = S.scales[p], lo = sc[0], hi = sc[1], s = "";
    var a = S.al[p], gd = S.gdt ? gdtItem(p) : null;
    // vùng đích
    if (gd && gd.val != null) {
      var up = gd.op === ">" || gd.op === "≥", yA = up ? y0 : yOf(gd.val, lo, hi, y0, y1), yB = up ? yOf(gd.val, lo, hi, y0, y1) : y1;
      s += '<rect x="' + (x0 + 1) + '" y="' + f1(yA) + '" width="' + (x1 - x0 - 1) + '" height="' + f1(Math.max(0, yB - yA)) + '" fill="' + (S.gdt.paused ? "#4a4b50" : "#10208a") + '"/>';
    } else if (a && a.target && !P[p].noTarget) {
      var ya = yOf(a.v[2], lo, hi, y0, y1), yb = yOf(a.v[1], lo, hi, y0, y1);
      s += '<rect x="' + (x0 + 1) + '" y="' + f1(ya) + '" width="' + (x1 - x0 - 1) + '" height="' + f1(Math.max(0, yb - ya)) + '" fill="#123a1a"/>';
    }
    s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="' + DIM + '"/><line x1="' + x0 + '" y1="' + y1 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="' + DIM + '"/>';
    for (var k = 0; k <= 4; k++) {
      var vv = lo + (hi - lo) * k / 4, yy = yOf(vv, lo, hi, y0, y1);
      if (y1 - y0 > 70 || k % 2 === 0) s += txt(x0 - 6, yy + 4, P[p].d ? vv.toFixed(1) : String(Math.round(vv)), { s: 10, a: "end", c: DIM });
      s += '<line x1="' + (x0 - 3) + '" y1="' + f1(yy) + '" x2="' + x0 + '" y2="' + f1(yy) + '" stroke="' + DIM + '"/>';
    }
    if (a && !P[p].noAlarm) {
      [a.v[0], a.v[3]].forEach(function (lim) { if (lim > lo && lim < hi) s += '<path d="M' + (x0 + 2) + " " + f1(yOf(lim, lo, hi, y0, y1)) + ' l7 -4 v8 Z" fill="' + RED + '"/>'; });
    }
    // can thiệp
    var tmin = o.tmin || S.tmin, tEnd = M.t - (o.scroll ? S.trOff || 0 : 0), tStart = tEnd - tmin * 60;
    S.events.forEach(function (e) {
      if (!e.col || e.tt < tStart) return;
      var xx = x0 + (x1 - x0) * (e.tt - tStart) / (tEnd - tStart);
      s += '<line x1="' + f1(xx) + '" y1="' + y0 + '" x2="' + f1(xx) + '" y2="' + y1 + '" stroke="' + e.col + '" stroke-width="2" stroke-dasharray="4 3"/>';
      if (o.flags) s += '<g data-a="ev.show" data-g="' + e.tt + '" class="hb"><rect x="' + f1(xx - 9) + '" y="' + (y0 - 2) + '" width="18" height="14" rx="2" fill="' + e.col + '"/></g>';
    });
    // đường trend tô màu theo trạng thái
    var arr = M.hist.filter(function (h) { return h.t >= tStart; });
    var prev = null;
    var stride = Math.max(1, Math.floor(arr.length / 240));
    for (var i = 0; i < arr.length; i += stride) {
      var v = arr[i].v[p];
      if (v == null) { prev = null; continue; }
      var X = x0 + (x1 - x0) * (arr[i].t - tStart) / (tEnd - tStart), Y = yOf(v, lo, hi, y0, y1);
      if (prev) {
        var st = status(p, v), c = p === "HPI" ? (v > 85 ? RED : WHITE) : gd && gd.val != null ? (S.gdt.paused ? "#bbbbbb" : WHITE) : S.plotTarget === false ? WHITE : scol(st);
        s += '<line x1="' + f1(prev[0]) + '" y1="' + f1(prev[1]) + '" x2="' + f1(X) + '" y2="' + f1(Y) + '" stroke="' + c + '" stroke-width="2"/>';
      }
      prev = [X, Y];
    }
    if (!o.noLabel) s += '<g transform="translate(' + (x1 - 70) + "," + (y0 + 14) + ')">' + txt(0, 0, labSvg(p, 13), { s: 13, w: 700, c: DIM, raw: true }) + "</g>";
    // Time-in-target
    if (gd && S.gdt.total > 0 && gd.val != null) {
      var pc = Math.round(gd.tin / S.gdt.total * 100);
      s += '<g transform="translate(' + (x1 - 28) + "," + (y0 + 14) + ')"><circle r="10" fill="none" stroke="#333" stroke-width="5"/><circle r="10" fill="none" stroke="#29a8ff" stroke-width="5" stroke-dasharray="' + f1(62.8 * pc / 100) + ' 62.8" transform="rotate(-90)"/>' + txt(0, 26, pc + "%", { s: 11, a: "middle", w: 700 }) + "</g>";
    }
    if (o.click !== false) s += hit("scale.open", p, x0 - 40, y0, 40, y1 - y0);
    if (EXT.plotExtra) s += EXT.plotExtra(p, x0, y0, x1, y1, tStart, tEnd) || "";
    if (o.pick) s += hit("gdt.pick", p, x0, y0, x1 - x0, y1 - y0, ' data-lo="' + lo + '" data-hi="' + hi + '" data-y0="' + y0 + '" data-y1="' + y1 + '"');
    return s;
  }
  function timeAxis(x0, x1, y, tmin, scroll) {
    var s = "", tEnd = M.t - (scroll ? S.trOff || 0 : 0), step = x1 - x0 < 420 ? 2 : 1;
    for (var k = 0; k <= 4; k += step) {
      var t = tEnd - tmin * 60 * (1 - k / 4), x = x0 + (x1 - x0) * k / 4;
      s += txt(x, y, fTime(tAt(t), true, true), { s: 10, a: k === 0 ? "start" : k === 4 ? "end" : "middle", c: DIM });
    }
    s += hit("tscale.open", null, x0, y - 12, x1 - x0, 18);
    return s;
  }
  function vGrid(x0, x1, y0, y1) {
    var s = "";
    for (var k = 1; k < 4; k++) { var x = x0 + (x1 - x0) * k / 4; s += '<line x1="' + f1(x) + '" y1="' + y0 + '" x2="' + f1(x) + '" y2="' + y1 + '" stroke="#2e2f35"/>'; }
    return s;
  }
  function wavePath(id, x0, y0, x1, y1, kind, lo, hi) {
    return '<path data-wave="' + kind + '" data-x0="' + x0 + '" data-x1="' + x1 + '" data-y0="' + y0 + '" data-y1="' + y1 + '" data-lo="' + lo + '" data-hi="' + hi + '" id="' + id + '" stroke="' + (kind === "cvp" ? "#3d9bff" : kind === "pap" ? YEL : "#ff3b30") + '" stroke-width="2" fill="none" d=""/>';
  }
  function waveStrip(x0, y0, x1, y1) {
    var s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" fill="#08090a" stroke="#2c2d31"/>';
    s += txt(x0 + 6, y0 + 14, "ART", { s: 12, w: 700, c: "#ff6a5f" });
    s += wavePath("w-strip", x0 + 4, y0 + 8, x1 - 130, y1 - 6, "art", 40, 160);
    var sy = val("SYSART"), dy = val("DIAART"), mp = val("MAP");
    s += txt(x1 - 66, y0 + (y1 - y0) / 2 + 2, fmt("SYSART", sy) + "/" + fmt("DIAART", dy), { s: 26, a: "middle", w: 700, c: "#ff6a5f" });
    s += txt(x1 - 66, y1 - 8, "(" + fmt("MAP", mp) + ") mmHg", { s: 13, a: "middle", c: "#ff6a5f" });
    if (EXT.waveExtra) s += EXT.waveExtra(x0, y0, x1, y1) || "";
    return s;
  }

  /* ---------------- ô thông số ---------------- */
  function gdtItem(p) { if (!S.gdt) return null; for (var i = 0; i < S.gdt.items.length; i++) if (S.gdt.items[i].p === p) return S.gdt.items[i]; return null; }
  function inGdt(it, v) {
    if (v == null) return false;
    switch (it.op) { case "<": return v < it.val; case "≤": return v <= it.val; case ">": return v > it.val; default: return v >= it.val; }
  }
  function blinkStyle(period) { return "animation-delay:-" + (Date.now() % (period || 1000)) + "ms"; }
  function tile(x, y, w, h, slot, p) {
    var v = val(p), st = status(p, v), s = "";
    var gd = gdtItem(p), ind = scol(st);
    if (gd) ind = S.gdt.paused || gd.val == null ? GRAY : st === "alarm" ? RED : inGdt(gd, v) ? BLUE : "#000";
    var border = st === "alarm" ? RED : st === "warn" ? YEL : null;
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#000" stroke="' + (border || "#1b1c1f") + '" stroke-width="' + (border ? 3 : 1) + '"' + (st === "alarm" ? ' class="blink" style="' + blinkStyle() + '"' : "") + "/>";
    var big = h > 140;
    s += '<g data-a="tile.label" data-g="' + slot + '" class="hb"><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (w - 8) + '" height="' + (big ? 36 : 28) + '" fill="transparent"/>';
    s += '<rect x="' + (x + w / 2 - 38) + '" y="' + (y + 13) + '" width="9" height="9" fill="' + ind + '"' + (gd ? ' stroke="#888"' : "") + "/>";
    s += '<text x="' + (x + w / 2 - 24) + '" y="' + (y + 24) + '" font-size="19" fill="' + WHITE + '" ' + FF + ">" + labSvg(p, 19) + "</text></g>";
    if (p === "HPI") s += '<g data-a="hpi.open" class="hb"><rect x="' + (x + w - 40) + '" y="' + (y + 4) + '" width="36" height="30" fill="transparent"/><path d="M' + (x + w - 34) + " " + (y + 26) + " l8 -8 l6 5 l10 -11 m-6 0 h6 v6" + '" stroke="#e9eef1" stroke-width="2.4" fill="none"/></g>';
    s += '<g data-a="tile.value" data-g="' + p + '" class="hb"><rect x="' + (x + 4) + '" y="' + (y + (big ? 40 : 32)) + '" width="' + (w - 8) + '" height="' + (h - (big ? 44 : 36)) + '" fill="transparent"/>';
    var fs = big ? 64 : 52;
    s += txt(x + w / 2, y + (big ? h * 0.62 : 82), fmt(p, v) + (p === "HPI" ? "" : ""), { s: fs, a: "middle", c: st === "alarm" ? RED : WHITE, cls: st === "alarm" ? "blink" : "", st: st === "alarm" ? blinkStyle() : "" });
    var uy = big ? h * 0.62 + 22 : 92;
    s += '<line x1="' + (x + 50) + '" y1="' + (y + uy) + '" x2="' + (x + w - 50) + '" y2="' + (y + uy) + '" stroke="' + LINE + '"/>' + (big ? txt(x + w / 2, y + uy + 15, P[p].u, { s: 11, a: "middle", c: DIM }) : txt(x + w / 2 - 6, y + uy + 14, P[p].u, { s: 10, a: "end", c: DIM }));
    if (p === "SVR" || p === "SVRI") s += big ? txt(x + 8, y + h - 8, "CVP " + fmt("CVP", val("CVP")) + " mmHg", { s: 10, c: DIM }) : txt(x + 6, y + 46, "CVP " + fmt("CVP", val("CVP")), { s: 9, c: DIM });
    EXT.tileExtra.forEach(function (f) { s += f(p, x, y, w, h, big) || ""; });
    var ch = S.chg || { mode: "pct", int: 5 };
    if (ch.int && v != null && p !== "HPI") {
      var d = ch.int === "ref" ? (S.chgRef && S.chgRef[p] != null ? S.chgRef[p] : valAgo(p, 3600)) : valAgo(p, ch.int * 60);
      if (d != null && d !== 0) {
        var lbl = ch.int === "ref" ? "ref" : ch.int + " min";
        var tx = ch.mode === "pct" ? (v >= d ? "↑" : "↓") + Math.abs(Math.round((v - d) / Math.abs(d) * 100)) + "%" : (v >= d ? "+" : "−") + fmt(p, Math.abs(v - d));
        s += big ? txt(x + w / 2, y + h - 12, tx + " (" + lbl + ")", { s: 12, a: "middle", c: DIM }) : txt(x + w / 2 + 6, y + uy + 14, tx + " (" + lbl + ")", { s: 10, c: DIM });
      }
    }
    return s + "</g>";
  }
  function renderTiles(full) {
    var s = "", n = S.nKeys, top = CY0, avail = full ? (CY1 - CY0) : 480;
    var h = avail / n - 6;
    for (var i = 0; i < n; i++) s += tile(TX, top + i * (h + 6), TW, h, i, S.keys[i]);
    return s;
  }

  /* ---------------- đồng hồ bán nguyệt & globe ---------------- */
  function arcPath(cx, cy, r, t, a0, a1) {
    function pt(a, rr) { return [cx + rr * Math.cos(a), cy - rr * Math.sin(a)]; }
    var p0 = pt(a0, r), p1 = pt(a1, r), p2 = pt(a1, r - t), p3 = pt(a0, r - t), lg = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
    return "M" + f1(p0[0]) + " " + f1(p0[1]) + " A" + r + " " + r + " 0 " + lg + " 1 " + f1(p1[0]) + " " + f1(p1[1]) + " L" + f1(p2[0]) + " " + f1(p2[1]) + " A" + (r - t) + " " + (r - t) + " 0 " + lg + " 0 " + f1(p3[0]) + " " + f1(p3[1]) + " Z";
  }
  function zones(p) {
    var a = S.al[p], sc = S.scales[p];
    if (!a || p === "HPI") return [[sc[0], sc[1], p === "HPI" ? "#5a5d63" : "#5a5d63"]];
    var L = a.v;
    if (!a.target) return [[sc[0], L[0], RED], [L[0], L[3], "#5a5d63"], [L[3], sc[1], RED]];
    return [[sc[0], L[0], RED], [L[0], L[1], YEL], [L[1], L[2], GREEN], [L[2], L[3], YEL], [L[3], sc[1], RED]];
  }
  function gauge(cx, cy, R, p, slot, semi) {
    var sc = S.scales[p], lo = sc[0], hi = sc[1], v = val(p), st = status(p, v), s = "";
    var A0 = semi ? Math.PI : Math.PI * 1.25, A1 = semi ? 0 : -Math.PI * 0.25;
    function ang(x) { return A0 + (A1 - A0) * clamp((x - lo) / (hi - lo), 0, 1); }
    if (!semi) s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 6) + '" fill="url(#gGlobe)" stroke="#2c2e33" stroke-width="2"/>';
    zones(p).forEach(function (z) {
      var a0 = ang(Math.max(lo, z[0])), a1 = ang(Math.min(hi, z[1]));
      if (Math.abs(a1 - a0) > 0.001) s += '<path d="' + arcPath(cx, cy, R, semi ? 16 : 14, a0, a1) + '" fill="' + z[2] + '"/>';
    });
    if (p === "HPI" && v != null) s += '<path d="' + arcPath(cx, cy, R, semi ? 16 : 14, ang(lo), ang(v)) + '" fill="' + (v > 85 ? RED : WHITE) + '"/>';
    if (v != null) {
      var a = ang(v), r0 = R - (semi ? 20 : 18), r1 = R + 6;
      s += '<line x1="' + f1(cx + r0 * Math.cos(a)) + '" y1="' + f1(cy - r0 * Math.sin(a)) + '" x2="' + f1(cx + r1 * Math.cos(a)) + '" y2="' + f1(cy - r1 * Math.sin(a)) + '" stroke="#fff" stroke-width="4"/>';
    }
    var cls = st === "alarm" ? ' class="blink" style="' + blinkStyle() + '"' : "";
    s += '<g data-a="' + (semi ? "gauge.label" : "tile.label") + '" data-g="' + slot + '" class="hb"><rect x="' + (cx - R * 0.6) + '" y="' + (cy - (semi ? R * 0.62 : R * 0.62)) + '" width="' + R * 1.2 + '" height="24" fill="transparent"/>' +
      '<text x="' + cx + '" y="' + f1(cy - (semi ? R * 0.45 : R * 0.42)) + '" text-anchor="middle" font-size="' + (semi ? 15 : 20) + '" fill="' + DIM + '" ' + FF + ">" + labSvg(p, semi ? 15 : 20) + "</text></g>";
    s += '<g data-a="tile.value" data-g="' + p + '" class="hb"><rect x="' + (cx - R * 0.6) + '" y="' + f1(cy - R * 0.38) + '" width="' + R * 1.2 + '" height="' + f1(R * (semi ? 0.4 : 0.8)) + '" fill="transparent"/>' +
      '<text x="' + cx + '" y="' + f1(cy + (semi ? -4 : R * 0.18)) + '" text-anchor="middle" font-size="' + (semi ? 34 : 50) + '" fill="' + (st === "alarm" ? RED : WHITE) + '" ' + FF + cls + ">" + esc(fmt(p, v)) + "</text></g>";
    if (!semi) {
      s += txt(cx, cy + R * 0.38, P[p].u, { s: 12, a: "middle", c: DIM });
      var d = valAgo(p, 600);
      if (v != null && d) { var pc = Math.round((v - d) / Math.abs(d) * 100); s += txt(cx, cy + R * 0.58, (pc >= 0 ? "↑" : "↓") + Math.abs(pc) + "% (10 min)", { s: 13, a: "middle", c: WHITE }); }
    }
    return s;
  }

  /* ---------------- các màn hình theo dõi ---------------- */
  function vMain() {
    var s = "", n = S.nKeys, x0 = 118, x1 = 758, top = CY0 + 4, bottom = 540, y = top;
    if (S.wave) { s += waveStrip(CX0 + 2, top, CX1, top + 90); top += 96; y = top; }
    var ph = (bottom - top) / n;
    s += vGrid(x0, x1, top, bottom);
    for (var i = 0; i < n; i++) s += trendPlot(S.keys[i], x0, y + 6, x1, y + ph - 6, { flags: true }), y += ph;
    s += timeAxis(x0, x1, bottom + 16, S.tmin);
    var gw = (W - NAV - 8) / 4;
    for (var g = 0; g < 4; g++) s += gauge(NAV + 4 + gw * g + gw / 2, 742, 86, S.gauges[g], g, true);
    s += '<g fill="#e9eef1" opacity="0.6"><path d="M800 566 l14 -9 v18 Z M786 566 l14 -9 v18 Z"/><path d="M1000 566 l-14 -9 v18 Z M1014 566 l-14 -9 v18 Z"/></g>';
    return s;
  }
  function vTrend(x0, x1, yy0, yy1, pick) {
    var s = "", n = S.nKeys, top = yy0 || CY0 + 4, bottom = yy1 || 740;
    x0 = x0 || 118; x1 = x1 || 758;
    if (S.wave && !yy0) { s += waveStrip(CX0 + 2, top, CX1, top + 90); top += 96; }
    var keys = S.keys.slice(0, n);
    if (S.gdt && !yy0) keys = S.gdt.items.map(function (it) { return it.p; });
    var ph = (bottom - top) / keys.length, y = top;
    s += vGrid(x0, x1, top, bottom);
    keys.forEach(function (p) { s += trendPlot(p, x0, y + 8, x1, y + ph - 8, { flags: true, scroll: !yy0, pick: pick && (p === "SV" || p === "SVI") }); y += ph; });
    s += timeAxis(x0, x1, bottom + 16, S.tmin, !yy0);
    if (!yy0) {
      s += btn(CX0 + 2, bottom + 4, 32, 20, "◀", "tr.scroll", 1, "dark", { s: 11 }) + btn(CX1 - 34, bottom + 4, 32, 20, "▶", "tr.scroll", -1, S.trOff ? "dark" : "dis", { s: 11 });
      if (S.trOff) s += txt((x0 + x1) / 2, top + 14, "Scroll mode · −" + Math.round(S.trOff / 60) + " min", { s: 12, a: "middle", c: YEL });
    }
    return s;
  }
  function vTabular(x0, x1, y0, cols) {
    x0 = x0 || CX0 + 8; x1 = x1 || CX1 - 4; y0 = y0 || CY0 + 10; cols = cols || 7;
    var s = "", inc = S.tabInc * 60, cw = (x1 - x0 - 110) / cols, n = S.nKeys, rh = 70;
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (36 + n * rh) + '" fill="#0b0c0e" stroke="#2c2d31"/>';
    for (var c = 0; c < cols; c++) {
      var t = M.t - S.tabOff * inc - (cols - 1 - c) * inc, xx = x0 + 110 + c * cw;
      s += txt(xx + cw / 2, y0 + 24, fTime(tAt(t), false, true), { s: 12, a: "middle", w: 700, c: c === cols - 1 && !S.tabOff ? WHITE : DIM });
      for (var r = 0; r < n; r++) {
        var p = S.keys[r], v = valAgo(p, M.t - t), st = status(p, v);
        s += txt(xx + cw / 2, y0 + 36 + r * rh + 44, fmt(p, v), { s: 24, a: "middle", c: st === "alarm" ? RED : st === "warn" ? YEL : WHITE });
      }
    }
    for (var r2 = 0; r2 < n; r2++) {
      var yy = y0 + 36 + r2 * rh;
      s += '<line x1="' + x0 + '" y1="' + yy + '" x2="' + x1 + '" y2="' + yy + '" stroke="#2c2d31"/>';
      s += '<text x="' + (x0 + 10) + '" y="' + (yy + 36) + '" font-size="17" fill="' + WHITE + '" ' + FF + ">" + labSvg(S.keys[r2], 17) + "</text>" + txt(x0 + 10, yy + 54, P[S.keys[r2]].u, { s: 10, c: DIM });
    }
    var by = y0 + 46 + n * rh;
    s += btn(x0, by, 150, 38, "Increment: " + S.tabInc + " min", "tab.inc", null, "blue", { s: 13 });
    s += btn(x1 - 100, by, 46, 38, "◀◀", "tab.scroll", 1, "gray", { s: 13 }) + btn(x1 - 46, by, 46, 38, "▶▶", "tab.scroll", -1, S.tabOff ? "gray" : "dis", { s: 13 });
    return s;
  }
  function vSplit() {
    var s = "", top = CY0 + 4;
    var n = S.nKeys, ph = (740 - top) / n, y = top, x0 = 110, x1 = 420;
    S.keys.slice(0, n).forEach(function (p) { s += trendPlot(p, x0, y + 8, x1, y + ph - 8, { noLabel: false }); y += ph; });
    s += timeAxis(x0, x1, 756, S.tmin);
    s += vTabular(440, CX1 - 4, CY0 + 10, 3);
    return s;
  }
  function vPhysio() {
    var s = "", cx = 420, cy = 380;
    var pr = val("PR") || 70, per = (60 / pr).toFixed(2);
    // mạch máu (vòng tuần hoàn)
    var svr = val("SVR") || 1000, a = S.al.SVR, thin = clamp(26 - (svr - 800) / 60, 8, 30);
    s += '<path d="M240 200 C120 220 120 560 260 600 L600 600 C720 580 720 230 600 200" stroke="#c63a3a" stroke-width="34" fill="none" stroke-linecap="round" opacity="0.9"/>';
    s += '<path d="M260 600 L600 600" stroke="#5e7bd8" stroke-width="34" fill="none"/>';
    s += '<path d="M330 600 C380 ' + (600 - thin) + " 480 " + (600 - thin) + ' 530 600" stroke="#000" stroke-width="10" fill="none"/>';
    // tim
    s += '<g class="beat" style="animation-duration:' + per + 's;transform-origin:420px 300px"><path d="M420 380 C330 320 320 230 380 220 C405 216 418 236 420 250 C422 236 435 216 460 220 C520 230 510 320 420 380 Z" fill="#b6302f" stroke="#ffb3ad" stroke-width="3"/></g>';
    // phổi
    s += '<ellipse cx="300" cy="230" rx="44" ry="70" fill="#d28d9a" opacity="0.7"/><ellipse cx="540" cy="230" rx="44" ry="70" fill="#d28d9a" opacity="0.7"/>';
    function box(x, y, p, w) {
      w = w || 120;
      var v = val(p), st = status(p, v);
      return '<g data-a="tile.value" data-g="' + p + '" class="hb"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="70" rx="6" fill="#0b0c0e" stroke="' + scol(st) + '" stroke-width="2"/>' +
        '<text x="' + (x + 10) + '" y="' + (y + 22) + '" font-size="15" fill="' + DIM + '" ' + FF + ">" + labSvg(p, 15) + "</text>" + txt(x + w - 10, y + 54, fmt(p, v), { s: 30, a: "end", c: st === "alarm" ? RED : WHITE }) + txt(x + 10, y + 62, P[p].u, { s: 9, c: DIM }) + "</g>";
    }
    var co = S.indexed ? "CI" : "CO", sv = S.indexed ? "SVI" : "SV", sr = S.indexed ? "SVRI" : "SVR";
    s += box(620, 150, co) + box(620, 250, sv) + box(640, 470, "MAP") + box(360, 470, sr, 130) + box(110, 150, "PR");
    if (avail("ScvO2")) s += box(110, 470, "ScvO2");
    if (avail("SvO2")) s += box(110, 470, "SvO2");
    if (S.mode === "inv") s += box(110, 260, "EDV") + box(110, 360, "RVEF");
    else if (avail("SVV")) {
      // chỉ báo độ dốc SVV (đường cong Frank-Starling)
      var x0 = 110, y0 = 260, svvv = val("SVV") || 0;
      s += '<g data-a="tile.value" data-g="SVV" class="hb"><rect x="' + x0 + '" y="' + y0 + '" width="170" height="170" rx="8" fill="#0b0c0e" stroke="#3a3b40"/>';
      s += '<path d="M' + (x0 + 14) + " " + (y0 + 150) + " C" + (x0 + 60) + " " + (y0 + 40) + " " + (x0 + 100) + " " + (y0 + 30) + " " + (x0 + 160) + " " + (y0 + 28) + '" stroke="#9aa0a8" stroke-width="3" fill="none"/>';
      var tt = clamp(1 - svvv / 30, 0, 1);
      var px = x0 + 14 + tt * 146, py = y0 + 150 - (1 - Math.pow(1 - tt, 2.4)) * 122;
      s += '<circle cx="' + f1(px) + '" cy="' + f1(py) + '" r="9" fill="' + scol(status("SVV")) + '" stroke="#fff"/>';
      s += txt(x0 + 10, y0 + 22, "SVV", { s: 15, c: DIM }) + txt(x0 + 160, y0 + 160, fmt("SVV", svvv) + "%", { s: 22, a: "end" }) + "</g>";
    }
    return s;
  }
  function vCockpit() {
    var s = "", pos = [[260, 230], [600, 230], [260, 560], [600, 560]];
    for (var i = 0; i < S.nKeys; i++) s += gauge(pos[i][0], pos[i][1], 140, S.keys[i], i, false);
    return s;
  }
  function vRelation() {
    var s = "";
    function node(x, y, p, label, valText, note) {
      var v = p ? val(p) : null, st = p ? status(p, v) : "na";
      return '<g' + (p ? ' data-a="tile.value" data-g="' + p + '" class="hb"' : "") + '><rect x="' + (x - 62) + '" y="' + (y - 34) + '" width="124" height="68" rx="6" fill="#0b0c0e" stroke="' + (p ? scol(st) : "#5a5d63") + '" stroke-width="2"/>' +
        '<text x="' + (x - 54) + '" y="' + (y - 14) + '" font-size="14" fill="' + DIM + '" ' + FF + ">" + (p ? labSvg(p, 14) : esc(label)) + "</text>" +
        txt(x + 54, y + 22, p ? fmt(p, v) : valText, { s: 28, a: "end", c: st === "alarm" ? RED : WHITE }) + (note ? txt(x - 54, y + 28, note, { s: 9, c: DIM }) : "") + "</g>";
    }
    function ln(x1, y1, x2, y2) { return '<path d="M' + x1 + " " + y1 + " V" + ((y1 + y2) / 2) + " H" + x2 + " V" + y2 + '" stroke="#9aa0a8" stroke-width="2" fill="none"/>'; }
    var ox = S.mode === "inv" ? "SvO2" : avail("ScvO2") ? "ScvO2" : null;
    s += ln(440, 134, 250, 214) + ln(440, 134, 630, 214) + ln(250, 248, 160, 334) + ln(250, 248, 340, 334) + ln(160, 368, 160, 454) + ln(340, 368, 340, 454) + ln(630, 248, 630, 334) + ln(630, 248, 540, 454) + ln(630, 248, 720, 454) + ln(340, 488, 270, 574) + ln(340, 488, 410, 574);
    s += ox ? node(440, 100, ox) : node(440, 100, null, "ScvO2", "--", "no oximetry");
    var rv = S.relv || (S.relv = { HGB: 12.0, SaO2: null, PaO2: null }), co = val("CO"), ovv = ox ? val(ox) : null;
    var cao2 = rv.SaO2 != null ? 1.38 * rv.HGB * rv.SaO2 / 100 + 0.0031 * (rv.PaO2 || 0) : null;
    var do2 = cao2 != null && co != null ? Math.round(cao2 * co * 10) : null, vo2 = cao2 != null && co != null && ovv != null ? Math.round((cao2 - 1.38 * rv.HGB * ovv / 100) * co * 10) : null;
    function en(k, x, y, lab, d) { return '<g data-a="rel.enter" data-g="' + k + '" class="hb">' + node(x, y, null, lab, rv[k] == null ? "--" : rv[k].toFixed(d), "touch to enter") + "</g>"; }
    s += node(250, 230, null, "DO₂", do2 == null ? "--" : String(do2), do2 == null ? "enter SaO₂" : "mL O₂/min") + node(630, 230, null, "VO₂", vo2 == null ? "--" : String(vo2), vo2 == null ? "needs SaO₂ + ScvO₂/SvO₂" : "mL O₂/min");
    s += en("SaO2", 160, 350, "SaO₂", 0) + node(340, 350, S.indexed ? "CI" : "CO") + en("HGB", 630, 350, "HGB", 1);
    s += en("PaO2", 160, 470, "PaO₂", 0) + node(340, 470, S.indexed ? "SVI" : "SV") + node(540, 470, "PR") + node(720, 470, S.indexed ? "SVRI" : "SVR");
    s += node(270, 590, S.mode === "inv" ? "EDV" : "SVV") + node(410, 590, S.mode === "inv" ? "RVEF" : "MAP");
    s += txt(CX0 + 10, 740, "Continuous mode · intermittent and derived values are shown as -- until entered", { s: 12, c: DIM });
    return s;
  }
  function vGoal() {
    var s = "", py = S.keys[0], px = S.keys[1], x0 = 150, x1 = 760, y0 = CY0 + 30, y1 = 700;
    var sy = S.scales[py], sx = S.scales[px];
    function X(v) { return x0 + (clamp(v, sx[0], sx[1]) - sx[0]) / (sx[1] - sx[0]) * (x1 - x0); }
    function Y(v) { return y1 - (clamp(v, sy[0], sy[1]) - sy[0]) / (sy[1] - sy[0]) * (y1 - y0); }
    var ax = S.al[px], ay = S.al[py];
    if (ax && ay && ax.target && ay.target) s += '<rect x="' + f1(X(ax.v[1])) + '" y="' + f1(Y(ay.v[2])) + '" width="' + f1(X(ax.v[2]) - X(ax.v[1])) + '" height="' + f1(Y(ay.v[1]) - Y(ay.v[2])) + '" fill="#123a1a" stroke="' + GREEN + '"/>';
    s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="' + DIM + '"/><line x1="' + x0 + '" y1="' + y1 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="' + DIM + '"/>';
    for (var k = 0; k <= 4; k++) {
      var vy = sy[0] + (sy[1] - sy[0]) * k / 4, vx = sx[0] + (sx[1] - sx[0]) * k / 4;
      s += txt(x0 - 8, Y(vy) + 4, P[py].d ? vy.toFixed(1) : Math.round(vy), { s: 11, a: "end", c: DIM }) + txt(X(vx), y1 + 18, P[px].d ? vx.toFixed(1) : Math.round(vx), { s: 11, a: "middle", c: DIM });
    }
    if (ay) [ay.v[0], ay.v[3]].forEach(function (l) { if (l > sy[0] && l < sy[1]) s += '<path d="M' + (x0 - 2) + " " + f1(Y(l)) + ' l-9 -5 v10 Z" fill="' + RED + '"/>'; });
    if (ax) [ax.v[0], ax.v[3]].forEach(function (l) { if (l > sx[0] && l < sx[1]) s += '<path d="M' + f1(X(l)) + " " + (y1 + 2) + ' l-5 9 h10 Z" fill="' + RED + '"/>'; });
    s += '<text x="' + (x0 + 10) + '" y="' + (y0 - 8) + '" font-size="16" fill="' + WHITE + '" ' + FF + ">" + labSvg(py, 16) + "</text>";
    s += '<text x="' + x1 + '" y="' + (y1 + 40) + '" text-anchor="end" font-size="16" fill="' + WHITE + '" ' + FF + ">" + labSvg(px, 16) + "</text>";
    if (S.goalInt) for (var i = 6; i >= 1; i--) {
      var hx = valAgo(px, i * S.goalInt * 60), hy = valAgo(py, i * S.goalInt * 60);
      if (hx != null && hy != null) s += '<circle cx="' + f1(X(hx)) + '" cy="' + f1(Y(hy)) + '" r="' + (3 + (7 - i)) + '" fill="none" stroke="#7fb2ff" opacity="' + (0.3 + 0.1 * (7 - i)) + '"/>';
    }
    var cxv = val(px), cyv = val(py);
    if (cxv != null && cyv != null) s += '<circle cx="' + f1(X(cxv)) + '" cy="' + f1(Y(cyv)) + '" r="11" fill="' + BLUE + '" class="pulse"/>';
    s += btn(CX1 - 130, CY0 + 6, 120, 40, "Trend: " + (S.goalInt ? S.goalInt + " min" : "Off"), "goal.int", null, "blue", { s: 13 });
    s += hit("scale.open", py, x0 - 50, y0, 50, y1 - y0) + hit("scale.open", px, x0, y1, x1 - x0, 30);
    return s;
  }
  function focusTop() {
    var s = "", x0 = NAV + 6, x1 = W - 6;
    s += '<rect x="' + x0 + '" y="' + CY0 + '" width="' + (x1 - x0) + '" height="150" fill="#08090a" stroke="#2c2d31"/>';
    s += txt(x0 + 10, CY0 + 22, "ART", { s: 15, w: 700, c: "#ff6a5f" });
    s += wavePath("w-focus", x0 + 8, CY0 + 30, x1 - 300, CY0 + 140, "art", 40, 160);
    s += txt(x1 - 150, CY0 + 90, fmt("SYSART", val("SYSART")) + "/" + fmt("DIAART", val("DIAART")), { s: 54, a: "middle", w: 700, c: "#ff6a5f" });
    s += '<g data-a="tile.value" data-g="MAP" class="hb">' + txt(x1 - 150, CY0 + 132, "MAP " + fmt("MAP", val("MAP")) + " mmHg", { s: 22, a: "middle", c: scol(status("MAP")) === WHITE ? "#ff6a5f" : scol(status("MAP")) }) + "</g>";
    return s;
  }
  function vFocused(kind) {
    var s = focusTop(), x0 = NAV + 6, x1 = W - 6, y0 = CY0 + 160, y1 = CY1, n = Math.min(3, S.nKeys);
    if (kind === "fmain") {
      var cw = (x1 - x0) / n;
      for (var i = 0; i < n; i++) {
        var p = S.keys[i], v = val(p), st = status(p, v), bg = st === "alarm" ? RED : st === "warn" ? YEL : st === "ok" ? "#2d8a3a" : "#2b2d31";
        var xx = x0 + i * cw + 4, ww = cw - 8, dark = st === "warn";
        s += '<rect x="' + xx + '" y="' + y0 + '" width="' + ww + '" height="' + (y1 - y0) + '" rx="6" fill="' + bg + '"' + (st === "alarm" ? ' class="blink" style="' + blinkStyle() + '"' : "") + "/>";
        s += '<g data-a="tile.label" data-g="' + i + '" class="hb"><rect x="' + xx + '" y="' + y0 + '" width="' + ww + '" height="50" fill="transparent"/><text x="' + (xx + 20) + '" y="' + (y0 + 38) + '" font-size="28" fill="' + (dark ? "#111" : WHITE) + '" ' + FF + ">" + labSvg(p, 28) + "</text></g>";
        s += '<g data-a="tile.value" data-g="' + p + '" class="hb"><rect x="' + xx + '" y="' + (y0 + 60) + '" width="' + (ww - 60) + '" height="' + (y1 - y0 - 70) + '" fill="transparent"/>' + txt(xx + (ww - 60) / 2 + 10, y0 + 230, fmt(p, v), { s: 96, a: "middle", w: 700, c: dark ? "#111" : WHITE }) + txt(xx + (ww - 60) / 2 + 10, y0 + 270, P[p].u, { s: 16, a: "middle", c: dark ? "#111" : WHITE }) + "</g>";
        // thước dọc
        var mx = xx + ww - 40, my0 = y0 + 60, my1 = y1 - 30, sc = S.scales[p];
        zones(p).forEach(function (z) {
          var a = yOf(Math.min(sc[1], z[1]), sc[0], sc[1], my0, my1), b = yOf(Math.max(sc[0], z[0]), sc[0], sc[1], my0, my1);
          if (b > a) s += '<rect x="' + mx + '" y="' + f1(a) + '" width="18" height="' + f1(b - a) + '" fill="' + z[2] + '" stroke="#000"/>';
        });
        if (v != null) { var yy = yOf(v, sc[0], sc[1], my0, my1); s += '<path d="M' + (mx - 4) + " " + f1(yy) + ' l-12 -8 v16 Z" fill="#fff" stroke="#000"/>'; }
      }
    } else if (kind === "fgraph") {
      var rh = (y1 - y0) / n;
      for (var j = 0; j < n; j++) {
        var p2 = S.keys[j], v2 = val(p2), st2 = status(p2, v2), yy0 = y0 + j * rh;
        s += trendPlot(p2, x0 + 50, yy0 + 10, x1 - 250, yy0 + rh - 12, { noLabel: true });
        var bg2 = st2 === "alarm" ? RED : st2 === "warn" ? YEL : st2 === "ok" ? "#2d8a3a" : "#2b2d31", dk = st2 === "warn";
        s += '<rect x="' + (x1 - 236) + '" y="' + (yy0 + 6) + '" width="230" height="' + (rh - 12) + '" rx="6" fill="' + bg2 + '"/>';
        s += '<g data-a="tile.label" data-g="' + j + '" class="hb"><rect x="' + (x1 - 236) + '" y="' + (yy0 + 6) + '" width="230" height="40" fill="transparent"/><text x="' + (x1 - 222) + '" y="' + (yy0 + 36) + '" font-size="22" fill="' + (dk ? "#111" : WHITE) + '" ' + FF + ">" + labSvg(p2, 22) + "</text></g>";
        s += '<g data-a="tile.value" data-g="' + p2 + '" class="hb"><rect x="' + (x1 - 236) + '" y="' + (yy0 + 46) + '" width="230" height="' + (rh - 52) + '" fill="transparent"/>' + txt(x1 - 121, yy0 + rh - 40, fmt(p2, v2), { s: 62, a: "middle", w: 700, c: dk ? "#111" : WHITE }) + txt(x1 - 121, yy0 + rh - 18, P[p2].u, { s: 12, a: "middle", c: dk ? "#111" : WHITE }) + "</g>";
      }
    } else {
      var cols = 8, cw2 = (x1 - x0 - 170) / cols, rh2 = (y1 - y0 - 40) / n;
      s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" fill="#0b0c0e" stroke="#2c2d31"/>';
      for (var c = 0; c < cols; c++) {
        var t = M.t - (cols - 1 - c) * S.tabInc * 60, xc = x0 + 170 + c * cw2;
        s += txt(xc + cw2 / 2, y0 + 26, fTime(tAt(t), false, true), { s: 13, a: "middle", w: 700, c: DIM });
        for (var r = 0; r < n; r++) {
          var p3 = S.keys[r], v3 = valAgo(p3, M.t - t), st3 = status(p3, v3);
          var bg3 = st3 === "alarm" ? RED : st3 === "warn" ? YEL : st3 === "ok" ? "#2d8a3a" : "#2b2d31";
          s += '<rect x="' + (xc + 3) + '" y="' + (y0 + 40 + r * rh2 + 4) + '" width="' + (cw2 - 6) + '" height="' + (rh2 - 8) + '" rx="4" fill="' + bg3 + '"/>' + txt(xc + cw2 / 2, y0 + 40 + r * rh2 + rh2 / 2 + 12, fmt(p3, v3), { s: 30, a: "middle", w: 700, c: st3 === "warn" ? "#111" : WHITE });
        }
      }
      for (var r2 = 0; r2 < n; r2++) s += '<g data-a="tile.label" data-g="' + r2 + '" class="hb"><rect x="' + x0 + '" y="' + (y0 + 40 + r2 * rh2) + '" width="170" height="' + rh2 + '" fill="transparent"/><text x="' + (x0 + 14) + '" y="' + (y0 + 40 + r2 * rh2 + rh2 / 2 + 8) + '" font-size="24" fill="' + WHITE + '" ' + FF + ">" + labSvg(S.keys[r2], 24) + "</text>" + txt(x0 + 14, y0 + 40 + r2 * rh2 + rh2 / 2 + 28, P[S.keys[r2]].u, { s: 11, c: DIM }) + "</g>";
    }
    return s;
  }

  /* ---------------- khung menu (Settings) ---------------- */
  function menuFrame(tab, title, back) {
    var s = '<rect x="' + CX0 + '" y="' + CY0 + '" width="' + (CX1 - CX0) + '" height="' + (CY1 - CY0) + '" fill="#26282c"/>';
    var tabs = [["tools", "Clinical Tools"], ["screens", "Select Screens"], ["settings", "Settings"], ["help", "Help"]];
    var tw = (CX1 - CX0 - 8) / 4;
    tabs.forEach(function (t, i) {
      var x = CX0 + 4 + i * tw, on = t[0] === tab;
      s += '<g data-a="menu.tab" data-g="' + t[0] + '" class="hb"><rect x="' + x + '" y="' + (CY0 + 2) + '" width="' + (tw - 4) + '" height="38" rx="5" fill="' + (on ? "#5d6067" : "#1b1c1f") + '" stroke="#55585e"/>' + tabIcon(t[0], x + 22, CY0 + 21) + txt(x + 44, CY0 + 26, t[1], { s: 13, w: 700 }) + "</g>";
    });
    if (title) s += txt((CX0 + CX1) / 2, CY0 + 82, title, { s: 22, a: "middle", w: 700 });
    if (back) s += iconBtn(CX0 + 36, CY0 + 76, "return", back[0], back[1]);
    return s;
  }
  function tabIcon(k, x, y) {
    if (k === "tools") return '<rect x="' + (x - 9) + '" y="' + (y - 9) + '" width="18" height="18" rx="3" fill="#fff"/><path d="M' + (x - 5) + " " + y + " h10 M" + x + " " + (y - 5) + " v10" + '" stroke="#d9262f" stroke-width="3"/>';
    if (k === "screens") return '<path d="M' + (x - 11) + " " + (y + 6) + " l4 -8 l4 4 l4 -10 M" + (x + 1) + " " + (y + 8) + " l3 -6 l3 3 l4 -8" + '" stroke="#e9eef1" stroke-width="2" fill="none"/>';
    if (k === "settings") return '<circle cx="' + x + '" cy="' + y + '" r="8" stroke="#e9eef1" stroke-width="3" stroke-dasharray="3 2" fill="none"/><circle cx="' + x + '" cy="' + y + '" r="3" fill="#e9eef1"/>';
    return '<circle cx="' + x + '" cy="' + y + '" r="9" stroke="#e9eef1" stroke-width="2" fill="none"/>' + txt(x, y + 5, "i", { s: 13, a: "middle", w: 700, c: INK });
  }
  var TOOLS = [
    ["mode", "Select Monitoring\nMode"], ["zero", "Zero & Waveform"], ["cvp", "Enter CVP"], ["dvc", "Derived Value\nCalculator"],
    ["events", "Event Review"], ["frt", "Fluid Responsiveness\nTest"], ["patient", "Patient Data"], ["hpi", "HPI Secondary\nScreen"],
    ["ico", "iCO"], ["oxcal", "Venous Oximetry\nCalibration"], ["bpcal", "BP Calibration"], ["hrs", "HRS Calibration"],
    ["cthb", "ctHb Tools"], ["ccotest", "Patient CCO\nCable Test"]
  ];
  function scrTools() {
    var s = menuFrame("tools", "Clinical Tools"), cw = (CX1 - CX0 - 40) / 3;
    TOOLS.forEach(function (t, i) {
      var c = i % 3, r = Math.floor(i / 3), x = CX0 + 20 + c * cw, y = CY0 + 110 + r * 106;
      var en = toolEnabled(t[0]);
      s += btn(x + 6, y, cw - 12, 92, t[1], "tool.open", t[0], en ? "gray" : "dis", { s: 15 });
    });
    return s;
  }
  function toolEnabled(k) {
    if (EXT.toolEnabled) { var r = EXT.toolEnabled(k); if (r != null) return r; }
    if (k === "hpi") return MODES[S.mode].hpi;
    if (k === "ico" || k === "ccotest") return S.mode === "inv";
    if (k === "oxcal") return avail("ScvO2") || avail("SvO2");
    if (k === "hrs") return S.mode === "noninv";
    if (k === "bpcal") return S.mode === "noninv";
    if (k === "cthb") return false;
    return true;
  }
  function viewThumb(k, x, y, w, h) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#000" stroke="#777"/>', c = "#9fd3ff";
    var mx = x + w / 2, my = y + h / 2;
    if (k === "main" || k === "trend") { for (var i = 0; i < 3; i++) s += '<path d="M' + (x + 6) + " " + (y + 12 + i * (k === "main" ? 12 : 18)) + " l" + w * 0.2 + " 4 l" + w * 0.2 + " -5 l" + w * 0.25 + ' 3" stroke="' + [GREEN, YEL, c][i] + '" fill="none" stroke-width="2"/>'; s += '<rect x="' + (x + w - 26) + '" y="' + (y + 6) + '" width="20" height="' + (h - 12) + '" fill="#333"/>'; if (k === "main") for (var g = 0; g < 3; g++) s += '<path d="M' + (x + 12 + g * 30) + " " + (y + h - 6) + " a10 10 0 0 1 20 0" + '" stroke="' + GREEN + '" stroke-width="4" fill="none"/>'; }
    else if (k === "tabular" || k === "fchart") { for (var r = 0; r < 4; r++) for (var cc = 0; cc < 4; cc++) s += '<rect x="' + (x + 8 + cc * (w - 16) / 4) + '" y="' + (y + 8 + r * (h - 16) / 4) + '" width="' + ((w - 16) / 4 - 3) + '" height="' + ((h - 16) / 4 - 3) + '" fill="' + (k === "fchart" ? [GREEN, YEL, GREEN, "#2d8a3a"][r] : "#333") + '"/>'; }
    else if (k === "split") { s += '<path d="M' + (x + 6) + " " + (my) + " l" + w * 0.15 + " 6 l" + w * 0.2 + ' -8" stroke="' + GREEN + '" stroke-width="2" fill="none"/><rect x="' + mx + '" y="' + (y + 8) + '" width="' + (w / 2 - 8) + '" height="' + (h - 16) + '" fill="#333"/>'; }
    else if (k === "physio") s += '<path d="M' + mx + " " + (my + 12) + " c-18 -12 -18 -28 -6 -28 c4 0 6 4 6 6 c0 -2 2 -6 6 -6 c12 0 12 16 -6 28 Z" + '" fill="#b6302f"/><path d="M' + (x + 10) + " " + (y + h - 8) + " H" + (x + w - 10) + '" stroke="#c63a3a" stroke-width="5"/>';
    else if (k === "cockpit") { [[0.28, 0.32], [0.72, 0.32], [0.28, 0.72], [0.72, 0.72]].forEach(function (q) { s += '<circle cx="' + (x + w * q[0]) + '" cy="' + (y + h * q[1]) + '" r="' + (h * 0.17) + '" stroke="' + GREEN + '" stroke-width="3" fill="#111"/>'; }); }
    else if (k === "relation") { s += '<path d="M' + mx + " " + (y + 12) + " V" + my + " M" + (x + 20) + " " + my + " H" + (x + w - 20) + " M" + (x + 20) + " " + my + " V" + (y + h - 10) + " M" + (x + w - 20) + " " + my + " V" + (y + h - 10) + '" stroke="#aaa" stroke-width="2"/>'; [[mx, y + 12], [x + 20, y + h - 12], [x + w - 20, y + h - 12]].forEach(function (q) { s += '<rect x="' + (q[0] - 12) + '" y="' + (q[1] - 7) + '" width="24" height="14" fill="#222" stroke="' + GREEN + '"/>'; }); }
    else if (k === "goal") s += '<rect x="' + (mx - 14) + '" y="' + (my - 12) + '" width="28" height="22" fill="#123a1a" stroke="' + GREEN + '"/><circle cx="' + (mx + 4) + '" cy="' + my + '" r="5" fill="' + BLUE + '"/><path d="M' + (x + 10) + " " + (y + 8) + " V" + (y + h - 8) + " H" + (x + w - 8) + '" stroke="#aaa" fill="none"/>';
    else if (k === "fmain") { for (var f = 0; f < 3; f++) s += '<rect x="' + (x + 6 + f * (w - 12) / 3) + '" y="' + (y + h * 0.38) + '" width="' + ((w - 12) / 3 - 4) + '" height="' + (h * 0.55) + '" fill="' + [GREEN, YEL, "#2d8a3a"][f] + '"/>'; s += '<path d="M' + (x + 6) + " " + (y + 14) + " l8 -6 l6 10 l8 -10 l6 6 l8 -6" + '" stroke="#ff3b30" stroke-width="2" fill="none"/>'; }
    else if (k === "fgraph") { for (var gg = 0; gg < 3; gg++) s += '<path d="M' + (x + 6) + " " + (y + h * 0.42 + gg * h * 0.18) + " l" + w * 0.5 + ' -3" stroke="' + GREEN + '" stroke-width="2"/><rect x="' + (x + w * 0.66) + '" y="' + (y + h * 0.34 + gg * h * 0.18) + '" width="' + (w * 0.3) + '" height="' + (h * 0.14) + '" fill="' + [GREEN, YEL, GREEN][gg] + '"/>'; s += '<path d="M' + (x + 6) + " " + (y + 14) + " l8 -6 l6 10 l8 -10 l6 6" + '" stroke="#ff3b30" stroke-width="2" fill="none"/>'; }
    return s;
  }
  function scrScreens() {
    var s = menuFrame("screens", "Select Screens");
    s += txt(CX0 + 30, CY0 + 120, "Key parameters", { s: 13, c: DIM });
    for (var n = 1; n <= 4; n++) s += btn(CX0 + 24, CY0 + 128 + (n - 1) * 66, 66, 56, String(n), "scr.n", n, S.nKeys === n ? "sel" : "blue", { s: 24 });
    var x0 = CX0 + 120, cw = (CX1 - x0 - 10) / 4;
    VIEWS.forEach(function (v, i) {
      var c = i % 4, r = Math.floor(i / 4), x = x0 + c * cw, y = CY0 + 110 + r * 190, on = S.view === v[0];
      s += '<g data-a="scr.view" data-g="' + v[0] + '" class="hb"><rect x="' + (x + 4) + '" y="' + y + '" width="' + (cw - 8) + '" height="176" rx="6" fill="' + (on ? "#3e6f9e" : "#1b1c1f") + '" stroke="' + (on ? "#9fd3ff" : "#55585e") + '" stroke-width="2"/>' + viewThumb(v[0], x + 14, y + 12, cw - 28, 96);
      v[1].split("\n").forEach(function (l, j) { s += txt(x + cw / 2, y + 132 + j * 17, l, { s: 14, a: "middle", w: 700 }); });
      s += "</g>";
    });
    s += txt(x0 + 4, CY0 + 512, "Focused", { s: 13, c: DIM });
    FVIEWS.forEach(function (v, i) {
      var x = x0 + i * cw * 1.33, y = CY0 + 522, on = S.view === v[0], w = cw * 1.33 - 8;
      s += '<g data-a="scr.view" data-g="' + v[0] + '" class="hb"><rect x="' + (x + 4) + '" y="' + y + '" width="' + w + '" height="170" rx="6" fill="' + (on ? "#3e6f9e" : "#1b1c1f") + '" stroke="' + (on ? "#9fd3ff" : "#55585e") + '" stroke-width="2"/>' + viewThumb(v[0], x + 16, y + 12, w - 24, 96);
      v[1].split("\n").forEach(function (l, j) { s += txt(x + 4 + w / 2, y + 130 + j * 17, l, { s: 14, a: "middle", w: 700 }); });
      s += "</g>";
    });
    return s;
  }
  function scrSettings() {
    var s = menuFrame("settings", "Settings");
    var items = [["al.all", "Alarms / Targets"], ["set.avg", "CO/Pressure Averaging Time: " + (S.avg === 300 ? "5 min" : S.avg + " sec")], ["set.index", "Display: " + (S.indexed ? "Indexed (CI, SVI, SVRI)" : "Non-Indexed (CO, SV, SVR)")],
      ["set.cvp", "CVP Settings · default " + S.cvp + " mmHg"], ["hpi.settings", "HPI Settings"], ["tool.open:patient", "Patient Data"], ["set.demo", "Demo Mode"], ["set.export", "Export Data"]];
    items.forEach(function (it, i) {
      var c = i % 2, r = Math.floor(i / 2), w = (CX1 - CX0 - 60) / 2;
      var a = it[0].split(":");
      var en = !(it[0] === "hpi.settings" && !MODES[S.mode].hpi);
      s += btn(CX0 + 20 + c * (w + 20), CY0 + 120 + r * 90, w, 72, it[1], a[0], a[1] || null, en ? "gray" : "dis", { s: 15 });
    });
    return s;
  }
  function scrHelp() {
    var s = menuFrame("help", "Help");
    [["help.msg", "Alarms / Faults / Alerts"], ["help.screen", "About this screen"], ["help.ver", "Versions"], ["help.keys", "Parameter Glossary"]].forEach(function (it, i) {
      s += btn(CX0 + 120, CY0 + 120 + i * 96, CX1 - CX0 - 240, 76, it[1], it[0], null, "gray", { s: 17 });
    });
    s += txt((CX0 + CX1) / 2, CY1 - 30, "Simulation for training only · not Edwards software", { s: 12, a: "middle", c: DIM });
    return s;
  }

  /* ---------------- chọn thông số cho ô ---------------- */
  function scrParamSel() {
    var sc = S.screen, s = '<rect x="' + CX0 + '" y="' + CY0 + '" width="' + (CX1 - CX0) + '" height="' + (CY1 - CY0) + '" fill="#26282c"/>';
    s += txt((CX0 + CX1) / 2, CY0 + 36, sc.gauge ? "Select gauge parameter " + (sc.slot + 1) : "Select key parameter " + (sc.slot + 1), { s: 20, a: "middle", w: 700 });
    s += iconBtn(CX0 + 36, CY0 + 30, "return", "home.close");
    var cur = sc.gauge ? S.gauges[sc.slot] : S.keys[sc.slot];
    var cats = CATS.filter(function (c) { return params().some(function (p) { return P[p].cat === c; }); });
    var cw = (CX1 - CX0 - 20) / cats.length;
    cats.forEach(function (c, i) {
      var x = CX0 + 10 + i * cw;
      s += '<rect x="' + (x + 3) + '" y="' + (CY0 + 64) + '" width="' + (cw - 6) + '" height="' + (CY1 - CY0 - 140) + '" rx="6" fill="#1b1c1f" stroke="#44474d"/>';
      s += txt(x + cw / 2, CY0 + 88, c, { s: 13, a: "middle", w: 700, c: DIM });
      params().filter(function (p) { return P[p].cat === c; }).forEach(function (p, j) {
        var on = p === cur, used = !on && (S.keys.indexOf(p) >= 0 || S.gauges.indexOf(p) >= 0);
        s += '<g data-a="psel.pick" data-g="' + p + '" class="hb"><rect x="' + (x + 10) + '" y="' + (CY0 + 102 + j * 58) + '" width="' + (cw - 20) + '" height="48" rx="5" fill="' + (on ? "url(#gSel)" : used ? "#3e4a57" : "#4c6a8a") + '" stroke="' + (on ? "#7fc4ff" : "#1d1f22") + '" stroke-width="2"/>' +
          '<text x="' + (x + cw / 2) + '" y="' + (CY0 + 133 + j * 58) + '" text-anchor="middle" font-size="18" font-weight="700" fill="' + (on ? "#0d2236" : WHITE) + '" ' + FF + ">" + labSvg(p, 18) + "</text></g>";
      });
    });
    s += txt(CX0 + 16, CY1 - 44, "Ô sáng: đang chọn · ô tối: đang dùng ở vị trí khác (sẽ hoán đổi)", { s: 12, c: DIM });
    s += btn(CX1 - 150, CY1 - 64, 130, 48, "Cancel", "home.close", null, "gray");
    return s;
  }

  /* ---------------- Alarms / Targets ---------------- */
  function scrAlarm1() {
    var sc = S.screen, p = sc.p, d = sc.draft, s = '<rect x="' + CX0 + '" y="' + CY0 + '" width="' + (CX1 - CX0) + '" height="' + (CY1 - CY0) + '" fill="#26282c"/>';
    s += '<text x="' + ((CX0 + CX1) / 2) + '" y="' + (CY0 + 40) + '" text-anchor="middle" font-size="24" font-weight="700" fill="' + WHITE + '" ' + FF + ">" + labSvg(p, 24) + " " + esc("Alarms / Targets") + "</text>";
    s += iconBtn(CX0 + 36, CY0 + 34, "return", sc.from === "all" ? "al.all" : "home.close");
    if (sc.from !== "all") {
      var tabs = [["alarm", "Alarms / Targets"], ["intv", "Intervals / Averaging"]].concat(EXT.tileTabs ? EXT.tileTabs(p) : []);
      tabs.forEach(function (t, i) { s += btn(CX0 + 90 + i * 178, CY0 + 56, 172, 30, t[1], "tile.tab", t[0], (sc.tab || "alarm") === t[0] ? "sel" : "dark", { s: 12 }); });
      if (sc.tab && sc.tab !== "alarm") return s + (EXT.screens["tile." + sc.tab] ? EXT.screens["tile." + sc.tab](sc) : "");
    }
    if (P[p].fixed || P[p].noAlarm) {
      s += txt((CX0 + CX1) / 2, CY0 + 200, p === "HPI" ? "HPI alarm limit (85) is not adjustable." : "This parameter has no alarm/target settings.", { s: 18, a: "middle" });
      s += txt((CX0 + CX1) / 2, CY0 + 232, p === "HPI" ? "HPI has no target range (Edwards default, not configurable)." : "Eadyn is a non-alarming parameter.", { s: 15, a: "middle", c: DIM });
      s += btn(CX0 + 40, CY0 + 300, 260, 60, "Scale " + S.scales[p][0] + " – " + S.scales[p][1], "scale.open", p, "blue", { s: 15 });
      return s;
    }
    s += checkbox(CX0 + 60, CY0 + 120, d.target, "al.tgt", null, "Target");
    s += '<g data-a="al.aud" class="hb"><rect x="' + (CX0 + 60) + '" y="' + (CY0 + 180) + '" width="190" height="56" rx="6" fill="url(#gBtn)" stroke="#1d1f22"/><path d="M' + (CX0 + 80) + " " + (CY0 + 222) + " v-12 a12 12 0 0 1 24 0 v12 l4 4 h-32 Z" + '" fill="' + (d.audible ? "#17191c" : "#888") + '"/>' + (d.audible ? "" : '<path d="M' + (CX0 + 76) + " " + (CY0 + 192) + " l36 36" + '" stroke="#d9262f" stroke-width="3"/>') + txt(CX0 + 120, CY0 + 214, "Audible Alarm", { s: 14, w: 700, c: "#17191c" }) + "</g>";
    s += txt(CX0 + 60, CY0 + 276, d.audible ? "Bật âm báo khi vượt ngưỡng đỏ" : "Tắt âm (vẫn báo bằng hình)", { s: 12, c: DIM });
    // thanh màu dọc
    var bx = CX0 + 400, by0 = CY0 + 90, by1 = CY1 - 120, bw = 60;
    var seg = d.target ? [RED, YEL, GREEN, YEL, RED] : [RED, "#5a5d63", "#5a5d63", "#5a5d63", RED], sh = (by1 - by0) / 5;
    for (var i = 0; i < 5; i++) s += '<rect x="' + bx + '" y="' + (by0 + i * sh) + '" width="' + bw + '" height="' + sh + '" fill="' + seg[4 - i] + '" stroke="#000"/>';
    var names = ["Low alarm (red zone)", "Low target", "High target", "High alarm (red zone)"];
    for (var k = 3; k >= 0; k--) {
      var yy = by0 + (4 - k) * sh;
      if (!d.target && (k === 1 || k === 2)) continue;
      s += '<line x1="' + (bx - 10) + '" y1="' + yy + '" x2="' + (bx + bw + 10) + '" y2="' + yy + '" stroke="#fff" stroke-width="2"/>';
      s += btn(bx + bw + 20, yy - 26, 100, 52, fmt(p, d.v[k]), null, null, "gray", { s: 22 });
      s += btn(bx + bw + 128, yy - 26, 48, 52, "▲", "al.inc", k, "blue", { s: 18 }) + btn(bx + bw + 182, yy - 26, 48, 52, "▼", "al.dec", k, "blue", { s: 18 });
      s += txt(bx - 18, yy + 5, names[k], { s: 12, a: "end", c: DIM });
    }
    s += txt(bx + bw / 2, by1 + 24, P[p].u, { s: 13, a: "middle", c: DIM });
    s += btn(CX0 + 40, CY1 - 80, 200, 52, "Edwards Default", "al.def", null, "blue", { s: 14 });
    s += iconBtn(CX1 - 130, CY1 - 54, "cancel", sc.from === "all" ? "al.all" : "home.close") + iconBtn(CX1 - 60, CY1 - 54, "enter", "al.ok");
    return s;
  }
  function scrAlarmAll() {
    var sc = S.screen, list = params().filter(function (p) { return S.al[p]; }), per = 8, pages = Math.ceil(list.length / per), pg = sc.page || 0;
    var s = menuFrame("settings", "Alarms / Targets", ["menu.tab", "settings"]);
    var x0 = CX0 + 16, y0 = CY0 + 110, cols = [x0 + 10, x0 + 150, x0 + 260, x0 + 370, x0 + 480, x0 + 590];
    ["Parameter", "Low alarm", "Low target", "High target", "High alarm", "Target"].forEach(function (h, i) { s += txt(cols[i], y0, h, { s: 13, w: 700, c: DIM }); });
    list.slice(pg * per, pg * per + per).forEach(function (p, r) {
      var y = y0 + 14 + r * 62, a = S.al[p];
      s += '<g data-a="al.edit" data-g="' + p + '" class="hb"><rect x="' + x0 + '" y="' + y + '" width="' + (CX1 - CX0 - 32) + '" height="54" rx="5" fill="' + (r % 2 ? "#2f3136" : "#36383d") + '"/>';
      s += '<text x="' + cols[0] + '" y="' + (y + 34) + '" font-size="18" font-weight="700" fill="' + WHITE + '" ' + FF + ">" + labSvg(p, 18) + "</text>";
      var colsC = [RED, YEL, YEL, RED];
      for (var k = 0; k < 4; k++) s += txt(cols[k + 1], y + 34, p === "HPI" && (k === 1 || k === 2) ? "N/A" : fmt(p, a.v[k]), { s: 18, c: a.target || k === 0 || k === 3 ? colsC[k] : GRAY });
      s += txt(cols[5], y + 34, p === "HPI" ? "–" : a.target ? "On" : "Off", { s: 16, c: a.target ? GREEN : GRAY }) + "</g>";
    });
    s += txt(CX0 + 20, CY1 - 26, "Page " + (pg + 1) + " of " + pages + " · chạm vào hàng để chỉnh", { s: 13, c: DIM });
    s += btn(CX1 - 400, CY1 - 64, 170, 48, "Edwards Default (all)", "al.defall", null, "blue", { s: 13 });
    s += btn(CX1 - 220, CY1 - 64, 90, 48, "▲", "al.page", -1, pg > 0 ? "gray" : "dis") + btn(CX1 - 120, CY1 - 64, 90, 48, "▼", "al.page", 1, pg < pages - 1 ? "gray" : "dis");
    return s;
  }

  /* ---------------- Monitoring mode ---------------- */
  function scrMode() {
    var s = menuFrame("tools", "Select Monitoring Mode", ["menu.tab", "tools"]);
    var ms = [["inv", "Invasive", "Swan-Ganz module\n(CCO, EDV, RVEF, SvO₂)"], ["mini", "Minimally-Invasive", "Pressure cable + FloTrac /\nAcumen IQ sensor (HPI)"], ["noninv", "Non-Invasive", "ClearSight module +\nAcumen IQ cuff (HPI)"]];
    var cw = (CX1 - CX0 - 60) / 3;
    ms.forEach(function (m, i) {
      var x = CX0 + 20 + i * (cw + 10), on = S.mode === m[0];
      s += '<g data-a="mode.pick" data-g="' + m[0] + '" class="hb"><rect x="' + x + '" y="' + (CY0 + 130) + '" width="' + cw + '" height="380" rx="8" fill="' + (on ? "#3e6f9e" : "#1b1c1f") + '" stroke="' + (on ? "#9fd3ff" : "#55585e") + '" stroke-width="3"/>';
      s += modeArt(m[0], x + cw / 2, CY0 + 250);
      s += txt(x + cw / 2, CY0 + 390, m[1], { s: 19, a: "middle", w: 700 });
      m[2].split("\n").forEach(function (l, j) { s += txt(x + cw / 2, CY0 + 424 + j * 20, l, { s: 13, a: "middle", c: DIM, raw: true }); });
      if (on) s += txt(x + cw / 2, CY0 + 492, "● đang dùng", { s: 13, a: "middle", c: "#9fd3ff" });
      s += "</g>";
    });
    return s;
  }
  function modeArt(k, x, y) {
    if (k === "inv") return '<path d="M' + (x - 60) + " " + (y + 40) + " C" + (x - 20) + " " + (y - 60) + " " + (x + 20) + " " + (y + 60) + " " + (x + 60) + " " + (y - 40) + '" stroke="#f2d21b" stroke-width="6" fill="none"/><circle cx="' + (x + 60) + '" cy="' + (y - 40) + '" r="8" fill="#f2d21b"/>' + txt(x, y + 80, "PA catheter", { s: 12, a: "middle", c: DIM });
    if (k === "mini") return '<rect x="' + (x - 50) + '" y="' + (y - 20) + '" width="100" height="40" rx="8" fill="#e9eef1"/><rect x="' + (x - 20) + '" y="' + (y - 34) + '" width="40" height="14" fill="#2fae3c"/><path d="M' + (x - 90) + " " + y + " H" + (x - 50) + " M" + (x + 50) + " " + y + " H" + (x + 90) + '" stroke="#ff3b30" stroke-width="5"/>' + txt(x, y + 80, "arterial line sensor", { s: 12, a: "middle", c: DIM });
    return '<rect x="' + (x - 22) + '" y="' + (y - 50) + '" width="44" height="90" rx="20" fill="#d9b8a3"/><rect x="' + (x - 26) + '" y="' + (y - 10) + '" width="52" height="22" rx="4" fill="#3d6f9e"/>' + txt(x, y + 80, "finger cuff", { s: 12, a: "middle", c: DIM });
  }

  /* ---------------- Zero & Waveform ---------------- */
  function scrZero() {
    var s = menuFrame("tools", "Zero & Waveform", ["menu.tab", "tools"]);
    if (S.mode === "noninv" && EXT.zeroNoninv) return s + EXT.zeroNoninv();
    if (S.mode === "noninv") {
      s += txt((CX0 + CX1) / 2, CY0 + 220, "Non-Invasive: ClearSight không cần zero cảm biến áp lực.", { s: 17, a: "middle" });
      s += txt((CX0 + CX1) / 2, CY0 + 252, "Dùng HRS Calibration (cảm biến tham chiếu tim) trong Clinical Tools.", { s: 15, a: "middle", c: DIM });
      return s;
    }
    var z = S.zero, x0 = CX0 + 14, y0 = CY0 + 110;
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="140" height="30" rx="4" fill="#5d6067"/>' + txt(x0 + 70, y0 + 21, "Invasive Pressure", { s: 13, a: "middle", w: 700 });
    s += '<rect x="' + x0 + '" y="' + (y0 + 30) + '" width="490" height="' + (CY1 - y0 - 44) + '" fill="#3b3d42" stroke="#55585e"/>';
    // Port 1
    s += txt(x0 + 16, y0 + 66, "Port 1: Pressure Transducer", { s: 17, w: 700 });
    ["ART"].forEach(function (k, i) { s += btn(x0 + 16 + i * 80, y0 + 80, 74, 38, "ART", null, null, "red", { s: 15 }); });
    s += txt(x0 + 120, y0 + 104, "(Acumen IQ / FloTrac: cổng 1 dành cho ART)", { s: 11, c: DIM });
    s += txt(x0 + 438, y0 + 64, z.at ? "Zeroed" : "Not zeroed", { s: 13, a: "middle", c: z.at ? WHITE : YEL }) + (z.at ? txt(x0 + 438, y0 + 80, fTime(tAt(z.at), false), { s: 12, a: "middle" }) + txt(x0 + 438, y0 + 95, fDate(tAt(z.at)).slice(0, 5), { s: 12, a: "middle" }) : "");
    s += '<rect x="' + (x0 + 16) + '" y="' + (y0 + 128) + '" width="320" height="86" fill="#000"/>' + txt(x0 + 20, y0 + 141, "Arterial", { s: 9 });
    s += wavePath("w-zero1", x0 + 20, y0 + 140, x0 + 332, y0 + 210, z.busy ? "flat" : "art", 30, 170);
    s += '<rect x="' + (x0 + 350) + '" y="' + (y0 + 128) + '" width="120" height="40" rx="4" fill="#000"/>' + txt(x0 + 410, y0 + 154, z.busy ? "0" : fmt("MAP", val("SYSART")), { s: 20, a: "middle", w: 700 });
    s += btn(x0 + 350, y0 + 172, 120, 42, z.busy ? "zeroing…" : "- 0 -", "zero.do", 1, z.busy ? "dis" : "gray", { s: 18 });
    // Port 2
    s += txt(x0 + 16, y0 + 258, "Port 2: " + (z.p2 ? "Pressure Transducer" : "None"), { s: 17, w: 700, c: z.p2 ? WHITE : GRAY });
    s += btn(x0 + 16, y0 + 272, 110, 38, z.p2 ? z.p2 + " >" : "None >", "zero.p2", null, z.p2 ? "blue" : "gray", { s: 15 });
    s += '<rect x="' + (x0 + 16) + '" y="' + (y0 + 320) + '" width="320" height="86" fill="' + (z.p2 ? "#000" : "#2a2b2f") + '"/>';
    if (z.p2) {
      var isPap = z.p2 === "PAP";
      s += txt(x0 + 20, y0 + 333, z.p2, { s: 9 }) + wavePath("w-zero2", x0 + 20, y0 + 332, x0 + 332, y0 + 402, z.busy2 ? "flat" : isPap ? "pap" : "cvp", isPap ? 0 : -2, isPap ? 40 : 22);
      s += '<rect x="' + (x0 + 350) + '" y="' + (y0 + 320) + '" width="120" height="40" rx="4" fill="#000"/>' + txt(x0 + 410, y0 + 346, z.busy2 ? "0" : isPap ? fmt("SYSPAP", val("SYSPAP")) + "/" + fmt("DIAPAP", val("DIAPAP")) : fmt("CVP", val("CVP")), { s: 20, a: "middle", w: 700 });
      s += btn(x0 + 350, y0 + 364, 120, 42, z.busy2 ? "zeroing…" : "- 0 -", "zero.do", 2, z.busy2 ? "dis" : "gray", { s: 18 });
      s += z.at2 ? txt(x0 + 438, y0 + 256, "Zeroed " + fTime(tAt(z.at2), false), { s: 12, a: "middle" }) : txt(x0 + 438, y0 + 256, "Not zeroed", { s: 12, a: "middle", c: YEL });
    }
    // Transmit
    var tx = x0 + 506;
    s += '<rect x="' + tx + '" y="' + (y0 + 30) + '" width="' + (CX1 - tx - 10) + '" height="' + (CY1 - y0 - 44) + '" rx="8" fill="#4a4c51" stroke="#5d6067"/>';
    s += txt(tx + (CX1 - tx - 10) / 2, y0 + 62, "Transmit Pressure", { s: 17, a: "middle", w: 700 });
    if (z.tx) { s += txt(tx + (CX1 - tx - 10) / 2, y0 + 110, "Sending Waveform", { s: 14, a: "middle" }) + txt(tx + (CX1 - tx - 10) / 2, y0 + 130, "Started: " + fTime(tAt(z.txAt), false), { s: 14, a: "middle" }) + txt(tx + (CX1 - tx - 10) / 2, y0 + 150, fDate(tAt(z.txAt)), { s: 14, a: "middle" }); }
    else s += txt(tx + (CX1 - tx - 10) / 2, y0 + 120, "Cáp Pressure-Out (cổng 9", { s: 12, a: "middle", c: DIM }) + txt(tx + (CX1 - tx - 10) / 2, y0 + 136, "mặt sau) → monitor đầu giường", { s: 12, a: "middle", c: DIM });
    var mx = tx + (CX1 - tx - 10) / 2;
    s += '<rect x="' + (mx - 36) + '" y="' + (y0 + 200) + '" width="72" height="52" rx="4" fill="#ddd" stroke="#666"/><rect x="' + (mx - 30) + '" y="' + (y0 + 206) + '" width="60" height="28" fill="#111"/><path d="M' + (mx - 28) + " " + (y0 + 222) + " l8 -8 l6 10 l8 -10 l6 8 l8 -6" + '" stroke="#ff3b30" fill="none" stroke-width="1.5"/>';
    s += '<path d="M' + mx + " " + (y0 + 252) + " V" + (y0 + 300) + " H" + (mx - 40) + '" stroke="#ddd" stroke-width="3" fill="none"/><rect x="' + (mx - 58) + '" y="' + (y0 + 292) + '" width="10" height="16" fill="#e0262d"/><rect x="' + (mx - 46) + '" y="' + (y0 + 292) + '" width="10" height="16" fill="#2a7fff"/><rect x="' + (mx - 34) + '" y="' + (y0 + 292) + '" width="10" height="16" fill="#f2d21b"/>';
    s += txt(mx - 60, CY1 - 40, "-0-", { s: 18, a: "middle", w: 700 }) + toggleSw(mx - 40, CY1 - 62, z.tx, "zero.tx", null, "", "") + '<path d="M' + (mx + 60) + " " + (CY1 - 38) + " c4 -18 8 -18 12 0 c2 -10 4 -10 6 0" + '" stroke="#2a7fff" stroke-width="2" fill="none"/>';
    return s;
  }

  /* ---------------- bàn phím số ---------------- */
  function renderKeypad() {
    var k = S.kp, x0 = 560, y0 = 130, w = 300, h = 470, s = "";
    s += '<rect x="' + NAV + '" y="0" width="' + (W - NAV) + '" height="' + H + '" fill="#000" opacity="0.45"/>';
    s += panel(x0, y0, w, h, { fill: "#3a3c41", rx: 10 });
    s += txt(x0 + w / 2, y0 + 28, k.title, { s: 15, a: "middle", w: 700 });
    s += '<rect x="' + (x0 + 16) + '" y="' + (y0 + 42) + '" width="' + (w - 32) + '" height="48" rx="4" fill="#26282c" stroke="#77797f"/>' + txt(x0 + w - 28, y0 + 74, (k.op ? k.op + " " : "") + (k.mask ? (k.str || "").replace(/./g, "•") : (k.str || "")) + "  " + (k.unit || ""), { s: 20, a: "end", w: 700 });
    var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", k.ops ? "<" : "", "0", k.ops ? ">" : ".", k.ops ? "≤" : "", k.ops ? "." : "", k.ops ? "≥" : "", "C", "⌫", "OK"];
    for (var i = 0; i < keys.length; i++) {
      var c = i % 3, r = Math.floor(i / 3), x = x0 + 20 + c * 88, y = y0 + 104 + r * 58;
      if (!keys[i]) continue;
      if (keys[i] === "OK") s += btn(x, y, 80, 50, "↵", "kp.ok", null, "green", { s: 24 });
      else s += btn(x, y, 80, 50, keys[i], "kp.key", keys[i], "gray", { s: 20 });
    }
    s += txt(x0 + w / 2, y0 + h - 14, "Range " + k.min + " – " + k.max + (k.unit ? " " + k.unit : ""), { s: 12, a: "middle", c: DIM });
    s += iconBtn(x0 + w - 4, y0 + 4, "cancel", "kp.cancel", null, 18);
    return s;
  }
  function openKP(o) { S.kp = Object.assign({ str: "" }, o); }

  /* ---------------- CVP, Patient, DVC, Events ---------------- */
  function scrPatient() {
    var s = menuFrame("tools", "Patient Data", ["menu.tab", "tools"]), p = S.patient, b = bsa();
    var rows = [["Patient ID", p.id, null], ["Age", p.age + " yr", "age"], ["Gender", p.sex, "sex"], ["Height", p.h + " cm", "h"], ["Weight", p.w + " kg", "w"], ["BSA (DuBois)", b.toFixed(2) + " m²", null]];
    rows.forEach(function (r, i) {
      var y = CY0 + 120 + i * 76;
      s += txt(CX0 + 120, y + 34, r[0], { s: 18, w: 700 });
      s += btn(CX0 + 330, y, 260, 54, r[1], r[2] ? "pt.edit" : null, r[2], r[2] ? "gray" : "dis", { s: 18 });
    });
    s += btn(CX0 + 120, CY1 - 80, 210, 54, "New Patient", "pt.new", null, "blue", { s: 16 });
    s += txt(CX0 + 350, CY1 - 46, "BSA dùng để tính CI, SVI, SVRI", { s: 13, c: DIM });
    return s;
  }
  function scrDVC() {
    var s = menuFrame("tools", "Derived Value Calculator", ["menu.tab", "tools"]), d = S.dvc;
    var ins = [["MAP", "mmHg"], ["CVP", "mmHg"], ["CO", "L/min"], ["HR", "bpm"], ["HGB", "g/dL"], ["SaO2", "%"], ["SvO2", "%"], ["PaO2", "mmHg"], ["PvO2", "mmHg"], ["MPAP", "mmHg"], ["PAWP", "mmHg"]];
    s += txt(CX0 + 30, CY0 + 116, "Inputs (chạm để nhập)", { s: 13, c: DIM });
    ins.forEach(function (r, i) {
      var y = CY0 + 124 + i * 50;
      s += txt(CX0 + 30, y + 30, r[0], { s: 16, w: 700 }) + btn(CX0 + 110, y + 4, 120, 40, d.v[r[0]] == null ? "--" : String(d.v[r[0]]), "dvc.edit", r[0], "gray", { s: 17 }) + txt(CX0 + 240, y + 30, r[1], { s: 12, c: DIM });
    });
    s += btn(CX0 + 300, CY0 + 124, 190, 52, "Calculate", "dvc.calc", null, "blue", { s: 16 });
    s += btn(CX0 + 506, CY0 + 124, 190, 52, "Lấy giá trị hiện tại", "dvc.fill", null, "gray", { s: 13 });
    s += '<rect x="' + (CX0 + 300) + '" y="' + (CY0 + 190) + '" width="' + (CX1 - CX0 - 314) + '" height="' + (CY1 - CY0 - 210) + '" rx="6" fill="#1b1c1f" stroke="#55585e"/>';
    if (d.out) {
      d.out.forEach(function (o, i) { var y = CY0 + 226 + i * 46; s += txt(CX0 + 316, y, o[0], { s: 15, w: 700 }) + txt(CX1 - 26, y, o[1], { s: 17, a: "end", c: o[1] === "--" ? GRAY : WHITE }) + txt(CX1 - 26, y + 16, o[2], { s: 11, a: "end", c: DIM, raw: true }); });
    } else s += txt(CX0 + 320, CY0 + 240, "Nhập giá trị rồi bấm Calculate.", { s: 14, c: DIM });
    return s;
  }
  function dvcCalc() {
    var v = S.dvc.v, b = bsa(), out = [];
    function ok() { for (var i = 0; i < arguments.length; i++) if (v[arguments[i]] == null) return false; return true; }
    function r(x, d) { return x.toFixed(d); }
    var CaO2 = ok("HGB", "SaO2") ? 1.38 * v.HGB * v.SaO2 / 100 + 0.0031 * (v.PaO2 || 0) : null;
    var CvO2 = ok("HGB", "SvO2") ? 1.38 * v.HGB * v.SvO2 / 100 + 0.0031 * (v.PvO2 || 0) : null;
    var sv = ok("CO", "HR") ? v.CO / v.HR * 1000 : null;
    out.push(["SV / SVI", sv ? r(sv, 0) + " / " + r(sv / b, 0) : "--", "mL/b, mL/b/m²"]);
    out.push(["CI", ok("CO") ? r(v.CO / b, 1) : "--", "L/min/m²"]);
    out.push(["CPO / CPI", ok("MAP", "CO") ? r(v.MAP * v.CO / 451, 2) + " / " + r(v.MAP * v.CO / 451 / b, 2) : "--", "W, W/m²"]);
    var svr = ok("MAP", "CVP", "CO") ? 80 * (v.MAP - v.CVP) / v.CO : null;
    out.push(["SVR / SVRI", svr ? r(svr, 0) + " / " + r(svr * b, 0) : "--", "dyne-s/cm⁵"]);
    out.push(["DO2 / DO2I", CaO2 && ok("CO") ? r(CaO2 * v.CO * 10, 0) + " / " + r(CaO2 * v.CO * 10 / b, 0) : "--", "mL O₂/min"]);
    out.push(["VO2 / VO2I", CaO2 && CvO2 && ok("CO") ? r((CaO2 - CvO2) * v.CO * 10, 0) + " / " + r((CaO2 - CvO2) * v.CO * 10 / b, 0) : "--", "mL O₂/min"]);
    out.push(["O2EI", CaO2 && CvO2 ? r((CaO2 - CvO2) / CaO2 * 100, 0) : "--", "%"]);
    out.push(["PVR", ok("MPAP", "PAWP", "CO") ? r(80 * (v.MPAP - v.PAWP) / v.CO, 0) : "--", "dyne-s/cm⁵"]);
    out.push(["LVSWI", sv && ok("MAP") ? r(sv / b * (v.MAP - (v.PAWP || 0)) * 0.0136, 1) : "--", "g-m/m²/beat"]);
    out.push(["RVSWI", sv && ok("MPAP", "CVP") ? r(sv / b * (v.MPAP - v.CVP) * 0.0136, 1) : "--", "g-m/m²/beat"]);
    S.dvc.out = out;
  }
  function scrEvents() {
    var sc = S.screen, s = menuFrame("tools", "Event Review", ["menu.tab", "tools"]);
    [["ev", "Events"], ["al", "Alarms"]].forEach(function (t, i) { s += btn(CX0 + 20 + i * 150, CY0 + 104, 140, 40, t[1], "evr.tab", t[0], sc.tab === t[0] ? "sel" : "blue", { s: 15 }); });
    var list = sc.tab === "ev" ? S.events : S.alarmLog, pg = sc.page || 0, per = 11;
    s += '<rect x="' + (CX0 + 20) + '" y="' + (CY0 + 152) + '" width="' + (CX1 - CX0 - 40) + '" height="' + (per * 46 + 10) + '" fill="#1b1c1f" stroke="#55585e"/>';
    if (!list.length) s += txt((CX0 + CX1) / 2, CY0 + 260, "Chưa có mục nào. Thử Zero, can thiệp, GDT, FRT hoặc chờ báo động.", { s: 14, a: "middle", c: DIM });
    list.slice(pg * per, pg * per + per).forEach(function (e, i) {
      var y = CY0 + 186 + i * 46;
      s += txt(CX0 + 36, y, fDate(tAt(e.tt)) + "  " + fTime(tAt(e.tt), true), { s: 14, c: DIM }) + txt(CX0 + 250, y, e.t2, { s: 15 });
      if (e.col) s += '<rect x="' + (CX0 + 232) + '" y="' + (y - 13) + '" width="10" height="16" fill="' + e.col + '"/>';
    });
    s += btn(CX1 - 200, CY1 - 56, 80, 44, "▲", "evr.page", -1, pg > 0 ? "gray" : "dis") + btn(CX1 - 110, CY1 - 56, 80, 44, "▼", "evr.page", 1, (pg + 1) * per < list.length ? "gray" : "dis");
    return s;
  }

  /* ---------------- HPI ---------------- */
  var HPI_THR = function () { var b = bsa(); return { SVV: [">=", 13], PPV: [">=", 13], SVI: ["<=", 30], CI: ["<=", 2], "dP/dt": ["<=", 480], SVR: ["<=", 1970 / b], MAP: ["<=", 72] }; };
  function smartCats() {
    var th = HPI_THR(), set = S.hpiSet;
    function hit2(k, v) { var t = th[k]; return v != null && (t[0] === ">=" ? v >= t[1] : v <= t[1]); }
    var pre = set.pre === "SVI" ? hit2("SVI", val("SVI")) : hit2(set.pre, val(set.pre));
    var con = set.con === "CI" ? hit2("CI", val("CI")) : hit2("dP/dt", val("dPdt"));
    var aft = hit2("SVR", val("SVR"));
    return { PRELOAD: pre, CONTRACTILITY: con, AFTERLOAD: aft };
  }
  function scrHPI() {
    var s = menuFrame("tools", null, ["menu.tab", "tools"]);
    var x0 = CX0 + 80, y = CY0 + 60, h = val("HPI");
    s += btn(x0, y, 50, 34, "", "hpi.view", "trend", S.hpiView === "trend" ? "sel" : "dark") + '<path d="M' + (x0 + 10) + " " + (y + 24) + " l8 -8 l7 5 l12 -12" + '" stroke="' + (S.hpiView === "trend" ? "#0d2236" : "#ddd") + '" stroke-width="2.4" fill="none"/>';
    s += btn(x0 + 52, y, 50, 34, "", "hpi.view", "rel", S.hpiView === "rel" ? "sel" : "dark") + '<path d="M' + (x0 + 77) + " " + (y + 8) + " v8 M" + (x0 + 64) + " " + (y + 16) + " h26 M" + (x0 + 64) + " " + (y + 16) + " v10 M" + (x0 + 90) + " " + (y + 16) + " v10" + '" stroke="' + (S.hpiView === "rel" ? "#0d2236" : "#ddd") + '" stroke-width="2.4" fill="none"/>';
    s += txt(x0 + 200, y + 30, "HPI", { s: 22, w: 700 }) + txt(x0 + 248, y + 32, fmt("HPI", h), { s: 32, w: 700, c: h > 85 ? RED : WHITE }) + txt(x0 + 300, y + 32, "/100", { s: 12 });
    s += '<g data-a="hpi.settings" class="hb"><circle cx="' + (CX1 - 30) + '" cy="' + (y + 17) + '" r="14" fill="transparent" stroke="#ddd" stroke-width="3" stroke-dasharray="4 3"/></g>';
    var cats = smartCats(), alertOn = h > 85 && S.hpiSet.smart;
    if (S.hpiView === "rel") {
      s += txt(CX1 - 200, y + 20, "% Change", { s: 12, a: "middle" }) + txt(CX1 - 200, y + 34, "5 min", { s: 12, a: "middle" });
      function nb(x, yy, p, w2) {
        w2 = w2 || 84;
        var v = val(p), d = valAgo(p, 300), pc = v != null && d ? Math.round((v - d) / Math.abs(d) * 100) : 0, st = status(p, v);
        return '<rect x="' + (x - w2 / 2) + '" y="' + yy + '" width="' + w2 + '" height="62" fill="#5e6168" stroke="' + (st === "warn" ? YEL : st === "alarm" ? RED : "#7a7d84") + '" stroke-width="2"/>' +
          '<text x="' + x + '" y="' + (yy + 17) + '" text-anchor="middle" font-size="12" fill="' + WHITE + '" ' + FF + ">" + labSvg(p, 12) + "</text>" + txt(x, yy + 46, fmt(p, v), { s: 26, a: "middle" }) + txt(x + w2 / 2 + 6, yy + 12, (pc >= 0 ? "" : "-") + Math.abs(pc) + "%", { s: 10 });
      }
      var cy0 = CY0 + 130, colX = { pre: CX0 + 150, con: CX0 + 380, aft: CX0 + 610 };
      [["pre", "Stroke Volume Variation", "PRELOAD", cats.PRELOAD], ["con", "Systolic Slope", "CONTRACTILITY", cats.CONTRACTILITY], ["aft", "Dynamic Arterial Elastance", "AFTERLOAD", cats.AFTERLOAD]].forEach(function (c) {
        var on = alertOn && c[3];
        s += '<rect x="' + (colX[c[0]] - 80) + '" y="' + (c[0] === "aft" ? cy0 + 120 : cy0 + 360) + '" width="160" height="' + (c[0] === "aft" ? CY1 - cy0 - 130 : CY1 - cy0 - 370) + '" fill="' + (on ? "#a3121b" : "#0c3e7a") + '"/>';
        s += txt(colX[c[0]], CY1 - 26, c[1], { s: 10, a: "middle" }) + txt(colX[c[0]], CY1 - 12, c[2], { s: 12, a: "middle", w: 700 });
      });
      var co = S.indexed ? "CI" : "CO", sv = S.indexed ? "SVI" : "SV", sr = S.indexed ? "SVRI" : "SVR";
      s += '<path d="M' + (CX0 + 380) + " " + (cy0 + 62) + " V" + (cy0 + 96) + " M" + (CX0 + 260) + " " + (cy0 + 96) + " H" + (CX0 + 610) + " V" + (cy0 + 130) + " M" + (CX0 + 260) + " " + (cy0 + 96) + " V" + (cy0 + 130) + " M" + (CX0 + 260) + " " + (cy0 + 192) + " V" + (cy0 + 220) + " M" + (CX0 + 150) + " " + (cy0 + 220) + " H" + (CX0 + 380) + " V" + (cy0 + 250) + " M" + (CX0 + 150) + " " + (cy0 + 220) + " V" + (cy0 + 250) + " M" + (CX0 + 380) + " " + (cy0 + 312) + " V" + (cy0 + 340) + " M" + (CX0 + 150) + " " + (cy0 + 340) + " H" + (CX0 + 610) + " V" + (cy0 + 370) + " M" + (CX0 + 150) + " " + (cy0 + 340) + " V" + (cy0 + 370) + " M" + (CX0 + 380) + " " + (cy0 + 340) + " V" + (cy0 + 370) + '" stroke="#fff" stroke-width="2" fill="none"/>';
      s += '<rect x="' + (CX0 + 300) + '" y="' + cy0 + '" width="170" height="62" fill="#5e6168" stroke="#7a7d84" stroke-width="2"/>' + txt(CX0 + 310, cy0 + 24, "SYS", { s: 11 }) + txt(CX0 + 368, cy0 + 26, fmt("SYSART", val("SYSART")), { s: 22, a: "end" }) + txt(CX0 + 310, cy0 + 52, "DIA", { s: 11 }) + txt(CX0 + 368, cy0 + 54, fmt("DIAART", val("DIAART")), { s: 22, a: "end" }) + txt(CX0 + 420, cy0 + 18, "MAP", { s: 11, a: "middle" }) + txt(CX0 + 420, cy0 + 48, fmt("MAP", val("MAP")), { s: 26, a: "middle", c: status("MAP") === "alarm" ? RED : WHITE });
      s += nb(CX0 + 260, cy0 + 130, co) + nb(CX0 + 610, cy0 + 130, sr) + nb(CX0 + 150, cy0 + 250, "PR") + nb(CX0 + 380, cy0 + 250, sv);
      s += '<g data-a="hpi.pp" class="hb">' + nb(CX0 + 150, cy0 + 370, S.hpiSet.pre === "PPV" ? "PPV" : "SVV") + "</g>" + nb(CX0 + 380, cy0 + 370, "dPdt") + nb(CX0 + 610, cy0 + 370, "Ea");
    } else {
      var rows = [["HPI", "HPI", null], ["PRELOAD", S.hpiSet.pre === "SVI" ? "SVI" : S.hpiSet.pre, cats.PRELOAD], ["AFTERLOAD", "SVR", cats.AFTERLOAD], ["CONTRACTILITY", S.hpiSet.con === "CI" ? "CI" : "dPdt", cats.CONTRACTILITY]];
      var rh = (CY1 - CY0 - 120) / 4;
      rows.forEach(function (r, i) {
        var yy = CY0 + 110 + i * rh, on = alertOn && r[2];
        s += '<rect x="' + (CX0 + 10) + '" y="' + yy + '" width="' + (CX1 - CX0 - 20) + '" height="' + (rh - 6) + '" fill="' + (on ? "#8e1018" : "#0b0c0e") + '" stroke="#2c2d31"/>';
        s += trendPlot(r[1], CX0 + 50, yy + 8, CX1 - 210, yy + rh - 16, { noLabel: true, click: false, tmin: 30 });
        s += txt(CX1 - 190, yy + 24, r[0], { s: 13, w: 700 }) + '<text x="' + (CX1 - 190) + '" y="' + (yy + 40) + '" font-size="11" fill="' + WHITE + '" ' + FF + ">" + labSvg(r[1], 11) + "</text>" + txt(CX1 - 110, yy + rh - 20, fmt(r[1], val(r[1])), { s: 36, a: "middle", c: r[0] === "HPI" && val("HPI") > 85 ? RED : WHITE });
      });
    }
    return s;
  }
  function popHPIAlert() {
    var x0 = 210, y0 = 150, w = 600, h = 430, s = '<rect x="' + NAV + '" y="0" width="' + (W - NAV) + '" height="' + H + '" fill="#000" opacity="0.5"/>', hv = val("HPI");
    s += panel(x0, y0, w, h, { fill: "#141518", stroke: "#cfd3d8", sw: 2, rx: 10 });
    s += txt(x0 + 250, y0 + 62, "HPI", { s: 34, a: "end", w: 700 }) + txt(x0 + 258, y0 + 66, fmt("HPI", hv), { s: 54, w: 700, c: RED }) + txt(x0 + 350, y0 + 62, "/100", { s: 30, w: 700 });
    s += iconBtn(x0 + w - 40, y0 + 40, "close", "hpi.ack");
    if (S.hpiSet.smart && S.mode !== "inv") {
      var cats = smartCats();
      ["PRELOAD", "AFTERLOAD", "CONTRACTILITY"].forEach(function (c, i) {
        var y = y0 + 100 + i * 66;
        s += '<rect x="' + (x0 + 6) + '" y="' + y + '" width="' + (w - 12) + '" height="60" fill="' + (cats[c] ? "#e2343f" : "#1f2024") + '"/>' + txt(x0 + w / 2, y + 42, c, { s: 30, a: "middle", w: 700 });
      });
      s += txt(x0 + w / 2, y0 + 330, "Review of patient hemodynamics recommended.", { s: 20, a: "middle" });
      s += btn(x0 + 130, y0 + 352, w - 260, 56, "Review Smart Trends", "hpi.review", "trend", "red", { s: 22, w: 400 });
    } else {
      s += txt(x0 + w / 2, y0 + 200, "Review of patient hemodynamics", { s: 26, a: "middle" }) + txt(x0 + w / 2, y0 + 236, "recommended.", { s: 26, a: "middle" });
      s += btn(x0 + 150, y0 + 320, w - 300, 64, "Review", "hpi.review", "rel", "red", { s: 26, w: 400 });
    }
    return s;
  }
  function scrHPISettings() {
    var s = menuFrame("tools", null, ["menu.tab", "tools"]), d = S.screen.draft;
    s += txt(CX0 + 30, CY0 + 120, "HPI Popup Settings", { s: 17, w: 700 });
    s += checkbox(CX0 + 40, CY0 + 140, d.always, "hpis.t", "always", "Always Show HPI") + checkbox(CX0 + 380, CY0 + 140, d.smart, "hpis.t", "smart", "Smart Alert");
    s += txt(CX0 + 30, CY0 + 220, "Smart Trend View Settings", { s: 17, w: 700 });
    var rows = [["% Change Threshold", "thr", [10, 15, 20], "%"], ["% Change Time Interval (Min)", "intv", [5, 10, 15, 30], ""], ["Preload Parameter", "pre", ["PPV", "SVV", "SVI"], ""], ["Contractility Parameter", "con", ["dP/dt", "CI"], ""]];
    rows.forEach(function (r, i) {
      var y = CY0 + 240 + i * 66;
      s += txt(CX0 + 40, y + 32, r[0], { s: 15, w: 700 });
      var bw = 300 / r[2].length;
      r[2].forEach(function (o, j) { s += btn(CX0 + 380 + j * bw, y + 4, bw - 4, 44, o + r[3], "hpis.set", r[1] + "|" + o, String(d[r[1]]) === String(o) ? "gray" : "blue", { s: 15 }); });
    });
    s += txt(CX0 + 40, CY0 + 538, "Afterload Parameter", { s: 15, w: 700 }) + btn(CX0 + 380, CY0 + 508, 296, 44, "SVR", null, null, "gray", { s: 15 });
    s += btn(CX0 + 30, CY1 - 64, 170, 48, "Restore Defaults", "hpis.def", null, "dark", { s: 14 }) + btn(CX1 - 260, CY1 - 64, 110, 48, "Cancel", "hpi.open", null, "dark", { s: 15 }) + btn(CX1 - 140, CY1 - 64, 110, 48, "OK", "hpis.ok", null, "dark", { s: 15 });
    return s;
  }

  /* ---------------- GDT ---------------- */
  function scrGdtMenu() {
    var g = S.screen, s = '<rect x="' + CX0 + '" y="' + CY0 + '" width="' + (CX1 - CX0) + '" height="' + (CY1 - CY0) + '" fill="#26282c"/>';
    s += panel(CX0 + 10, CY0 + 10, CX1 - CX0 - 20, CY1 - CY0 - 20, { fill: "#202124", rx: 10 });
    s += toggleSw(CX0 + 30, CY0 + 28, false, null, null, "On", "OFF") + btn(CX0 + 136, CY0 + 28, 50, 32, "❚❚", null, null, "dis", { s: 14 });
    s += txt(CX0 + 210, CY0 + 50, "GDT Tracking · chọn tối đa 4 thông số và đích", { s: 13, c: DIM });
    for (var i = 0; i < 4; i++) {
      var it = g.items[i], cx = CX0 + 100, cy = CY0 + 140 + i * 152, on = g.sel === i;
      var lbl = it ? '<text x="' + cx + '" y="' + (cy - 14) + '" text-anchor="middle" font-size="22" font-weight="700" fill="#17191c" ' + FF + ">" + labSvg(it.p, 22) + "</text>" : txt(cx, cy - 14, "Parameter", { s: 15, a: "middle", c: "#555" });
      s += '<g data-a="gdt.slot" data-g="' + i + '" class="hb"><circle cx="' + cx + '" cy="' + cy + '" r="62" fill="url(#gBtn)" stroke="' + (on ? "#29a8ff" : "#555") + '" stroke-width="' + (on ? 5 : 2) + '"/><rect x="' + (cx - 62) + '" y="' + (cy - 62) + '" width="124" height="62" fill="transparent"/>' + lbl + "</g>";
      s += '<g data-a="gdt.target" data-g="' + i + '" class="hb"><path d="M' + (cx - 60) + " " + (cy + 4) + " A62 62 0 0 0 " + (cx + 60) + " " + (cy + 4) + ' Z" fill="' + (it && it.val != null ? "#29a8ff" : "transparent") + '"/>' + txt(cx, cy + 30, it && it.val != null ? it.op + " " + it.val : "Target", { s: 15, a: "middle", w: 700, c: it && it.val != null ? "#08243f" : "#555" }) + "</g>";
      s += '<line x1="' + (cx - 60) + '" y1="' + (cy + 4) + '" x2="' + (cx + 60) + '" y2="' + (cy + 4) + '" stroke="#777"/>';
    }
    // bảng chọn thông số
    var px = CX0 + 210, py = CY0 + 80, pw = CX1 - px - 30;
    s += '<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="560" rx="8" fill="#2b2d31" stroke="#55585e"/>';
    s += btn(px + 6, py + 6, pw / 2 - 9, 38, "Recents", "gdt.tab", "rec", g.tab === "rec" ? "sel" : "dark", { s: 14 }) + btn(px + pw / 2 + 3, py + 6, pw / 2 - 9, 38, "Parameters", "gdt.tab", "par", g.tab === "par" ? "sel" : "dark", { s: 14 });
    if (g.tab === "par") {
      var list = params().filter(function (p) { return p !== "HPI" && p !== "Ea"; }).concat(["None"]);
      list.forEach(function (p, j) {
        var c = j % 3, r = Math.floor(j / 3), bw = (pw - 30) / 3, x = px + 10 + c * (bw + 5), y = py + 56 + r * 52;
        if (p === "None") s += btn(px + 10, y, pw - 20, 44, "None", "gdt.par", "None", "blue", { s: 16 });
        else s += '<g data-a="gdt.par" data-g="' + p + '" class="hb"><rect x="' + x + '" y="' + y + '" width="' + bw + '" height="44" rx="5" fill="#4c6a8a" stroke="#1d1f22"/><text x="' + (x + bw / 2) + '" y="' + (y + 29) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#fff" ' + FF + ">" + labSvg(p, 17) + "</text></g>";
      });
    } else {
      if (!S.gdtRecents.length) s += txt(px + pw / 2, py + 120, "Chưa có phiên GDT trước", { s: 14, a: "middle", c: DIM });
      S.gdtRecents.slice(0, 6).forEach(function (r, j) {
        s += btn(px + 10, py + 56 + j * 60, pw - 20, 52, r.map(function (it) { return labTxt(it.p) + (it.val != null ? " " + it.op + it.val : ""); }).join(" · "), "gdt.recent", j, "gray", { s: 13 });
      });
    }
    s += txt(px + 12, py + 548, "SV/SVI để trống đích → chế độ SV Optimization", { s: 12, c: DIM });
    s += btn(CX1 - 260, CY1 - 70, 110, 50, "OK", "gdt.start", null, g.items.some(Boolean) ? "gray" : "dis", { s: 17 }) + btn(CX1 - 140, CY1 - 70, 110, 50, "Cancel", "home.close", null, "gray", { s: 17 });
    return s;
  }
  function gdtPanel() {
    var g = S.gdt, x = CX0 + 150, y = CY0 + 8, s = "";
    s += '<rect x="' + x + '" y="' + y + '" width="190" height="46" rx="6" fill="#d9dbde" stroke="#888"/>';
    s += toggleSw(x + 8, y + 7, true, "gdt.end", null, "On", "OFF") + '<g data-a="gdt.pause" class="hb"><rect x="' + (x + 112) + '" y="' + (y + 7) + '" width="64" height="32" rx="6" fill="' + (g.paused ? "#f2d21b" : "url(#gBtn)") + '" stroke="#666"/>' + (g.paused ? '<path d="M' + (x + 136) + " " + (y + 13) + " l18 10 l-18 10 Z" + '" fill="#111"/>' : '<rect x="' + (x + 133) + '" y="' + (y + 14) + '" width="7" height="18" fill="#111"/><rect x="' + (x + 147) + '" y="' + (y + 14) + '" width="7" height="18" fill="#111"/>') + "</g>";
    s += txt(x + 210, y + 22, "GDT · " + mmss(g.total).replace(/:\d+$/, "") + " min", { s: 13, w: 700 }) + txt(x + 210, y + 40, g.paused ? "Paused" : "Tracking", { s: 12, c: g.paused ? YEL : "#29a8ff" });
    var opt = g.items.filter(function (it) { return (it.p === "SV" || it.p === "SVI") && it.val == null; })[0];
    if (opt) {
      s += btn(CX1 - 230, y, 220, 46, g.picking ? "Chạm vào trend SV…" : "+ Add SV target", "gdt.addtgt", null, g.picking ? "sel" : "blue", { s: 14 });
    } else if (g.pendingTgt) {
      s += btn(CX1 - 230, y, 220, 46, "✔ Accept " + labTxt(g.pendingTgt.p) + " ≥ " + g.pendingTgt.val, "gdt.accept", null, "green", { s: 14 });
    }
    return s;
  }

  /* ---------------- FRT ---------------- */
  function scrFRT() {
    var f = S.frt, s = menuFrame("tools", f.ph === "result" ? "Results" : "Fluid Responsiveness Test", f.ph === "setup" ? ["menu.tab", "tools"] : f.ph === "result" ? ["frt.new", null] : null);
    if (f.ph === "setup") {
      [["new", "New Test"], ["hist", "Historical Results"]].forEach(function (t, i) { s += btn(CX0 + 20 + i * 160, CY0 + 104, 150, 36, t[1], "frt.tab", t[0], f.tab === t[0] ? "sel" : "dark", { s: 13 }); });
      s += '<rect x="' + (CX0 + 20) + '" y="' + (CY0 + 140) + '" width="' + (CX1 - CX0 - 40) + '" height="' + (CY1 - CY0 - 160) + '" fill="#3b3d42" stroke="#55585e"/>';
      if (f.tab === "hist") {
        if (!f.hist.length) s += txt((CX0 + CX1) / 2, CY0 + 260, "Chưa có test nào cho bệnh nhân này.", { s: 15, a: "middle", c: DIM });
        f.hist.forEach(function (h, i) { s += btn(CX0 + 40, CY0 + 160 + i * 60, CX1 - CX0 - 80, 52, fTime(tAt(h.t), false) + " · " + (h.type === "plr" ? "Passive Leg Raise" : "Fluid Bolus") + " · " + h.par + " " + h.b.toFixed(1) + " → " + h.c.toFixed(1) + " (" + (h.d >= 0 ? "+" : "") + h.d.toFixed(1) + "%)", "frt.histshow", i, "gray", { s: 14 }); });
        return s;
      }
      var types = [["plr", "Passive Leg Raise"], ["bolus", "Fluid Bolus"]];
      types.forEach(function (t, i) {
        var x = CX0 + 60 + i * 300, y = CY0 + 170, on = f.type === t[0];
        s += '<g data-a="frt.type" data-g="' + t[0] + '" class="hb"><rect x="' + x + '" y="' + y + '" width="250" height="150" rx="8" fill="#26282c" stroke="' + (on ? "#7ee08a" : "#55585e") + '" stroke-width="' + (on ? 5 : 2) + '"/>';
        s += t[0] === "plr" ? '<path d="M' + (x + 60) + " " + (y + 90) + " l60 6 l40 -40 l14 8 l-40 44 l-74 4 Z" + '" fill="#3aa3c6"/><circle cx="' + (x + 58) + '" cy="' + (y + 82) + '" r="10" fill="#3aa3c6"/>' + txt(x + 180, y + 64, "45°", { s: 11, c: DIM }) : '<rect x="' + (x + 112) + '" y="' + (y + 30) + '" width="26" height="50" rx="5" fill="#d0e7f0"/><rect x="' + (x + 114) + '" y="' + (y + 56) + '" width="22" height="22" fill="#3aa3c6"/><path d="M' + (x + 125) + " " + (y + 80) + " v24" + '" stroke="#ccc" stroke-width="3"/>';
        s += txt(x + 125, y + 136, t[1], { s: 15, a: "middle", w: 700 }) + "</g>";
      });
      var pars = S.mode === "inv" ? ["SV", "SVI", "CO", "CI"] : ["SV", "SVI", "CO", "CI"];
      s += txt(CX0 + 260, CY0 + 370, "Select Parameter", { s: 14, a: "end", w: 700 });
      pars.forEach(function (p, i) { s += btn(CX0 + 280 + i * 92, CY0 + 346, 86, 40, p + (S.mode === "inv" ? "20s" : ""), "frt.par", p, f.par === p ? "sel" : "blue", { s: 15 }); });
      var durs = f.type === "plr" ? (S.mode === "inv" ? [180] : [60, 90, 120]) : [300, 600, 900];
      s += txt(CX0 + 260, CY0 + 430, "Select Challenge Duration", { s: 14, a: "end", w: 700 });
      if (durs.indexOf(f.dur) < 0) f.dur = durs[durs.length - 1];
      durs.forEach(function (d, i) { s += btn(CX0 + 280 + i * 110, CY0 + 406, 104, 40, d < 120 && d % 60 ? "1 min 30 s" : (d / 60) + " min", "frt.dur", d, f.dur === d ? "sel" : "blue", { s: 15 }); });
      s += '<g data-a="frt.base" class="hb"><rect x="' + (CX0 + 230) + '" y="' + (CY0 + 500) + '" width="250" height="52" rx="6" fill="url(#gBtn)" stroke="#1d1f22"/><circle cx="' + (CX0 + 262) + '" cy="' + (CY0 + 526) + '" r="15" fill="#111"/><path d="M' + (CX0 + 257) + " " + (CY0 + 517) + " l12 9 l-12 9 Z" + '" fill="#fff"/>' + txt(CX0 + 370, CY0 + 532, "Start Baseline", { s: 17, a: "middle", w: 700, c: "#111" }) + "</g>";
      s += txt(CX0 + 40, CY1 - 34, f.type === "plr" ? "Bệnh nhân nửa nằm nửa ngồi (45°) khi đo baseline; khi START: nằm ngửa, nâng chân 45° trong 5 giây." : "Đo baseline, sau đó bắt đầu truyền dịch và bấm START cùng lúc.", { s: 12, c: DIM });
      return s;
    }
    // biểu đồ đo
    var gx0 = CX0 + 70, gx1 = CX1 - 30, gy0 = CY0 + 110, gy1 = CY0 + 340, p = f.par, tmin = Math.max(4, Math.ceil(((f.tEnd || M.t) - f.t0) / 60) + 2);
    s += '<rect x="' + (CX0 + 20) + '" y="' + (CY0 + 96) + '" width="' + (CX1 - CX0 - 40) + '" height="270" fill="#000" stroke="#2c2d31"/>';
    var tEnd = M.t, tStart = tEnd - tmin * 60;
    function X(t) { return gx0 + (gx1 - gx0) * (t - tStart) / (tEnd - tStart); }
    if (f.bEnd) s += '<rect x="' + f1(X(f.t0)) + '" y="' + gy0 + '" width="' + f1(X(f.bEnd) - X(f.t0)) + '" height="' + (gy1 - gy0) + '" fill="#5b2a6e" opacity="0.8"/>';
    else s += '<rect x="' + f1(X(f.t0)) + '" y="' + gy0 + '" width="' + f1(X(M.t) - X(f.t0)) + '" height="' + (gy1 - gy0) + '" fill="#5b2a6e" opacity="0.5"/>';
    if (f.cStart) s += '<rect x="' + f1(X(f.cStart)) + '" y="' + gy0 + '" width="' + f1(X(f.cEnd || M.t) - X(f.cStart)) + '" height="' + (gy1 - gy0) + '" fill="#0d4f86" opacity="0.8"/>';
    s += trendPlot(p, gx0, gy0, gx1, gy1, { noLabel: true, click: false, tmin: tmin });
    s += '<text x="' + (CX0 + 26) + '" y="' + (gy0 + 120) + '" font-size="13" fill="' + WHITE + '" ' + FF + ">" + labSvg(p, 13) + "</text>";
    if (f.ph === "baseline" || f.ph === "count5" || f.ph === "challenge") {
      var left = f.ph === "baseline" ? f.bEndAt - M.t : f.ph === "count5" ? f.cStartAt - M.t : f.cEndAt - M.t;
      var lab = f.ph === "baseline" ? "Baseline Measurement" : f.ph === "count5" ? (f.type === "plr" ? "Raise legs to 45° now" : "Start bolus now") : (f.type === "plr" ? "Passive Leg Raise Measurement" : "Fluid Bolus Measurement");
      s += txt((CX0 + CX1) / 2, CY0 + 410, lab, { s: 20, a: "middle", w: 700 });
      s += '<circle cx="' + ((CX0 + CX1) / 2) + '" cy="' + (CY0 + 500) + '" r="52" fill="none" stroke="#3a3b40" stroke-width="10"/>' + txt((CX0 + CX1) / 2, CY0 + 512, mmss(left), { s: 32, a: "middle", w: 700 });
      if (f.ph === "challenge" && M.t - f.cStart >= f.dur * 0.5) s += btn((CX0 + CX1) / 2 - 90, CY1 - 90, 180, 56, "END NOW", "frt.endnow", null, "blue", { s: 18 });
      else s += btn((CX0 + CX1) / 2 - 90, CY1 - 90, 180, 56, "CANCEL", "frt.cancel", null, "gray", { s: 18 });
    } else if (f.ph === "baseDone") {
      s += '<rect x="' + (CX0 + 200) + '" y="' + (CY0 + 390) + '" width="320" height="56" rx="6" fill="#1b1c1f" stroke="#5b2a6e"/>' + txt(CX0 + 216, CY0 + 426, p + " Baseline", { s: 16 }) + '<rect x="' + (CX0 + 390) + '" y="' + (CY0 + 398) + '" width="120" height="40" rx="4" fill="#5b2a6e"/>' + txt(CX0 + 450, CY0 + 427, f.b.toFixed(P[p].d || 1), { s: 22, a: "middle", w: 700 });
      s += btn(CX0 + 120, CY1 - 110, 200, 60, "RESTART", "frt.base", null, "gray", { s: 18 }) + btn(CX1 - 320, CY1 - 110, 200, 60, "START", "frt.start", null, "green", { s: 20 });
      s += txt((CX0 + CX1) / 2, CY1 - 24, f.type === "plr" ? "Đặt bệnh nhân nằm ngửa và nâng chân 45° trong 5 giây sau khi bấm START." : "Bấm START khi bắt đầu truyền dịch.", { s: 13, a: "middle", c: DIM });
    } else if (f.ph === "result") {
      var dd = (f.c - f.b) / f.b * 100;
      s += '<rect x="' + (CX0 + 20) + '" y="' + (CY0 + 376) + '" width="' + (CX1 - CX0 - 40) + '" height="50" fill="#1b1c1f" stroke="#55585e"/>';
      s += txt(CX0 + 40, CY0 + 408, p + " Baseline", { s: 15 }) + '<rect x="' + (CX0 + 170) + '" y="' + (CY0 + 384) + '" width="110" height="34" rx="3" fill="#7d3a96"/>' + txt(CX0 + 225, CY0 + 408, f.b.toFixed(1), { s: 20, a: "middle", w: 700 });
      s += txt(CX0 + 340, CY0 + 408, p + " " + (f.type === "plr" ? "Leg Raise" : "Bolus"), { s: 15 }) + '<rect x="' + (CX0 + 500) + '" y="' + (CY0 + 384) + '" width="110" height="34" rx="3" fill="#1a6fb4"/>' + txt(CX0 + 555, CY0 + 408, f.c.toFixed(1), { s: 20, a: "middle", w: 700 });
      var gx = (CX0 + CX1) / 2, gy = CY1 - 60, R = 130;
      s += '<path d="' + arcPath(gx, gy, R, 26, Math.PI, 0) + '" fill="#55585e"/>';
      var a = Math.PI * (1 - clamp((dd - 5) / 15, 0, 1));
      s += '<path d="M' + f1(gx + (R - 30) * Math.cos(a)) + " " + f1(gy - (R - 30) * Math.sin(a)) + " L" + f1(gx + (R + 8) * Math.cos(a + 0.05)) + " " + f1(gy - (R + 8) * Math.sin(a + 0.05)) + " L" + f1(gx + (R + 8) * Math.cos(a - 0.05)) + " " + f1(gy - (R + 8) * Math.sin(a - 0.05)) + ' Z" fill="#fff"/>';
      s += txt(gx, gy - 20, (dd >= 0 ? "+" : "") + dd.toFixed(1) + " %", { s: 32, a: "middle", w: 700 }) + txt(gx - R - 10, gy + 4, "≤ +5%", { s: 12, a: "end" }) + txt(gx + R + 10, gy + 4, "≥ +20%", { s: 12 }) + txt(gx - R * 0.55, gy - R - 8, "+10%", { s: 12, a: "middle" }) + txt(gx + R * 0.55, gy - R - 8, "+15%", { s: 12, a: "middle" });
      s += txt(CX0 + 40, CY1 - 30, p + " Δ%", { s: 14 });
    }
    return s;
  }
  function frtTick() {
    var f = S.frt;
    if (f.ph === "baseline" && M.t >= f.bEndAt) { f.bEnd = M.t; f.b = avgOver(f.par, f.t0, M.t); f.ph = "baseDone"; }
    else if (f.ph === "count5" && M.t >= f.cStartAt) {
      f.ph = "challenge"; f.cStart = M.t; f.cEndAt = M.t + f.dur;
      if (f.type === "plr") M.plrUntil = f.cEndAt; else M.mod.d -= 0.3;
      logEv(f.type === "plr" ? "FRT: Passive Leg Raise started" : "FRT: Fluid Bolus started", "event");
    } else if (f.ph === "challenge" && M.t >= f.cEndAt) frtFinish();
  }
  function avgOver(p, t0, t1) {
    var a = M.hist.filter(function (h) { return h.t > t0 && h.t <= t1 && h.v[p] != null; });
    if (!a.length) return val(p) || 0;
    return a.reduce(function (s, h) { return s + h.v[p]; }, 0) / a.length;
  }
  function frtFinish() {
    var f = S.frt;
    f.cEnd = M.t; f.tEnd = M.t;
    var a = M.hist.filter(function (h) { return h.t > f.cStart && h.t <= f.cEnd; }), mx = 0;
    a.forEach(function (h) { if (h.v[f.par] > mx) mx = h.v[f.par]; });
    f.c = f.type === "plr" ? (mx || val(f.par)) : avgOver(f.par, f.cEnd - 120, f.cEnd);
    f.ph = "result";
    var d = (f.c - f.b) / f.b * 100;
    f.hist.unshift({ t: M.t, type: f.type, par: f.par, b: f.b, c: f.c, d: d, dur: f.dur });
    logEv("FRT result: " + f.par + " " + (d >= 0 ? "+" : "") + d.toFixed(1) + "%", "event");
  }

  /* ---------------- popup ---------------- */
  function popBox(title, w, h) {
    var x0 = (NAV + W) / 2 - w / 2, y0 = H / 2 - h / 2;
    return { x: x0, y: y0, s: '<rect x="' + NAV + '" y="0" width="' + (W - NAV) + '" height="' + H + '" fill="#000" opacity="0.45"/>' + panel(x0, y0, w, h, { fill: "#3a3c41", rx: 10 }) + (title ? txt(x0 + w / 2, y0 + 34, title, { s: 18, a: "middle", w: 700 }) : "") };
  }
  function renderPop() {
    var p = S.pop, b, s = "";
    if (p.k === "hpiAlert") return popHPIAlert();
    if (EXT.pops[p.k]) return EXT.pops[p.k](p);
    if (p.k === "lock") {
      b = popBox("Lock Screen", 420, 330); s = b.s;
      [["1", "1 min"], ["10", "10 min"], ["20", "20 min"], ["-1", "Remain Locked"]].forEach(function (o, i) { s += btn(b.x + 60, b.y + 60 + i * 60, 300, 50, o[1], "lock.set", o[0], "gray", { s: 17 }); });
      s += iconBtn(b.x + 396, b.y + 24, "cancel", "pop.close", null, 16);
      return s;
    }
    if (p.k === "unlock") { b = popBox("Screen Locked", 420, 220); s = b.s + txt(b.x + 210, b.y + 80, "Màn hình đang khóa, chạm không có tác dụng.", { s: 14, a: "middle", c: DIM }) + btn(b.x + 80, b.y + 120, 260, 56, "Unlock Screen", "lock.off", null, "gray", { s: 18 }) + iconBtn(b.x + 396, b.y + 24, "cancel", "pop.close", null, 16); return s; }
    if (p.k === "bright" || p.k === "vol") {
      b = popBox(p.k === "bright" ? "Brightness" : "Alarm Volume", 460, 220); s = b.s;
      var cur = p.k === "bright" ? S.bright : S.vol;
      for (var i = 0; i <= 5; i++) {
        if (p.k === "bright" && i === 0) continue;
        s += '<g data-a="' + p.k + '.set" data-g="' + i + '" class="hb"><rect x="' + (b.x + 40 + i * 64) + '" y="' + (b.y + 140 - i * 14) + '" width="52" height="' + (20 + i * 14) + '" rx="3" fill="' + (i <= cur && i > 0 ? "#29a8ff" : "#202124") + '" stroke="#77797f"/></g>';
      }
      if (p.k === "vol") s += txt(b.x + 72, b.y + 190, "Off", { s: 12, a: "middle", c: DIM });
      s += iconBtn(b.x + 436, b.y + 24, "cancel", "pop.close", null, 16);
      return s;
    }
    if (p.k === "avg") {
      b = popBox("CO/Pressure Averaging Time", 460, 200); s = b.s;
      [[5, "5 sec"], [20, "20 sec"], [300, "5 min"]].forEach(function (o, i) { s += btn(b.x + 30 + i * 136, b.y + 80, 126, 56, o[1], "avg.set", o[0], S.avg === o[0] ? "sel" : "blue", { s: 17 }); });
      s += txt(b.x + 230, b.y + 172, "Thời gian lấy trung bình của CO và các thông số áp lực", { s: 12, a: "middle", c: DIM });
      s += iconBtn(b.x + 436, b.y + 24, "cancel", "pop.close", null, 16);
      return s;
    }
    if (p.k === "tscale") {
      b = popBox("Graphical Trend Time Scale", 520, 230); s = b.s;
      [5, 10, 15, 30, 60, 120].forEach(function (m, i) { s += btn(b.x + 24 + (i % 3) * 160, b.y + 60 + Math.floor(i / 3) * 70, 150, 56, m < 60 ? m + " min" : m / 60 + " hr", "tscale.set", m, S.tmin === m ? "sel" : "blue", { s: 17 }); });
      s += iconBtn(b.x + 496, b.y + 24, "cancel", "pop.close", null, 16);
      return s;
    }
    if (p.k === "tabinc") {
      b = popBox("Tabular Increment", 540, 170); s = b.s;
      [1, 5, 10, 30, 60].forEach(function (m, i) { s += btn(b.x + 20 + i * 102, b.y + 70, 94, 56, m + " min", "tabinc.set", m, S.tabInc === m ? "sel" : "blue", { s: 16 }); });
      s += iconBtn(b.x + 516, b.y + 24, "cancel", "pop.close", null, 16);
      return s;
    }
    if (p.k === "scale") {
      var sc = p.draft, q = p.p;
      b = popBox(null, 440, 300); s = b.s + '<text x="' + (b.x + 220) + '" y="' + (b.y + 36) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#fff" ' + FF + ">" + labSvg(q, 18) + " " + esc("Scale") + "</text>";
      [["Upper", 1], ["Lower", 0]].forEach(function (r, i) {
        var y = b.y + 70 + i * 80;
        s += txt(b.x + 40, y + 34, r[0], { s: 16, w: 700 }) + btn(b.x + 130, y, 120, 52, fmt(q, sc[r[1]]), null, null, "gray", { s: 20 }) + btn(b.x + 262, y, 56, 52, "▲", "scale.inc", r[1], "blue") + btn(b.x + 326, y, 56, 52, "▼", "scale.dec", r[1], "blue");
      });
      s += iconBtn(b.x + 320, b.y + 262, "cancel", "pop.close") + iconBtn(b.x + 390, b.y + 262, "enter", "scale.ok");
      return s;
    }
    if (p.k === "interv") return popInterv();
    if (p.k === "msg") {
      var lines = p.lines || [], hh = 140 + lines.length * 22;
      b = popBox(p.title, 620, hh); s = b.s;
      lines.forEach(function (l, i) { s += txt(b.x + 30, b.y + 76 + i * 22, l, { s: 14, c: i === 0 && p.lead ? WHITE : "#dfe3e8" }); });
      if (p.cancel) s += btn(b.x + 170, b.y + hh - 62, 130, 46, "OK", p.ok || "pop.close", p.okg || null, "gray", { s: 16 }) + btn(b.x + 320, b.y + hh - 62, 130, 46, "Cancel", "pop.close", null, "blue", { s: 16 });
      else s += btn(b.x + 250, b.y + hh - 62, 120, 46, "OK", p.ok || "pop.close", p.okg || null, "gray", { s: 16 });
      return s;
    }
    if (p.k === "ev") {
      var e = p.e; b = popBox("Intervention", 460, 220); s = b.s;
      s += '<rect x="' + (b.x + 30) + '" y="' + (b.y + 66) + '" width="14" height="28" fill="' + e.col + '"/>' + txt(b.x + 56, b.y + 88, e.t2, { s: 16, w: 700 }) + txt(b.x + 56, b.y + 116, fDate(tAt(e.tt)) + "  " + fTime(tAt(e.tt), true), { s: 14, c: DIM });
      s += btn(b.x + 170, b.y + 150, 120, 46, "OK", "pop.close", null, "gray");
      return s;
    }
    if (p.k === "mode") {
      b = popBox("Change Monitoring Mode?", 560, 230); s = b.s;
      s += txt(b.x + 280, b.y + 84, "Chuyển sang " + MODES[p.m].name + ": theo dõi hiện tại sẽ dừng,", { s: 15, a: "middle" }) + txt(b.x + 280, b.y + 108, "ô thông số đặt lại theo mặc định của chế độ mới.", { s: 15, a: "middle" });
      s += btn(b.x + 110, b.y + 150, 160, 50, "Continue", "mode.ok", p.m, "gray") + btn(b.x + 290, b.y + 150, 160, 50, "Cancel", "pop.close", null, "blue");
      return s;
    }
    return "";
  }
  var INTV = {
    intervention: { name: "Intervention", col: "#2fae3c", items: ["Inotrope", "Vasodilator", "Vasopressor"], det: ["Start", "Stop", "Increase", "Decrease"] },
    positional: { name: "Positional", col: PURPLE, items: ["Passive Leg Raise", "Trendelenburg"], det: null },
    fluids: { name: "Fluids", col: "#2a7fff", items: ["Red Blood Cells", "Colloid", "Crystalloid"], det: ["100", "250", "500", "750", "1000"] },
    event: { name: "Event", col: YEL, items: ["Intubation", "Extubation", "Induction", "Incision", "Cannulation", "CPB", "Cross Clamp", "Cardioplegia", "Zero Flow"], det: null },
    custom: { name: "Custom", col: "#9aa0a8", items: ["Custom Event"], det: null }
  };
  function popInterv() {
    var p = S.pop, b = popBox("Intervention Analysis", 640, 520), s = b.s;
    var cats = Object.keys(INTV);
    cats.forEach(function (c, i) {
      var on = p.cat === c;
      s += '<g data-a="iv.cat" data-g="' + c + '" class="hb"><rect x="' + (b.x + 20 + i * 122) + '" y="' + (b.y + 56) + '" width="114" height="46" rx="5" fill="' + (on ? "url(#gSel)" : "#2b2d31") + '" stroke="' + INTV[c].col + '" stroke-width="3"/>' + txt(b.x + 77 + i * 122, b.y + 85, INTV[c].name, { s: 14, a: "middle", w: 700, c: on ? "#0d2236" : WHITE }) + "</g>";
    });
    if (p.cat) {
      var it = INTV[p.cat];
      it.items.forEach(function (n, i) { s += btn(b.x + 20 + (i % 3) * 202, b.y + 120 + Math.floor(i / 3) * 58, 194, 50, n, "iv.item", n, p.item === n ? "sel" : "blue", { s: 14 }); });
      if (it.det && p.item) {
        var y = b.y + 120 + Math.ceil(it.items.length / 3) * 58 + 16;
        s += txt(b.x + 24, y + 4, p.cat === "fluids" ? "Volume (mL)" : "Detail", { s: 13, c: DIM });
        it.det.forEach(function (d, i) { s += btn(b.x + 20 + i * 122, y + 14, 114, 48, d, "iv.det", d, p.det === d ? "sel" : "gray", { s: 15 }); });
      }
      if (p.item) s += txt(b.x + 24, b.y + 448, "Đánh dấu lúc " + fTime(simNow(), true) + (p.det ? " · " + p.det + (p.cat === "fluids" ? " mL" : "") : ""), { s: 13, c: DIM });
    } else s += txt(b.x + 320, b.y + 200, "Chọn loại sự kiện để đánh dấu lên trend", { s: 15, a: "middle", c: DIM });
    var ready = p.cat && p.item && (!INTV[p.cat].det || p.det);
    s += iconBtn(b.x + 540, b.y + 474, "cancel", "pop.close") + (ready ? iconBtn(b.x + 600, b.y + 474, "enter", "iv.ok") : "");
    return s;
  }

  /* ---------------- render ---------------- */
  var root = null, svgEl = null, hooks = {};
  function render() {
    if (!root) return;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" role="application" aria-label="Màn hình HemoSphere HEM1 mô phỏng, bấm được" style="display:block;width:100%;height:auto;background:#000;filter:brightness(' + (0.55 + S.bright * 0.11) + ')">' + DEFS;
    s += '<rect width="' + W + '" height="' + H + '" fill="#000"/>';
    var sc = S.screen, focused = S.view.charAt(0) === "f";
    var content = "";
    if (sc) {
      var fn = { menu: function () { return (EXT.menuTabs[sc.tab] || { tools: scrTools, screens: scrScreens, settings: scrSettings, help: scrHelp }[sc.tab])(); }, psel: scrParamSel, alarm1: scrAlarm1, alarmAll: scrAlarmAll, mode: scrMode, zero: scrZero, patient: scrPatient, dvc: scrDVC, events: scrEvents, hpi: scrHPI, hpiset: scrHPISettings, gdtmenu: scrGdtMenu, frt: scrFRT }[sc.k] || EXT.screens[sc.k];
      content = fn() + renderTiles(true);
    } else if (focused) content = vFocused(S.view);
    else {
      var v = S.view;
      if (S.gdt && v !== "main" && v !== "trend") v = "trend";
      content = (v === "main" ? vMain() : v === "trend" ? vTrend(null, null, null, null, true) : v === "tabular" ? vTabular() : v === "split" ? vSplit() : v === "physio" ? (EXT.views.physio && EXT.views.physio()) || vPhysio() : v === "cockpit" ? vCockpit() : v === "relation" ? vRelation() : vGoal());
      content += renderTiles(v !== "main");
      if (S.gdt) content += gdtPanel();
      (EXT.overlay || []).forEach(function (f) { content += f(v) || ""; });
    }
    s += content + renderInfo() + renderNav();
    if (S.pop) s += renderPop();
    if (S.kp) s += renderKeypad();
    if (EXT.cover) s += EXT.cover() || "";
    if (S.flash > Date.now()) s += '<rect width="' + W + '" height="' + H + '" fill="#fff" opacity="0.6"/>';
    s += '<g id="hl"></g></svg>';
    root.innerHTML = s;
    svgEl = root.firstChild;
    drawWaves(true);
    if (hooks.afterRender) hooks.afterRender(svgEl);
  }

  /* ---------------- sóng huyết áp (animation riêng) ---------------- */
  function artShape(ph) {
    if (ph < 0.12) return Math.sin(ph / 0.12 * Math.PI / 2);
    var v = Math.exp(-(ph - 0.12) * 3.1);
    v -= 0.13 * Math.exp(-Math.pow((ph - 0.37) / 0.025, 2));
    v += 0.06 * Math.exp(-Math.pow((ph - 0.43) / 0.04, 2));
    return v;
  }
  function drawWaves() {
    if (!svgEl) return;
    var ws = svgEl.querySelectorAll("path[data-wave]");
    if (!ws.length) return;
    var now = Date.now() / 1000, pr = val("PR") || 75, period = 60 / pr;
    var sys = val("SYSART") || 120, dia = val("DIAART") || 70, svv = val("SVV") || 8, cvp = val("CVP") || 5;
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i], k = w.getAttribute("data-wave"), x0 = +w.getAttribute("data-x0"), x1 = +w.getAttribute("data-x1"), y0 = +w.getAttribute("data-y0"), y1 = +w.getAttribute("data-y1"), lo = +w.getAttribute("data-lo"), hi = +w.getAttribute("data-hi");
      var span = 5, n = Math.round((x1 - x0) / 3), d = "";
      for (var j = 0; j <= n; j++) {
        var t = now - span + span * j / n, v;
        var resp = 1 + (svv / 220) * Math.sin(2 * Math.PI * t / 4.6);
        if (k === "flat") v = 0;
        else if (k === "art") v = dia + (sys - dia) * resp * (artShape(((t / period) % 1 + 1) % 1) - 0.05) / 0.95;
        else if (k === "cvp") { var ph = ((t / period) % 1 + 1) % 1; v = cvp + 2.2 * Math.sin(2 * Math.PI * ph) * Math.exp(-ph) + 1.2 * Math.sin(2 * Math.PI * t / 4.6); }
        else { var ph2 = ((t / period) % 1 + 1) % 1; v = 12 + 14 * artShape(ph2); }
        var y = y1 - (clamp(v, lo, hi) - lo) / (hi - lo) * (y1 - y0);
        d += (j ? "L" : "M") + f1(x0 + (x1 - x0) * j / n) + " " + f1(y);
      }
      w.setAttribute("d", d);
    }
  }
  function waveLoop() { drawWaves(); requestAnimationFrame(waveLoop); }

  /* ---------------- hành động ---------------- */
  function closeAll() { S.screen = null; S.pop = null; S.kp = null; }
  function openMenu(tab) { S.pop = null; S.kp = null; S.screen = { k: "menu", tab: tab || "tools" }; }
  function msg(title, lines, o) { S.pop = Object.assign({ k: "msg", title: title, lines: lines }, o || {}); }
  var TOOLINFO = {
    ico: ["iCO (Intermittent CO)", ["Đo cung lượng tim ngắt quãng bằng pha loãng nhiệt (bolus), cần module Swan-Ganz", "và đầu dò nhiệt độ dịch bơm. Bản mô phỏng chưa có quy trình này."]],
    oxcal: ["Venous Oximetry Calibration", ["Hiệu chuẩn ScvO2/SvO2: In vitro (trước khi đặt catheter) hoặc In vivo", "(lấy máu tĩnh mạch so sánh). Bản mô phỏng chưa có quy trình này."]],
    bpcal: ["BP Calibration", ["Hiệu chuẩn huyết áp ClearSight theo giá trị tham chiếu (vd. huyết áp động mạch).", "Bản mô phỏng chưa có quy trình này."]],
    hrs: ["HRS Calibration", ["Hiệu chuẩn cảm biến tham chiếu tim (Heart Reference Sensor) cho ClearSight:", "đặt hai đầu HRS cùng độ cao rồi bấm Calibrate. Bản mô phỏng chưa có quy trình này."]],
    cthb: ["ctHb Tools", ["Công cụ ΔctHb cho đo oxy mô (ForeSight, StO2). Cần module oxy mô.", "Bản mô phỏng chưa có module này."]],
    ccotest: ["Patient CCO Cable Test", ["Kiểm tra tính toàn vẹn cáp CCO bệnh nhân (Swan-Ganz).", "Bản mô phỏng chưa có quy trình này."]]
  };
  var A = {
    "nav.home": function () { closeAll(); },
    "home.close": function () { S.screen = null; S.pop = null; },
    "nav.settings": function () { if (S.screen && S.screen.k === "menu") S.screen = null; else openMenu("tools"); },
    "nav.mode": function () { S.pop = null; S.screen = { k: "mode" }; },
    "nav.co": function () { S.coRun = !S.coRun; if (S.coRun) S.coStart = M.t; logEv(S.coRun ? "CO monitoring started" : "CO monitoring stopped"); },
    "nav.cs": function () { S.csStop = !S.csStop; logEv(S.csStop ? "ClearSight monitoring stopped" : "ClearSight monitoring started"); },
    "nav.resume": function () { S.nonPuls = null; logEv("Non-Pulsatile Mode Exited"); },
    "nav.zero": function () { S.pop = null; S.screen = { k: "zero" }; },
    "nav.interv": function () { S.pop = { k: "interv" }; },
    "nav.wave": function () { S.wave = !S.wave; },
    "nav.gdt": function () {
      if (S.gdt) { msg("End GDT Session?", ["Kết thúc phiên GDT tracking hiện tại.", "Time-In-Target: " + S.gdt.items.map(function (it) { return labTxt(it.p) + " " + (S.gdt.total ? Math.round(it.tin / S.gdt.total * 100) : 0) + "%"; }).join(", ")], { ok: "gdt.stop", cancel: true }); return; }
      S.pop = null; S.screen = { k: "gdtmenu", items: [null, null, null, null], sel: 0, tab: "par" };
    },
    "nav.patient": function () { S.pop = null; S.screen = { k: "patient" }; },
    "nav.silence": function () {
      if (S.silence > M.t) { S.silence = 0; return; }
      S.silence = M.t + 120; logEv("Audible alarms paused (2 min)");
    },
    "menu.tab": function (g) { openMenu(g); },
    "tool.open": function (g) {
      if (g === "mode") return A["nav.mode"]();
      if (g === "zero") return A["nav.zero"]();
      if (g === "patient") return A["nav.patient"]();
      if (g === "cvp") return openKP({ title: "Enter CVP", unit: "mmHg", min: 0, max: 50, dp: 0, cb: "cvp", str: String(S.cvp) });
      if (g === "dvc") { S.dvc = S.dvc || { v: {} }; S.screen = { k: "dvc" }; return; }
      if (g === "events") { S.screen = { k: "events", tab: "ev", page: 0 }; return; }
      if (g === "frt") { if (S.frt.ph === "result") S.frt.ph = "setup"; S.screen = { k: "frt" }; return; }
      if (g === "hpi") return A["hpi.open"]();
      if (EXT.tools[g]) return EXT.tools[g]();
      var ti = TOOLINFO[g]; if (ti) msg(ti[0], ti[1]);
    },
    "scr.n": function (g) { S.nKeys = +g; },
    "scr.view": function (g) { S.view = g; S.screen = null; },
    "tile.label": function (g) { S.pop = null; S.screen = { k: "psel", slot: +g }; },
    "gauge.label": function (g) { S.pop = null; S.screen = { k: "psel", slot: +g, gauge: true }; },
    "psel.pick": function (g) {
      var sc = S.screen, arr = sc.gauge ? S.gauges : S.keys, other = sc.gauge ? S.keys : S.gauges, old = arr[sc.slot];
      var i1 = arr.indexOf(g), i2 = other.indexOf(g);
      if (i1 >= 0) arr[i1] = old; else if (i2 >= 0) other[i2] = old;
      arr[sc.slot] = g; S.screen = null;
    },
    "tile.value": function (g) { if (!P[g]) return; S.pop = null; S.screen = { k: "alarm1", p: g, draft: { v: (S.al[g] ? S.al[g].v.slice() : []), target: S.al[g] ? S.al[g].target : false, audible: S.al[g] ? S.al[g].audible : false } }; },
    "tile.tab": function (g) { S.screen.tab = g; },
    "al.tgt": function () { var d = S.screen.draft; d.target = !d.target; },
    "al.aud": function () { var d = S.screen.draft; d.audible = !d.audible; },
    "al.inc": function (g) { alStep(+g, 1); }, "al.dec": function (g) { alStep(+g, -1); },
    "al.def": function () { var p = S.screen.p; S.screen.draft.v = P[p].al.slice(); S.screen.draft.target = !P[p].noTarget; },
    "al.ok": function () { var sc = S.screen; S.al[sc.p] = { v: sc.draft.v.slice(), target: sc.draft.target, audible: sc.draft.audible }; logEv("Alarms/Targets changed: " + labTxt(sc.p)); if (sc.from === "all") S.screen = { k: "alarmAll", page: sc.page || 0 }; else S.screen = null; },
    "al.all": function () { S.screen = { k: "alarmAll", page: S.screen && S.screen.page || 0 }; },
    "al.edit": function (g) { var pg = S.screen.page; A["tile.value"](g); if (S.screen) { S.screen.from = "all"; S.screen.page = pg; } },
    "al.page": function (g) { S.screen.page += +g; },
    "al.defall": function () { S.al = freshAlarms(); logEv("Alarms/Targets restored to Edwards default"); },
    "mode.pick": function (g) { if (g === S.mode) { S.screen = null; return; } S.pop = { k: "mode", m: g }; },
    "mode.ok": function (g) {
      S.mode = g; var m = MODES[g]; S.keys = m.keys.slice(); S.gauges = m.gauges.slice(); S.pop = null; S.screen = null; S.gdt = null; S.coRun = true; S.coStart = M.t; S.csStop = false; S.nonPuls = null;
      if (S.indexed) toIndex(true);
      M.cur = step20(); M.hist[M.hist.length - 1].v = M.cur; logEv("Monitoring mode: " + m.name);
    },
    "zero.do": function (g) {
      if (g == 1) { S.zero.busy = Date.now() + 2500; } else S.zero.busy2 = Date.now() + 2500;
    },
    "zero.p2": function () { S.zero.p2 = S.zero.p2 ? null : "CVP"; S.zero.at2 = null; logEv(S.zero.p2 ? "Port 2: CVP transducer connected" : "Port 2: none"); },
    "zero.tx": function () { S.zero.tx = !S.zero.tx; S.zero.txAt = M.t; logEv(S.zero.tx ? "Pressure-Out: sending waveform" : "Pressure-Out stopped"); },
    "kp.key": function (g) {
      var k = S.kp;
      if (g === "C") { k.str = ""; k.op = null; return; }
      if (g === "⌫") { k.str = k.str.slice(0, -1); return; }
      if ("<>≤≥".indexOf(g) >= 0) { k.op = g; return; }
      if (g === "." && (k.dp === 0 || k.str.indexOf(".") >= 0)) return;
      if (k.str.length < 6) k.str += g;
    },
    "kp.cancel": function () { S.kp = null; },
    "kp.ok": function () {
      var k = S.kp, v = parseFloat(k.str);
      if (isNaN(v) || v < k.min || v > k.max) { k.err = true; k.str = ""; return; }
      if (k.ops && !k.op) k.op = "≥";
      KPCB[k.cb](v, k); S.kp = null;
    },
    "pt.edit": function (g) {
      if (g === "sex") { S.patient.sex = S.patient.sex === "Male" ? "Female" : "Male"; return; }
      var o = { age: ["Age", "yr", 2, 120], h: ["Height", "cm", 12, 230], w: ["Weight", "kg", 2, 400] }[g];
      openKP({ title: o[0], unit: o[1], min: o[2], max: o[3], dp: 0, cb: "pt", key: g, str: String(S.patient[g]) });
    },
    "pt.new": function () { msg("New Patient", ["Xóa dữ liệu theo dõi và bắt đầu bệnh nhân mới.", "Thông số đặt lại, trend bắt đầu lại từ đầu."], { ok: "pt.newok", cancel: true }); },
    "pt.newok": function () { var snd = S.sound, ex = S.explain; reset(false); S.sound = snd; S.explain = ex; S.screen = { k: "patient" }; },
    "dvc.edit": function (g) { openKP({ title: g, unit: "", min: 0, max: g === "CO" ? 20 : g === "HGB" ? 25 : 300, dp: g === "CO" || g === "HGB" ? 1 : 0, cb: "dvc", key: g, str: S.dvc.v[g] != null ? String(S.dvc.v[g]) : "" }); },
    "dvc.fill": function () {
      var v = S.dvc.v;
      v.MAP = Math.round(val("MAP")); v.CVP = Math.round(val("CVP")); v.CO = val("CO") != null ? +val("CO").toFixed(1) : null; v.HR = Math.round(val("PR"));
      if (avail("ScvO2")) v.SvO2 = Math.round(val("ScvO2")); if (avail("SvO2")) v.SvO2 = Math.round(val("SvO2"));
      if (S.mode === "inv") v.MPAP = Math.round(val("MPAP"));
      if (v.HGB == null) v.HGB = 12; if (v.SaO2 == null) v.SaO2 = 98;
    },
    "dvc.calc": function () { dvcCalc(); },
    "evr.tab": function (g) { S.screen.tab = g; S.screen.page = 0; },
    "evr.page": function (g) { S.screen.page += +g; },
    "info.events": function () { A["tool.open"]("events"); },
    "info.lock": function () { S.pop = { k: (S.lock > M.t || S.lock === -1) ? "unlock" : "lock" }; },
    "lock.set": function (g) { S.lock = g === "-1" ? -1 : M.t + +g * 60; S.pop = null; },
    "lock.off": function () { S.lock = 0; S.pop = null; },
    "info.bright": function () { S.pop = { k: "bright" }; }, "bright.set": function (g) { S.bright = +g; },
    "info.vol": function () { S.pop = { k: "vol" }; }, "vol.set": function (g) { S.vol = +g; },
    "info.avg": function () { S.pop = { k: "avg" }; }, "set.avg": function () { S.pop = { k: "avg" }; }, "avg.set": function (g) { S.avg = +g; S.pop = null; logEv("Averaging time: " + (S.avg === 300 ? "5 min" : S.avg + " sec")); },
    "info.snap": function () { snapshot(); },
    "info.help": function () { if (hooks.help) hooks.help(); else msg("Help", ["Chạm vào các vùng để thao tác."]); },
    "status": function () { var m = statusMsgs(); if (m.length) S.msgI++; },
    "pop.close": function () { S.pop = null; },
    "tscale.open": function () { S.pop = { k: "tscale" }; }, "tscale.set": function (g) { S.tmin = +g; S.pop = null; },
    "tab.inc": function () { S.pop = { k: "tabinc" }; }, "tabinc.set": function (g) { S.tabInc = +g; S.pop = null; },
    "rel.enter": function (g) { var o = { SaO2: ["SaO2", "%", 0, 100, 0], PaO2: ["PaO2", "mmHg", 0, 700, 0], HGB: ["HGB", "g/dL", 4, 20, 1] }[g]; openKP({ title: o[0], unit: o[1], min: o[2], max: o[3], dp: o[4], cb: "rel", key: g, str: S.relv[g] != null ? String(S.relv[g]) : "" }); },
    "tr.scroll": function (g) { S.trOff = Math.max(0, Math.min(8000, (S.trOff || 0) + +g * S.tmin * 30)); },
    "tab.scroll": function (g) { S.tabOff = Math.max(0, S.tabOff + +g); },
    "scale.open": function (g) { S.pop = { k: "scale", p: g, draft: S.scales[g].slice() }; },
    "scale.inc": function (g) { scStep(+g, 1); }, "scale.dec": function (g) { scStep(+g, -1); },
    "scale.ok": function () { S.scales[S.pop.p] = S.pop.draft.slice(); S.pop = null; },
    "goal.int": function () { var o = [1, 5, 10, 15, 0]; S.goalInt = o[(o.indexOf(S.goalInt) + 1) % o.length]; },
    "set.index": function () { S.indexed = !S.indexed; toIndex(S.indexed); },
    "set.cvp": function () { A["tool.open"]("cvp"); },
    "set.demo": function () { msg("Demo Mode", ["Máy thật có Demo Mode với dữ liệu mẫu để đào tạo.", "Toàn bộ trang này đã là mô phỏng: dùng bảng Kịch bản dữ liệu", "bên cạnh màn hình để đổi tình huống bệnh nhân."]); },
    "set.export": function () { msg("Export Data", ["Máy thật xuất dữ liệu/ báo cáo GDT ra USB (cổng USB mặt phải/ sau).", "Bản mô phỏng: dùng nút chụp màn hình trên thanh thông tin để lưu ảnh PNG."]); },
    "help.msg": function () { var m = statusMsgs(); msg("Alarms / Faults / Alerts", m.length ? m.map(function (x) { return x.t; }) : ["Hiện không có báo động.", "Đỏ: báo động ưu tiên cao · vàng: ưu tiên trung bình · xanh dương: thông báo."]); },
    "help.screen": function () { A["info.help"](); },
    "help.ver": function () { msg("Versions", ["Mô phỏng HEM1 · bacsihoisuc.github.io", "Dựng theo HDSD HemoSphere Advanced Monitor v7.7 (DOC-0241320A)", "Không phải phần mềm của Edwards Lifesciences."]); },
    "help.keys": function () { msg("Parameter Glossary", ["CO/CI: cung lượng tim/ chỉ số tim · SV/SVI: thể tích nhát bóp", "SVV/PPV: biến thiên thể tích nhát bóp/ áp lực mạch (đáp ứng dịch)", "SVR/SVRI: sức cản mạch hệ thống · MAP: huyết áp trung bình", "dP/dt: độ dốc tâm thu (co bóp) · Eadyn: đàn hồi động mạch động", "HPI: chỉ số dự báo tụt huyết áp (0–100)"]); },
    "hpi.open": function () { if (!MODES[S.mode].hpi) return; S.pop = null; S.screen = { k: "hpi" }; },
    "hpi.view": function (g) { S.hpiView = g; },
    "hpi.ack": function () { S.pop = null; S.hpiAlert.ack = true; logEv("HPI alert acknowledged"); },
    "hpi.review": function (g) { S.pop = null; S.hpiAlert.ack = true; S.hpiView = g; S.screen = { k: "hpi" }; logEv("HPI alert reviewed"); },
    "hpi.pp": function () { S.hpiSet.pre = S.hpiSet.pre === "PPV" ? "SVV" : "PPV"; },
    "hpi.settings": function () { S.pop = null; S.screen = { k: "hpiset", draft: Object.assign({}, S.hpiSet) }; },
    "hpis.t": function (g) { S.screen.draft[g] = !S.screen.draft[g]; },
    "hpis.set": function (g) { var a = g.split("|"); var v = a[1]; S.screen.draft[a[0]] = isNaN(+v) ? v : +v; },
    "hpis.def": function () { S.screen.draft = { always: true, smart: true, thr: 15, intv: 10, pre: "SVV", con: "dP/dt" }; },
    "hpis.ok": function () { S.hpiSet = S.screen.draft; S.screen = { k: "hpi" }; },
    "gdt.slot": function (g) { var sc = S.screen; sc.sel = +g; sc.tab = "par"; },
    "gdt.tab": function (g) { S.screen.tab = g; },
    "gdt.par": function (g) {
      var sc = S.screen;
      if (g === "None") { sc.items[sc.sel] = null; return; }
      for (var i = 0; i < 4; i++) if (sc.items[i] && sc.items[i].p === g && i !== sc.sel) sc.items[i] = null;
      sc.items[sc.sel] = { p: g, op: null, val: null, tin: 0 };
      if (sc.sel < 3 && !sc.items[sc.sel + 1]) sc.sel++;
    },
    "gdt.target": function (g) {
      var sc = S.screen, it = sc.items[+g]; if (!it) { sc.sel = +g; return; }
      openKP({ title: labTxt(it.p) + " Target", unit: P[it.p].u, min: P[it.p].rng[0], max: P[it.p].rng[1], dp: P[it.p].d, ops: true, cb: "gdt", key: +g, op: it.op || "≥", str: it.val != null ? String(it.val) : "" });
    },
    "gdt.recent": function (g) { S.screen.items = S.gdtRecents[+g].map(function (it) { return Object.assign({}, it, { tin: 0 }); }).concat([null, null, null, null]).slice(0, 4); },
    "gdt.start": function () {
      var items = S.screen.items.filter(Boolean); if (!items.length) return;
      S.gdt = { items: items.map(function (it) { return Object.assign({}, it, { tin: 0 }); }), total: 0, paused: false, t0: M.t };
      S.gdtRecents.unshift(items.map(function (it) { return { p: it.p, op: it.op, val: it.val }; })); S.gdtRecents = S.gdtRecents.slice(0, 6);
      S.screen = null; S.view = "trend"; S.tmin = 15; logEv("GDT session started", "event");
    },
    "gdt.pause": function () { S.gdt.paused = !S.gdt.paused; logEv(S.gdt.paused ? "GDT session paused" : "GDT session resumed"); },
    "gdt.end": function () { A["nav.gdt"](); },
    "gdt.stop": function () { logEv("GDT session ended", "event"); S.gdt = null; S.pop = null; },
    "gdt.addtgt": function () { S.gdt.picking = !S.gdt.picking; },
    "gdt.pick": function (g, el, ev) {
      if (!S.gdt || !S.gdt.picking) return;
      var pt = svgPoint(ev), lo = +el.getAttribute("data-lo"), hi = +el.getAttribute("data-hi"), y0 = +el.getAttribute("data-y0"), y1 = +el.getAttribute("data-y1");
      var v = lo + (y1 - pt.y) / (y1 - y0) * (hi - lo);
      var tgt = Math.round(v * 0.9 * (P[g].d ? 10 : 1)) / (P[g].d ? 10 : 1);
      S.gdt.pendingTgt = { p: g, val: tgt, cursor: Math.round(v) }; S.gdt.picking = false;
    },
    "gdt.accept": function () { var pt = S.gdt.pendingTgt, it = gdtItem(pt.p); it.op = "≥"; it.val = pt.val; S.gdt.pendingTgt = null; logEv("SV Optimization target: " + labTxt(pt.p) + " ≥ " + pt.val); },
    "frt.tab": function (g) { S.frt.tab = g; },
    "frt.type": function (g) { S.frt.type = g; S.frt.dur = g === "plr" ? (S.mode === "inv" ? 180 : 120) : 300; },
    "frt.par": function (g) { S.frt.par = g; },
    "frt.dur": function (g) { S.frt.dur = +g; },
    "frt.base": function () { var f = S.frt; f.ph = "baseline"; f.t0 = M.t + M.acc; f.bEndAt = f.t0 + 60; f.bEnd = null; f.cStart = null; f.cEnd = null; f.tEnd = null; },
    "frt.start": function () { var f = S.frt; f.ph = "count5"; f.cStartAt = M.t + M.acc + 5; },
    "frt.cancel": function () { msg("Cancel Test?", ["Hủy test đáp ứng dịch đang chạy và quay lại màn New Test."], { ok: "frt.cancelok", cancel: true }); },
    "frt.cancelok": function () { S.frt.ph = "setup"; M.plrUntil = -1e9; S.pop = null; },
    "frt.endnow": function () { M.plrUntil = M.t; frtFinish(); },
    "frt.new": function () { S.frt.ph = "setup"; S.frt.tab = "new"; },
    "frt.histshow": function (g) { var h = S.frt.hist[+g]; msg("Test Summary", [(h.type === "plr" ? "Passive Leg Raise" : "Fluid Bolus") + " · " + fTime(tAt(h.t), true), "Parameter: " + h.par + " · Challenge: " + (h.dur / 60) + " min", "Baseline: " + h.b.toFixed(1) + " · Challenge: " + h.c.toFixed(1), "Δ%: " + (h.d >= 0 ? "+" : "") + h.d.toFixed(1) + "%"]); },
    "iv.cat": function (g) { S.pop.cat = g; S.pop.item = null; S.pop.det = null; },
    "iv.item": function (g) { S.pop.item = g; S.pop.det = null; },
    "iv.det": function (g) { S.pop.det = g; },
    "iv.ok": function () {
      var p = S.pop, c = INTV[p.cat], label = p.item + (p.det ? " – " + p.det + (p.cat === "fluids" ? " mL" : "") : "");
      S.events.unshift({ tt: M.t, t2: label, k: "interv", col: c.col });
      applyIntervention(p.cat, p.item, p.det); S.pop = null;
    },
    "ev.show": function (g) { var e = S.events.filter(function (x) { return String(x.tt) === String(g) && x.col; })[0]; if (e) S.pop = { k: "ev", e: e }; }
  };
  var KPCB = {
    rel: function (v, k) { S.relv[k.key] = v; },
    cvp: function (v) { S.cvp = Math.round(v); logEv("CVP entered: " + S.cvp + " mmHg"); },
    pt: function (v, k) { S.patient[k.key] = Math.round(v); },
    dvc: function (v, k) { S.dvc.v[k.key] = v; S.dvc.out = null; },
    gdt: function (v, k) { var it = S.screen.items[k.key]; it.val = v; it.op = k.op; }
  };
  function applyIntervention(cat, item, det) {
    var md = M.mod;
    if (cat === "intervention") {
      var sgn = det === "Start" || det === "Increase" ? 1 : det === "Decrease" ? -0.5 : 0;
      if (item === "Vasopressor") md.svr = det === "Stop" ? 0 : Math.max(0, md.svr + 380 * sgn);
      if (item === "Vasodilator") md.svr = det === "Stop" ? 0 : Math.min(0, md.svr - 260 * sgn);
      if (item === "Inotrope") { md.c = det === "Stop" ? 0 : Math.max(0, md.c + 0.3 * sgn); md.pr = md.c ? 8 : 0; }
    } else if (cat === "fluids") md.d -= (+det / 1000) * 0.75;
    else if (cat === "positional" && item === "Passive Leg Raise") M.plrUntil = M.t + 180;
  }
  function alStep(k, dir) {
    var p = S.screen.p, d = S.screen.draft.v, st = P[p].st || 1, r = P[p].rng;
    var nv = Math.round((d[k] + dir * st) / st) * st;
    nv = clamp(nv, r[0], r[1]);
    if (k > 0 && nv < d[k - 1]) return;
    if (k < 3 && nv > d[k + 1]) return;
    d[k] = P[p].d ? +nv.toFixed(P[p].d) : nv;
  }
  function scStep(k, dir) {
    var p = S.pop.p, d = S.pop.draft, st = (P[p].sc[1] - P[p].sc[0]) / 20;
    st = st >= 50 ? 50 : st >= 10 ? 10 : st >= 5 ? 5 : st >= 1 ? 1 : 0.1;
    var nv = +(d[k] + dir * st).toFixed(1);
    if (k === 1 && nv <= d[0]) return; if (k === 0 && nv >= d[1]) return;
    d[k] = nv;
  }
  function toIndex(on) {
    function sw(arr) { for (var i = 0; i < arr.length; i++) { for (var k in IDX) { if (on && arr[i] === k && avail(IDX[k])) arr[i] = IDX[k]; if (!on && arr[i] === IDX[k]) arr[i] = k; } } }
    sw(S.keys); sw(S.gauges);
  }
  function svgPoint(ev) {
    var pt = svgEl.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
    return pt.matrixTransform(svgEl.getScreenCTM().inverse());
  }
  function snapshot() {
    try {
      var src = new XMLSerializer().serializeToString(svgEl);
      var img = new Image();
      img.onload = function () {
        var c = document.createElement("canvas"); c.width = W; c.height = H;
        var x = c.getContext("2d"); x.drawImage(img, 0, 0);
        var a = document.createElement("a"); a.download = "HEM1-sim-" + fTime(simNow(), true).replace(/[: ]/g, "") + ".png"; a.href = c.toDataURL("image/png"); a.click();
      };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(src);
      S.flash = Date.now() + 180; logEv("Snapshot saved");
    } catch (e) { }
  }

  /* ---------------- vòng lặp ---------------- */
  var last = Date.now(), lastMsg = Date.now();
  function tick() {
    var now = Date.now(), dt = (now - last) / 1000; last = now;
    if (S.zero.busy && now > S.zero.busy) { S.zero.busy = 0; S.zero.at = M.t; logEv("FloTrac Sensor Zeroed (Port 1)"); }
    if (S.zero.busy2 && now > S.zero.busy2) { S.zero.busy2 = 0; S.zero.at2 = M.t; logEv("CVP transducer zeroed (Port 2)"); }
    if (!S.paused) advance(dt * (S.speed || 5));
    frtTick();
    EXT.tick.forEach(function (f) { f(now); });
    if (S.lock > 0 && S.lock <= M.t) S.lock = 0;
    if (now - lastMsg > 2000) { S.msgI++; lastMsg = now; }
    if (!S.alarmsOff && !S.demo && S.silence <= M.t && activeAlarms().some(function (a) { return S.al[a.p] ? S.al[a.p].audible : true; })) beep();
    if (!S.hold) render();
    if (hooks.tick) hooks.tick();
  }

  var silT = null, silLong = false;
  function onClick(ev) {
    if (silLong) { silLong = false; return; }
    var el = ev.target.closest ? ev.target.closest("[data-a]") : null;
    if (!el || !root.contains(el)) return;
    var a = el.getAttribute("data-a"), g = el.getAttribute("data-g");
    if (S.explain && hooks.explain) { hooks.explain(a, g, el); return; }
    var locked = (S.lock > M.t || S.lock === -1);
    if (locked && a !== "info.lock" && a !== "lock.off" && a !== "pop.close") { S.pop = { k: "unlock" }; render(); return; }
    var fn = A[a];
    if (!fn) return;
    fn(g, el, ev);
    render();
    if (hooks.action) hooks.action(a, g);
  }

  /* ---------------- API ---------------- */
  window.HEM1S = {
    mount: function (el) {
      root = el; reset(false); S.speed = 5; S.sound = false;
      el.addEventListener("click", onClick);
      el.addEventListener("pointerdown", function (ev) {
        if (S) S.hold = true;
        var sl = ev.target.closest ? ev.target.closest('[data-a="nav.silence"]') : null;
        if (sl && !S.explain) { silLong = false; clearTimeout(silT); silT = setTimeout(function () { silLong = true; S.pop = { k: "silexp" }; render(); if (hooks.action) hooks.action("nav.silencelong"); }, 5000); }
      });
      window.addEventListener("pointerup", function () { clearTimeout(silT); if (silLong) setTimeout(function () { silLong = false; }, 400); });
      window.addEventListener("pointerup", function () { setTimeout(function () { if (S) S.hold = false; }, 30); });
      window.addEventListener("pointercancel", function () { if (S) S.hold = false; });
      render(); setInterval(tick, 1000); requestAnimationFrame(waveLoop);
    },
    hooks: hooks, A: A, P: P, MODES: MODES, SCEN: SCEN,
    get S() { return S; }, get M() { return M; },
    render: render, labTxt: labTxt, val: val, fmt: fmt, status: status, EXT: EXT,
    X: { txt: txt, btn: btn, iconBtn: iconBtn, panel: panel, hit: hit, checkbox: checkbox, toggleSw: toggleSw, menuFrame: menuFrame, labSvg: labSvg, labTxt: labTxt, fmt: fmt, status: status, scol: scol,
      val: val, valAgo: valAgo, logEv: logEv, msg: msg, openKP: openKP, trendPlot: trendPlot, timeAxis: timeAxis, arcPath: arcPath, simNow: simNow, fTime: fTime, fDate: fDate, tAt: tAt, mmss: mmss,
      avail: avail, params: params, bsa: bsa, gauge: gauge, popBox: popBox, KPCB: KPCB, INTV: INTV, applyIntervention: applyIntervention, vPhysio: vPhysio, closeAll: closeAll, openMenu: openMenu,
      clamp: clamp, f1: f1, esc: esc, nz: nz, step20: step20, C: { W: W, H: H, NAV: NAV, CX0: CX0, CX1: CX1, CY0: CY0, CY1: CY1, TX: TX, TW: TW, GREEN: GREEN, YEL: YEL, RED: RED, WHITE: WHITE, GRAY: GRAY, BLUE: BLUE, DIM: DIM, INK: INK, PURPLE: PURPLE, FF: FF } },
    setScenario: function (k) { M.sc = k; M.scStart = M.t; M.mod = { svr: 0, d: 0, c: 0, pr: 0 }; logEv("Scenario: " + SCEN[k].name); render(); },
    setSpeed: function (x) { S.speed = x; },
    setSound: function (on) { S.sound = on; if (on) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch (e) { } } },
    resetAll: function () { var sp = S.speed, snd = S.sound, ex = S.explain; reset(false); S.speed = sp; S.sound = snd; S.explain = ex; render(); },
    skip: function (sec) { advance(sec); render(); }
  };
})();
