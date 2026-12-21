/* Bác sĩ Hồi sức — NeuroSmart logO, lớp học: bảng điều khiển, "Đây là gì?", bài hướng dẫn, cổng kết nối, bảng tra, thông báo lỗi. */
(function () {
  "use strict";
  var E = window.NSS, scr = document.getElementById("ns-screen"), side = document.getElementById("ns-side");
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Đây là gì? ---------- */
  var HELP = {
    "hk.power": ["Phím On/Off (phím cứng)", "Bật máy: tự kiểm tra rồi vào màn Welcome. Tắt máy: phải xác nhận trên màn hình cảm ứng để tránh tắt nhầm."],
    "hk.alarm": ["Phím báo động (phím cứng)", "Bấm ngắn: xác nhận báo động đang có, tắt âm thanh (ALARM ACTIVATED, chuông gạch cạnh giá trị). Báo động hình vẫn còn đến khi hết nguyên nhân. Giữ hơn 3 giây: tắt âm toàn bộ theo cài đặt Admin (AUDIO PAUSED mặc định 10 phút, hoặc AUDIO OFF)."],
    "hk.lock": ["Phím khóa (Keylock)", "Khóa màn hình cảm ứng; ổ khóa xanh hiện ở vùng trạng thái. Bấm lại để mở khóa."],
    "st.patient": ["Vùng trạng thái", "Ngày giờ, số bệnh nhân (máy tự tăng khi tạo bệnh nhân mới), Clinic ID, pin, dung lượng lưu trữ, khóa và trạng thái báo động. Chỉ hiển thị, không bấm được."],
    "m.home": ["Home · Reading View", "Về màn hình số đo (màn chính). Khi có báo động ở màn khác, máy tự chuyển về Reading View."],
    "m.view": ["Nút chuyển màn hình", "Thứ tự cố định: Reading → Live Graph (sóng 100 Hz) → Trend Graph (trung bình 1 Hz) → CPPopt (PRx, ORx, CPPopt)."],
    "m.fwd": ["Chuyển tiếp (Forward)", "Đưa áp lực ra OUT1/OUT2 sang đầu vào huyết áp xâm lấn của monitor đầu giường, hoặc áp lực/nhiệt độ ra REC (0–5 V). Có bước kiểm tra 0 mmHg/35 °C và 20 mmHg/37 °C."],
    "m.mute": ["AUDIO PAUSED", "Tắt âm toàn bộ trong khoảng đặt (mặc định 10 phút, chỉnh 2–10 phút trong Admin). Số liệu trong thời gian này không dùng để tính PRx, ORx, CPPopt: dùng khi lấy máu, di chuyển bệnh nhân."],
    "m.marker": ["Marker", "Đánh dấu một sự kiện trên Live Graph, lưu đồng bộ với dữ liệu."],
    "m.settings": ["Settings", "Các thẻ General, Date/Time, Alarm Limits, Channel, Data, Info, Admin (có mật khẩu)."],
    "m.dialog": ["Bong bóng thông báo", "Nhấp nháy vàng hoặc đỏ khi có thông báo; số trong bong bóng là số thông báo. Bấm để đọc mã lỗi và hướng xử lý."],
    "rv.msg": ["Bong bóng của kênh", "Thông báo chỉ áp dụng cho kênh đo này (bong bóng ở cột menu áp dụng cho cả máy)."],
    "rv.big": ["Giá trị đo", "Chạm để phóng to số đo. Khi báo động: nền đỏ nhấp nháy (ưu tiên cao: mọi áp lực trừ CPP) hoặc vàng (ưu tiên trung bình: CPP, nhiệt độ)."],
    "lim.open": ["Thanh giới hạn báo động", "Hai số là ngưỡng dưới/trên; chạm để chỉnh bằng −/+, bật/tắt Alarm Active hoặc Reset to Default. Chuông gạch: báo động của thông số này đang tắt."],
    "art.zero": ["Zero thông thường (→0←)", "Với cảm biến huyết áp ngoài (ART, CVP): bấm nút, mở cảm biến ra khí trời, chờ 5 giây, bấm xác nhận. Sau đó đóng van để đo tiếp. Catheter RAUMEDIC đã có zero sẵn, không cần."],
    "tr.nav": ["Phím thời gian của Trend", "Phóng to/thu nhỏ khoảng thời gian, lùi/tiến, về đầu phép đo, về thời điểm hiện tại."],
    "tr.sel": ["Chọn trend hiển thị", "Bật/tắt tối đa 6 trend: ICP, ICPT, pO2, T1, T2, ART, CPP."],
    "tr.scale": ["Thang trend", "Chạm trục để đặt min/max riêng (User-defined)."],
    "live.scale": ["Thang Live Graph", "Chạm trục để đặt min/max. Mặc định Autoscale; có Setup 1–3 trong Settings → General."],
    "w.prev": ["Chọn chức năng", "New patient: bệnh nhân mới (số bệnh nhân tăng). Continue measurement: đo tiếp. View measurement: xem trend cũ (chỉ khi không đang đo)."],
    "w.next": ["Chọn chức năng / ngưỡng", "Alarm Limits: Default (Bảng 16), Clinic (ngưỡng riêng của khoa đã lưu), Keep (giữ ngưỡng lần đo trước)."],
    "w.clinic": ["Clinic ID", "Mã bệnh nhân của khoa, nhập bằng bàn phím trên màn hình."],
    "w.delete": ["Delete data", "Xóa toàn bộ dữ liệu trên máy."],
    "w.start": ["Start Measurement", "Bắt đầu đo. Catheter có bộ nhớ được nhận vị trí tự động; cảm biến huyết áp phải chọn vị trí (ICP2, ART, CVP) và cách zero."]
  };
  var SCREENHELP = { home: "Reading View: số đo lớn, thanh giới hạn, bong bóng thông báo từng kênh.", live: "Live Graph View: sóng thời gian thực (tối đa 3 đường), giá trị trung bình bên phải.", trend: "Trend Graph View: tối đa 6 trend, phím thời gian bên trái.", cppopt: "CPPopt View: ORx, PRx theo thời gian và đường cong PRx theo CPP để tìm CPPopt." };

  /* ---------- bài hướng dẫn ---------- */
  function sel(a, g) { return [a, g]; }
  var LESSONS = [
    { title: "Khởi động máy và bắt đầu đo", steps: [
      { t: "Bài này bắt đầu từ máy tắt. Bấm nút bên dưới để tắt máy.", btn: ["Tắt máy", function () { E.S.power = "off"; E.S.phase = "off"; E.S.modal = null; }], check: function (S) { return S.power === "off"; } },
      { t: "Bấm phím On/Off (phím cứng góc dưới trái). Máy tự kiểm tra rồi hiện màn Welcome.", tg: sel("hk.power"), check: function (S) { return S.power === "on" && S.phase === "welcome"; } },
      { t: "Select a function: để New patient. Alarm Limits: để Default (ngưỡng mặc định Bảng 16). Bấm nút bút chì để nhập Clinic ID.", tg: sel("w.clinic"), done: { a: "w.clinic" } },
      { t: "Gõ mã bệnh nhân (ví dụ HS2612) rồi bấm ✓.", tg: sel("kb.ok"), check: function (S) { return !S.kb && S.clinicDraft; } },
      { t: "Bấm ✓ ở dưới cùng (Start Measurement).", tg: sel("w.start"), done: { a: "w.start" } },
      { t: "Cảm biến huyết áp ở P2/T2 không có bộ nhớ nên phải chọn vị trí: Measuring position ART, Zero calibration conventional. Bấm ✓.", tg: sel("pos.ok"), done: { a: "pos.ok" } },
      { t: "Đặt cảm biến ngang tim, mở ra khí trời, chờ 5 giây rồi bấm ✓ để zero.", tg: sel("zero.ok"), done: { a: "zero.ok" } },
      { t: "Xong. ART hiện 0 mmHg trong lúc mở khí trời; đóng van để đo tiếp. Catheter NEUROVENT-PTO ở P1/T1 được nhận tự động (ICP1, T1, pO2).", end: true }
    ] },
    { title: "Đặt ngưỡng báo động ICP", steps: [
      { t: "Chạm vào thanh giới hạn xám cạnh số ICP1 (hai số 0 và 30).", tg: sel("lim.open", "ICP1"), done: { a: "lim.open", g: "ICP1" } },
      { t: "Giảm ngưỡng trên (max) xuống 22 mmHg bằng nút −.", tg: sel("lim.step", "hi|-1"), check: function (S) { return S.modal && S.modal.d && S.modal.d.hi <= 22; } },
      { t: "Bấm ✓ để lưu.", tg: sel("lim.ok"), done: { a: "lim.ok" } },
      { t: "Xong. Nên kiểm tra lại ngưỡng sau mỗi lần bắt đầu đo. Muốn đổi nhiều ngưỡng một lúc: Settings → Alarm Limits (thẻ Alarm 1–4). Ngưỡng của khoa lưu ở thẻ Extended (cần mật khẩu).", end: true }
    ] },
    { title: "Xử lý báo động ICP tăng", steps: [
      { t: "Bật kịch bản ICP tăng dần, tốc độ 20×.", btn: ["Bật kịch bản", function () { E.setScenario("icp"); E.setSpeed(20); sync(); }], check: function () { return E.M.sc === "icp"; } },
      { t: "Chờ ICP vượt ngưỡng trên. Báo động xảy ra khi vượt ngưỡng 6 giây trong 10 giây: số nhấp nháy nền đỏ, đèn LED đỏ, bong bóng đỏ.", check: function () { var S = E.S, l = S.lim.ICP1; var v = E.val("ICP1"); return v != null && v > l.hi && S.msgs.some(function (m) { return m.code === "P01"; }); } },
      { t: "Bấm phím báo động (phím vàng, phím cứng bên phải) để tắt âm. Chuông gạch hiện cạnh giá trị: ALARM ACTIVATED.", tg: sel("hk.alarm"), done: { a: "hk.alarm" } },
      { t: "Bấm bong bóng của kênh ICP1 (góc dưới trái ô ICP1) để đọc thông báo.", tg: sel("rv.msg", "ICP1"), done: { a: "rv.msg", g: "ICP1" } },
      { t: "Mã P01: áp lực P1/P2 ngoài ngưỡng. Bấm ✓ để đóng. Âm báo sẽ kêu lại nếu có báo động mới.", tg: sel("msg.ok"), done: { a: "msg.ok" } },
      { t: "Xong. Đưa kịch bản về Ổn định trong bảng điều khiển. Lưu ý: tắt âm không tắt báo động hình.", end: true }
    ] },
    { title: "Các màn hình: Live, Trend, CPPopt", steps: [
      { t: "Bấm nút thứ hai ở cột phải (biểu tượng sóng) để mở Live Graph.", tg: sel("m.view"), check: function (S) { return S.view === "live"; } },
      { t: "Chạm vào trục số bên trái của đường ICP1 để chỉnh thang.", tg: sel("live.scale", "ICP1"), done: { a: "live.scale" } },
      { t: "Đặt min/max bằng −/+, bấm ✓.", tg: sel("sc.ok"), done: { a: "sc.ok" } },
      { t: "Bấm nút chuyển tiếp (biểu tượng trend) để sang Trend Graph.", tg: sel("m.view"), check: function (S) { return S.view === "trend"; } },
      { t: "Bấm kính lúp “−” để xem khoảng thời gian dài hơn.", tg: sel("tr.nav", "zoomout"), done: { a: "tr.nav", g: "zoomout" } },
      { t: "Bấm nút CPPopt ở cột phải.", tg: sel("m.view"), check: function (S) { return S.view === "cppopt"; } },
      { t: "PRx là hệ số tương quan ICP–ART (trung bình 10 giây, cửa sổ 5 phút). Đường cong PRx theo CPP (nhóm 5 mmHg) có điểm thấp nhất là CPPopt, cần ít nhất 30 phút dữ liệu. Bấm Home để về.", tg: sel("m.home"), done: { a: "m.home" } },
      { t: "Xong.", end: true }
    ] },
    { title: "Chuyển áp lực sang monitor đầu giường", steps: [
      { t: "Nối cáp DATALOGGER từ OUT1 của NeuroSmart vào đầu vào IBP của monitor. Bấm nút Forward (biểu tượng màn hình có mũi tên) ở cột phải.", tg: sel("m.fwd"), done: { a: "m.fwd" } },
      { t: "Dòng OUT1: bấm ▶ đến khi hiện ICP1.", tg: sel("fwd.cyc", "OUT1|1"), check: function (S) { return S.modal && S.modal.d && S.modal.d.OUT1 === "ICP1"; } },
      { t: "Bấm nút Confirm-Continue (mũi tên).", tg: sel("fwd.next"), check: function (S) { return S.modal && S.modal.step === 1; } },
      { t: "Máy xuất 0 mmHg. Zero monitor đầu giường, kiểm tra monitor hiện 0 mmHg, rồi bấm Confirm-Continue.", tg: sel("fwd.next"), check: function (S) { return S.modal && S.modal.step === 2; } },
      { t: "Máy xuất 20 mmHg. Kiểm tra monitor hiện 20 ± 2 mmHg, bấm Confirm-Continue.", tg: sel("fwd.next"), check: function (S) { return !S.modal && S.fwd.active; } },
      { t: "Xong. Monitor đầu giường hiện cùng giá trị với NeuroSmart. Mỗi 24 giờ máy tự kiểm tra vài giây: OUT/REC có thể hiện giá trị vô lý (≥ 360 mmHg).", end: true }
    ] },
    { title: "Cài đặt PRx và CPPopt", steps: [
      { t: "Bấm Settings (bánh răng).", tg: sel("m.settings"), done: { a: "m.settings" } },
      { t: "Chọn thẻ Channel.", tg: sel("set.tab", "Channel"), done: { a: "set.tab", g: "Channel" } },
      { t: "Đổi thời gian tính CPPopt sang 6 h bằng ▶.", tg: sel("set.cyc", "cpp|1"), check: function (S) { return S.modal && S.modal.d && S.modal.d.cppWin === 6; } },
      { t: "Ngưỡng màu PRx: xanh dưới mốc thứ nhất, vàng giữa, đỏ trên mốc thứ hai. Bấm ✓ để lưu.", tg: sel("set.ok"), done: { a: "set.ok" } },
      { t: "Xong. Thời gian tính CPPopt chọn 4, 6, 8 hoặc 12 giờ; CPPopt cập nhật mỗi phút.", end: true }
    ] }
  ];

  /* ---------- bảng điều khiển ---------- */
  side.innerHTML =
    '<div class="hem1-card"><span class="side-kicker">Bảng điều khiển mô phỏng</span>' +
    '<label class="ctl-l" for="ns-cfg">Kết nối cảm biến</label><select id="ns-cfg" class="ctl-sel">' + Object.keys(E.CFG).map(function (k) { return '<option value="' + k + '">' + esc(E.CFG[k].name) + "</option>"; }).join("") + "</select>" +
    '<label class="ctl-l" for="ns-scen">Kịch bản số liệu</label><select id="ns-scen" class="ctl-sel">' + Object.keys(E.SCEN).map(function (k) { return '<option value="' + k + '">' + esc(E.SCEN[k].name) + "</option>"; }).join("") + "</select>" +
    '<span class="ctl-l">Sự cố kỹ thuật</span><div class="ctl-row" id="ns-faults">' +
    [["p1off", "Rút cáp P1/T1"], ["lwl", "Lỏng sợi quang pO2"], ["battery", "Rút nguồn, pin yếu"], ["storage", "Bộ nhớ gần đầy"], ["reader", "Rút Reader"]].map(function (f) { return '<button type="button" class="ctl-b" data-f="' + f[0] + '" aria-pressed="false">' + f[1] + "</button>"; }).join("") + "</div>" +
    '<span class="ctl-l">Tốc độ thời gian</span><div class="ctl-seg" id="ns-speed">' + [1, 5, 20, 60].map(function (x) { return '<button type="button" data-x="' + x + '">' + x + "×</button>"; }).join("") + "</div>" +
    '<div class="ctl-row"><button type="button" class="ctl-b" id="ns-sound" aria-pressed="false">Âm báo động: tắt</button><button type="button" class="ctl-b" id="ns-reset">Đặt lại máy</button><button type="button" class="ctl-b" id="ns-full">Toàn màn hình</button></div>' +
    '<p class="port-note">Máy đã chạy đo 6 giờ khi mở trang (để có trend và CPPopt). Giữ phím báo động hơn 3 giây để thử AUDIO PAUSED/AUDIO OFF.</p></div>' +
    '<div class="hem1-card"><span class="side-kicker">Cách học</span><div class="ctl-seg" id="ns-mode"><button type="button" data-m="0">Thực hành</button><button type="button" data-m="1">Đây là gì?</button></div>' +
    '<div class="hm-explain" id="ns-explain" aria-live="polite"><b>Thực hành:</b> chạm lên màn hình và phím cứng như máy thật.<br><b>Đây là gì?:</b> chạm vào một vùng để đọc giải thích.</div></div>' +
    '<div class="hem1-card" id="ns-lessons"></div>';

  function sync() {
    var S = E.S;
    $("ns-cfg").value = S.cfg; $("ns-scen").value = E.M.sc;
    [].forEach.call($("ns-speed").children, function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-x") === S.speed)); });
    [].forEach.call($("ns-mode").children, function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-m") === "1") === !!S.explain)); });
    [].forEach.call($("ns-faults").children, function (b) { var f = b.getAttribute("data-f"); b.setAttribute("aria-pressed", String(f === "battery" ? !S.plugged : f === "storage" ? S.storage >= 97 : !!S.faults[f])); });
    $("ns-sound").setAttribute("aria-pressed", String(!!S.sound)); $("ns-sound").textContent = "Âm báo động: " + (S.sound ? "bật" : "tắt");
  }
  $("ns-cfg").addEventListener("change", function () { E.setCfg(this.value); sync(); });
  $("ns-scen").addEventListener("change", function () { E.setScenario(this.value); });
  $("ns-faults").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var f = b.getAttribute("data-f"), on = b.getAttribute("aria-pressed") !== "true"; E.fault(f, on); sync(); });
  $("ns-speed").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { E.setSpeed(+b.getAttribute("data-x")); sync(); } });
  $("ns-mode").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; E.S.explain = b.getAttribute("data-m") === "1"; scr.classList.toggle("explain", E.S.explain); sync(); if (E.S.explain) box("Đây là gì?", "Chạm vào một vùng trên màn hình hoặc phím cứng."); });
  $("ns-sound").addEventListener("click", function () { E.setSound(!E.S.sound); sync(); });
  $("ns-reset").addEventListener("click", function () { E.resetAll(); lesson = null; renderLessons(); sync(); });
  $("ns-full").addEventListener("click", function () {
    var dev = scr;
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (dev.requestFullscreen) dev.requestFullscreen().catch(function () { dev.classList.toggle("pseudo-full"); }); else dev.classList.toggle("pseudo-full");
  });
  function box(t, b) { $("ns-explain").innerHTML = "<b>" + esc(t) + "</b><br>" + esc(b); }
  var hlEl = null;
  E.hooks.explain = function (a, g, el) {
    var h = HELP[a];
    if (a === "m.view") h = [HELP[a][0], HELP[a][1] + " " + (SCREENHELP[E.S.view] || "")];
    if (!h) h = ["Nút trên màn hình", "Chuyển sang Thực hành để xem nút này làm gì."];
    box(h[0], h[1]); hlEl = el; drawHL();
  };

  var lesson = null;
  function renderLessons() {
    var b = $("ns-lessons");
    if (!lesson) { b.innerHTML = '<span class="side-kicker">Bài hướng dẫn</span><ol class="hm-les">' + LESSONS.map(function (l, i) { return '<li><button type="button" data-l="' + i + '"><span class="pl-n">' + (i + 1) + "</span><span>" + esc(l.title) + "</span></button></li>"; }).join("") + "</ol>"; return; }
    var L = LESSONS[lesson.i], st = L.steps[lesson.s];
    b.innerHTML = '<span class="side-kicker">Bài ' + (lesson.i + 1) + " · bước " + (lesson.s + 1) + "/" + L.steps.length + "</span><h3>" + esc(L.title) + '</h3><p class="hm-step">' + esc(st.t) + "</p>" +
      '<div class="ctl-row">' + (st.btn ? '<button type="button" class="ctl-b pri" id="ns-sbtn">' + esc(st.btn[0]) + "</button>" : "") + (st.end ? '<button type="button" class="ctl-b pri" id="ns-exit">Hoàn thành</button>' : '<button type="button" class="ctl-b" id="ns-skip">Bỏ qua bước</button><button type="button" class="ctl-b" id="ns-exit">Thoát bài</button>') + "</div>";
    if (st.btn) $("ns-sbtn").onclick = function () { st.btn[1](); E.render(); check(); };
    $("ns-exit").onclick = function () { lesson = null; renderLessons(); drawHL(); };
    if ($("ns-skip")) $("ns-skip").onclick = next;
  }
  $("ns-lessons").addEventListener("click", function (e) { var b = e.target.closest("button[data-l]"); if (!b) return; lesson = { i: +b.getAttribute("data-l"), s: 0 }; if (E.S.explain) { E.S.explain = false; scr.classList.remove("explain"); sync(); } renderLessons(); drawHL(); scr.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
  function next() { var L = LESSONS[lesson.i]; if (lesson.s < L.steps.length - 1) lesson.s++; renderLessons(); drawHL(); }
  function check() { if (!lesson) return; var st = LESSONS[lesson.i].steps[lesson.s]; if (st.check && st.check(E.S)) next(); }
  E.hooks.action = function (a, g) {
    if (!lesson) return;
    var st = LESSONS[lesson.i].steps[lesson.s];
    if (st.done && st.done.a === a && (st.done.g == null || String(st.done.g) === String(g))) { next(); return; }
    check();
  };
  E.hooks.tick = function () { check(); };
  function drawHL() {
    var svg = scr.querySelector("svg"); if (!svg) return;
    var g = svg.querySelector("#hl"); if (!g) return;
    var el = null, outer = false;
    if (lesson) {
      var st = LESSONS[lesson.i].steps[lesson.s], tg = st.tg;
      if (typeof tg === "function") tg = tg(E.S);
      if (tg) el = svg.querySelector('[data-a="' + tg[0] + '"]' + (tg[1] != null ? '[data-g="' + tg[1] + '"]' : ""));
    } else if (E.S.explain && hlEl) {
      var a = hlEl.getAttribute("data-a"), gg = hlEl.getAttribute("data-g");
      el = svg.querySelector('[data-a="' + a + '"]' + (gg != null ? '[data-g="' + gg + '"]' : ""));
    }
    var og = svg.querySelector("#hl-outer"); if (og) og.parentNode.removeChild(og);
    if (!el) { g.innerHTML = ""; return; }
    try {
      var b = el.getBBox(), r = '<rect x="' + (b.x - 6) + '" y="' + (b.y - 6) + '" width="' + (b.width + 12) + '" height="' + (b.height + 12) + '" rx="8" fill="none" stroke="#ff9f1c" stroke-width="5" class="hl-pulse" pointer-events="none"/>';
      outer = !!(el.getAttribute("data-a") || "").match(/^hk\./);
      if (outer) { g.innerHTML = ""; svg.insertAdjacentHTML("beforeend", '<g id="hl-outer">' + r + "</g>"); } else g.innerHTML = r;
    } catch (e) { g.innerHTML = ""; }
  }
  E.hooks.afterRender = function () { drawHL(); };
  renderLessons(); sync();

  /* ---------- cổng kết nối ---------- */
  var PORTS = {
    sockets: { name: "Mặt cắm cáp", w: 1100, h: 330, hot: [
      [1, 120, 180, "pO2 (cổng quang ST, tím)", "Cáp LWL của catheter NEUROVENT-PTO, đo áp lực oxy mô não. Chỉ có trên NeuroSmart logO (REF 095294-001). Lau sạch đầu ST khi biên độ pO2 thấp (T13, T19).", "Cable LWL 095657-001"],
      [2, 220, 150, "P1/T1 (vòng vàng)", "Áp lực và nhiệt độ xâm lấn kênh 1: catheter RAUMEDIC qua ICP-TEMP-Cable hoặc Cable PTO, hoặc cảm biến huyết áp qua Transducercable. Cắm đầu có vạch vàng.", "ICP-TEMP-Cable 094328-001 · Cable PTO 095624-001"],
      [3, 320, 150, "P2/T2 (vòng vàng)", "Kênh 2, giống P1/T1. Thường dùng cho cảm biến huyết áp động mạch (ART) hoặc CVP; cần chọn vị trí đo và zero thông thường.", "Transducercable DATALOGGER"],
      [4, 420, 150, "P-tel (đen)", "Nối Reader TDT1 readP để đo ICP từ xa với NEUROVENT-P-tel (ICPT). Khoảng cách anten tối đa 17 mm. Cắm đầu có vạch đen.", "Reader TDT1 readP 096524-001"],
      [5, 520, 120, "Out1", "Ngõ ra analog áp lực sang đầu vào IBP của monitor đầu giường (5 µV/V/mmHg). Cài trong nút Forward.", "Cable DATALOGGER (theo monitor)"],
      [6, 520, 210, "Out2", "Ngõ ra analog thứ hai, như Out1.", "Cable DATALOGGER"],
      [7, 620, 180, "Rec (xanh lá)", "Ngõ ra điện áp 0–5 V cho áp lực (10 mV/mmHg, 0 V = −100 mmHg) hoặc nhiệt độ (15 mV/0.1 °C, 0 V = 15 °C).", "NeuroSmart Rec-BNC Cable 096096-001"],
      [8, 740, 150, "USB (USB-A)", "Cắm USB để xuất dữ liệu đo và logfile.", "USB stick"],
      [9, 850, 150, "PC (USB-B)", "Tải dữ liệu về máy tính hoặc nối CNS Device Interface (Moberg).", "USB Cable 283949-001"],
      [10, 950, 150, "Ethernet", "Chỉ dùng cho bảo trì.", "—"],
      [11, 1040, 150, "Power (đỏ)", "Nguồn từ Power Adapter NeuroSmart 15 V / 2 A. Pin Li-Ion đầy chạy được khoảng 4 giờ; đèn nguồn xanh nhấp nháy khi chạy pin.", "Power Adapter 284037-001"]
    ] },
    front: { name: "Mặt trước (phím cứng)", w: 1100, h: 330, hot: [
      [1, 120, 230, "On/Off", "Bật/tắt máy. Tắt phải xác nhận trên màn hình.", ""],
      [2, 230, 230, "Đèn LED", "Xanh: bình thường. Vàng: ưu tiên thấp (cố định) hoặc trung bình (nhấp nháy). Đỏ nhấp nháy: ưu tiên cao. Đèn nguồn nhỏ nhấp nháy khi chạy pin.", ""],
      [3, 870, 230, "Phím báo động (vàng)", "Bấm ngắn: xác nhận, tắt âm báo động đang có. Giữ > 3 giây: AUDIO PAUSED hoặc AUDIO OFF toàn bộ.", ""],
      [4, 980, 230, "Keylock", "Khóa/mở khóa màn hình cảm ứng.", ""],
      [5, 550, 110, "Màn hình cảm ứng 10 inch", "Vùng số đo, vùng trạng thái (chỉ xem), cột menu bên phải.", ""]
    ] }
  };
  function portSvg(k) {
    var s = '<svg viewBox="0 0 1100 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NeuroSmart ' + PORTS[k].name + '">';
    s += '<rect x="20" y="20" width="1060" height="290" rx="40" fill="#1f63b8"/>';
    if (k === "sockets") {
      s += '<rect x="70" y="70" width="1000" height="190" rx="14" fill="#cfd3d7" stroke="#8e939a"/>';
      function sock(x, y, r, ring, inner) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + ring + '" stroke="#555" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.62) + '" fill="' + (inner || "#9aa0a6") + '" stroke="#555"/>'; }
      s += sock(120, 180, 18, "#8e7cc3", "#c9c1e6") + sock(220, 150, 30, "#f2d21b") + sock(320, 150, 30, "#f2d21b") + sock(420, 150, 30, "#2b2b2b", "#777") + sock(520, 120, 24, "#a7adb3") + sock(520, 210, 24, "#a7adb3") + sock(620, 180, 26, "#3ecf5b");
      s += '<rect x="710" y="132" width="60" height="36" rx="3" fill="#888" stroke="#444" stroke-width="2"/><rect x="720" y="142" width="40" height="12" fill="#333"/>';
      s += '<rect x="825" y="125" width="50" height="50" rx="4" fill="#888" stroke="#444" stroke-width="2"/><path d="M835 140 h30 v20 h-6 v6 h-18 v-6 h-6 Z" fill="#333"/>';
      s += '<rect x="920" y="120" width="62" height="60" rx="4" fill="#666" stroke="#333" stroke-width="2"/><rect x="930" y="134" width="42" height="30" fill="#222"/>';
      s += sock(1040, 150, 26, "#e8312f", "#f5b3b3");
      [["pO₂", 120, 226], ["P1/T1", 220, 205], ["P2/T2", 320, 205], ["P-tel", 420, 205], ["Out1", 470, 125], ["Out2", 470, 215], ["Rec", 620, 230], ["USB", 740, 200], ["PC", 850, 200], ["⧉", 951, 205], ["Power", 1040, 200]].forEach(function (l) { s += '<text x="' + l[1] + '" y="' + l[2] + '" text-anchor="middle" font-size="18" font-family="Roboto, Arial" fill="#333">' + l[0] + "</text>"; });
    } else {
      s += '<rect x="90" y="40" width="920" height="150" rx="6" fill="#111"/><rect x="100" y="50" width="900" height="130" fill="#000"/><text x="550" y="125" text-anchor="middle" font-size="26" fill="#9aa0a6" font-family="Roboto, Arial">Touch display</text>';
      s += '<rect x="70" y="200" width="960" height="66" rx="8" fill="#c9ccd0" stroke="#8e939a"/>';
      s += '<rect x="96" y="206" width="52" height="52" rx="6" fill="#e8eaec" stroke="#555"/><circle cx="122" cy="232" r="13" fill="none" stroke="#222" stroke-width="3"/><path d="M122 214 v16" stroke="#222" stroke-width="3"/>';
      s += '<path d="M230 210 L254 254 H206 Z" fill="#e8eaec" stroke="#555" stroke-width="2"/><circle cx="230" cy="240" r="7" fill="#3ecf5b"/>';
      s += '<text x="550" y="242" text-anchor="middle" font-size="24" font-weight="700" fill="#41464d" font-family="Roboto, Arial">NeuroSmart logO</text>';
      s += '<rect x="844" y="206" width="52" height="52" rx="6" fill="#f4e21c" stroke="#555"/><rect x="954" y="206" width="52" height="52" rx="6" fill="#e8eaec" stroke="#555"/><rect x="969" y="230" width="22" height="20" rx="3" fill="#222"/><path d="M973 230 v-6 a7 7 0 0 1 14 0 v6" stroke="#222" stroke-width="3" fill="none"/>';
    }
    return s + "</svg>";
  }
  var pv = "sockets", psel = 2;
  function renderPorts() {
    var tabs = $("ns-port-tabs"); if (!tabs) return;
    tabs.innerHTML = Object.keys(PORTS).map(function (k) { return '<button type="button" role="tab" aria-selected="' + (k === pv) + '" data-v="' + k + '">' + PORTS[k].name + "</button>"; }).join("");
    var V = PORTS[pv];
    $("ns-port-stage").innerHTML = '<div class="port-view">' + portSvg(pv) + V.hot.map(function (h) { return '<button type="button" class="port-hot' + (h[0] === psel ? " on" : "") + '" style="left:' + (h[1] / V.w * 100) + "%;top:" + (h[2] / V.h * 100) + '%" data-p="' + h[0] + '" aria-label="' + esc(h[3]) + '"><span>' + h[0] + "</span></button>"; }).join("") + "</div>";
    var cur = V.hot.filter(function (h) { return h[0] === psel; })[0] || V.hot[0];
    $("ns-port-detail").innerHTML = '<span class="pd-kicker">' + esc(V.name) + " · " + cur[0] + "</span><h3>" + esc(cur[3]) + "</h3><p>" + esc(cur[4]) + "</p>" + (cur[5] ? '<span class="pd-code">' + esc(cur[5]) + "</span>" : "");
    $("ns-port-list").innerHTML = V.hot.map(function (h) { return '<li><button type="button" data-p="' + h[0] + '" aria-pressed="' + (h[0] === psel) + '"><span class="pl-n">' + h[0] + "</span>" + esc(h[3]) + "</button></li>"; }).join("");
  }
  if ($("ns-port-tabs")) {
    $("ns-port-tabs").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { pv = b.getAttribute("data-v"); psel = 1; renderPorts(); } });
    $("ns-port-stage").addEventListener("click", function (e) { var b = e.target.closest("button[data-p]"); if (b) { psel = +b.getAttribute("data-p"); renderPorts(); } });
    $("ns-port-list").addEventListener("click", function (e) { var b = e.target.closest("button[data-p]"); if (b) { psel = +b.getAttribute("data-p"); renderPorts(); } });
    renderPorts();
  }

  /* ---------- bảng tra ---------- */
  var ref = $("ns-ref");
  if (ref) {
    var L = E.LIM, rows = Object.keys(L).map(function (k) { var l = L[k]; return "<tr><th scope=\"row\">" + esc(l.lab) + "</th><td>" + l.u + "</td><td>" + l.lo + "</td><td>" + l.hi + "</td><td>" + (l.on ? "Có" : "Không") + "</td><td>" + l.r[0] + " … " + l.r[1] + "</td><td>" + l.d + "</td><td>" + (l.pr === "hi" ? "Cao (đỏ)" : "Trung bình (vàng)") + "</td></tr>"; }).join("");
    ref.innerHTML = '<h3 class="ref-h">Ngưỡng báo động mặc định (Bảng 16)</h3><div class="ref-wrap"><table class="ref-tbl"><thead><tr><th>Vị trí đo</th><th>Đơn vị</th><th>Ngưỡng dưới</th><th>Ngưỡng trên</th><th>Bật báo động</th><th>Dải chỉnh</th><th>Khoảng cách tối thiểu</th><th>Mức ưu tiên</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<p class="port-note">Báo động khi vượt ngưỡng 6 giây trong khoảng 10 giây. Ưu tiên cao: mọi áp lực trừ CPP. Ưu tiên trung bình: CPP, nhiệt độ, lỗi cảm biến.</p>' +
      '<h3 class="ref-h">Thang hiển thị (Bảng 9–12)</h3><div class="ref-wrap"><table class="ref-tbl"><thead><tr><th>Vị trí đo</th><th>Setup 1</th><th>Setup 2</th><th>Setup 3</th></tr></thead><tbody>' +
      [["ICP1/2, ICPT (mmHg)", "0–50", "0–20", "-20–100"], ["ART (mmHg)", "50–150", "75–150", "50–200"], ["CVP (mmHg)", "0–20", "0–20", "0–50"], ["pO2 (mmHg)", "0–60", "0–20", "0–100"], ["T1/T2 (°C, trend)", "35–40", "35–39", "35–45"], ["CPP (mmHg, trend)", "50–150", "50–150", "50–150"]].map(function (r) { return "<tr><th scope=\"row\">" + r[0] + "</th><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td></tr>"; }).join("") + "</tbody></table></div>" +
      '<h3 class="ref-h">Thông số đo (mục 8.1)</h3><div class="ref-wrap"><table class="ref-tbl"><thead><tr><th>Kênh</th><th>Vị trí đo</th><th>Dải đo</th><th>Độ phân giải</th><th>Độ chính xác</th><th>Tần số mẫu</th></tr></thead><tbody>' +
      [["Áp lực xâm lấn (2 kênh)", "ICP1, ICP2, ART, CVP", "-40 … +400 mmHg", "0.1 mmHg", "1 mmHg (máy) + 1 mmHg (catheter)", "100 Hz"], ["Áp lực từ xa (1 kênh)", "ICPT", "-40 … +400 mmHg", "1 mmHg", "±2 mmHg", "5 Hz"], ["Nhiệt độ (2 kênh)", "T1, T2", "15 … 45 °C", "0.01 °C", "±0.1 K (25–45 °C)", "1 Hz"], ["Áp lực oxy mô (1 kênh, logO)", "pO2", "0 … 200 mmHg", "0.1 mmHg", "±3% hoặc ±2.5 mmHg (< 120 mmHg)", "1 Hz"]].map(function (r) { return "<tr><th scope=\"row\">" + r[0] + "</th><td>" + r.slice(1).join("</td><td>") + "</td></tr>"; }).join("") + "</tbody></table></div>" +
      '<h3 class="ref-h">PRx, ORx, CPPopt (mục 3.8)</h3><div class="ref-wrap"><table class="ref-tbl"><tbody>' +
      [["PRx", "Hệ số tương quan Pearson giữa ICP và ART, trung bình 10 giây, cửa sổ trượt 5 phút, cập nhật mỗi phút. Giá trị đầu tiên sau 5 phút."], ["ORx", "Tương quan giữa pO2 và CPP, trung bình 10 giây, cửa sổ 1 giờ. Giá trị đầu tiên sau 1 giờ. Cần ICP, ART và pO2."], ["CPPopt", "PRx trung bình theo nhóm CPP 5 mmHg, đường hồi quy bậc 2 hoặc 4; CPPopt là điểm thấp nhất. Dự báo đầu tiên sau 30 phút; dữ liệu 4, 6, 8 hoặc 12 giờ; cập nhật mỗi phút."], ["AUDIO PAUSED", "Số liệu trong thời gian tạm tắt âm không dùng để tính PRx, ORx, CPPopt."]].map(function (r) { return "<tr><th scope=\"row\">" + r[0] + '</th><td class="ref-d">' + r[1] + "</td></tr>"; }).join("") + "</tbody></table></div>" +
      '<p class="port-note">Theo HDSD RAUMED NeuroSmart zwo-541 Rev 3 (2022-05-03), GUI g3.22.</p>';
  }

  /* ---------- thông báo lỗi ---------- */
  var ERR = [
    ["P01", "Sinh lý", "Áp lực đo ở P1/P2 ngoài ngưỡng đặt.", "Đánh giá bệnh nhân, kiểm tra ngưỡng."],
    ["P02", "Sinh lý", "Nhiệt độ T1/T2 ngoài ngưỡng đặt.", "Đánh giá bệnh nhân, kiểm tra ngưỡng."],
    ["P03", "Sinh lý", "CPP tính được ngoài ngưỡng đặt.", "Đánh giá MAP và ICP."],
    ["P04", "Sinh lý", "pO2 đo được ngoài ngưỡng đặt.", "Đánh giá oxy hóa não, kiểm tra catheter."],
    ["S01", "Cảm biến", "Cảm biến áp lực P1/P2 đã bị rút.", "Xác nhận OK. Nếu không rút, có thể cảm biến hỏng: kiểm tra và thay."],
    ["S03", "Cảm biến", "Cảm biến nhiệt T1/T2 đã bị rút.", "Xác nhận OK. Nếu không rút, kiểm tra và thay cảm biến."],
    ["S04", "Cảm biến", "Cảm biến pO2 đã bị rút.", "Xác nhận OK. Nếu không rút, kiểm tra và thay cảm biến."],
    ["S05", "Cảm biến", "Mất kết nối với NEUROVENT-P-tel, có thể ngoài tầm Reader.", "Kiểm tra và chỉnh vị trí Reader."],
    ["S06", "Cảm biến", "Reader bị tách khỏi máy.", "Nếu không tháo Reader, có thể Reader hỏng."],
    ["S08", "Cảm biến", "Catheter đa thông số ICP1/2 ở P1/2 bị rút khỏi máy.", "Xác nhận OK. Nếu không rút, kiểm tra và thay cảm biến."],
    ["S09", "Cảm biến", "Giá trị đo không đổi; catheter có thể hỏng hoặc nối sai.", "Kiểm tra sóng có dao động theo mạch; nếu không, có thể cảm biến hỏng."],
    ["S10", "Cảm biến", "Không zero được, áp lực thay đổi hơn 2 mmHg khi zero.", "Giữ áp lực ổn định rồi zero lại."],
    ["T01", "Kỹ thuật", "Lỗi bên trong kênh áp lực P1/P2.", "Rút cảm biến, dùng kênh khác; liên hệ bảo trì."],
    ["T02", "Kỹ thuật", "Lỗi bên trong kênh nhiệt T1/T2.", "Liên hệ bảo trì."],
    ["T04", "Kỹ thuật", "Lỗi khi lưu dữ liệu, không ghi tiếp được.", "Tắt/bật máy, xóa toàn bộ bộ nhớ; liên hệ bảo trì."],
    ["T05", "Kỹ thuật", "Pin yếu (10%), còn khoảng 30 phút.", "Cắm Power Adapter."],
    ["T10", "Kỹ thuật", "Lỗi module O2 hoặc catheter đa thông số, không đo tiếp được.", "Liên hệ bảo trì."],
    ["T13", "Kỹ thuật", "Biên độ tín hiệu pO2 quá thấp, không bảo đảm độ chính xác.", "Kiểm tra đầu cắm và sợi quang; lau ổ ST trên máy và đầu ST trên catheter."],
    ["T14", "Kỹ thuật", "Lỗi giao tiếp với module oxy.", "Liên hệ bảo trì."],
    ["T17", "Kỹ thuật", "Catheter O2 đang nối bị hỏng.", "Dùng catheter khác."],
    ["T18", "Kỹ thuật", "Lỗi nghiêm trọng module đo O2, kênh không dùng được nữa.", "Liên hệ bảo trì."],
    ["T19", "Kỹ thuật", "Biên độ pO2 ở mức nguy hiểm, không đo được pO2.", "Kiểm tra catheter nối đúng; lau ổ và đầu ST."],
    ["T20", "Kỹ thuật", "Kênh nhiệt hỏng hoặc T2 ngoài dải đo; pO2 tính ở nhiệt độ giả định 37 °C (sai số thêm -0.5 đến +0.3 mmHg).", "Kiểm tra cáp và catheter hoặc tắt T2."],
    ["T22", "Kỹ thuật", "Không xác định được pO2 do lỗi giao tiếp module oxy.", "Rút cảm biến đa thông số và cắm lại; lặp lại thì liên hệ bảo trì."],
    ["T23", "Kỹ thuật", "Catheter có chức năng pO2 nhưng máy không hỗ trợ (bản 095284-001).", "Dùng catheter mà không đo pO2; đo pO2 cần NeuroSmart logO."],
    ["T26", "Kỹ thuật", "Nối nhầm NEUROVENT P-tel khác.", "Tắt máy và bắt đầu phép đo mới nếu muốn đo bằng P-tel này."],
    ["T27", "Kỹ thuật", "Có thể lỗi phần cứng NEUROVENT P-tel.", "Liên hệ bảo trì."],
    ["T28", "Kỹ thuật", "Dữ liệu NEUROVENT P-tel không nhất quán.", "Liên hệ bảo trì."],
    ["T29", "Kỹ thuật", "Phần mềm NEUROVENT P-tel không tương thích.", "Dùng P-tel khác hoặc liên hệ bảo trì."],
    ["T30", "Kỹ thuật", "Dữ liệu Reader không nhất quán.", "Dùng Reader khác."],
    ["T31", "Kỹ thuật", "Phần mềm Reader không tương thích.", "Dùng Reader khác hoặc cập nhật phần mềm."],
    ["T32", "Kỹ thuật", "Thông số hiệu chỉnh trong Reader không tương thích.", "Dùng Reader khác hoặc cập nhật."],
    ["T33", "Kỹ thuật", "Không kết nối được với NEUROVENT P-tel.", "Kiểm tra vị trí anten vòng."],
    ["T34", "Kỹ thuật", "Kênh pO2 đã có; máy chỉ hiển thị một giá trị pO2.", "Dùng một catheter pO2."],
    ["T35", "Kỹ thuật", "P1/P2 tự kiểm tra thất bại.", "Liên hệ bảo trì."],
    ["T36", "Kỹ thuật", "Lỗi đọc lại ngõ Rec, đã tắt truyền ra Rec.", "Liên hệ bảo trì."],
    ["T37", "Kỹ thuật", "Lỗi thời gian hệ thống.", "Kiểm tra và chỉnh ngày giờ (ở màn Welcome)."],
    ["T50", "Kỹ thuật", "Khởi động lại bất ngờ, phép đo tiếp tục.", "Theo dõi; báo bảo trì nếu lặp lại."],
    ["T51", "Kỹ thuật", "Lỗi pin.", "Liên hệ bảo trì."],
    ["T52", "Kỹ thuật", "Pin hỏng, cần thay.", "Liên hệ bảo trì."],
    ["T53", "Kỹ thuật", "Loa hỏng.", "Liên hệ bảo trì."],
    ["T54", "Kỹ thuật", "Còi (piezo) hỏng.", "Liên hệ bảo trì."],
    ["T55", "Kỹ thuật", "Lỗi thiết bị bên trong.", "Tự kiểm tra hoặc khởi động lại; lặp lại thì liên hệ bảo trì."],
    ["T56", "Kỹ thuật", "Lỗi dữ liệu bên trong.", "Tự kiểm tra hoặc khởi động lại; lặp lại thì liên hệ bảo trì."],
    ["T57", "Kỹ thuật", "Lỗi CPU bên trong.", "Tự kiểm tra hoặc khởi động lại; lặp lại thì liên hệ bảo trì."],
    ["T58", "Kỹ thuật", "Lỗi dữ liệu bên trong.", "Tự kiểm tra hoặc khởi động lại; lặp lại thì liên hệ bảo trì."],
    ["T59", "Kỹ thuật", "Tự kiểm tra hệ thống thất bại.", "Khởi động lại; lặp lại thì liên hệ bảo trì."],
    ["T60", "Kỹ thuật", "Lỗi trạng thái hệ thống.", "Khởi động lại; lặp lại thì liên hệ bảo trì."],
    ["T99", "Kỹ thuật", "Bộ nhớ gần đầy; dữ liệu cũ nhất sẽ bị ghi đè.", "Lưu dữ liệu về máy tính rồi xóa dữ liệu trên máy."]
  ];
  var list = $("ns-err-list");
  if (list) {
    var q = $("ns-err-q"), fb = $("ns-err-f"), f = "";
    var draw = function () {
      var k = (q.value || "").toLowerCase();
      var rows = ERR.filter(function (e) { return (!f || e[0].charAt(0) === f) && (!k || e.join(" ").toLowerCase().indexOf(k) >= 0); });
      list.innerHTML = rows.length ? rows.map(function (e) { var kind = e[0].charAt(0) === "T" ? "fault" : e[0].charAt(0) === "S" ? "alert" : "alarm"; return '<article class="err ' + kind + '"><header><span class="err-k">' + esc(e[1]) + "</span><h3>" + esc(e[0]) + "</h3></header><dl><dt>Ý nghĩa</dt><dd>" + esc(e[2]) + "</dd><dt>Xử lý</dt><dd>" + esc(e[3]) + "</dd></dl></article>"; }).join("") : '<p class="port-note">Không có mã khớp.</p>';
    };
    q.addEventListener("input", draw);
    fb.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; f = b.getAttribute("data-f"); [].forEach.call(fb.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); }); draw(); });
    draw();
  }

  /* ---------- hai phần + mục con ---------- */
  var partBtns = document.querySelectorAll("[data-ns-part]"), subBtns = document.querySelectorAll("[data-ns-sub]");
  function showPart(p) {
    partBtns.forEach(function (b) { b.setAttribute("aria-selected", String(b.getAttribute("data-ns-part") === p)); });
    document.querySelectorAll("[data-ns-partpanel]").forEach(function (el) { el.hidden = el.getAttribute("data-ns-partpanel") !== p; });
  }
  function showSub(id) {
    subBtns.forEach(function (b) { b.setAttribute("aria-current", b.getAttribute("data-ns-sub") === id ? "page" : "false"); });
    document.querySelectorAll("[data-ns-panel]").forEach(function (el) { el.hidden = el.getAttribute("data-ns-panel") !== id; });
    try { history.replaceState(null, "", "#" + id); } catch (e) { }
  }
  partBtns.forEach(function (b) { b.addEventListener("click", function () { var p = b.getAttribute("data-ns-part"); showPart(p); try { history.replaceState(null, "", "#" + (p === "lam-sang" ? "lam-sang" : "man-hinh")); } catch (e) { } }); });
  subBtns.forEach(function (b) { b.addEventListener("click", function () { showSub(b.getAttribute("data-ns-sub")); }); });
  var h = (location.hash || "").replace("#", "");
  if (h === "lam-sang") showPart("lam-sang");
  else if (h && document.querySelector('[data-ns-panel="' + h + '"]')) showSub(h);
})();
