# -*- coding: utf-8 -*-
# Bài tin tức đợt 11/12/2026 (phần 1: hồi sức thần kinh). Nguồn: kho tóm tắt nghiên cứu (đọc toàn văn) + abstract gốc.
NGAY = "2026-12-11"
A = []

A.append(dict(
 id="tl021", loai="nghien-cuu", chu_de="Tự điều hòa và CPPopt", khung="day_du", hinh="prx-cpp", noi_bat=True,
 tieu_de="CPP thấp hơn CPPopt nguy hiểm hơn CPP cao hơn: dữ liệu 809 bệnh nhân chấn thương sọ não",
 tom_tat="Hơn 150.000 giờ theo dõi tại Cambridge cho thấy chỉ cần CPP thấp hơn CPPopt một ít đã liên quan kết cục xấu, còn CPP cao hơn CPPopt nhìn chung thì không. Tác giả đề xuất dùng CPPopt làm ngưỡng dưới của CPP.",
 tom_nhanh=["Quan hệ CPP – PRx không đối xứng: PRx xấu đi dốc khi CPP giảm, chỉ tăng nhẹ khi CPP tăng.",
            "Thời gian CPP dưới CPPopt, và nhất là gần giới hạn dưới tự điều hòa (LLA), liên quan kết cục xấu.",
            "Đích cá thể hóa tiên lượng tốt hơn ngưỡng cố định 60–70 mmHg; vẫn là nghiên cứu hồi cứu một trung tâm."],
 boi_canh="Hướng dẫn Brain Trauma Foundation 2016 khuyến cáo đích CPP 60–70 mmHg cho mọi bệnh nhân chấn thương sọ não nặng, nhưng chính hướng dẫn thừa nhận ngưỡng tối ưu có thể phụ thuộc tình trạng tự điều hòa của từng người. PRx (chỉ số phản ứng áp lực, tương quan giữa dao động chậm của huyết áp động mạch trung bình và ICP) cho phép ước tính CPP tối ưu (CPPopt) cùng giới hạn dưới (LLA) và giới hạn trên (ULA) của vùng tự điều hòa.",
 thiet_ke="Nghiên cứu quan sát hồi cứu trên 809 bệnh nhân chấn thương sọ não người lớn có theo dõi ICP xâm lấn tại khoa hồi sức thần kinh Bệnh viện Addenbrooke's, Cambridge (2002–2023), tổng cộng hơn 150.000 giờ dữ liệu. Tác giả so sánh giá trị tiên lượng của đích CPP cố định với các đích cá thể hóa tính từ PRx (CPPopt, LLA, ULA).",
 ket_qua="Quan hệ giữa CPP và PRx bất đối xứng: khi CPP giảm, PRx xấu đi rất dốc; khi CPP tăng, PRx chỉ tăng nhẹ.\nChỉ cần CPP thấp hơn CPPopt một ít đã liên quan kết cục xấu (OR 1,04 theo liều mỗi giờ; 1,09 theo phần trăm thời gian). Càng xuống gần giới hạn dưới LLA, mối liên quan càng mạnh (OR 1,11 và 1,26).\nNgược lại, CPP cao hơn CPPopt nhìn chung không liên quan kết cục xấu; chỉ khi kéo dài vượt xa giới hạn trên mới thấy liên quan yếu và không nhất quán.\nKhoảng cách giữa CPPopt và LLA thu hẹp dần theo thời gian đi kèm tử vong cao hơn (45% so với 18%).",
 y_nghia="Rủi ro chính nằm ở phía dưới CPPopt. Thay vì cố giữ CPP trong khoảng ±5 mmHg quanh CPPopt, tác giả đề xuất coi CPPopt là mức CPP tối thiểu. Đích cá thể hóa (CPPopt, LLA) tiên lượng tốt hơn ngưỡng cố định 60–70 mmHg.\nTrên thực tế, PRx và CPPopt chỉ cần tín hiệu ICP xâm lấn và huyết áp động mạch xâm lấn sẵn có; kịch bản “CPP dưới CPPopt” trong simulator NeuroSmart logO của Bác sĩ Hồi sức dựa trên kết quả này.",
 han_che="Nghiên cứu quan sát hồi cứu tại một trung tâm có kinh nghiệm lâu năm với phần mềm tính PRx tại giường, nên chỉ chứng minh mối liên quan, chưa chứng minh điều trị theo CPPopt cải thiện kết cục. Cần thử nghiệm ngẫu nhiên để khẳng định.",
 nguon="Bögli và cộng sự · Critical Care 2025", link_goc="https://doi.org/10.1186/s13054-025-05458-9"))

A.append(dict(
 id="synapse-icu", loai="nghien-cuu", chu_de="Áp lực nội sọ", khung="abstract", hinh="globe",
 tieu_de="SYNAPSE-ICU: theo dõi ICP đi kèm tử vong 6 tháng thấp hơn ở bệnh nhân tổn thương não nặng",
 tom_tat="Nghiên cứu quan sát tại 146 khoa hồi sức ở 42 quốc gia: ở bệnh nhân có ít nhất một đồng tử mất phản xạ, theo dõi ICP liên quan tử vong 6 tháng thấp hơn rõ rệt (HR 0,35).",
 tom_nhanh=["2.395 bệnh nhân chấn thương sọ não, chảy máu não, chảy máu dưới nhện; 146 ICU, 42 nước.",
            "Tử vong 6 tháng: 34% ở nhóm có theo dõi ICP so với 49% ở nhóm không theo dõi.",
            "Mức độ dùng theo dõi ICP rất khác nhau giữa các trung tâm (median OR 4,5)."],
 boi_canh="Chỉ định theo dõi áp lực nội sọ ở bệnh nhân tổn thương não cấp và tác động của nó lên kết cục vẫn còn tranh luận, nhất là ngoài chấn thương sọ não. SYNAPSE-ICU được thiết kế để mô tả thực hành theo dõi ICP trên toàn thế giới và liên hệ với kết cục 6 tháng.",
 thiet_ke="Nghiên cứu thuần tập quan sát, tiến cứu, quốc tế tại 146 khoa hồi sức ở 42 quốc gia (3/2018–4/2019). Trong 4.776 bệnh nhân được sàng lọc, 2.395 được đưa vào: 1.287 chấn thương sọ não (54%), 587 chảy máu não (25%), 521 chảy máu dưới nhện (22%); tuổi trung vị 55, 65% nam. Tác giả dùng điểm xu hướng có trọng số nghịch đảo xác suất điều trị để ước tính liên quan giữa theo dõi ICP và kết cục 6 tháng.",
 ket_qua="Tử vong 6 tháng là 34% (441/1.318) ở nhóm có theo dõi ICP và 49% (517/1.049) ở nhóm không theo dõi (p < 0,0001).\nỞ bệnh nhân có ít nhất một đồng tử mất phản xạ, theo dõi ICP liên quan tử vong 6 tháng thấp hơn (HR 0,35; KTC 95% 0,26–0,47).\nTheo dõi ICP cũng liên quan kết cục thần kinh 6 tháng tốt hơn (OR 0,38; KTC 95% 0,26–0,56).\nNhóm có theo dõi được điều trị tích cực hơn (điểm cường độ điều trị TIL trung vị 9 so với 5); mỗi điểm TIL tăng thêm liên quan tử vong thấp hơn (HR 0,94).",
 y_nghia="Ở bệnh nhân nặng, theo dõi ICP gắn với điều trị tăng áp lực nội sọ tích cực hơn và tử vong thấp hơn. Tác giả gợi ý cân nhắc điều trị dựa trên theo dõi ICP ở các ca nặng, bao gồm cả chảy máu não và chảy máu dưới nhện.",
 han_che="Đây là nghiên cứu quan sát: dù đã hiệu chỉnh bằng điểm xu hướng, vẫn có thể còn yếu tố nhiễu chưa đo được, nên chỉ cho thấy mối liên quan chứ không chứng minh nhân quả. Tóm tắt dựa trên abstract và bản thảo công khai của bài báo.",
 nguon="Robba và cộng sự · Lancet Neurology 2021", link_goc="https://doi.org/10.1016/S1474-4422(21)00138-1"))

A.append(dict(
 id="tl018", loai="nghien-cuu", chu_de="Tự điều hòa và CPPopt", khung="day_du", hinh="cppopt-u",
 tieu_de="COGiTATE: điều trị theo CPPopt khả thi và an toàn tại giường",
 tom_tat="Thử nghiệm ngẫu nhiên đa trung tâm đầu tiên về đích CPP theo tự điều hòa: nhóm can thiệp giữ CPP quanh CPPopt 46,5% thời gian, không làm tăng cường độ điều trị hay tổn thương cơ quan.",
 tom_nhanh=["60 bệnh nhân chấn thương sọ não tại 4 bệnh viện ở Hà Lan, Anh, Bỉ.",
            "Hơn 90% khuyến nghị của phần mềm được bác sĩ chấp nhận; đích CPPopt thường cao hơn 70 mmHg.",
            "Tử vong 6 tháng 23% so với 44% nhưng không có ý nghĩa thống kê: chưa phải bằng chứng hiệu quả."],
 boi_canh="Các nghiên cứu quan sát cho thấy CPP càng gần CPPopt thì kết cục càng tốt, nhưng câu hỏi “điều trị theo CPPopt có làm được và có an toàn không” cần thử nghiệm can thiệp trước khi tiến tới thử nghiệm pha III về hiệu quả.",
 thiet_ke="Thử nghiệm ngẫu nhiên có đối chứng pha II, đa trung tâm (4 bệnh viện tuyến cuối ở Hà Lan, Anh, Bỉ), không làm mù, 2/2018–1/2020. 60 bệnh nhân chấn thương sọ não cần theo dõi và điều trị ICP: 32 nhóm can thiệp (đích CPP = CPPopt tính từ PRx bằng phần mềm ICM+, rà soát 6 lần mỗi ngày, tối đa 5 ngày) và 28 nhóm chứng (CPP 60–70 mmHg theo Brain Trauma Foundation).",
 ket_qua="Tiêu chí chính (khả thi): nhóm can thiệp có CPP nằm trong ±5 mmHg của đích 46,5% thời gian, cao hơn có ý nghĩa so với mức 36% đặt ra trong đề cương (p < 0,001).\nAn toàn: điểm cường độ điều trị (TIL) như nhau (7 so với 7); không khác biệt về tổn thương phổi, tim, thận, lượng dịch, noradrenalin hay biến cố bất lợi.\nNhóm can thiệp có CPP trung bình cao hơn (73 so với 68 mmHg) và ít thời gian CPP dưới CPPopt, dưới 60 mmHg hơn.\nTử vong 6 tháng 23% so với 44%, nhưng khác biệt không có ý nghĩa thống kê; nghiên cứu không được thiết kế để đánh giá kết cục.",
 y_nghia="Lần đầu chứng minh tiến cứu rằng đích CPP động theo CPPopt áp dụng được tại giường mà không làm tăng gánh nặng điều trị hạ ICP. Khoảng 55% số đích CPPopt cao hơn 70 mmHg, tức là nằm ngoài khoảng cố định của hướng dẫn. Bài báo cũng mô tả quy trình vận hành thực tế (rà soát 6 lần/ngày, xử lý khi chưa có CPPopt), là mẫu tốt khi khoa xây dựng quy trình theo dõi PRx/CPPopt.",
 han_che="Cỡ mẫu nhỏ, không làm mù, CPPopt không tính được khoảng 25% thời gian, phần mềm ICM+ là phần mềm nghiên cứu và các trung tâm tham gia giàu kinh nghiệm. Khác biệt tử vong chỉ là quan sát, không dùng làm bằng chứng hiệu quả; cần thử nghiệm pha III. Hai tác giả nhận một phần phí bản quyền phần mềm ICM+.",
 nguon="Tas và cộng sự · Journal of Neurotrauma 2021", link_goc="https://doi.org/10.1089/neu.2021.0197"))

A.append(dict(
 id="tl017", loai="nghien-cuu", chu_de="Áp lực nội sọ", khung="day_du", hinh="icp-brain",
 tieu_de="Tổng quan 2026: các chỉ số từ PRx tiên lượng tốt hơn ngưỡng ICP chuẩn",
 tom_tat="9 nghiên cứu, ít nhất 1.240 bệnh nhân chấn thương sọ não nặng: chỉ số dẫn xuất từ PRx phân biệt tử vong tốt hơn ngưỡng ICP chuẩn, và thêm PRx vào mô hình tiên lượng làm AUC tăng.",
 tom_nhanh=["AUC tiên lượng tử vong: chỉ số PRx 0,648–0,747 so với ICP 0,614–0,660.",
            "Thêm PRx vào mô hình sẵn có làm AUC tăng từ +0,039 đến +0,170 (6 nghiên cứu).",
            "Mức chắc chắn của bằng chứng theo GRADE: thấp đến rất thấp."],
 boi_canh="ICP là thông số nền tảng nhưng cùng một giá trị ICP có thể ứng với tình trạng tự điều hòa rất khác nhau. Các chỉ số dẫn xuất từ PRx như ngưỡng ICP cá thể hóa (iICP), thời gian liên tục dài nhất mất tự điều hòa (LCAI), giới hạn dưới phản ứng (LLR) và gánh nặng theo thời gian được đề xuất để bổ sung cho ICP.",
 thiet_ke="Tổng quan hệ thống theo PRISMA (đăng ký PROSPERO), tìm trên PubMed, Web of Science, Scopus các nghiên cứu 2000–2025 so sánh trực tiếp giá trị tiên lượng của chỉ số dẫn xuất từ PRx với ICP chuẩn ở người lớn chấn thương sọ não nặng. Chọn 9 nghiên cứu (ít nhất 1.240 bệnh nhân riêng biệt). Do dị biệt lớn nên tổng hợp dạng tường thuật, không gộp số liệu.",
 ket_qua="Trong đa số nghiên cứu, các chỉ số dẫn xuất từ PRx phân biệt tử vong tốt hơn ngưỡng ICP chuẩn (AUC 0,648–0,747 so với 0,614–0,660) và cả kết cục chức năng.\nCác chỉ số gánh nặng theo thời gian (ví dụ phần trăm thời gian PRx > 0,20, LCAI) tiên lượng tốt hơn ICP trung bình.\nThêm chỉ số PRx vào mô hình tiên lượng có sẵn (như IMPACT, CRASH) làm AUC tăng +0,039 đến +0,170 trong 6 nghiên cứu.",
 y_nghia="Theo dõi liên tục tự điều hòa giúp hiểu rõ hơn mức độ nặng của tổn thương não so với một con số ICP đơn lẻ, và có thể giúp cá thể hóa ngưỡng ICP cho từng bệnh nhân.",
 han_che="Mới là mối liên quan, chưa chứng minh điều trị theo PRx cải thiện kết cục. Bằng chứng GRADE thấp (tử vong, giá trị gia tăng) đến rất thấp (kết cục chức năng); ngưỡng và cách tính chỉ số chưa chuẩn hóa giữa các nghiên cứu. Cần nghiên cứu tiến cứu, đa trung tâm.",
 nguon="Rodziewicz và cộng sự · Journal of Clinical Medicine 2026", link_goc="https://doi.org/10.3390/jcm15124611"))

A.append(dict(
 id="tl012", loai="nghien-cuu", chu_de="Đột quỵ chảy máu não", khung="day_du", hinh="ct-ich",
 tieu_de="Chảy máu não: PRx và CPPopt trong 48 giờ đầu nói nhiều hơn ICP trung bình",
 tom_tat="65 bệnh nhân chảy máu não tự phát nặng: PRx cao và CPP dưới CPPopt là yếu tố độc lập liên quan kết cục xấu, trong khi ICP trung bình không khác biệt giữa hai nhóm.",
 tom_nhanh=["PRx trung bình 0,27 ở nhóm kết cục xấu so với 0,12 ở nhóm còn lại.",
            "CPP thấp hơn CPPopt 4,8 mmHg ở nhóm xấu, cao hơn 4,0 mmHg ở nhóm không xấu.",
            "ICP hai nhóm đều dưới 21 mmHg, không khác biệt."],
 boi_canh="Bằng chứng về PRx và CPPopt chủ yếu đến từ chấn thương sọ não và chảy máu dưới nhện. Vai trò của chúng ở chảy máu não tự phát, nhất là trong giai đoạn sớm, còn ít được nghiên cứu.",
 thiet_ke="Nghiên cứu quan sát hồi cứu, một trung tâm (Porto, Bồ Đào Nha, 2015–2021) trên 65 bệnh nhân chảy máu não tự phát nặng có theo dõi thần kinh xâm lấn trong 48 giờ đầu. Kết cục: thang điểm Rankin sửa đổi sau 6 tháng (xấu = mRS 5–6).",
 ket_qua="PRx trung bình cao hơn ở nhóm kết cục xấu (0,27 so với 0,12).\nỞ nhóm xấu, CPP thực tế thấp hơn CPPopt trung bình 4,8 mmHg; ở nhóm không xấu, CPP cao hơn CPPopt 4,0 mmHg.\nICP không khác biệt giữa hai nhóm, đều dưới 21 mmHg.\nPhân tích đa biến: PRx cao và CPP dưới CPPopt là yếu tố độc lập liên quan kết cục xấu.",
 y_nghia="Trong giai đoạn sớm của chảy máu não, ICP trung bình có thể chưa phải thông số tiên lượng tốt nhất; PRx (suy giảm tự điều hòa khi trên khoảng 0,2) và độ lệch so với CPPopt cho thêm thông tin. Kết quả mở rộng khái niệm CPPopt sang đột quỵ chảy máu.",
 han_che="Cỡ mẫu nhỏ, hồi cứu, một trung tâm; bệnh nhân có theo dõi xâm lấn là nhóm được chọn lọc nên khó khái quát. Chưa đánh giá điều trị theo CPPopt.",
 nguon="Ferreira và cộng sự · Frontiers in Neurology 2026", link_goc="https://doi.org/10.3389/fneur.2026.1845374"))

A.append(dict(
 id="tl011", loai="nghien-cuu", chu_de="Chảy máu dưới nhện", khung="day_du", hinh="sah",
 tieu_de="Chảy máu dưới nhện: CPP lệch xa CPPopt trong 72 giờ đầu đi kèm phù não và tử vong cao hơn",
 tom_tat="90 bệnh nhân vỡ phình có theo dõi ICP từ 7 ngày: CPP càng lệch xa CPPopt trong 3 ngày đầu thì tổn thương não sớm càng nặng, càng hay phải mở sọ giảm áp và tử vong càng cao.",
 tom_nhanh=["Tự điều hòa suy giảm từ rất sớm sau vỡ phình mạch.",
            "Độ lệch CPP – CPPopt tương quan với tổn thương não sớm (r = 0,22), mở sọ giảm áp (r = 0,23), tử vong (r = 0,31).",
            "Hồi cứu, mới là mối liên quan."],
 boi_canh="Tổn thương não sớm (early brain injury, EBI) trong 72 giờ đầu sau chảy máu dưới nhện là yếu tố quyết định kết cục. Câu hỏi đặt ra là giữ CPP gần mức tối ưu theo tự điều hòa ngay từ đầu có liên quan đến mức độ EBI hay không.",
 thiet_ke="Nghiên cứu thuần tập hồi cứu tại Göttingen (2012–2020). Trong 324 bệnh nhân chảy máu dưới nhện do vỡ phình, 90 người được theo dõi ICP từ 7 ngày trở lên nên tính được PRx và CPPopt. EBI chấm bằng thang SEBES ngày thứ 3 (≥ 3 là nặng).",
 ket_qua="CPP lệch càng xa CPPopt trong 72 giờ đầu thì EBI càng nặng (r = 0,22), càng hay phải mở sọ giảm áp do phù não tiến triển (r = 0,23) và tử vong càng cao (r = 0,31).",
 y_nghia="Gợi ý lợi ích của việc giữ CPP gần CPPopt ngay từ những ngày đầu sau vỡ phình, giai đoạn mà theo dõi ICP và huyết áp động mạch xâm lấn thường đã có sẵn.",
 han_che="Hồi cứu, một trung tâm; các hệ số tương quan ở mức yếu đến vừa; mới là mối liên quan, chưa chứng minh nhân quả. Cần thử nghiệm tiến cứu điều trị theo CPPopt sớm.",
 nguon="Malinova và cộng sự · Neurocritical Care 2024", link_goc="https://doi.org/10.1007/s12028-023-01822-1"))

A.append(dict(
 id="tl009", loai="nghien-cuu", chu_de="Chảy máu dưới nhện", khung="day_du", hinh="sah",
 tieu_de="Thiếu máu não muộn: CPP tụt dưới CPPopt khoảng 3 giờ trước khi DCI xuất hiện",
 tom_tat="39 bệnh nhân chảy máu dưới nhện: CPPopt tăng từ khoảng 30 giờ trước DCI và CPP tụt dưới CPPopt kèm PRx xấu đi ngay trước biến cố. Nâng huyết áp theo phác đồ chuẩn thường vượt xa mức tối ưu.",
 tom_nhanh=["CPPopt tăng từ 82,8 lên 86,3 mmHg trong khoảng 30 giờ trước DCI.",
            "Khoảng 3 giờ trước DCI, CPP – CPPopt giảm từ −0,2 xuống −7,7 mmHg.",
            "Nâng huyết áp tâm thu > 180 mmHg đẩy CPP vượt CPPopt trung bình 12,4 mmHg."],
 boi_canh="Thiếu máu não muộn (DCI) là nguyên nhân chính gây tàn tật sau chảy máu dưới nhện do vỡ phình. Điều trị thường là nâng huyết áp theo đích cố định cho mọi bệnh nhân, trong khi nhu cầu tưới máu não của từng người khác nhau.",
 thiet_ke="Phân tích hồi cứu dữ liệu thu thập tiến cứu trên 39 bệnh nhân chảy máu dưới nhện do vỡ phình có theo dõi thần kinh xâm lấn (20 có DCI, 19 không) tại Bệnh viện Đại học Aachen, phối hợp Columbia và Maastricht.",
 ket_qua="CPPopt tăng từ khoảng 30 giờ trước khi DCI xuất hiện (82,8 lên 86,3 mmHg).\nKhoảng 3 giờ trước DCI, CPP tụt xuống dưới CPPopt (chênh lệch từ −0,2 xuống −7,7 mmHg) kèm PRx xấu đi.\nNâng huyết áp chủ động theo phác đồ chuẩn (huyết áp tâm thu > 180 mmHg) đẩy CPP vượt CPPopt trung bình +12,4 mmHg.\nĐáp ứng điều trị không tương quan với giá trị tuyệt đối của CPP hay CPPopt.",
 y_nghia="Tự điều hòa xấu đi và CPP tụt dưới CPPopt có thể là tín hiệu cảnh báo sớm DCI. Nâng huyết áp “một cỡ cho tất cả” thường vượt quá mức tối ưu của từng bệnh nhân; tác giả gợi ý cá thể hóa đích huyết áp theo CPPopt.",
 han_che="Cỡ mẫu rất nhỏ, phân tích hồi cứu; định nghĩa thời điểm DCI có thể sai lệch. Cần nghiên cứu tiến cứu trước khi dùng CPPopt để hướng dẫn điều trị DCI.",
 nguon="Weiss và cộng sự · Critical Care Medicine 2022", link_goc="https://doi.org/10.1097/CCM.0000000000005396"))

A.append(dict(
 id="tl010", loai="nghien-cuu", chu_de="Oxy mô não", khung="day_du", hinh="pbto2",
 tieu_de="Giữ CPP không thấp hơn CPPopt giúp tránh thiếu oxy mô não sau chảy máu dưới nhện",
 tom_tat="131 bệnh nhân ở 2 trung tâm: PbtO2 giảm khi CPP thấp hơn CPPopt và ổn định khi CPP từ CPPopt trở lên. Thiếu oxy mô não chiếm 34,6% số đo.",
 tom_nhanh=["Quan hệ không tuyến tính giữa độ lệch CPP – CPPopt và PbtO2.",
            "PbtO2 < 20 mmHg chiếm 34,6% số đo, gặp nhiều hơn khi CPP dưới CPPopt.",
            "CPPopt và PbtO2 bổ sung cho nhau, không thay thế nhau."],
 boi_canh="CPPopt phản ánh tự điều hòa toàn thể, còn áp lực oxy mô não (PbtO2) đo tình trạng oxy tại một vùng nhu mô. Hiểu mối quan hệ giữa hai thông số giúp quyết định có cần theo dõi đa phương thức hay không.",
 thiet_ke="Phân tích hồi cứu dữ liệu tiến cứu từ 2 trung tâm (Columbia, Aachen) trên 131 bệnh nhân chảy máu dưới nhện do vỡ phình, xem quan hệ giữa độ lệch CPP so với CPPopt (ΔCPP) và PbtO2.",
 ket_qua="Quan hệ không tuyến tính: PbtO2 giảm khi CPP thấp hơn CPPopt và ổn định khi CPP ≥ CPPopt, nhưng dao động giữa các bệnh nhân lớn.\nThiếu oxy mô não (PbtO2 < 20 mmHg) chiếm 34,6% số đo, gặp nhiều hơn khi ΔCPP < 0.\nDiễn biến tương tự ở nhóm có và không có thiếu máu não muộn.",
 y_nghia="Giữ CPP từ CPPopt trở lên giúp tránh giảm oxy mô não. PbtO2 phát hiện thiếu tưới máu khu trú mà CPPopt (thông số toàn thể) không thấy, nên tác giả khuyến nghị theo dõi kết hợp CPP/CPPopt với PbtO2.",
 han_che="Phân tích hồi cứu; PbtO2 chỉ phản ánh vùng nhỏ quanh đầu dò và vị trí đặt có thể khác nhau giữa bệnh nhân; dao động cá thể lớn nên khó đặt một ngưỡng chung.",
 nguon="Megjhani, Weiss và cộng sự · Stroke 2023", link_goc="https://doi.org/10.1161/STROKEAHA.122.040339"))

A.append(dict(
 id="tl020", loai="nghien-cuu", chu_de="Oxy mô não", khung="day_du", hinh="pbto2",
 tieu_de="Phân tích gộp 16 nghiên cứu: thêm oxy mô não vào theo dõi ICP liên quan kết cục tốt hơn",
 tom_tat="2.604 bệnh nhân chấn thương sọ não nặng: theo dõi phối hợp PbtO2 và ICP liên quan tỉ lệ kết cục thần kinh thuận lợi sau 6 tháng cao hơn (RR 1,33) và tử vong dài hạn thấp hơn (RR 0,72).",
 tom_nhanh=["16 nghiên cứu: 4 thử nghiệm ngẫu nhiên, 12 nghiên cứu thuần tập.",
            "Kết cục thần kinh thuận lợi RR 1,33 (1,17–1,51); tử vong dài hạn RR 0,72 (0,59–0,87).",
            "Lợi ích chủ yếu đến từ nghiên cứu thuần tập; riêng 4 RCT chưa có ý nghĩa thống kê."],
 boi_canh="Thiếu oxy não có thể xảy ra khi ICP và CPP bình thường. Câu hỏi là thêm theo dõi áp lực oxy mô não (PbtO2) vào ICP có cải thiện kết cục so với chỉ theo dõi ICP hay không.",
 thiet_ke="Tổng quan hệ thống và phân tích gộp (PubMed, Embase, Scopus, Cochrane đến 4/2024) gồm 16 nghiên cứu với 2.604 bệnh nhân chấn thương sọ não nặng: 1.039 theo dõi phối hợp PbtO2 + ICP và 1.565 chỉ theo dõi ICP.",
 ket_qua="Gộp chung, theo dõi phối hợp liên quan tỉ lệ kết cục thần kinh thuận lợi sau 6 tháng cao hơn (RR 1,33; KTC 95% 1,17–1,51) và tử vong dài hạn thấp hơn (RR 0,72; 0,59–0,87).\nKhông khác biệt về tử vong trong viện (RR 0,81; 0,66–1,01), thời gian nằm ICU và nằm viện.\nKhi chỉ gộp 4 thử nghiệm ngẫu nhiên, khác biệt về kết cục thần kinh (RR 1,12; 0,91–1,37) và tử vong dài hạn (RR 0,71; 0,37–1,33) chưa có ý nghĩa thống kê.",
 y_nghia="Ủng hộ việc bổ sung theo dõi oxy mô não bên cạnh ICP ở chấn thương sọ não nặng, đúng với hướng của đồng thuận SIBICC 2020 về xử trí phối hợp ICP và PbtO2.",
 han_che="Lợi ích chủ yếu đến từ nghiên cứu thuần tập (phần lớn hồi cứu); có dấu hiệu sai lệch xuất bản; tác giả tự đánh giá chất lượng bằng chứng thấp. PbtO2 chỉ đo một vùng nhỏ, vị trí đặt đầu dò chưa thống nhất. Đang chờ các thử nghiệm ngẫu nhiên lớn.",
 nguon="Zhang và cộng sự · PeerJ 2024", link_goc="https://doi.org/10.7717/peerj.18086"))

A.append(dict(
 id="tl023", loai="nghien-cuu", chu_de="Tự điều hòa và CPPopt", khung="kinh_dien", hinh="cppopt-u",
 tieu_de="Kinh điển: không chỉ một con số CPPopt mà cả “khoảng an toàn” cho từng bệnh nhân",
 tom_tat="729 bệnh nhân chấn thương sọ não: từ đường cong CPP – PRx có thể ước tính giới hạn dưới và trên của tự điều hòa. Thời gian CPP dưới giới hạn dưới liên quan tử vong; CPP cao thì không.",
 tom_nhanh=["CPPopt trung bình 78,6 mmHg; giới hạn dưới 59,3; giới hạn trên 96,0 mmHg.",
            "Chỉ 19% thời gian CPP nằm trong khoảng 60–70 mmHg của hướng dẫn.",
            "Mô hình dùng giới hạn cá thể hóa tiên lượng tử vong tốt nhất (AUC 0,82)."],
 boi_canh="CPPopt là điểm thấp nhất của đường cong chữ U giữa CPP và PRx. Nhóm Cambridge đặt câu hỏi: ngoài điểm tối ưu, có thể ước tính cả giới hạn dưới (LLR) và trên (ULR) của vùng phản ứng áp lực còn nguyên vẹn không, và các giới hạn này có giá trị tiên lượng không.",
 thiet_ke="Phân tích hồi cứu dữ liệu tiến cứu tại khoa hồi sức thần kinh Cambridge trên 729 bệnh nhân chấn thương sọ não nặng (1996–2016). Đường cong CPP – PRx được khớp tự động bằng phương pháp đa cửa sổ; LLR và ULR là điểm đường cong cắt ngưỡng PRx = 0,3.",
 ket_qua="CPPopt trung bình 78,6 mmHg; LLR 59,3 mmHg; ULR 96,0 mmHg. Phương pháp đa cửa sổ nâng thời gian có CPPopt từ 60% lên 93%.\nChỉ 19% thời gian CPP nằm trong khoảng 60–70 mmHg của hướng dẫn.\nPhần trăm thời gian CPP dưới LLR liên quan tử vong (AUC 0,73; OR 1,06) và kết cục xấu (OR 1,04) sau hiệu chỉnh tuổi, GCS, ICP trung bình; thời gian CPP cao (trên 70 mmHg hoặc trên CPPopt + 10) không liên quan tử vong.\nMô hình dùng giới hạn cá thể hóa tiên lượng tử vong tốt nhất (AUC 0,82).",
 y_nghia="Đường cong CPP – PRx cho mỗi bệnh nhân một khoảng an toàn riêng (trung bình rộng khoảng 37 mmHg); người cao tuổi có khoảng hẹp hơn và giới hạn dưới cao hơn. Đích CPP linh hoạt theo khoảng này có thể giúp giảm dùng thuốc vận mạch, dịch khi khoảng an toàn rộng.",
 han_che="Hồi cứu, một trung tâm; ngưỡng PRx 0,3 để xác định giới hạn là quy ước; chưa có thử nghiệm can thiệp dựa trên LLR/ULR.",
 nguon="Donnelly và cộng sự · Critical Care Medicine 2017", link_goc="https://doi.org/10.1097/CCM.0000000000002575"))

A.append(dict(
 id="aries-2012", loai="nghien-cuu", chu_de="Tự điều hòa và CPPopt", khung="kinh_dien", hinh="prx-cpp",
 tieu_de="Kinh điển: thuật toán tính CPPopt tự động, liên tục ra đời như thế nào",
 tom_tat="Bài báo năm 2012 trên 327 bệnh nhân chấn thương sọ não đặt nền cho cách tính CPPopt ngày nay: cửa sổ 4 giờ, cập nhật mỗi phút. CPP dưới CPPopt liên quan tử vong, trên CPPopt liên quan tàn tật nặng.",
 tom_nhanh=["PRx chia theo khoảng CPP 5 mmHg, khớp parabol, cửa sổ trượt 4 giờ cập nhật mỗi phút.",
            "CPPopt tính được trung bình 55% thời gian ghi; 69% đường cong có hình chữ U.",
            "Ngưỡng cá thể CPPopt − 2 mmHg phân biệt tử vong tốt hơn ngưỡng cố định 60 hay 70 mmHg."],
 boi_canh="Trước 2012, CPPopt thường được xác định thủ công, hồi cứu. Để dùng tại giường cần một thuật toán tự động, chạy liên tục và đủ ổn định.",
 thiet_ke="Nghiên cứu quan sát hồi cứu trên 327 bệnh nhân chấn thương sọ não tại Bệnh viện Addenbrooke's, Cambridge (2003–2009). Thuật toán chia PRx theo khoảng CPP 5 mmHg, khớp đường cong parabol trên cửa sổ trượt 4 giờ, cập nhật mỗi phút; có CPPopt sau tối thiểu 2 giờ theo dõi.",
 ket_qua="CPPopt tính được trung bình 55% thời gian ghi; 69% đường cong hình chữ U, 22% đi lên, 9% đi xuống.\nHiệu số CPP – CPPopt liên quan kết cục 6 tháng (χ² = 45, p < 0,001): CPP thấp hơn CPPopt liên quan tử vong, cao hơn CPPopt liên quan tàn tật nặng; kết cục thuận lợi cao nhất khi CPP quanh CPPopt.\nNgưỡng cá thể CPPopt − 2 mmHg phân biệt tử vong tốt hơn ngưỡng cố định 60 mmHg (χ² = 13) hay 70 mmHg.",
 y_nghia="Đây là nền móng của các phần mềm tính CPPopt liên tục hiện nay và của thử nghiệm COGiTATE sau này. Kết quả cũng gợi ý CPP quá cao so với CPPopt không phải vô hại.",
 han_che="Quan sát hồi cứu một trung tâm, chỉ cho thấy mối liên quan; CPPopt không tính được gần một nửa thời gian ghi ở phiên bản thuật toán này (các phương pháp đa cửa sổ sau đó đã cải thiện).",
 nguon="Aries và cộng sự · Critical Care Medicine 2012", link_goc="https://doi.org/10.1097/CCM.0b013e3182514eb6"))

A.append(dict(
 id="tl022", loai="nghien-cuu", chu_de="Tự điều hòa và CPPopt", khung="day_du", hinh="delphi",
 tieu_de="Đồng thuận Delphi: không có một đích CPP đúng cho mọi bệnh nhân, CPP dưới 50 mmHg không bao giờ chấp nhận được",
 tom_tat="25 chuyên gia quốc tế đạt đồng thuận 25 mệnh đề về tự điều hòa mạch não trong chấn thương sọ não nặng: CPP thấp nguy hiểm hơn CPP cao và suy giảm tự điều hòa liên quan độc lập với kết cục xấu.",
 tom_nhanh=["Vùng CPP an toàn khác nhau giữa các bệnh nhân và thay đổi theo thời gian.",
            "Thông tin tự điều hòa hữu ích nhưng xếp sau ICP, CPP và PbtO2.",
            "Chưa đồng thuận về phương pháp đo nào đủ kiểm chứng và cách đưa vào phác đồ."],
 boi_canh="Theo dõi tự điều hòa mạch máu não (cerebrovascular autoregulation, CA) đã có trong nghiên cứu nhiều năm nhưng chưa có hướng dẫn chính thức về cách hiểu và dùng trong lâm sàng.",
 thiet_ke="Đồng thuận Delphi của 25 chuyên gia lâm sàng quốc tế: 77 mệnh đề qua 2 vòng khảo sát trực tuyến, 1 buổi họp trực tiếp tại Leuven và vòng khảo sát thứ 3; đồng thuận khi trên 75% đồng ý.",
 ket_qua="Đạt đồng thuận 25 mệnh đề, 5 mệnh đề không đạt đồng thuận.\nĐồng thuận: suy giảm tự điều hòa không phải có/không mà là quá trình động làm hẹp và dịch chuyển vùng bình nguyên lưu lượng máu não; không tồn tại đích CPP tuyệt đối chung cho mọi bệnh nhân; không bao giờ chấp nhận CPP < 50 mmHg; CPP thấp có hại hơn CPP cao; suy giảm tự điều hòa làm giảm khả năng chịu đựng ICP cao, PbtO2 thấp và liên quan độc lập với kết cục.\nKhông đạt đồng thuận về độ chính xác, độ tin cậy của bất kỳ phương pháp đo nào, cũng như cách đưa thông tin tự điều hòa vào phác đồ.",
 y_nghia="Đồng thuận ủng hộ hướng cá thể hóa đích CPP và coi theo dõi tự điều hòa là thông tin bổ sung có giá trị, đồng thời chỉ rõ khoảng trống cần thử nghiệm ngẫu nhiên (COGiTATE là bước đầu).",
 han_che="Là ý kiến chuyên gia (mức bằng chứng thấp), không phải kết quả thử nghiệm; nhóm chuyên gia chủ yếu từ các trung tâm có kinh nghiệm theo dõi tự điều hòa.",
 nguon="Depreitere và cộng sự · Neurocritical Care 2021", link_goc="https://doi.org/10.1007/s12028-020-01185-x"))

A.append(dict(
 id="tl019", loai="nghien-cuu", chu_de="Guideline · Oxy mô não", khung="kinh_dien", hinh="ab-matrix",
 tieu_de="SIBICC 2020: khi có cả ICP và oxy mô não, xếp bệnh nhân vào 4 loại A–D để xử trí",
 tom_tat="42 chuyên gia ở 6 châu lục xây dựng thuật toán xử trí chấn thương sọ não nặng khi đặt đồng thời đầu dò ICP và PbtO2: ma trận 2×2 với ngưỡng ICP 22 mmHg và PbtO2 20 mmHg, mỗi loại bất thường có thuật toán 3 bậc riêng.",
 tom_nhanh=["Loại C (ICP bình thường, thiếu oxy não) chỉ phát hiện được khi đo PbtO2.",
            "Loại B (ICP cao, PbtO2 bình thường): bậc 3 được cân nhắc tăng thông khí vừa phải (PaCO2 30–32 mmHg).",
            "Loại D (cả hai bất thường): không tăng thông khí; truyền máu để nâng PbtO2 chỉ ở bậc 3."],
 boi_canh="Thuật toán SIBICC 2019 dành cho bệnh nhân chỉ theo dõi ICP. Phần tiếp theo (2020) trả lời câu hỏi: khi có thêm áp lực oxy mô não, quyết định điều trị thay đổi thế nào.",
 thiet_ke="Đồng thuận Delphi của 42 chuyên gia (hồi sức, phẫu thuật thần kinh, chấn thương, cấp cứu; 6 châu lục): 8 khảo sát trực tuyến, họp trực tiếp tại Seattle 4/2019, ngưỡng đồng thuận ≥ 80%.",
 ket_qua="Ma trận 2×2: loại A (ICP và PbtO2 bình thường, không cần điều trị thêm), B (ICP cao, PbtO2 bình thường), C (ICP bình thường, thiếu oxy não), D (cả hai bất thường). Mỗi loại B, C, D có thuật toán 3 bậc, cộng bậc 0 chăm sóc nền tảng.\nLoại C: nâng FiO2 lên 60% ở bậc 1, PaO2 tới 150 mmHg ở bậc 2; tăng oxy đẳng áp trên 150 mmHg và truyền một đơn vị hồng cầu (khi PbtO2 < 20 mmHg kèm Hb < 9) chỉ ở bậc 3.\nLoại B: biết não không thiếu oxy nên có thể cân nhắc tăng thông khí vừa phải (PaCO2 30–32 mmHg) ở bậc 3, điều không an toàn khi không có PbtO2.\nLoại D: không tăng thông khí; phối hợp điều trị ICP và PbtO2 nhưng tránh biện pháp làm nặng bên kia.",
 y_nghia="PbtO2 là thông số được hội đồng chọn hàng đầu sau ICP. Thuật toán cho thấy cụ thể thông tin oxy mô não làm thay đổi xử trí ra sao, và là khung tham khảo khi khoa triển khai theo dõi đa phương thức với catheter đo đồng thời ICP, nhiệt độ và PbtO2.",
 han_che="Đồng thuận chuyên gia (bằng chứng mức III), không phải tiêu chuẩn chăm sóc; cho phép điều chỉnh theo điều kiện từng trung tâm. Bài gốc theo giấy phép CC BY-NC 4.0; nội dung trên đây là tóm tắt, đọc bài gốc để có đầy đủ thuật toán.",
 nguon="Chesnut và cộng sự · Intensive Care Medicine 2020", link_goc="https://doi.org/10.1007/s00134-019-05900-x"))

A.append(dict(
 id="tl014", loai="nghien-cuu", chu_de="Áp lực nội sọ", khung="day_du", hinh="meningitis",
 tieu_de="Viêm màng não mủ: tăng áp lực nội sọ gặp tới 93% bệnh nhân và liên quan tử vong",
 tom_tat="Tổng quan hệ thống 18 nghiên cứu: tăng ICP rất thường gặp trong viêm màng não mủ cộng đồng; theo dõi và xử trí dựa trên ICP có thể cải thiện kết cục, dù bằng chứng còn yếu.",
 tom_nhanh=["Cơ chế: phù não, mất tự điều hòa, huyết khối tĩnh mạch, não úng thủy.",
            "Tất cả nghiên cứu dùng theo dõi ICP xâm lấn, phổ biến nhất là dẫn lưu não thất ra ngoài.",
            "Chỉ 1 thử nghiệm ngẫu nhiên; chưa có phác đồ chuẩn."],
 boi_canh="Viêm màng não mủ cộng đồng vẫn có tử vong và di chứng cao. Tăng áp lực nội sọ là một cơ chế gây tổn thương thứ phát, nhưng theo dõi ICP ở nhóm bệnh này chưa phổ biến như ở chấn thương sọ não.",
 thiet_ke="Tổng quan hệ thống theo PRISMA (đăng ký PROSPERO), tìm trên PubMed, Web of Science, Embase, Cochrane được 403 nghiên cứu, chọn 18 (chỉ 1 thử nghiệm ngẫu nhiên có đối chứng).",
 ket_qua="Tăng áp lực nội sọ gặp tới 93% bệnh nhân viêm màng não mủ trong các nghiên cứu.\nTất cả nghiên cứu dùng theo dõi ICP xâm lấn; phổ biến nhất là dẫn lưu não thất ra ngoài (EVD), vừa đo vừa điều trị.\nTăng ICP liên quan rõ với tử vong; theo dõi và xử trí dựa trên ICP có thể cải thiện kết cục.",
 y_nghia="Mở rộng chỉ định cân nhắc theo dõi ICP sang khoa truyền nhiễm và hồi sức nhiễm khuẩn thần kinh ở các ca viêm màng não mủ nặng. Nghiên cứu thực nghiệm trước đó cũng cho thấy mất tự điều hòa lưu lượng máu não xảy ra trước cả khi ICP tăng.",
 han_che="Bằng chứng chủ yếu từ nghiên cứu quan sát, mức độ chắc chắn thấp; các nghiên cứu khác nhau về tiêu chuẩn chọn bệnh, ngưỡng điều trị và kết cục. Cần thử nghiệm ngẫu nhiên và phác đồ chuẩn.",
 nguon="El-Hajj và cộng sự · Neurocritical Care 2024", link_goc="https://doi.org/10.1007/s12028-023-01937-5"))

A.append(dict(
 id="tl013", loai="nghien-cuu", chu_de="Tự điều hòa và CPPopt", khung="kinh_dien", hinh="lassen",
 tieu_de="Hiểu nhanh tự điều hòa não: PRx, Mx, ORx, TOx khác nhau thế nào",
 tom_tat="Bài tổng quan của nhóm Uppsala tóm lược cơ chế tự điều hòa áp lực não, ưu nhược điểm từng phương pháp đo và vai trò trong từng bệnh lý, từ chấn thương sọ não đến viêm màng não.",
 tom_nhanh=["PRx (từ ICP) là chỉ số được kiểm chứng nhiều nhất.",
            "Bằng chứng mạnh nhất cho điều trị theo CPPopt là ở chấn thương sọ não.",
            "Các chỉ số không xâm lấn (Mx từ Doppler, TOx từ NIRS) mở rộng khả năng áp dụng."],
 boi_canh="Tự điều hòa áp lực não giữ lưu lượng máu não ổn định khi huyết áp thay đổi (đường cong Lassen). Sau tổn thương não cấp, cơ chế này thường bị rối loạn và góp phần gây tổn thương thứ phát.",
 thiet_ke="Bài tổng quan tường thuật về sinh lý, phương pháp theo dõi và vai trò lâm sàng của tự điều hòa áp lực não, truy cập mở.",
 ket_qua="Phương pháp theo dõi: PRx từ ICP, Mx và Sx từ Doppler xuyên sọ, ORx từ PbtO2, TOx từ NIRS; mỗi phương pháp có ưu nhược điểm riêng về độ xâm lấn, độ liên tục và mức kiểm chứng.\nChấn thương sọ não: rối loạn tự điều hòa dự báo kết cục xấu; nhắm đích CPPopt có thể cải thiện chuyển hóa và kết cục.\nChảy máu dưới nhện: co thắt mạch kèm rối loạn tự điều hòa dẫn tới thiếu máu não muộn; vai trò CPPopt chưa rõ.\nĐột quỵ thiếu máu: quản lý huyết áp theo mức tối ưu giảm chuyển dạng chảy máu và phù não. Moyamoya, chảy máu não, viêm màng não do vi khuẩn: rối loạn tự điều hòa thường gặp và liên quan kết cục xấu.",
 y_nghia="Là tài liệu nền nên đọc trước khi đi vào các nghiên cứu về PRx và CPPopt; hữu ích khi khoa cân nhắc xây dựng gói theo dõi đa phương thức (ICP, PbtO2, Doppler, NIRS).",
 han_che="Tổng quan tường thuật, không phải tổng quan hệ thống; mức bằng chứng ở nhiều bệnh lý ngoài chấn thương sọ não còn hạn chế.",
 nguon="Svedung Wettervik và cộng sự · World Neurosurgery 2022", link_goc="https://doi.org/10.1016/j.wneu.2021.11.027"))

A.append(dict(
 id="tl041", loai="nghien-cuu", chu_de="Guideline · Áp lực nội sọ", khung="kinh_dien", hinh="sibicc",
 tieu_de="SIBICC 2019: phác đồ ba bậc khi chỉ theo dõi ICP, đọc trong 5 phút",
 tom_tat="Bậc 0 cho mọi bệnh nhân, điều trị khi ICP trên 22 mmHg, ba bậc nguy cơ tăng dần với 10, 4 và 3 biện pháp, đánh giá lại mỗi lần chuyển bậc và nghiệm pháp thử thách MAP ở bậc 2.",
 tom_nhanh=["Trong một bậc các biện pháp tương đương, không xếp thứ tự; được bỏ bậc khi có lợi.",
            "Tăng thông khí nhẹ PaCO2 32–35 mmHg chỉ ở bậc 2; hạ thân nhiệt 35–36 °C chỉ ở bậc 3.",
            "Bản phác đồ tiếng Việt đầy đủ có ở mục Quy trình – phác đồ."],
 boi_canh="Hướng dẫn Brain Trauma Foundation 2016 chỉ đưa ra khuyến cáo dựa trên bằng chứng và không kèm phác đồ. SIBICC bổ sung khoảng trống này bằng đồng thuận chuyên gia để có thuật toán dùng được tại giường.",
 thiet_ke="Đồng thuận Delphi của 42 chuyên gia (10 hồi sức thần kinh, 23 phẫu thuật thần kinh, 5 thần kinh/hồi sức thần kinh, 2 phẫu thuật chấn thương, 2 cấp cứu; 6 châu lục): 8 khảo sát trực tuyến, họp trực tiếp tại Seattle 4/2019, ngưỡng đồng thuận 80%.",
 ket_qua="Bậc 0: chăm sóc nền tảng cho mọi bệnh nhân có theo dõi ICP (nâng đầu 30–45°, giảm đau an thần, SpO2 ≥ 94%, CPP ban đầu ≥ 60 mmHg, Hb > 7 g/dL…).\nKhi ICP > 22 mmHg: bậc 1 (10 biện pháp, gồm giữ CPP 60–70 mmHg, tăng an thần giảm đau, PaCO2 35–38 mmHg, mannitol hoặc muối ưu trương ngắt quãng, dẫn lưu dịch não tủy); bậc 2 (4 biện pháp, gồm giảm CO2 nhẹ 32–35 mmHg, thuốc giãn cơ, nghiệm pháp thử thách MAP); bậc 3 (3 biện pháp: hôn mê barbiturat, mở sọ giải ép thứ phát, hạ thân nhiệt nhẹ 35–36 °C).\nDanh sách biện pháp không dùng thường quy (ví dụ corticosteroid, furosemid, hạ PaCO2 dưới 30 mmHg, nâng CPP trên 90 mmHg) và định nghĩa “xấu đi thần kinh nghiêm trọng” kèm xử trí khẩn.",
 y_nghia="Nghiệm pháp thử thách MAP (tăng MAP 10 mmHg tối đa 20 phút) là cách đánh giá tự điều hòa tại giường khi chưa có PRx liên tục; với máy tính PRx và CPPopt liên tục, bác sĩ có thêm thông tin tự điều hòa theo thời gian thực.",
 han_che="Đồng thuận chuyên gia (bằng chứng mức III), không phải tiêu chuẩn chăm sóc và không thay thế phán đoán lâm sàng. Bài gốc theo giấy phép CC BY-NC 4.0.",
 nguon="Hawryluk và cộng sự · Intensive Care Medicine 2019", link_goc="https://doi.org/10.1007/s00134-019-05805-9", xem_them=[["Phác đồ SIBICC tiếng Việt (chỉ theo dõi ICP)","quy-trinh/sibicc-icp/index.html"]]))

for a in A:
    a.setdefault("ngay", NGAY)
    a.setdefault("ai_ho_tro", True)
