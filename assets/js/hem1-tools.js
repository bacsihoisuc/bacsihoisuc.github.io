/* Bác sĩ Hồi sức — HEM1: các công cụ bổ sung theo HDSD v7.7.
   iCO (bolus nhiệt pha loãng), hiệu chuẩn oxy tĩnh mạch, ClearSight (BP Calibration, HRS, cuff, offset), ForeSight (StO2, ΔctHb),
   Patient CCO Cable Test, AFM, Non-Pulsatile, Silence permanently, Intervals/Averaging, General/Advanced Setup/Export Data/Demo,
   bệnh nhân mới, tắt/bật máy. Nạp sau hem1-screen.js, trước HEM1S.mount. Mô phỏng đào tạo, không phải phần mềm của hãng. */
(function () {
  "use strict";
  var E = window.HEM1S, X = E.X, EXT = E.EXT, P = E.P, A = E.A, MODES = E.MODES, C = X.C, KPCB = X.KPCB;
  var txt = X.txt, btn = X.btn, iconBtn = X.iconBtn, panel = X.panel, hit = X.hit, checkbox = X.checkbox, toggleSw = X.toggleSw, menuFrame = X.menuFrame;
  var labSvg = X.labSvg, labTxt = X.labTxt, fmt = X.fmt, status = X.status, scol = X.scol, val = X.val, valAgo = X.valAgo, logEv = X.logEv, msg = X.msg, openKP = X.openKP;
  var clamp = X.clamp, f1 = X.f1, esc = X.esc, nz = X.nz, fTime = X.fTime, fDate = X.fDate, tAt = X.tAt, mmss = X.mmss, simNow = X.simNow;
  var CX0 = C.CX0, CX1 = C.CX1, CY0 = C.CY0, CY1 = C.CY1, NAV = C.NAV, W = C.W, H = C.H;
  var GREEN = C.GREEN, YEL = C.YEL, RED = C.RED, WHITE = C.WHITE, GRAY = C.GRAY, BLUE = C.BLUE, DIM = C.DIM, FF = C.FF;
  var S, M;
  var PW = "1234";

  /* ---------------- thông số mới ---------------- */
  function addP(id, o) { P[id] = o; }
  addP("iCO", { lab: ["iCO"], u: "L/min", d: 1, cat: "FLOW", sc: [0, 12], al: [1.8, 3.6, 7.2, 10.9], st: 0.1, rng: [0, 20] });
  addP("iCI", { lab: ["iCI"], u: "L/min/m²", d: 1, cat: "FLOW", sc: [0, 12], al: [1.0, 2.0, 4.0, 6.0], st: 0.1, rng: [0, 20] });
  addP("iSVR", { lab: ["iSVR"], u: "dyne-s/cm⁵", d: 0, cat: "RESISTANCE", sc: [500, 1500], al: [552, 1088, 1320, 1657], st: 10, rng: [0, 5000] });
  addP("iSVRI", { lab: ["iSVRI"], u: "dyne-s-m²/cm⁵", d: 0, cat: "RESISTANCE", sc: [500, 3000], al: [1000, 1970, 2390, 3000], st: 10, rng: [0, 9950] });
  addP("sCO", { lab: ["sCO"], u: "L/min", d: 1, cat: "FLOW", sc: [0, 12], al: [1.8, 3.6, 7.2, 10.9], st: 0.1, rng: [1, 20] });
  addP("sCI", { lab: ["sCI"], u: "L/min/m²", d: 1, cat: "FLOW", sc: [0, 12], al: [1.0, 2.0, 4.0, 6.0], st: 0.1, rng: [0, 20] });
  addP("CO20s", { lab: ["CO", "20s"], u: "L/min", d: 1, cat: "FLOW", sc: [0, 12], al: [1.8, 3.6, 7.2, 10.9], st: 0.1, rng: [1, 20] });
  addP("CI20s", { lab: ["CI", "20s"], u: "L/min/m²", d: 1, cat: "FLOW", sc: [0, 12], al: [1.0, 2.0, 4.0, 6.0], st: 0.1, rng: [0, 20] });
  addP("SV20s", { lab: ["SV", "20s"], u: "mL/b", d: 0, cat: "FLOW", sc: [0, 160], al: [36, 54, 91, 127], st: 1, rng: [0, 300] });
  addP("SVI20s", { lab: ["SVI", "20s"], u: "mL/b/m²", d: 0, cat: "FLOW", sc: [0, 80], al: [20, 30, 50, 70], st: 1, rng: [0, 200] });
  addP("sEDV", { lab: ["sEDV"], u: "mL", d: 0, cat: "RV FUNCTION", sc: [0, 800], al: [72, 109, 181, 362], st: 1, rng: [0, 800] });
  addP("sRVEF", { lab: ["sRVEF"], u: "%", d: 0, cat: "RV FUNCTION", sc: [0, 100], al: [20, 40, 60, 60], st: 1, rng: [0, 100] });
  addP("HRavg", { lab: ["HR", "avg"], u: "bpm", d: 0, cat: "PRESSURE", sc: [40, 130], al: [60, 70, 100, 120], st: 1, rng: [0, 220] });
  ["A1", "A2", "B1", "B2"].forEach(function (c) { addP("StO2" + c, { lab: ["StO₂ " + c], u: "%", d: 0, cat: "OXIMETRY", sc: [1, 99], al: [50, 60, 85, 90], st: 1, rng: [0, 99] }); });
  ["iCO", "iCI", "iSVR", "iSVRI", "sCO", "sCI", "CO20s", "CI20s", "SV20s", "SVI20s", "sEDV", "sRVEF", "HRavg"].forEach(function (k) { P[k].modes = "Inv"; });
  ["StO2A1", "StO2A2", "StO2B1", "StO2B2"].forEach(function (k) { P[k].modes = "Inv, Mini, Non (ForeSight)"; });
  var LOCS = { brainL: ["Brain (left)", "brain"], brainR: ["Brain (right)", "brain"], shoulder: ["Shoulder", "som"], arm: ["Arm", "som"], flank: ["Flank / abdomen", "som"], abd: ["Abdomen", "som"], quad: ["Leg – quadriceps", "som"], calf: ["Leg – calf", "som"] };
  var CHS = ["A1", "A2", "B1", "B2"];

  EXT.params.push(function (b) {
    b = b.filter(function (p) { return p !== "ScvO2" && p !== "SvO2"; });
    if (S.oxConn) b.push(S.ox.type);
    if (S.mode === "inv") {
      b.push("iCO", "iCI", "iSVR", "iSVRI", "sCO", "sCI", "sEDV", "sRVEF");
      if (S.ecg) b.push("HRavg");
      if (S.zero.p2 === "PAP" && S.s20) b.push("CO20s", "CI20s", "SV20s", "SVI20s");
    }
    if (S.fore.on) CHS.forEach(function (c) { if (S.fore.ch[c]) b.push("StO2" + c); });
    return b;
  });

  /* ---------------- trạng thái khởi tạo ---------------- */
  EXT.init.push(function (s, m) {
    S = s; M = m;
    S.oxConn = true; S.ox = { type: "ScvO2", cal: "vivo", calT: -6 * 3600, hgb: 12.0, hct: 36, off: 0, drift: 0, sqi: 4 };
    S.fore = { on: true, mode: "adult", ch: { A1: "brainL", A2: "brainR", B1: null, B2: null }, avg: "Normal", skinH: 12, skinT0: -2 * 3600, ctV: false, ctT: false, ct: { A1: 0, A2: 0, B1: 0, B2: 0 }, base: { A1: 0, A2: 0, B1: 0, B2: 0 }, skinAck: false };
    S.ico = { cfg: { vol: 10, size: "7.5F", probe: "In-line", mode: "Auto", cc: 0.599, manualCC: false }, ph: "cfg", inj: [], sets: [], last: null, view: "new" };
    S.cs = { cuff: "single", relInt: 30, swInt: 30, optHRS: false, pos: "hrs", offset: 0, offDraft: 0, hrsCal: true, hrsT: -2 * 3600, hrsVal: 0, cal: null, add: null, relAt: null, relUntil: 0, notified: false, use: 3600, active: 1, swAt: null, swUntil: 0, tab: "opt" };
    S.afm = { on: false, set: { surgery: "Open", strat: 15, track: "Manual", max: null }, total: 0, state: "notsug", hist: [], quiet: 0, min: false, bolus: null, analyzeUntil: 0, last: null, paused: false };
    S.chg = { mode: "pct", int: 5 }; S.t24 = false; S.dfmt = "mdy"; S.plotTarget = true; S.alarmsOff = false; S.demo = false; S.usb = false;
    S.ecg = true; S.s20 = true; S.svvInd = true; S.ppvPhys = false; S.analog = { 1: { p: "None", v: "0 - 10 volts", fs: 510, conn: false }, 2: { p: "None", v: "0 - 10 volts", fs: 110, conn: false } };
    S.power = "on"; S.physSub = "tissue"; S.coStart = -9999;
  });

  /* ---------------- mô hình bổ sung ---------------- */
  EXT.step.push(function (v, x, b) {
    // ClearSight: huyết áp đầu ngón tay = huyết áp thật + sai lệch + lỗi HRS/offset + hiệu chuẩn
    if (S.mode === "noninv" && v.MAP != null) {
      var err = (S.cs.hrsCal ? 0 : 5) + (S.cs.optHRS && S.cs.pos === "sedated" ? -S.cs.offset * 0.78 : 0);
      var ds = -6 + err + (S.cs.cal ? S.cs.cal.ds : 0), dd = -3 + err + (S.cs.cal ? S.cs.cal.dd : 0);
      v.trueSYS = v.SYSART; v.trueDIA = v.DIAART;
      v.SYSART += ds; v.DIAART += dd; v.MAP = v.DIAART + (v.SYSART - v.DIAART) / 3;
      if (S.cs.relUntil > M.t || S.cs.swUntil > M.t) ["SYSART", "DIAART", "MAP", "PR", "CO", "CI", "SV", "SVI", "SVV", "PPV", "SVR", "SVRI", "HPI", "Ea", "dPdt"].forEach(function (q) { v[q] = null; });
      if (S.cs.optHRS && S.cs.pos === "sedated") v.HPI = null;
    }
    // CVP qua analog
    var an = analogOf("CVP");
    if (an && S.zero.p2 !== "CVP") v.CVP = clamp(9 - 7 * x.d + nz(0.5), 1, 20);
    if (v.CO != null && v.MAP != null) { v.SVR = 80 * (v.MAP - v.CVP) / v.CO; v.SVRI = v.SVR * b; }
    // oxy tĩnh mạch
    if (!S.oxConn || S.ox.cal === "none") { v.ScvO2 = null; v.SvO2 = null; }
    else { var raw = v.ScvO2 + S.ox.drift; v.ScvO2 = clamp(raw + S.ox.off, 1, 99); v.SvO2 = clamp(raw - 3 + S.ox.off, 1, 99); v.oxRaw = raw; }
    // Swan-Ganz bổ sung
    if (S.mode === "inv") {
      var co = v.SV != null ? v.SV * v.PR / 1000 : null, sv = 80 * x.c * (1 - 0.6 * x.d);
      var since = M.t - (S.coStart || -9999);
      var sco = sv * x.pr / 1000 * (1 + nz(0.04));
      v.sCO = S.coRun && since >= 120 ? sco : null; v.sCI = v.sCO != null ? v.sCO / b : null;
      v.sEDV = v.sCO != null && S.ecg ? v.EDV != null ? v.EDV * (1 + nz(0.04)) : sv / 0.38 : null; v.sRVEF = v.sEDV != null ? clamp(38 * x.c + nz(1.5), 10, 70) : null;
      if (!S.ecg) { v.EDV = null; v.EDVI = null; v.RVEF = null; v.SV = null; v.SVI = null; v.sEDV = null; v.sRVEF = null; }
      v.HRavg = S.ecg ? v.PR : null;
      var pap = S.zero.p2 === "PAP";
      v.CO20s = pap && S.s20 && v.CO != null ? v.CO * (1 + nz(0.03)) : null; v.CI20s = v.CO20s != null ? v.CO20s / b : null;
      v.SV20s = v.CO20s != null ? v.CO20s / v.PR * 1000 : null; v.SVI20s = v.SV20s != null ? v.SV20s / b : null;
      if (!pap) { v.SYSPAP = null; v.DIAPAP = null; v.MPAP = null; }
      var L = S.ico.last;
      if (L) { v.iCO = L.avg; v.iCI = L.avg / b; v.iSVR = v.MAP != null ? 80 * (v.MAP - v.CVP) / L.avg : null; v.iSVRI = v.iSVR != null ? v.iSVR * b : null; }
      else { v.iCO = v.iCI = v.iSVR = v.iSVRI = null; }
    }
    // ForeSight
    CHS.forEach(function (c) {
      var loc = S.fore.on ? S.fore.ch[c] : null;
      if (!loc) { v["StO2" + c] = null; return; }
      var co2 = v.CO != null ? v.CO : 5.5, map = v.MAP != null ? v.MAP : 80, brain = LOCS[loc][1] === "brain";
      var base = brain ? 68 + (co2 - 5.5) * 2.2 + (map - 80) * 0.12 : 76 + (co2 - 5.5) * 3.2 + (map - 80) * 0.08;
      v["StO2" + c] = clamp(base + (c.charAt(1) === "2" ? -1.5 : 0) + nz(S.fore.avg === "Fast" ? 1.4 : S.fore.avg === "Slow" ? 0.4 : 0.8), 1, 99);
      S.fore.ct[c] += nz(0.35) + (map - 80) * 0.004;
      v["ct" + c] = S.fore.ct[c] - S.fore.base[c];
    });
  });
  function analogOf(p) { var a = S.analog; for (var k in a) if (a[k].p === p && a[k].conn) return a[k]; return null; }

  /* ---------------- trạng thái / thông báo ---------------- */
  EXT.status.push(function (m) {
    if (S.oxConn && S.ox.cal === "none") m.push({ c: "blue", t: "Venous Oximetry – calibration required (" + S.ox.type + ")" });
    if (S.oxConn && S.ox.sqi <= 2 && S.ox.cal !== "none") m.push({ c: "yellow", t: "Alert: Venous Oximetry – Poor Signal Quality" });
    if (S.fore.on && M.t - S.fore.skinT0 >= S.fore.skinH * 3600) m.push({ c: "blue", t: "Skin Check Reminder – check tissue oximetry sensor sites" });
    if (S.mode === "noninv") {
      if (S.cs.relUntil > M.t) m.push({ c: "yellow", t: "Alert: Cuff Pressure Release – monitoring resumes in " + mmss(S.cs.relUntil - M.t) });
      else if (S.cs.cuff === "single" && S.cs.relAt != null && S.cs.relAt - M.t <= 300 && !S.csStop) m.push({ c: "blue", t: "Cuff pressure release in " + mmss(S.cs.relAt - M.t) });
      if (S.cs.swUntil > M.t) m.push({ c: "blue", t: "Switching to Cuff " + S.cs.active });
      if (!S.cs.hrsCal) m.push({ c: "yellow", t: "Alert: Calibrate HRS" });
      if (S.cs.optHRS && S.cs.pos === "sedated") { m.push({ c: "yellow", t: "Alert: No HRS Connected – Verify Patient Positioning" }); m.push({ c: "yellow", t: "Alert: Current Offset: Finger " + offTxt(S.cs.offset) }); m.push({ c: "yellow", t: "HRS and Acumen IQ Cuff(s) are required for HPI features" }); }
    }
    if (S.mode === "inv" && !S.ecg) m.push({ c: "yellow", t: "Alert: EDV – Heart Rate Signal Missing" });
    if (S.alarmsOff) m.push({ c: "red", t: "All alarms silenced permanently" });
    if (S.demo) m.push({ c: "blue", t: "Demo Mode – simulated data" });
    if (S.afm.on && S.afm.total >= (S.afm.set.max || 1e9) - 500) m.push({ c: "yellow", t: S.afm.total >= S.afm.set.max ? "Alert: AFM – Exceeded Maximum Case Volume" : "AFM – Approaching Maximum Case Volume" });
  });
  function offTxt(o) { return o === 0 ? "at heart level" : Math.abs(o) + " cm " + (o > 0 ? "above" : "below") + " heart"; }

  /* ---------------- tick: cuff, AFM ---------------- */
  EXT.sample.push(function () {
    var dtc = M.t - (S.cs.lastT == null ? M.t : S.cs.lastT); S.cs.lastT = M.t;
    if (S.mode === "noninv" && !S.csStop) {
      if (S.cs.cuff === "single") {
        if (S.cs.relAt == null) S.cs.relAt = M.t + S.cs.relInt * 60;
        if (S.cs.relUntil) {
          if (M.t >= S.cs.relUntil) { S.cs.relUntil = 0; S.cs.relAt = M.t + S.cs.relInt * 60; S.cs.notified = false; if (S.pop && S.pop.k === "cuffrel") S.pop = null; logEv("ClearSight Monitoring resumed"); }
        } else {
          if (!S.cs.notified && S.cs.relAt - M.t <= 300 && S.cs.relAt > M.t && !S.pop) { S.cs.notified = true; S.pop = { k: "cuffwarn" }; }
          if (M.t >= S.cs.relAt) { S.cs.relUntil = M.t + 120; logEv("Cuff Pressure Released"); if (!S.pop || S.pop.k === "cuffwarn") S.pop = { k: "cuffrel" }; }
        }
        S.cs.use += dtc;
        if (S.cs.use >= 8 * 3600) { S.csStop = true; S.cs.use = 0; msg("Monitoring Stopped", ["Single cuff use has exceeded 8 hours on the same finger.", "Đặt bao ngón sang ngón khác hoặc dùng 2 bao (Double Cuff) rồi bấm bắt đầu đo."]); }
      } else {
        if (S.cs.swAt == null) S.cs.swAt = M.t + S.cs.swInt * 60;
        if (S.cs.swAt <= M.t) { S.cs.active = S.cs.active === 1 ? 2 : 1; S.cs.swUntil = M.t + 30; S.cs.swAt = M.t + S.cs.swInt * 60; logEv("Cuff switched to Cuff " + S.cs.active); }
      }
    }
  });
  EXT.sample.push(function () { afmTick(); });

  /* ---------------- ô thông số: SQI, CAL, kênh StO2, giọt oxy ---------------- */
  function sqiBars(x, y, lvl, c) {
    var s = "";
    for (var i = 0; i < 4; i++) s += '<rect x="' + (x + i * 6) + '" y="' + (y - 4 - i * 3) + '" width="4" height="' + (4 + i * 3) + '" fill="' + (i < lvl ? (c || WHITE) : "#3a3b40") + '"/>';
    return s;
  }
  EXT.tileExtra.push(function (p, x, y, w, h, big) {
    var s = "";
    if (S.mode === "noninv" && ["SYSART", "DIAART", "MAP", "CO", "CI", "SV", "SVI", "SVV", "PPV", "PR"].indexOf(p) >= 0) s += sqiBars(x + w - 34, y + 22, val(p) == null ? 0 : 4);
    if (S.mode === "noninv" && S.cs.cal && (p === "SYSART" || p === "DIAART" || p === "MAP")) s += txt(x + 6, y + (big ? 56 : 46), "CAL", { s: big ? 12 : 10, w: 700, c: "#7fc4ff" });
    if (p === "ScvO2" || p === "SvO2") {
      s += sqiBars(x + w - 34, y + 22, S.ox.cal === "none" ? 0 : S.ox.sqi);
      s += '<g data-a="ox.open" class="hb"><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="34" height="34" fill="transparent"/><path d="M' + (x + 20) + " " + (y + 10) + " q-9 12 -9 17 a9 9 0 0 0 18 0 q0 -5 -9 -17 Z" + '" fill="' + (S.ox.cal === "none" ? "#d9262f" : "#9aa0a8") + '"/></g>';
    }
    if (p.indexOf("StO2") === 0) {
      var c = p.slice(4), col = c.charAt(0) === "A" ? GREEN : BLUE;
      s += txt(x + 8, y + 22, c, { s: 14, w: 700, c: col }) + sqiBars(x + w - 60, y + 22, 4);
      s += '<g data-a="sto2.cfg" data-g="' + p + '" class="hb"><rect x="' + (x + w - 30) + '" y="' + (y + 4) + '" width="26" height="32" fill="transparent"/><circle cx="' + (x + w - 17) + '" cy="' + (y + 11) + '" r="4" fill="' + col + '"/><path d="M' + (x + w - 23) + " " + (y + 32) + " v-10 a6 6 0 0 1 12 0 v10" + '" stroke="' + col + '" stroke-width="3" fill="none"/></g>';
      var ly = big ? y + h - 30 : y + 46;
      if (S.fore.ctV) { var ct = M.cur ? M.cur["ct" + c] : null; s += txt(big ? x + 8 : x + 6, big ? ly : ly + 16, "ΔctHb " + (ct == null ? "--" : (ct >= 0 ? "+" : "") + ct.toFixed(1)), { s: big ? 11 : 9, c: "#ff7fbf" }); }
      if (S.fore.ch[c]) s += big ? txt(x + w - 8, ly, LOCS[S.fore.ch[c]][0], { s: 10, a: "end", c: DIM }) : txt(x + 6, ly, LOCS[S.fore.ch[c]][0].replace(/ \(.*\)/, function (m) { return m.indexOf("left") > 0 ? " L" : " R"; }).replace("Leg – ", ""), { s: 9, c: DIM });
    }
    if (p === "iCO" || p === "iCI" || p === "iSVR" || p === "iSVRI") s += txt(x + 8, y + h - 20, S.ico.last ? "set " + fTime(tAt(S.ico.last.t), false) : "no set", { s: 10, c: DIM });
    if (S.afm.on && (p === "SV" || p === "SVI")) s += '<g data-a="afm.show" class="hb">' + afmIcon(x + w - 22, y + 20, 10) + "</g>";
    return s;
  });
  EXT.tileTabs = function (p) { return p.indexOf("StO2") === 0 ? [["sensor", "Sensor Configuration"]] : []; };
  EXT.plotExtra = function (p, x0, y0, x1, y1, tStart, tEnd) {
    if (p.indexOf("StO2") !== 0 || !S.fore.ctT) return "";
    var c = p.slice(4), d = "", arr = M.hist.filter(function (h) { return h.t >= tStart && h.t <= tEnd && h.v["ct" + c] != null; });
    arr.forEach(function (h) { var X1 = x0 + (x1 - x0) * (h.t - tStart) / (tEnd - tStart), Y = y1 - (clamp(h.v["ct" + c], -20, 20) + 20) / 40 * (y1 - y0); d += (d ? "L" : "M") + f1(X1) + " " + f1(Y); });
    return '<path d="' + d + '" stroke="#ff7fbf" stroke-width="1.6" fill="none"/>' + txt(x1 + 4, y0 + 10, "+20", { s: 9, c: "#ff7fbf" }) + txt(x1 + 4, y1, "-20", { s: 9, c: "#ff7fbf" }) + txt(x1 - 50, y1 - 6, "ΔctHb", { s: 10, c: "#ff7fbf" });
  };
  EXT.waveExtra = function (x0, y0, x1, y1) {
    if (S.mode !== "noninv") return "";
    var cyc = S.cs.relUntil > M.t ? "--" : "≥30";
    return '<path d="M' + (x0 + 50) + " " + (y0 + 14) + " h6 v-6 h6 v6 h6" + '" stroke="#ff6a5f" fill="none" stroke-width="1.6"/>' + txt(x0 + 74, y0 + 15, "(" + cyc + ")", { s: 11, c: "#ff6a5f" }) + sqiBars(x0 + 120, y0 + 16, S.cs.relUntil > M.t ? 0 : 4, "#ff6a5f");
  };
  EXT.info.push(function () {
    var s = "";
    if (S.demo) s += '<rect x="600" y="4" width="44" height="22" rx="3" fill="#2b5f8f"/>' + txt(622, 20, "DEMO", { s: 11, a: "middle", w: 700 });
    if (S.mode === "noninv" && S.cs.cuff === "single" && !S.csStop && S.cs.relAt != null) {
      var rel = S.cs.relUntil > M.t, left = rel ? S.cs.relUntil - M.t : S.cs.relAt - M.t;
      if (rel || left <= 300) s += '<g data-a="cuff.pop" class="hb"><rect x="540" y="4" width="58" height="22" rx="3" fill="' + (rel ? "#f2d21b" : "#111") + '" stroke="#ddd"/><circle cx="551" cy="15" r="6" fill="none" stroke="' + (rel ? "#111" : "#fff") + '" stroke-width="2"/>' + txt(582, 20, mmss(left), { s: 11, a: "middle", w: 700, c: rel ? "#111" : "#fff" }) + "</g>";
    }
    if (S.mode === "noninv" && S.cs.cuff === "double") s += txt(560, 20, "Cuff " + S.cs.active, { s: 11, w: 700, c: DIM });
    return s;
  });
  EXT.toolEnabled = function (k) {
    if (k === "oxcal") return S.oxConn;
    if (k === "cthb") return S.fore.on;
    if (k === "bpcal") return S.mode === "noninv" && S.cs.cuff === "single";
    return null;
  };

  /* ---------------- nút chung ---------------- */
  function scrBase(title, back) { return menuFrame("tools", title, back || ["menu.tab", "tools"]); }
  function prog(x, y, w, frac, label) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="16" rx="3" fill="#1b1c1f" stroke="#55585e"/><rect x="' + x + '" y="' + y + '" width="' + f1(w * clamp(frac, 0, 1)) + '" height="16" rx="3" fill="#29a8ff"/>' + (label ? txt(x + w / 2, y + 36, label, { s: 14, a: "middle" }) : ""); }
  function busy(key, ms, done) { S[key] = { until: Date.now() + ms, t0: Date.now() }; setTimeout(function () { if (S[key]) { S[key] = null; done(); E.render(); } }, ms); }
  function busyFrac(key) { var b = S[key]; return b ? (Date.now() - b.t0) / (b.until - b.t0) : 1; }
  function valBtn(x, y, w, label, value, a, g, en, lw) { return txt(x, y + 30, label, { s: 16, w: 700 }) + btn(x + (lw || 230), y + 4, w || 220, 44, value, en === false ? null : a, g, en === false ? "dis" : "gray", { s: 16 }); }

  /* ======================= iCO ======================= */
  var CC = { "In-line": { 10: { "8F": 0.601, "7.5F": 0.599, "7F": 0.616, "6F": 0.616, "5.5F": 0.624 }, 5: { "8F": 0.294, "7.5F": 0.301, "7F": 0.311, "6F": 0.307, "5.5F": 0.310 } },
    Bath: { 10: { "8F": 0.612, "7.5F": 0.594, "7F": 0.595, "6F": 0.607, "5.5F": 0.616 }, 5: { "8F": 0.301, "7.5F": 0.283, "7F": 0.287, "6F": 0.304, "5.5F": 0.304 }, 3: { "8F": 0.177, "7.5F": 0.159, "7F": 0.165, "6F": 0.180, "5.5F": 0.180 } } };
  function autoCC() { var c = S.ico.cfg, t = CC[c.probe][c.vol]; if (t) { c.cc = t[c.size]; c.manualCC = false; } }
  EXT.tools.ico = function () { S.screen = { k: "ico" }; };
  EXT.screens.ico = function () {
    var I = S.ico, s = scrBase("Swan-Ganz iCO"), x0 = CX0 + 20, y0 = CY0 + 104;
    // tab New + các bộ đã lưu
    s += btn(x0, y0, 110, 34, "New", "ico.view", "new", I.view === "new" ? "sel" : "dark", { s: 14 });
    I.sets.slice(-4).forEach(function (st, i) { var id = I.sets.length - Math.min(4, I.sets.length) + i; s += btn(x0 + 116 + i * 136, y0, 130, 34, fTime(tAt(st.t), false) + " " + fDate(tAt(st.t)).slice(0, 5), "ico.view", id, String(I.view) === String(id) ? "sel" : "dark", { s: 12 }); });
    s += '<rect x="' + x0 + '" y="' + (y0 + 34) + '" width="' + (CX1 - CX0 - 40) + '" height="' + (CY1 - y0 - 50) + '" fill="#3b3d42" stroke="#55585e"/>';
    if (I.view !== "new") return s + icoSummary(I.sets[+I.view], x0, y0 + 50);
    if (I.ph === "cfg") {
      var c = I.cfg, y = y0 + 60;
      s += valBtn(x0 + 30, y, 220, "Injectate Volume", c.vol + " mL", "ico.cyc", "vol") + valBtn(x0 + 30, y + 60, 220, "Catheter Size", c.size, "ico.cyc", "size");
      s += valBtn(x0 + 30, y + 120, 220, "Comp Constant", c.cc.toFixed(3) + (c.manualCC ? " (manual)" : ""), "ico.cc") + valBtn(x0 + 30, y + 180, 220, "Mode", c.mode, "ico.cyc", "mode");
      s += valBtn(x0 + 30, y + 240, 220, "Probe (auto-detected)", c.probe, "ico.cyc", "probe");
      s += txt(x0 + 30, y + 320, "Ti " + (c.probe === "Bath" ? "23.8" : "24.1") + " °C · Tb " + (37 + (M.cur ? 0 : 0)).toFixed(1) + " °C · CO hằng số tính toán theo Phụ lục E (nhiệt độ phòng 22.5–27 °C)", { s: 13, c: DIM });
      s += txt(x0 + 30, y + 344, "Đối chiếu hằng số với hướng dẫn trong hộp catheter; nếu khác, nhập tay.", { s: 13, c: DIM });
      s += btn(CX1 - 260, CY1 - 80, 220, 54, "Start Set", "ico.start", null, "green", { s: 18 });
      return s;
    }
    if (I.ph === "run") return s + icoRun(x0, y0 + 50);
    if (I.ph === "review") return s + icoReview(x0, y0 + 50);
    return s;
  };
  function curve(x, y, w, h, co, prog2, flag, excl) {
    var d = "M" + x + " " + (y + h), tau = 2.2 + 3.2 / Math.max(2, co), n = 60;
    for (var i = 0; i <= n * prog2; i++) { var t = i / n * 12, v = Math.pow(t, 2) * Math.exp(-t / (tau * 0.55)); var mx = Math.pow(2 * tau * 0.55, 2) * Math.exp(-2); d += " L" + f1(x + w * i / n) + " " + f1(y + h - h * 0.9 * v / mx * (5.5 / Math.max(2.5, co)) * 0.7); }
    d += " L" + f1(x + w * Math.min(1, prog2)) + " " + (y + h) + " Z";
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#000"/><path d="' + d + '" fill="#2a63c8" stroke="#7fb2ff"/>' + (flag ? txt(x + w - 10, y + 16, "!", { s: 16, a: "middle", w: 700, c: YEL }) : "") + (excl ? '<path d="M' + x + " " + y + " L" + (x + w) + " " + (y + h) + " M" + (x + w) + " " + y + " L" + x + " " + (y + h) + '" stroke="' + RED + '" stroke-width="4"/>' : "");
  }
  function icoRun(x0, y0) {
    var I = S.ico, s = "", st = I.stage, chips = I.cfg.mode === "Auto" ? [["wait", "Wait", "#e2434c"], ["inject", "Inject", "#2fae3c"], ["comp", "Computing", "#f2d21b"]] : [["wait", "Wait", "#e2434c"], ["ready", "Ready", "#e2434c"], ["inject", "Inject", "#2fae3c"], ["comp", "Computing", "#f2d21b"]];
    chips.forEach(function (c, i) { var on = st === c[0]; s += '<rect x="' + (x0 + 20 + i * 150) + '" y="' + y0 + '" width="140" height="34" rx="4" fill="' + (on ? c[2] : "#26282c") + '" stroke="#55585e"/>' + txt(x0 + 90 + i * 150, y0 + 23, c[1], { s: 15, a: "middle", w: 700, c: on && c[0] === "comp" ? "#111" : WHITE }); });
    var last = I.inj[I.inj.length - 1];
    s += curve(x0 + 20, y0 + 50, 420, 200, st === "comp" ? I.cur : last ? last.v : 5, st === "comp" ? busyFrac("icoBusy") : last ? 1 : 0, last && st !== "comp" && last.flag);
    s += txt(x0 + 30, y0 + 70, "ΔT", { s: 11, c: DIM });
    for (var i = 0; i < 6; i++) { var r = I.inj[i], yy = y0 + 64 + i * 34; s += txt(x0 + 470, yy, (i + 1) + ".", { s: 15, c: DIM }) + txt(x0 + 560, yy, r ? r.v.toFixed(2) + " L/min" : "—", { s: 15, a: "end" }) + (r && r.flag ? txt(x0 + 574, yy, "!", { s: 15, w: 700, c: YEL }) : ""); }
    s += txt(x0 + 20, y0 + 280, I.inj.length + " / 6 injections · " + I.cfg.vol + " mL · CC " + I.cfg.cc.toFixed(3), { s: 14 });
    if (st === "ready") s += btn(x0 + 20, y0 + 300, 180, 52, "Inject", "ico.inject", null, "green", { s: 18 });
    if (st === "inject") s += '<g data-a="ico.push" class="hb"><rect x="' + (x0 + 20) + '" y="' + (y0 + 300) + '" width="300" height="52" rx="6" fill="#1b1c1f" stroke="#7ee08a" stroke-dasharray="6 4"/>' + txt(x0 + 170, y0 + 332, "[Mô phỏng] Bơm " + I.cfg.vol + " mL nhanh, đều", { s: 15, a: "middle", c: "#7ee08a" }) + "</g>";
    s += btn(CX1 - 300, CY1 - 80, 130, 52, "Review", "ico.review", null, I.inj.length ? "blue" : "dis", { s: 16 }) + iconBtn(CX1 - 70, CY1 - 54, "cancel", "ico.cancel");
    return s;
  }
  function icoReview(x0, y0) {
    var I = S.ico, s = txt(x0 + 20, y0 + 6, "Touch a curve to remove it from the average", { s: 13, c: DIM });
    I.inj.forEach(function (r, i) { var cx = x0 + 20 + (i % 3) * 220, cy = y0 + 20 + Math.floor(i / 3) * 190; s += '<g data-a="ico.excl" data-g="' + i + '" class="hb">' + curve(cx, cy, 200, 140, r.v, 1, r.flag, r.ex) + txt(cx + 100, cy + 166, (i + 1) + ": " + r.v.toFixed(2), { s: 15, a: "middle", c: r.ex ? GRAY : WHITE }) + "</g>"; });
    var inc = I.inj.filter(function (r) { return !r.ex; }), avg = inc.length ? inc.reduce(function (a, r) { return a + r.v; }, 0) / inc.length : null;
    s += txt(x0 + 20, CY1 - 90, "Average iCO: " + (avg ? avg.toFixed(2) + " L/min (" + inc.length + " injections)" : "--"), { s: 17, w: 700 });
    s += iconBtn(x0 + 40, CY1 - 44, "return", "ico.resume") + btn(CX1 - 290, CY1 - 72, 150, 52, "Accept", "ico.accept", null, avg ? "green" : "dis", { s: 17 }) + iconBtn(CX1 - 70, CY1 - 46, "cancel", "ico.delset");
    return s;
  }
  function icoSummary(st, x0, y0) {
    if (!st) return "";
    var s = "", items = [["iCO", st.avg, 1], ["iSVR", st.svr, 0], ["iCI", st.ci, 1], ["iSVRI", st.svri, 0]];
    items.forEach(function (it, i) {
      var cx = x0 + 120 + (i % 2) * 220, cy = y0 + 90 + Math.floor(i / 2) * 170, sti = status(it[0], it[1]);
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="64" fill="#111" stroke="' + scol(sti) + '" stroke-width="6"/>' + txt(cx, cy + 12, it[1] == null ? "--" : it[1].toFixed(it[2]), { s: 30, a: "middle", w: 700 }) + txt(cx, cy + 92, it[0], { s: 14, a: "middle", c: DIM });
    });
    s += txt(x0 + 520, y0 + 60, "BT: " + st.bt.toFixed(1) + " °C", { s: 15 }) + txt(x0 + 520, y0 + 90, "MAP: " + Math.round(st.map) + " mmHg", { s: 15 }) + txt(x0 + 520, y0 + 120, "CVP: " + Math.round(st.cvp) + " mmHg", { s: 15 }) + txt(x0 + 520, y0 + 150, "Injectates in Set: " + st.n, { s: 15 });
    s += txt(x0 + 520, y0 + 180, st.vol + " mL · " + st.size + " · CC " + st.cc.toFixed(3), { s: 13, c: DIM });
    s += btn(x0 + 520, y0 + 220, 160, 48, "Review", "ico.revset", st.id, "gray", { s: 15 }) + btn(x0 + 520, y0 + 280, 160, 48, "New Set", "ico.view", "new", "blue", { s: 15 });
    s += txt(x0 + 20, CY1 - 40, "Muốn đo CO liên tục lại: bấm nút Start CO (vòng xanh) trên thanh điều hướng.", { s: 13, c: DIM });
    return s;
  }
  function icoNext() {
    var I = S.ico;
    if (I.ph !== "run") return;
    if (I.inj.length >= 6) { I.ph = "review"; return; }
    I.stage = "wait";
    setTimeout(function () { if (S.ico.ph === "run" && S.ico.stage === "wait") { S.ico.stage = S.ico.cfg.mode === "Auto" ? "inject" : "ready"; E.render(); } }, 2500);
  }
  Object.assign(A, {
    "ico.view": function (g) { S.ico.view = g; },
    "ico.cyc": function (g) {
      var c = S.ico.cfg;
      if (g === "vol") { var vs = c.probe === "Bath" ? [10, 5, 3] : [10, 5]; c.vol = vs[(vs.indexOf(c.vol) + 1) % vs.length]; autoCC(); }
      if (g === "size") { var ss = ["5.5F", "6F", "7F", "7.5F", "8F"]; c.size = ss[(ss.indexOf(c.size) + 1) % ss.length]; autoCC(); }
      if (g === "mode") c.mode = c.mode === "Auto" ? "Manual" : "Auto";
      if (g === "probe") { c.probe = c.probe === "In-line" ? "Bath" : "In-line"; if (c.probe === "In-line" && c.vol === 3) c.vol = 10; autoCC(); }
    },
    "ico.cc": function () { openKP({ title: "Comp Constant", unit: "", min: 0.001, max: 0.999, dp: 3, cb: "icocc", str: S.ico.cfg.cc.toFixed(3) }); },
    "ico.start": function () {
      if (S.mode !== "inv") return msg("iCO", ["iCO cần module Swan-Ganz (chế độ Invasive)."]);
      if (S.coRun) { msg("Suspend CO Monitoring?", ["Đo CO liên tục sẽ tạm dừng trong khi đo bolus iCO.", "Các thông số tính từ ECG (HRavg) không khả dụng khi đo bolus."], { ok: "ico.go", cancel: true }); return; }
      A["ico.go"]();
    },
    "ico.go": function () { S.pop = null; S.coRun = false; logEv("CO monitoring suspended for iCO"); S.ico.ph = "run"; S.ico.inj = []; S.ico.view = "new"; icoNext(); },
    "ico.inject": function () { if (S.ico.stage === "ready") S.ico.stage = "inject"; },
    "ico.push": function () {
      var I = S.ico; if (I.stage !== "inject") return;
      var x = M.x, trueCO = 80 * x.c * (1 - 0.6 * x.d) * x.pr / 1000, flag = Math.random() < 0.15;
      I.cur = trueCO * (1 + nz(flag ? 0.18 : 0.05)) * (I.cfg.cc / (CC[I.cfg.probe][I.cfg.vol] || {})[I.cfg.size] || 1);
      I.stage = "comp";
      busy("icoBusy", 2800, function () { I.inj.push({ v: I.cur, flag: flag, ex: false }); logEv("iCO bolus " + I.inj.length + ": " + I.cur.toFixed(2) + " L/min"); icoNext(); });
    },
    "ico.review": function () { if (S.ico.inj.length) S.ico.ph = "review"; },
    "ico.resume": function () { if (S.ico.inj.length < 6) { S.ico.ph = "run"; icoNext(); } },
    "ico.excl": function (g) { var r = S.ico.inj[+g]; r.ex = !r.ex; },
    "ico.cancel": function () { msg("Discontinue iCO?", ["Dừng đo bolus iCO và bỏ bộ đang làm."], { ok: "ico.delok", cancel: true }); },
    "ico.delset": function () { msg("Delete Bolus Set?", ["Xóa toàn bộ các lần bơm của bộ này."], { ok: "ico.delok", cancel: true }); },
    "ico.delok": function () { S.pop = null; S.ico.ph = "cfg"; S.ico.inj = []; S.ico.stage = null; },
    "ico.accept": function () {
      var I = S.ico, inc = I.inj.filter(function (r) { return !r.ex; }); if (!inc.length) return;
      var avg = inc.reduce(function (a, r) { return a + r.v; }, 0) / inc.length, b = X.bsa(), map = val("MAP") || 80, cvp = val("CVP") || 5;
      var st = { id: I.sets.length, t: M.t, avg: avg, ci: avg / b, svr: 80 * (map - cvp) / avg, svri: 80 * (map - cvp) / avg * b, bt: 37.0 + nz(0.2), map: map, cvp: cvp, n: inc.length, vol: I.cfg.vol, size: I.cfg.size, cc: I.cfg.cc, inj: I.inj.slice() };
      I.sets.push(st); I.last = st; I.ph = "cfg"; I.inj = []; I.view = st.id; logEv("iCO set accepted: " + avg.toFixed(2) + " L/min (" + inc.length + " injections)");
    },
    "ico.revset": function (g) { var st = S.ico.sets[+g]; S.ico.inj = st.inj.slice(); S.ico.ph = "review"; S.ico.view = "new"; }
  });
  KPCB.icocc = function (v) { S.ico.cfg.cc = v; S.ico.cfg.manualCC = true; S.ico.cfg.mode = "Auto"; };

  /* ======================= Patient CCO Cable Test ======================= */
  EXT.tools.ccotest = function () { S.screen = { k: "ccotest", ph: "ready" }; };
  EXT.screens.ccotest = function () {
    var sc = S.screen, s = scrBase("Patient CCO Cable Test"), x0 = CX0 + 40, y0 = CY0 + 120;
    ["1  Nối cáp CCO bệnh nhân vào module Swan-Ganz.", "2  Cắm đầu sợi nhiệt và đầu thermistor của cáp vào 2 cổng test trên module.", "3  Bấm Start. Nếu không đạt: cắm lại và test lại; thay cáp nếu vẫn hỏng.", "4  Đạt: bấm Enter, tháo 2 đầu khỏi cổng test."].forEach(function (l, i) { s += txt(x0, y0 + i * 28, l, { s: 15 }); });
    s += '<rect x="' + (x0 + 60) + '" y="' + (y0 + 140) + '" width="240" height="150" rx="10" fill="#d8dadd"/><circle cx="' + (x0 + 130) + '" cy="' + (y0 + 250) + '" r="14" fill="#333"/><circle cx="' + (x0 + 230) + '" cy="' + (y0 + 250) + '" r="14" fill="#333"/>' + txt(x0 + 180, y0 + 175, "Swan-Ganz module", { s: 13, a: "middle", c: "#222" });
    s += '<path d="M' + (x0 + 130) + " " + (y0 + 236) + " C " + (x0 + 130) + " " + (y0 + 120) + " " + (x0 + 400) + " " + (y0 + 150) + " " + (x0 + 420) + " " + (y0 + 200) + " M" + (x0 + 230) + " " + (y0 + 236) + " C " + (x0 + 230) + " " + (y0 + 170) + " " + (x0 + 400) + " " + (y0 + 190) + " " + (x0 + 420) + " " + (y0 + 210) + '" stroke="#e8c070" stroke-width="5" fill="none"/>';
    if (sc.ph === "ready") s += btn(x0 + 420, y0 + 380, 180, 54, "Start", "cco.start", null, "green", { s: 18 });
    if (sc.ph === "run") s += prog(x0 + 60, y0 + 330, 520, busyFrac("ccoBusy"), "Testing cable…");
    if (sc.ph === "pass") { s += txt(x0 + 320, y0 + 350, "✓ Patient CCO cable passed", { s: 22, a: "middle", w: 700, c: GREEN }) + iconBtn(CX1 - 70, CY1 - 50, "enter", "home.close"); }
    return s;
  };
  A["cco.start"] = function () { S.screen.ph = "run"; busy("ccoBusy", 4000, function () { if (S.screen && S.screen.k === "ccotest") S.screen.ph = "pass"; logEv("Patient CCO Cable Test passed"); }); };

  /* ======================= Venous oximetry ======================= */
  EXT.tools.oxcal = function () { S.screen = { k: "oxcal", ph: "menu" }; };
  A["ox.open"] = function () { S.pop = null; EXT.tools.oxcal(); };
  EXT.screens.oxcal = function () {
    var sc = S.screen, O = S.ox, s = scrBase("Venous Oximetry Calibration", sc.ph === "menu" ? null : ["ox.menu", null]), x0 = CX0 + 40, y0 = CY0 + 110;
    if (sc.ph === "menu") {
      s += btn(x0, y0, 140, 40, "ScvO₂", "ox.type", "ScvO2", O.type === "ScvO2" ? "sel" : "blue", { s: 16 }) + btn(x0 + 150, y0, 140, 40, "SvO₂", "ox.type", "SvO2", O.type === "SvO2" ? "sel" : "blue", { s: 16 });
      s += txt(x0 + 320, y0 + 26, O.cal === "none" ? "Not calibrated" : "Last calibration: " + (O.cal === "vivo" ? "in vivo" : O.cal === "vitro" ? "in vitro" : "recalled") + " · " + fTime(tAt(O.calT), false) + " · HGB " + O.hgb.toFixed(1) + " g/dL", { s: 14, c: O.cal === "none" ? YEL : DIM });
      var b = [["ox.vitro", "In vitro Calibration", true], ["ox.vivo", "In vivo Calibration", true], ["ox.hgb", "HGB Update", O.cal !== "none"], ["ox.recall", "Recall Oximetry Data", true], ["ox.reset", "Oximetry Cable Reset", O.cal !== "none"], ["ox.newcath", "New Catheter", true]];
      b.forEach(function (it, i) { s += btn(x0 + (i % 2) * 330, y0 + 70 + Math.floor(i / 2) * 92, 310, 76, it[1], it[0], null, it[2] ? "gray" : "dis", { s: 17 }); });
      s += txt(x0, y0 + 360, "SQI hiện tại: " + (O.cal === "none" ? "—" : O.sqi + "/4") + " · In vivo khi SQI 3–4 · hiệu chuẩn in vivo ít nhất mỗi 24 giờ.", { s: 13, c: DIM });
      s += btn(x0, y0 + 390, 300, 40, "[Mô phỏng] Catheter chạm thành mạch", "ox.wall", null, "dark", { s: 12 });
      return s;
    }
    var hb = sc.hgb != null ? sc.hgb : O.hgb, hct = sc.hct != null ? sc.hct : Math.round(hb * 3);
    function hgbRow(y) { return valBtn(x0, y, 140, "HGB (g/dL)", hb.toFixed(1), "ox.kp", "hgb", true, 120) + valBtn(x0 + 300, y, 120, "Hct (%)", String(hct), "ox.kp", "hct", true, 90); }
    if (sc.ph === "vitro") {
      s += txt(x0, y0 + 10, "Trước khi đặt catheter: catheter và cốc hiệu chuẩn phải khô, chưa flush lòng catheter.", { s: 14, c: DIM }) + hgbRow(y0 + 40);
      if (sc.busy) s += prog(x0, y0 + 160, 560, busyFrac("oxBusy"), "Calibrating…");
      else if (sc.done) s += txt(x0, y0 + 170, "In vitro Calibration OK, insert catheter", { s: 20, w: 700, c: GREEN }) + btn(CX1 - 240, CY1 - 80, 180, 52, "Start", "ox.vitrostart", null, "green", { s: 18 });
      else s += btn(CX1 - 240, CY1 - 80, 180, 52, "Calibrate", "ox.vitrocal", null, "blue", { s: 17 });
      return s;
    }
    if (sc.ph === "vivo") {
      if (sc.step === "base") { s += prog(x0, y0 + 40, 560, busyFrac("oxBusy"), "Setting up baseline…"); return s; }
      if (sc.step === "warn") { s += txt(x0, y0 + 40, "Warning: Wall Artifact or Wedge Detected. Reposition catheter.", { s: 18, w: 700, c: YEL }) + btn(x0, y0 + 90, 200, 50, "Recalibrate", "ox.vivo", null, "blue") + btn(x0 + 220, y0 + 90, 200, 50, "Continue", "ox.vivodraw", null, "gray"); return s; }
      if (sc.step === "draw") { s += txt(x0, y0 + 30, "Baseline OK. Bấm Draw rồi rút mẫu máu chậm (2 mL trong 30 giây), gửi xét nghiệm co-oximeter.", { s: 14 }) + btn(x0, y0 + 60, 180, 52, "Draw", "ox.drawn", null, "green", { s: 18 }); return s; }
      s += txt(x0, y0 + 10, "Nhập kết quả xét nghiệm:", { s: 15 }) + hgbRow(y0 + 30);
      s += valBtn(x0, y0 + 90, 140, O.type === "ScvO2" ? "ScvO₂ lab (%)" : "SvO₂ lab (%)", sc.lab != null ? String(sc.lab) : "--", "ox.kp", "lab", true, 120);
      s += txt(x0, y0 + 170, "Mô phỏng: co-oximeter trả về " + Math.round((M.cur ? M.cur.oxRaw || 70 : 70) - S.ox.drift - (O.type === "SvO2" ? 3 : 0)) + "%. Máy đang hiển thị " + fmt(O.type, val(O.type)) + "%.", { s: 13, c: DIM });
      s += sqiBars(x0 + 10, y0 + 230, O.sqi) + txt(x0 + 40, y0 + 228, "SQI " + O.sqi, { s: 13 });
      if (sc.busy) s += prog(x0, y0 + 260, 560, busyFrac("oxBusy"), "Calibrating…");
      else s += btn(CX1 - 240, CY1 - 80, 180, 52, "Calibrate", "ox.vivocal", null, sc.lab != null ? "blue" : "dis", { s: 17 });
      return s;
    }
    if (sc.ph === "hgb") {
      s += txt(x0, y0 + 10, "Cập nhật khi Hct thay đổi ≥ 6% hoặc HGB thay đổi ≥ 1.8 g/dL.", { s: 14, c: DIM }) + hgbRow(y0 + 40);
      if (sc.busy) s += prog(x0, y0 + 160, 560, busyFrac("oxBusy"), "Updating…"); else s += btn(CX1 - 240, CY1 - 80, 180, 52, "Calibrate", "ox.hgbcal", null, "blue", { s: 17 });
      return s;
    }
    if (sc.ph === "reset") { s += txt(x0, y0 + 20, "Do not disconnect the oximetry cable.", { s: 16 }) + prog(x0, y0 + 60, 560, busyFrac("oxBusy"), "Oximetry cable reset…"); return s; }
    return s;
  };
  function oxDone(ph) { var sc = S.screen; if (sc && sc.k === "oxcal") { sc.busy = false; if (ph) sc.ph = ph; } }
  Object.assign(A, {
    "ox.menu": function () { S.screen = { k: "oxcal", ph: "menu" }; },
    "ox.type": function (g) {
      var old = S.ox.type; if (old === g) return; S.ox.type = g;
      [S.keys, S.gauges].forEach(function (arr) { for (var i = 0; i < arr.length; i++) if (arr[i] === old) arr[i] = g; });
      S.ox.cal = "none"; logEv("Oximetry type: " + g + " – calibration required");
    },
    "ox.vitro": function () { S.screen = { k: "oxcal", ph: "vitro" }; },
    "ox.vitrocal": function () { var sc = S.screen; sc.busy = true; busy("oxBusy", 2500, function () { oxDone(); S.screen.done = true; }); },
    "ox.vitrostart": function () { var sc = S.screen; S.ox.cal = "vitro"; S.ox.calT = M.t; S.ox.hgb = sc.hgb != null ? sc.hgb : S.ox.hgb; S.ox.off = 0; S.ox.drift = 2; S.ox.sqi = 4; logEv("Oximetry in vitro calibration"); S.screen = null; },
    "ox.vivo": function () { S.screen = { k: "oxcal", ph: "vivo", step: "base" }; busy("oxBusy", 2500, function () { var sc = S.screen; if (sc && sc.k === "oxcal") sc.step = S.ox.sqi <= 2 ? "warn" : "draw"; }); },
    "ox.vivodraw": function () { S.screen.step = "draw"; },
    "ox.drawn": function () { S.screen.step = "enter"; },
    "ox.vivocal": function () {
      var sc = S.screen; if (sc.lab == null) return; sc.busy = true;
      busy("oxBusy", 2500, function () { var raw = M.cur && M.cur.oxRaw != null ? M.cur.oxRaw - (S.ox.type === "SvO2" ? 3 : 0) : 70; S.ox.off = sc.lab - raw; S.ox.cal = "vivo"; S.ox.calT = M.t; if (sc.hgb != null) S.ox.hgb = sc.hgb; logEv("Oximetry in vivo calibration (" + S.ox.type + " " + sc.lab + "%)"); S.screen = { k: "oxcal", ph: "menu" }; });
    },
    "ox.hgb": function () { S.screen = { k: "oxcal", ph: "hgb" }; },
    "ox.hgbcal": function () { var sc = S.screen; sc.busy = true; busy("oxBusy", 2000, function () { if (sc.hgb != null) S.ox.hgb = sc.hgb; logEv("HGB Update: " + S.ox.hgb.toFixed(1) + " g/dL"); S.screen = { k: "oxcal", ph: "menu" }; }); },
    "ox.recall": function () {
      if (S.ox.cal === "none" && !S.ox.lastCal) { msg("Recall Oximetry Data", ["Không có dữ liệu hiệu chuẩn trong cáp oxy (hoặc đã quá 24 giờ).", "Thực hiện hiệu chuẩn in vivo."]); return; }
      msg("Recall Oximetry Data", ["Dữ liệu hiệu chuẩn trong cáp < 24 giờ.", "Dùng dữ liệu đã lưu để bắt đầu theo dõi oxy ngay? (Yes = OK)"], { ok: "ox.recallok", cancel: true });
    },
    "ox.recallok": function () { S.pop = null; if (S.ox.lastCal) { S.ox.off = S.ox.lastCal.off; S.ox.drift = S.ox.lastCal.drift; } S.ox.cal = "recall"; S.ox.calT = M.t; logEv("Oximetry data recalled from cable"); },
    "ox.reset": function () { S.screen = { k: "oxcal", ph: "reset" }; busy("oxBusy", 3000, function () { S.ox.sqi = 4; logEv("Oximetry Cable Reset"); S.screen = { k: "oxcal", ph: "menu" }; }); },
    "ox.newcath": function () { msg("New Catheter?", ["Dùng khi đặt catheter mới. Sau khi xác nhận phải hiệu chuẩn lại oxy."], { ok: "ox.newok", cancel: true }); },
    "ox.newok": function () { S.pop = null; S.ox.lastCal = { off: S.ox.off, drift: S.ox.drift }; S.ox.cal = "none"; S.ox.off = 0; S.ox.drift = 4 + Math.round(Math.random() * 3); logEv("New oximetry catheter"); },
    "ox.wall": function () { S.ox.sqi = S.ox.sqi <= 2 ? 4 : 2; },
    "ox.kp": function (g) { var o = { hgb: ["HGB", "g/dL", 4, 20, 1], hct: ["Hct", "%", 12, 60, 0], lab: [S.ox.type + " (lab)", "%", 1, 99, 0] }[g]; openKP({ title: o[0], unit: o[1], min: o[2], max: o[3], dp: o[4], cb: "ox", key: g, str: "" }); }
  });
  KPCB.ox = function (v, k) { var sc = S.screen; if (k.key === "hgb") { sc.hgb = v; sc.hct = Math.round(v * 3); } else if (k.key === "hct") { sc.hct = v; sc.hgb = +(v / 3).toFixed(1); } else sc.lab = v; };

  /* ======================= ClearSight: BP Calibration, HRS, Options ======================= */
  EXT.tools.bpcal = function () { S.screen = { k: "bpcal" }; };
  EXT.tools.hrs = function () { S.cs.tab = "hrs"; S.screen = { k: "clearsight" }; };
  EXT.screens.bpcal = function () {
    var cs = S.cs, a = cs.add, s = scrBase("BP Calibration"), x0 = CX0 + 30, y0 = CY0 + 110, w = (CX1 - CX0 - 80) / 2;
    s += panel(x0, y0, w, 300, { fill: "#2b2d31" }) + txt(x0 + w / 2, y0 + 30, "ClearSight BP", { s: 17, a: "middle", w: 700 });
    s += '<path d="M' + (x0 + w / 2 - 30) + " " + (y0 + 80) + " h40 q12 0 12 10 v20 h-52 Z" + '" fill="#e8c9b0"/>';
    s += txt(x0 + 30, y0 + 190, "SYS", { s: 16 }) + txt(x0 + w - 30, y0 + 190, a ? Math.round(a.sys) + " mmHg" : "-- mmHg", { s: 18, a: "end", w: 700 }) + txt(x0 + 30, y0 + 240, "DIA", { s: 16 }) + txt(x0 + w - 30, y0 + 240, a ? Math.round(a.dia) + " mmHg" : "-- mmHg", { s: 18, a: "end", w: 700 });
    var x1 = x0 + w + 20;
    s += panel(x1, y0, w, 300, { fill: "#2b2d31" }) + txt(x1 + w / 2, y0 + 30, "Reference System", { s: 17, a: "middle", w: 700 });
    s += btn(x1 + 40, y0 + 60, w - 80, 46, "Add Measurement", "bp.add", null, "gray", { s: 15 });
    s += txt(x1 + 20, y0 + 190, "Reference SYS", { s: 15 }) + btn(x1 + w - 150, y0 + 162, 130, 42, a && a.rs != null ? a.rs + " mmHg" : "mmHg", a ? "bp.kp" : null, "rs", a ? "blue" : "dis", { s: 15 });
    s += txt(x1 + 20, y0 + 240, "Reference DIA", { s: 15 }) + btn(x1 + w - 150, y0 + 212, 130, 42, a && a.rd != null ? a.rd + " mmHg" : "mmHg", a ? "bp.kp" : null, "rd", a ? "blue" : "dis", { s: 15 });
    if (a) { var left = a.t + 300 - M.t; s += txt(x1 + w / 2, y0 + 130, left > 0 ? "Enter reference values within " + mmss(left) : "Time expired – touch Add Measurement again", { s: 12, a: "middle", c: left > 0 ? DIM : YEL }); }
    var ready = a && a.rs != null && a.rd != null && a.t + 300 > M.t;
    s += btn(x0 + 40, y0 + 330, 200, 50, "Calibrate", "bp.cal", null, ready ? "green" : "dis", { s: 16 }) + txt(x0 + 270, y0 + 362, cs.cal ? "[BP calibrated " + fTime(tAt(cs.cal.t), false) + "]" : "[BP not calibrated]", { s: 15, c: cs.cal ? GREEN : YEL });
    if (cs.cal) s += btn(x1 + w - 240, y0 + 330, 240, 50, "Clear BP Calibration", "bp.clear", null, "blue", { s: 14 });
    var t = M.cur || {}; s += txt(x0, CY1 - 30, "Mô phỏng: huyết áp tham chiếu (động mạch quay) lúc này ≈ " + (t.trueSYS ? Math.round(t.trueSYS) + "/" + Math.round(t.trueDIA) : "--") + " mmHg. Không hiệu chuẩn khi huyết áp đang không ổn định.", { s: 12, c: DIM });
    return s;
  };
  Object.assign(A, {
    "bp.add": function () { if (val("SYSART") == null) return msg("BP Calibration", ["Chưa có huyết áp ClearSight (đang dừng đo hoặc đang xả áp bao ngón)."]); S.cs.add = { t: M.t, sys: val("SYSART"), dia: val("DIAART"), rs: null, rd: null }; },
    "bp.kp": function (g) { openKP({ title: g === "rs" ? "Reference SYS" : "Reference DIA", unit: "mmHg", min: 20, max: 300, dp: 0, cb: "bp", key: g, str: "" }); },
    "bp.cal": function () { var a = S.cs.add; var prev = S.cs.cal || { ds: 0, dd: 0 }; S.cs.cal = { t: M.t, ds: prev.ds + (a.rs - a.sys), dd: prev.dd + (a.rd - a.dia) }; S.cs.add = null; logEv("BP Calibration: reference " + a.rs + "/" + a.rd); },
    "bp.clear": function () { S.cs.cal = null; logEv("BP Calibration cleared"); }
  });
  KPCB.bp = function (v, k) { S.cs.add[k.key] = Math.round(v); };
  EXT.screens.clearsight = function () {
    var cs = S.cs, s = menuFrame("settings", "ClearSight", ["menu.tab", "settings"]), x0 = CX0 + 30, y0 = CY0 + 110;
    [["opt", "Options"], ["sensor", "Sensor Status"], ["hrs", "HRS Calibration"]].forEach(function (t, i) { s += btn(x0 + i * 190, y0, 180, 38, t[1], "cs.tab", t[0], cs.tab === t[0] ? "sel" : "dark", { s: 14 }); });
    var y = y0 + 64, mon = !S.csStop;
    if (cs.tab === "opt") {
      if (mon) s += txt(x0, y + 4, "Các lựa chọn bị khóa khi đang đo: dừng đo (nút trên thanh điều hướng) để thay đổi.", { s: 13, c: YEL });
      s += txt(x0, y + 50, "Cuff Mode", { s: 16, w: 700 }) + btn(x0 + 230, y + 24, 140, 40, "Single Cuff", mon ? null : "cs.cuff", "single", cs.cuff === "single" ? "sel" : mon ? "dis" : "blue", { s: 14 }) + btn(x0 + 380, y + 24, 140, 40, "Double Cuff", mon ? null : "cs.cuff", "double", cs.cuff === "double" ? "sel" : mon ? "dis" : "blue", { s: 14 });
      if (cs.cuff === "single") { s += txt(x0, y + 110, "Pressure release interval", { s: 16, w: 700 }); [30, 120, 240].forEach(function (m, i) { s += btn(x0 + 230 + i * 110, y + 84, 100, 40, m < 60 ? m + " min" : m / 60 + " hr", mon ? null : "cs.rel", m, cs.relInt === m ? "sel" : mon ? "dis" : "blue", { s: 14 }); }); }
      else { s += txt(x0, y + 110, "Cuff switching interval", { s: 16, w: 700 }); [15, 30, 60].forEach(function (m, i) { s += btn(x0 + 230 + i * 110, y + 84, 100, 40, m + " min", mon ? null : "cs.sw", m, cs.swInt === m ? "sel" : mon ? "dis" : "blue", { s: 14 }); }); }
      s += txt(x0, y + 170, "Optional HRS", { s: 16, w: 700 }) + toggleSw(x0 + 230, y + 146, cs.optHRS, mon ? null : "cs.opthrs", null, "On", "Off");
      if (cs.optHRS) s += txt(x0, y + 230, "Patient Positioning Mode", { s: 16, w: 700 }) + btn(x0 + 230, y + 204, 230, 40, "Patient Sedated and Stationary", "cs.pos", "sedated", cs.pos === "sedated" ? "sel" : "blue", { s: 12 }) + btn(x0 + 470, y + 204, 200, 40, "Variable Positioning (HRS)", "cs.pos", "hrs", cs.pos === "hrs" ? "sel" : "blue", { s: 12 });
      s += txt(x0, CY1 - 30, "Bao đơn: xả áp theo chu kỳ (30 phút, 2 giờ, 4 giờ), tối đa 8 giờ trên một ngón. Bao đôi: luân phiên 15/30/60 phút, đến 72 giờ.", { s: 12, c: DIM });
    } else if (cs.tab === "sensor") {
      var rows = [["Cuff 1", "Acumen IQ finger cuff · M · " + (cs.active === 1 || cs.cuff === "single" ? "Active" : "Standby"), "Used " + Math.floor(cs.use / 3600) + " h " + Math.floor(cs.use % 3600 / 60) + " min / 8 h (single finger)"], ["Cuff 2", cs.cuff === "double" ? "Acumen IQ finger cuff · M · " + (cs.active === 2 ? "Active" : "Standby") : "Not connected", ""], ["Heart Reference Sensor", cs.optHRS && cs.pos === "sedated" ? "Not used (sedated & stationary)" : "Connected", cs.hrsCal ? "Calibrated " + fTime(tAt(cs.hrsT), false) : "Not calibrated"], ["Pressure Controller", "Connected · OK", ""]];
      rows.forEach(function (r, i) { var yy = y + 20 + i * 90; s += panel(x0, yy, CX1 - CX0 - 60, 76, { fill: "#2b2d31" }) + txt(x0 + 16, yy + 30, r[0], { s: 16, w: 700 }) + txt(x0 + 16, yy + 56, r[1], { s: 14, c: DIM }) + txt(CX1 - 50, yy + 56, r[2], { s: 13, a: "end", c: DIM }); });
    } else {
      s += txt(x0, y + 20, "Vertically align the two ends of Heart Reference Sensor, minimize movement and calibrate.", { s: 15 });
      s += '<rect x="' + (x0 + 160) + '" y="' + (y + 60) + '" width="150" height="200" rx="40" fill="#e9eaec"/><rect x="' + (x0 + 80) + '" y="' + (y + 130) + '" width="40" height="70" rx="16" fill="#d0d2d5"/><path d="M' + (x0 + 100) + " " + (y + 165) + " H" + (x0 + 160) + '" stroke="#ccc" stroke-width="5"/><path d="M' + (x0 + 40) + " " + (y + 165) + " h30 M" + (x0 + 330) + " " + (y + 165) + ' h30" stroke="#fff" stroke-width="2" stroke-dasharray="6 4"/>';
      s += '<rect x="' + (x0 + 420) + '" y="' + (y + 120) + '" width="120" height="50" rx="4" fill="#111"/>' + txt(x0 + 480, y + 152, (cs.hrsBusy ? "…" : (cs.hrsCal ? 0 : cs.hrsVal || 10)) + " mmHg", { s: 18, a: "middle", w: 700 });
      if (S.hrsBusy) s += prog(x0 + 380, y + 190, 200, busyFrac("hrsBusy"), "Calibrating…");
      else s += btn(x0 + 420, y + 190, 120, 46, "Calibrate", "cs.hrscal", null, "gray", { s: 15 }) + (cs.hrsCal ? txt(x0 + 480, y + 270, "✓ HRS calibrated " + fTime(tAt(cs.hrsT), false), { s: 14, a: "middle", c: GREEN }) : "");
      s += btn(x0, CY1 - 70, 300, 40, "[Mô phỏng] HRS lệch, cần hiệu chuẩn", "cs.hrsbad", null, "dark", { s: 12 });
    }
    return s;
  };
  Object.assign(A, {
    "cs.tab": function (g) { S.cs.tab = g; },
    "cs.cuff": function (g) { S.cs.cuff = g; S.cs.relAt = null; S.cs.swAt = null; },
    "cs.rel": function (g) { S.cs.relInt = +g; S.cs.relAt = null; },
    "cs.sw": function (g) { S.cs.swInt = +g; S.cs.swAt = null; },
    "cs.opthrs": function () { S.cs.optHRS = !S.cs.optHRS; if (!S.cs.optHRS) S.cs.pos = "hrs"; },
    "cs.pos": function (g) { S.cs.pos = g; if (g === "sedated") { S.screen = { k: "zero" }; S.cs.offDraft = S.cs.offset; logEv("Patient Positioning Mode: Sedated and Stationary"); } else logEv("Patient Positioning Mode: Variable"); },
    "cs.hrscal": function () { busy("hrsBusy", 2500, function () { S.cs.hrsCal = true; S.cs.hrsT = M.t; logEv("HRS calibrated"); }); },
    "cs.hrsbad": function () { S.cs.hrsCal = false; S.cs.hrsVal = 10; },
    "cuff.pop": function () { S.pop = { k: S.cs.relUntil > M.t ? "cuffrel" : "cuffwarn" }; },
    "cuff.postpone": function () { S.cs.relAt = Math.max(S.cs.relAt, M.t) + 300; S.cs.relUntil = 0; S.cs.notified = false; S.pop = null; logEv("Postpone Pressure Release"); },
    "cuff.stop": function () { S.csStop = true; S.cs.relUntil = 0; S.cs.relAt = null; S.pop = null; logEv("ClearSight monitoring stopped"); },
    "off.up": function () { S.cs.offDraft = clamp(S.cs.offDraft + 1, -40, 40); },
    "off.dn": function () { S.cs.offDraft = clamp(S.cs.offDraft - 1, -40, 40); },
    "off.next": function () { msg("Confirm Offset", ["Finger " + offTxt(S.cs.offDraft) + ".", "Nếu đúng với tư thế hiện tại: bấm OK (Confirm Offset)."], { ok: "off.ok", cancel: true }); },
    "off.ok": function () { S.pop = null; S.cs.offset = S.cs.offDraft; logEv("Vertical offset: finger " + offTxt(S.cs.offset)); }
  });
  EXT.pops.cuffwarn = function () { var b = X.popBox("Cuff Pressure Release", 560, 230), s = b.s; s += txt(b.x + 280, b.y + 90, "Finger cuff pressure will be released in " + mmss(S.cs.relAt - M.t), { s: 16, a: "middle" }) + btn(b.x + 40, b.y + 150, 150, 50, "Postpone", "cuff.postpone", null, "gray") + btn(b.x + 205, b.y + 150, 150, 50, "OK", "pop.close", null, "blue") + btn(b.x + 370, b.y + 150, 150, 50, "Stop Monitoring", "cuff.stop", null, "red", { s: 13 }); return s; };
  EXT.pops.cuffrel = function () { var b = X.popBox("Pressure Release Active", 560, 230), s = b.s; s += txt(b.x + 280, b.y + 90, "Finger cuff pressure has been released.", { s: 16, a: "middle" }) + txt(b.x + 280, b.y + 118, "Monitoring resumes in " + mmss(Math.max(0, S.cs.relUntil - M.t)), { s: 15, a: "middle", c: YEL }) + btn(b.x + 60, b.y + 150, 200, 50, "Postpone Release", "cuff.postpone", null, "gray", { s: 14 }) + btn(b.x + 300, b.y + 150, 200, 50, "Stop Monitoring", "cuff.stop", null, "red", { s: 14 }); return s; };
  EXT.zeroNoninv = function () {
    var s = "", x0 = CX0 + 14, y0 = CY0 + 110, z = S.zero, cs = S.cs;
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="140" height="30" rx="4" fill="#5d6067"/>' + txt(x0 + 70, y0 + 21, "ClearSight", { s: 13, a: "middle", w: 700 });
    s += '<rect x="' + x0 + '" y="' + (y0 + 30) + '" width="490" height="' + (CY1 - y0 - 44) + '" fill="#3b3d42" stroke="#55585e"/>';
    s += '<rect x="' + (x0 + 16) + '" y="' + (y0 + 50) + '" width="458" height="110" fill="#000"/>' + txt(x0 + 22, y0 + 64, "Arterial (finger)", { s: 10 });
    s += '<path data-wave="' + (cs.relUntil > M.t ? "flat" : "art") + '" data-x0="' + (x0 + 20) + '" data-x1="' + (x0 + 470) + '" data-y0="' + (y0 + 66) + '" data-y1="' + (y0 + 156) + '" data-lo="30" data-hi="170" stroke="#ff3b30" stroke-width="2" fill="none" d=""/>';
    s += txt(x0 + 470, y0 + 64, fmt("SYSART", val("SYSART")) + "/" + fmt("DIAART", val("DIAART")), { s: 16, a: "end", w: 700, c: "#ff6a5f" });
    if (cs.optHRS && cs.pos === "sedated") {
      s += txt(x0 + 16, y0 + 196, "Vertical Offset Entry (no HRS)", { s: 16, w: 700 });
      var by = y0 + 220, bh = 220, mid = by + bh / 2, bx = x0 + 110;
      s += '<rect x="' + bx + '" y="' + by + '" width="14" height="' + bh + '" rx="7" fill="#1b1c1f" stroke="#777"/>' + '<line x1="' + (bx - 10) + '" y1="' + mid + '" x2="' + (bx + 24) + '" y2="' + mid + '" stroke="' + RED + '" stroke-width="3"/>' + txt(bx - 14, mid + 5, "♥ heart (0)", { s: 12, a: "end", c: "#ff8a80" });
      var hy = mid - cs.offDraft * (bh / 2) / 40;
      s += '<circle cx="' + (bx + 7) + '" cy="' + f1(hy) + '" r="12" fill="#e8c9b0" stroke="#fff" stroke-width="2"/>' + txt(bx + 28, hy + 5, "finger: " + offTxt(cs.offDraft), { s: 13 });
      s += btn(x0 + 280, by + 20, 60, 50, "▲", "off.up", null, "blue") + btn(x0 + 280, by + 80, 60, 50, "▼", "off.dn", null, "blue") + btn(x0 + 360, by + 50, 110, 50, "Next ➜", "off.next", null, "gray", { s: 15 });
      s += txt(x0 + 16, CY1 - 26, "Đang dùng: " + offTxt(cs.offset) + " · cập nhật mỗi lần đổi tư thế bệnh nhân", { s: 12, c: DIM });
    } else {
      s += txt(x0 + 16, y0 + 200, "Heart Reference Sensor: " + (cs.hrsCal ? "calibrated" : "not calibrated"), { s: 15 });
      s += txt(x0 + 16, y0 + 228, "Physiocal interval: " + (cs.relUntil > M.t ? "--" : "≥30 beats (normal)"), { s: 15 });
      s += txt(x0 + 16, y0 + 256, "SQI: " + (val("SYSART") == null ? 0 : 4) + "/4", { s: 15 });
      s += txt(x0 + 16, y0 + 300, "ClearSight không cần zero. Đặt đầu tim của HRS ngang trục tĩnh mạch,", { s: 13, c: DIM }) + txt(x0 + 16, y0 + 320, "đầu kia gắn vào bao ngón; hiệu chuẩn HRS khi số đo lệch tham chiếu.", { s: 13, c: DIM });
    }
    var tx = x0 + 506, mx = tx + (CX1 - tx - 10) / 2;
    s += '<rect x="' + tx + '" y="' + (y0 + 30) + '" width="' + (CX1 - tx - 10) + '" height="' + (CY1 - y0 - 44) + '" rx="8" fill="#4a4c51" stroke="#5d6067"/>' + txt(mx, y0 + 62, "Transmit Pressure", { s: 17, a: "middle", w: 700 });
    if (z.tx) s += txt(mx, y0 + 110, "Sending Waveform", { s: 14, a: "middle" }) + txt(mx, y0 + 130, "Started: " + fTime(tAt(z.txAt), false), { s: 14, a: "middle" });
    else s += txt(mx, y0 + 120, "Chỉ cổng ART (đỏ) của", { s: 12, a: "middle", c: DIM }) + txt(mx, y0 + 136, "cáp Pressure-Out → monitor", { s: 12, a: "middle", c: DIM });
    s += txt(mx, y0 + 200, "Physiocal, đổi bao, xả áp", { s: 11, a: "middle", c: DIM }) + txt(mx, y0 + 214, "có thể gây báo động ở monitor", { s: 11, a: "middle", c: DIM });
    s += txt(mx - 60, CY1 - 40, "-0-", { s: 18, a: "middle", w: 700 }) + toggleSw(mx - 40, CY1 - 62, z.tx, "zero.tx", null, "", "");
    return s;
  };

  /* ======================= ForeSight / ctHb ======================= */
  A["sto2.cfg"] = function (g) { S.pop = null; S.screen = { k: "alarm1", p: g, tab: "sensor", draft: { v: S.al[g].v.slice(), target: S.al[g].target, audible: S.al[g].audible } }; };
  EXT.screens["tile.sensor"] = function (sc) {
    var F = S.fore, c = sc.p.slice(4), x0 = CX0 + 30, y0 = CY0 + 110, s = "";
    s += txt(x0, y0 + 20, "Patient mode", { s: 15, w: 700 }) + btn(x0 + 200, y0, 120, 36, "Adult", "fs.mode", "adult", F.mode === "adult" ? "sel" : "blue", { s: 14 }) + btn(x0 + 330, y0, 120, 36, "Pediatric", "fs.mode", "ped", F.mode === "ped" ? "sel" : "blue", { s: 14 });
    s += txt(x0, y0 + 74, "Sensor location · channel " + c, { s: 15, w: 700 });
    Object.keys(LOCS).forEach(function (k, i) { var dis = F.mode === "ped" && (k === "shoulder" || k === "arm"); s += btn(x0 + (i % 4) * 160, y0 + 88 + Math.floor(i / 4) * 46, 152, 40, LOCS[k][0], dis ? null : "fs.loc", k, F.ch[c] === k ? "sel" : dis ? "dis" : c.charAt(0) === "A" ? "green" : "blue", { s: 12 }); });
    s += txt(x0, y0 + 220, "Skin Check Reminder", { s: 15, w: 700 }); [2, 4, 6, 8, 12].forEach(function (h, i) { s += btn(x0 + 200 + i * 74, y0 + 200, 68, 34, h + " h", "fs.skin", h, F.skinH === h ? "sel" : "blue", { s: 13 }); }); s += btn(x0 + 580, y0 + 200, 80, 34, "Reset", "fs.skinreset", null, "gray", { s: 13 });
    s += txt(x0 + 200, y0 + 256, "Next check in " + mmss(Math.max(0, F.skinH * 3600 - (M.t - F.skinT0))).replace(/:\d\d$/, "") + " min", { s: 12, c: DIM });
    s += txt(x0, y0 + 300, "Averaging", { s: 15, w: 700 }); [["Slow", "24 s"], ["Normal", "16 s"], ["Fast", "8 s"]].forEach(function (a, i) { s += btn(x0 + 200 + i * 120, y0 + 280, 112, 34, a[0] + " (" + a[1] + ")", "fs.avg", a[0], F.avg === a[0] ? "sel" : "blue", { s: 12 }); });
    s += txt(x0, y0 + 360, "ΔctHb value", { s: 15, w: 700 }) + toggleSw(x0 + 200, y0 + 338, F.ctV, "fs.ctv", null, "On", "Off");
    s += txt(x0 + 330, y0 + 360, "ΔctHb trend", { s: 15, w: 700 }) + toggleSw(x0 + 470, y0 + 338, F.ctT, "fs.ctt", null, "On", "Off");
    s += txt(x0, CY1 - 30, "Kênh A1, A2: cáp ForeSight A (xanh lá) · B1, B2: cáp B (xanh dương). Kiểm tra da vị trí cảm biến ít nhất mỗi 12 giờ.", { s: 12, c: DIM });
    return s;
  };
  Object.assign(A, {
    "fs.mode": function (g) { S.fore.mode = g; if (g === "ped") S.fore.avg = "Fast"; },
    "fs.loc": function (g) { S.fore.ch[S.screen.p.slice(4)] = g; },
    "fs.skin": function (g) { S.fore.skinH = +g; },
    "fs.skinreset": function () { S.fore.skinT0 = M.t; logEv("Skin check timer reset"); },
    "fs.avg": function (g) { S.fore.avg = g; },
    "fs.ctv": function () { S.fore.ctV = !S.fore.ctV; },
    "fs.ctt": function () { S.fore.ctT = !S.fore.ctT; }
  });
  EXT.tools.cthb = function () { S.screen = { k: "cthb" }; };
  EXT.screens.cthb = function () {
    var s = scrBase("ctHb Tools"), x0 = CX0 + 40, y0 = CY0 + 120;
    s += txt(x0, y0, "ΔctHb: thay đổi tương đối hemoglobin toàn phần tại mô, so với mốc (baseline).", { s: 14, c: DIM });
    CHS.forEach(function (c, i) { var v = M.cur ? M.cur["ct" + c] : null; s += txt(x0, y0 + 50 + i * 40, "StO₂ " + c + (S.fore.ch[c] ? " · " + LOCS[S.fore.ch[c]][0] : " · no sensor"), { s: 16 }) + txt(x0 + 520, y0 + 50 + i * 40, S.fore.ch[c] && v != null ? (v >= 0 ? "+" : "") + v.toFixed(1) : "--", { s: 18, a: "end", w: 700, c: "#ff7fbf" }); });
    s += btn(x0, y0 + 240, 260, 56, "Reset ΔctHb", "ct.reset", null, "gray", { s: 17 }) + txt(x0 + 280, y0 + 274, "Đặt mốc về 0 cho mọi kênh", { s: 13, c: DIM });
    return s;
  };
  A["ct.reset"] = function () { CHS.forEach(function (c) { S.fore.base[c] = S.fore.ct[c]; }); logEv("ΔctHb reset"); };
  // màn Physiology khi có ForeSight
  EXT.views.physio = function () {
    if (!S.fore.on || S.physSub === "main") return S.fore.on ? X.vPhysio() + btn(CX1 - 120, CY0 + 10, 110, 34, "🔍 Tissue", "phys.sub", "tissue", "dark", { s: 13 }) : null;
    var s = "", cx = 440, F = S.fore;
    s += '<g data-a="phys.sub" data-g="cerebral" class="hb"><ellipse cx="' + cx + '" cy="150" rx="70" ry="62" fill="#d28d9a" opacity="0.85"/><path d="M' + (cx - 40) + " 140 q20 -30 40 0 q20 -30 40 0" + '" stroke="#a45b6b" stroke-width="3" fill="none"/></g>';
    s += '<path d="M' + (cx - 60) + " 220 h120 l40 160 h-40 l-10 260 h-40 l-10 -200 l-10 200 h-40 l-10 -260 h-40 Z" + '" fill="#5a6470" opacity="0.9"/>';
    s += '<g data-a="phys.sub" data-g="main" class="hb"><path d="M' + cx + " 330 C" + (cx - 40) + " 300 " + (cx - 40) + " 260 " + (cx - 15) + " 258 C" + (cx - 5) + " 256 " + cx + " 266 " + cx + " 270 C" + cx + " 266 " + (cx + 5) + " 256 " + (cx + 15) + " 258 C" + (cx + 40) + " 260 " + (cx + 40) + " 300 " + cx + ' 330 Z" fill="#b6302f"/></g>';
    var pos = { brainL: [cx - 170, 120], brainR: [cx + 60, 120], shoulder: [cx - 210, 240], arm: [cx - 230, 330], flank: [cx + 90, 370], abd: [cx + 90, 440], quad: [cx - 210, 520], calf: [cx + 90, 600] };
    CHS.forEach(function (c) {
      var loc = F.ch[c]; if (!loc) return; var p = "StO2" + c, v = val(p), st = status(p, v), q = pos[loc], col = c.charAt(0) === "A" ? GREEN : BLUE;
      s += '<g data-a="tile.value" data-g="' + p + '" class="hb"><rect x="' + q[0] + '" y="' + q[1] + '" width="130" height="66" rx="6" fill="#0b0c0e" stroke="' + scol(st) + '" stroke-width="2"/>' + txt(q[0] + 8, q[1] + 20, "StO₂ " + c, { s: 13, c: col }) + txt(q[0] + 122, q[1] + 54, fmt(p, v), { s: 30, a: "end", c: st === "alarm" ? RED : WHITE }) + "</g>";
    });
    if (S.physSub === "cerebral") s += txt(CX0 + 10, CY1 - 20, "Cerebral oximetry · chạm tim để xem màn Physiology chính", { s: 12, c: DIM });
    else s += txt(CX0 + 10, CY1 - 20, "Tissue oximetry view · chạm tim: Physiology chính · chạm não: cerebral oximetry", { s: 12, c: DIM });
    var co = S.indexed ? "CI" : "CO";
    s += '<g data-a="tile.value" data-g="' + co + '" class="hb"><rect x="620" y="250" width="140" height="60" rx="6" fill="#0b0c0e" stroke="#555"/>' + '<text x="630" y="270" font-size="13" fill="' + DIM + '" ' + FF + ">" + labSvg(co, 13) + "</text>" + txt(750, 300, fmt(co, val(co)), { s: 26, a: "end" }) + "</g>";
    s += '<g data-a="tile.value" data-g="MAP" class="hb"><rect x="620" y="320" width="140" height="60" rx="6" fill="#0b0c0e" stroke="#555"/>' + txt(630, 340, "MAP", { s: 13, c: DIM }) + txt(750, 370, fmt("MAP", val("MAP")), { s: 26, a: "end" }) + "</g>";
    return s;
  };
  A["phys.sub"] = function (g) { S.physSub = g; };

  /* ======================= Intervals / Averaging ======================= */
  EXT.screens["tile.intv"] = function (sc) {
    var ch = S.chg, x0 = CX0 + 40, y0 = CY0 + 120, s = "";
    s += txt(x0, y0 + 20, "Change Display", { s: 16, w: 700 }) + btn(x0 + 230, y0, 160, 40, "% Changed", "chg.mode", "pct", ch.mode === "pct" ? "sel" : "blue", { s: 14 }) + btn(x0 + 400, y0, 160, 40, "Value Difference", "chg.mode", "val", ch.mode === "val" ? "sel" : "blue", { s: 14 });
    s += txt(x0, y0 + 90, "Change Interval", { s: 16, w: 700 });
    [[0, "None"], ["ref", "Reference"], [1, "1 min"], [3, "3 min"], [5, "5 min"], [10, "10 min"], [15, "15 min"], [20, "20 min"], [30, "30 min"]].forEach(function (o, i) { s += btn(x0 + 230 + (i % 4) * 110, y0 + 70 + Math.floor(i / 4) * 48, 104, 40, o[1], "chg.int", o[0], String(ch.int) === String(o[0]) ? "sel" : "blue", { s: 13 }); });
    if (ch.int === "ref") s += btn(x0 + 230, y0 + 230, 300, 40, "Set Reference = current values", "chg.ref", null, "gray", { s: 13 });
    if (S.mode !== "inv") { s += txt(x0, y0 + 320, "CO/Pressure Averaging Time", { s: 16, w: 700 }); [[5, "5 sec"], [20, "20 sec"], [300, "5 min"]].forEach(function (o, i) { s += btn(x0 + 230 + i * 110, y0 + 300, 104, 40, o[1], "avg.set", o[0], S.avg === o[0] ? "sel" : "blue", { s: 13 }); }); s += txt(x0 + 230, y0 + 362, "Khi HPI kích hoạt với cảm biến Acumen IQ: chỉ có 20 giây.", { s: 12, c: DIM }); }
    return s;
  };
  Object.assign(A, {
    "chg.mode": function (g) { S.chg.mode = g; },
    "chg.int": function (g) { S.chg.int = g === "ref" ? "ref" : +g; if (g === "ref" && !S.chgRef) A["chg.ref"](); },
    "chg.ref": function () { S.chgRef = {}; X.params().forEach(function (p) { S.chgRef[p] = val(p); }); }
  });
  var avgSet = A["avg.set"]; A["avg.set"] = function (g) { avgSet(g); if (S.screen && S.screen.k === "alarm1") S.pop = null; };

  /* ======================= Silence menu / Non-Pulsatile ======================= */
  EXT.pops.silexp = function () {
    var b = X.popBox("Alarm Silence Options", 560, 290), s = b.s;
    s += btn(b.x + 40, b.y + 70, 480, 60, "Silence All Alarms Permanently", "sil.perm", null, "red", { s: 17 });
    s += btn(b.x + 40, b.y + 146, 480, 60, S.nonPuls ? "Resume Monitoring" : "Non-Pulsatile Mode", S.nonPuls ? "nav.resume" : "np.ask", null, "gray", { s: 17 });
    s += txt(b.x + 280, b.y + 236, "Giữ biểu tượng tắt chuông 5 giây để mở menu này.", { s: 12, a: "middle", c: DIM }) + iconBtn(b.x + 536, b.y + 24, "cancel", "pop.close", null, 16);
    return s;
  };
  Object.assign(A, {
    "sil.perm": function () { S.pop = null; if (S.alarmsOff) { S.alarmsOff = false; logEv("Alarms re-enabled"); return; } openKP({ title: "Super User Password", unit: "", min: 0, max: 99999999, dp: 0, mask: true, cb: "silperm" }); },
    "np.ask": function () { msg("Non-Pulsatile Mode?", ["Tạm dừng theo dõi CO (ví dụ khi chạy tuần hoàn ngoài cơ thể).", "Huyết áp, oxy mô và báo động tương ứng vẫn hoạt động; huyết áp trung bình 5 giây."], { ok: "np.ok", cancel: true }); },
    "np.ok": function () { S.pop = null; S.nonPuls = { t0: M.t }; logEv("Non-Pulsatile Mode Entered"); }
  });
  KPCB.silperm = function (v, k) { if (k.str === PW) { S.alarmsOff = true; logEv("All alarms silenced permanently"); } else msg("Password", ["Sai mật khẩu. (Mô phỏng: Super User = " + PW + ")"]); };
  var navRes = A["nav.resume"]; A["nav.resume"] = function () { S.pop = null; navRes(); };

  /* ======================= Settings tab: General / Advanced / Export / Demo / ClearSight ======================= */
  EXT.menuTabs.settings = function () {
    var s = menuFrame("settings", "Settings"), w = (CX1 - CX0 - 60) / 2;
    var items = [["set.general", "General", true], ["set.adv", "Advanced Setup 🔒", true], ["set.exp", "Export Data 🔒", true], ["set.demo2", "Demo Mode", true], ["set.cs", "ClearSight", S.mode === "noninv"], ["al.all", "Alarms / Targets", true], ["hpi.settings", "HPI Settings", MODES[S.mode].hpi], ["tool.open:patient", "Patient Data", true]];
    items.forEach(function (it, i) { var a = it[0].split(":"); s += btn(CX0 + 20 + (i % 2) * (w + 20), CY0 + 120 + Math.floor(i / 2) * 90, w, 72, it[1], a[0], a[1] || null, it[2] ? "gray" : "dis", { s: 16 }); });
    s += txt(CX0 + 20, CY1 - 26, "🔒 cần mật khẩu Super User. Mô phỏng: " + PW + ".", { s: 12, c: DIM });
    return s;
  };
  EXT.screens.general = function () {
    var s = menuFrame("settings", "General Monitor Settings", ["menu.tab", "settings"]), x0 = CX0 + 30, y0 = CY0 + 110;
    function row(i, l, opts, cur, a) { var y = y0 + i * 56; var r = txt(x0, y + 28, l, { s: 15, w: 700 }); opts.forEach(function (o, j) { r += btn(x0 + 290 + j * 126, y + 6, 120, 36, o[1], a, o[0], String(cur) === String(o[0]) ? "sel" : "blue", { s: 13 }); }); return r; }
    s += row(0, "Language", [["en", "English"]], "en", "gen.lang") + txt(x0 + 420, y0 + 30, "(bản mô phỏng: tiếng Anh như máy)", { s: 12, c: DIM });
    s += row(1, "Date Format", [["mdy", "MM/DD/YY"], ["dmy", "DD.MM.YYYY"]], S.dfmt, "gen.df");
    s += row(2, "Time Format", [[false, "12 Hour"], [true, "24 Hour"]], S.t24, "gen.tf");
    s += row(3, "Physiology screens", [[false, "Non-Indexed"], [true, "Indexed"]], S.indexed, "gen.idx");
    s += row(4, "Plot trends using target colors", [[true, "On"], [false, "Off"]], S.plotTarget, "gen.ptc");
    s += row(5, "Alarm Volume", [[1, "Low"], [3, "Medium"], [5, "High"]], S.vol <= 1 ? 1 : S.vol <= 3 ? 3 : 5, "vol.set");
    s += txt(x0, y0 + 360, "Date/Time Adjust: chạm ngày giờ trên thanh thông tin (mô phỏng theo giờ máy tính).", { s: 13, c: DIM });
    s += txt(x0, y0 + 386, "Device ID: HEM-SIM-0001 · Version: simulation g7.7", { s: 13, c: DIM });
    return s;
  };
  Object.assign(A, {
    "set.general": function () { S.screen = { k: "general" }; },
    "gen.lang": function () { },
    "gen.df": function (g) { S.dfmt = g; },
    "gen.tf": function (g) { S.t24 = g === "true"; },
    "gen.idx": function (g) { var on = g === "true"; if (on !== S.indexed) A["set.index"](); },
    "gen.ptc": function (g) { S.plotTarget = g === "true"; },
    "set.adv": function () { openKP({ title: "Advanced Setup – Password", unit: "", min: 0, max: 99999999, dp: 0, mask: true, cb: "pw", key: "adv" }); },
    "set.exp": function () { openKP({ title: "Export Data – Password", unit: "", min: 0, max: 99999999, dp: 0, mask: true, cb: "pw", key: "exp" }); },
    "set.demo2": function () { S.screen = { k: "demo" }; },
    "set.cs": function () { S.cs.tab = "opt"; S.screen = { k: "clearsight" }; }
  });
  KPCB.pw = function (v, k) { if (k.str !== PW) { msg("Password", ["Sai mật khẩu. Nhập sai 10 lần bàn phím sẽ khóa một thời gian.", "(Mô phỏng: Super User = " + PW + ")"]); return; } S.screen = k.key === "adv" ? { k: "adv", sub: null } : { k: "export", sub: null }; };
  var NOACC = ["Setting Profile", "System Reset", "Connectivity", "Service", "Engineering"];
  EXT.screens.adv = function () {
    var sc = S.screen, s = menuFrame("settings", "Advanced Setup", sc.sub ? ["adv.sub", ""] : ["menu.tab", "settings"]), x0 = CX0 + 30, y0 = CY0 + 110, w = (CX1 - CX0 - 80) / 2;
    if (!sc.sub) {
      s += btn(x0, y0, w, 70, "Parameter Settings", "adv.sub", "param", "gray", { s: 16 });
      NOACC.forEach(function (n, i) { s += btn(x0 + ((i + 1) % 2) * (w + 20), y0 + Math.floor((i + 1) / 2) * 86, w, 70, n, "adv.noacc", n, "dis", { s: 16 }); });
      s += txt(x0, y0 + 300, "Setting Profile, System Reset, Connectivity (Wireless, Serial Port, HL7, Viewfinder Hub), Service, Engineering:", { s: 12, c: DIM }) + txt(x0, y0 + 318, "cần mật khẩu Secure User hoặc Edwards User (Bảng 6-2).", { s: 12, c: DIM });
      return s;
    }
    if (sc.sub === "param") {
      [["al.all", "Alarms / Targets"], ["adv.sub:scales", "Adjust Scales"], ["adv.sub:svv", "SVV/PPV"], ["adv.sub:s20", "20-Second Flow Settings"], ["adv.sub:cvp", "CVP Settings"], ["adv.sub:analog", "Analog Input"]].forEach(function (it, i) { var a = it[0].split(":"); s += btn(x0 + (i % 2) * (w + 20), y0 + Math.floor(i / 2) * 86, w, 70, it[1], a[0], a[1] || null, "gray", { s: 16 }); });
      return s;
    }
    if (sc.sub === "scales") {
      X.params().slice(0, 21).forEach(function (p, i) { s += '<g data-a="scale.open" data-g="' + p + '" class="hb"><rect x="' + (x0 + (i % 3) * 230) + '" y="' + (y0 + Math.floor(i / 3) * 70) + '" width="220" height="60" rx="5" fill="#4c6a8a"/><text x="' + (x0 + 10 + (i % 3) * 230) + '" y="' + (y0 + 26 + Math.floor(i / 3) * 70) + '" font-size="15" font-weight="700" fill="#fff" ' + FF + ">" + labSvg(p, 15) + "</text>" + txt(x0 + 210 + (i % 3) * 230, y0 + 48 + Math.floor(i / 3) * 70, S.scales[p][0] + " – " + S.scales[p][1], { s: 13, a: "end" }) + "</g>"; });
      return s;
    }
    if (sc.sub === "svv") return s + txt(x0, y0 + 30, "SVV: Physiology and Physio Relationship Screens", { s: 15, w: 700 }) + toggleSw(x0 + 480, y0 + 8, S.svvInd, "adv.t", "svvInd", "On", "Off") + txt(x0, y0 + 100, "PPV: Physiology and Physio Relationship Screens", { s: 15, w: 700 }) + toggleSw(x0 + 480, y0 + 78, S.ppvPhys, "adv.t", "ppvPhys", "On", "Off");
    if (sc.sub === "s20") return s + txt(x0, y0 + 30, "Tự chuyển CO20s/CI20s/SV20s/SVI20s về giá trị trung bình chuẩn khi sóng PAP kém", { s: 14 }) + toggleSw(x0, y0 + 60, S.s20, "adv.t", "s20", "On", "Off") + txt(x0, y0 + 140, "Cần module Swan-Ganz + cáp áp lực đo PAP (TruWave) + catheter CCOmbo V, và tính năng đã được kích hoạt.", { s: 12, c: DIM });
    if (sc.sub === "cvp") return s + valBtn(x0, y0, 160, "Default CVP Entry", S.cvp + " mmHg", "tool.open", "cvp") + txt(x0, y0 + 90, "Nguồn CVP ưu tiên: cáp áp lực TruWave > analog input > nhập tay > mặc định.", { s: 13, c: DIM });
    if (sc.sub === "analog") {
      [1, 2].forEach(function (n, i) {
        var a = S.analog[n], y = y0 + i * 190;
        s += panel(x0, y, CX1 - CX0 - 60, 170, { fill: "#2b2d31" }) + txt(x0 + 16, y + 30, "Port " + n, { s: 17, w: 700 }) + txt(x0 + 120, y + 30, a.p === "None" ? "" : a.conn ? "Connected" : "Not Connected", { s: 14, c: a.conn ? GREEN : YEL });
        s += txt(x0 + 16, y + 74, "Parameter", { s: 14 }); ["None", "MAP", "CVP"].forEach(function (o, j) { s += btn(x0 + 150 + j * 100, y + 50, 94, 36, o, "an.p", n + "|" + o, a.p === o ? "sel" : "blue", { s: 13 }); });
        s += txt(x0 + 16, y + 120, "Voltage Range", { s: 14 }); ["0 - 1 volts", "0 - 5 volts", "0 - 10 volts", "Custom"].forEach(function (o, j) { s += btn(x0 + 150 + j * 112, y + 96, 106, 36, o, "an.v", n + "|" + o, a.v === o ? "sel" : "blue", { s: 12 }); });
        s += txt(x0 + 16, y + 158, "Full Scale Range: " + a.fs + " mmHg", { s: 13, c: DIM }) + btn(x0 + 450, y + 138, 230, 28, "[Mô phỏng] " + (a.conn ? "Rút" : "Nối") + " cáp analog", "an.conn", n, "dark", { s: 11 });
      });
      return s;
    }
    return s;
  };
  Object.assign(A, {
    "adv.sub": function (g) { S.screen.sub = g || (S.screen.sub === "param" ? null : S.screen.sub ? "param" : null); if (g === "") S.screen.sub = S.screen.sub; },
    "adv.noacc": function (g) { msg(g, ["No access với Super User. Cần Secure User (người được bệnh viện ủy quyền) hoặc Edwards User."]); },
    "adv.t": function (g) { S[g] = !S[g]; },
    "an.p": function (g) { var q = g.split("|"), o = q[1]; for (var k in S.analog) if (S.analog[k].p === o && o !== "None" && +k !== +q[0]) S.analog[k].p = "None"; S.analog[q[0]].p = o; S.analog[q[0]].fs = o === "MAP" ? 510 : 110; },
    "an.v": function (g) { var q = g.split("|"); S.analog[q[0]].v = q[1]; if (q[1] === "Custom") msg("Analog Input Custom Settings", ["Giả lập tín hiệu toàn thang từ monitor đầu giường, đặt giá trị tối đa rồi bấm Calibrate Maximum;", "làm tương tự với giá trị tối thiểu; bấm Accept. (Chỉ hiệu chuẩn khi mặc định không đúng.)"]); },
    "an.conn": function (g) { var a = S.analog[g]; a.conn = !a.conn; logEv("Analog input " + g + (a.conn ? " connected" : " disconnected")); }
  });
  // nút quay lại trong Advanced: về menu cha
  A["adv.sub"] = function (g) { var sc = S.screen; if (g === "" || g == null) sc.sub = sc.sub && sc.sub !== "param" ? "param" : null; else sc.sub = g; };
  EXT.screens.export = function () {
    var sc = S.screen, s = menuFrame("settings", "Export Data", sc.sub ? ["exp.sub", ""] : ["menu.tab", "settings"]), x0 = CX0 + 30, y0 = CY0 + 110, w = (CX1 - CX0 - 80) / 2;
    s += btn(CX1 - 250, y0 - 52, 220, 34, S.usb ? "USB: inserted ✓" : "[Mô phỏng] Cắm USB", "exp.usb", null, S.usb ? "green" : "dark", { s: 12 });
    if (!sc.sub) {
      [["exp.sub:dl", "Data Download"], ["exp.diag", "Diagnostics Export"], ["exp.noacc", "Manage Clinical Data"], ["exp.noacc", "Export Service Data"]].forEach(function (it, i) { var a = it[0].split(":"); s += btn(x0 + (i % 2) * (w + 20), y0 + Math.floor(i / 2) * 86, w, 70, it[1], a[0], a[1] || it[1], i >= 2 ? "dis" : "gray", { s: 16 }); });
      return s;
    }
    s += txt(x0, y0 + 26, "Monitoring Data", { s: 16, w: 700 }); [[20, "20 sec"], [60, "1 min"], [300, "5 min"]].forEach(function (o, i) { s += btn(x0 + 170 + i * 108, y0 + 4, 104, 36, o[1], "exp.int", o[0], (S.expInt || 20) === o[0] ? "sel" : "blue", { s: 13 }); });
    s += btn(x0 + 520, y0, 140, 44, "Start Download", "exp.dl", null, "green", { s: 13 });
    s += txt(x0, y0 + 110, "Case Report", { s: 16, w: 700 }) + txt(x0 + 170, y0 + 110, "Tối đa 3 thông số: " + (S.caseP || ["CO", "MAP", "SVV"]).join(", "), { s: 13, c: DIM }) + btn(x0 + 520, y0 + 82, 140, 44, "Export PDF", "exp.case", null, "gray", { s: 13 });
    s += txt(x0, y0 + 180, "GDT Report", { s: 16, w: 700 }) + txt(x0 + 170, y0 + 180, S.gdtRecents.length ? S.gdtRecents.length + " phiên GDT" : "Chưa có phiên GDT", { s: 13, c: DIM }) + btn(x0 + 520, y0 + 152, 140, 44, "Export PDF", "exp.gdt", null, S.gdtRecents.length ? "gray" : "dis", { s: 13 });
    s += checkbox(x0, y0 + 230, !!S.deid, "exp.deid", null, "De-Identify (bỏ thông tin bệnh nhân)");
    s += btn(x0, y0 + 300, 200, 50, "Clear All", "exp.clear", null, "red", { s: 15 });
    s += txt(x0, CY1 - 30, "Data Download xuất file Excel XML 2003 ra USB; bản mô phỏng tải về file CSV từ dữ liệu đang chạy.", { s: 12, c: DIM });
    return s;
  };
  Object.assign(A, {
    "exp.sub": function (g) { S.screen.sub = g || null; },
    "exp.usb": function () { S.usb = !S.usb; },
    "exp.int": function (g) { S.expInt = +g; },
    "exp.deid": function () { S.deid = !S.deid; },
    "exp.noacc": function (g) { msg(g, ["No access với Super User (Bảng 6-3)."]); },
    "exp.diag": function () { if (!S.usb) return msg("Diagnostics Export", ["Cắm USB của Edwards trước."]); logEv("Diagnostics Export"); msg("Diagnostics Export", ["Dữ liệu chẩn đoán đã lưu vào thư mục mang số sê-ri máy trên USB (mô phỏng)."]); },
    "exp.dl": function () {
      if (!S.usb) return msg("Data Download", ["Chưa có USB. Cắm USB rồi thử lại."]);
      var step = Math.max(1, Math.round((S.expInt || 20) / 20)), keys = ["CO", "CI", "SV", "SVV", "PPV", "MAP", "SYSART", "DIAART", "PR", "SVR", "HPI", "dPdt", "Ea", S.ox.type, "StO2A1", "StO2A2"];
      var rows = ["Time," + keys.map(labTxt).join(",")];
      for (var i = Math.max(0, M.hist.length - 1080); i < M.hist.length; i += step) { var h = M.hist[i]; rows.push(fDate(tAt(h.t)) + " " + fTime(tAt(h.t), true) + "," + keys.map(function (k) { var v = h.v[k]; return v == null ? "" : (+v).toFixed(P[k] ? P[k].d : 1); }).join(",")); }
      var hdr = S.deid ? "" : "Patient ID," + S.patient.id + "\nAge," + S.patient.age + "\nHeight," + S.patient.h + "\nWeight," + S.patient.w + "\n\n";
      try { var blob = new Blob(["\ufeff" + hdr + rows.join("\n")], { type: "text/csv" }), a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "HEM1-sim-monitoring-data.csv"; a.click(); } catch (e) { }
      logEv("Data Download (" + (S.expInt || 20) + " s interval)"); msg("Download complete", ["Đã xuất " + (rows.length - 1) + " dòng dữ liệu (file CSV mô phỏng)."]);
    },
    "exp.case": function () { if (!S.usb) return msg("Case Report", ["Chưa có USB."]); logEv("Case Report exported"); msg("Case Report", ["Báo cáo PDF " + (S.deid ? "(đã ẩn danh) " : "") + "các thông số CO, MAP, SVV đã lưu ra USB (mô phỏng)."]); },
    "exp.gdt": function () { if (!S.usb) return msg("GDT Report", ["Chưa có USB."]); logEv("GDT Report exported"); msg("GDT Report", ["Báo cáo GDT đã lưu ra USB (mô phỏng)."]); },
    "exp.clear": function () { msg("Clear All?", ["Xóa toàn bộ dữ liệu theo dõi đã lưu của bệnh nhân."], { ok: "exp.clearok", cancel: true }); },
    "exp.clearok": function () { S.pop = null; S.events = []; S.alarmLog = []; logEv("Monitoring data cleared"); }
  });
  A["exp.sub"] = function (g) { S.screen.sub = g ? g : null; };
  EXT.screens.demo = function () {
    var s = menuFrame("settings", "Demo Mode", ["menu.tab", "settings"]), x0 = CX0 + 40, y0 = CY0 + 110;
    s += txt(x0, y0 + 10, "Demo Mode hiển thị dữ liệu mô phỏng để đào tạo; mọi âm báo động bị tắt. Phải khởi động lại máy trước khi theo dõi bệnh nhân.", { s: 13, c: DIM });
    [["inv", "Invasive"], ["mini", "Minimally-Invasive"], ["noninv", "Non-Invasive"]].forEach(function (m, i) { s += btn(x0 + i * 230, y0 + 50, 220, 70, m[1], "demo.go", m[0], "gray", { s: 16 }); });
    if (S.demo) s += txt(x0, y0 + 180, "Đang ở Demo Mode. Thoát: tắt rồi bật lại máy (bảng điều khiển bên cạnh).", { s: 15, c: YEL });
    return s;
  };
  A["demo.go"] = function (g) { msg("Demo Mode?", ["Vào Demo Mode chế độ " + MODES[g].name + ". Trend và sự kiện hiện tại sẽ được ẩn."], { ok: "demo.ok", okg: g, cancel: true }); };
  A["demo.ok"] = function (g) { S.pop = null; A["mode.ok"](g); S.demo = true; logEv("Demo Mode entered"); };

  /* ======================= Bệnh nhân mới / khởi động ======================= */
  A["pt.new"] = function () { msg("End Session?", ["Kết thúc phiên theo dõi hiện tại và bắt đầu bệnh nhân mới.", "Dữ liệu cũ bị xóa, ngưỡng báo động trở về mặc định."], { ok: "pt.endok", cancel: true }); };
  A["pt.endok"] = function () { S.pop = null; startNewPatient(); };
  function startNewPatient() { var keep = { speed: S.speed, sound: S.sound, explain: S.explain }; E.resetAll(); Object.assign(S, keep); S.screen = { k: "newpt", d: { id: "", age: null, h: null, w: null, sex: null, room: "", bed: "" } }; E.render(); }
  EXT.screens.newpt = function () {
    var sc = S.screen, d = sc.d, s = '<rect x="' + CX0 + '" y="' + CY0 + '" width="' + (CX1 - CX0) + '" height="' + (CY1 - CY0) + '" fill="#26282c"/>', x0 = CX0 + 40, y0 = CY0 + 40;
    s += txt((CX0 + CX1) / 2, y0, "New Patient Data", { s: 22, a: "middle", w: 700 });
    var rows = [["Patient ID", d.id || "—", "np.kb", "id"], ["Age", d.age != null ? d.age + " yr" : "—", "np.kp", "age"], ["Gender", d.sex || "—", "np.sex", null], ["Height", d.h != null ? d.h + " cm" : "—", "np.kp", "h"], ["Weight", d.w != null ? d.w + " kg" : "—", "np.kp", "w"], ["Room (optional)", d.room || "—", "np.kb", "room"], ["Bed (optional)", d.bed || "—", "np.kb", "bed"]];
    rows.forEach(function (r, i) { s += valBtn(x0, y0 + 30 + i * 62, 260, r[0], r[1], r[2], r[3]); });
    var b = d.h && d.w ? 0.007184 * Math.pow(d.h, 0.725) * Math.pow(d.w, 0.425) : null;
    s += txt(x0, y0 + 500, "BSA (DuBois): " + (b ? b.toFixed(2) + " m²" : "--"), { s: 16 });
    var ok = d.age != null && d.h != null && d.w != null && d.sex;
    s += btn(x0, CY1 - 72, 160, 52, "Skip", "np.skip", null, "blue", { s: 16 }) + btn(CX1 - 200, CY1 - 72, 160, 52, "Next", "np.next", null, ok ? "green" : "dis", { s: 17 });
    s += txt(x0 + 180, CY1 - 40, "Skip: chỉ theo dõi được áp lực, PR, StO2, ΔctHb.", { s: 12, c: DIM });
    return s;
  };
  Object.assign(A, {
    "np.kb": function (g) { S.pop = { k: "kbd", title: g === "id" ? "Patient ID" : g === "room" ? "Room" : "Bed", str: S.screen.d[g] || "", key: g, cb: "np" }; },
    "np.kp": function (g) { var o = { age: ["Age", "yr", 2, 120], h: ["Height", "cm", 30, 250], w: ["Weight", "kg", 1, 400] }[g]; openKP({ title: o[0], unit: o[1], min: o[2], max: o[3], dp: 0, cb: "np", key: g, str: "" }); },
    "np.sex": function () { var d = S.screen.d; d.sex = d.sex === "Male" ? "Female" : "Male"; },
    "np.skip": function () { S.patient = { id: "Unknown ID", age: 65, sex: "Male", h: 170, w: 70 }; S.skipDemo = true; S.screen = { k: "mode" }; logEv("New patient (demographics skipped)"); },
    "np.next": function () { var d = S.screen.d; S.patient = { id: d.id || "Unknown ID", age: d.age, sex: d.sex, h: d.h, w: d.w, room: d.room, bed: d.bed }; S.screen = { k: "mode" }; logEv("New patient: " + S.patient.id); }
  });
  KPCB.np = function (v, k) { S.screen.d[k.key] = Math.round(v); };
  // bàn phím chữ
  EXT.pops.kbd = function (p) {
    var x0 = 110, y0 = 260, w = 880, s = '<rect x="' + NAV + '" y="0" width="' + (W - NAV) + '" height="' + H + '" fill="#000" opacity="0.45"/>' + panel(x0, y0, w, 440, { fill: "#3a3c41", rx: 10 });
    s += txt(x0 + 20, y0 + 32, p.title, { s: 16, w: 700 }) + '<rect x="' + (x0 + 20) + '" y="' + (y0 + 44) + '" width="' + (w - 40) + '" height="46" rx="4" fill="#26282c" stroke="#77797f"/>' + txt(x0 + 32, y0 + 75, p.str + "▏", { s: 20 });
    ["1234567890", "QWERTYUIOP", "ASDFGHJKL-", "ZXCVBNM_./"].forEach(function (r, i) { for (var j = 0; j < r.length; j++) s += btn(x0 + 20 + j * 84, y0 + 104 + i * 58, 78, 50, r[j], "kbd.k", r[j], "gray", { s: 18 }); });
    s += btn(x0 + 20, y0 + 340, 330, 50, "space", "kbd.k", " ", "gray", { s: 15 }) + btn(x0 + 360, y0 + 340, 120, 50, "⌫", "kbd.bs", null, "gray", { s: 18 });
    s += iconBtn(x0 + w - 110, y0 + 366, "cancel", "pop.close") + iconBtn(x0 + w - 50, y0 + 366, "enter", "kbd.ok");
    return s;
  };
  Object.assign(A, {
    "kbd.k": function (g) { if (S.pop.str.length < 40) S.pop.str += g; },
    "kbd.bs": function () { S.pop.str = S.pop.str.slice(0, -1); },
    "kbd.ok": function () { var p = S.pop; S.pop = null; if (p.cb === "np") S.screen.d[p.key] = p.str; }
  });
  // tắt / bật máy
  EXT.cover = function () {
    if (S.power === "off") return '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#030303" data-a="noop"/>';
    if (S.power === "boot") { var f = clamp((Date.now() - S.bootT) / 3000, 0, 1); return '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#0d1a2b" data-a="noop"/>' + txt(W / 2, 340, "HemoSphere", { s: 44, a: "middle", w: 300 }) + txt(W / 2, 384, "advanced monitor · simulation", { s: 18, a: "middle", c: DIM }) + '<rect x="362" y="420" width="300" height="8" fill="#26384f"/><rect x="362" y="420" width="' + (300 * f) + '" height="8" fill="#29a8ff"/>'; }
    return "";
  };
  EXT.screens.startup = function () {
    var s = '<rect x="' + CX0 + '" y="' + CY0 + '" width="' + (CX1 - CX0) + '" height="' + (CY1 - CY0) + '" fill="#26282c"/>', p = S.patient;
    s += txt((CX0 + CX1) / 2, CY0 + 60, "New or Continuing Patient", { s: 22, a: "middle", w: 700 });
    s += btn(CX0 + 80, CY0 + 140, 250, 140, "New Patient", "pt.newboot", null, "gray", { s: 20 });
    s += btn(CX1 - 330, CY0 + 140, 250, 140, "Continue\nSame Patient", "su.cont", null, "gray", { s: 20 });
    s += txt(CX1 - 205, CY0 + 310, "ID " + p.id + " · " + p.age + " yr · " + p.sex, { s: 13, a: "middle", c: DIM }) + txt(CX1 - 205, CY0 + 330, p.h + " cm · " + p.w + " kg", { s: 13, a: "middle", c: DIM });
    s += txt((CX0 + CX1) / 2, CY0 + 420, "Dữ liệu bệnh nhân cũ quá 12 giờ thì chỉ còn lựa chọn New Patient.", { s: 13, a: "middle", c: DIM });
    return s;
  };
  Object.assign(A, {
    "noop": function () { },
    "pt.newboot": function () { startNewPatient(); },
    "su.cont": function () { S.screen = null; logEv("Continue same patient"); }
  });
  E.power = function (on) {
    if (!on) { S.power = "off"; S.screen = null; S.pop = null; S.kp = null; E.render(); return; }
    S.power = "boot"; S.bootT = Date.now(); S.demo = false; E.render();
    var iv = setInterval(E.render, 300);
    setTimeout(function () { clearInterval(iv); S.power = "on"; S.screen = { k: "startup" }; E.render(); if (E.hooks.action) E.hooks.action("power.on"); }, 3000);
  };

  /* ======================= AFM ======================= */
  var navGdt = A["nav.gdt"];
  A["nav.gdt"] = function () {
    if (S.gdt) return navGdt();
    if (S.afm.on) { if (S.view !== "trend") { S.view = "trend"; S.afm.min = false; } else S.afm.min = !S.afm.min; S.screen = null; return; }
    S.pop = { k: "gdtchoice" };
  };
  EXT.pops.gdtchoice = function () {
    var b = X.popBox("GDT Tracking / AFM", 560, 260), s = b.s, can = S.mode === "mini";
    s += btn(b.x + 40, b.y + 70, 220, 120, "GDT Tracking", "gdt.choose", null, "gray", { s: 17 }) + btn(b.x + 300, b.y + 70, 220, 120, "Assisted Fluid\nManagement", can ? "afm.setup" : null, null, can ? "gray" : "dis", { s: 17 });
    if (!can) s += txt(b.x + 410, b.y + 214, "AFM cần cảm biến Acumen IQ (Minimally-Invasive)", { s: 11, a: "middle", c: YEL });
    s += iconBtn(b.x + 536, b.y + 24, "cancel", "pop.close", null, 16);
    return s;
  };
  A["gdt.choose"] = function () { S.pop = null; navGdt(); };
  A["afm.setup"] = function () { S.pop = null; S.screen = { k: "afmset" }; };
  EXT.screens.afmset = function () {
    var a = S.afm, st = a.set, s = '<rect x="' + CX0 + '" y="' + CY0 + '" width="' + (CX1 - CX0) + '" height="' + (CY1 - CY0) + '" fill="#26282c"/>', x0 = CX0 + 40, y0 = CY0 + 40;
    s += txt((CX0 + CX1) / 2, y0, "Assisted Fluid Management Settings", { s: 20, a: "middle", w: 700 }) + iconBtn(CX0 + 36, CY0 + 30, "return", "home.close");
    s += txt(x0, y0 + 70, "Surgery Mode", { s: 16, w: 700 }) + btn(x0 + 260, y0 + 46, 180, 40, "Open", "afm.set", "surgery|Open", st.surgery === "Open" ? "sel" : "blue", { s: 14 }) + btn(x0 + 450, y0 + 46, 200, 40, "Laparoscopic/Prone", "afm.set", "surgery|Laparoscopic/Prone", st.surgery !== "Open" ? "sel" : "blue", { s: 13 });
    s += txt(x0, y0 + 136, "Fluid Strategy", { s: 16, w: 700 }); [10, 15, 20].forEach(function (v, i) { s += btn(x0 + 260 + i * 130, y0 + 112, 120, 40, v + "%", "afm.set", "strat|" + v, st.strat === v ? "sel" : "blue", { s: 15 }); });
    s += txt(x0 + 260, y0 + 172, "10% tự do hơn · 15% mặc định · 20% hạn chế dịch (thay đổi SV với 500 mL)", { s: 12, c: DIM });
    s += txt(x0, y0 + 222, "Fluid Tracking", { s: 16, w: 700 }) + btn(x0 + 260, y0 + 198, 180, 40, "Manual", "afm.set", "track|Manual", st.track === "Manual" ? "sel" : "blue", { s: 14 }) + btn(x0 + 450, y0 + 198, 200, 40, "Fluid Meter", "afm.set", "track|Fluid Meter", st.track !== "Manual" ? "sel" : "blue", { s: 14 });
    s += txt(x0, y0 + 290, "Max Case Vol.", { s: 16, w: 700 }) + btn(x0 + 260, y0 + 264, 200, 44, st.max ? st.max + " mL" : "— mL", "afm.max", null, "gray", { s: 16 });
    s += txt(x0, y0 + 350, "SVV cần chính xác: bệnh nhân thở máy, Vt ≥ 8 mL/kg. Gợi ý dịch dựa vào SV/CO, không dựa vào MAP.", { s: 12, c: DIM });
    if (a.on) s += btn(x0, CY1 - 72, 200, 52, "End AFM Session", "afm.end", null, "red", { s: 15 }) + btn(CX1 - 220, CY1 - 72, 180, 52, "Save", "afm.save", null, "green", { s: 16 });
    else s += btn(CX1 - 220, CY1 - 72, 180, 52, "Start AFM", st.max ? "afm.start" : null, null, st.max ? "green" : "dis", { s: 17 }) + (st.max ? "" : txt(CX1 - 240, CY1 - 84, "Nhập Max Case Vol. để bắt đầu", { s: 12, a: "end", c: YEL }));
    return s;
  };
  function afmIcon(cx, cy, r, state) {
    state = state || S.afm.state;
    var s = '<path d="M' + cx + " " + (cy - r * 1.3) + " q" + (-r) + " " + r * 1.2 + " " + (-r) + " " + r * 1.7 + " a" + r + " " + r + " 0 0 0 " + 2 * r + " 0 q0 " + (-r * 0.5) + " " + (-r) + " " + (-r * 1.7) + ' Z" fill="#1e78ff"/>';
    if (state === "sug") s += '<path d="M' + (cx - r * 0.5) + " " + (cy + r * 0.4) + " l" + r * 0.35 + " " + r * 0.35 + " l" + r * 0.6 + " " + (-r * 0.8) + '" stroke="#fff" stroke-width="2" fill="none"/>';
    else if (state === "test") s += txt(cx, cy + r * 0.8, "?", { s: r * 1.4, a: "middle", w: 700 });
    else if (state === "notsug") s += '<path d="M' + (cx - r * 1.2) + " " + (cy - r * 1.2) + " L" + (cx + r * 1.2) + " " + (cy + r * 1.4) + '" stroke="#e2343f" stroke-width="2.5"/>';
    else if (state === "analyzing") s += txt(cx, cy + r * 0.7, "…", { s: r * 1.4, a: "middle", w: 700 });
    else if (state === "paused" || state === "declined") s += '<rect x="' + (cx - r * 0.45) + '" y="' + (cy - r * 0.2) + '" width="' + r * 0.3 + '" height="' + r * 0.9 + '" fill="#fff"/><rect x="' + (cx + r * 0.15) + '" y="' + (cy - r * 0.2) + '" width="' + r * 0.3 + '" height="' + r * 0.9 + '" fill="#fff"/>';
    return s;
  }
  EXT.navIcon = function (k, cx, cy) {
    if (k === "gdt" && S.afm && S.afm.on && (S.afm.min || S.view !== "trend")) return afmIcon(cx, cy - 4, 14) + (S.afm.state === "analyzing" ? txt(cx, cy + 30, mmss(S.afm.analyzeUntil - M.t), { s: 11, a: "middle", w: 700 }) : "");
    return null;
  };
  var AFMMSG = { notsug: "Fluid Not Suggested", sug: "Fluid Bolus Suggested", test: "Test Bolus Suggested", bolus: "Bolus in Progress...", analyzing: "Bolus Complete; Analyzing Hemodynamic Response...", paused: "AFM Paused", declined: "AFM Suggestions Suspended", done: "Bolus Complete" };
  (EXT.overlay = EXT.overlay || []).push(function (v) {
    var a = S.afm; if (!a.on || a.min || v !== "trend") return "";
    var x0 = CX0 + 2, y0 = 650, w = CX1 - CX0 - 4, h = 100, s = "";
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" rx="6" fill="#2b2d31" stroke="#6b6f75"/>';
    s += afmIcon(x0 + 26, y0 + 24, 11) + txt(x0 + 46, y0 + 28, AFMMSG[a.state] || "", { s: 14, w: 700, c: a.state === "sug" || a.state === "test" ? "#7fc4ff" : WHITE });
    if (a.state === "bolus") s += txt(x0 + 300, y0 + 28, "(" + mmss(M.t - a.bolus.t0) + ")", { s: 13, c: DIM });
    if (a.state === "analyzing") s += txt(x0 + 420, y0 + 28, mmss(a.analyzeUntil - M.t), { s: 13, c: DIM });
    s += txt(x0 + 360, y0 + 62, "Tracked Case Vol.", { s: 12, c: DIM }) + txt(x0 + 500, y0 + 64, Math.round(a.total) + " mL", { s: 18, w: 700 }) + txt(x0 + 360, y0 + 88, "Max Case Vol.", { s: 12, c: DIM }) + txt(x0 + 500, y0 + 90, a.set.max + " mL", { s: 16 });
    s += '<rect x="' + (x0 + 580) + '" y="' + (y0 + 44) + '" width="100" height="48" rx="4" fill="#3a3c41"/>' + txt(x0 + 630, y0 + 62, "Surgery Mode", { s: 10, a: "middle", c: DIM }) + txt(x0 + 630, y0 + 82, "(" + (a.set.surgery === "Open" ? "Open" : "Lap/Prone") + ")", { s: 11, a: "middle" });
    s += '<rect x="' + (x0 + 580) + '" y="' + (y0 + 4) + '" width="100" height="36" rx="4" fill="#3a3c41"/>' + txt(x0 + 630, y0 + 20, "Fluid Strategy", { s: 10, a: "middle", c: DIM }) + txt(x0 + 630, y0 + 35, "(" + a.set.strat + "%)", { s: 11, a: "middle" });
    s += '<g data-a="afm.setup" class="hb"><circle cx="' + (x0 + w - 24) + '" cy="' + (y0 + 72) + '" r="13" fill="none" stroke="#ddd" stroke-width="3" stroke-dasharray="4 3"/></g>';
    s += '<g data-a="afm.min" class="hb"><rect x="' + (x0 + w - 40) + '" y="' + (y0 + 8) + '" width="30" height="30" fill="transparent"/><path d="M' + (x0 + w - 34) + " " + (y0 + 14) + " l14 14 m0 -10 v10 h-10" + '" stroke="#ddd" stroke-width="2.4" fill="none"/></g>';
    var bx = x0 + 20, by = y0 + 46;
    if (a.state === "sug" || a.state === "test") s += btn(bx, by, 140, 46, "Accept", "afm.accept", null, "green", { s: 15 }) + btn(bx + 150, by, 140, 46, "Decline", "afm.decline", null, "red", { s: 15 });
    else if (a.state === "bolus") { s += btn(bx, by, 160, 46, "Stop Bolus", "afm.stop", null, "red", { s: 15 }); if (a.set.track !== "Manual") s += txt(bx + 180, by + 30, Math.round(a.bolus.vol) + " / " + a.bolus.target + " mL", { s: 15, c: a.bolus.vol >= a.bolus.target ? GREEN : WHITE }); }
    else if (a.state !== "analyzing" && a.state !== "paused") s += btn(bx, by, 160, 46, "User Bolus", "afm.user", null, "blue", { s: 15 });
    if (a.last) s += txt(x0 + 360, y0 + 28, "Last bolus " + a.last.vol + " mL: ΔSV " + (a.last.d >= 0 ? "+" : "") + a.last.d.toFixed(0) + "%", { s: 12, c: DIM });
    return s;
  });
  function afmPredict() {
    var a = S.afm, svv = val("SVV"), thr = a.set.surgery === "Open" ? 9 : 12;
    if (svv == null) return "notsug";
    var hist = a.hist.filter(function (h) { return h.analyzed; });
    if (!hist.length) return svv > thr ? "test" : "notsug";
    var pred = hist.reduce(function (s, h) { return s + h.d * 500 / h.vol * (svv / Math.max(4, h.svv)); }, 0) / hist.length;
    return pred > a.set.strat ? "sug" : "notsug";
  }
  function afmTick() {
    var a = S.afm; if (!a.on) return;
    if (a.state === "bolus" && a.set.track !== "Manual") { a.bolus.vol = Math.min(a.bolus.target * 1.2, (M.t - a.bolus.t0) / 60 * 100); }
    if (a.state === "analyzing" && M.t >= a.analyzeUntil) {
      var b = a.bolus, after = avgSV(M.t - 120, M.t), d = (after - b.sv0) / b.sv0 * 100;
      a.last = { vol: b.vol, d: d }; a.hist.push({ vol: b.vol, d: d, svv: b.svv, analyzed: true }); logEv("AFM bolus analyzed: ΔSV " + (d >= 0 ? "+" : "") + d.toFixed(0) + "%"); a.state = "notsug";
    }
    if (a.state === "declined" && M.t >= a.quiet) a.state = "notsug";
    if (a.total >= a.set.max - 500 && (a.state === "notsug" || a.state === "sug" || a.state === "test")) { a.state = "paused"; if (!S.pop) S.pop = { k: "afmmax" }; }
    if (a.state === "notsug" || a.state === "sug" || a.state === "test") { var ns = afmPredict(); if (ns !== a.state && (ns === "sug" || ns === "test")) logEv("AFM: " + AFMMSG[ns]); a.state = ns; }
  }
  function avgSV(t0, t1) { var arr = M.hist.filter(function (h) { return h.t > t0 && h.t <= t1 && h.v.SV != null; }); return arr.length ? arr.reduce(function (s, h) { return s + h.v.SV; }, 0) / arr.length : val("SV") || 70; }
  Object.assign(A, {
    "afm.set": function (g) { var q = g.split("|"); S.afm.set[q[0]] = q[0] === "strat" ? +q[1] : q[1]; },
    "afm.max": function () { openKP({ title: "Max Case Vol.", unit: "mL", min: 100, max: 20000, dp: 0, cb: "afmmax", str: "" }); },
    "afm.start": function () { if (S.gdt) { S.gdt = null; logEv("GDT session ended (AFM started)"); } S.afm.on = true; S.afm.state = "notsug"; S.afm.min = false; S.screen = null; S.view = "trend"; logEv("AFM session started (" + S.afm.set.surgery + ", " + S.afm.set.strat + "%)"); },
    "afm.save": function () { S.screen = null; if (S.afm.state === "paused" && S.afm.total < S.afm.set.max - 500) S.afm.state = "notsug"; },
    "afm.end": function () { S.afm.on = false; S.screen = null; logEv("AFM session ended · total " + Math.round(S.afm.total) + " mL"); },
    "afm.min": function () { S.afm.min = true; },
    "afm.show": function () { S.view = "trend"; S.afm.min = false; S.screen = null; },
    "afm.decline": function () { S.afm.state = "declined"; S.afm.quiet = M.t + 300; logEv("AFM suggestion declined (5 min)"); },
    "afm.accept": function () { S.pop = { k: "afmbolus", type: "Crystalloid", target: 250 }; },
    "afm.user": function () { S.pop = { k: "afmbolus", type: "Crystalloid", target: 250, user: true }; },
    "afmb.type": function (g) { S.pop.type = g; },
    "afmb.vol": function (g) { S.pop.target = +g; },
    "afmb.start": function () { var p = S.pop; S.pop = null; S.afm.bolus = { t0: M.t, type: p.type, target: p.target, vol: 0, sv0: avgSV(M.t - 120, M.t), svv: val("SVV") || 10, user: !!p.user }; S.afm.state = "bolus"; logEv("AFM bolus started: " + p.type + " " + p.target + " mL"); },
    "afm.stop": function () {
      var b = S.afm.bolus; b.dur = Math.max(20, M.t - b.t0);
      if (S.afm.set.track === "Manual") openKP({ title: "Bolus Volume", unit: "mL", min: 1, max: 2000, dp: 0, cb: "afmvol", str: String(b.target) });
      else KPCB.afmvol(Math.round(b.vol || b.target));
    },
    "afma.yes": function () { var a = S.afm, b = a.bolus; S.pop = null; a.state = "analyzing"; a.analyzeUntil = M.t + 300; },
    "afma.no": function () { S.pop = null; S.afm.state = "notsug"; logEv("AFM bolus excluded from analysis"); },
    "afmmax.end": function () { S.pop = null; A["afm.end"](); },
    "afmmax.edit": function () { S.pop = null; S.screen = { k: "afmset" }; }
  });
  KPCB.afmmax = function (v) { var a = S.afm; if (a.on && v <= a.total) { msg("Max Case Vol.", ["Giá trị mới phải lớn hơn tổng thể tích đã theo dõi (" + Math.round(a.total) + " mL)."]); return; } a.set.max = Math.round(v); };
  KPCB.afmvol = function (v) {
    var a = S.afm, b = a.bolus; b.vol = v; a.total += v;
    X.applyIntervention("fluids", b.type, String(v)); S.events.unshift({ tt: M.t, t2: "AFM bolus " + b.type + " – " + v + " mL", k: "interv", col: "#2a7fff" });
    var rate = v / (b.dur / 3600) / 1000, okA = v >= 100 && v <= 500 && rate >= 1 && rate <= 10;
    S.pop = { k: "afmana", ok: okA, rate: rate };
  };
  EXT.pops.afmbolus = function (p) {
    var b = X.popBox(p.user ? "User Bolus" : (S.afm.state === "test" ? "Test Bolus Suggested" : "Fluid Bolus Suggested"), 600, 330), s = b.s;
    s += txt(b.x + 30, b.y + 80, "Fluid Type", { s: 15, w: 700 }); ["Crystalloid", "Colloid", "Blood"].forEach(function (t, i) { s += btn(b.x + 180 + i * 130, b.y + 56, 122, 40, t, "afmb.type", t, p.type === t ? "sel" : "blue", { s: 14 }); });
    s += txt(b.x + 30, b.y + 140, "Target Bolus Vol.", { s: 15, w: 700 }); [100, 250, 500].forEach(function (v, i) { s += btn(b.x + 180 + i * 130, b.y + 116, 122, 40, v + " mL", "afmb.vol", v, p.target === v ? "sel" : "blue", { s: 14 }); });
    s += txt(b.x + 30, b.y + 196, "Để AFM phân tích: 100–500 mL, tốc độ 1–10 L/giờ. Đánh giá huyết động trước khi truyền.", { s: 12, c: DIM });
    s += txt(b.x + 30, b.y + 216, S.afm.set.track === "Manual" ? "Manual: bấm Start rồi Stop Bolus khi truyền xong, nhập thể tích." : "Fluid Meter: mở đường truyền, máy tự đếm thể tích (mô phỏng 100 mL/phút).", { s: 12, c: DIM });
    s += btn(b.x + 300, b.y + 256, 130, 50, "Start", "afmb.start", null, "green", { s: 16 }) + btn(b.x + 440, b.y + 256, 130, 50, "Cancel", "pop.close", null, "blue", { s: 15 });
    return s;
  };
  EXT.pops.afmana = function (p) {
    var b = X.popBox("Bolus Complete", 560, 250), s = b.s, bo = S.afm.bolus;
    s += txt(b.x + 280, b.y + 80, bo.type + " " + bo.vol + " mL · " + p.rate.toFixed(1) + " L/h", { s: 16, a: "middle" });
    s += txt(b.x + 280, b.y + 112, p.ok ? "Analyze this bolus?" : "Analysis not available (volume/rate out of range)", { s: 15, a: "middle", c: p.ok ? WHITE : YEL });
    s += btn(b.x + 120, b.y + 160, 140, 52, "YES", p.ok ? "afma.yes" : null, null, p.ok ? "green" : "dis", { s: 17 }) + btn(b.x + 300, b.y + 160, 140, 52, "NO", "afma.no", null, "red", { s: 17 });
    return s;
  };
  EXT.pops.afmmax = function () {
    var a = S.afm, b = X.popBox("AFM Paused", 600, 240), s = b.s;
    s += txt(b.x + 300, b.y + 84, a.total >= a.set.max ? "Total Tracked Volume has exceeded the set Maximum Case Volume" : "Total Tracked Volume is approaching the set Maximum Case Volume", { s: 14, a: "middle" });
    s += txt(b.x + 300, b.y + 112, Math.round(a.total) + " / " + a.set.max + " mL · đánh giá lại nhu cầu dịch", { s: 14, a: "middle", c: YEL });
    s += btn(b.x + 60, b.y + 160, 220, 50, "Edit Max Case Vol.", "afmmax.edit", null, "gray", { s: 14 }) + btn(b.x + 320, b.y + 160, 220, 50, "End AFM Session", "afmmax.end", null, "red", { s: 14 });
    return s;
  };

  /* ======================= đổi chế độ: loại oxy, cuff ======================= */
  var modeOk = A["mode.ok"];
  A["mode.ok"] = function (g) {
    modeOk(g);
    var nt = g === "inv" ? "SvO2" : "ScvO2", old = S.ox.type;
    if (old !== nt) { S.ox.type = nt; [S.keys, S.gauges].forEach(function (arr) { for (var i = 0; i < arr.length; i++) if (arr[i] === old) arr[i] = nt; }); }
    S.cs.relAt = null; S.cs.relUntil = 0; S.cs.swAt = null; S.cs.notified = false; S.physSub = "tissue";
    if (S.afm.on && g !== "mini") { S.afm.on = false; logEv("AFM session ended (monitoring mode changed)"); }
  };

  /* ======================= Cổng 2: CVP / PAP ======================= */
  A["zero.p2"] = function () { var z = S.zero, opts = S.mode === "inv" ? [null, "CVP", "PAP"] : [null, "CVP"]; z.p2 = opts[(opts.indexOf(z.p2) + 1) % opts.length]; z.at2 = null; logEv(z.p2 ? "Port 2: " + z.p2 + " transducer" : "Port 2: none"); };

  /* ======================= tiện ích cho trang ======================= */
  E.setDevice = function (k, on) {
    if (k === "ox") { S.oxConn = on; if (on) { S.ox.cal = "none"; logEv("Oximetry cable connected – calibration required"); } else logEv("Oximetry cable disconnected"); }
    if (k === "fore") { S.fore.on = on; logEv(on ? "ForeSight oximeter cable connected" : "ForeSight oximeter cable disconnected"); }
    if (k === "ecg") { S.ecg = on; logEv(on ? "ECG input connected" : "ECG input disconnected"); }
    E.render();
  };
})();
