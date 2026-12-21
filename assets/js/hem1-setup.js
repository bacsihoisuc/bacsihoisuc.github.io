/* Bác sĩ Hồi sức — HEM1: bàn lắp đặt kéo-thả (module, cáp, cảm biến) theo chương 3, 4, 9, 11, 13, 14 HDSD v7.7.
   Kéo linh kiện từ khay vào cổng/khe (hoặc chạm chọn rồi chạm cổng). Lắp xong có thể áp cấu hình lên màn hình mô phỏng.
   Mô phỏng đào tạo, không phải phần mềm của hãng. */
(function () {
  "use strict";
  var stage = document.getElementById("setup-stage"), tray = document.getElementById("setup-tray"), side = document.getElementById("setup-side");
  if (!stage || !tray || !side) return;

  /* ---------- linh kiện ---------- */
  // fits: loại cổng nhận được; max: số lượng tối đa; kids: cổng con sinh ra khi lắp; col: màu cáp/thẻ
  var PARTS = {
    sgm: { g: "mod", name: "Module Swan-Ganz", short: "Swan-Ganz", code: "HEMSGM10", fits: ["slot"], max: 1, col: "#2f6690",
      kids: [{ s: "cco", t: "sgport", l: "Cổng cáp CCO" }], desc: "Đo CO liên tục (CCO), iCO, EDV/RVEF, SvO2 kết hợp. Cắm vào khe module 1 hoặc 2, nghe tiếng click." },
    tom: { g: "mod", name: "Module công nghệ (Technology)", short: "Technology", code: "HEMTOM10", fits: ["slot"], max: 1, col: "#3c4a55",
      kids: [{ s: "A", t: "tomport", l: "Cổng A" }, { s: "B", t: "tomport", l: "Cổng B" }], desc: "Có 2 cổng A, B cho cáp oxy mô ForeSight hoặc cáp Acumen AFM. Cắm vào khe module 1 hoặc 2." },
    csm: { g: "mod", name: "Module ClearSight", short: "ClearSight", code: "HEMCSM10", fits: ["ltech"], max: 1, col: "#5c6b78",
      kids: [{ s: "pc", t: "csport", l: "Pressure controller" }], desc: "Đo huyết áp và CO không xâm lấn qua bao ngón. Chỉ cắm vào khe lớn L-Tech." },
    psc: { g: "cab", name: "Cáp áp lực", short: "Cáp áp lực", code: "HEMPSC100", fits: ["cport"], max: 2, col: "#c0392b",
      kids: [{ s: "sen", t: "psc.sen", l: "Cảm biến" }], desc: "Cắm vào cổng cáp 1 hoặc 2 ở mặt trái. Đầu kia nối cảm biến FloTrac, Acumen IQ hoặc transducer TruWave đã mồi dịch." },
    oxc: { g: "cab", name: "Cáp oxy máu tĩnh mạch", short: "Cáp oxy", code: "HEMOXSC100", fits: ["cport"], max: 1, col: "#8e44ad",
      kids: [{ s: "cath", t: "oxc.cath", l: "Đầu nối quang" }], desc: "Cắm vào cổng cáp ở mặt trái. Đầu nối quang của catheter cắm vào, mặt chữ TOP hướng lên." },
    cco: { g: "cab", name: "Cáp CCO bệnh nhân", short: "Cáp CCO", code: "70CC2", fits: ["sgport"], max: 1, col: "#2f6690",
      kids: [{ s: "cath", t: "cco.cath", l: "Catheter" }, { s: "inj", t: "cco.inj", l: "Đầu dò dịch" }], desc: "Nối module Swan-Ganz với catheter (thermistor + sợi nhiệt). Có thêm đầu cắm đầu dò nhiệt độ dịch bơm cho iCO." },
    fsoc: { g: "cab", name: "Cáp oxy mô ForeSight", short: "Cáp ForeSight", code: "HEMFSM10", fits: ["tomport"], max: 2, col: "#27ae60",
      kids: [{ s: "1", t: "fsoc.ch", l: "Kênh 1" }, { s: "2", t: "fsoc.ch", l: "Kênh 2" }], desc: "Cắm vào cổng A hoặc B của module công nghệ (đúng chiều). Mỗi cáp nhận 2 cảm biến." },
    afmc: { g: "cab", name: "Cáp Acumen AFM", short: "Cáp AFM", code: "AAFMC", fits: ["tomport"], max: 1, col: "#1e78ff",
      kids: [{ s: "fm", t: "afm.fm", l: "Fluid meter" }], desc: "Cắm vào module công nghệ, đầu kia nối Acumen IQ fluid meter để AFM tự đếm thể tích dịch." },
    pc: { g: "cab", name: "Bộ điều khiển áp lực (pressure controller)", short: "Pressure controller", code: "PC2", fits: ["csport"], max: 1, col: "#5c6b78",
      kids: [{ s: "c1", t: "pc.cuff", l: "Bao 1" }, { s: "c2", t: "pc.cuff", l: "Bao 2" }, { s: "hrs", t: "pc.hrs", l: "HRS" }], desc: "Nối vào module ClearSight, đeo ở cổ tay bệnh nhân (nên tay không thuận). Nhận 1–2 bao ngón và HRS." },
    ecgc: { g: "cab", name: "Cáp ECG interface", short: "Cáp ECG", code: "", fits: ["ecg"], max: 1, col: "#16a085",
      kids: [{ s: "mon", t: "mon", l: "Monitor" }], desc: "Jack 1/4 inch cắm cổng ECG input mặt sau; đầu kia nối cổng ECG out của monitor đầu giường. Cần cho EDV, RVEF." },
    anc: { g: "cab", name: "Cáp analog input", short: "Cáp analog", code: "", fits: ["an"], max: 2, col: "#7f8c8d",
      kids: [{ s: "mon", t: "mon", l: "Monitor" }], desc: "Nhận MAP hoặc CVP từ monitor đầu giường qua cổng analog 1 hoặc 2 (mặt sau). Cài trong Advanced Setup → Analog Input." },
    poc: { g: "cab", name: "Cáp Pressure-Out", short: "Pressure-Out", code: "HEMDPT1000", fits: ["pout"], max: 1, col: "#d35400",
      kids: [{ s: "mon", t: "mon", l: "Monitor" }], desc: "Xuất sóng áp lực sang monitor đầu giường (ART đỏ, CVP xanh, PAP vàng). Cổng Pressure output mặt sau, vặn 2 vít." },
    pwr: { g: "cab", name: "Dây nguồn", short: "Dây nguồn", code: "", fits: ["power"], max: 1, col: "#333",
      kids: [], desc: "Cắm vào ổ nguồn mặt sau, đảm bảo phích cắm chặt. Không có nguồn ngoài máy chạy pin." },
    flotrac: { g: "sen", name: "Cảm biến FloTrac", short: "FloTrac", code: "MHD8", fits: ["psc.sen"], max: 2, col: "#c0392b", desc: "Đo CO, SV, SVV… từ sóng động mạch. Không có HPI." },
    aiq: { g: "sen", name: "Cảm biến Acumen IQ", short: "Acumen IQ", code: "AIQS8", fits: ["psc.sen"], max: 1, col: "#a93226", desc: "Như FloTrac, thêm HPI, dP/dt, Eadyn và dùng được AFM." },
    truwave: { g: "sen", name: "Transducer TruWave", short: "TruWave", code: "PX600F", fits: ["psc.sen"], max: 2, col: "#d4ac0d", desc: "Đo áp lực đơn thuần: ART, CVP hoặc PAP. PAP + CCOmbo V cho thông số 20 giây." },
    cath: { g: "sen", name: "Catheter Swan-Ganz CCO (thermistor + sợi nhiệt)", short: "Catheter CCO", code: "CCOmbo", fits: ["cco.cath"], max: 1, col: "#2f6690", desc: "Nối đầu thermistor và đầu sợi nhiệt của catheter vào cáp CCO." },
    inj: { g: "sen", name: "Đầu dò nhiệt độ dịch bơm (in-line)", short: "Đầu dò dịch", code: "", fits: ["cco.inj"], max: 1, col: "#5499c7", desc: "Cần cho iCO. Máy tự nhận kiểu in-line hay bath." },
    oxcath: { g: "sen", name: "Catheter có sợi quang (CCOmbo, PediaSat…)", short: "Catheter oxy", code: "", fits: ["oxc.cath"], max: 1, col: "#8e44ad", desc: "Đầu nối quang cắm vào cáp oxy, mặt TOP hướng lên, bấm khóa. Hiệu chuẩn in vitro trước khi đặt hoặc in vivo sau khi đặt." },
    fs: { g: "sen", name: "Cảm biến ForeSight", short: "ForeSight", code: "", fits: ["fsoc.ch"], max: 4, col: "#27ae60", desc: "Dán lên da (trán, cơ…), cắm vào kênh 1 hoặc 2 của cáp ForeSight." },
    fm: { g: "sen", name: "Acumen IQ fluid meter", short: "Fluid meter", code: "", fits: ["afm.fm"], max: 1, col: "#1e78ff", desc: "Lắp trên đường truyền dịch, nối cáp AFM để đếm thể tích bolus." },
    cuff: { g: "sen", name: "Bao ngón (ClearSight / Acumen IQ cuff)", short: "Bao ngón", code: "", fits: ["pc.cuff"], max: 2, col: "#5c6b78", desc: "Chọn cỡ bằng thước đo cỡ ngón, quấn đốt giữa ngón tay. Hai bao thì máy luân phiên." },
    hrs: { g: "sen", name: "Cảm biến tham chiếu tim (HRS)", short: "HRS", code: "", fits: ["pc.hrs"], max: 1, col: "#6c3483", desc: "Đầu tim kẹp ngang trục tĩnh mạch, đầu kia gắn vào bao ngón. Bù chênh độ cao tay – tim." },
    mon: { g: "sen", name: "Monitor đầu giường", short: "Monitor", code: "", fits: ["mon"], max: 9, col: "#34495e", desc: "Monitor bệnh nhân của khoa: nhận sóng áp lực, cấp ECG hoặc tín hiệu analog." }
  };
  var GROUPS = [["mod", "Module"], ["cab", "Cáp"], ["sen", "Cảm biến, catheter, thiết bị ngoài"]];
  var ZTYPE = { slot: "khe module 1 hoặc 2", ltech: "khe L-Tech (khe lớn)", cport: "cổng cáp 1 hoặc 2 (mặt trái, dưới)", sgport: "cổng trên module Swan-Ganz", tomport: "cổng A/B của module công nghệ",
    csport: "cổng trên module ClearSight", ecg: "cổng ECG input (mặt sau)", an: "cổng analog input 1 hoặc 2 (mặt sau)", pout: "cổng Pressure output (mặt sau)", power: "ổ nguồn (mặt sau)",
    "psc.sen": "đầu cáp áp lực", "oxc.cath": "đầu nối quang của cáp oxy", "cco.cath": "đầu catheter của cáp CCO", "cco.inj": "đầu dò dịch của cáp CCO", "fsoc.ch": "kênh 1/2 của cáp ForeSight",
    "afm.fm": "đầu cáp AFM", "pc.cuff": "cổng bao ngón của pressure controller", "pc.hrs": "cổng HRS của pressure controller", mon: "đầu cáp nối monitor đầu giường" };

  /* ---------- cổng cố định trên máy ---------- */
  var BASE = [
    { id: "ltech", t: "ltech", l: "Khe L-Tech" }, { id: "slot1", t: "slot", l: "Khe module 1" }, { id: "slot2", t: "slot", l: "Khe module 2" },
    { id: "cp1", t: "cport", l: "Cổng cáp 1" }, { id: "cp2", t: "cport", l: "Cổng cáp 2" },
    { id: "ecg", t: "ecg", l: "ECG input" }, { id: "an1", t: "an", l: "Analog input 1" }, { id: "an2", t: "an", l: "Analog input 2" },
    { id: "pout", t: "pout", l: "Pressure output" }, { id: "power", t: "power", l: "Nguồn" }
  ];
  var inst = {};      // zoneId -> partId
  var order = [];     // thứ tự lắp (zoneId) để xếp hàng đầu cáp
  var selPart = null, mission = "mini", lastMsg = null;

  function zoneInfo(id) {
    for (var i = 0; i < BASE.length; i++) if (BASE[i].id === id) return BASE[i];
    var k = id.lastIndexOf("."), par = id.slice(0, k), suf = id.slice(k + 1), pp = PARTS[inst[par]];
    if (!pp) return null;
    for (var j = 0; j < pp.kids.length; j++) if (pp.kids[j].s === suf) return { id: id, t: pp.kids[j].t, l: pp.kids[j].l, parent: par };
    return null;
  }
  function count(p) { var n = 0; for (var z in inst) if (inst[z] === p) n++; return n; }
  function zonesOf(p) { var r = []; for (var z in inst) if (inst[z] === p) r.push(z); return r; }
  function kidOf(z, suf) { return inst[z + "." + suf] || null; }
  function allZones() {
    var r = BASE.slice();
    order.forEach(function (z) { var p = PARTS[inst[z]]; if (p) p.kids.forEach(function (k) { r.push({ id: z + "." + k.s, t: k.t, l: k.l, parent: z }); }); });
    return r;
  }

  /* ---------- lắp / tháo ---------- */
  function place(pid, zid) {
    var p = PARTS[pid], z = zoneInfo(zid);
    if (!p || !z) return false;
    if (inst[zid]) { say("bad", "Chỗ này đã có " + PARTS[inst[zid]].short + ". Chạm vào nó để tháo trước."); return false; }
    if (p.fits.indexOf(z.t) < 0) { say("bad", wrongMsg(p, z)); return false; }
    if (count(pid) >= p.max) { say("bad", maxMsg(pid)); return false; }
    inst[zid] = pid; order.push(zid);
    say("ok", "Đã lắp " + p.name + " vào " + z.l + (z.parent ? " (" + PARTS[inst[z.parent]].short + ")" : "") + ". " + tipAfter(pid, zid));
    return true;
  }
  function removeAt(zid) {
    var pid = inst[zid]; if (!pid) return;
    var gone = [];
    Object.keys(inst).forEach(function (z) { if (z === zid || z.indexOf(zid + ".") === 0) { gone.push(PARTS[inst[z]].short); delete inst[z]; } });
    order = order.filter(function (z) { return inst[z]; });
    say("info", "Đã tháo " + gone.join(", ") + ".");
  }
  function wrongMsg(p, z) {
    var special = {
      "csm>slot": "Module ClearSight chỉ lắp vào khe lớn L-Tech phía trên, không vào khe module 1/2.",
      "sgm>ltech": "Khe L-Tech dành cho module ClearSight. Module Swan-Ganz cắm vào khe module 1 hoặc 2.",
      "tom>ltech": "Khe L-Tech dành cho module ClearSight. Module công nghệ cắm vào khe module 1 hoặc 2.",
      "cco>cport": "Cáp CCO không cắm thẳng vào máy: nó nối vào cổng trên module Swan-Ganz.",
      "fsoc>cport": "Cáp ForeSight không cắm vào cổng cáp: nó cắm vào cổng A hoặc B của module công nghệ.",
      "psc>slot": "Cáp áp lực cắm vào cổng cáp 1 hoặc 2 ở mặt trái (dưới các khe module).",
      "oxc>slot": "Cáp oxy cắm vào cổng cáp 1 hoặc 2 ở mặt trái.",
      "aiq>oxc.cath": "Acumen IQ là cảm biến áp lực: nối vào đầu cáp áp lực, không vào cáp oxy.",
      "flotrac>oxc.cath": "FloTrac là cảm biến áp lực: nối vào đầu cáp áp lực.",
      "oxcath>cco.cath": "Đầu nối quang (đo oxy) cắm vào cáp oxy. Cáp CCO chỉ nhận thermistor và sợi nhiệt.",
      "cath>oxc.cath": "Đầu thermistor/sợi nhiệt cắm vào cáp CCO; cáp oxy chỉ nhận đầu nối quang.",
      "hrs>pc.cuff": "HRS cắm vào cổng HRS riêng của pressure controller, không vào cổng bao ngón.",
      "cuff>pc.hrs": "Bao ngón cắm vào cổng Bao 1 hoặc Bao 2; cổng này dành cho HRS.",
      "ecgc>an": "Cáp ECG cắm vào cổng ECG input (jack 1/4 inch), không phải cổng analog."
    }[p.fits.length === 1 ? Object.keys(PARTS).filter(function (k) { return PARTS[k] === p; })[0] + ">" + z.t : ""];
    return special || (p.name + " không lắp vào " + z.l + ". Chỗ đúng: " + p.fits.map(function (t) { return ZTYPE[t]; }).join(", ") + ".");
  }
  function maxMsg(pid) {
    return { sgm: "Mỗi máy chỉ dùng một module Swan-Ganz.", csm: "Chỉ có một khe L-Tech cho module ClearSight.", afmc: "Chỉ dùng một cáp AFM (hai cáp sẽ báo Fault: Second AFM Cable).",
      oxc: "Chỉ dùng một cáp oxy máu tĩnh mạch.", aiq: "Bản mô phỏng dùng một cảm biến Acumen IQ.", cuff: "Pressure controller nhận tối đa 2 bao ngón.", fs: "Tối đa 4 cảm biến ForeSight (2 cáp × 2 kênh).",
      fsoc: "Mỗi module công nghệ nhận tối đa 2 cáp ForeSight.", psc: "Máy có 2 cổng cáp." }[pid] || "Đã đủ số lượng " + PARTS[pid].short + ".";
  }
  function tipAfter(pid, zid) {
    return { sgm: "Bật máy, nhập bệnh nhân, rồi nối cáp CCO vào module.", tom: "Cắm cáp ForeSight hoặc cáp AFM vào cổng A/B (đúng chiều).", csm: "Nối pressure controller vào module.",
      psc: "Nối cảm biến đã mồi dịch vào đầu cáp; đèn quanh nút zero nháy xanh khi nhận cảm biến. Nhớ zero trước khi theo dõi.",
      oxc: "Cắm đầu nối quang của catheter, mặt TOP hướng lên.", cco: "Nối thermistor và sợi nhiệt của catheter; cần iCO thì nối thêm đầu dò nhiệt độ dịch.",
      fsoc: "Đèn trạng thái trên cáp: xanh lá là nhóm cổng A, xanh dương là nhóm cổng B.", pc: "Quấn băng pressure controller quanh cổ tay (nên tay không thuận), rồi nối bao ngón và HRS.",
      hrs: "Kẹp đầu tim ngang trục tĩnh mạch; hiệu chuẩn HRS trước khi đo.", cuff: "Chọn cỡ bằng thước đo, quấn đốt giữa ngón.", oxcath: "Hiệu chuẩn oxy (in vitro trước khi đặt hoặc in vivo).",
      aiq: "Acumen IQ mở được HPI và AFM.", flotrac: "FloTrac không có HPI; muốn HPI dùng Acumen IQ.", inj: "Đã sẵn sàng đo iCO.", pwr: "Bật máy bằng nút nguồn mặt trước.",
      poc: "Zero monitor đầu giường trước khi bật Transmit trên HEM1.", ecgc: "EDV và RVEF cần tín hiệu ECG.", afmc: "Nối Acumen IQ fluid meter vào đầu cáp." }[pid] || "";
  }

  /* ---------- nhiệm vụ ---------- */
  function hasKid(parent, suf, pid) { return zonesOf(parent).some(function (z) { return kidOf(z, suf) === pid; }); }
  function anyKid(parent, suf, pids) { return pids.some(function (p) { return hasKid(parent, suf, p); }); }
  function monOn(cab) { return hasKid(cab, "mon", "mon"); }
  var MISSIONS = {
    mini: { name: "Minimally-Invasive: cảm biến Acumen IQ", mode: "mini", steps: [
      ["Cắm dây nguồn ở mặt sau", "pwr", function () { return count("pwr"); }],
      ["Cắm cáp áp lực vào cổng cáp 1", "psc", function () { return count("psc"); }],
      ["Nối cảm biến Acumen IQ vào đầu cáp áp lực", "aiq", function () { return hasKid("psc", "sen", "aiq"); }],
      ["Tùy chọn: cáp Pressure-Out nối monitor đầu giường", "poc", function () { return monOn("poc"); }, true]
    ] },
    inv: { name: "Invasive: Swan-Ganz CCO, SvO2, iCO, EDV", mode: "inv", steps: [
      ["Cắm dây nguồn", "pwr", function () { return count("pwr"); }],
      ["Lắp module Swan-Ganz vào khe module", "sgm", function () { return count("sgm"); }],
      ["Nối cáp CCO bệnh nhân vào module", "cco", function () { return count("cco"); }],
      ["Nối catheter (thermistor + sợi nhiệt) vào cáp CCO", "cath", function () { return hasKid("cco", "cath", "cath"); }],
      ["Nối đầu dò nhiệt độ dịch bơm (cho iCO)", "inj", function () { return hasKid("cco", "inj", "inj"); }],
      ["Cắm cáp oxy vào cổng cáp", "oxc", function () { return count("oxc"); }],
      ["Cắm đầu nối quang của catheter vào cáp oxy", "oxcath", function () { return hasKid("oxc", "cath", "oxcath"); }],
      ["Cáp ECG: cổng ECG input → monitor đầu giường (cho EDV/RVEF)", "ecgc", function () { return monOn("ecgc"); }],
      ["Tùy chọn: cáp áp lực + TruWave đo PAP (thông số 20 giây)", "truwave", function () { return hasKid("psc", "sen", "truwave"); }, true]
    ] },
    noninv: { name: "Non-Invasive: ClearSight", mode: "noninv", steps: [
      ["Cắm dây nguồn", "pwr", function () { return count("pwr"); }],
      ["Lắp module ClearSight vào khe L-Tech", "csm", function () { return count("csm"); }],
      ["Nối pressure controller vào module", "pc", function () { return count("pc"); }],
      ["Nối bao ngón vào pressure controller", "cuff", function () { return count("cuff"); }],
      ["Nối HRS vào pressure controller", "hrs", function () { return count("hrs"); }]
    ] },
    fore: { name: "Oxy mô ForeSight (2 bên trán)", mode: null, steps: [
      ["Cắm dây nguồn", "pwr", function () { return count("pwr"); }],
      ["Lắp module công nghệ vào khe module", "tom", function () { return count("tom"); }],
      ["Cắm cáp ForeSight vào cổng A của module", "fsoc", function () { return zonesOf("fsoc").some(function (z) { return /\.A$/.test(z); }); }],
      ["Nối 2 cảm biến ForeSight vào kênh 1 và 2", "fs", function () { return count("fs") >= 2; }]
    ] },
    afm: { name: "AFM có fluid meter", mode: "mini", steps: [
      ["Cắm dây nguồn", "pwr", function () { return count("pwr"); }],
      ["Cáp áp lực + cảm biến Acumen IQ", "aiq", function () { return hasKid("psc", "sen", "aiq"); }],
      ["Lắp module công nghệ", "tom", function () { return count("tom"); }],
      ["Cắm cáp Acumen AFM vào module công nghệ", "afmc", function () { return count("afmc"); }],
      ["Nối Acumen IQ fluid meter vào cáp AFM", "fm", function () { return count("fm"); }]
    ] },
    free: { name: "Lắp tự do", mode: null, steps: [] }
  };
  function stepState(m) {
    var cur = -1;
    var st = m.steps.map(function (s, i) { var ok = !!s[2](); if (!ok && cur < 0 && !s[3]) cur = i; return ok; });
    return { st: st, cur: cur, done: m.steps.length > 0 && cur < 0 };
  }

  /* ---------- vẽ ---------- */
  var W = 1180, H = 760, ROW0 = 48, ROWH = 62;
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 13) + '" font-weight="' + (o.w || 400) + '" fill="' + (o.c || "#2b3238") + '"' + (o.a ? ' text-anchor="' + o.a + '"' : "") + ' font-family="Arial, Helvetica, sans-serif">' + esc(s) + "</text>"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var POS = {};
  function zoneShape(id, t, x, y, w, h, label, rx) {
    POS[id] = [x + w / 2, y + h / 2];
    return '<g class="sz" data-z="' + id + '" data-t="' + t + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 8 : rx) + '" fill="#f7f9fa" stroke="#7b868e" stroke-width="1.6" stroke-dasharray="6 4"/>' +
      (label ? T(x + w / 2, y + h / 2 + 5, label, { s: 15, a: "middle", c: "#5b6670" }) : "") + "</g>";
  }
  function instShape(zid, x, y, w, h, rx, extra) {
    var p = PARTS[inst[zid]];
    return '<g class="si" data-inst="' + zid + '" role="button" aria-label="Tháo ' + esc(p.name) + '"><title>' + esc(p.name) + " – chạm để tháo</title>" +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 8 : rx) + '" fill="' + p.col + '" stroke="#1d2226" stroke-width="1.2"/>' + (extra || "") + "</g>";
  }
  function slotDraw(id, x, y, w, h, label) {
    var pid = inst[id];
    if (!pid) return zoneShape(id, id === "ltech" ? "ltech" : "slot", x, y, w, h, label, 12);
    POS[id] = [x + w / 2, y + h / 2];
    var p = PARTS[pid], s = instShape(id, x, y, w, h, 12, T(x + 14, y + 28, p.short, { s: 19, w: 700, c: "#fff" }) + T(x + 14, y + 48, p.code, { s: 13, c: "#d6dde2" }));
    p.kids.forEach(function (k, i) {
      var kid = id + "." + k.s, cx = x + w - 44 - (p.kids.length - 1 - i) * 70, cy = y + h / 2 + (id === "ltech" ? 20 : 0);
      POS[kid] = [cx, cy];
      var ring = k.s === "A" ? "#3cae5a" : k.s === "B" ? "#2a7fff" : "#c9ced4";
      if (inst[kid]) s += '<g class="si" data-inst="' + kid + '"><title>' + esc(PARTS[inst[kid]].name) + ' – chạm để tháo</title><circle cx="' + cx + '" cy="' + cy + '" r="22" fill="' + PARTS[inst[kid]].col + '" stroke="' + ring + '" stroke-width="4"/></g>';
      else s += '<g class="sz" data-z="' + kid + '" data-t="' + k.t + '"><circle cx="' + cx + '" cy="' + cy + '" r="22" fill="#1b1d20" stroke="' + ring + '" stroke-width="4"/><circle cx="' + cx + '" cy="' + cy + '" r="7" fill="#5a4b20"/></g>';
      s += T(cx, cy + 40, k.l, { s: 12.5, a: "middle", c: "#fff" });
    });
    return s;
  }
  function portDraw(id, t, x, y, w, h, label, rx) {
    var s = "";
    if (inst[id]) { POS[id] = [x + w / 2, y + h / 2]; s += instShape(id, x, y, w, h, rx, ""); }
    else s += zoneShape(id, t, x, y, w, h, "", rx);
    return s + T(x + w / 2, y + h + 18, label, { s: 13.5, a: "middle", c: "#3a434a" });
  }
  function render() {
    POS = {};
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="application" aria-label="Bàn lắp đặt HEM1, kéo linh kiện vào cổng">';
    // mặt trái
    s += T(190, 26, "MẶT TRÁI MÁY", { s: 15, w: 700, a: "middle", c: "#55606a" });
    s += '<rect x="20" y="40" width="340" height="700" rx="22" fill="#e2e6e9" stroke="#8f9aa2" stroke-width="2"/>';
    s += slotDraw("ltech", 42, 64, 296, 214, "Khe L-Tech (module lớn)");
    s += slotDraw("slot1", 42, 296, 296, 116, "Khe module 1");
    s += slotDraw("slot2", 42, 428, 296, 116, "Khe module 2");
    s += '<rect x="42" y="562" width="296" height="160" rx="12" fill="#eef1f3" stroke="#a6b0b7"/>';
    s += portDraw("cp1", "cport", 92, 586, 66, 90, "Cổng cáp 1", 10) + portDraw("cp2", "cport", 222, 586, 66, 90, "Cổng cáp 2", 10);
    // mặt sau
    s += T(465, 26, "MẶT SAU", { s: 15, w: 700, a: "middle", c: "#55606a" });
    s += '<rect x="380" y="40" width="170" height="700" rx="22" fill="#e2e6e9" stroke="#8f9aa2" stroke-width="2"/>';
    s += portDraw("ecg", "ecg", 438, 90, 54, 48, "ECG input", 24) + portDraw("an1", "an", 438, 190, 54, 48, "Analog input 1", 24) + portDraw("an2", "an", 438, 290, 54, 48, "Analog input 2", 24);
    s += portDraw("pout", "pout", 420, 392, 90, 54, "Pressure output", 8) + portDraw("power", "power", 420, 616, 90, 64, "Nguồn điện", 8);
    // đầu cáp
    s += T(872, 26, "ĐẦU CÁP · PHÍA BỆNH NHÂN, THIẾT BỊ NGOÀI", { s: 15, w: 700, a: "middle", c: "#55606a" });
    var cables = order.filter(function (z) { return PARTS[inst[z]] && PARTS[inst[z]].g === "cab"; });
    var wires = "", rows = "";
    if (!cables.length) rows += T(872, 90, "Cáp cắm vào máy sẽ hiện đầu kia ở đây để nối cảm biến.", { s: 15, a: "middle", c: "#7b868e" });
    cables.forEach(function (z, i) {
      var p = PARTS[inst[z]], ry = ROW0 + i * ROWH, a = POS[z] || [0, 0], zi = zoneInfo(z);
      wires += '<g class="si" data-inst="' + z + '"><title>' + esc(p.name) + ' – chạm để tháo</title><path d="M' + a[0] + " " + a[1] + " C " + (a[0] + 150) + " " + a[1] + " " + (575 - 110) + " " + (ry + 26) + " 575 " + (ry + 26) + '" stroke="' + p.col + '" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.85"/>' + '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="7" fill="' + p.col + '" stroke="#fff" stroke-width="2"/></g>';
      rows += '<g class="si" data-inst="' + z + '"><title>' + esc(p.name) + ' – chạm để tháo</title><rect x="575" y="' + ry + '" width="595" height="54" rx="10" fill="#fff" stroke="' + p.col + '" stroke-width="2"/>' +
        T(589, ry + 23, p.short, { s: 16, w: 700 }) + T(589, ry + 43, "← " + zi.l + (zi.parent ? " · " + PARTS[inst[zi.parent]].short : ""), { s: 12.5, c: "#6b7680" }) + "</g>";
      var kids = p.kids.length ? p.kids : [{ s: "_", t: "none", l: "Ổ điện" }];
      kids.forEach(function (k, j) {
        var x = 1162 - (kids.length - j) * 108, id = z + "." + k.s;
        if (k.s === "_") { rows += '<rect x="' + x + '" y="' + (ry + 7) + '" width="100" height="40" rx="6" fill="#eaf5ec" stroke="#3cae5a"/>' + T(x + 50, ry + 32, "Ổ điện ✓", { s: 13, a: "middle", c: "#2a7d3c" }); return; }
        POS[id] = [x + 50, ry + 27];
        if (inst[id]) rows += '<g class="si" data-inst="' + id + '"><title>' + esc(PARTS[inst[id]].name) + ' – chạm để tháo</title><rect x="' + x + '" y="' + (ry + 7) + '" width="100" height="40" rx="6" fill="' + PARTS[inst[id]].col + '"/>' + T(x + 50, ry + 24, PARTS[inst[id]].short, { s: 12.5, w: 700, a: "middle", c: "#fff" }) + T(x + 50, ry + 40, k.l, { s: 11, a: "middle", c: "#e6ebee" }) + "</g>";
        else rows += '<g class="sz" data-z="' + id + '" data-t="' + k.t + '"><rect x="' + x + '" y="' + (ry + 7) + '" width="100" height="40" rx="6" fill="#f7f9fa" stroke="#7b868e" stroke-dasharray="5 3"/>' + T(x + 50, ry + 32, k.l, { s: 13, a: "middle", c: "#5b6670" }) + "</g>";
      });
    });
    s += wires + rows + "</svg>";
    stage.innerHTML = s;
    renderTray(); renderSide(); markZones();
  }
  function renderTray() {
    var m = MISSIONS[mission], ss = stepState(m), want = ss.cur >= 0 ? m.steps[ss.cur][1] : null;
    tray.innerHTML = GROUPS.map(function (g) {
      return '<div class="st-g"><span class="side-kicker">' + g[1] + '</span><div class="st-items">' + Object.keys(PARTS).filter(function (k) { return PARTS[k].g === g[0]; }).map(function (k) {
        var p = PARTS[k], used = count(k), full = used >= p.max;
        return '<button type="button" class="st-item' + (k === want ? " want" : "") + '" data-p="' + k + '" aria-pressed="' + (selPart === k) + '"' + (full ? " disabled" : "") + ' title="' + esc(p.desc) + '"><i style="background:' + p.col + '"></i><span>' + esc(p.short) + (p.code ? "<small>" + esc(p.code) + "</small>" : "") + "</span>" + (used ? '<b>' + used + "</b>" : "") + "</button>";
      }).join("") + "</div></div>";
    }).join("");
  }
  function renderSide() {
    var m = MISSIONS[mission], ss = stepState(m);
    var h = '<div class="hem1-card"><span class="side-kicker">Bài lắp đặt</span><select id="st-mis" class="ctl-sel" aria-label="Chọn bài lắp đặt">' + Object.keys(MISSIONS).map(function (k) { return '<option value="' + k + '"' + (k === mission ? " selected" : "") + ">" + MISSIONS[k].name + "</option>"; }).join("") + "</select>";
    if (m.steps.length) h += '<ol class="st-steps">' + m.steps.map(function (s, i) { return '<li class="' + (ss.st[i] ? "ok" : i === ss.cur ? "cur" : "") + (s[3] ? " opt" : "") + '"><span>' + (ss.st[i] ? "✓" : i + 1) + "</span>" + esc(s[0]) + "</li>"; }).join("") + "</ol>";
    else h += '<p class="port-note" style="margin:0">Lắp bất kỳ cấu hình nào. Máy sẽ nhận chế độ theo những gì đã nối.</p>';
    if (ss.done) h += '<p class="st-done">Đã lắp xong. Bấm “Áp lên màn hình” để theo dõi với cấu hình này.</p>';
    h += '<div class="ctl-row"><button type="button" class="ctl-b pri" id="st-apply">Áp lên màn hình</button><button type="button" class="ctl-b" id="st-clear">Tháo hết</button></div></div>';
    h += '<div class="hem1-card st-msg ' + (lastMsg ? lastMsg[0] : "") + '" id="st-msg" aria-live="polite">' + (lastMsg ? esc(lastMsg[1]) : "<b>Cách dùng:</b> kéo linh kiện từ khay vào cổng hoặc khe trên hình. Trên điện thoại: chạm linh kiện rồi chạm chỗ cắm. Chạm vào thứ đã lắp để tháo.") + "</div>";
    if (selPart) h += '<div class="hem1-card"><span class="side-kicker">Đang chọn</span><h3>' + esc(PARTS[selPart].name) + "</h3><p>" + esc(PARTS[selPart].desc) + "</p></div>";
    side.innerHTML = h;
    var il = document.getElementById("st-inline"); if (il) { il.className = "st-inline " + (lastMsg ? lastMsg[0] : ""); il.textContent = lastMsg ? lastMsg[1] : "Chạm linh kiện ở khay bên dưới, rồi chạm chỗ cắm phát sáng xanh trên hình."; }
    document.getElementById("st-mis").onchange = function () { mission = this.value; lastMsg = null; render(); };
    document.getElementById("st-apply").onclick = apply;
    document.getElementById("st-clear").onclick = function () { inst = {}; order = []; lastMsg = null; selPart = null; render(); };
  }
  function say(k, t) { lastMsg = [k, t]; }
  function noSpot(pid) {
    var p = PARTS[pid];
    if (count(pid) >= p.max) return maxMsg(pid);
    var need = Object.keys(PARTS).filter(function (k) { return PARTS[k].kids && PARTS[k].kids.some(function (kd) { return p.fits.indexOf(kd.t) >= 0; }); }).map(function (k) { return PARTS[k].name; });
    return need.length ? "Chưa có chỗ cắm " + p.short + ". Cần lắp trước: " + need.join(" hoặc ") + "." : "Các chỗ cắm " + p.short + " đều đã có thiết bị.";
  }
  function markZones(pid) {
    pid = pid || selPart;
    [].forEach.call(stage.querySelectorAll(".sz"), function (g) {
      var ok = pid && PARTS[pid].fits.indexOf(g.getAttribute("data-t")) >= 0 && count(pid) < PARTS[pid].max;
      g.classList.toggle("ok", !!ok);
    });
  }

  /* ---------- kéo-thả và chạm ---------- */
  var drag = null, ghost = null;
  tray.addEventListener("pointerdown", function (e) {
    var b = e.target.closest(".st-item"); if (!b || b.disabled) return;
    drag = { pid: b.getAttribute("data-p"), x: e.clientX, y: e.clientY, moved: false, id: e.pointerId };
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag) return;
    if (!drag.moved && Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 6) {
      drag.moved = true;
      ghost = document.createElement("div"); ghost.className = "st-ghost"; ghost.innerHTML = '<i style="background:' + PARTS[drag.pid].col + '"></i>' + esc(PARTS[drag.pid].short);
      document.body.appendChild(ghost); markZones(drag.pid); document.body.classList.add("st-dragging");
      if (!stage.querySelector(".sz.ok")) { say("bad", noSpot(drag.pid)); renderSide(); }
    }
    if (drag.moved) {
      e.preventDefault();
      ghost.style.left = e.clientX + "px"; ghost.style.top = e.clientY + "px";
      var el = document.elementFromPoint(e.clientX, e.clientY), z = el && el.closest ? el.closest(".sz") : null;
      [].forEach.call(stage.querySelectorAll(".sz.hover"), function (g) { if (g !== z) g.classList.remove("hover"); });
      if (z) z.classList.add("hover");
    }
  }, { passive: false });
  window.addEventListener("pointerup", function (e) {
    if (!drag) return;
    var d = drag; drag = null;
    if (ghost) { ghost.remove(); ghost = null; }
    document.body.classList.remove("st-dragging");
    if (!d.moved) {
      selPart = selPart === d.pid ? null : d.pid;
      if (selPart) say("info", "Đã chọn " + PARTS[selPart].name + ". Chạm vào chỗ cắm phát sáng xanh.");
      render();
      if (selPart && !stage.querySelector(".sz.ok")) { say("bad", noSpot(selPart)); renderSide(); }
      if (selPart && window.innerWidth < 980) {
        stage.scrollIntoView({ block: "start", behavior: "smooth" });
        var g = stage.querySelector(".sz.ok"); if (!g) stage.scrollLeft = 0; else if (stage.scrollWidth > stage.clientWidth) { var r = g.getBoundingClientRect(), sr = stage.getBoundingClientRect(); stage.scrollLeft += r.left - sr.left - sr.width / 2 + r.width / 2; }
      }
      return;
    }
    var el = document.elementFromPoint(e.clientX, e.clientY), z = el && el.closest ? el.closest("[data-z]") : null;
    if (z) { if (place(d.pid, z.getAttribute("data-z"))) selPart = null; }
    else if (el && el.closest && el.closest("[data-inst]")) say("bad", "Chỗ này đã có thiết bị. Chạm vào để tháo trước.");
    else say("info", "Thả " + PARTS[d.pid].short + " lên chỗ cắm phát sáng xanh trên hình.");
    render();
  });
  stage.addEventListener("click", function (e) {
    var z = e.target.closest("[data-z]"), it = e.target.closest("[data-inst]");
    if (z) {
      if (!selPart) { var zi = zoneInfo(z.getAttribute("data-z")); say("info", zi.l + ": nhận " + Object.keys(PARTS).filter(function (k) { return PARTS[k].fits.indexOf(zi.t) >= 0; }).map(function (k) { return PARTS[k].short; }).join(", ") + "."); render(); return; }
      if (place(selPart, z.getAttribute("data-z"))) selPart = null;
      render(); return;
    }
    if (it) { removeAt(it.getAttribute("data-inst")); render(); }
  });

  /* ---------- áp lên màn hình mô phỏng ---------- */
  function apply() {
    var E = window.HEM1S; if (!E) return;
    var m = MISSIONS[mission], miss = [];
    var hasInv = hasKid("cco", "cath", "cath"), hasMini = anyKid("psc", "sen", ["aiq", "flotrac"]), hasNon = count("pc") && count("cuff");
    var mode = m.mode || (hasInv ? "inv" : hasMini ? "mini" : hasNon ? "noninv" : null);
    if (mode === "inv" && !hasInv) miss.push("chưa có catheter CCO nối module Swan-Ganz (CO sẽ không đo được)");
    if (mode === "mini" && !hasMini) miss.push("chưa có cảm biến FloTrac/Acumen IQ trên cáp áp lực");
    if (mode === "noninv" && !hasNon) miss.push("chưa có pressure controller và bao ngón");
    if (!mode) { say("bad", "Chưa đủ để chọn chế độ theo dõi: cần một trong ba bộ (Swan-Ganz + catheter, cáp áp lực + FloTrac/Acumen IQ, hoặc ClearSight + bao ngón)."); render(); return; }
    E.A["mode.ok"](mode);
    var S = E.S;
    S.screen = null; S.pop = null; S.kp = null;
    S.oxConn = !!hasKid("oxc", "cath", "oxcath"); if (S.oxConn) { S.ox.cal = "none"; }
    var ch = { A1: null, A2: null, B1: null, B2: null }, locs = { A1: "brainL", A2: "brainR", B1: "quad", B2: "calf" };
    zonesOf("fsoc").forEach(function (z) { var port = /\.A$/.test(z) ? "A" : "B"; ["1", "2"].forEach(function (c) { if (kidOf(z, c) === "fs") ch[port + c] = locs[port + c]; }); });
    S.fore.on = Object.keys(ch).some(function (k) { return ch[k]; }); S.fore.ch = ch;
    S.ecg = !!monOn("ecgc");
    var pscs = zonesOf("psc").filter(function (z) { return kidOf(z, "sen"); });
    var tw = pscs.filter(function (z) { return kidOf(z, "sen") === "truwave"; }).length;
    S.zero.p2 = tw ? (mode === "inv" ? "PAP" : (pscs.length > 1 ? "CVP" : null)) : null;
    ["an1", "an2"].forEach(function (z, i) { if (S.analog && S.analog[i + 1]) S.analog[i + 1].conn = inst[z] === "anc" && kidOf(z, "mon") === "mon"; });
    if (mode === "noninv") {
      S.cs.cuff = count("cuff") >= 2 ? "double" : "single";
      if (!count("hrs")) { S.cs.optHRS = true; S.cs.pos = "sedated"; miss.push("không có HRS: máy chuyển sang chế độ Patient Sedated and Stationary, phải nhập độ chênh ngón tay – tim, không có HPI"); }
      else { S.cs.pos = "hrs"; S.cs.hrsCal = false; S.cs.hrsVal = 6; }
    }
    if (mode === "mini" && !hasKid("psc", "sen", "aiq")) miss.push("cảm biến FloTrac không có HPI (cần Acumen IQ)");
    if (!count("pwr")) miss.push("chưa cắm dây nguồn: máy chạy pin");
    if (S.oxConn) miss.push("cáp oxy mới nối: cần hiệu chuẩn oxy (Clinical Tools → Venous Oximetry Calibration)");
    if (count("psc")) miss.push("nhớ zero cảm biến áp lực (Zero & Waveform) trước khi theo dõi");
    if (S.cs && mode === "noninv" && count("hrs")) miss.push("hiệu chuẩn HRS trước khi đo (Clinical Tools → HRS Calibration)");
    if (count("anc")) miss.push("cổng analog đã nối: chọn MAP hoặc CVP trong Advanced Setup → Analog Input");
    E.skip(20);
    say("ok", "Đã áp cấu hình lên màn hình (" + { inv: "Invasive", mini: "Minimally-Invasive", noninv: "Non-Invasive" }[mode] + ")." + (miss.length ? " Lưu ý: " + miss.join("; ") + "." : ""));
    render();
    var tab = document.querySelector('[data-hem1-sub="man-hinh"]'); if (tab) tab.click();
    var sc = document.getElementById("hem1-screen"); if (sc) sc.scrollIntoView({ block: "nearest", behavior: "smooth" });
    var box = document.getElementById("hm-explain"); if (box) box.innerHTML = "<b>Cấu hình từ bàn lắp đặt</b><br>" + esc(lastMsg[1]);
  }

  render();
})();
