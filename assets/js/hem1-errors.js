/* Bác sĩ Hồi sức — tra thông báo lỗi HEM1 (chọn lọc từ chương 15 HDSD v7.7, tóm tắt tiếng Việt). */
(function () {
  "use strict";
  var list = document.getElementById("err-list");
  if (!list) return;
  // [thông báo, nhóm, nguyên nhân có thể, xử lý gợi ý]
  var ERR = [
    ["Alarm: <parameter> – below/above alarm limit", "Báo động sinh lý", "Giá trị thông số ra ngoài ngưỡng báo động thấp/cao (vùng đỏ). CO, CI, SV, SVI, MAP, ScvO2/SvO2 dưới ngưỡng là ưu tiên cao.", "Đánh giá bệnh nhân. Kiểm tra ngưỡng có phù hợp không (chạm vào số trên ô để mở Alarms/Targets). Tạm tắt âm 2 phút bằng Silence nếu đang xử lý."],
    ["HPI High Alert (popup)", "HPI", "HPI > 85 hai lần cập nhật liên tiếp (40 giây) hoặc HPI = 100.", "Bấm Review để mở màn hình phụ HPI, xem nhóm tiền tải, hậu tải, co bóp. Không điều trị chỉ dựa vào HPI; đánh giá huyết động trước khi can thiệp."],
    ["Fault: Cable Port <#> – Pressure Sensor Disconnected", "Cáp áp lực", "Rút cảm biến khi đang theo dõi; không nhận kết nối cáp; cáp hoặc cảm biến hỏng.", "Kiểm tra kết nối catheter và cảm biến, xem chân cắm bị cong/thiếu. Thay cáp áp lực hoặc cảm biến CO/áp lực nếu còn lỗi."],
    ["Fault: Cable Port <#> – Incompatible Pressure Sensor", "Cáp áp lực", "Cảm biến không phải của Edwards; cáp hoặc cảm biến hỏng.", "Dùng đúng cảm biến Edwards (FloTrac, Acumen IQ, TruWave). Kiểm tra chân cắm, thay cảm biến/cáp."],
    ["Fault: Cable Port <#> – Pressure Waveform Not Stable", "Cáp áp lực", "Sóng động mạch không đủ để đo chính xác: đường áp lực có vấn đề, huyết áp quá cao/quá thấp, đang flush.", "Kiểm tra toàn hệ thống từ bệnh nhân đến túi áp lực: catheter gập hay tắc, khóa ba chạc đúng vị trí, cảm biến ngang trục tĩnh mạch, zero lại, túi áp lực bơm đủ và dịch flush ≥ 1/4. Làm Square Wave Test."],
    ["Fault: Check Arterial Waveform", "Áp lực động mạch", "Sóng động mạch kém kéo dài; đường theo dõi không toàn vẹn; tâm thu quá cao hoặc tâm trương quá thấp.", "Như trên: kiểm tra catheter, khóa, mức cảm biến, zero, túi áp lực; Square Wave Test. Có thể xem sóng ở màn Zero & Waveform."],
    ["Fault: Arterial Waveform Compromised", "Áp lực động mạch", "Cáp/cảm biến hỏng, áp lực mạch thấp do bệnh nhân, cảm biến lệch trục tĩnh mạch.", "Kiểm tra hệ thống áp lực và mức cảm biến, zero lại. Cân nhắc Non-Pulsatile Mode (ví dụ khi chạy tim phổi máy). Thay cáp/cảm biến nếu cần."],
    ["Fault: Arterial Pressure Disconnected", "Áp lực động mạch", "Áp lực động mạch thấp và không có mạch; catheter tuột; không nhận kết nối cáp.", "Kiểm tra kết nối catheter động mạch và giữa cáp áp lực với cảm biến. Thay cáp hoặc cảm biến nếu còn lỗi."],
    ["Alert: Pulse Pressure Low", "Áp lực động mạch", "Đường theo dõi áp lực có vấn đề hoặc bệnh nhân có áp lực mạch thấp.", "Đánh giá hệ thống áp lực như với Check Arterial Waveform; đánh giá bệnh nhân."],
    ["Alert: Cable Port <#> – Release Pressure Cable Zero Button", "Cáp áp lực", "Nút zero trên cáp bị giữ quá 10 giây; cáp hỏng.", "Thả nút zero, kiểm tra nút bật lại bình thường. Thay cáp áp lực nếu kẹt."],
    ["Alert: SVR – Analog Input CVP Pressure Signal Loss", "SVR", "Cổng analog chưa cài nhận CVP; không có cáp analog; tín hiệu sai; monitor ngoài lỗi.", "Kiểm tra cài đặt điện áp analog và cáp nối monitor đầu giường. Nếu không có nguồn CVP, nhập CVP tay (Clinical Tools → Enter CVP); máy dùng 5 mmHg khi không có nguồn nào."],
    ["Fault: CO – Check Thermal Filament Connection", "Swan-Ganz CO", "Đầu nối sợi nhiệt catheter không nhận; cáp CCO hỏng.", "Kiểm tra sợi nhiệt nối chắc vào cáp CCO bệnh nhân. Chạy Patient CCO Cable Test, thay cáp hoặc catheter nếu cần."],
    ["Fault: CO – Check Thermistor Connection", "Swan-Ganz CO", "Đầu nối thermistor không nhận; nhiệt độ máu ngoài khoảng đo.", "Kiểm tra thermistor nối chắc, nhiệt độ máu 15–45 °C. Thay cáp/catheter nếu cần."],
    ["Fault: CO – Thermal Signal Loss", "Swan-Ganz CO", "Tín hiệu nhiệt máy nhận được quá nhỏ để xử lý: catheter sai vị trí, thiết bị ép chi ngắt quãng gây nhiễu.", "Xác nhận vị trí catheter trong động mạch phổi (sóng PA, X-quang), kiểm tra lại sau khi nhiệt độ ổn định. Tiếp tục CO khi tín hiệu tốt."],
    ["Fault: CO – Cardiac Output < 1.0 L/min", "Swan-Ganz CO", "CO đo được dưới 1.0 L/min.", "Xử trí theo phác đồ để tăng CO; tiếp tục theo dõi."],
    ["Fault: CO – Blood Temp Out of Range (<31 °C or >41 °C)", "Swan-Ganz CO", "Nhiệt độ máu < 31 °C hoặc > 41 °C.", "Kiểm tra vị trí catheter. Tiếp tục CO khi nhiệt độ máu về trong khoảng."],
    ["Fault: Oximetry Cable Disconnected", "Oxy máu tĩnh mạch", "Cáp oxy không nối chắc với máy hoặc chân cắm hỏng.", "Kiểm tra cáp oxy và catheter nối chắc, xem chân cắm. Rút ra cắm lại; thay cáp nếu còn lỗi."],
    ["Finger Cuff <#> – No Signal Detected – Low Perfusion – Restarting", "ClearSight", "Không đo được sóng thể tích ngón tay khi khởi động, có thể do co mạch.", "Để máy tự xử lý; làm ấm tay; đổi sang ngón khác."],
    ["Fault: HRS Disconnected", "ClearSight", "Cảm biến tham chiếu tim (HRS) bị rút trong lúc đo.", "Kiểm tra kết nối HRS; cắm lại và hiệu chuẩn HRS."],
    ["Fault: Continuous Monitoring Has Reached 72 Hour Limit", "ClearSight", "Đo liên tục trên cùng một tay đã đạt giới hạn thời gian.", "Chuyển bao ngón sang tay đối diện rồi tiếp tục đo."],
    ["Fault: Module Slot <#> – Hardware Failure", "Hệ thống", "Module cắm không đúng; tiếp xúc ở khe hoặc module hỏng.", "Rút ra cắm lại module, kiểm tra chân cắm bị cong/gãy. Đổi sang khe khác; liên hệ hỗ trợ kỹ thuật nếu còn lỗi."],
    ["Fault: Internal System Failure", "Hệ thống", "Lỗi hệ thống bên trong.", "Tắt máy rồi bật lại. Liên hệ hỗ trợ kỹ thuật nếu còn lỗi."],
    ["Fault: Battery Depleted", "Hệ thống", "Pin đã cạn, máy sắp tắt nếu không có nguồn ngoài.", "Cắm máy vào nguồn điện ngoài để không mất nguồn và tiếp tục theo dõi."],
    ["Alert: Low Battery", "Hệ thống", "Pin còn dưới 20% và sẽ hết trong khoảng 8 phút.", "Cắm máy vào nguồn điện ngoài."],
    ["Alert: Battery Disconnected", "Hệ thống", "Không nhận pin đã lắp trước đó; tiếp xúc pin kém.", "Kiểm tra pin lắp đúng trong khoang pin (mặt phải); thay pin nếu cần."],
    ["Fault: System Temperature Too High - Shutdown Imminent", "Hệ thống", "Nhiệt độ trong máy quá cao, máy có thể tắt.", "Đặt máy xa nguồn nhiệt, khe tản nhiệt thông thoáng, mặt sau không bị che."],
    ["Fault: Pressure-Out – Hardware Failure", "Hệ thống", "Cáp Pressure-Out cắm không đúng hoặc tiếp xúc kém.", "Cắm lại cáp Pressure-Out (cổng 9 mặt sau), siết hai vít. Kiểm tra chân cắm; thay cáp nếu còn lỗi."]
  ];
  var q = document.getElementById("err-q"), fb = document.getElementById("err-f"), f = "";
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function draw() {
    var k = (q.value || "").toLowerCase();
    var rows = ERR.filter(function (e) { return (!f || e[0].indexOf(f) >= 0) && (!k || e.join(" ").toLowerCase().indexOf(k) >= 0); });
    list.innerHTML = rows.length ? rows.map(function (e) {
      var kind = e[0].indexOf("Fault") === 0 ? "fault" : e[0].indexOf("Alert") === 0 ? "alert" : "alarm";
      return '<article class="err ' + kind + '"><header><span class="err-k">' + esc(e[1]) + '</span><h3>' + esc(e[0]) + '</h3></header><dl><dt>Nguyên nhân có thể</dt><dd>' + esc(e[2]) + '</dd><dt>Xử lý gợi ý</dt><dd>' + esc(e[3]) + "</dd></dl></article>";
    }).join("") : '<p class="port-note">Không có thông báo khớp.</p>';
  }
  q.addEventListener("input", draw);
  fb.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; f = b.getAttribute("data-f"); [].forEach.call(fb.children, function (x) { x.setAttribute("aria-pressed", String(x === b)); }); draw(); });
  draw();
})();
