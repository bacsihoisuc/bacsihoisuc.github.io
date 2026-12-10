# -*- coding: utf-8 -*-
# Bài tin tức đợt 11/12/2026 (phần 2: huyết động, gây mê, sáng tạo, sản phẩm, Việt Nam)
NGAY = "2026-12-11"
B = []

B.append(dict(
 id="hype", loai="nghien-cuu", chu_de="Huyết động · Gây mê", khung="day_du", hinh="or-hypo",
 tieu_de="Thử nghiệm HYPE: cảnh báo sớm bằng HPI giảm thời gian tụt huyết áp trong mổ từ 32,7 xuống 8 phút",
 tom_tat="Thử nghiệm ngẫu nhiên tại Amsterdam trên 68 bệnh nhân mổ chương trình ngoài tim: nhóm dùng chỉ số dự báo tụt huyết áp (HPI) kèm phác đồ chẩn đoán có mức tụt huyết áp theo thời gian thấp hơn rõ so với chăm sóc chuẩn.",
 tom_nhanh=["Tụt huyết áp: MAP < 65 mmHg kéo dài ít nhất 1 phút.",
            "TWA tụt huyết áp trung vị 0,10 so với 0,44 mmHg (p = 0,001).",
            "Thời gian tụt huyết áp trung vị 8,0 so với 32,7 phút mỗi bệnh nhân (p < 0,001)."],
 boi_canh="Tụt huyết áp trong mổ liên quan biến chứng và tử vong. HPI là thuật toán học máy phân tích sóng huyết áp động mạch để dự báo tụt huyết áp vài phút trước khi xảy ra; câu hỏi là dùng HPI trong thực hành có giảm được tụt huyết áp hay không.",
 thiet_ke="Thử nghiệm lâm sàng ngẫu nhiên sơ bộ, không làm mù, một trung tâm (Amsterdam UMC, 5/2018–3/2019). Người lớn mổ chương trình ngoài tim dưới gây mê toàn thân, có chỉ định đo huyết áp động mạch xâm lấn liên tục, được chia ngẫu nhiên vào nhóm có hệ thống cảnh báo sớm kèm phác đồ chẩn đoán – điều trị huyết động (n = 34) hoặc chăm sóc chuẩn (n = 34); cả hai nhóm đích MAP ≥ 65 mmHg. Tiêu chí chính: trung bình tụt huyết áp theo thời gian (TWA) = độ sâu dưới 65 mmHg × thời gian dưới 65 mmHg / tổng thời gian mổ.",
 ket_qua="60 trong 68 bệnh nhân (88%) hoàn tất nghiên cứu; tuổi trung vị 64; thời gian mổ trung vị 256 phút.\nTWA tụt huyết áp trung vị 0,10 mmHg ở nhóm can thiệp so với 0,44 mmHg ở nhóm chứng (chênh trung vị 0,38 mmHg; KTC 95% 0,14–0,43; p = 0,001).\nThời gian tụt huyết áp trung vị mỗi bệnh nhân 8,0 phút so với 32,7 phút (chênh trung vị 16,7 phút; KTC 95% 7,7–31,0; p < 0,001).",
 y_nghia="Đây là thử nghiệm ngẫu nhiên đầu tiên cho thấy dùng HPI kèm phác đồ chẩn đoán (tiền gánh, sức co bóp, trương lực mạch) làm giảm cả độ sâu và thời gian tụt huyết áp trong mổ. Điểm mấu chốt là phác đồ đi kèm: cảnh báo sớm chỉ có ích khi đội gây mê biết nguyên nhân để xử trí.",
 han_che="Một trung tâm, cỡ mẫu nhỏ, không làm mù và có người nghiên cứu trong phòng mổ (có thể ảnh hưởng mức tuân thủ). Tiêu chí chính là chỉ số sinh lý, chưa đủ lực đánh giá biến chứng cơ quan, tử vong hay chi phí. Ngưỡng tụt huyết áp cố định 65 mmHg cho mọi bệnh nhân; quần thể chủ yếu mổ tiêu hóa ung thư, đã có đường động mạch.",
 nguon="Wijnberge và cộng sự · JAMA 2020", link_goc="https://doi.org/10.1001/jama.2020.0592"))

B.append(dict(
 id="hype-2", loai="nghien-cuu", chu_de="Huyết động · Gây mê tim", khung="day_du", hinh="hpi-wave",
 tieu_de="HYPE-2: HPI giảm 63% mức tụt huyết áp trong mổ bắc cầu chủ vành và ở ICU",
 tom_tat="Thử nghiệm ngẫu nhiên 142 bệnh nhân mổ tim chương trình: HPI kèm hướng dẫn chẩn đoán giúp bệnh nhân ở dưới MAP 65 mmHg ít hơn trung vị 28 phút, không làm tăng lượng dịch hay thuốc vận mạch.",
 tom_nhanh=["Lần đầu đánh giá HPI trong mổ tim, kéo dài sang giai đoạn ICU.",
            "TWA tụt huyết áp giảm 63% (chênh trung vị −0,40 mmHg; p < 0,001).",
            "Không khác biệt về tăng huyết áp, lựa chọn điều trị, lượng dịch, vận mạch, tăng co bóp."],
 boi_canh="Mổ tim có nhiều biến chứng chu phẫu, một phần có thể do tụt huyết áp. HPI trước đây chỉ được đánh giá trong mổ ngoài tim.",
 thiet_ke="Thử nghiệm ngẫu nhiên một trung tâm (bệnh viện đại học ở Hà Lan, 5/2021–2/2023). Người lớn mổ bắc cầu chủ vành chương trình có chạy tuần hoàn ngoài cơ thể, có hoặc không kèm một van tim, đích MAP ≥ 65 mmHg. 142 bệnh nhân chia 1:1: HPI kèm hướng dẫn chẩn đoán khi HPI ≥ 75 (72 người) hoặc chăm sóc chuẩn (70 người). Tiêu chí chính: TWA của MAP dưới 65 mmHg trong mổ và ở ICU.",
 ket_qua="130 bệnh nhân vào phân tích chính.\nNhóm HPI giảm 63% TWA tụt huyết áp (chênh trung vị −0,40 mmHg; KTC 95% −0,65 đến −0,27; p < 0,001).\nBệnh nhân nhóm HPI ở trong tình trạng tụt huyết áp ít hơn trung vị 28 phút (KTC 95% 17–44 phút); thời gian đo khoảng 322 và 333 phút ở hai nhóm.\nKhông khác biệt về mức độ tăng huyết áp, lựa chọn điều trị, lượng dịch, thuốc vận mạch và tăng co bóp.",
 y_nghia="Kết quả mở rộng bằng chứng của HPI sang mổ tim và giai đoạn hồi sức sau mổ: giảm tụt huyết áp mà không cần dùng nhiều dịch hay thuốc hơn, gợi ý lợi ích đến từ việc can thiệp sớm và đúng nguyên nhân.",
 han_che="Không làm mù, người nghiên cứu báo cho kíp điều trị khi HPI ≥ 75 (có thể ảnh hưởng hành vi); HPI được thử cùng phác đồ chẩn đoán nên không tách được tác dụng riêng; SVV kém chính xác khi mở ngực hoặc tự thở; một trung tâm; không giảm dấu ấn tổn thương cơ quan; thêm khoảng 1,6 cảnh báo mỗi giờ và mức tuân thủ phác đồ 67%.",
 nguon="Schuurmans và cộng sự · Critical Care Medicine 2025", link_goc="https://doi.org/10.1097/CCM.0000000000006518"))

B.append(dict(
 id="tl007", loai="nghien-cuu", chu_de="Huyết động · Gây mê", khung="kinh_dien", hinh="hpi-wave",
 tieu_de="Kinh điển: thuật toán HPI dự báo tụt huyết áp trước 15 phút ra đời từ 545.959 phút sóng động mạch",
 tom_tat="Bài báo gốc của chỉ số dự báo tụt huyết áp: học máy trên sóng áp lực động mạch dự báo MAP < 65 mmHg trước 15 phút với độ nhạy 88%, độ đặc hiệu 87% (AUC 0,95).",
 tom_nhanh=["Tập huấn luyện 1.334 bệnh nhân, 25.461 cơn tụt huyết áp; kiểm định ngoài 204 bệnh nhân.",
            "Mỗi chu chuyển tim trích 3.022 đặc trưng sóng.",
            "Trước 5 phút: độ nhạy và độ đặc hiệu 92% (AUC 0,97)."],
 boi_canh="Sóng áp lực động mạch chứa thông tin về tiền gánh, hậu gánh và sức co bóp. Nhóm tác giả đặt giả thuyết rằng học máy có thể nhận ra dấu hiệu sớm của suy giảm cơ chế bù trừ trước khi huyết áp tụt.",
 thiet_ke="Phát triển và kiểm định mô hình học máy trên sóng áp lực động mạch xâm lấn: tập huấn luyện 1.334 bệnh nhân (545.959 phút sóng, 25.461 cơn tụt huyết áp), kiểm định ngoài trên 204 bệnh nhân tiến cứu.",
 ket_qua="Dự báo tụt huyết áp (MAP < 65 mmHg) trước 15 phút: độ nhạy 88%, độ đặc hiệu 87%, AUC 0,95.\nTrước 10 phút: AUC 0,95. Trước 5 phút: độ nhạy và độ đặc hiệu 92%, AUC 0,97.",
 y_nghia="Đặt nền cho phần mềm Acumen HPI, sau đó được kiểm chứng trong các thử nghiệm ngẫu nhiên như HYPE và HYPE-2. Đây cũng là ví dụ kinh điển về phát triển và kiểm định mô hình dự báo bằng học máy trong y khoa.",
 han_che="Kết quả dựa trên dữ liệu hồi cứu; tác giả tự nêu 7 hạn chế và cần nghiên cứu giá trị lâm sàng theo thời gian thực. Tác giả chính thuộc Edwards Lifesciences (nay là BD Advanced Patient Monitoring), cần lưu ý xung đột lợi ích.",
 nguon="Hatib và cộng sự · Anesthesiology 2018", link_goc="https://doi.org/10.1097/ALN.0000000000002300"))

B.append(dict(
 id="tl005", loai="nghien-cuu", chu_de="Gây mê · Việt Nam", khung="day_du", hinh="pi-spinal",
 tieu_de="Chỉ số tưới máu trước gây tê tủy sống giúp dự đoán tụt huyết áp khi mổ lấy thai",
 tom_tat="90 sản phụ tại Bệnh viện Trung ương Thái Nguyên: PI đo qua cảm biến SpO2 trước gây tê tương quan nghịch mạnh với mức tụt huyết áp sau gây tê; điểm cắt 3,45 cho độ nhạy 76%.",
 tom_nhanh=["PI là tỷ lệ lưu lượng máu mạch đập trên không mạch đập ở mô ngoại vi, đo liên tục, không xâm lấn.",
            "Điểm cắt PI = 3,45: độ nhạy 76%, độ đặc hiệu 58%.",
            "Nghiên cứu Việt Nam, tạp chí Y học Cộng đồng 2024."],
 boi_canh="Tụt huyết áp sau gây tê tủy sống mổ lấy thai rất thường gặp, và đo huyết áp không xâm lấn ngắt quãng dễ phát hiện muộn. Chỉ số tưới máu (PI) phản ánh trương lực mạch ngoại vi, có sẵn trên nhiều máy SpO2.",
 thiet_ke="Nghiên cứu mô tả cắt ngang, tiến cứu trên 90 sản phụ (ASA I–II, một thai đủ tháng) mổ lấy thai dưới gây tê tủy sống tại Bệnh viện Trung ương Thái Nguyên.",
 ket_qua="PI trung bình ở mọi thời điểm nằm trong khoảng 3–5.\nPI trước gây tê tương quan nghịch, mạnh với tụt huyết áp sau gây tê.\nĐiểm cắt PI = 3,45 cho độ nhạy 76%, độ đặc hiệu 58%.",
 y_nghia="PI trước gây tê trên 3,45 gợi ý nguy cơ tụt huyết áp, giúp kíp gây mê chuẩn bị dự phòng chủ động. Kết hợp với theo dõi huyết động liên tục giúp phát hiện và xử trí sớm hơn so với đo huyết áp ngắt quãng.",
 han_che="Một trung tâm, cỡ mẫu vừa phải, chỉ sản phụ nguy cơ thấp (ASA I–II); độ đặc hiệu còn thấp (58%) nên chưa đủ để dùng đơn độc. Tác giả đề nghị nghiên cứu thêm trên nhóm nguy cơ cao.",
 nguon="Phạm Thị Lan và cộng sự · Tạp chí Y học Cộng đồng 2024", link_goc="https://doi.org/10.52163/yhc.v65iCD9.1552"))

B.append(dict(
 id="tl008", loai="nghien-cuu", chu_de="Gây mê · Việt Nam", khung="day_du", hinh="cardio-curve",
 tieu_de="Luận án Đại học Y Hà Nội: phenylephrin giữ huyết áp như ephedrin nhưng ít nôn và ít toan máu cuống rốn hơn",
 tom_tat="Thử nghiệm ngẫu nhiên 140 sản phụ mổ lấy thai dưới gây tê tủy sống, theo dõi huyết động liên tục không xâm lấn: phenylephrin cho thể tích nhát bóp cao hơn, nôn buồn nôn 5,7% so với 21,4%.",
 tom_nhanh=["Huyết áp tương đương giữa hai nhóm.",
            "Phenylephrin: ít nhịp nhanh, ít tăng huyết áp phản ứng hơn nhưng nhịp chậm nhiều hơn.",
            "pH và HCO3⁻ máu cuống rốn nhóm ephedrin thấp hơn có ý nghĩa."],
 boi_canh="Tụt huyết áp sau gây tê tủy sống mổ lấy thai cần xử trí nhanh bằng thuốc co mạch. Phenylephrin (chủ vận α1) và ephedrin là hai lựa chọn phổ biến; theo dõi cung lượng tim, thể tích nhát bóp giúp thấy tác động huyết động mà huyết áp đơn thuần không phản ánh.",
 thiet_ke="Thử nghiệm lâm sàng ngẫu nhiên, mù đơn trên 140 sản phụ mổ lấy thai theo kế hoạch dưới gây tê tủy sống tại Bệnh viện Hữu nghị Đa khoa Nghệ An (10/2016–9/2018), so sánh phenylephrin với ephedrin. Huyết động đo liên tục, không xâm lấn bằng tim đồ trở kháng.",
 ket_qua="Huyết áp tương đương giữa hai nhóm.\nPhenylephrin cho thể tích nhát bóp cao hơn, ít nôn, buồn nôn hơn (5,7% so với 21,4%), ít nhịp nhanh và ít tăng huyết áp phản ứng hơn, nhưng nhịp chậm nhiều hơn.\nTrẻ sơ sinh an toàn ở cả hai nhóm; pH và HCO3⁻ máu cuống rốn nhóm ephedrin thấp hơn có ý nghĩa.",
 y_nghia="Kết quả phù hợp đồng thuận quốc tế ưu tiên phenylephrin trong gây tê tủy sống mổ lấy thai, và cho thấy giá trị của theo dõi lưu lượng (CO, SV, SVR) khi đánh giá tác động của thuốc vận mạch.",
 han_che="Một trung tâm, mù đơn; huyết động đo bằng tim đồ trở kháng, độ chính xác tuyệt đối có giới hạn so với phương pháp xâm lấn; sản phụ mổ theo kế hoạch nên chưa đại diện cho mổ cấp cứu.",
 nguon="Trần Minh Long · Luận án Tiến sĩ, Trường Đại học Y Hà Nội 2019", link_goc="https://hdl.handle.net/11742/79113"))

B.append(dict(
 id="tl038", loai="sang-tao", chu_de="Gây mê tim", khung="sang_tao", hinh="nirs",
 tieu_de="Đo hemoglobin liên tục, không xâm lấn bằng NIRS trong mổ tim: sai lệch trung bình 0,08 g/dL",
 tom_tat="189 bệnh nhân mổ tim ở 3 trung tâm: thuật toán tính hemoglobin toàn phần từ cảm biến oxy mô não theo sát Hb khí máu, kể cả khi chạy tuần hoàn ngoài cơ thể. Nghiên cứu thăm dò, chưa dùng để quyết định truyền máu.",
 tom_nhanh=["Không cần dòng máu theo nhịp đập: hoạt động cả khi chạy máy tim phổi.",
            "84% điểm đo ở vùng an toàn của lưới sai số, 0% ở vùng nguy hiểm.",
            "Cần hiệu chuẩn bằng Hb khí máu, trung bình khoảng 1 lần mỗi bệnh nhân."],
 boi_canh="Theo dõi hemoglobin trong mổ tim hiện dựa vào khí máu ngắt quãng. Phương pháp đo liên tục, không xâm lấn từ cảm biến cận hồng ngoại (NIRS) đặt trên trán có thể giúp thấy sớm xu hướng thiếu máu hay hiệu quả truyền máu.",
 noi_dung="Nhóm nghiên cứu phân tích hậu kiểm dữ liệu tiến cứu từ 3 trung tâm (Amsterdam UMC; Badajoz và Santander, Tây Ban Nha) trên 189 người lớn mổ tim chương trình (2020–2022), so sánh hemoglobin toàn phần (tHb) tính từ cảm biến não ForeSight với Hb khí máu động mạch đo bằng CO-oximetry.\nKết quả: độ lệch 0,08 g/dL, độ chính xác (1 SD) 1,01 g/dL, giới hạn đồng thuận −1,90 đến 2,06 g/dL; sai số tuyệt đối trung bình 0,79 g/dL; đồng hướng thay đổi 86,1%. Lưới sai số: 84% điểm vùng xanh, 16% vùng vàng, 0% vùng đỏ.\nỞ 15 lần truyền máu (10 bệnh nhân), mức tăng Hb đo bằng NIRS là 0,82 ± 0,61 g/dL so với 0,88 ± 0,98 g/dL bằng khí máu.\nTác giả kết luận tHb từ NIRS đủ chính xác để theo dõi xu hướng Hb trong mổ tim. Thông số tHb hiện có trên monitor HemoSphere Alta khi dùng cảm biến ForeSight IQ.",
 han_che="Phân tích hậu kiểm, mang tính thăm dò; chỉ người lớn mổ tim, loại trừ rung nhĩ và mổ cấp cứu; cần hiệu chuẩn bằng Hb khí máu. Nhiều tác giả là nhân viên của nhà sản xuất, cần lưu ý xung đột lợi ích.",
 nguon="van Wonderen và cộng sự · Anesthesia & Analgesia 2025", link_goc="https://doi.org/10.1213/ANE.0000000000007618"))

B.append(dict(
 id="flotrac-thuat-toan", loai="sang-tao", chu_de="Huyết động · Công nghệ", khung="sang_tao", hinh="flotrac",
 tieu_de="FloTrac biến mmHg thành mL mỗi nhát bóp như thế nào: giải thích thuật toán trong 3 phút",
 tom_tat="Từ một catheter động mạch, FloTrac lấy mẫu sóng 100 lần mỗi giây, tính độ lệch chuẩn áp lực rồi nhân với hệ số Khi phản ánh trương lực mạch để ra thể tích nhát bóp, không cần hiệu chuẩn ngoài.",
 tom_nhanh=["SV = σAP × Khi; CO = tần số mạch × SV.",
            "Khi cập nhật mỗi 60 giây; bản 4.0 thêm Khi-fast (20 giây) để theo kịp khi dùng thuốc vận mạch.",
            "Chất lượng đường truyền áp lực quyết định độ chính xác."],
 boi_canh="Cung lượng tim liên tục từ đường động mạch (APCO) giúp theo dõi lưu lượng mà không cần catheter động mạch phổi. Hiểu nguyên lý giúp đọc đúng con số và biết khi nào cần thận trọng.",
 noi_dung="Nguyên lý: áp lực mạch tỷ lệ thuận với thể tích nhát bóp và tỷ lệ nghịch với độ giãn nở của động mạch chủ.\nBước 1: thuật toán lấy mẫu sóng động mạch 100 lần mỗi giây trong 20 giây (2.000 điểm) và tính độ lệch chuẩn của áp lực động mạch (σAP), đại diện cho áp lực mạch.\nBước 2: σAP được nhân với hệ số chuyển đổi Khi (χ), một phương trình đa thức đa biến phản ánh trương lực mạch, tính từ tần số mạch, MAP, độ giãn nở mạch lớn ước tính theo tuổi, giới, diện tích da, cùng độ lệch (skewness) và độ nhọn (kurtosis) của hình dạng sóng.\nKết quả: SV = σAP × χ và CO = tần số mạch × SV. Khi được cập nhật mỗi 60 giây; thế hệ thuật toán 4.0 thêm Khi-fast cập nhật mỗi 20 giây và bổ sung dữ liệu bệnh nhân phẫu thuật nguy cơ cao, tình trạng tăng động hoặc giãn mạch.\nThực hành: kiểm tra chất lượng sóng (test sóng vuông, không nối thêm dây, khóa ba chạc thừa) trước khi tin con số. Nhà sản xuất lưu ý các tình huống khó như hở van động mạch chủ, co mạch ngoại vi nặng khi sốc hoặc hạ thân nhiệt; khi đó có thể cân nhắc đường động mạch đùi hoặc catheter động mạch phổi.\nCó thể tự xem các màn hình FloTrac, Acumen IQ trên simulator HemoSphere Alta của Bác sĩ Hồi sức.",
 han_che="Bài giải thích dựa trên tài liệu kỹ thuật (white paper) của nhà sản xuất, không phải nghiên cứu độc lập. Độ chính xác của phương pháp tâm thu động mạch trong từng tình huống lâm sàng cần đối chiếu với các nghiên cứu kiểm định.",
 nguon="Frazier, Hatib · White paper FloTrac (BD Advanced Patient Monitoring)", link_goc="https://www.bd.com/content/dam/bd-assets/na/advanced-patient-monitoring/web-published/eu-assets-for-bd-com/flotrac-algorithm-white-paper.pdf"))

B.append(dict(
 id="tu-dieu-hoa-xu-huong", loai="sang-tao", chu_de="Thần kinh · Công nghệ", khung="sang_tao", hinh="lassen",
 tieu_de="Tự điều hòa não đang đi ra khỏi phòng hồi sức thần kinh: từ PRx xâm lấn đến chỉ số không xâm lấn",
 tom_tat="PRx từ ICP vẫn là chỉ số tự điều hòa được kiểm chứng nhiều nhất. Song song, các chỉ số dựa trên NIRS và Doppler đang mở rộng khái niệm này sang gây mê và hồi sức tổng quát.",
 tom_nhanh=["PRx, ORx: cần ICP, PbtO2 xâm lấn; bằng chứng mạnh nhất ở chấn thương sọ não.",
            "TOx, COx và các chỉ số tương tự dùng NIRS trên trán, không xâm lấn.",
            "Monitor huyết động thế hệ mới đã tích hợp chỉ số tự điều hòa não từ NIRS."],
 boi_canh="Khái niệm “đích huyết áp cá thể hóa theo tự điều hòa” ra đời từ hồi sức thần kinh, nơi có sẵn ICP xâm lấn để tính PRx. Câu hỏi lớn hiện nay là đưa khái niệm này đến bệnh nhân không có đầu dò nội sọ.",
 noi_dung="Ở bệnh nhân có theo dõi xâm lấn, PRx (tương quan MAP – ICP) và ORx (tương quan CPP – PbtO2) cho phép ước tính CPPopt và vùng tự điều hòa của từng người. Các máy theo dõi thần kinh hiện nay tính PRx, ORx và CPPopt ngay tại giường, không cần phần mềm nghiên cứu riêng.\nỞ bệnh nhân không có đầu dò nội sọ, tổng quan của nhóm Uppsala (World Neurosurgery 2022) điểm lại các chỉ số không xâm lấn như Mx, Sx từ Doppler xuyên sọ và TOx từ NIRS. Chúng mở rộng khả năng áp dụng nhưng mức kiểm chứng thấp hơn PRx.\nTrên thị trường, BD giới thiệu chỉ số tự điều hòa não CAI (Cerebral Autoregulation Index) trên monitor HemoSphere Alta khi dùng cảm biến ForeSight IQ ở não kèm một đường huyết áp động mạch, giúp ước đoán tự điều hòa còn nguyên vẹn hay suy giảm.\nHai hướng bổ sung cho nhau: theo dõi xâm lấn cho bệnh nhân tổn thương não nặng cần ICP, PbtO2; chỉ số không xâm lấn cho gây mê và hồi sức tổng quát, nơi đặt đầu dò nội sọ không có chỉ định.",
 han_che="Bài tổng hợp xu hướng, không phải tóm tắt một nghiên cứu. Đồng thuận Delphi 2021 ghi nhận chưa có phương pháp đo tự điều hòa nào được kiểm chứng đầy đủ và chưa có cách thống nhất để đưa vào phác đồ.",
 nguon="Tổng hợp: Svedung Wettervik 2022; Depreitere 2021; thông tin sản phẩm của nhà sản xuất", link_goc="https://doi.org/10.1016/j.wneu.2021.11.027"))

B.append(dict(
 id="bd-apm", loai="san-pham", chu_de="BD", khung="san_pham", hinh="alta",
 tieu_de="Mảng hồi sức của Edwards nay mang tên BD Advanced Patient Monitoring",
 tom_tat="BD hoàn tất mua lại nhóm sản phẩm Critical Care của Edwards Lifesciences từ tháng 9/2024; các dòng Swan-Ganz, FloTrac, ClearSight, ForeSight và HemoSphere nay thuộc BD Advanced Patient Monitoring.",
 tom_nhanh=["Thương vụ hoàn tất ngày 3/9/2024; đơn vị đặt tại Irvine, California.",
            "Danh mục gồm catheter động mạch phổi Swan-Ganz, cảm biến ít xâm lấn, băng đo ngón tay không xâm lấn, cảm biến oxy mô và monitor.",
            "HemoSphere Alta (ra mắt 4/2025) là sản phẩm lớn đầu tiên sau thương vụ."],
 noi_dung="Ngày 3/9/2024, BD (Becton, Dickinson and Company) thông báo hoàn tất mua lại nhóm sản phẩm Critical Care của Edwards Lifesciences và đổi tên thành BD Advanced Patient Monitoring, trực thuộc mảng BD Medical, đặt tại Irvine, California.\nDanh mục bao gồm catheter động mạch phổi Swan-Ganz, cảm biến ít xâm lấn FloTrac và Acumen IQ, băng đo ngón tay không xâm lấn ClearSight, cảm biến oxy mô ForeSight cùng các monitor HemoSphere. BD cho biết việc kết hợp nền tảng theo dõi với hệ thống truyền dịch của hãng mở ra hướng phát triển theo dõi và điều trị vòng kín trong tương lai.\nTháng 4/2025, BD ra mắt HemoSphere Alta, nền tảng theo dõi huyết động có các thuật toán dự báo, là sản phẩm lớn đầu tiên của BD Advanced Patient Monitoring sau thương vụ.\nVới bác sĩ, tên sản phẩm và công nghệ giữ nguyên; tài liệu mới mang nhãn BD thay cho Edwards.",
 nguon="Thông cáo báo chí BD · 3/9/2024", link_goc="https://news.bd.com/2024-09-03-BD-Completes-Acquisition-of-Critical-Care-from-Edwards-Lifesciences"))

B.append(dict(
 id="alta-thong-so-moi", loai="san-pham", chu_de="BD", khung="san_pham", hinh="alta",
 tieu_de="HemoSphere Alta: áp lực, lưu lượng và oxy mô trên một màn hình, thêm CAI, tHb và GHI",
 tom_tat="Nền tảng huyết động mới của BD kết hợp HPI dự báo tụt huyết áp với các chỉ số mới: tự điều hòa não (CAI), hemoglobin liên tục (tHb) và các thông số tim phải với catheter Swan-Ganz IQ.",
 tom_nhanh=["Màn hình 15,6 inch, xem tối đa 10 xu hướng, màn hình Cockpit.",
            "CAI và tHb cần cảm biến ForeSight IQ; CAI cần thêm đường huyết áp động mạch.",
            "Ba cấu hình máy: All-on-One, Smart Recovery, Cardiac."],
 noi_dung="HemoSphere Alta được BD ra mắt tháng 4/2025, định vị là nền tảng “tất cả trong một” cho áp lực, lưu lượng và oxy mô.\nDự báo: phần mềm Acumen HPI dự báo tụt huyết áp, mở bằng cảm biến Acumen IQ (đường động mạch) hoặc băng đo ngón tay Acumen IQ (không xâm lấn).\nThần kinh và máu: với cảm biến ForeSight IQ, máy có thêm chỉ số tự điều hòa não CAI (cần cảm biến cỡ lớn ở não kèm đường động mạch) và hemoglobin toàn phần liên tục tHb.\nTim phải: với catheter Swan-Ganz IQ, máy có các thông số như Global Hypoperfusion Index (GHI), cung lượng tim liên tục CORV, Smart Wedge và áp lực thất phải.\nGiao diện: màn hình cảm ứng 15,6 inch độ phân giải 1920 × 1080, tối đa 10 xu hướng, màn hình Cockpit, các chế độ Trend, Split, Goal Directed Therapy và test đáp ứng dịch. Máy tương thích các cảm biến, catheter thế hệ trước của hãng.\nThông số khả dụng phụ thuộc cấu hình máy và cảm biến đi kèm; vui lòng liên hệ để được tư vấn cấu hình phù hợp với khoa.",
 nguon="Thông tin sản phẩm BD Advanced Patient Monitoring", link_goc="https://www.bd.com/HemoSphereAlta"))

B.append(dict(
 id="neurosmart-gioi-thieu", loai="san-pham", chu_de="RAUMEDIC", khung="san_pham", hinh="neuro-screen",
 tieu_de="RAUMED NeuroSmart logO: PRx, ORx và CPPopt tính ngay tại giường, không cần phần mềm nghiên cứu",
 tom_tat="Thế hệ máy theo dõi thần kinh mới của RAUMEDIC: màn hình cảm ứng màu, theo dõi tới 4 áp lực xâm lấn và 2 nhiệt độ, đo oxy mô não và tính các chỉ số tự điều hòa, lưu dữ liệu tới 10 ngày.",
 tom_tat_ngan="",
 tom_nhanh=["Tính PRx, ORx và CPPopt kèm đường hồi quy CPPopt trên màn hình.",
            "Phiên bản logO đo thêm áp lực oxy mô não (ptiO2).",
            "Lưu tới 10 ngày; hai cổng USB; xem lại trên máy tính bằng RAUMED DataView."],
 noi_dung="RAUMED NeuroSmart là thế hệ máy theo dõi thần kinh mới của RAUMEDIC (Đức), được phát triển để theo dõi tới bốn áp lực sinh lý đo xâm lấn và tới hai nhiệt độ, đồng thời lưu trữ dài hạn giá trị đo. Phiên bản RAUMED NeuroSmart logO đo và hiển thị thêm áp lực oxy mô não (ptiO2).\nĐiểm khác biệt là máy tính ngay tại giường các chỉ số phản ứng áp lực (PRx), phản ứng oxy (ORx) và áp lực tưới máu não tối ưu (CPPopt), kèm đồ thị hồi quy CPPopt. Đây là các chỉ số trước đây chủ yếu tính bằng phần mềm nghiên cứu ở một số trung tâm lớn, và là nền của các nghiên cứu như COGiTATE hay nghiên cứu Cambridge 2025 về đích CPP.\nMàn hình cảm ứng lớn hiển thị giá trị đo với màu tùy chỉnh; ở từng chế độ màn hình có thể xem sóng, xu hướng với nhiều cách chia thang. Máy có bộ nhớ lưu tới 10 ngày và hai cổng USB (USB và kết nối máy tính); dữ liệu xem lại bằng phần mềm RAUMED DataView.\nCó thể tự thao tác màn hình và luyện bảy kịch bản lâm sàng trên simulator NeuroSmart logO của Bác sĩ Hồi sức.",
 nguon="Thông tin sản phẩm RAUMEDIC", link_goc="https://www.raumedic.com/application-areas/neuromonitoring/neuro-icu/neurosmart"))

for b in B:
    b.setdefault("ngay", NGAY)
    b.setdefault("ai_ho_tro", True)
    b.pop("tom_tat_ngan", None)
