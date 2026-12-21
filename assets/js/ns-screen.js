/* Bác sĩ Hồi sức — NeuroSmart logO bấm được, phần Hướng dẫn sử dụng (mô phỏng đào tạo).
   Vẽ lại theo HDSD RAUMEDIC zwo-541 Rev 3 (GUI g3.22). Không phải phần mềm của hãng, không dùng cho bệnh nhân.
   Một SVG gồm vỏ máy, màn hình 1280x800 và phím cứng. Mọi vùng bấm có data-a / data-g. */
(function () {
  "use strict";
  var VW = 1340, VH = 960, SX = 30, SY = 28, W = 1280, H = 800;
  var FF = 'font-family="Roboto, Arial, Helvetica, sans-serif"';
  var RED = "#e8312f", YEL = "#f4e21c", GRN = "#3ecf5b", TEAL = "#1fb5b0", WHITE = "#ffffff", DIM = "#b9bec4", GRAYB = "#3b3d40", PANEL = "#cfd2d5";

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f1(n) { return Math.round(n * 10) / 10; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + (o.s || 18) + '"' + (o.a ? ' text-anchor="' + o.a + '"' : "") + (o.w ? ' font-weight="' + o.w + '"' : "") +
      ' fill="' + (o.c || WHITE) + '" ' + FF + (o.cls ? ' class="' + o.cls + '"' : "") + (o.st ? ' style="' + o.st + '"' : "") + ">" + (o.raw ? s : esc(s)) + "</text>";
  }
  function hit(a, g, x, y, w, h) { return '<rect data-a="' + a + '"' + (g != null ? ' data-g="' + esc(g) + '"' : "") + ' x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="transparent" class="hz"/>'; }
  function grp(a, g, inner) { return '<g data-a="' + a + '"' + (g != null ? ' data-g="' + esc(g) + '"' : "") + ' class="hb">' + inner + "</g>"; }
  function rect(x, y, w, h, fill, o) { o = o || {}; return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="' + (o.rx || 0) + '" fill="' + fill + '"' + (o.stroke ? ' stroke="' + o.stroke + '" stroke-width="' + (o.sw || 1) + '"' : "") + (o.cls ? ' class="' + o.cls + '"' : "") + (o.st ? ' style="' + o.st + '"' : "") + "/>"; }
  // nút tối có biểu tượng: x (huỷ), ok (xác nhận), go (xác nhận tiếp), < >, - +
  function dbtn(x, y, w, h, kind, a, g, o) {
    o = o || {};
    var s = rect(x, y, w, h, o.fill || GRAYB, { rx: 4 }), cx = x + w / 2, cy = y + h / 2;
    if (kind === "x") s += '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="#fff"/><path d="M' + (cx - 5) + " " + (cy - 5) + " l10 10 M" + (cx + 5) + " " + (cy - 5) + " l-10 10" + '" stroke="' + GRAYB + '" stroke-width="3"/>';
    else if (kind === "ok") s += '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="#fff"/><path d="M' + (cx - 6) + " " + cy + " l4 5 l8 -10" + '" stroke="' + GRAYB + '" stroke-width="3" fill="none"/>';
    else if (kind === "go") s += '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="#fff"/><path d="M' + (cx - 6) + " " + cy + " h10 M" + (cx) + " " + (cy - 5) + " l5 5 l-5 5" + '" stroke="' + GRAYB + '" stroke-width="3" fill="none"/>';
    else if (kind === "<") s += '<path d="M' + (cx + 5) + " " + (cy - 9) + " l-10 9 l10 9 Z" + '" fill="#fff"/>';
    else if (kind === ">") s += '<path d="M' + (cx - 5) + " " + (cy - 9) + " l10 9 l-10 9 Z" + '" fill="#fff"/>';
    else if (kind === "-") s += '<rect x="' + (cx - 10) + '" y="' + (cy - 2) + '" width="20" height="4" fill="#fff"/>';
    else if (kind === "+") s += '<rect x="' + (cx - 10) + '" y="' + (cy - 2) + '" width="20" height="4" fill="#fff"/><rect x="' + (cx - 2) + '" y="' + (cy - 10) + '" width="4" height="20" fill="#fff"/>';
    else if (kind === "pen") s += '<path d="M' + (cx - 8) + " " + (cy + 8) + " l2 -7 l10 -10 l5 5 l-10 10 Z" + '" fill="#fff"/>';
    else if (kind === "bin") s += '<path d="M' + (cx - 8) + " " + (cy - 6) + " h16 M" + (cx - 3) + " " + (cy - 9) + " h6 M" + (cx - 6) + " " + (cy - 4) + " v14 h12 v-14" + '" stroke="#fff" stroke-width="2.4" fill="none"/>';
    else if (kind === "txt") s += txt(cx, cy + 6, o.label, { s: o.s || 18, a: "middle", w: 500 });
    return a && !o.dis ? grp(a, g, s) : '<g opacity="' + (o.dis ? 0.45 : 1) + '">' + s + "</g>";
  }
  function field(x, y, w, h, label, o) {
    o = o || {};
    return rect(x, y, w, h, o.fill || "#fff", { rx: 2, stroke: "#9a9da1" }) + txt(x + (o.left ? 10 : w / 2), y + h / 2 + 7, label, { s: o.s || 18, a: o.left ? "start" : "middle", c: o.c || "#1d1f22" });
  }

  /* ---------------- cấu hình kênh ---------------- */
  // Bảng 16 HDSD: ngưỡng mặc định, dải chỉnh, khoảng cách tối thiểu
  var LIM = {
    ICP1: { lab: "ICP1", lo: 0, hi: 30, on: true, r: [-40, 400], d: 1, u: "mmHg", pr: "hi" },
    ICPA1: { lab: "ICPA1", lo: 0, hi: 20, on: false, r: [0, 400], d: 1, u: "mmHg", pr: "hi" },
    ICP2: { lab: "ICP2", lo: 0, hi: 30, on: true, r: [-40, 400], d: 1, u: "mmHg", pr: "hi" },
    ICPA2: { lab: "ICPA2", lo: 0, hi: 20, on: false, r: [0, 400], d: 1, u: "mmHg", pr: "hi" },
    SYS: { lab: "ART SYS", lo: 100, hi: 180, on: true, r: [-40, 400], d: 5, u: "mmHg", pr: "hi" },
    MAP: { lab: "ART MAP", lo: 80, hi: 140, on: true, r: [-40, 400], d: 5, u: "mmHg", pr: "hi" },
    DIA: { lab: "ART DIA", lo: 60, hi: 100, on: true, r: [-40, 400], d: 5, u: "mmHg", pr: "hi" },
    CVP: { lab: "CVP", lo: 0, hi: 20, on: true, r: [-40, 400], d: 1, u: "mmHg", pr: "hi" },
    CPP: { lab: "CPP", lo: 50, hi: 100, on: true, r: [0, 400], d: 1, u: "mmHg", pr: "med" },
    ICPT: { lab: "ICPT", lo: 0, hi: 30, on: true, r: [-40, 400], d: 1, u: "mmHg", pr: "hi" },
    pO2: { lab: "pO2", lo: 10, hi: 80, on: true, r: [0, 200], d: 1, u: "mmHg", pr: "hi" },
    T1: { lab: "T1", lo: 35.8, hi: 37.5, on: true, r: [15, 45], d: 0.1, u: "°C", pr: "med" },
    T2: { lab: "T2", lo: 35.8, hi: 37.5, on: true, r: [15, 45], d: 0.1, u: "°C", pr: "med" }
  };
  var LIMTABS = [["ICP1", "ICPA1", "ICP2", "ICPA2"], ["SYS", "MAP", "DIA", "CVP"], ["CPP", "ICPT", "pO2"], ["T1", "T2"]];
  var CFG = {
    pto_art: { name: "NEUROVENT-PTO ở P1/T1 + cảm biến huyết áp ở P2/T2", P1: "pto", P2: "art", tel: false },
    ptemp_art: { name: "NEUROVENT-P-TEMP ở P1/T1 + cảm biến huyết áp ở P2/T2", P1: "ptemp", P2: "art", tel: false },
    pto: { name: "Chỉ NEUROVENT-PTO ở P1/T1", P1: "pto", P2: null, tel: false },
    tel: { name: "Đo từ xa: Reader TDT1 readP + NEUROVENT-P-tel", P1: null, P2: null, tel: true }
  };
  var COLORS = ["#ffffff", "#d9b38c", "#c0c0c0", "#8a8a8a", "#f5a623", "#d28b3b", "#f4e21c", "#e8312f", "#f06292", "#9b59b6", "#f8bbd0", "#7fc8f8", "#3ecf5b", "#1fb5b0", "#9be37a", "#2a7fff"];

  var S, M;
  function freshLim() { var o = {}; Object.keys(LIM).forEach(function (k) { o[k] = { lo: LIM[k].lo, hi: LIM[k].hi, on: LIM[k].on }; }); return o; }
  function reset() {
    S = {
      power: "on", boot: 0, phase: "measure", cfg: "pto_art", p2pos: "ART", zeroART: true, view: "home",
      lim: freshLim(), clinicLim: null, keepLim: null, clinic: "ICU-07", patNo: 41, measNo: 1,
      modal: null, kb: null, toast: null, lock: false, audioPause: 0, audioOff: false, ack: {}, msgs: [], seen: {},
      bright: 4, keySound: true, liveScale: "Autoscale", trendScale: "Setup 1", scales: {}, trendSel: { ICP1: true, ICPT: true, pO2: true, T1: true, T2: true, ART: true, CPP: true, CVP: true },
      trendZoom: 3, trendOff: 0, markers: [], fwd: { OUT1: "inactive", OUT2: "inactive", REC: "inactive", active: false }, prxCol: [-1, 0, 0.3, 1], orxCol: [-1, 0, 0.3, 1],
      cppWin: 4, colors: { ICP1: TEAL, ICP2: "#7fc8f8", ICPT: "#f5a623", pO2: "#7fc8f8", ART: RED, CVP: "#2a7fff", T1: "#f5a623", T2: "#f5a623", CPP: "#9be37a" },
      admin: { mode: "Paused", min: 10, reminder: true, pw: "raumedic" }, battery: 94, plugged: true, storage: 69, usb: false, faults: {},
      explain: false, speed: 5, sound: false
    };
    M = { t: 0, acc: 0, base: Date.now() - 6 * 3600000, sc: "stable", scT: 0, x: { icp: 12, map: 88, po2: 26, t1: 37.1, t2: 36.9, hr: 82, amp: 3 }, hist: [], prxHist: [], cur: null, rng: 7, mod: { map: 0 } };
    prefill();
  }

  /* ---------------- mô hình ---------------- */
  function rnd() { M.rng = (M.rng * 1103515245 + 12345) % 2147483648; return M.rng / 2147483648; }
  function nz(a) { return (rnd() * 2 - 1) * a; }
  var SCEN = {
    stable: { name: "Ổn định", tg: function () { return { icp: 12, map: 88, po2: 26, t1: 37.1 }; } },
    icp: { name: "ICP tăng dần", tg: function (el) { var k = clamp(el / 1200, 0, 1); return { icp: 12 + 22 * k, map: 88 + 4 * k, po2: 26 - 8 * k, t1: 37.2 }; } },
    po2: { name: "pO2 mô não giảm", tg: function (el) { var k = clamp(el / 900, 0, 1); return { icp: 14, map: 86, po2: 26 - 19 * k, t1: 37.1 }; } },
    hypo: { name: "Tụt huyết áp, CPP giảm", tg: function (el) { var k = clamp(el / 900, 0, 1); return { icp: 15 + 3 * k, map: 88 - 32 * k, po2: 26 - 9 * k, t1: 37.1 }; } },
    fever: { name: "Sốt, nhiệt độ não tăng", tg: function (el) { var k = clamp(el / 900, 0, 1); return { icp: 13 + 3 * k, map: 90, po2: 25, t1: 37.1 + 1.6 * k }; } }
  };
  function stepMin() {
    var el = M.t - M.scT, tg = SCEN[M.sc].tg(el), x = M.x;
    function ap(k, v, tau) { x[k] += (v - x[k]) * (1 - Math.exp(-60 / tau)); }
    var osc = 9 * Math.sin(2 * Math.PI * M.t / 3000) + 5 * Math.sin(2 * Math.PI * M.t / 1100 + 1);
    ap("icp", tg.icp, 300); ap("map", tg.map + M.mod.map + osc, 120); ap("po2", tg.po2, 360); ap("t1", tg.t1, 600);
    var v = sampleNow(true);
    // PRx: tương quan ICP–ART; mô hình hóa theo khoảng cách CPP tới CPPopt (~75) + nhiễu
    var cpp = v.CPP, prx = clamp(0.0016 * Math.pow(cpp - 76, 2) - 0.22 + (x.icp > 22 ? 0.25 : 0) + nz(0.12), -1, 1);
    var orx = clamp(0.6 * prx + 0.1 + nz(0.1), -1, 1);
    v.PRx = prx; v.ORx = orx;
    return v;
  }
  function sampleNow(slow) {
    var x = M.x, v = {};
    v.ICP1 = x.icp + nz(slow ? 0.6 : 0.3);
    v.ICPA1 = clamp(1.5 + 0.22 * (v.ICP1 - 5), 1, 14) + nz(0.2);
    v.MAP = x.map + nz(slow ? 2 : 1);
    var pp = 44 + nz(2); v.DIA = v.MAP - pp / 3; v.SYS = v.DIA + pp;
    v.CPP = v.MAP - v.ICP1;
    v.pO2 = Math.max(0, x.po2 + nz(0.6)); v.AMP = 437 + Math.round(nz(8));
    v.T1 = x.t1 + nz(0.03); v.T2 = x.t2 + nz(0.03);
    v.ICPT = Math.round(x.icp + nz(0.8));
    v.CVP = 8 + nz(0.6);
    return v;
  }
  function prefill() {
    for (var i = 360; i > 0; i--) { M.t = -i * 60; var v = stepMin(); v.t = M.t; M.hist.push(v); }
    M.t = 0; M.cur = sampleNow(false);
  }
  function advance(sec) {
    var before = M.t;
    M.acc += sec;
    while (M.acc >= 1) {
      M.acc -= 1; M.t += 1;
      if (Math.floor(M.t / 60) !== Math.floor((M.t - 1) / 60)) { var v = stepMin(); v.t = M.t; M.hist.push(v); if (M.hist.length > 1500) M.hist.shift(); }
      if (M.t % 2 === 0) M.cur = sampleNow(false);
      evalAlarms(); battery();
    }
  }
  function nowMs() { return M.base + 6 * 3600000 + (M.t + M.acc) * 1000; }
  function fDT(ms) { var d = new Date(ms); return [d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()), pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds())]; }
  function hhmm(ms) { var d = new Date(ms); return pad(d.getHours()) + ":" + pad(d.getMinutes()); }

  /* ---------------- kênh đang đo ---------------- */
  function chans() {
    var c = CFG[S.cfg], out = [];
    if (S.phase !== "measure") return out;
    if (c.P1 && !S.faults.p1off) { out.push("ICP1"); out.push("T1"); if (c.P1 === "pto") out.push("pO2"); }
    if (c.P2 === "art") out.push(S.p2pos === "CVP" ? "CVP" : "ART");
    if (c.tel) out.push("ICPT");
    return out;
  }
  function has(k) { return chans().indexOf(k) >= 0; }
  function val(k) {
    var v = M.cur;
    if (!v) return null;
    if (k === "pO2" && S.faults.lwl) return null;
    if (k === "ICPT" && S.faults.reader) return null;
    if ((k === "SYS" || k === "MAP" || k === "DIA" || k === "CPP") && !has("ART")) return null;
    if (k === "CPP" && !has("ICP1")) return null;
    if ((k === "SYS" || k === "MAP" || k === "DIA") && S.zeroing) return 0;
    return v[k];
  }
  function fmt(v, d) { return v == null ? "---" : v.toFixed(d); }

  /* ---------------- báo động ---------------- */
  var watch = {};
  function limKeys() {
    var k = [];
    if (has("ICP1")) k.push("ICP1", "ICPA1");
    if (has("ART")) k.push("SYS", "MAP", "DIA");
    if (has("CVP")) k.push("CVP");
    if (has("ART") && has("ICP1")) k.push("CPP");
    if (has("ICPT")) k.push("ICPT");
    if (has("pO2")) k.push("pO2");
    if (has("T1")) k.push("T1");
    return k;
  }
  function evalAlarms() {
    limKeys().forEach(function (k) {
      var l = S.lim[k], v = val(k);
      var out = l.on && v != null && (v < l.lo || v > l.hi);
      watch[k] = out ? (watch[k] || 0) + 1 : 0;
      if (!out) S.ack[k] = false;
    });
    // thông báo kỹ thuật
    var m = [];
    function add(code, pri, ch, text) { m.push({ code: code, pri: pri, ch: ch, text: text }); }
    physAlarms().forEach(function (a) { add(a.code, LIM[a.k].pr === "hi" ? "hi" : "med", a.ch, a.text); });
    if (S.faults.p1off) add("S08", "med", "dev", "The multi parameter catheter ICP1 on P1 was disconnected from the device.");
    if (S.faults.lwl) add("T19", "med", "pO2", "The pO2 amplitude is critical. The oxygen partial pressure can not be measured. Check the catheter for correct connection.");
    if (S.faults.reader) add("S06", "med", "ICPT", "The reader was disconnected from the device.");
    if (S.battery <= 10 && !S.plugged) add("T05", "med", "dev", "Battery low, please recharge the battery.");
    if (S.storage >= 97) add("T99", "low", "dev", "The data storage is almost completely full. Save the data to the PC, otherwise the oldest data will basically be overwritten.");
    if (S.fwd.active && S.fwd.selftest) add("i", "low", "dev", "Forwarding self-test running.");
    S.msgs = m;
  }
  function physAlarms() {
    var a = [];
    limKeys().forEach(function (k) {
      if ((watch[k] || 0) >= 6) {
        var ch = k === "SYS" || k === "MAP" || k === "DIA" ? "ART" : k === "ICPA1" || k === "CPP" ? "ICP1" : k;
        var code = k === "T1" || k === "T2" ? "P02" : k === "CPP" ? "P03" : k === "pO2" ? "P04" : "P01";
        var v = val(k), l = S.lim[k];
        a.push({ k: k, ch: ch, code: code, text: LIM[k].lab + " " + (v < l.lo ? "below" : "above") + " limit (" + fmt(v, LIM[k].d < 1 ? 1 : (k === "T1" || k === "T2" ? 2 : 1)) + " " + LIM[k].u + ")" });
      }
    });
    return a;
  }
  function alarmOf(k) { return (watch[k] || 0) >= 6 && S.lim[k] && S.lim[k].on; }
  function topPri() {
    var p = "none";
    S.msgs.forEach(function (m) { if (m.pri === "hi") p = "hi"; else if (m.pri === "med" && p !== "hi") p = "med"; else if (m.pri === "low" && p === "none") p = "low"; });
    return p;
  }
  function audible() {
    if (S.audioOff || S.audioPause > M.t) return false;
    return S.msgs.some(function (m) { return (m.pri === "hi" || m.pri === "med") && !(m.code.charAt(0) === "P" ? S.ack[keyOfMsg(m)] : S.seen[m.code]); });
  }
  function keyOfMsg(m) { var k = physAlarms().filter(function (a) { return a.code === m.code && a.ch === m.ch; })[0]; return k ? k.k : ""; }
  function battery() {
    if (S.plugged) S.battery = Math.min(100, S.battery + 0.002 * S.speed / S.speed);
    else S.battery = Math.max(0, S.battery - 0.006);
  }

  /* ---------------- vẽ vỏ máy + phím cứng ---------------- */
  function housing() {
    var s = '<rect x="0" y="0" width="' + VW + '" height="' + VH + '" rx="38" fill="#1f63b8"/>';
    s += '<rect x="8" y="8" width="' + (VW - 16) + '" height="' + (VH - 16) + '" rx="32" fill="none" stroke="#4d8ad6" stroke-width="3"/>';
    s += '<rect x="' + (SX - 10) + '" y="' + (SY - 10) + '" width="' + (W + 20) + '" height="' + (H + 20) + '" rx="10" fill="#111"/>';
    // dải phím mềm (foil)
    var fy = SY + H + 22;
    s += '<rect x="44" y="' + fy + '" width="' + (VW - 88) + '" height="84" rx="8" fill="#c9ccd0" stroke="#8e939a"/>';
    // On/Off
    s += grp("hk.power", null, '<rect x="70" y="' + (fy + 12) + '" width="60" height="60" rx="6" fill="#e8eaec" stroke="#555"/><circle cx="100" cy="' + (fy + 42) + '" r="15" fill="none" stroke="#222" stroke-width="3"/><path d="M100 ' + (fy + 22) + ' v18" stroke="#222" stroke-width="3"/>');
    // LED
    var tp = topPri(), led = S.power !== "on" ? "#555" : tp === "hi" ? RED : tp === "med" || tp === "low" ? YEL : GRN;
    var ledBlink = S.power === "on" && (tp === "hi" || tp === "med");
    s += '<g transform="translate(170,' + (fy + 12) + ')"><path d="M30 4 L58 56 H2 Z" fill="#e8eaec" stroke="#555" stroke-width="2"/><circle cx="30" cy="38" r="8" fill="' + led + '"' + (ledBlink ? ' class="nblink" style="' + bst() + '"' : "") + '/><circle cx="12" cy="52" r="4" fill="' + (S.power === "on" ? (S.plugged ? GRN : "#7ae08a") : "#555") + '"' + (S.power === "on" && !S.plugged ? ' class="nblink"' : "") + "/></g>";
    s += txt(VW / 2, fy + 50, "NeuroSmart logO", { s: 24, a: "middle", w: 700, c: "#41464d" });
    s += txt(VW / 2, fy + 70, "mô phỏng đào tạo", { s: 12, a: "middle", c: "#5a6068" });
    // Alarm button
    s += '<g data-a="hk.alarm" class="hb hk-alarm"><rect x="' + (VW - 210) + '" y="' + (fy + 12) + '" width="60" height="60" rx="6" fill="' + YEL + '" stroke="#555"/><path d="M' + (VW - 192) + " " + (fy + 52) + " v-12 a12 12 0 0 1 24 0 v12 l4 4 h-32 Z" + '" fill="none" stroke="#222" stroke-width="2.6"/><path d="M' + (VW - 196) + " " + (fy + 24) + " l32 36 M" + (VW - 164) + " " + (fy + 24) + " l-32 36" + '" stroke="#222" stroke-width="2"/></g>';
    // Keylock
    s += grp("hk.lock", null, '<rect x="' + (VW - 120) + '" y="' + (fy + 12) + '" width="60" height="60" rx="6" fill="#e8eaec" stroke="#555"/><rect x="' + (VW - 102) + '" y="' + (fy + 38) + '" width="24" height="22" rx="3" fill="#222"/><path d="M' + (VW - 97) + " " + (fy + 38) + " v-6 a7 7 0 0 1 14 0 v6" + '" stroke="#222" stroke-width="3" fill="none"/>');
    return s;
  }
  function bst(p) { return "animation-delay:-" + (Date.now() % (p || 1000)) + "ms"; }

  /* ---------------- thanh trạng thái ---------------- */
  function statusArea() {
    var s = "", dt = fDT(nowMs());
    function box(x, w) { return rect(x, 4, w, 66, "#000", { stroke: "#6b6f75", sw: 1.5 }); }
    s += box(4, 140) + txt(74, 30, dt[0], { s: 16, a: "middle" }) + txt(74, 56, dt[1], { s: 16, a: "middle" });
    s += grp("st.patient", null, box(150, 420) + '<circle cx="182" cy="26" r="9" fill="#fff"/><path d="M168 56 c0 -18 28 -18 28 0 Z" fill="#fff"/>' + txt(214, 30, S.phase === "measure" ? "Patient No." : "Last Patient No.", { s: 16 }) + txt(214, 56, "Clinic ID", { s: 16 }) + txt(380, 30, pad3(S.patNo), { s: 16 }) + txt(380, 56, S.clinic || "---", { s: 16 }));
    s += box(576, 136) + batteryIcon(596, 18) + txt(690, 44, Math.round(S.battery) + "%", { s: 16, a: "end" });
    s += box(718, 120) + '<rect x="738" y="18" width="22" height="34" rx="2" fill="none" stroke="#fff" stroke-width="2"/><rect x="742" y="' + (18 + 30 * (1 - S.storage / 100) + 4) + '" width="14" height="' + (26 * S.storage / 100) + '" fill="' + TEAL + '"/>' + txt(822, 44, Math.round(100 - S.storage) + "%", { s: 16, a: "end" });
    s += box(844, 70) + '<rect x="865" y="34" width="28" height="22" rx="3" fill="' + (S.lock ? "#2a7fff" : "#fff") + '"/><path d="M871 34 v-7 a8 8 0 0 1 16 0' + (S.lock ? " v7" : " v-2") + '" stroke="' + (S.lock ? "#2a7fff" : "#fff") + '" stroke-width="3" fill="none"/>';
    s += box(920, 256);
    var tp = topPri(), bell = tp === "hi" ? RED : tp === "med" ? YEL : "#fff";
    var paused = S.audioPause > M.t;
    s += '<g transform="translate(940,16)"' + (tp !== "none" && tp !== "low" ? ' class="nblink" style="' + bst() + '"' : "") + '><path d="M6 32 V20 A12 12 0 0 1 30 20 V32 L34 36 H2 Z" fill="' + (tp === "hi" || tp === "med" ? bell : "none") + '" stroke="' + bell + '" stroke-width="2.4"' + (paused ? ' stroke-dasharray="4 3"' : "") + '/><circle cx="18" cy="40" r="3" fill="' + bell + '"/>' + (S.audioOff ? '<path d="M0 2 L36 42 M36 2 L0 42" stroke="' + RED + '" stroke-width="2.4"/>' : "") + "</g>";
    if (paused) s += txt(1160, 46, mmss(S.audioPause - M.t), { s: 20, a: "end", w: 500 });
    else if (S.audioOff) s += txt(1160, 46, "AUDIO OFF", { s: 16, a: "end", w: 700, c: RED });
    else if (tp !== "none") { var top = S.msgs[0]; s += txt(992, 44, top ? top.code + " " + top.text.slice(0, 18) + (top.text.length > 18 ? "…" : "") : "", { s: 14, c: bell }); }
    return s;
  }
  function wrap(t, n) { var out = [], cur = ""; t.split(" ").forEach(function (w) { if ((cur + " " + w).trim().length > n) { out.push(cur.trim()); cur = w; } else cur += " " + w; }); if (cur.trim()) out.push(cur.trim()); return out; }
  function pad3(n) { return ("00" + n).slice(-3); }
  function mmss(s) { s = Math.max(0, Math.ceil(s)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); }
  function batteryIcon(x, y) {
    var s = '<rect x="' + x + '" y="' + (y + 4) + '" width="20" height="32" rx="2" fill="none" stroke="#fff" stroke-width="2"/><rect x="' + (x + 6) + '" y="' + y + '" width="8" height="4" fill="#fff"/>';
    var lvl = S.battery / 100, c = S.battery <= 10 ? RED : "#3cc7ff";
    s += '<rect x="' + (x + 3) + '" y="' + (y + 7 + 26 * (1 - lvl)) + '" width="14" height="' + (26 * lvl) + '" fill="' + c + '"/>';
    s += '<g transform="translate(' + (x + 26) + "," + (y + 6) + ')" stroke="#fff" stroke-width="2.4" fill="none"><path d="M4 0 v8 M12 0 v8 M0 8 h16 v6 a8 8 0 0 1 -16 0 Z M8 22 v6"/>' + (S.plugged ? "" : '<path d="M-2 -2 L20 30" stroke="' + RED + '"/>') + "</g>";
    return s;
  }

  /* ---------------- cột menu ---------------- */
  var NEXTV = { home: "live", live: "trend", trend: "cppopt", cppopt: "live" };
  function menuIcon(k, cx, cy, active) {
    var c = "#fff";
    if (k === "home") return '<path d="M' + (cx - 20) + " " + (cy + 2) + " L" + cx + " " + (cy - 18) + " L" + (cx + 20) + " " + (cy + 2) + " M" + (cx - 14) + " " + (cy - 2) + " V" + (cy + 18) + " H" + (cx + 14) + " V" + (cy - 2) + '" stroke="' + c + '" stroke-width="4" fill="none"/>';
    if (k === "live") return '<path d="M' + (cx - 22) + " " + cy + " h10 l4 -16 l6 30 l5 -22 l4 8 h8" + '" stroke="' + c + '" stroke-width="3" fill="none"/><circle cx="' + (cx + 14) + '" cy="' + (cy + 12) + '" r="2" fill="#fff"/><circle cx="' + (cx + 20) + '" cy="' + (cy + 12) + '" r="2" fill="#fff"/>';
    if (k === "trend") return '<rect x="' + (cx - 20) + '" y="' + (cy - 18) + '" width="40" height="36" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M' + (cx - 14) + " " + (cy + 10) + " l9 -9 l6 5 l12 -14 M" + (cx + 4) + " " + (cy - 8) + " h9 v9" + '" stroke="#fff" stroke-width="2.6" fill="none"/>';
    if (k === "cppopt") return '<rect x="' + (cx - 26) + '" y="' + (cy - 14) + '" width="52" height="28" rx="3" fill="#222" stroke="#fff"/>' + txt(cx, cy + 5, "CPPopt", { s: 12, a: "middle", w: 700 });
    if (k === "fwd") return '<rect x="' + (cx - 22) + '" y="' + (cy - 16) + '" width="44" height="28" rx="2" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M' + (cx - 10) + " " + (cy - 2) + " h18 M" + (cx + 2) + " " + (cy - 8) + " l6 6 l-6 6 M" + (cx - 14) + " " + (cy + 20) + " h28" + '" stroke="#fff" stroke-width="2.6" fill="none"/>';
    if (k === "mute") { var p = S.audioPause > M.t; return '<path d="M' + (cx - 14) + " " + (cy + 10) + " v-12 a14 14 0 0 1 28 0 v12 l5 5 h-38 Z" + '" stroke="#fff" stroke-width="2.4" fill="' + (p ? "#2a7fff" : "none") + '"' + (p ? "" : ' stroke-dasharray="5 3"') + '/><path d="M' + (cx - 22) + " " + (cy - 20) + " L" + (cx + 22) + " " + (cy + 22) + '" stroke="#fff" stroke-width="2.4"/>'; }
    if (k === "marker") return '<path d="M' + cx + " " + (cy + 20) + " C" + (cx - 16) + " " + (cy - 2) + " " + (cx - 14) + " " + (cy - 20) + " " + cx + " " + (cy - 20) + " C" + (cx + 14) + " " + (cy - 20) + " " + (cx + 16) + " " + (cy - 2) + " " + cx + " " + (cy + 20) + ' Z" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="' + cx + '" cy="' + (cy - 6) + '" r="5" fill="#fff"/>';
    if (k === "settings") { var s2 = ""; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s2 += '<rect x="' + (cx - 4) + '" y="' + (cy - 22) + '" width="8" height="10" fill="#fff" transform="rotate(' + (i * 45) + " " + cx + " " + cy + ')"/>'; } return s2 + '<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="none" stroke="#fff" stroke-width="6"/>'; }
    if (k === "dialog") {
      var tp = topPri(), n = S.msgs.length, col = tp === "hi" ? RED : tp === "med" || tp === "low" ? YEL : "none";
      return '<g' + (n && tp !== "low" ? ' class="nblink" style="' + bst() + '"' : "") + '><path d="M' + (cx - 22) + " " + (cy - 16) + " h44 v28 h-28 l-10 10 v-10 h-6 Z" + '" fill="' + col + '" stroke="#fff" stroke-width="2.6"/>' + (n ? txt(cx, cy + 4, String(n), { s: 16, a: "middle", w: 700, c: "#111" }) : "") + "</g>";
    }
    return "";
  }
  function menuArea() {
    var s = "", x = 1188, w = 88, items = [["home", "m.home"], [NEXTV[S.view], "m.view"], ["fwd", "m.fwd"], ["mute", "m.mute"]];
    if (S.view === "live") items.push(["marker", "m.marker"]);
    items.push(["settings", "m.settings"], ["dialog", "m.dialog"]);
    var n = 7, gap = 8, h = (720 - gap * (n - 1)) / n;
    items.forEach(function (it, i) {
      var y = 76 + i * (h + gap), on = it[0] === "home" && S.view === "home";
      if (i === items.length - 1) y = 76 + (n - 1) * (h + gap);
      if (it[0] === "settings") y = 76 + (n - 2) * (h + gap);
      s += grp(it[1], it[0], rect(x, y, w, h, on ? "#5d6067" : "#2b2d31", { rx: 6, stroke: "#55585e" }) + menuIcon(it[0], x + w / 2, y + h / 2, on));
    });
    return s;
  }

  /* ---------------- Reading View ---------------- */
  function limBar(x, y, k, w) {
    w = w || 128;
    var l = S.lim[k], v = val(k), s = rect(x, y, w, 36, "#5d6064");
    if (l.on && v != null) { var f = clamp((v - l.lo) / Math.max(0.1, l.hi - l.lo), 0, 1); s += rect(x, y, Math.max(6, w * 0.22 * (1 - f) + 6), 36, alarmOf(k) ? (LIM[k].pr === "hi" ? RED : YEL) : TEAL); }
    s += txt(x + w * 0.38, y + 25, l.on ? fmtL(k, l.lo) : "---", { s: 16, a: "middle" }) + txt(x + w * 0.78, y + 25, l.on ? fmtL(k, l.hi) : "", { s: 16, a: "middle" });
    s = grp("lim.open", k, s);
    // biểu tượng chuông bên cạnh
    var bx = x + w + 10;
    if (!l.on) s += '<g transform="translate(' + bx + "," + (y + 6) + ')"><path d="M4 18 v-8 a8 8 0 0 1 16 0 v8 l3 3 h-22 Z" fill="none" stroke="#bbb" stroke-width="1.6"/><path d="M0 0 L24 24" stroke="#bbb" stroke-width="1.6"/></g>';
    else if (alarmOf(k) && S.ack[k]) s += '<g transform="translate(' + bx + "," + (y + 6) + ')"><rect x="-2" y="-2" width="28" height="28" fill="' + (LIM[k].pr === "hi" ? RED : YEL) + '"/><path d="M4 18 v-8 a8 8 0 0 1 16 0 v8 l3 3 h-22 Z" fill="none" stroke="#111" stroke-width="1.8"/><path d="M0 0 L24 24" stroke="#111" stroke-width="1.8"/></g>';
    else if (alarmOf(k)) s += '<g transform="translate(' + bx + "," + (y + 6) + ')" class="nblink" style="' + bst() + '"><path d="M4 18 v-8 a8 8 0 0 1 16 0 v8 l3 3 h-22 Z" fill="' + (LIM[k].pr === "hi" ? RED : YEL) + '"/></g>';
    return s;
  }
  function fmtL(k, v) { return k === "T1" || k === "T2" ? v.toFixed(1) : String(Math.round(v)); }
  function bigVal(x, y, w, h, k, v, d, col, size) {
    var al = alarmOf(k), pri = LIM[k] ? LIM[k].pr : "hi", s = "";
    if (al) s += rect(x, y, w, h, pri === "hi" ? RED : YEL, { cls: S.ack[k] ? "" : "nblink", st: bst() });
    s += txt(x + w - 8, y + h - 10, fmt(v, d), { s: size || 54, a: "end", w: 500, c: al ? (pri === "hi" ? WHITE : "#111") : col });
    return grp("rv.big", k, rect(x, y, w, h, "transparent") + s);
  }
  function bubble(x, y, ch) {
    var ms = S.msgs.filter(function (m) { return m.ch === ch; }), pri = ms.some(function (m) { return m.pri === "hi"; }) ? "hi" : ms.length ? "med" : null;
    var col = pri === "hi" ? RED : pri ? YEL : GRAYB;
    return grp("rv.msg", ch, rect(x, y, 54, 40, col, { rx: 3 }) + '<path d="M' + (x + 14) + " " + (y + 10) + " h26 v16 h-16 l-6 6 v-6 h-4 Z" + '" fill="none" stroke="' + (pri === "med" ? "#111" : "#fff") + '" stroke-width="2"/>');
  }
  function fieldBox(x, y, w, h, ch, unit) {
    var c = S.colors[ch] || WHITE;
    return rect(x, y, w, h, "#000", { stroke: "#6b6f75", sw: 1.5 }) + txt(x + 10, y + 36, ch, { s: 30, c: c }) + txt(x + 12, y + 58, "(" + unit + ")", { s: 13, c: c });
  }
  function vReading() {
    var ch = chans(), s = "", n = ch.length;
    if (!n) return txt(590, 420, S.faults.p1off ? "No sensor connected" : "No measuring channel", { s: 26, a: "middle", c: DIM });
    var cols = n === 1 ? 1 : 2, rows = Math.ceil(n / cols), x0 = 4, y0 = 76, w = (1180 - x0) / cols - 4, h = (720) / rows - 4;
    ch.forEach(function (k, i) {
      var x = x0 + (i % cols) * (w + 4), y = y0 + Math.floor(i / cols) * (h + 4);
      s += readField(k, x, y, w, h);
    });
    return s;
  }
  function readField(k, x, y, w, h) {
    var s = "", c = S.colors[k] || WHITE, big = h > 300;
    var vx = x + w - 392, lx = x + w - 178;
    if (k === "ICP1") {
      s += fieldBox(x, y, w, h, "ICP1", "mmHg");
      s += bigVal(vx, y + 8, 180, 70, "ICP1", val("ICP1"), 1, c, big ? 66 : 54) + limBar(lx, y + 24, "ICP1");
      var r = big ? 64 : (h - 120) / 3;
      s += txt(x + w * 0.32, y + 100 + 4, "ICPA", { s: 18, c: c }) + bigVal(vx + 40, y + 76, 140, 44, "ICPA1", val("ICPA1"), 1, c, 32) + limBar(lx, y + 82, "ICPA1");
      if (has("ART")) s += txt(x + w * 0.32, y + 100 + r + 4, "CPP", { s: 18, c: S.colors.CPP }) + bigVal(vx + 40, y + 76 + r, 140, 44, "CPP", val("CPP"), 0, S.colors.CPP, 32) + limBar(lx, y + 82 + r, "CPP");
      s += txt(x + w * 0.32, y + h - 18, "SYS/DIA", { s: 14, c: c }) + txt(vx + 172, y + h - 18, Math.round(val("ICP1") + val("ICPA1") * 0.6) + "/" + Math.round(val("ICP1") - val("ICPA1") * 0.4), { s: 18, a: "end", c: c });
      s += bubble(x + 10, y + h - 54, "ICP1");
    } else if (k === "ART") {
      s += fieldBox(x, y, w, h, "ART", "mmHg");
      var rr = big ? 90 : (h - 40) / 3;
      [["SYS", 0], ["MAP", 1], ["DIA", 2]].forEach(function (q) {
        var yy = y + 10 + q[1] * rr;
        s += txt(x + w * 0.32, yy + 40, q[0], { s: 20, c: c }) + bigVal(vx + (q[0] === "MAP" ? 60 : 0), yy, q[0] === "MAP" ? 120 : 180, q[0] === "MAP" ? 50 : 62, q[0], val(q[0]), 0, c, q[0] === "MAP" ? 32 : 50) + limBar(lx, yy + 14, q[0]);
      });
      s += grp("art.zero", null, rect(x + 10, y + h - 108, 54, 40, GRAYB, { rx: 3 }) + '<path d="M' + (x + 16) + " " + (y + h - 88) + " h10 l-4 -4 M" + (x + 26) + " " + (y + h - 88) + " l-4 4 M" + (x + 58) + " " + (y + h - 88) + " h-10 l4 -4 M" + (x + 48) + " " + (y + h - 88) + " l4 4" + '" stroke="#fff" stroke-width="2.4" fill="none"/>' + txt(x + 37, y + h - 82, "0", { s: 18, a: "middle", w: 700 }));
      s += bubble(x + 10, y + h - 54, "ART");
      if (!S.zeroART) s += txt(x + 80, y + h - 76, "Not zeroed", { s: 14, c: YEL });
    } else if (k === "CVP") {
      s += fieldBox(x, y, w, h, "CVP", "mmHg") + bigVal(vx, y + 8, 180, 70, "CVP", val("CVP"), 0, S.colors.CVP, 54) + limBar(lx, y + 24, "CVP");
      s += grp("art.zero", null, rect(x + 10, y + h - 108, 54, 40, GRAYB, { rx: 3 }) + txt(x + 37, y + h - 82, "→0←", { s: 14, a: "middle", w: 700 })) + bubble(x + 10, y + h - 54, "CVP");
    } else if (k === "pO2") {
      s += fieldBox(x, y, w, h, "pO2", "mmHg");
      s += bigVal(vx - 60, y + 8, 240, 70, "pO2", val("pO2"), 1, c, big ? 66 : 54) + limBar(lx, y + 24, "pO2");
      s += txt(x + w * 0.2, y + h - 70, "Amplitude", { s: 16, c: c }) + txt(vx + 172, y + h - 70, S.faults.lwl ? "212" : String(M.cur.AMP), { s: 18, a: "end", c: S.faults.lwl ? RED : c });
      s += txt(x + w * 0.2, y + h - 22, "SN", { s: 14, c: c }) + txt(vx + 172, y + h - 22, "E 820 3410", { s: 16, a: "end", c: c });
      s += bubble(x + 10, y + h - 54, "pO2");
    } else if (k === "T1" || k === "T2") {
      s += fieldBox(x, y, w, h, k, "°C") + bigVal(vx - 60, y + 8, 240, 70, k, val(k), 2, c, 54) + limBar(lx, y + 24, k) + bubble(x + 10, y + h - 54, k);
    } else if (k === "ICPT") {
      s += fieldBox(x, y, w, h, "ICPT", "mmHg") + bigVal(vx, y + 8, 180, 80, "ICPT", val("ICPT"), 0, S.colors.ICPT, 72) + limBar(lx, y + 24, "ICPT");
      s += txt(x + w * 0.3, y + h - 22, "SN", { s: 14, c: S.colors.ICPT }) + txt(vx + 172, y + h - 22, "101014", { s: 16, a: "end", c: S.colors.ICPT }) + bubble(x + 10, y + h - 54, "ICPT");
    }
    return s;
  }

  /* ---------------- Live Graph ---------------- */
  var LIVESET = { "Setup 1": { ICP1: [0, 50], ICPT: [0, 50], pO2: [0, 60], ART: [50, 150], CVP: [0, 20] }, "Setup 2": { ICP1: [0, 20], ICPT: [0, 20], pO2: [0, 20], ART: [75, 150], CVP: [0, 20] }, "Setup 3": { ICP1: [-20, 100], ICPT: [-20, 100], pO2: [0, 100], ART: [50, 200], CVP: [0, 50] } };
  function liveScale(k) {
    if (S.scales[k] && S.liveScale === "User-defined") return S.scales[k];
    if (S.liveScale === "Autoscale" || S.liveScale === "User-defined") {
      if (k === "ART") return [Math.floor((val("DIA") - 15) / 10) * 10, Math.ceil((val("SYS") + 15) / 10) * 10];
      if (k === "pO2") return [0, Math.ceil(((val("pO2") || 20) + 10) / 10) * 10];
      if (k === "ICP1" || k === "ICPT") { var v = val(k) || 10, a = val("ICPA1") || 3; return [Math.floor(v - a - 4), Math.ceil(v + a + 4)]; }
      return [0, 20];
    }
    return LIVESET[S.liveScale][k] || [0, 50];
  }
  function vLive() {
    var ks = chans().filter(function (k) { return k === "ICP1" || k === "ART" || k === "pO2" || k === "ICPT" || k === "CVP"; }).slice(0, 3);
    var s = "", y0 = 76, H2 = 720, rh = H2 / Math.max(1, ks.length);
    ks.forEach(function (k, i) {
      var y = y0 + i * rh, sc = liveScale(k), c = S.colors[k] || WHITE;
      s += rect(4, y, 1176, rh - 4, "#000", { stroke: "#3a3d42" });
      for (var g = 0; g <= 4; g++) { var gy = y + 10 + (rh - 30) * g / 4; s += '<line x1="70" y1="' + f1(gy) + '" x2="910" y2="' + f1(gy) + '" stroke="#26282c"/>'; }
      s += grp("live.scale", k, rect(8, y + 4, 58, rh - 12, "transparent") + txt(62, y + 22, String(sc[1]), { s: 14, a: "end", c: DIM }) + txt(62, y + rh - 14, String(sc[0]), { s: 14, a: "end", c: DIM }));
      if (k === "pO2") s += '<path data-trendline="pO2" d="' + trendPath("pO2", 70, y + 10, 910, y + rh - 20, sc, 10) + '" stroke="' + c + '" stroke-width="2.4" fill="none"/>';
      else s += '<path data-wave="' + (k === "ART" ? "art" : k === "CVP" ? "cvp" : "icp") + '" data-x0="70" data-x1="910" data-y0="' + f1(y + 10) + '" data-y1="' + f1(y + rh - 20) + '" data-lo="' + sc[0] + '" data-hi="' + sc[1] + '" stroke="' + c + '" stroke-width="2" fill="none" d=""/>';
      // giá trị bên phải
      var rx = 930;
      s += txt(rx, y + 34, k + (k === "pO2" || k === "ART" || k === "ICP1" ? "" : ""), { s: 26, c: c }) + txt(rx + 2, y + 52, "(mmHg)", { s: 12, c: c });
      if (k === "ICP1") { s += txt(1170, y + 46, fmt(val("ICP1"), 1), { s: 44, a: "end", c: c }) + txt(rx, y + 92, "ICPA1  " + fmt(val("ICPA1"), 1), { s: 18, c: c }); if (has("T1")) s += rect(rx - 4, y + 106, 240, 34, "#000") + txt(rx, y + 130, "T1 (°C)", { s: 16, c: S.colors.T1 }) + bigVal(1060, y + 104, 110, 36, "T1", val("T1"), 2, S.colors.T1, 22); }
      else if (k === "ART") { s += txt(1170, y + 52, fmt(val("SYS"), 0) + " / " + fmt(val("DIA"), 0), { s: 34, a: "end", c: c }) + txt(1170, y + 84, "(" + fmt(val("MAP"), 0) + ")", { s: 20, a: "end", c: c }); if (has("ICP1")) s += txt(rx, y + 124, "CPP", { s: 18, c: S.colors.CPP }) + txt(1170, y + 124, fmt(val("CPP"), 0), { s: 26, a: "end", c: S.colors.CPP }); }
      else s += bigVal(1000, y + 46, 170, 54, k, val(k), k === "pO2" ? 1 : 0, c, 40);
    });
    S.markers.forEach(function (m) {
      var age = M.t - m; if (age > 300) return;
      var x = 910 - 840 * age / 300;
      s += '<line x1="' + f1(x) + '" y1="76" x2="' + f1(x) + '" y2="796" stroke="#fff" stroke-dasharray="6 4"/><path d="M' + f1(x - 8) + " 80 h16 l-8 12 Z" + '" fill="#fff"/>';
    });
    if (!ks.length) s += txt(590, 420, "No curve available", { s: 26, a: "middle", c: DIM });
    s += txt(70, 792, "Live Graph · 5 s", { s: 12, c: DIM });
    return s;
  }
  function trendPath(k, x0, y0, x1, y1, sc, minutes) {
    var arr = M.hist.slice(-minutes - 1), d = "";
    arr.forEach(function (h, i) {
      var v = h[k]; if (v == null) return;
      var x = x0 + (x1 - x0) * i / Math.max(1, arr.length - 1), y = y1 - (clamp(v, sc[0], sc[1]) - sc[0]) / (sc[1] - sc[0]) * (y1 - y0);
      d += (d ? "L" : "M") + f1(x) + " " + f1(y);
    });
    return d;
  }

  /* ---------------- Trend Graph ---------------- */
  var TRENDSET = { "Setup 1": { ICP1: [0, 50], ICPT: [0, 50], pO2: [0, 60], ART: [50, 150], CVP: [0, 20], T1: [35, 40], T2: [35, 40], CPP: [50, 150] }, "Setup 2": { ICP1: [0, 20], ICPT: [0, 20], pO2: [0, 20], ART: [75, 150], CVP: [0, 20], T1: [35, 39], T2: [35, 39], CPP: [50, 150] }, "Setup 3": { ICP1: [-20, 100], ICPT: [-20, 100], pO2: [0, 100], ART: [50, 200], CVP: [0, 50], T1: [35, 45], T2: [35, 45], CPP: [50, 150] } };
  var ZOOMS = [10, 30, 60, 120, 240, 360];
  function trendScale(k) { if (S.trendScale === "User-defined" && S.scales["t" + k]) return S.scales["t" + k]; return (TRENDSET[S.trendScale === "User-defined" ? "Setup 1" : S.trendScale] || TRENDSET["Setup 1"])[k] || [0, 50]; }
  function trendKeys() { var ks = chans().slice(); if (has("ART") && has("ICP1")) ks.push("CPP"); return ks.filter(function (k) { return S.trendSel[k] !== false; }).slice(0, 6); }
  function vTrend() {
    var s = "", ks = trendKeys(), span = ZOOMS[S.trendZoom], end = M.hist.length - S.trendOff, start = Math.max(0, end - span);
    var tb = [["zoomout", "-"], ["zoomin", "+"], ["back", "<"], ["fwd", ">"], ["first", "|<"], ["now", ">|"]];
    tb.forEach(function (b, i) {
      var y = 80 + i * 104;
      s += grp("tr.nav", b[0], rect(8, y, 60, 92, "#2b2d31", { rx: 6, stroke: "#55585e" }) + (b[0].indexOf("zoom") === 0 ? '<circle cx="34" cy="' + (y + 42) + '" r="12" fill="none" stroke="#fff" stroke-width="3"/><path d="M43 ' + (y + 51) + ' l9 9" stroke="#fff" stroke-width="4"/>' + txt(34, y + 48, b[1], { s: 18, a: "middle", w: 700 }) : txt(38, y + 54, b[1], { s: 22, a: "middle", w: 700 })));
    });
    var x0 = 80, x1 = 1050, y0 = 80, rh = (690) / Math.max(1, ks.length);
    ks.forEach(function (k, i) {
      var y = y0 + i * rh, sc = trendScale(k === "ART" ? "ART" : k), c = S.colors[k] || WHITE;
      s += rect(x0, y, x1 - x0, rh - 6, "#000", { stroke: "#3a3d42" });
      s += grp("tr.scale", k, rect(x0, y, 40, rh - 6, "transparent") + txt(x0 + 4, y + 14, String(sc[1]), { s: 11, c: DIM }) + txt(x0 + 4, y + rh - 10, String(sc[0]), { s: 11, c: DIM }));
      var l = S.lim[k === "ART" ? "MAP" : k];
      if (l && l.on) [l.lo, l.hi].forEach(function (lim) { if (lim > sc[0] && lim < sc[1]) { var ly = y + rh - 8 - (lim - sc[0]) / (sc[1] - sc[0]) * (rh - 16); s += '<line x1="' + x0 + '" y1="' + f1(ly) + '" x2="' + x1 + '" y2="' + f1(ly) + '" stroke="' + RED + '" stroke-dasharray="3 5" opacity="0.7"/>'; } });
      var key = k === "ART" ? "MAP" : k, d = "";
      for (var j = start; j < end; j++) {
        var v = M.hist[j][key]; if (v == null) continue;
        var xx = x0 + (x1 - x0) * (j - start) / Math.max(1, end - start - 1), yy = y + rh - 8 - (clamp(v, sc[0], sc[1]) - sc[0]) / (sc[1] - sc[0]) * (rh - 16);
        d += (d ? "L" : "M") + f1(xx) + " " + f1(yy);
      }
      s += '<path d="' + d + '" stroke="' + c + '" stroke-width="2" fill="none"/>';
      if (k === "ART") { var d2 = "", d3 = ""; for (var q = start; q < end; q++) { var hh = M.hist[q], xx2 = x0 + (x1 - x0) * (q - start) / Math.max(1, end - start - 1); d2 += (d2 ? "L" : "M") + f1(xx2) + " " + f1(y + rh - 8 - (clamp(hh.SYS, sc[0], sc[1]) - sc[0]) / (sc[1] - sc[0]) * (rh - 16)); d3 += (d3 ? "L" : "M") + f1(xx2) + " " + f1(y + rh - 8 - (clamp(hh.DIA, sc[0], sc[1]) - sc[0]) / (sc[1] - sc[0]) * (rh - 16)); } s += '<path d="' + d2 + '" stroke="' + c + '" stroke-width="1" opacity="0.6" fill="none"/><path d="' + d3 + '" stroke="' + c + '" stroke-width="1" opacity="0.6" fill="none"/>'; }
      s += rect(1060, y, 116, rh - 6, "#000", { stroke: "#3a3d42" }) + txt(1170, y + 32, k, { s: 24, a: "end", w: 500, c: c });
      var vv = val(key); s += txt(1170, y + rh - 18, k === "T1" || k === "T2" ? fmt(vv, 2) : fmt(vv, k === "pO2" || k === "ICP1" ? 1 : 0), { s: 18, a: "end", c: c });
    });
    S.markers.forEach(function (m) { var idx = Math.floor((m + 6 * 3600) / 60); if (idx >= start && idx < end) { var mx = x0 + (x1 - x0) * (idx - start) / Math.max(1, end - start - 1); s += '<line x1="' + f1(mx) + '" y1="80" x2="' + f1(mx) + '" y2="770" stroke="#fff" stroke-dasharray="6 4"/>'; } });
    // trục thời gian
    for (var t = 0; t <= 5; t++) {
      var idx2 = start + Math.round((end - start - 1) * t / 5), h2 = M.hist[clamp(idx2, 0, M.hist.length - 1)];
      if (h2) s += txt(x0 + (x1 - x0) * t / 5, 790, hhmm(M.base + 6 * 3600000 + h2.t * 1000), { s: 12, a: t === 0 ? "start" : t === 5 ? "end" : "middle", c: DIM });
    }
    s += txt(560, 790, "span " + (span < 60 ? span + " min" : span / 60 + " h") + (S.trendOff ? " · history" : ""), { s: 12, a: "middle", c: DIM });
    s += grp("tr.sel", null, rect(1060, 740, 116, 52, "#2b2d31", { rx: 6, stroke: "#55585e" }) + txt(1118, 774, "• • •", { s: 22, a: "middle", w: 700 }));
    return s;
  }

  /* ---------------- CPPopt View ---------------- */
  function cppoptCalc() {
    var win = S.cppWin * 60, arr = M.hist.slice(-win), bins = {};
    arr.forEach(function (h) { if (h.CPP == null || h.PRx == null) return; var b = Math.floor(h.CPP / 5) * 5; (bins[b] = bins[b] || []).push(h.PRx); });
    var pts = Object.keys(bins).map(function (b) { var a = bins[b], m = a.reduce(function (s, x) { return s + x; }, 0) / a.length, sd = Math.sqrt(a.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / a.length); return { x: +b + 2.5, m: m, sd: sd, n: a.length }; }).filter(function (p) { return p.n >= 3; }).sort(function (a, b) { return a.x - b.x; });
    if (pts.length < 3 || arr.length < 30) return { pts: pts, opt: null };
    // hồi quy bậc 2 có trọng số
    var Sx = [0, 0, 0, 0, 0], Sy = [0, 0, 0];
    pts.forEach(function (p) { var w = p.n; for (var i = 0; i < 5; i++) Sx[i] += w * Math.pow(p.x, i); for (var j = 0; j < 3; j++) Sy[j] += w * p.m * Math.pow(p.x, j); });
    var A = [[Sx[0], Sx[1], Sx[2]], [Sx[1], Sx[2], Sx[3]], [Sx[2], Sx[3], Sx[4]]], c = solve3(A, Sy);
    if (!c || c[2] <= 0) return { pts: pts, opt: null, c: c };
    var opt = -c[1] / (2 * c[2]);
    if (opt < pts[0].x - 5 || opt > pts[pts.length - 1].x + 5) return { pts: pts, opt: null, c: c };
    return { pts: pts, opt: opt, c: c };
  }
  function solve3(A, b) {
    var m = A.map(function (r, i) { return r.concat([b[i]]); });
    for (var i = 0; i < 3; i++) {
      var p = i; for (var r = i + 1; r < 3; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r;
      var t = m[i]; m[i] = m[p]; m[p] = t; if (Math.abs(m[i][i]) < 1e-12) return null;
      for (var r2 = 0; r2 < 3; r2++) if (r2 !== i) { var f = m[r2][i] / m[i][i]; for (var c = i; c < 4; c++) m[r2][c] -= f * m[i][c]; }
    }
    return [m[0][3] / m[0][0], m[1][3] / m[1][1], m[2][3] / m[2][2]];
  }
  function idxPlot(key, y0, h, cols, label, val2, val2k) {
    var s = "", x0 = 70, x1 = 1000, arr = M.hist.slice(-120);
    s += rect(4, y0, 1176, h, "#000", { stroke: "#3a3d42" });
    [-1, 0, 1].forEach(function (g) { var gy = y0 + 10 + (h - 50) * (1 - (g + 1) / 2); s += '<line x1="' + x0 + '" y1="' + f1(gy) + '" x2="' + x1 + '" y2="' + f1(gy) + '" stroke="#2c2e33"/>' + txt(x0 - 6, gy + 4, g.toFixed(1), { s: 11, a: "end", c: DIM }); });
    var d = "";
    arr.forEach(function (hh, i) { var xx = x0 + (x1 - x0) * i / (arr.length - 1), yy = y0 + 10 + (h - 50) * (1 - (hh[key] + 1) / 2); d += (d ? "L" : "M") + f1(xx) + " " + f1(yy); });
    s += '<path d="' + d + '" stroke="#fff" stroke-width="1.6" fill="none"/>';
    // dải màu dưới đồ thị
    var bw = (x1 - x0) / arr.length;
    arr.forEach(function (hh, i) { var v = hh[key], c = v < cols[1] ? GRN : v < cols[2] ? YEL : RED; s += rect(x0 + i * bw, y0 + h - 34, bw + 0.5, 16, c); });
    s += txt(1012, y0 + 40, label, { s: 22, c: WHITE }) + txt(1170, y0 + 40, fmt(arr[arr.length - 1][key], 2), { s: 30, a: "end", w: 700 });
    if (val2k) s += txt(1012, y0 + 86, val2k, { s: 18, c: S.colors[val2k] || WHITE }) + txt(1170, y0 + 86, fmt(val(val2k), 1), { s: 24, a: "end", c: S.colors[val2k] || WHITE });
    return s;
  }
  function vCppopt() {
    var s = "";
    if (!(has("ICP1") && has("ART"))) return txt(590, 400, "CPPopt and PRx need ICP and ART measured at the same time.", { s: 22, a: "middle", c: DIM });
    if (has("pO2")) s += idxPlot("ORx", 76, 170, S.orxCol, "ORx", null, "pO2");
    s += idxPlot("PRx", has("pO2") ? 252 : 76, 170, S.prxCol, "PRx", null, "ICP1");
    var y0 = has("pO2") ? 428 : 252, y1 = 796, x0 = 70, x1 = 1000, cx = [40, 140], r = cppoptCalc();
    s += rect(4, y0, 1176, y1 - y0, "#000", { stroke: "#3a3d42" });
    function X(c) { return x0 + (c - cx[0]) / (cx[1] - cx[0]) * (x1 - x0); }
    function Y(p) { return y0 + 14 + (y1 - y0 - 50) * (1 - (clamp(p, -1, 1) + 1) / 2); }
    for (var c = 40; c <= 140; c += 10) s += txt(X(c), y1 - 12, String(c), { s: 11, a: "middle", c: DIM });
    [-1, 0, 1].forEach(function (g) { s += '<line x1="' + x0 + '" y1="' + f1(Y(g)) + '" x2="' + x1 + '" y2="' + f1(Y(g)) + '" stroke="#2c2e33"/>' + txt(x0 - 6, Y(g) + 4, g.toFixed(1), { s: 11, a: "end", c: DIM }); });
    r.pts.forEach(function (p) { s += '<line x1="' + f1(X(p.x)) + '" y1="' + f1(Y(p.m - p.sd)) + '" x2="' + f1(X(p.x)) + '" y2="' + f1(Y(p.m + p.sd)) + '" stroke="#888"/><rect x="' + f1(X(p.x) - 3) + '" y="' + f1(Y(p.m) - 3) + '" width="6" height="6" fill="#fff"/>'; });
    if (r.c && r.pts.length) {
      var d = "";
      for (var cc = r.pts[0].x - 5; cc <= r.pts[r.pts.length - 1].x + 5; cc += 1) { var p2 = r.c[0] + r.c[1] * cc + r.c[2] * cc * cc; d += (d ? "L" : "M") + f1(X(cc)) + " " + f1(Y(p2)); }
      s += '<path d="' + d + '" stroke="' + GRN + '" stroke-width="2.4" fill="none"/>';
    }
    if (r.opt) s += '<line x1="' + f1(X(r.opt)) + '" y1="' + (y0 + 10) + '" x2="' + f1(X(r.opt)) + '" y2="' + (y1 - 30) + '" stroke="' + GRN + '" stroke-dasharray="5 4"/>';
    var cpp = val("CPP"); if (cpp != null) s += '<path d="M' + f1(X(cpp)) + " " + (y1 - 30) + " l-7 -12 h14 Z" + '" fill="' + S.colors.CPP + '"/>';
    s += txt(1012, y0 + 40, "CPPopt", { s: 20, c: GRN }) + txt(1012, y0 + 58, "(mmHg)", { s: 12, c: GRN }) + txt(1170, y0 + 110, r.opt ? String(Math.round(r.opt)) : "---", { s: 60, a: "end", w: 500, c: GRN });
    s += txt(1012, y0 + 160, "CPP", { s: 20, c: S.colors.CPP }) + txt(1170, y0 + 160, fmt(cpp, 0), { s: 28, a: "end", c: S.colors.CPP });
    s += txt(1012, y0 + 200, "ART", { s: 20, c: S.colors.ART }) + txt(1170, y0 + 200, fmt(val("SYS"), 0) + " / " + fmt(val("DIA"), 0), { s: 24, a: "end", c: S.colors.ART }) + txt(1170, y0 + 226, "(" + fmt(val("MAP"), 0) + ")", { s: 16, a: "end", c: S.colors.ART });
    s += txt(x0 + 6, y0 + 26, "PRx over CPP · " + S.cppWin + " h · 5 mmHg bins", { s: 13, c: DIM });
    return s;
  }

  /* ---------------- màn hình khởi động ---------------- */
  var FUNCS = ["New patient", "Continue measurement", "View measurement..."], ALOPT = ["Default", "Clinic", "Keep"];
  function vWelcome() {
    var w = S.welcome || (S.welcome = { f: 0, al: 0 }), s = "", x = 70, y = 96, ww = 1040;
    s += rect(x, y, ww, 690, PANEL, { rx: 4 }) + txt(x + ww / 2, y + 50, "Welcome", { s: 34, a: "middle", c: "#222" });
    var rows = [["Select a function", FUNCS[w.f], "wf"], ["Alarm Limits", ALOPT[w.al], "wa"], ["Clinic ID", S.clinicDraft != null ? S.clinicDraft : "", "wc"]];
    rows.forEach(function (r, i) {
      var yy = y + 110 + i * 76;
      s += txt(x + 30, yy + 32, r[0], { s: 20, c: "#222" }) + field(x + 330, yy, 520, 48, r[1]);
      if (r[2] === "wc") s += dbtn(x + 862, yy, 120, 48, "pen", "w.clinic");
      else s += dbtn(x + 862, yy, 58, 48, "<", "w.prev", r[2]) + dbtn(x + 924, yy, 58, 48, ">", "w.next", r[2]);
    });
    s += txt(x + 30, y + 370, "Delete data", { s: 20, c: "#222" }) + dbtn(x + 330, y + 340, 652, 48, "bin", "w.delete");
    s += txt(x + ww - 30, y + 430, "Software Version: g3.22 (simulation)", { s: 13, a: "end", c: "#444" });
    s += dbtn(x + 20, y + 620, ww - 40, 54, "ok", "w.start");
    return s;
  }
  function vBoot() {
    var p = clamp((Date.now() - S.boot) / 2500, 0, 1);
    return rect(0, 0, W, H, "#0b1c33") + txt(W / 2, 360, "NeuroSmart logO", { s: 48, a: "middle", w: 300 }) + txt(W / 2, 410, "Self-test…", { s: 22, a: "middle", c: DIM }) + rect(440, 450, 400, 10, "#24364f") + rect(440, 450, 400 * p, 10, TEAL);
  }

  /* ---------------- hộp thoại ---------------- */
  function dlg(x, y, w, h, title) {
    return '<rect x="4" y="76" width="1180" height="720" fill="#000" opacity="0.35"/>' + rect(x, y, w, h, PANEL, { rx: 4, stroke: "#5aa9c9", sw: 3 }) + (title ? txt(x + w / 2, y + 40, title, { s: 26, a: "middle", c: "#222" }) : "");
  }
  function okCancel(x, y, w, ok, okg, cancel, kind) {
    return dbtn(x, y, w / 2 - 6, 52, "x", cancel || "d.close") + dbtn(x + w / 2 + 6, y, w / 2 - 6, 52, kind || "ok", ok, okg);
  }
  function modal() {
    var m = S.modal, s = "";
    switch (m.k) {
      case "lim": {
        var k = m.key, d = m.d, L = LIM[k], x = 330, y = 160, w = 520, h = 430;
        s += dlg(x, y, w, h, "Set Alarm Limits");
        [["min", "lo"], ["max", "hi"]].forEach(function (r, i) {
          var yy = y + 80 + i * 74;
          s += txt(x + 40, yy + 34, L.lab + " " + r[0], { s: 20, c: "#222" }) + field(x + 210, yy, 120, 50, fmtL(k, d[r[1]]), { s: 22 }) + dbtn(x + 342, yy, 70, 50, "-", "lim.step", r[1] + "|-1") + dbtn(x + 418, yy, 70, 50, "+", "lim.step", r[1] + "|1");
        });
        s += grp("lim.act", null, rect(x + 210, y + 236, 278, 50, d.on ? TEAL : "#7d8084", { rx: 3 }) + rect(x + 222, y + 248, 26, 26, "#fff", { rx: 3 }) + (d.on ? '<path d="M' + (x + 227) + " " + (y + 261) + " l5 6 l10 -12" + '" stroke="#222" stroke-width="3" fill="none"/>' : "") + txt(x + 262, y + 268, d.on ? "Alarm Active" : "Alarm Inactive", { s: 19 }));
        s += dbtn(x + 210, y + 296, 278, 46, "txt", "lim.def", null, { label: "Reset to Default", s: 18 });
        s += okCancel(x + 30, y + h - 70, w - 60, "lim.ok");
        return s;
      }
      case "zero": {
        var x2 = 300, y2 = 220, w2 = 580;
        s += dlg(x2, y2, w2, 300, "Conventional zeroing");
        s += txt(x2 + w2 / 2, y2 + 110, "Open the transducer to the atmosphere and wait", { s: 19, a: "middle", c: "#c0141b" }) + txt(x2 + w2 / 2, y2 + 136, "5 seconds. Then press the \u201cConfirmation button\u201d.", { s: 19, a: "middle", c: "#c0141b" });
        s += okCancel(x2 + 30, y2 + 220, w2 - 60, "zero.ok");
        return s;
      }
      case "pos": {
        var x3 = 340, y3 = 210, w3 = 500;
        s += dlg(x3, y3, w3, 330, "Set Measure Position for P2");
        s += txt(x3 + 30, y3 + 120, "Measuring position", { s: 18, c: "#222" }) + field(x3 + 230, y3 + 92, 120, 46, m.pos) + dbtn(x3 + 360, y3 + 92, 50, 46, "<", "pos.cyc", "pos|-1") + dbtn(x3 + 416, y3 + 92, 50, 46, ">", "pos.cyc", "pos|1");
        s += txt(x3 + 30, y3 + 186, "Zero calibration", { s: 18, c: "#222" }) + field(x3 + 230, y3 + 158, 120, 46, m.zero, { s: 15 }) + dbtn(x3 + 360, y3 + 158, 50, 46, "<", "pos.cyc", "zero|-1") + dbtn(x3 + 416, y3 + 158, 50, 46, ">", "pos.cyc", "zero|1");
        s += dbtn(x3 + 30, y3 + 250, w3 - 60, 52, "ok", "pos.ok");
        return s;
      }
      case "big": {
        var k2 = m.key, c = S.colors[k2 === "SYS" || k2 === "MAP" || k2 === "DIA" ? "ART" : k2 === "ICPA1" ? "ICP1" : k2] || WHITE;
        s += '<rect x="4" y="76" width="1180" height="720" fill="#000"/>' + txt(60, 180, LIM[k2] ? LIM[k2].lab : k2, { s: 48, c: c }) + txt(60, 216, "(" + (LIM[k2] ? LIM[k2].u : "") + ")", { s: 20, c: c });
        s += bigVal(300, 230, 700, 300, k2, val(k2), k2 === "T1" || k2 === "T2" ? 2 : k2 === "pO2" || k2 === "ICP1" || k2 === "ICPA1" ? 1 : 0, c, 260);
        s += limBar(860, 560, k2, 220) + dbtn(60, 700, 300, 64, "x", "d.close");
        return s;
      }
      case "msg": {
        var list = m.ch === "all" ? S.msgs : S.msgs.filter(function (q) { return q.ch === m.ch; }), x4 = 200, y4 = 130, w4 = 780, h4 = 600;
        s += dlg(x4, y4, w4, h4, m.ch === "all" ? "Messages" : "Messages · " + m.ch);
        if (!list.length) s += txt(x4 + w4 / 2, y4 + 200, "No messages", { s: 22, a: "middle", c: "#444" });
        list.slice(0, 6).forEach(function (q, i) {
          var yy = y4 + 70 + i * 74, col = q.pri === "hi" ? RED : q.pri === "med" ? YEL : "#8ab4f8";
          s += rect(x4 + 24, yy, w4 - 48, 66, "#fff", { rx: 3 }) + rect(x4 + 24, yy, 12, 66, col) + txt(x4 + 50, yy + 28, q.code, { s: 18, w: 700, c: "#111" });
          wrap(q.text, 70).slice(0, 2).forEach(function (ln, j) { s += txt(x4 + 110, yy + 28 + j * 24, ln, { s: 16, c: "#111" }); });
        });
        s += dbtn(x4 + 30, y4 + h4 - 74, w4 - 60, 54, "ok", "msg.ok", m.ch);
        return s;
      }
      case "off": {
        s += dlg(340, 260, 500, 240, "Switch off?") + txt(590, 360, "Do you want to switch off the NeuroSmart?", { s: 18, a: "middle", c: "#222" }) + okCancel(370, 420, 440, "off.ok");
        return s;
      }
      case "scale": {
        var x5 = 380, y5 = 220, w5 = 420;
        s += dlg(x5, y5, w5, 320, "Set Scale");
        [["min", 0], ["max", 1]].forEach(function (r, i) {
          var yy = y5 + 80 + i * 76;
          s += txt(x5 + 30, yy + 32, m.key + " " + r[0], { s: 18, c: "#222" }) + field(x5 + 150, yy, 90, 50, String(m.d[r[1]])) + dbtn(x5 + 250, yy, 66, 50, "-", "sc.step", r[1] + "|-1") + dbtn(x5 + 322, yy, 66, 50, "+", "sc.step", r[1] + "|1");
        });
        s += okCancel(x5 + 30, y5 + 246, w5 - 60, "sc.ok");
        return s;
      }
      case "trsel": {
        var opts = chans().concat(has("ART") && has("ICP1") ? ["CPP"] : []), x6 = 420, y6 = 120, w6 = 360, h6 = 120 + opts.length * 64 + 70;
        s += dlg(x6, y6, w6, h6, "Select active trend graphs");
        opts.forEach(function (k, i) { var on = m.d[k] !== false, yy = y6 + 74 + i * 64; s += grp("trsel.t", k, rect(x6 + 30, yy, w6 - 60, 54, on ? TEAL : "#7d8084", { rx: 3 }) + rect(x6 + 42, yy + 14, 26, 26, "#fff", { rx: 3 }) + (on ? '<path d="M' + (x6 + 47) + " " + (yy + 27) + " l5 6 l10 -12" + '" stroke="#222" stroke-width="3" fill="none"/>' : "") + txt(x6 + w6 / 2 + 10, yy + 35, k, { s: 20, a: "middle" })); });
        s += okCancel(x6 + 20, y6 + h6 - 70, w6 - 40, "trsel.ok");
        return s;
      }
      case "fwd": return fwdDlg(m);
      case "set": return settingsDlg(m);
      case "info": {
        s += dlg(280, 220, 620, 300, m.title);
        (m.lines || []).forEach(function (l, i) { s += txt(310, 300 + i * 30, l, { s: 17, c: "#222" }); });
        s += dbtn(310, 440, 560, 52, "ok", "d.close");
        return s;
      }
    }
    return s;
  }
  function fwdDlg(m) {
    var x = 200, y = 110, w = 780, h = 640, s = dlg(x, y, w, h, "Transfer measured values"), opts = ["inactive"].concat(chans().filter(function (k) { return k !== "T2"; }).map(function (k) { return k === "ART" ? "ART" : k; }));
    if (m.step === 0) {
      s += txt(x + 30, y + 80, "Select Channel", { s: 18, c: "#222" });
      ["Connect the analogue outputs (OUT1, OUT2) to the patient monitor", "Assign the desired measurement to the respective output", "Not used channels leave inactive"].forEach(function (t, i) { s += txt(x + 40, y + 112 + i * 26, "• " + t, { s: 15, c: "#333" }); });
      s += txt(x + 30, y + 210, "Note: T1/T2 can only be forwarded to REC", { s: 14, c: "#333" });
      ["OUT1", "OUT2", "REC"].forEach(function (o, i) {
        var yy = y + 240 + i * 80, cur = m.d[o];
        s += field(x + 60, yy, 220, 52, cur) + dbtn(x + 292, yy, 60, 52, "<", "fwd.cyc", o + "|-1") + dbtn(x + 358, yy, 60, 52, ">", "fwd.cyc", o + "|1");
        s += '<path d="M' + (x + 450) + " " + (yy + 18) + " h40 v-8 l16 16 l-16 16 v-8 h-40 Z" + '" fill="#fff" stroke="#555"/>' + txt(x + 540, yy + 34, o, { s: 20, c: "#222" });
      });
      s += txt(x + 60, y + 486, "Gain: 150 mV/°C · Offset: 15 °C ≙ 0 V (REC)", { s: 13, c: "#444" });
      s += okCancel(x + 30, y + h - 74, w - 60, "fwd.next", null, null, "go");
    } else {
      var z = m.step === 1, vals = { p: z ? "0 mmHg" : "20 mmHg", t: z ? "35°C" : "37°C" };
      s += txt(x + 30, y + 80, z ? "Zero calibration" : "Confirm", { s: 20, c: "#222" });
      (z ? ["A pressure of 0 mmHg / temperature of 35 °C is now output.", "Zero the patient monitor: it must display 0 mmHg.", "REC: voltmeter must read 1 V (0 mmHg) or 3 V (35 °C).", "Then press Confirm-Continue."] : ["A pressure of 20 mmHg / temperature of 37 °C is now output.", "Patient monitor must display 20 mmHg (± 2 mmHg).", "REC: 1.2 V for 20 mmHg or 3.3 V for 37 °C.", "Then press Confirm-Continue."]).forEach(function (t, i) { s += txt(x + 40, y + 116 + i * 28, "• " + t, { s: 15, c: "#333" }); });
      ["OUT1", "OUT2", "REC"].forEach(function (o, i) {
        var yy = y + 270 + i * 72, cur = m.d[o], isT = cur === "T1";
        s += field(x + 60, yy, 180, 50, cur) + field(x + 260, yy, 140, 50, cur === "inactive" ? "—" : isT ? vals.t : vals.p, { c: "#c0141b" }) + '<path d="M' + (x + 430) + " " + (yy + 17) + " h40 v-8 l16 16 l-16 16 v-8 h-40 Z" + '" fill="#fff" stroke="#555"/>' + txt(x + 520, yy + 33, o, { s: 20, c: "#222" });
      });
      s += okCancel(x + 30, y + h - 74, w - 60, "fwd.next", null, null, "go");
    }
    return s;
  }

  /* ---------------- Settings ---------------- */
  var STABS = ["General", "Date / Time", "Alarm Limits", "Channel", "Data", "Info", "Admin"];
  function settingsDlg(m) {
    var x = 70, y = 90, w = 1050, h = 690, s = dlg(x, y, w, h, "Settings");
    STABS.forEach(function (t, i) { s += grp("set.tab", t, rect(x + 20 + i * 146, y + 58, 140, 40, m.tab === t ? "#fff" : "#7d8084", { rx: 3 }) + txt(x + 90 + i * 146, y + 84, t, { s: 16, a: "middle", c: m.tab === t ? "#111" : "#fff" })); });
    var cy = y + 120, d = m.d;
    function row(i, label, value, cyc) {
      var yy = cy + i * 70;
      return txt(x + 50, yy + 32, label, { s: 19, c: "#222" }) + field(x + 450, yy, 380, 50, value) + (cyc ? dbtn(x + 842, yy, 70, 50, "<", "set.cyc", cyc + "|-1") + dbtn(x + 918, yy, 70, 50, ">", "set.cyc", cyc + "|1") : "");
    }
    if (m.tab === "General") {
      s += row(0, "Language", "English", "lang") + row(1, "Scale Graph Live", d.liveScale, "live") + row(2, "Scale Graph Trend", d.trendScale, "trend");
      s += txt(x + 50, cy + 242, "Display Brightness", { s: 19, c: "#222" });
      for (var b = 1; b <= 5; b++) s += rect(x + 450 + (b - 1) * 76, cy + 210, 70, 50, b <= d.bright ? "#2aa7d6" : "#fff", { stroke: "#9a9da1" });
      s += dbtn(x + 842, cy + 210, 70, 50, "-", "set.br", -1) + dbtn(x + 918, cy + 210, 70, 50, "+", "set.br", 1);
      s += txt(x + 50, cy + 312, "Key Sound", { s: 19, c: "#222" }) + grp("set.ks", null, rect(x + 450, cy + 280, 380, 50, d.keySound ? TEAL : "#7d8084", { rx: 3 }) + txt(x + 640, cy + 312, d.keySound ? "Active" : "Inactive", { s: 19, a: "middle" }));
    } else if (m.tab === "Date / Time") {
      var dt = fDT(nowMs());
      s += row(0, "Date", dt[0], null) + row(1, "Time", dt[1].slice(0, 5), null) + row(2, "Format", "yyyy-mm-dd 24h", null);
      s += txt(x + 50, cy + 250, "The date/time can only be set in the Start screen. It cannot be changed during a measurement.", { s: 16, c: "#8a1c1c" });
    } else if (m.tab === "Alarm Limits") {
      var sub = m.sub || 0, subs = ["Alarm 1", "Alarm 2", "Alarm 3", "Alarm 4", "Extended"];
      subs.forEach(function (t, i) { s += grp("set.sub", i, rect(x + 30 + i * 120, y + 108, 114, 34, sub === i ? "#fff" : "#9b9ea2", { rx: 3 }) + txt(x + 87 + i * 120, y + 131, t, { s: 15, a: "middle", c: sub === i ? "#111" : "#fff" })); });
      if (sub < 4) {
        s += txt(x + 270, y + 170, "min", { s: 15, a: "middle", c: "#333" }) + txt(x + 560, y + 170, "max", { s: 15, a: "middle", c: "#333" });
        LIMTABS[sub].forEach(function (k, i) {
          var yy = y + 182 + i * 78, l = d.lim[k];
          s += txt(x + 50, yy + 34, LIM[k].lab, { s: 19, c: "#222" });
          s += field(x + 200, yy, 90, 50, fmtL(k, l.lo)) + dbtn(x + 296, yy, 56, 50, "-", "set.lim", k + "|lo|-1") + dbtn(x + 356, yy, 56, 50, "+", "set.lim", k + "|lo|1");
          s += field(x + 490, yy, 90, 50, fmtL(k, l.hi)) + dbtn(x + 586, yy, 56, 50, "-", "set.lim", k + "|hi|-1") + dbtn(x + 646, yy, 56, 50, "+", "set.lim", k + "|hi|1");
          s += grp("set.limon", k, rect(x + 730, yy, 270, 50, l.on ? "#2aa7d6" : "#7d8084", { rx: 3 }) + rect(x + 742, yy + 12, 26, 26, "#fff", { rx: 3 }) + (l.on ? '<path d="M' + (x + 747) + " " + (yy + 25) + " l5 6 l10 -12" + '" stroke="#222" stroke-width="3" fill="none"/>' : "") + txt(x + 790, yy + 32, "Alarm Active", { s: 18 }));
        });
      } else {
        s += txt(x + 60, y + 212, "Default Alarm Limits", { s: 19, c: "#222" }) + dbtn(x + 420, y + 182, 340, 50, "txt", "set.load", "def", { label: "Load" });
        s += txt(x + 60, y + 292, "Clinic Alarm Limits", { s: 19, c: "#222" }) + dbtn(x + 420, y + 262, 160, 50, "txt", "set.load", "clinic", { label: "Load", dis: !S.clinicLim }) + dbtn(x + 600, y + 262, 160, 50, "txt", "set.save", null, { label: "Save..." });
        s += txt(x + 60, y + 360, S.clinicLim ? "Clinic limits saved · selectable as \u201cClinic\u201d on the Welcome screen." : "No clinic-specific limits saved yet. Save requires the admin password.", { s: 15, c: "#333" });
      }
    } else if (m.tab === "Channel") {
      var sub2 = m.sub2 || 0;
      ["CPPopt", "Colors"].forEach(function (t, i) { s += grp("set.sub2", i, rect(x + 30 + i * 120, y + 108, 114, 34, sub2 === i ? "#fff" : "#9b9ea2", { rx: 3 }) + txt(x + 87 + i * 120, y + 131, t, { s: 15, a: "middle", c: sub2 === i ? "#111" : "#fff" })); });
      if (sub2 === 0) {
        s += txt(x + 50, y + 192, "CPPopt", { s: 19, c: "#222" }) + field(x + 450, y + 160, 380, 50, d.cppWin + " h") + dbtn(x + 842, y + 160, 70, 50, "<", "set.cyc", "cpp|-1") + dbtn(x + 918, y + 160, 70, 50, ">", "set.cyc", "cpp|1");
        [["ORx", "orx"], ["PRx", "prx"]].forEach(function (r, i) {
          var yy = y + 250 + i * 130, c = d[r[1] + "Col"];
          s += txt(x + 50, yy + 32, r[0], { s: 19, c: "#222" });
          s += field(x + 300, yy, 100, 46, c[1].toFixed(2)) + dbtn(x + 406, yy, 52, 46, "-", "set.col", r[1] + "|1|-1") + dbtn(x + 462, yy, 52, 46, "+", "set.col", r[1] + "|1|1");
          s += field(x + 640, yy, 100, 46, c[2].toFixed(2)) + dbtn(x + 746, yy, 52, 46, "-", "set.col", r[1] + "|2|-1") + dbtn(x + 802, yy, 52, 46, "+", "set.col", r[1] + "|2|1");
          var bx = x + 300, bw = 560, X = function (v) { return bx + (v + 1) / 2 * bw; };
          s += rect(bx, yy + 56, X(c[1]) - bx, 20, GRN) + rect(X(c[1]), yy + 56, X(c[2]) - X(c[1]), 20, YEL) + rect(X(c[2]), yy + 56, bx + bw - X(c[2]), 20, RED);
          s += txt(bx, yy + 96, "-1.0", { s: 12, c: "#333" }) + txt(bx + bw, yy + 96, "+1.0", { s: 12, a: "end", c: "#333" });
        });
      } else {
        var keys = ["ICP1", "ICP2", "ICPT", "pO2", "CPP", "ART", "T1", "T2", "CVP"];
        keys.forEach(function (k, i) {
          var cc = i % 3, rr = Math.floor(i / 3), xx = x + 60 + cc * 330, yy = y + 170 + rr * 90;
          s += txt(xx, yy + 34, k, { s: 19, c: "#222" }) + grp("set.colpick", k, rect(xx + 90, yy, 170, 52, d.colors[k] || "#fff", { rx: 3, stroke: "#555" }));
        });
        if (m.pick) {
          s += rect(x + 620, y + 150, 390, 430, "#e9ebee", { rx: 4, stroke: "#555", sw: 2 }) + txt(x + 815, y + 186, "Set Color for " + m.pick, { s: 20, a: "middle", c: "#222" });
          COLORS.forEach(function (c, i) { s += grp("set.colset", c, rect(x + 640 + (i % 4) * 90, y + 210 + Math.floor(i / 4) * 80, 80, 70, c, { stroke: "#555" })); });
        }
      }
    } else if (m.tab === "Data") {
      s += txt(x + 50, cy + 32, "Export data to USB stick", { s: 19, c: "#222" }) + dbtn(x + 450, cy, 380, 50, "txt", "set.export", null, { label: "Export…" });
      s += txt(x + 50, cy + 102, "USB stick", { s: 19, c: "#222" }) + grp("set.usb", null, rect(x + 450, cy + 70, 380, 50, S.usb ? TEAL : "#7d8084", { rx: 3 }) + txt(x + 640, cy + 102, S.usb ? "Inserted" : "Not inserted (tap to insert)", { s: 17, a: "middle" }));
      s += txt(x + 50, cy + 172, "Download to PC", { s: 19, c: "#222" }) + field(x + 450, cy + 140, 380, 50, "USB-B PC interface", { s: 16 });
      s += txt(x + 50, cy + 250, "Storage used: " + Math.round(S.storage) + "% (3.3 GB, up to 10 days)", { s: 16, c: "#333" });
    } else if (m.tab === "Info") {
      var it = m.info || "Device", tabs = ["Device"].concat(CFG[S.cfg].P1 === "pto" ? ["PTO"] : []).concat(CFG[S.cfg].tel ? ["P-tel"] : []);
      tabs.forEach(function (t, i) { s += grp("set.info", t, rect(x + 30 + i * 120, y + 108, 114, 34, it === t ? "#fff" : "#9b9ea2", { rx: 3 }) + txt(x + 87 + i * 120, y + 131, t, { s: 15, a: "middle", c: it === t ? "#111" : "#fff" })); });
      var rows = it === "Device" ? [["Serial number", "84.SIM01"], ["Software version", "g3.22.00.0000 (sim)"], ["Firmware version", "f3.22.00.0000 (sim)"], ["Hardware", "REF 095294-001 (NeuroSmart logO)"]] : it === "PTO" ? [["Catheter", "NEUROVENT-PTO"], ["Catheter serial number", "E 820 3410"], ["pO2 amplitude", S.faults.lwl ? "212 (< 375!)" : String(M.cur.AMP)]] : [["Reader TDT1 readP SN", "50123"], ["NEUROVENT-P-tel SN", "101014"]];
      rows.forEach(function (r, i) { s += txt(x + 60, y + 200 + i * 56, r[0], { s: 19, c: "#222" }) + field(x + 450, y + 170 + i * 56, 440, 46, r[1], { s: 17 }); });
    } else if (m.tab === "Admin") {
      if (!m.adminOk) {
        s += txt(x + w / 2, cy + 80, "Password-protected area", { s: 22, a: "middle", c: "#222" }) + field(x + 330, cy + 110, 390, 52, m.pw ? m.pw.replace(/./g, "•") : "", { s: 22 }) + dbtn(x + 730, cy + 110, 70, 52, "pen", "set.pw");
        s += txt(x + w / 2, cy + 200, "Mật khẩu xuất xưởng: raumedic (HDSD 3.6.1). Chỉ đổi khi không đang đo.", { s: 15, a: "middle", c: "#444" });
      } else {
        var a = d.admin;
        s += row(0, "Alarm Global Audio Mode", a.mode === "Paused" ? "Paused, " + a.min + "'" : "Off", "audio") + row(1, "Reminder Signal", a.reminder ? "On" : "Off", "rem");
        s += txt(x + 50, cy + 172, "System Reset", { s: 19, c: "#222" }) + dbtn(x + 450, cy + 140, 538, 50, "txt", "set.reset", null, { label: "Reset to factory settings" });
        s += txt(x + 50, cy + 242, "Change Password", { s: 19, c: "#222" }) + dbtn(x + 450, cy + 210, 538, 50, "pen", "set.chpw");
        s += txt(x + 50, cy + 312, "Export Logfiles", { s: 19, c: "#222" }) + dbtn(x + 450, cy + 280, 538, 50, "txt", "set.log", null, { label: "Export to USB" });
      }
    }
    s += okCancel(x + 30, y + h - 74, w - 60, "set.ok");
    return s;
  }

  /* ---------------- bàn phím chữ ---------------- */
  function keyboard() {
    var k = S.kb, x = 120, y = 300, w = 950, s = '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#000" opacity="0.4"/>' + rect(x, y, w, 470, "#e3e5e8", { rx: 6, stroke: "#555", sw: 2 });
    s += txt(x + 20, y + 36, k.title, { s: 20, c: "#222" }) + field(x + 20, y + 50, w - 40, 54, k.pw ? k.str.replace(/./g, "•") : k.str, { left: true, s: 24 });
    var rows = ["1234567890", "qwertyuiop", "asdfghjkl-", "zxcvbnm_."];
    rows.forEach(function (r, i) { for (var j = 0; j < r.length; j++) { var ch = k.upper ? r[j].toUpperCase() : r[j]; s += grp("kb.k", ch, rect(x + 20 + j * 91, y + 120 + i * 62, 85, 56, "#fff", { rx: 4, stroke: "#999" }) + txt(x + 62 + j * 91, y + 157 + i * 62, ch, { s: 22, a: "middle", c: "#111" })); } });
    s += dbtn(x + 20, y + 372, 160, 56, "txt", "kb.shift", null, { label: k.upper ? "abc" : "ABC" }) + dbtn(x + 190, y + 372, 300, 56, "txt", "kb.k", " ", { label: "space" }) + dbtn(x + 500, y + 372, 130, 56, "txt", "kb.bs", null, { label: "⌫", s: 24 });
    s += dbtn(x + 640, y + 372, 140, 56, "x", "kb.cancel") + dbtn(x + 790, y + 372, 140, 56, "ok", "kb.ok");
    return s;
  }

  /* ---------------- render ---------------- */
  var root = null, svgEl = null, hooks = {};
  function render() {
    if (!root) return;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + VW + " " + VH + '" role="application" aria-label="NeuroSmart logO mô phỏng, bấm được" style="display:block;width:100%;height:auto">';
    s += housing();
    s += '<g transform="translate(' + SX + "," + SY + ')"><svg x="0" y="0" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" overflow="hidden"><g style="filter:brightness(' + (0.55 + S.bright * 0.11) + ')">';
    if (S.power === "off") s += rect(0, 0, W, H, "#050505") + txt(W / 2, H / 2, "", { s: 18 });
    else if (S.power === "boot") s += vBoot();
    else {
      s += rect(0, 0, W, H, "#000") + statusArea() + menuArea();
      if (S.phase === "welcome") s += vWelcome();
      else s += S.view === "home" ? vReading() : S.view === "live" ? vLive() : S.view === "trend" ? vTrend() : vCppopt();
      if (S.modal) s += modal();
      if (S.kb) s += keyboard();
      if (S.toast && S.toast.until > Date.now()) s += rect(240, 700, 700, 64, "#202227", { rx: 8, stroke: "#7d8084" }) + txt(590, 740, S.toast.t, { s: 19, a: "middle" });
    }
    s += '</g><g id="hl"></g></svg></g></svg>';
    root.innerHTML = s;
    svgEl = root.firstChild;
    drawWaves();
    if (hooks.afterRender) hooks.afterRender(svgEl);
  }
  function toast(t) { S.toast = { t: t, until: Date.now() + 2800 }; }

  /* ---------------- sóng ---------------- */
  function drawWaves() {
    if (!svgEl) return;
    var ws = svgEl.querySelectorAll("path[data-wave]"); if (!ws.length) return;
    var now = Date.now() / 1000, hr = 82, per = 60 / hr, sys = val("SYS") || 120, dia = val("DIA") || 70, icp = val("ICP1") != null ? val("ICP1") : val("ICPT") || 10, amp = val("ICPA1") || 3, cvp = val("CVP") || 8;
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i], k = w.getAttribute("data-wave"), x0 = +w.getAttribute("data-x0"), x1 = +w.getAttribute("data-x1"), y0 = +w.getAttribute("data-y0"), y1 = +w.getAttribute("data-y1"), lo = +w.getAttribute("data-lo"), hi = +w.getAttribute("data-hi");
      var n = Math.round((x1 - x0) / 3), d = "", span = 5;
      for (var j = 0; j <= n; j++) {
        var t = now - span + span * j / n, ph = ((t / per) % 1 + 1) % 1, v;
        if (k === "art") v = S.zeroing ? 0 : dia + (sys - dia) * artShape(ph);
        else if (k === "cvp") v = S.zeroing ? 0 : cvp + 1.6 * Math.sin(2 * Math.PI * ph) * Math.exp(-ph) + 1 * Math.sin(2 * Math.PI * t / 4.5);
        else v = icp + amp * (0.55 * Math.exp(-Math.pow((ph - 0.12) / 0.05, 2)) + (icp > 20 ? 0.7 : 0.4) * Math.exp(-Math.pow((ph - 0.3) / 0.06, 2)) + 0.25 * Math.exp(-Math.pow((ph - 0.5) / 0.07, 2))) + 0.8 * Math.sin(2 * Math.PI * t / 4.5) - amp * 0.3;
        var y = y1 - (clamp(v, lo, hi) - lo) / (hi - lo) * (y1 - y0);
        d += (j ? "L" : "M") + f1(x0 + (x1 - x0) * j / n) + " " + f1(y);
      }
      w.setAttribute("d", d);
    }
  }
  function artShape(ph) { if (ph < 0.12) return Math.sin(ph / 0.12 * Math.PI / 2); var v = Math.exp(-(ph - 0.12) * 3.1); v -= 0.13 * Math.exp(-Math.pow((ph - 0.37) / 0.025, 2)); v += 0.06 * Math.exp(-Math.pow((ph - 0.43) / 0.04, 2)); return (v - 0.05) / 0.95; }
  function waveLoop() { drawWaves(); requestAnimationFrame(waveLoop); }

  /* ---------------- hành động ---------------- */
  function cyc(arr, cur, dir) { var i = arr.indexOf(cur); return arr[(i + dir + arr.length) % arr.length]; }
  var A = {
    "hk.power": function () {
      if (S.power === "off") { S.power = "boot"; S.boot = Date.now(); setTimeout(function () { S.power = "on"; S.phase = "welcome"; S.welcome = { f: 0, al: 0 }; S.clinicDraft = ""; render(); if (hooks.action) hooks.action("boot.done"); }, 2600); return; }
      if (S.power === "on") S.modal = { k: "off" };
    },
    "off.ok": function () { S.modal = null; S.power = "off"; S.phase = "off"; S.view = "home"; },
    "hk.lock": function () { S.lock = !S.lock; toast(S.lock ? "Keylock on" : "Keylock off"); },
    "hk.alarm": function () {
      var any = false;
      limKeys().forEach(function (k) { if (alarmOf(k) && !S.ack[k]) { S.ack[k] = true; any = true; } });
      S.msgs.forEach(function (m) { if (m.code.charAt(0) !== "P") S.seen[m.code] = true; });
      if (S.audioPause > M.t) { S.audioPause = 0; toast("AUDIO PAUSED cancelled"); }
      else if (S.audioOff) { S.audioOff = false; toast("AUDIO OFF cancelled"); }
      else toast(any ? "ALARM ACTIVATED: audible alarm acknowledged" : "No active alarm");
    },
    "hk.alarmlong": function () {
      if (S.admin.mode === "Off") { S.audioOff = true; toast("AUDIO OFF: all audible alarms suppressed"); }
      else { S.audioPause = M.t + S.admin.min * 60; toast("AUDIO PAUSED " + S.admin.min + " min"); }
    },
    "m.home": function () { S.view = "home"; S.modal = null; },
    "m.view": function () { if (S.phase !== "measure") return; S.view = NEXTV[S.view]; },
    "m.mute": function () { if (S.audioPause > M.t) S.audioPause = 0; else { S.audioPause = M.t + S.admin.min * 60; toast("AUDIO PAUSED " + S.admin.min + " min · PRx/ORx/CPPopt ignore this period"); } },
    "m.marker": function () { S.markers.push(M.t); toast("Marker set " + fDT(nowMs())[1]); },
    "m.settings": function () { S.modal = { k: "set", tab: "General", d: setDraft() }; },
    "m.dialog": function () { S.modal = { k: "msg", ch: "all" }; },
    "m.fwd": function () { if (S.phase !== "measure") return; S.modal = { k: "fwd", step: 0, d: { OUT1: S.fwd.OUT1, OUT2: S.fwd.OUT2, REC: S.fwd.REC } }; },
    "d.close": function () { S.modal = null; },
    "rv.big": function (g) { S.modal = { k: "big", key: g }; },
    "rv.msg": function (g) { S.modal = { k: "msg", ch: g }; },
    "msg.ok": function () { S.msgs.forEach(function (m) { if (m.code.charAt(0) !== "P") S.seen[m.code] = true; }); if (S.faults.p1off) { /* xác nhận rút cảm biến */ } S.modal = null; },
    "lim.open": function (g) { var l = S.lim[g]; S.modal = { k: "lim", key: g, d: { lo: l.lo, hi: l.hi, on: l.on } }; },
    "lim.step": function (g) { var p = g.split("|"), m = S.modal, k = m.key; limStep(m.d, k, p[0], +p[1]); },
    "lim.act": function () { S.modal.d.on = !S.modal.d.on; },
    "lim.def": function () { var k = S.modal.key; S.modal.d = { lo: LIM[k].lo, hi: LIM[k].hi, on: LIM[k].on }; },
    "lim.ok": function () { var m = S.modal; S.lim[m.key] = { lo: m.d.lo, hi: m.d.hi, on: m.d.on }; S.modal = null; toast("Alarm limits " + LIM[m.key].lab + ": " + fmtL(m.key, m.d.lo) + " – " + fmtL(m.key, m.d.hi) + (m.d.on ? "" : " (inactive)")); },
    "art.zero": function () { S.modal = { k: "zero" }; },
    "zero.ok": function () { S.modal = null; S.zeroing = true; S.zeroART = true; toast("0 mmHg · close the transducer valve to continue"); setTimeout(function () { S.zeroing = false; render(); }, 4000); },
    "pos.cyc": function (g) { var p = g.split("|"), m = S.modal; if (p[0] === "pos") m.pos = cyc(["ICP2", "ART", "CVP"], m.pos, +p[1]); else m.zero = cyc(["RAUMEDIC", "conventional", "Keep"], m.zero, +p[1]); },
    "pos.ok": function () { var m = S.modal; S.p2pos = m.pos === "ICP2" ? "ART" : m.pos; S.modal = null; if (m.zero === "conventional") S.modal = { k: "zero" }; else S.zeroART = m.zero === "Keep"; },
    "w.prev": function (g) { var w = S.welcome; if (g === "wf") w.f = (w.f + 2) % 3; else w.al = (w.al + 2) % 3; },
    "w.next": function (g) { var w = S.welcome; if (g === "wf") w.f = (w.f + 1) % 3; else w.al = (w.al + 1) % 3; },
    "w.clinic": function () { S.kb = { title: "Clinic ID", str: S.clinicDraft || "", cb: "clinic" }; },
    "w.delete": function () { S.modal = { k: "info", title: "Delete data", lines: ["All measurement data on the NeuroSmart will be deleted.", "(Simulation: data is not deleted.)"] }; },
    "w.start": function () {
      var w = S.welcome;
      if (w.f === 2) { S.modal = { k: "info", title: "View measurement", lines: ["Select patient and measurement number, then confirm.", "(Simulation: opens the trend of the previous measurement.)"] }; return; }
      if (w.f === 0) { S.patNo++; S.measNo = 1; } else S.measNo++;
      S.clinic = S.clinicDraft || (w.f === 1 ? S.clinic : "");
      if (w.al === 0) S.lim = freshLim(); else if (w.al === 1 && S.clinicLim) S.lim = JSON.parse(JSON.stringify(S.clinicLim));
      S.phase = "measure"; S.view = "home"; S.zeroART = false;
      if (CFG[S.cfg].P2 === "art") S.modal = { k: "pos", pos: "ART", zero: "conventional" };
      toast("Measurement started");
    },
    "kb.k": function (g) { if (S.kb.str.length < 20) S.kb.str += g; },
    "kb.bs": function () { S.kb.str = S.kb.str.slice(0, -1); },
    "kb.shift": function () { S.kb.upper = !S.kb.upper; },
    "kb.cancel": function () { S.kb = null; },
    "kb.ok": function () { var k = S.kb; S.kb = null; KB[k.cb](k.str); },
    "live.scale": function (g) { var sc = liveScale(g); S.modal = { k: "scale", key: g, live: true, d: sc.slice() }; },
    "tr.scale": function (g) { var sc = trendScale(g); S.modal = { k: "scale", key: g, live: false, d: sc.slice() }; },
    "sc.step": function (g) { var p = g.split("|"), m = S.modal, st = m.key === "T1" || m.key === "T2" ? 1 : 5; var nv = m.d[+p[0]] + st * +p[1]; if (+p[0] === 0 && nv >= m.d[1]) return; if (+p[0] === 1 && nv <= m.d[0]) return; m.d[+p[0]] = nv; },
    "sc.ok": function () { var m = S.modal; if (m.live) { S.scales[m.key] = m.d.slice(); S.liveScale = "User-defined"; } else { S.scales["t" + m.key] = m.d.slice(); S.trendScale = "User-defined"; } S.modal = null; },
    "tr.nav": function (g) {
      var maxOff = Math.max(0, M.hist.length - ZOOMS[S.trendZoom]);
      if (g === "zoomout") S.trendZoom = Math.min(ZOOMS.length - 1, S.trendZoom + 1);
      if (g === "zoomin") S.trendZoom = Math.max(0, S.trendZoom - 1);
      if (g === "back") S.trendOff = Math.min(maxOff, S.trendOff + Math.round(ZOOMS[S.trendZoom] / 2));
      if (g === "fwd") S.trendOff = Math.max(0, S.trendOff - Math.round(ZOOMS[S.trendZoom] / 2));
      if (g === "first") S.trendOff = maxOff;
      if (g === "now") S.trendOff = 0;
    },
    "tr.sel": function () { S.modal = { k: "trsel", d: JSON.parse(JSON.stringify(S.trendSel)) }; },
    "trsel.t": function (g) { S.modal.d[g] = S.modal.d[g] === false; },
    "trsel.ok": function () { S.trendSel = S.modal.d; S.modal = null; },
    "fwd.cyc": function (g) {
      var p = g.split("|"), m = S.modal, opts = ["inactive"].concat(chans().filter(function (k) { return k !== "T2"; }));
      if (p[0] !== "REC") opts = opts.filter(function (k) { return k !== "T1"; });
      m.d[p[0]] = cyc(opts, m.d[p[0]], +p[1]);
    },
    "fwd.next": function () {
      var m = S.modal;
      if (m.step === 0 && m.d.OUT1 === "inactive" && m.d.OUT2 === "inactive" && m.d.REC === "inactive") { S.fwd = { OUT1: "inactive", OUT2: "inactive", REC: "inactive", active: false }; S.modal = null; toast("Forwarding deactivated"); return; }
      if (m.step < 2) { m.step++; return; }
      S.fwd = { OUT1: m.d.OUT1, OUT2: m.d.OUT2, REC: m.d.REC, active: true }; S.modal = null; toast("Forwarding active: " + ["OUT1", "OUT2", "REC"].filter(function (o) { return m.d[o] !== "inactive"; }).map(function (o) { return m.d[o] + "→" + o; }).join(", "));
    },
    "set.tab": function (g) { S.modal.tab = g; S.modal.pick = null; },
    "set.sub": function (g) { S.modal.sub = +g; },
    "set.sub2": function (g) { S.modal.sub2 = +g; S.modal.pick = null; },
    "set.cyc": function (g) {
      var p = g.split("|"), d = S.modal.d, dir = +p[1];
      if (p[0] === "lang") toast("Language: English (simulation)");
      if (p[0] === "live") d.liveScale = cyc(["Autoscale", "Setup 1", "Setup 2", "Setup 3", "User-defined"], d.liveScale, dir);
      if (p[0] === "trend") d.trendScale = cyc(["Setup 1", "Setup 2", "Setup 3", "User-defined"], d.trendScale, dir);
      if (p[0] === "cpp") d.cppWin = cyc([4, 6, 8, 12], d.cppWin, dir);
      if (p[0] === "audio") { var o = ["Paused|2", "Paused|5", "Paused|10", "Off|0"], cur = d.admin.mode === "Off" ? "Off|0" : "Paused|" + d.admin.min, n = cyc(o, cur, dir).split("|"); d.admin.mode = n[0]; d.admin.min = +n[1] || d.admin.min; }
      if (p[0] === "rem") d.admin.reminder = !d.admin.reminder;
    },
    "set.br": function (g) { S.modal.d.bright = clamp(S.modal.d.bright + +g, 1, 5); },
    "set.ks": function () { S.modal.d.keySound = !S.modal.d.keySound; },
    "set.lim": function (g) { var p = g.split("|"); limStep(S.modal.d.lim[p[0]], p[0], p[1], +p[2]); },
    "set.limon": function (g) { var l = S.modal.d.lim[g]; l.on = !l.on; },
    "set.load": function (g) { if (g === "def") S.modal.d.lim = freshLim(); else if (S.clinicLim) S.modal.d.lim = JSON.parse(JSON.stringify(S.clinicLim)); toast(g === "def" ? "Default alarm limits loaded" : "Clinic alarm limits loaded"); },
    "set.save": function () { S.kb = { title: "Password", str: "", pw: true, cb: "saveclinic" }; },
    "set.col": function (g) { var p = g.split("|"), c = S.modal.d[p[0] + "Col"], i = +p[1], nv = +(c[i] + 0.05 * +p[2]).toFixed(2); if (i === 1 && nv >= c[2]) return; if (i === 2 && nv <= c[1]) return; c[i] = clamp(nv, -1, 1); },
    "set.colpick": function (g) { S.modal.pick = g; },
    "set.colset": function (g) { S.modal.d.colors[S.modal.pick] = g; S.modal.pick = null; },
    "set.export": function () { toast(S.usb ? "Data exported to USB stick" : "No USB stick detected"); },
    "set.usb": function () { S.usb = !S.usb; },
    "set.info": function (g) { S.modal.info = g; },
    "set.pw": function () { S.kb = { title: "Password", str: "", pw: true, cb: "admin" }; },
    "set.reset": function () { toast("Factory reset is only possible when no measurement is running (simulation)"); },
    "set.chpw": function () { S.kb = { title: "New password", str: "", pw: false, cb: "chpw" }; },
    "set.log": function () { toast(S.usb ? "Logfile exported (encrypted) to USB stick" : "Insert a USB stick first (Data tab)"); },
    "set.ok": function () {
      var d = S.modal.d;
      S.liveScale = d.liveScale; S.trendScale = d.trendScale; S.bright = d.bright; S.keySound = d.keySound; S.lim = d.lim; S.cppWin = d.cppWin; S.prxCol = d.prxCol; S.orxCol = d.orxCol; S.colors = d.colors; S.admin = d.admin;
      S.modal = null; toast("Settings saved");
    },
    "st.patient": function () { S.modal = { k: "info", title: "Patient", lines: ["Patient No.: " + pad3(S.patNo) + " (assigned by the device)", "Clinic ID: " + (S.clinic || "---"), "Measurement No.: " + S.measNo, "Status area: display only, not operable."] }; }
  };
  var KB = {
    clinic: function (s) { S.clinicDraft = s; },
    admin: function (s) { if (S.modal && s === S.admin.pw) { S.modal.adminOk = true; } else toast("Wrong password"); },
    saveclinic: function (s) { if (s === S.admin.pw) { S.clinicLim = JSON.parse(JSON.stringify(S.modal.d.lim)); toast("Clinic alarm limits saved"); } else toast("Wrong password"); },
    chpw: function (s) { if (s.length >= 4) { S.modal.d.admin.pw = s; S.admin.pw = s; toast("Password changed"); } else toast("Password too short"); }
  };
  function setDraft() { return JSON.parse(JSON.stringify({ liveScale: S.liveScale, trendScale: S.trendScale, bright: S.bright, keySound: S.keySound, lim: S.lim, cppWin: S.cppWin, prxCol: S.prxCol, orxCol: S.orxCol, colors: S.colors, admin: S.admin })); }
  function limStep(d, k, which, dir) {
    var L = LIM[k], st = L.d, nv = +(d[which] + dir * st).toFixed(1);
    nv = clamp(nv, L.r[0], L.r[1]);
    if (which === "lo" && nv > d.hi - st) return;
    if (which === "hi" && nv < d.lo + st) return;
    d[which] = nv;
  }

  /* ---------------- vòng lặp ---------------- */
  var last = Date.now(), lastBeep = 0, AC = null;
  function beep(pri) {
    if (!S.sound) return;
    var now = Date.now(), gap = pri === "hi" ? 6000 : 15000; if (now - lastBeep < gap) return; lastBeep = now;
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var n = pri === "hi" ? 5 : 3; for (var i = 0; i < n; i++) { var o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = pri === "hi" ? 960 : 700; g.gain.value = 0.05; o.connect(g); g.connect(AC.destination); var t0 = AC.currentTime + i * 0.18; o.start(t0); o.stop(t0 + 0.12); } } catch (e) { }
  }
  function tick() {
    var now = Date.now(), dt = (now - last) / 1000; last = now;
    if (S.power === "on" && S.phase === "measure") advance(dt * S.speed);
    if (S.power === "on" && audible()) beep(topPri());
    if (!S.hold && S.power !== "boot") render();
    if (hooks.tick) hooks.tick();
  }
  var pressT = null, longFired = false;
  function onDown(ev) {
    if (S) S.hold = true;
    var el = ev.target.closest ? ev.target.closest('[data-a="hk.alarm"]') : null;
    if (el) { longFired = false; pressT = setTimeout(function () { longFired = true; if (!S.explain) { A["hk.alarmlong"](); render(); if (hooks.action) hooks.action("hk.alarmlong"); } }, 3000); }
  }
  function onUp() { if (pressT) { clearTimeout(pressT); pressT = null; } setTimeout(function () { if (S) S.hold = false; }, 30); }
  function onClick(ev) {
    var el = ev.target.closest ? ev.target.closest("[data-a]") : null;
    if (!el || !root.contains(el)) return;
    var a = el.getAttribute("data-a"), g = el.getAttribute("data-g");
    if (S.explain && hooks.explain) { hooks.explain(a, g, el); return; }
    if (a === "hk.alarm" && longFired) { longFired = false; return; }
    if (S.power !== "on" && a !== "hk.power") return;
    if (S.lock && a !== "hk.lock" && a !== "hk.alarm" && a !== "hk.power") { toast("Keylock active · press the keylock key"); render(); return; }
    var fn = A[a]; if (!fn) return;
    fn(g, el, ev);
    render();
    if (hooks.action) hooks.action(a, g);
  }

  window.NSS = {
    mount: function (el) {
      root = el; reset();
      el.addEventListener("click", onClick);
      el.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      evalAlarms(); render(); setInterval(tick, 1000); requestAnimationFrame(waveLoop);
    },
    hooks: hooks, A: A, LIM: LIM, CFG: CFG, SCEN: SCEN,
    get S() { return S; }, get M() { return M; },
    render: render, val: val, chans: chans,
    setScenario: function (k) { M.sc = k; M.scT = M.t; M.mod.map = 0; render(); },
    setCfg: function (k) { S.cfg = k; S.faults = {}; S.p2pos = "ART"; S.view = "home"; if (CFG[k].P2 === "art" && S.phase === "measure") { S.modal = { k: "pos", pos: "ART", zero: "conventional" }; } evalAlarms(); render(); },
    fault: function (k, on) { S.faults[k] = on; if (!on) delete S.faults[k]; if (k === "battery") { S.plugged = !on; if (on) S.battery = 9; } if (k === "storage") S.storage = on ? 98 : 69; S.seen = {}; evalAlarms(); render(); },
    setSpeed: function (x) { S.speed = x; },
    setSound: function (on) { S.sound = on; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch (e) { } },
    resetAll: function () { var sp = S.speed, snd = S.sound, ex = S.explain; reset(); S.speed = sp; S.sound = snd; S.explain = ex; evalAlarms(); render(); },
    skip: function (sec) { advance(sec); render(); }
  };
})();
