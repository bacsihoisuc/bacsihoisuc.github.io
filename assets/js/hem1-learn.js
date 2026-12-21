/* Bác sĩ Hồi sức — lớp học cho màn hình HEM1: bảng điều khiển, chế độ "Đây là gì?", bài hướng dẫn, bảng tra thông số. */
(function () {
  "use strict";
  var E = window.HEM1S;
  var screenEl = document.getElementById("hem1-screen");
  var side = document.getElementById("hem1-side");
  if (!E || !screenEl) return;

  /* ---------- mô tả thông số ---------- */
  var PINFO = {
    CO: "Cung lượng tim: lượng máu tim bơm mỗi phút (L/min), CO = SV × nhịp. Ở chế độ Minimally-Invasive tính từ dạng sóng động mạch (cảm biến FloTrac/Acumen IQ).",
    CI: "Chỉ số tim = CO / diện tích da (BSA). Đích mặc định của máy 2.0–4.0 L/min/m².",
    SV: "Thể tích nhát bóp (mL/nhịp). Theo dõi xu hướng SV khi bù dịch là cốt lõi của tối ưu huyết động.",
    SVI: "Chỉ số thể tích nhát bóp = SV / BSA. Đích mặc định 30–50 mL/b/m².",
    SVV: "Biến thiên thể tích nhát bóp theo nhịp thở (%). Ở bệnh nhân thở máy kiểm soát, nhịp xoang, SVV ≥ 13% gợi ý còn đáp ứng dịch. Không dùng khi tự thở, loạn nhịp, lồng ngực mở.",
    PPV: "Biến thiên áp lực mạch theo nhịp thở (%). Ý nghĩa và điều kiện dùng giống SVV.",
    SVR: "Sức cản mạch hệ thống = 80 × (MAP − CVP) / CO. Cần CVP: nhập tay (mặc định 5 mmHg), đo qua cổng 2 hoặc analog.",
    SVRI: "Chỉ số sức cản mạch hệ thống = SVR × BSA. Đích mặc định 1970–2390.",
    MAP: "Huyết áp động mạch trung bình. Đích mặc định của máy 70–100 mmHg, báo động đỏ < 60 hoặc > 120.",
    SYSART: "Huyết áp tâm thu động mạch (mmHg).",
    DIAART: "Huyết áp tâm trương động mạch (mmHg).",
    PR: "Tần số mạch (bpm) đếm từ sóng áp lực động mạch.",
    CVP: "Áp lực tĩnh mạch trung tâm. Nếu không có nguồn đo, máy dùng giá trị mặc định 5 mmHg để tính SVR.",
    HPI: "Hypotension Prediction Index (0–100): khả năng sắp xảy ra tụt huyết áp (MAP < 65 mmHg ≥ 1 phút). HPI > 85 hai lần cập nhật liên tiếp (40 giây) hoặc = 100 thì bật cảnh báo. Không chỉnh được ngưỡng, không có vùng đích.",
    Ea: "Eadyn = PPV / SVV: độ đàn hồi động mạch động, giúp đoán MAP có tăng khi bù dịch hay không. Không có báo động.",
    dPdt: "Systolic slope dP/dt: độ dốc tâm thu tối đa của sóng động mạch, ước lượng sức co bóp thất trái. Đích mặc định 480–1300 mmHg/s.",
    ScvO2: "Độ bão hòa oxy máu tĩnh mạch trung tâm (cần cáp oxy HemoSphere và catheter oximetry). Đích mặc định 65–75%.",
    SvO2: "Độ bão hòa oxy máu tĩnh mạch trộn (catheter động mạch phổi). Đích mặc định 65–75%.",
    EDV: "Thể tích cuối tâm trương thất phải (mL), từ module Swan-Ganz với catheter CCOmbo V và tín hiệu ECG.",
    EDVI: "EDV / BSA.",
    RVEF: "Phân suất tống máu thất phải (%), từ module Swan-Ganz.",
    MPAP: "Áp lực động mạch phổi trung bình.", SYSPAP: "Áp lực động mạch phổi tâm thu.", DIAPAP: "Áp lực động mạch phổi tâm trương.",
    iCO: "Cung lượng tim ngắt quãng, đo bằng bolus nhiệt pha loãng: bơm 3–6 lần dịch lạnh/nhiệt độ phòng qua cổng nhĩ phải, máy lấy trung bình các đường cong được chọn.",
    iCI: "iCO / BSA.", iSVR: "SVR tính từ iCO, MAP và CVP tại thời điểm chấp nhận bộ bolus.", iSVRI: "iSVR × BSA.",
    sCO: "STAT CO: giá trị CO nhanh (khoảng 60 giây một lần), phản ánh thay đổi sớm hơn CO trung bình. Chỉ có khi đo CO liên tục bằng Swan-Ganz.",
    sCI: "STAT CI = sCO / BSA.", sEDV: "STAT EDV: thể tích cuối tâm trương thất phải nhanh, cần tín hiệu ECG (HRavg).", sRVEF: "STAT RVEF.",
    CO20s: "CO 20 giây: tính từ sóng áp lực động mạch phổi (PAP) kết hợp CCO, cập nhật mỗi 20 giây. Cần cáp áp lực đo PAP ở cổng 2 và catheter CCOmbo V.",
    CI20s: "CI 20 giây = CO20s / BSA.", SV20s: "SV 20 giây.", SVI20s: "SVI 20 giây.",
    HRavg: "Nhịp tim trung bình lấy từ ECG monitor đầu giường (cáp ECG analog). Cần cho EDV và RVEF.",
    StO2A1: "Độ bão hòa oxy mô (tissue oximetry) đo bằng cảm biến ForeSight trên cáp A, kênh 1. Đích/báo động mặc định 50 / 60 – 85 / 90%. Chạm biểu tượng người để chọn vị trí đặt cảm biến.",
    StO2A2: "StO2 cáp A, kênh 2.", StO2B1: "StO2 cáp B, kênh 1.", StO2B2: "StO2 cáp B, kênh 2."
  };

  /* ---------- "Đây là gì?" ---------- */
  var HELP = {
    "nav.mode": ["Chọn chế độ theo dõi", "Invasive (module Swan-Ganz), Minimally-Invasive (cáp áp lực + cảm biến FloTrac/Acumen IQ) hoặc Non-Invasive (ClearSight). Đổi chế độ sẽ dừng theo dõi hiện tại."],
    "nav.co": ["Start / Stop CO", "Chỉ có ở chế độ Invasive: bắt đầu hoặc dừng đo cung lượng tim liên tục (CCO) bằng sợi nhiệt của catheter Swan-Ganz."],
    "nav.zero": ["Zero & Waveform", "Zero cảm biến áp lực về áp lực khí quyển, xem chất lượng sóng và xuất sóng áp lực sang monitor đầu giường (Pressure-Out)."],
    "nav.interv": ["Intervention Analysis", "Đánh dấu can thiệp (thuốc vận mạch, truyền dịch, tư thế, sự kiện) lên trend để so sánh thông số trước và sau."],
    "nav.wave": ["Hiện/ẩn sóng huyết áp", "Bật dải sóng động mạch thời gian thực phía trên vùng trend, kèm SYS/DIA và MAP."],
    "nav.gdt": ["GDT Tracking", "Điều trị theo mục tiêu: chọn tối đa 4 thông số và đích, máy tô xanh vùng đích và tính % thời gian trong đích (Time-In-Target)."],
    "nav.patient": ["Patient Data", "Tuổi, giới, chiều cao, cân nặng. BSA tính từ chiều cao, cân nặng để ra các chỉ số CI, SVI, SVRI."],
    "nav.home": ["Home", "Đóng mọi menu, quay về màn hình theo dõi đang chọn."],
    "nav.settings": ["Settings", "Mở menu chính gồm 4 thẻ: Clinical Tools, Select Screens, Settings, Help."],
    "nav.silence": ["Silence Audible Alarms", "Tạm tắt âm báo động 2 phút (máy thật chỉnh 1–5 phút), có đếm ngược. Báo động hình vẫn hiển thị. Bấm lần nữa để bật lại âm."],
    "info.snap": ["Chụp màn hình", "Lưu ảnh màn hình hiện tại. Trên máy thật lưu vào USB; ở đây tải xuống file PNG."],
    "info.bright": ["Độ sáng", "Chỉnh độ sáng màn hình."],
    "info.vol": ["Âm lượng báo động", "Chỉnh âm lượng chuông báo động (0 là tắt). Ở trang này cần bật “Âm báo động” trong bảng điều khiển."],
    "info.lock": ["Khóa màn hình", "Khóa 1, 10, 20 phút hoặc khóa đến khi mở, tránh chạm nhầm khi lau máy hoặc di chuyển. Biểu tượng khóa chuyển đỏ."],
    "info.help": ["Trợ giúp", "Giải thích màn hình đang mở."],
    "info.events": ["Event Review", "Xem lại sự kiện (zero, can thiệp, GDT, FRT, HPI…) và báo động theo thời gian."],
    "info.avg": ["Thời gian lấy trung bình", "CO/Pressure Averaging Time: 5 giây, 20 giây (mặc định) hoặc 5 phút. Ngắn thì nhạy nhưng dao động nhiều hơn."],
    "status": ["Thanh trạng thái", "Hiện báo động, lỗi, cảnh báo. Đỏ: ưu tiên cao; vàng: ưu tiên trung bình; xanh: thông báo. Khi có nhiều thông báo, máy luân phiên 2 giây một lần và ghi n/N."],
    "hpi.open": ["HPI và màn hình phụ HPI", "Mở HPI Secondary Screen: xem quan hệ MAP – CO – SVR – SV – SVV/PPV – dP/dt – Eadyn (Relationship view) hoặc Smart Trends theo nhóm tiền tải, hậu tải, co bóp."],
    "tile.label": ["Tên thông số trên ô", "Chạm vào tên để đổi thông số hiển thị ở ô này. Ô vuông nhỏ cạnh tên là chỉ báo trạng thái: xanh trong đích, vàng ngoài đích, đỏ báo động, trắng không đặt đích."],
    "gauge.label": ["Đồng hồ bán nguyệt", "Main view cho thêm tối đa 4 thông số dạng đồng hồ. Chạm tên để đổi thông số."],
    "tscale.open": ["Thang thời gian", "Chạm trục thời gian để chọn khoảng hiển thị trend: 5 phút đến 2 giờ."],
    "scale.open": ["Thang giá trị", "Chạm trục dọc để chỉnh giới hạn trên/dưới của thang trend (mặc định theo Bảng D-2 của HDSD)."],
    "menu.tab:tools": ["Clinical Tools", "Công cụ lâm sàng: chọn chế độ, Zero, nhập CVP, máy tính chỉ số dẫn xuất, xem sự kiện, test đáp ứng dịch, dữ liệu bệnh nhân, màn hình phụ HPI, hiệu chuẩn."],
    "menu.tab:screens": ["Select Screens", "Chọn số thông số chính (1–4) và kiểu màn hình theo dõi: 8 màn cổ điển và 3 màn Focused."],
    "menu.tab:settings": ["Settings", "Cài đặt: báo động/đích, thời gian trung bình, hiển thị chỉ số theo BSA, CVP, HPI."],
    "menu.tab:help": ["Help", "Trợ giúp về báo động, phiên bản, giải thích thông số."],
    "scr.n": ["Số thông số chính", "Chọn hiển thị 1 đến 4 ô thông số chính."],
    "scr.view:main": ["Main", "Trend các thông số chính ở trên, thêm 4 đồng hồ bán nguyệt ở dưới: xem được tối đa 8 thông số."],
    "scr.view:trend": ["Graphical Trend", "Đồ thị diễn tiến từng thông số, vùng xanh là đích, mũi tên đỏ là ngưỡng báo động; vạch màu là can thiệp đã đánh dấu."],
    "scr.view:tabular": ["Tabular Trend", "Bảng giá trị theo mốc thời gian, bước 1–60 phút, cuộn ngược để xem lại."],
    "scr.view:split": ["Graphical / Tabular Split", "Nửa trái trend, nửa phải bảng."],
    "scr.view:physio": ["Physiology", "Hình tim – mạch động: dòng chảy theo CO, độ co mạch theo SVR, đường cong Frank-Starling với chỉ báo SVV (điểm uốn ~13%)."],
    "scr.view:cockpit": ["Cockpit", "Quả cầu lớn với vùng đỏ/vàng/xanh, kim chỉ giá trị và % thay đổi 10 phút."],
    "scr.view:relation": ["Physio Relationship", "Cân bằng cung cấp oxy (DO2) và tiêu thụ oxy (VO2): ScvO2/SvO2, CO, SV, nhịp, HGB, SaO2."],
    "scr.view:goal": ["Goal Positioning", "Đồ thị XY của 2 thông số chính đầu tiên: hộp xanh là vùng đích, chấm xanh dương là hiện tại, các vòng nhỏ là lịch sử."],
    "scr.view:fmain": ["Focused Main", "Sóng ART và SYS/DIA (MAP) ở trên, 3 thông số chính tô màu cả ô theo trạng thái, kèm thước dọc."],
    "scr.view:fgraph": ["Focused Graphical Trend", "Sóng ART ở trên, 3 hàng trend kèm ô giá trị tô màu."],
    "scr.view:fchart": ["Focused Charting", "Sóng ART ở trên, bảng giá trị tô màu theo trạng thái."],
    "al.tgt": ["Target", "Bật/tắt vùng đích (vàng – xanh – vàng). Tắt thì chỉ còn ngưỡng báo động đỏ."],
    "al.aud": ["Audible Alarm", "Bật/tắt âm báo cho thông số này. Báo động hình vẫn còn."],
    "al.inc": ["Tăng giá trị ngưỡng", "Các mốc phải theo thứ tự: báo động thấp ≤ đích thấp ≤ đích cao ≤ báo động cao."],
    "al.dec": ["Giảm giá trị ngưỡng", "Các mốc phải theo thứ tự: báo động thấp ≤ đích thấp ≤ đích cao ≤ báo động cao."],
    "al.def": ["Edwards Default", "Trả về ngưỡng mặc định của hãng (Bảng D-4 HDSD)."],
    "al.ok": ["Enter", "Lưu thay đổi."],
    "zero.do": ["Nút zero (-0-)", "Trước khi bấm: đặt cảm biến ngang trục tĩnh mạch (phlebostatic axis), mở khóa ba chạc ra khí trời. Zero xong máy kêu một tiếng và hiện “Zeroed” với giờ. Sau đó xoay khóa về phía bệnh nhân. Trên cáp áp lực cũng có nút zero (giữ 3 giây)."],
    "zero.p2": ["Cổng 2", "Nối thêm cáp áp lực thứ hai với cảm biến TruWave để đo CVP liên tục. Khi đó SVR dùng CVP đo được thay cho giá trị nhập tay."],
    "zero.tx": ["Transmit Waveform", "Gửi sóng áp lực sang monitor đầu giường qua cáp Pressure-Out (cổng 9 mặt sau): ART đỏ, CVP xanh dương, PAP vàng. Zero monitor đầu giường trước khi bật."],
    "gdt.slot": ["Ô Parameter", "Nửa trên: chọn thông số theo dõi. Tối đa 4 thông số."],
    "gdt.target": ["Ô Target", "Nửa dưới: nhập đích với dấu <, ≤, >, ≥ bằng bàn phím. Với SV/SVI có thể bỏ trống để dùng SV Optimization."],
    "gdt.start": ["OK", "Bắt đầu phiên GDT."],
    "gdt.pause": ["Tạm dừng GDT", "Trong lúc tạm dừng, vùng đích chuyển xám và không tính Time-In-Target."],
    "gdt.addtgt": ["SV Optimization", "Bấm rồi chạm vào trend SV tại giá trị tối ưu; máy đặt đích = 90% giá trị đó (đường đứt 10% dưới con trỏ)."],
    "frt.base": ["Start Baseline", "Đo giá trị nền (trung bình nhiều lần đo, 1 phút). Bệnh nhân nằm yên, cùng tư thế."],
    "frt.start": ["START", "PLR: đặt bệnh nhân nằm ngửa, nâng chân 45° trong 5 giây. Bolus: bấm khi bắt đầu truyền."],
    "iv.ok": ["Enter", "Đánh dấu can thiệp tại thời điểm hiện tại."],
    "tool.open:ico": ["iCO (Bolus CO)", "Đo cung lượng tim bằng bolus nhiệt pha loãng qua catheter Swan-Ganz: chọn thể tích dịch, cỡ catheter, hằng số tính toán (Comp Constant), chế độ Auto/Manual rồi bơm 3–6 lần."],
    "tool.open:ccotest": ["Patient CCO Cable Test", "Kiểm tra cáp CCO bệnh nhân trước khi nối catheter: cắm 2 đầu cáp vào cổng test của module Swan-Ganz."],
    "tool.open:oxcal": ["Venous Oximetry Calibration", "Hiệu chuẩn oxy máu tĩnh mạch: in vitro (trước khi đặt catheter), in vivo (theo mẫu khí máu), HGB Update, Recall, Cable Reset, New Catheter."],
    "tool.open:bpcal": ["BP Calibration", "Hiệu chuẩn huyết áp ClearSight theo một huyết áp tham chiếu (ví dụ catheter động mạch). Chỉ có khi dùng 1 bao ngón."],
    "tool.open:hrs": ["HRS Calibration", "Hiệu chuẩn cảm biến tham chiếu tim (Heart Reference Sensor): để 2 đầu HRS ngang nhau, giữ yên rồi bấm Calibrate."],
    "tool.open:cthb": ["ctHb Tools", "Đặt lại mốc ΔctHb (thay đổi hemoglobin toàn phần tại mô) về 0 cho mọi kênh ForeSight."],
    "ox.open": ["Biểu tượng giọt máu", "Mở nhanh màn hiệu chuẩn oxy máu tĩnh mạch. Giọt đỏ: chưa hiệu chuẩn."],
    "sto2.cfg": ["Biểu tượng vị trí cảm biến", "Chọn vị trí đặt cảm biến ForeSight (não trái/phải, vai, cánh tay, sườn, bụng, đùi, bắp chân), người lớn/trẻ em, nhắc kiểm tra da, thời gian lấy trung bình, ΔctHb."],
    "nav.cs": ["Start / Stop ClearSight", "Chế độ Non-Invasive: bắt đầu hoặc dừng đo huyết áp liên tục qua bao ngón tay. Một số cài đặt ClearSight chỉ đổi được khi đã dừng đo."],
    "nav.resume": ["Resume Monitoring", "Thoát Non-Pulsatile Mode, đo CO trở lại."],
    "sil.perm": ["Silence All Alarms Permanently", "Tắt vĩnh viễn mọi âm báo động (cần mật khẩu Super User). Chỉ dùng khi thật cần, ví dụ trong lúc chạy tuần hoàn ngoài cơ thể có người trực máy."],
    "np.ask": ["Non-Pulsatile Mode", "Tạm dừng tính CO khi không có mạch đập (chạy tuần hoàn ngoài cơ thể). Huyết áp vẫn hiển thị và báo động."],
    "set.general": ["General Monitor Settings", "Ngôn ngữ, định dạng ngày giờ, Indexed/Non-Indexed, tô trend theo màu đích, âm lượng."],
    "set.adv": ["Advanced Setup", "Cần mật khẩu Super User: cài thông số (báo động, thang, SVV/PPV, 20 giây, CVP, analog input). Các mục khác cần Secure User hoặc Edwards User."],
    "set.exp": ["Export Data", "Cần mật khẩu: tải dữ liệu theo dõi ra USB, báo cáo ca bệnh, báo cáo GDT, xuất dữ liệu chẩn đoán."],
    "set.demo2": ["Demo Mode", "Hiển thị dữ liệu mô phỏng để đào tạo, không có âm báo động."],
    "set.cs": ["ClearSight", "Cài đặt bao ngón (đơn/đôi, chu kỳ xả áp, chu kỳ đổi bao), HRS tùy chọn, trạng thái cảm biến, hiệu chuẩn HRS."],
    "afm.setup": ["AFM Settings", "Assisted Fluid Management: Surgery Mode, Fluid Strategy 10/15/20%, cách theo dõi dịch (Manual/Fluid Meter), Max Case Vol."],
    "afm.accept": ["Accept", "Chấp nhận gợi ý bolus: chọn loại dịch và thể tích rồi bấm Start khi bắt đầu truyền."],
    "afm.decline": ["Decline", "Từ chối gợi ý; AFM không gợi ý lại trong 5 phút."],
    "afm.user": ["User Bolus", "Báo cho AFM một bolus do bác sĩ tự quyết định, để AFM vẫn phân tích đáp ứng."],
    "afm.stop": ["Stop Bolus", "Bấm khi truyền xong. Ở chế độ Manual nhập thể tích đã truyền."],
    "pt.new": ["New Patient", "Kết thúc phiên hiện tại, nhập dữ liệu bệnh nhân mới."],
    "su.cont": ["Continue Same Patient", "Tiếp tục với dữ liệu bệnh nhân trước khi tắt máy (trong vòng 12 giờ)."],
    "pt.newboot": ["New Patient", "Bắt đầu bệnh nhân mới sau khi bật máy."]
  };
  var SCREENHELP = {
    monitor: "Màn hình theo dõi. Chạm tên thông số để đổi, chạm số để chỉnh báo động/đích, chạm trục để đổi thang. Settings → Select Screens để đổi kiểu màn hình.",
    menu: "Menu Settings. Bốn thẻ ở trên cùng; nút Home trên thanh trái để quay về.",
    psel: "Chọn thông số cho ô. Thông số đang dùng ở chỗ khác sẽ được hoán đổi vị trí.",
    alarm1: "Chỉnh báo động/đích của một thông số: 4 mốc theo thứ tự, ▲▼ để chỉnh, Enter (xanh lá) để lưu, Cancel (đỏ) để bỏ.",
    alarmAll: "Bảng toàn bộ báo động/đích. Chạm vào hàng để chỉnh từng thông số.",
    mode: "Chọn chế độ theo dõi tùy công nghệ đang kết nối.",
    zero: "Zero & Waveform: zero cảm biến, kiểm tra sóng, xuất sóng sang monitor đầu giường.",
    patient: "Dữ liệu bệnh nhân; BSA dùng để tính các chỉ số.",
    dvc: "Máy tính chỉ số dẫn xuất: nhập giá trị đo được để tính SVR, DO2, VO2, CPO, PVR…",
    events: "Xem lại sự kiện và báo động theo thời gian.",
    hpi: "Màn hình phụ HPI: Relationship view và Smart Trends. Nhóm tô đỏ là nhóm có thể là nguyên nhân (tiền tải, hậu tải, co bóp).",
    hpiset: "Cài đặt popup HPI và Smart Trends.",
    gdtmenu: "Menu GDT: chọn thông số (nửa trên) và đích (nửa dưới), OK để bắt đầu.",
    frt: "Fluid Responsiveness Test: đo baseline, làm thử thách (PLR hoặc bolus), xem % thay đổi.",
    ico: "iCO: cài đặt bolus, bơm, xem đường cong, loại đường cong xấu, chấp nhận bộ để có iCO, iCI, iSVR, iSVRI.",
    ccotest: "Patient CCO Cable Test.",
    oxcal: "Hiệu chuẩn oxy máu tĩnh mạch. Chọn ScvO2 hoặc SvO2 trước, rồi chọn kiểu hiệu chuẩn.",
    bpcal: "BP Calibration: Add Measurement, nhập SYS/DIA tham chiếu trong 5 phút, bấm Calibrate.",
    clearsight: "Cài đặt ClearSight: Options, Sensor Status, HRS Calibration.",
    "tile.sensor": "Sensor Configuration của kênh ForeSight.",
    cthb: "ctHb Tools: đặt lại mốc ΔctHb.",
    general: "Cài đặt chung của máy.",
    adv: "Advanced Setup (Super User).",
    export: "Export Data.",
    demo: "Demo Mode.",
    newpt: "Nhập dữ liệu bệnh nhân mới. Tuổi, giới, chiều cao, cân nặng là bắt buộc để tính BSA.",
    startup: "Màn khởi động: bệnh nhân mới hay tiếp tục bệnh nhân cũ.",
    afmset: "Cài đặt Assisted Fluid Management."
  };

  /* ---------- bài hướng dẫn ---------- */
  function sel(a, g) { return [a, g]; }
  var LESSONS = [
    { id: "l1", title: "Làm quen màn hình và đổi kiểu hiển thị", steps: [
      { t: "Thanh dọc bên trái là thanh điều hướng. Bấm biểu tượng bánh răng (Settings).", tg: sel("nav.settings"), done: { a: "nav.settings" } },
      { t: "Menu có 4 thẻ ở trên. Bấm thẻ Select Screens.", tg: sel("menu.tab", "screens"), done: { a: "menu.tab", g: "screens" } },
      { t: "Chọn màn Cockpit.", tg: sel("scr.view", "cockpit"), done: { a: "scr.view", g: "cockpit" } },
      { t: "Mỗi quả cầu có vùng đỏ/vàng/xanh, kim chỉ giá trị và % thay đổi 10 phút. Chạm vào tên thông số trên quả cầu đầu tiên để đổi thông số.", tg: sel("tile.label", "0"), done: { a: "tile.label" } },
      { t: "Chọn SV.", tg: sel("psel.pick", "SV"), done: { a: "psel.pick" } },
      { t: "Quay lại màn Main: Settings → Select Screens → Main.", tg: function (S) { return S.screen && S.screen.k === "menu" ? (S.screen.tab === "screens" ? sel("scr.view", "main") : sel("menu.tab", "screens")) : sel("nav.settings"); }, check: function (S) { return S.view === "main" && !S.screen; } },
      { t: "Xong. Bạn đã biết: thanh điều hướng, menu Settings, đổi kiểu màn hình và đổi thông số trên ô.", end: true }
    ] },
    { id: "l2", title: "Đặt báo động và đích cho MAP", steps: [
      { t: "Chạm vào con số MAP trên ô thông số bên phải.", tg: sel("tile.value", "MAP"), done: { a: "tile.value", g: "MAP" } },
      { t: "Thanh màu: đỏ (báo động) – vàng – xanh (đích) – vàng – đỏ. Nâng Low target lên 75 mmHg bằng nút ▲ của mốc thứ hai từ dưới lên.", tg: sel("al.inc", "1"), check: function (S) { return S.screen && S.screen.draft && S.screen.draft.v[1] >= 75; } },
      { t: "Bấm Enter (vòng tròn xanh lá) để lưu.", tg: sel("al.ok"), done: { a: "al.ok" } },
      { t: "Vùng xanh trên trend MAP đã hẹp lại. Nếu MAP < 75, ô vuông chỉ báo và đường trend chuyển vàng. Chạm số MAP lần nữa, bấm Edwards Default rồi Enter nếu muốn trả lại mặc định.", end: true }
    ] },
    { id: "l3", title: "Zero cảm biến áp lực động mạch", steps: [
      { t: "Bấm biểu tượng Zero & Waveform trên thanh điều hướng.", tg: sel("nav.zero"), done: { a: "nav.zero" } },
      { t: "Đặt cảm biến ngang trục tĩnh mạch (đường nách giữa, khoang liên sườn 4), xoay khóa ba chạc mở ra khí trời. Sau đó bấm nút - 0 - của Port 1.", tg: sel("zero.do", "1"), done: { a: "zero.do", g: "1" } },
      { t: "Sóng về đường thẳng, máy đang zero. Chờ dòng “Zeroed” và giờ hiện ra.", check: function (S) { return !S.zero.busy && S.zero.at >= 0; } },
      { t: "Xoay khóa ba chạc về phía bệnh nhân, kiểm tra sóng động mạch đẹp (không quá dập, không quá nảy). Bấm Home để bắt đầu theo dõi.", tg: sel("nav.home"), done: { a: "nav.home" } },
      { t: "Xong. Có thể kiểm tra lại thời điểm zero trong Event Review (biểu tượng danh sách trên thanh thông tin).", end: true }
    ] },
    { id: "l4", title: "Cảnh báo HPI: xem nguyên nhân và đánh dấu can thiệp", steps: [
      { t: "Bật kịch bản giãn mạch: huyết áp sẽ giảm dần, HPI tăng. Tốc độ được đặt 20× để không phải chờ lâu.", btn: ["Bật kịch bản", function () { E.setScenario("hypo"); E.setSpeed(20); syncCtl(); }], check: function () { return E.M.sc === "hypo"; } },
      { t: "Theo dõi HPI ở góc trên (cạnh “20 sec”). Khi HPI > 85 hai lần cập nhật liên tiếp, popup cảnh báo sẽ hiện.", check: function (S) { return S.pop && S.pop.k === "hpiAlert"; } },
      { t: "Popup liệt kê 3 nhóm: Preload, Afterload, Contractility. Nhóm tô đỏ là nhóm vượt ngưỡng. Bấm Review Smart Trends.", tg: sel("hpi.review"), done: { a: "hpi.review" } },
      { t: "Hàng AFTERLOAD (SVR) đỏ: SVR giảm, gợi ý giãn mạch. Chuyển sang Relationship view (nút sơ đồ cây ở góc trên trái).", tg: sel("hpi.view", "rel"), done: { a: "hpi.view", g: "rel" } },
      { t: "Đánh dấu can thiệp: bấm Intervention Analysis trên thanh điều hướng.", tg: sel("nav.interv"), done: { a: "nav.interv" } },
      { t: "Chọn Intervention → Vasopressor → Start.", tg: function (S) { var p = S.pop || {}; return !p.cat ? sel("iv.cat", "intervention") : !p.item ? sel("iv.item", "Vasopressor") : sel("iv.det", "Start"); }, check: function (S) { return S.pop && S.pop.det === "Start"; } },
      { t: "Bấm Enter để đánh dấu. Vạch xanh lá sẽ xuất hiện trên trend.", tg: sel("iv.ok"), done: { a: "iv.ok" } },
      { t: "Bấm Home và quan sát MAP, SVR tăng dần sau khi dùng vận mạch. Lưu ý: HPI không dùng đơn độc để điều trị; luôn đánh giá huyết động trước khi can thiệp.", tg: sel("nav.home"), done: { a: "nav.home" } },
      { t: "Xong. Có thể đưa kịch bản về Ổn định trong bảng điều khiển.", end: true }
    ] },
    { id: "l5", title: "Test đáp ứng dịch bằng nâng chân thụ động (PLR)", steps: [
      { t: "Bật kịch bản thiếu dịch: SV giảm, SVV tăng. Tốc độ 20×.", btn: ["Bật kịch bản", function () { E.setScenario("hypovol"); E.setSpeed(20); syncCtl(); }], check: function () { return E.M.sc === "hypovol"; } },
      { t: "Mở Settings.", tg: sel("nav.settings"), check: function (S) { return S.screen && S.screen.k === "menu"; } },
      { t: "Trong Clinical Tools, chọn Fluid Responsiveness Test.", tg: function (S) { return S.screen && S.screen.k === "menu" && S.screen.tab !== "tools" ? sel("menu.tab", "tools") : sel("tool.open", "frt"); }, check: function (S) { return S.screen && S.screen.k === "frt"; } },
      { t: "Chọn Passive Leg Raise, thông số SV, thời gian 2 phút.", tg: function (S) { return S.frt.type !== "plr" ? sel("frt.type", "plr") : S.frt.par !== "SV" ? sel("frt.par", "SV") : sel("frt.dur", "120"); }, check: function (S) { return S.frt.type === "plr" && S.frt.par === "SV" && S.frt.dur === 120; } },
      { t: "Bệnh nhân ở tư thế nửa nằm nửa ngồi 45°. Bấm Start Baseline và giữ bệnh nhân nằm yên.", tg: sel("frt.base"), done: { a: "frt.base" } },
      { t: "Đang đo baseline (vùng tím trên biểu đồ)…", check: function (S) { return S.frt.ph === "baseDone"; } },
      { t: "Baseline đã có. Hạ đầu giường về nằm ngửa, nâng hai chân 45° trong 5 giây sau khi bấm START.", tg: sel("frt.start"), done: { a: "frt.start" } },
      { t: "Đang đo trong lúc nâng chân (vùng xanh dương)…", check: function (S) { return S.frt.ph === "result"; } },
      { t: "Đọc kết quả: SV tăng ≥ 10% (nhiều nghiên cứu dùng 10–15%) gợi ý bệnh nhân đáp ứng dịch. Hạ chân về tư thế ban đầu. Kết quả được lưu trong Historical Results.", end: true }
    ] },
    { id: "l6", title: "GDT: theo dõi theo mục tiêu và tối ưu SV", steps: [
      { t: "Bấm GDT Tracking trên thanh điều hướng.", tg: sel("nav.gdt"), check: function (S) { return S.screen && S.screen.k === "gdtmenu"; } },
      { t: "Ô Parameter 1 đang chọn. Bấm SV ở bảng bên phải.", tg: sel("gdt.par", "SV"), check: function (S) { return S.screen && S.screen.items && S.screen.items[0] && S.screen.items[0].p === "SV"; } },
      { t: "Ô Parameter 2: bấm MAP.", tg: sel("gdt.par", "MAP"), check: function (S) { return S.screen && S.screen.items && S.screen.items[1] && S.screen.items[1].p === "MAP"; } },
      { t: "Chạm nửa dưới (Target) của ô MAP, nhập ≥ 65 rồi bấm ↵.", tg: function (S) { return S.kp ? sel("kp.ok") : sel("gdt.target", "1"); }, check: function (S) { return S.screen && S.screen.items && S.screen.items[1] && S.screen.items[1].val != null; } },
      { t: "Để trống đích của SV (dùng SV Optimization). Bấm OK để bắt đầu.", tg: sel("gdt.start"), done: { a: "gdt.start" } },
      { t: "Vùng xanh dương là vùng đích, vòng tròn nhỏ góc phải mỗi trend là % thời gian trong đích. Bấm “+ Add SV target”.", tg: sel("gdt.addtgt"), done: { a: "gdt.addtgt" } },
      { t: "Chạm vào trend SV tại mức SV tốt nhất bạn thấy. Máy đặt đích = 90% giá trị đó.", tg: sel("gdt.pick", "SV"), check: function (S) { return S.gdt && S.gdt.pendingTgt; } },
      { t: "Bấm nút Accept để xác nhận đích SV.", tg: sel("gdt.accept"), done: { a: "gdt.accept" } },
      { t: "Kết thúc phiên: bấm lại GDT Tracking trên thanh điều hướng rồi OK.", tg: function (S) { return S.pop ? sel("gdt.stop") : sel("nav.gdt"); }, check: function (S) { return !S.gdt; } },
      { t: "Xong. Phiên vừa rồi nằm trong thẻ Recents của menu GDT.", end: true }
    ] },
    { id: "l7", title: "Đo iCO bằng bolus nhiệt pha loãng", steps: [
      { t: "Cần chế độ Invasive (module Swan-Ganz). Bấm nút bên phải để chuyển chế độ.", btn: ["Chuyển sang Invasive", function () { E.A["mode.ok"]("inv"); E.S.screen = null; }], check: function (S) { return S.mode === "inv"; } },
      { t: "Mở Settings → Clinical Tools → iCO.", tg: function (S) { return !S.screen ? sel("nav.settings") : S.screen.k === "menu" && S.screen.tab !== "tools" ? sel("menu.tab", "tools") : sel("tool.open", "ico"); }, check: function (S) { return S.screen && S.screen.k === "ico"; } },
      { t: "Kiểm tra cài đặt: 10 mL, catheter 7.5F, Comp Constant 0.599 (đầu dò in-line, nhiệt độ phòng), chế độ Auto. Bấm Start Set.", tg: sel("ico.start"), check: function (S) { return S.ico.ph === "run" || (S.pop && S.pop.ok === "ico.go"); } },
      { t: "Máy hỏi tạm dừng đo CO liên tục. Bấm OK.", tg: sel("ico.go"), check: function (S) { return S.ico.ph === "run"; } },
      { t: "Chờ chữ Inject chuyển xanh lá, rồi bấm ô mô phỏng để bơm nhanh, đều (dưới 4 giây).", tg: sel("ico.push"), done: { a: "ico.push" } },
      { t: "Máy đang tính (Computing). Đường cong lý tưởng: lên nhanh, xuống từ từ về nền. Làm tiếp 2 lần nữa (tổng 3 lần).", tg: function (S) { return S.ico.stage === "inject" ? sel("ico.push") : null; }, check: function (S) { return S.ico.inj.length >= 3; } },
      { t: "Bấm Review để xem lại các đường cong.", tg: sel("ico.review"), done: { a: "ico.review" } },
      { t: "Đường cong có dấu ! là đường cong bất thường: chạm vào để loại khỏi trung bình (không bắt buộc). Bấm Accept.", tg: sel("ico.accept"), done: { a: "ico.accept" } },
      { t: "Màn tổng kết cho iCO, iCI, iSVR, iSVRI kèm nhiệt độ máu, MAP, CVP. Các giá trị này cũng có thể đặt lên ô thông số. Muốn đo CO liên tục lại: bấm Start CO trên thanh điều hướng.", end: true }
    ] },
    { id: "l8", title: "Hiệu chuẩn oxy máu tĩnh mạch in vivo", steps: [
      { t: "Mở Settings → Clinical Tools → Venous Oximetry Calibration. (Khi ScvO2 nằm trên ô thông số, có thể chạm nhanh biểu tượng giọt máu trên ô.)", tg: function (S) { return S.keys.slice(0, S.nKeys).indexOf(S.ox.type) >= 0 && !S.screen ? sel("ox.open") : !S.screen ? sel("nav.settings") : S.screen.k === "menu" && S.screen.tab !== "tools" ? sel("menu.tab", "tools") : sel("tool.open", "oxcal"); }, check: function (S) { return S.screen && S.screen.k === "oxcal"; } },
      { t: "Bấm In vivo Calibration.", tg: sel("ox.vivo"), done: { a: "ox.vivo" } },
      { t: "Máy đang lập baseline. Nếu báo “Wall Artifact or Wedge Detected”: hút rồi bơm rửa lòng catheter, chỉnh vị trí.", check: function (S) { return S.screen && (S.screen.step === "draw" || S.screen.step === "warn"); } },
      { t: "Bấm Draw rồi rút chậm 2 mL máu bỏ, sau đó rút mẫu gửi co-oximeter.", tg: function (S) { return S.screen && S.screen.step === "warn" ? sel("ox.vivodraw") : sel("ox.drawn"); }, done: { a: "ox.drawn" } },
      { t: "Nhập ScvO2 xét nghiệm (dùng số mô phỏng ghi bên dưới) và HGB, rồi bấm Calibrate.", tg: function (S) { return S.kp ? sel("kp.ok") : S.screen && S.screen.lab == null ? sel("ox.kp", "lab") : sel("ox.vivocal"); }, check: function (S) { return S.screen && S.screen.k === "oxcal" && S.screen.ph === "menu" && S.ox.cal === "vivo"; } },
      { t: "Xong. Hiệu chuẩn lại khi giá trị lệch xét nghiệm, ít nhất mỗi 24 giờ; dùng HGB Update khi Hct đổi ≥ 6% hoặc HGB đổi ≥ 1.8 g/dL.", end: true }
    ] },
    { id: "l9", title: "ClearSight: hiệu chuẩn HRS và huyết áp", steps: [
      { t: "Chuyển sang chế độ Non-Invasive (ClearSight).", btn: ["Chuyển sang Non-Invasive", function () { E.A["mode.ok"]("noninv"); E.S.screen = null; E.S.cs.hrsCal = false; E.S.cs.hrsVal = 10; }], check: function (S) { return S.mode === "noninv"; } },
      { t: "Mở Settings → Clinical Tools → HRS Calibration.", tg: function (S) { return !S.screen ? sel("nav.settings") : S.screen.k === "menu" && S.screen.tab !== "tools" ? sel("menu.tab", "tools") : sel("tool.open", "hrs"); }, check: function (S) { return S.screen && S.screen.k === "clearsight"; } },
      { t: "HRS đang lệch 10 mmHg (thanh trạng thái báo “Calibrate HRS”). Đặt 2 đầu HRS ngang nhau, giữ yên, bấm Calibrate.", tg: sel("cs.hrscal"), check: function (S) { return S.cs.hrsCal && !S.hrsBusy && S.screen.k === "clearsight"; } },
      { t: "Gắn đầu tim HRS ngang trục tĩnh mạch, đầu kia vào bao ngón. Giờ mở BP Calibration: Settings → Clinical Tools → BP Calibration.", tg: function (S) { return S.screen && S.screen.k === "menu" ? (S.screen.tab !== "tools" ? sel("menu.tab", "tools") : sel("tool.open", "bpcal")) : sel("nav.settings"); }, check: function (S) { return S.screen && S.screen.k === "bpcal"; } },
      { t: "Bấm Add Measurement khi đo huyết áp tham chiếu (động mạch quay hoặc băng quấn).", tg: sel("bp.add"), done: { a: "bp.add" } },
      { t: "Nhập Reference SYS và DIA (dòng mô phỏng ở dưới cho biết huyết áp tham chiếu). Phải nhập trong 5 phút.", tg: function (S) { return S.kp ? sel("kp.ok") : S.cs.add && S.cs.add.rs == null ? sel("bp.kp", "rs") : sel("bp.kp", "rd"); }, check: function (S) { return S.cs.add && S.cs.add.rs != null && S.cs.add.rd != null; } },
      { t: "Bấm Calibrate.", tg: sel("bp.cal"), done: { a: "bp.cal" } },
      { t: "Huyết áp trên ô hiện chữ CAL. Chỉ hiệu chuẩn khi huyết áp ổn định; bỏ hiệu chuẩn bằng Clear BP Calibration. Bao đơn xả áp mỗi 30 phút (đổi trong Settings → ClearSight khi dừng đo).", end: true }
    ] },
    { id: "l10", title: "ForeSight: đặt vị trí cảm biến StO2", steps: [
      { t: "Đặt StO2 lên ô: chạm tên thông số ở ô thứ 4.", tg: sel("tile.label", "3"), done: { a: "tile.label" } },
      { t: "Chọn StO2 A1.", tg: sel("psel.pick", "StO2A1"), done: { a: "psel.pick" } },
      { t: "Chạm biểu tượng người ở góc ô StO2 A1 để mở Sensor Configuration.", tg: sel("sto2.cfg", "StO2A1"), check: function (S) { return S.screen && S.screen.tab === "sensor"; } },
      { t: "Chọn vị trí Brain (left) cho cảm biến trán trái, rồi bật ΔctHb value.", tg: function (S) { return S.fore.ch.A1 !== "brainL" ? sel("fs.loc", "brainL") : sel("fs.ctv"); }, check: function (S) { return S.fore.ch.A1 === "brainL" && S.fore.ctV; } },
      { t: "Mở màn Physiology để xem các kênh trên hình người: Home rồi Settings → Select Screens → Physiology.", tg: function (S) { return !S.screen ? sel("nav.settings") : S.screen.k === "menu" ? (S.screen.tab !== "screens" ? sel("menu.tab", "screens") : sel("scr.view", "physio")) : sel("nav.home"); }, check: function (S) { return S.view === "physio" && !S.screen; } },
      { t: "Xong. Kiểm tra da dưới cảm biến ít nhất mỗi 12 giờ (Skin Check Reminder).", end: true }
    ] },
    { id: "l11", title: "AFM: quản lý dịch có hỗ trợ", steps: [
      { t: "AFM cần cảm biến Acumen IQ (Minimally-Invasive). Bật kịch bản thiếu dịch, tốc độ 20×.", btn: ["Chuẩn bị", function () { E.A["mode.ok"]("mini"); E.S.screen = null; E.setScenario("hypovol"); E.setSpeed(20); syncCtl(); }], check: function (S) { return S.mode === "mini" && E.M.sc === "hypovol"; } },
      { t: "Bấm GDT Tracking/AFM trên thanh điều hướng, chọn Assisted Fluid Management.", tg: function (S) { return S.pop && S.pop.k === "gdtchoice" ? sel("afm.setup") : sel("nav.gdt"); }, check: function (S) { return S.screen && S.screen.k === "afmset"; } },
      { t: "Giữ Open, 15%, Manual. Nhập Max Case Vol. 2000 mL.", tg: function (S) { return S.kp ? sel("kp.ok") : sel("afm.max"); }, check: function (S) { return S.afm.set.max; } },
      { t: "Bấm Start AFM.", tg: sel("afm.start"), done: { a: "afm.start" } },
      { t: "Chờ AFM gợi ý (Test Bolus Suggested khi SVV cao và chưa có bolus nào). Bấm Accept.", tg: sel("afm.accept"), done: { a: "afm.accept" } },
      { t: "Chọn loại dịch, thể tích 250 mL, bấm Start khi bắt đầu truyền.", tg: sel("afmb.start"), done: { a: "afmb.start" } },
      { t: "Bolus in Progress. Khi truyền xong bấm Stop Bolus, nhập thể tích thật đã truyền.", tg: function (S) { return S.kp ? sel("kp.ok") : sel("afm.stop"); }, check: function (S) { return S.pop && S.pop.k === "afmana"; } },
      { t: "Bolus 100–500 mL, tốc độ 1–10 L/giờ thì AFM phân tích được. Bấm YES.", tg: sel("afma.yes"), done: { a: "afma.yes" } },
      { t: "AFM phân tích đáp ứng SV trong 5 phút. Gợi ý tiếp theo dựa vào kết quả này. Luôn đánh giá bệnh nhân trước khi làm theo gợi ý; AFM không thay quyết định lâm sàng.", end: true }
    ] }
  ];

  /* ---------- dựng bảng điều khiển ---------- */
  var scenKeys = Object.keys(E.SCEN);
  side.innerHTML =
    '<div class="hem1-card"><span class="side-kicker">Bảng điều khiển mô phỏng</span>' +
    '<label class="ctl-l" for="hm-scen">Kịch bản dữ liệu bệnh nhân</label><select id="hm-scen" class="ctl-sel">' + scenKeys.map(function (k) { return '<option value="' + k + '">' + E.SCEN[k].name + "</option>"; }).join("") + "</select>" +
    '<span class="ctl-l">Tốc độ thời gian</span><div class="ctl-seg" id="hm-speed">' + [1, 5, 20, 60].map(function (x) { return '<button type="button" data-x="' + x + '">' + x + "×</button>"; }).join("") + "</div>" +
    '<div class="ctl-row"><button type="button" class="ctl-b" id="hm-sound" aria-pressed="false">Âm báo động: tắt</button><button type="button" class="ctl-b" id="hm-skip">Tua 5 phút</button><button type="button" class="ctl-b" id="hm-reset">Đặt lại máy</button><button type="button" class="ctl-b" id="hm-full">Toàn màn hình</button></div>' +
    '<span class="ctl-l">Cáp và cảm biến</span><div class="ctl-row" id="hm-dev"><button type="button" class="ctl-b" data-d="ox">Cáp oxy</button><button type="button" class="ctl-b" data-d="fore">ForeSight</button><button type="button" class="ctl-b" data-d="ecg">ECG</button><button type="button" class="ctl-b" id="hm-pwr">Tắt máy</button></div>' +
    '<p class="port-note">1× là thời gian thật, máy cập nhật số mỗi 20 giây. Can thiệp (vận mạch, dịch, nâng chân) làm số thay đổi theo mô hình đơn giản.</p></div>' +
    '<div class="hem1-card"><span class="side-kicker">Cách học</span><div class="ctl-seg" id="hm-mode"><button type="button" data-m="0">Thực hành</button><button type="button" data-m="1">Đây là gì?</button></div>' +
    '<div class="hm-explain" id="hm-explain" aria-live="polite"><b>Thực hành:</b> bấm trực tiếp lên màn hình như máy thật.<br><b>Đây là gì?:</b> bấm vào bất kỳ vùng nào để đọc giải thích, máy không thực hiện lệnh.</div></div>' +
    '<div class="hem1-card" id="hm-lessons"></div>';

  var $ = function (id) { return document.getElementById(id); };
  function syncCtl() {
    var S = E.S;
    $("hm-scen").value = E.M.sc;
    [].forEach.call($("hm-speed").children, function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-x") === S.speed)); });
    [].forEach.call($("hm-mode").children, function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-m") === "1") === !!S.explain)); });
    [].forEach.call($("hm-dev").querySelectorAll("[data-d]"), function (b) { var k = b.getAttribute("data-d"), on = k === "ox" ? S.oxConn : k === "fore" ? S.fore.on : S.ecg; b.setAttribute("aria-pressed", String(!!on)); b.textContent = { ox: "Cáp oxy", fore: "ForeSight", ecg: "ECG" }[k] + ": " + (on ? "nối" : "rút"); });
    $("hm-pwr").textContent = S.power === "off" ? "Bật máy" : "Tắt máy";
    $("hm-sound").setAttribute("aria-pressed", String(!!S.sound)); $("hm-sound").textContent = "Âm báo động: " + (S.sound ? "bật" : "tắt");
  }
  $("hm-scen").addEventListener("change", function () { E.setScenario(this.value); });
  $("hm-speed").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { E.setSpeed(+b.getAttribute("data-x")); syncCtl(); } });
  $("hm-mode").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; E.S.explain = b.getAttribute("data-m") === "1"; screenEl.classList.toggle("explain", E.S.explain); syncCtl(); if (E.S.explain) explainBox("Đây là gì?", "Bấm vào một vùng trên màn hình máy để xem giải thích."); });
  $("hm-sound").addEventListener("click", function () { E.setSound(!E.S.sound); syncCtl(); });
  $("hm-dev").addEventListener("click", function (e) {
    var b = e.target.closest("[data-d]"), S = E.S;
    if (b) { var k = b.getAttribute("data-d"), on = k === "ox" ? S.oxConn : k === "fore" ? S.fore.on : S.ecg; E.setDevice(k, !on); syncCtl(); return; }
    if (e.target.closest("#hm-pwr")) { E.power(S.power === "off"); syncCtl(); setTimeout(syncCtl, 3200); }
  });
  $("hm-skip").addEventListener("click", function () { E.skip(300); });
  $("hm-full").addEventListener("click", function () {
    var dev = screenEl.closest(".hem1-device") || screenEl;
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (dev.requestFullscreen) dev.requestFullscreen().then(function () { try { screen.orientation.lock("landscape"); } catch (e) { } }).catch(function () { dev.classList.toggle("pseudo-full"); });
    else dev.classList.toggle("pseudo-full");
  });
  $("hm-reset").addEventListener("click", function () { E.resetAll(); lesson = null; renderLessons(); syncCtl(); });

  function explainBox(title, body) { $("hm-explain").innerHTML = "<b>" + esc(title) + "</b><br>" + esc(body); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var hlEl = null;
  E.hooks.explain = function (a, g, el) {
    var h = HELP[a + ":" + g] || HELP[a];
    if (a === "tile.value" || a === "psel.pick") h = [E.labTxt(g), PINFO[g] || ""];
    if (a === "tile.label" || a === "gauge.label") { var S = E.S, p = a === "gauge.label" ? S.gauges[+g] : S.keys[+g]; h = [E.labTxt(p) + " · " + HELP[a][0], (PINFO[p] || "") + " " + HELP[a][1]]; }
    if (!h && a === "tool.open") h = [g, "Công cụ lâm sàng."];
    if (!h) h = ["Nút trên màn hình", "Bấm ở chế độ Thực hành để xem nút này làm gì."];
    explainBox(h[0], h[1]);
    hlEl = el; drawHL();
  };
  E.hooks.help = function () {
    var S = E.S, k = S.screen ? S.screen.k : "monitor";
    explainBox("Trợ giúp màn hình", SCREENHELP[k] || SCREENHELP.monitor);
    $("hm-explain").scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  /* ---------- bài học ---------- */
  var lesson = null;
  function renderLessons() {
    var box = $("hm-lessons");
    if (!lesson) {
      box.innerHTML = '<span class="side-kicker">Bài hướng dẫn</span><ol class="hm-les">' + LESSONS.map(function (l, i) { return '<li><button type="button" data-l="' + i + '"><span class="pl-n">' + (i + 1) + "</span><span>" + esc(l.title) + "</span></button></li>"; }).join("") + "</ol>";
      return;
    }
    var L = LESSONS[lesson.i], st = L.steps[lesson.s];
    box.innerHTML = '<span class="side-kicker">Bài ' + (lesson.i + 1) + " · bước " + (lesson.s + 1) + "/" + L.steps.length + "</span><h3>" + esc(L.title) + '</h3><p class="hm-step">' + esc(st.t) + "</p>" +
      '<div class="ctl-row">' + (st.btn ? '<button type="button" class="ctl-b pri" id="hm-sbtn">' + esc(st.btn[0]) + "</button>" : "") +
      (st.end ? '<button type="button" class="ctl-b pri" id="hm-exit">Hoàn thành</button>' : '<button type="button" class="ctl-b" id="hm-skipstep">Bỏ qua bước</button><button type="button" class="ctl-b" id="hm-exit">Thoát bài</button>') + "</div>";
    if (st.btn) $("hm-sbtn").onclick = function () { st.btn[1](); E.render(); checkLesson(); };
    $("hm-exit").onclick = function () { lesson = null; renderLessons(); drawHL(); };
    if ($("hm-skipstep")) $("hm-skipstep").onclick = function () { nextStep(); };
  }
  $("hm-lessons").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-l]"); if (!b) return;
    lesson = { i: +b.getAttribute("data-l"), s: 0 };
    if (E.S.explain) { E.S.explain = false; screenEl.classList.remove("explain"); syncCtl(); }
    renderLessons(); drawHL();
    screenEl.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
  function nextStep() { var L = LESSONS[lesson.i]; if (lesson.s < L.steps.length - 1) lesson.s++; renderLessons(); drawHL(); }
  function checkLesson() {
    if (!lesson) return;
    var st = LESSONS[lesson.i].steps[lesson.s];
    if (st.check && st.check(E.S)) nextStep();
  }
  E.hooks.action = function (a, g) {
    if (!lesson) return;
    var st = LESSONS[lesson.i].steps[lesson.s];
    if (st.done && st.done.a === a && (st.done.g == null || String(st.done.g) === String(g))) { nextStep(); return; }
    checkLesson();
  };
  E.hooks.tick = function () { checkLesson(); };
  function drawHL() {
    var svg = screenEl.querySelector("svg"); if (!svg) return;
    var g = svg.querySelector("#hl"); if (!g) return;
    var el = null;
    if (lesson) {
      var st = LESSONS[lesson.i].steps[lesson.s], tg = st.tg;
      if (typeof tg === "function") tg = tg(E.S);
      if (tg) el = svg.querySelector('[data-a="' + tg[0] + '"]' + (tg[1] != null ? '[data-g="' + tg[1] + '"]' : ""));
    } else if (E.S.explain && hlEl) {
      var a = hlEl.getAttribute("data-a"), gg = hlEl.getAttribute("data-g");
      el = svg.querySelector('[data-a="' + a + '"]' + (gg != null ? '[data-g="' + gg + '"]' : ""));
    }
    if (!el) { g.innerHTML = ""; return; }
    try {
      var b = el.getBBox();
      g.innerHTML = '<rect x="' + (b.x - 6) + '" y="' + (b.y - 6) + '" width="' + (b.width + 12) + '" height="' + (b.height + 12) + '" rx="8" fill="none" stroke="#ff9f1c" stroke-width="4" class="hl-pulse" pointer-events="none"/>';
    } catch (e) { g.innerHTML = ""; }
  }
  E.hooks.afterRender = function () { drawHL(); };

  renderLessons(); syncCtl();

  /* ---------- bảng tra thông số ---------- */
  var ref = document.getElementById("hem1-ref");
  if (ref) {
    var P = E.P, rows = Object.keys(P).map(function (k) {
      var p = P[k], al = p.al;
      var modes = p.modes || Object.keys(E.MODES).filter(function (m) { return E.MODES[m].params.indexOf(k) >= 0; }).map(function (m) { return { inv: "Inv", mini: "Mini", noninv: "Non" }[m]; }).join(", ");
      function f(v) { return v == null ? "N/A" : v; }
      return "<tr><th scope=\"row\">" + p.lab.join("") + "</th><td>" + (p.u || "–") + "</td><td>" + p.rng[0] + "–" + p.rng[1] + "</td><td>" + p.sc[0] + "–" + p.sc[1] + "</td><td>" + (al ? f(al[0]) + " / " + f(al[1]) + " – " + f(al[2]) + " / " + f(al[3]) : "không báo động") + "</td><td>" + modes + "</td><td class=\"ref-d\">" + esc(PINFO[k] || "") + "</td></tr>";
    }).join("");
    ref.innerHTML = '<div class="ref-wrap"><table class="ref-tbl"><thead><tr><th>Thông số</th><th>Đơn vị</th><th>Dải hiển thị</th><th>Thang trend mặc định</th><th>Báo động / đích mặc định<br><small>đỏ dưới / đích dưới – đích trên / đỏ trên</small></th><th>Chế độ</th><th>Ý nghĩa</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<p class="port-note">Theo Phụ lục D (Bảng D-2, D-3, D-4) HDSD HEM1 v7.7. Ngưỡng của CO, SV, SVR, EDV quy đổi từ chỉ số (CI, SVI, SVRI, EDVI) với BSA 1.81 m² (170 cm, 70 kg); máy thật tính theo BSA đã nhập. Inv: Invasive, Mini: Minimally-Invasive, Non: Non-Invasive.</p>';
  }
})();
