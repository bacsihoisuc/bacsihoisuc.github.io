/* Bác sĩ Hồi sức — DỮ LIỆU TIN TỨC (tệp sinh tự động từ _noi-dung/tin.json, đừng sửa tay: sửa tin.json rồi chạy node _tools/build_tin.js) */
window.CATRUC_LOAI_TIN = {
  "nghien-cuu": "Nghiên cứu",
  "san-pham": "Sản phẩm",
  "sang-tao": "Sáng tạo",
  "su-kien": "Sự kiện & đào tạo",
  "simulation": "Simulation"
};

window.CATRUC_TIN = [
 {
  "id": "tl021",
  "loai": "nghien-cuu",
  "chu_de": "Tự điều hòa và CPPopt",
  "khung": "day_du",
  "hinh": "prx-cpp",
  "noi_bat": true,
  "tieu_de": "CPP thấp hơn CPPopt nguy hiểm hơn CPP cao hơn: dữ liệu 809 bệnh nhân chấn thương sọ não",
  "tom_tat": "Hơn 150.000 giờ theo dõi tại Cambridge cho thấy chỉ cần CPP thấp hơn CPPopt một ít đã liên quan kết cục xấu, còn CPP cao hơn CPPopt nhìn chung thì không. Tác giả đề xuất dùng CPPopt làm ngưỡng dưới của CPP.",
  "tom_nhanh": [
   "Quan hệ CPP – PRx không đối xứng: PRx xấu đi dốc khi CPP giảm, chỉ tăng nhẹ khi CPP tăng.",
   "Thời gian CPP dưới CPPopt, và nhất là gần giới hạn dưới tự điều hòa (LLA), liên quan kết cục xấu.",
   "Đích cá thể hóa tiên lượng tốt hơn ngưỡng cố định 60–70 mmHg; vẫn là nghiên cứu hồi cứu một trung tâm."
  ],
  "boi_canh": "Hướng dẫn Brain Trauma Foundation 2016 khuyến cáo đích CPP 60–70 mmHg cho mọi bệnh nhân chấn thương sọ não nặng, nhưng chính hướng dẫn thừa nhận ngưỡng tối ưu có thể phụ thuộc tình trạng tự điều hòa của từng người. PRx (chỉ số phản ứng áp lực, tương quan giữa dao động chậm của huyết áp động mạch trung bình và ICP) cho phép ước tính CPP tối ưu (CPPopt) cùng giới hạn dưới (LLA) và giới hạn trên (ULA) của vùng tự điều hòa.",
  "thiet_ke": "Nghiên cứu quan sát hồi cứu trên 809 bệnh nhân chấn thương sọ não người lớn có theo dõi ICP xâm lấn tại khoa hồi sức thần kinh Bệnh viện Addenbrooke's, Cambridge (2002–2023), tổng cộng hơn 150.000 giờ dữ liệu. Tác giả so sánh giá trị tiên lượng của đích CPP cố định với các đích cá thể hóa tính từ PRx (CPPopt, LLA, ULA).",
  "ket_qua": "Quan hệ giữa CPP và PRx bất đối xứng: khi CPP giảm, PRx xấu đi rất dốc; khi CPP tăng, PRx chỉ tăng nhẹ.\nChỉ cần CPP thấp hơn CPPopt một ít đã liên quan kết cục xấu (OR 1,04 theo liều mỗi giờ; 1,09 theo phần trăm thời gian). Càng xuống gần giới hạn dưới LLA, mối liên quan càng mạnh (OR 1,11 và 1,26).\nNgược lại, CPP cao hơn CPPopt nhìn chung không liên quan kết cục xấu; chỉ khi kéo dài vượt xa giới hạn trên mới thấy liên quan yếu và không nhất quán.\nKhoảng cách giữa CPPopt và LLA thu hẹp dần theo thời gian đi kèm tử vong cao hơn (45% so với 18%).",
  "y_nghia": "Rủi ro chính nằm ở phía dưới CPPopt. Thay vì cố giữ CPP trong khoảng ±5 mmHg quanh CPPopt, tác giả đề xuất coi CPPopt là mức CPP tối thiểu. Đích cá thể hóa (CPPopt, LLA) tiên lượng tốt hơn ngưỡng cố định 60–70 mmHg.\nTrên thực tế, PRx và CPPopt chỉ cần tín hiệu ICP xâm lấn và huyết áp động mạch xâm lấn sẵn có; kịch bản “CPP dưới CPPopt” trong simulator NeuroSmart logO của Bác sĩ Hồi sức dựa trên kết quả này.",
  "han_che": "Nghiên cứu quan sát hồi cứu tại một trung tâm có kinh nghiệm lâu năm với phần mềm tính PRx tại giường, nên chỉ chứng minh mối liên quan, chưa chứng minh điều trị theo CPPopt cải thiện kết cục. Cần thử nghiệm ngẫu nhiên để khẳng định.",
  "nguon": "Bögli và cộng sự · Critical Care 2025",
  "link_goc": "https://doi.org/10.1186/s13054-025-05458-9",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator NeuroSmart logO: kịch bản CPP dưới CPPopt",
    "simulator/neurosmart/index.html"
   ]
  ],
  "thu_tu": 0,
  "link": "tin-tuc/tl021/index.html"
 },
 {
  "id": "synapse-icu",
  "loai": "nghien-cuu",
  "chu_de": "Áp lực nội sọ",
  "khung": "abstract",
  "hinh": "globe",
  "tieu_de": "SYNAPSE-ICU: theo dõi ICP đi kèm tử vong 6 tháng thấp hơn ở bệnh nhân tổn thương não nặng",
  "tom_tat": "Nghiên cứu quan sát tại 146 khoa hồi sức ở 42 quốc gia: ở bệnh nhân có ít nhất một đồng tử mất phản xạ, theo dõi ICP liên quan tử vong 6 tháng thấp hơn rõ rệt (HR 0,35).",
  "tom_nhanh": [
   "2.395 bệnh nhân chấn thương sọ não, chảy máu não, chảy máu dưới nhện; 146 ICU, 42 nước.",
   "Tử vong 6 tháng: 34% ở nhóm có theo dõi ICP so với 49% ở nhóm không theo dõi.",
   "Mức độ dùng theo dõi ICP rất khác nhau giữa các trung tâm (median OR 4,5)."
  ],
  "boi_canh": "Chỉ định theo dõi áp lực nội sọ ở bệnh nhân tổn thương não cấp và tác động của nó lên kết cục vẫn còn tranh luận, nhất là ngoài chấn thương sọ não. SYNAPSE-ICU được thiết kế để mô tả thực hành theo dõi ICP trên toàn thế giới và liên hệ với kết cục 6 tháng.",
  "thiet_ke": "Nghiên cứu thuần tập quan sát, tiến cứu, quốc tế tại 146 khoa hồi sức ở 42 quốc gia (3/2018–4/2019). Trong 4.776 bệnh nhân được sàng lọc, 2.395 được đưa vào: 1.287 chấn thương sọ não (54%), 587 chảy máu não (25%), 521 chảy máu dưới nhện (22%); tuổi trung vị 55, 65% nam. Tác giả dùng điểm xu hướng có trọng số nghịch đảo xác suất điều trị để ước tính liên quan giữa theo dõi ICP và kết cục 6 tháng.",
  "ket_qua": "Tử vong 6 tháng là 34% (441/1.318) ở nhóm có theo dõi ICP và 49% (517/1.049) ở nhóm không theo dõi (p < 0,0001).\nỞ bệnh nhân có ít nhất một đồng tử mất phản xạ, theo dõi ICP liên quan tử vong 6 tháng thấp hơn (HR 0,35; KTC 95% 0,26–0,47).\nTheo dõi ICP cũng liên quan kết cục thần kinh 6 tháng tốt hơn (OR 0,38; KTC 95% 0,26–0,56).\nNhóm có theo dõi được điều trị tích cực hơn (điểm cường độ điều trị TIL trung vị 9 so với 5); mỗi điểm TIL tăng thêm liên quan tử vong thấp hơn (HR 0,94).",
  "y_nghia": "Ở bệnh nhân nặng, theo dõi ICP gắn với điều trị tăng áp lực nội sọ tích cực hơn và tử vong thấp hơn. Tác giả gợi ý cân nhắc điều trị dựa trên theo dõi ICP ở các ca nặng, bao gồm cả chảy máu não và chảy máu dưới nhện.",
  "han_che": "Đây là nghiên cứu quan sát: dù đã hiệu chỉnh bằng điểm xu hướng, vẫn có thể còn yếu tố nhiễu chưa đo được, nên chỉ cho thấy mối liên quan chứ không chứng minh nhân quả. Tóm tắt dựa trên abstract và bản thảo công khai của bài báo.",
  "nguon": "Robba và cộng sự · Lancet Neurology 2021",
  "link_goc": "https://doi.org/10.1016/S1474-4422(21)00138-1",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 1,
  "link": "tin-tuc/synapse-icu/index.html"
 },
 {
  "id": "hype",
  "loai": "nghien-cuu",
  "chu_de": "Huyết động · Gây mê",
  "khung": "day_du",
  "hinh": "or-hypo",
  "tieu_de": "Thử nghiệm HYPE: cảnh báo sớm bằng HPI giảm thời gian tụt huyết áp trong mổ từ 32,7 xuống 8 phút",
  "tom_tat": "Thử nghiệm ngẫu nhiên tại Amsterdam trên 68 bệnh nhân mổ chương trình ngoài tim: nhóm dùng chỉ số dự báo tụt huyết áp (HPI) kèm phác đồ chẩn đoán có mức tụt huyết áp theo thời gian thấp hơn rõ so với chăm sóc chuẩn.",
  "tom_nhanh": [
   "Tụt huyết áp: MAP < 65 mmHg kéo dài ít nhất 1 phút.",
   "TWA tụt huyết áp trung vị 0,10 so với 0,44 mmHg (p = 0,001).",
   "Thời gian tụt huyết áp trung vị 8,0 so với 32,7 phút mỗi bệnh nhân (p < 0,001)."
  ],
  "boi_canh": "Tụt huyết áp trong mổ liên quan biến chứng và tử vong. HPI là thuật toán học máy phân tích sóng huyết áp động mạch để dự báo tụt huyết áp vài phút trước khi xảy ra; câu hỏi là dùng HPI trong thực hành có giảm được tụt huyết áp hay không.",
  "thiet_ke": "Thử nghiệm lâm sàng ngẫu nhiên sơ bộ, không làm mù, một trung tâm (Amsterdam UMC, 5/2018–3/2019). Người lớn mổ chương trình ngoài tim dưới gây mê toàn thân, có chỉ định đo huyết áp động mạch xâm lấn liên tục, được chia ngẫu nhiên vào nhóm có hệ thống cảnh báo sớm kèm phác đồ chẩn đoán – điều trị huyết động (n = 34) hoặc chăm sóc chuẩn (n = 34); cả hai nhóm đích MAP ≥ 65 mmHg. Tiêu chí chính: trung bình tụt huyết áp theo thời gian (TWA) = độ sâu dưới 65 mmHg × thời gian dưới 65 mmHg / tổng thời gian mổ.",
  "ket_qua": "60 trong 68 bệnh nhân (88%) hoàn tất nghiên cứu; tuổi trung vị 64; thời gian mổ trung vị 256 phút.\nTWA tụt huyết áp trung vị 0,10 mmHg ở nhóm can thiệp so với 0,44 mmHg ở nhóm chứng (chênh trung vị 0,38 mmHg; KTC 95% 0,14–0,43; p = 0,001).\nThời gian tụt huyết áp trung vị mỗi bệnh nhân 8,0 phút so với 32,7 phút (chênh trung vị 16,7 phút; KTC 95% 7,7–31,0; p < 0,001).",
  "y_nghia": "Đây là thử nghiệm ngẫu nhiên đầu tiên cho thấy dùng HPI kèm phác đồ chẩn đoán (tiền gánh, sức co bóp, trương lực mạch) làm giảm cả độ sâu và thời gian tụt huyết áp trong mổ. Điểm mấu chốt là phác đồ đi kèm: cảnh báo sớm chỉ có ích khi đội gây mê biết nguyên nhân để xử trí.",
  "han_che": "Một trung tâm, cỡ mẫu nhỏ, không làm mù và có người nghiên cứu trong phòng mổ (có thể ảnh hưởng mức tuân thủ). Tiêu chí chính là chỉ số sinh lý, chưa đủ lực đánh giá biến chứng cơ quan, tử vong hay chi phí. Ngưỡng tụt huyết áp cố định 65 mmHg cho mọi bệnh nhân; quần thể chủ yếu mổ tiêu hóa ung thư, đã có đường động mạch.",
  "nguon": "Wijnberge và cộng sự · JAMA 2020",
  "link_goc": "https://doi.org/10.1001/jama.2020.0592",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator HemoSphere Alta: màn hình HPI",
    "simulator/hemosphere/index.html"
   ]
  ],
  "thu_tu": 2,
  "link": "tin-tuc/hype/index.html"
 },
 {
  "id": "okonkwo-2017-boost2",
  "loai": "nghien-cuu",
  "chu_de": "Oxy mô não",
  "khung": "day_du",
  "hinh": "pbto2",
  "tieu_de": "BOOST-II: điều trị theo oxy mô não giảm 77% gánh nặng thiếu oxy não trong chấn thương sọ não nặng",
  "tom_tat": "Thử nghiệm ngẫu nhiên pha II tại 10 ICU ở Mỹ: thêm theo dõi PbtO2 vào điều trị theo ICP giảm tỷ lệ thời gian PbtO2 dưới 20 mmHg từ 0,44 xuống 0,15, an toàn, với xu hướng giảm tử vong và tăng kết cục tốt.",
  "tom_nhanh": [
   "119 bệnh nhân chấn thương sọ não nặng: 62 điều trị theo ICP, 57 theo ICP + PbtO2.",
   "Tỷ lệ thời gian PbtO2 < 20 mmHg: 0,44 so với 0,15 (p < 0,0001).",
   "Không có xuất huyết hay nhiễm khuẩn liên quan đầu dò."
  ],
  "boi_canh": "Thiếu oxy mô não thường xảy ra ngay cả khi ICP và CPP đạt đích, và liên quan kết cục xấu. Câu hỏi là đội điều trị có thể dùng PbtO2 để phát hiện và đảo ngược thiếu oxy một cách an toàn hay không, làm nền cho thử nghiệm pha III.",
  "thiet_ke": "Thử nghiệm ngẫu nhiên pha II, đa trung tâm (10 ICU ở Mỹ), mù đơn. Bệnh nhân chấn thương sọ não nặng được đặt đồng thời đầu đo ICP và PbtO2, chia ngẫu nhiên vào nhóm điều trị theo ICP đơn thuần (PbtO2 bị che) hoặc theo ICP + PbtO2 với phác đồ bậc thang. Tiêu chí chính là sinh lý: tỷ lệ thời gian thiếu oxy mô não (PbtO2 < 20 mmHg).",
  "ket_qua": "Tỷ lệ thời gian PbtO2 < 20 mmHg: 0,44 ở nhóm ICP so với 0,15 ở nhóm ICP + PbtO2 (p < 0,0001); gánh nặng thiếu oxy (diện tích trên đường cong) giảm 77%, độ sâu thiếu oxy trung bình giảm 72%.\nKiểm soát ICP tương đương giữa hai nhóm.\nTử vong 6 tháng 34% so với 25%; tỷ lệ GOS-E thuận lợi cao hơn 11 điểm phần trăm ở nhóm ICP + PbtO2 (chưa có ý nghĩa thống kê).\nBiến cố nặng thấp và tương đương; không có xuất huyết hay nhiễm khuẩn liên quan đầu dò. Thử nghiệm dừng sớm khi đạt tiêu chí sinh lý.",
  "y_nghia": "BOOST-II chứng minh phác đồ điều trị theo PbtO2 khả thi, an toàn và giảm rõ thiếu oxy mô não, đồng thời cho tín hiệu cải thiện kết cục. Đây là cơ sở cho thử nghiệm pha III BOOST-3 và cho phác đồ SIBICC theo dõi cả ICP và PbtO2.",
  "han_che": "Pha II, không đủ cỡ mẫu để đánh giá kết cục lâm sàng; khác biệt tử vong và GOS-E chưa có ý nghĩa thống kê. Không thể làm mù đội điều trị với phác đồ; chỉ thực hiện tại các trung tâm chấn thương lớn ở Mỹ.",
  "nguon": "Okonkwo và cộng sự · Critical Care Medicine 2017",
  "link_goc": "https://doi.org/10.1097/CCM.0000000000002619",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator NeuroSmart logO: thiếu oxy mô não khi ICP bình thường",
    "simulator/neurosmart/index.html"
   ]
  ],
  "thu_tu": 3,
  "link": "tin-tuc/okonkwo-2017-boost2/index.html"
 },
 {
  "id": "tl018",
  "loai": "nghien-cuu",
  "chu_de": "Tự điều hòa và CPPopt",
  "khung": "day_du",
  "hinh": "cppopt-u",
  "tieu_de": "COGiTATE: điều trị theo CPPopt khả thi và an toàn tại giường",
  "tom_tat": "Thử nghiệm ngẫu nhiên đa trung tâm đầu tiên về đích CPP theo tự điều hòa: nhóm can thiệp giữ CPP quanh CPPopt 46,5% thời gian, không làm tăng cường độ điều trị hay tổn thương cơ quan.",
  "tom_nhanh": [
   "60 bệnh nhân chấn thương sọ não tại 4 bệnh viện ở Hà Lan, Anh, Bỉ.",
   "Hơn 90% khuyến nghị của phần mềm được bác sĩ chấp nhận; đích CPPopt thường cao hơn 70 mmHg.",
   "Tử vong 6 tháng 23% so với 44% nhưng không có ý nghĩa thống kê: chưa phải bằng chứng hiệu quả."
  ],
  "boi_canh": "Các nghiên cứu quan sát cho thấy CPP càng gần CPPopt thì kết cục càng tốt, nhưng câu hỏi “điều trị theo CPPopt có làm được và có an toàn không” cần thử nghiệm can thiệp trước khi tiến tới thử nghiệm pha III về hiệu quả.",
  "thiet_ke": "Thử nghiệm ngẫu nhiên có đối chứng pha II, đa trung tâm (4 bệnh viện tuyến cuối ở Hà Lan, Anh, Bỉ), không làm mù, 2/2018–1/2020. 60 bệnh nhân chấn thương sọ não cần theo dõi và điều trị ICP: 32 nhóm can thiệp (đích CPP = CPPopt tính từ PRx bằng phần mềm ICM+, rà soát 6 lần mỗi ngày, tối đa 5 ngày) và 28 nhóm chứng (CPP 60–70 mmHg theo Brain Trauma Foundation).",
  "ket_qua": "Tiêu chí chính (khả thi): nhóm can thiệp có CPP nằm trong ±5 mmHg của đích 46,5% thời gian, cao hơn có ý nghĩa so với mức 36% đặt ra trong đề cương (p < 0,001).\nAn toàn: điểm cường độ điều trị (TIL) như nhau (7 so với 7); không khác biệt về tổn thương phổi, tim, thận, lượng dịch, noradrenalin hay biến cố bất lợi.\nNhóm can thiệp có CPP trung bình cao hơn (73 so với 68 mmHg) và ít thời gian CPP dưới CPPopt, dưới 60 mmHg hơn.\nTử vong 6 tháng 23% so với 44%, nhưng khác biệt không có ý nghĩa thống kê; nghiên cứu không được thiết kế để đánh giá kết cục.",
  "y_nghia": "Lần đầu chứng minh tiến cứu rằng đích CPP động theo CPPopt áp dụng được tại giường mà không làm tăng gánh nặng điều trị hạ ICP. Khoảng 55% số đích CPPopt cao hơn 70 mmHg, tức là nằm ngoài khoảng cố định của hướng dẫn. Bài báo cũng mô tả quy trình vận hành thực tế (rà soát 6 lần/ngày, xử lý khi chưa có CPPopt), là mẫu tốt khi khoa xây dựng quy trình theo dõi PRx/CPPopt.",
  "han_che": "Cỡ mẫu nhỏ, không làm mù, CPPopt không tính được khoảng 25% thời gian, phần mềm ICM+ là phần mềm nghiên cứu và các trung tâm tham gia giàu kinh nghiệm. Khác biệt tử vong chỉ là quan sát, không dùng làm bằng chứng hiệu quả; cần thử nghiệm pha III. Hai tác giả nhận một phần phí bản quyền phần mềm ICM+.",
  "nguon": "Tas và cộng sự · Journal of Neurotrauma 2021",
  "link_goc": "https://doi.org/10.1089/neu.2021.0197",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator NeuroSmart logO",
    "simulator/neurosmart/index.html"
   ]
  ],
  "thu_tu": 4,
  "link": "tin-tuc/tl018/index.html"
 },
 {
  "id": "hype-2",
  "loai": "nghien-cuu",
  "chu_de": "Huyết động · Gây mê tim",
  "khung": "day_du",
  "hinh": "hpi-wave",
  "tieu_de": "HYPE-2: HPI giảm 63% mức tụt huyết áp trong mổ bắc cầu chủ vành và ở ICU",
  "tom_tat": "Thử nghiệm ngẫu nhiên 142 bệnh nhân mổ tim chương trình: HPI kèm hướng dẫn chẩn đoán giúp bệnh nhân ở dưới MAP 65 mmHg ít hơn trung vị 28 phút, không làm tăng lượng dịch hay thuốc vận mạch.",
  "tom_nhanh": [
   "Lần đầu đánh giá HPI trong mổ tim, kéo dài sang giai đoạn ICU.",
   "TWA tụt huyết áp giảm 63% (chênh trung vị −0,40 mmHg; p < 0,001).",
   "Không khác biệt về tăng huyết áp, lựa chọn điều trị, lượng dịch, vận mạch, tăng co bóp."
  ],
  "boi_canh": "Mổ tim có nhiều biến chứng chu phẫu, một phần có thể do tụt huyết áp. HPI trước đây chỉ được đánh giá trong mổ ngoài tim.",
  "thiet_ke": "Thử nghiệm ngẫu nhiên một trung tâm (bệnh viện đại học ở Hà Lan, 5/2021–2/2023). Người lớn mổ bắc cầu chủ vành chương trình có chạy tuần hoàn ngoài cơ thể, có hoặc không kèm một van tim, đích MAP ≥ 65 mmHg. 142 bệnh nhân chia 1:1: HPI kèm hướng dẫn chẩn đoán khi HPI ≥ 75 (72 người) hoặc chăm sóc chuẩn (70 người). Tiêu chí chính: TWA của MAP dưới 65 mmHg trong mổ và ở ICU.",
  "ket_qua": "130 bệnh nhân vào phân tích chính.\nNhóm HPI giảm 63% TWA tụt huyết áp (chênh trung vị −0,40 mmHg; KTC 95% −0,65 đến −0,27; p < 0,001).\nBệnh nhân nhóm HPI ở trong tình trạng tụt huyết áp ít hơn trung vị 28 phút (KTC 95% 17–44 phút); thời gian đo khoảng 322 và 333 phút ở hai nhóm.\nKhông khác biệt về mức độ tăng huyết áp, lựa chọn điều trị, lượng dịch, thuốc vận mạch và tăng co bóp.",
  "y_nghia": "Kết quả mở rộng bằng chứng của HPI sang mổ tim và giai đoạn hồi sức sau mổ: giảm tụt huyết áp mà không cần dùng nhiều dịch hay thuốc hơn, gợi ý lợi ích đến từ việc can thiệp sớm và đúng nguyên nhân.",
  "han_che": "Không làm mù, người nghiên cứu báo cho kíp điều trị khi HPI ≥ 75 (có thể ảnh hưởng hành vi); HPI được thử cùng phác đồ chẩn đoán nên không tách được tác dụng riêng; SVV kém chính xác khi mở ngực hoặc tự thở; một trung tâm; không giảm dấu ấn tổn thương cơ quan; thêm khoảng 1,6 cảnh báo mỗi giờ và mức tuân thủ phác đồ 67%.",
  "nguon": "Schuurmans và cộng sự · Critical Care Medicine 2025",
  "link_goc": "https://doi.org/10.1097/CCM.0000000000006518",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator HemoSphere Alta: màn hình HPI",
    "simulator/hemosphere/index.html"
   ]
  ],
  "thu_tu": 5,
  "link": "tin-tuc/hype-2/index.html"
 },
 {
  "id": "neurosmart-gioi-thieu",
  "loai": "san-pham",
  "chu_de": "RAUMEDIC",
  "khung": "san_pham",
  "hinh": "neuro-screen",
  "tieu_de": "RAUMED NeuroSmart logO: PRx, ORx và CPPopt tính ngay tại giường, không cần phần mềm nghiên cứu",
  "tom_tat": "Thế hệ máy theo dõi thần kinh mới của RAUMEDIC: màn hình cảm ứng màu, theo dõi tới 4 áp lực xâm lấn và 2 nhiệt độ, đo oxy mô não và tính các chỉ số tự điều hòa, lưu dữ liệu tới 10 ngày.",
  "tom_nhanh": [
   "Tính PRx, ORx và CPPopt kèm đường hồi quy CPPopt trên màn hình.",
   "Phiên bản logO đo thêm áp lực oxy mô não (ptiO2).",
   "Lưu tới 10 ngày; hai cổng USB; xem lại trên máy tính bằng RAUMED DataView."
  ],
  "noi_dung": "RAUMED NeuroSmart là thế hệ máy theo dõi thần kinh mới của RAUMEDIC (Đức), được phát triển để theo dõi tới bốn áp lực sinh lý đo xâm lấn và tới hai nhiệt độ, đồng thời lưu trữ dài hạn giá trị đo. Phiên bản RAUMED NeuroSmart logO đo và hiển thị thêm áp lực oxy mô não (ptiO2).\nĐiểm khác biệt là máy tính ngay tại giường các chỉ số phản ứng áp lực (PRx), phản ứng oxy (ORx) và áp lực tưới máu não tối ưu (CPPopt), kèm đồ thị hồi quy CPPopt. Đây là các chỉ số trước đây chủ yếu tính bằng phần mềm nghiên cứu ở một số trung tâm lớn, và là nền của các nghiên cứu như COGiTATE hay nghiên cứu Cambridge 2025 về đích CPP.\nMàn hình cảm ứng lớn hiển thị giá trị đo với màu tùy chỉnh; ở từng chế độ màn hình có thể xem sóng, xu hướng với nhiều cách chia thang. Máy có bộ nhớ lưu tới 10 ngày và hai cổng USB (USB và kết nối máy tính); dữ liệu xem lại bằng phần mềm RAUMED DataView.\nCó thể tự thao tác màn hình và luyện bảy kịch bản lâm sàng trên simulator NeuroSmart logO của Bác sĩ Hồi sức.",
  "nguon": "Thông tin sản phẩm RAUMEDIC",
  "link_goc": "https://www.raumedic.com/application-areas/neuromonitoring/neuro-icu/neurosmart",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Trang sản phẩm NeuroSmart logO",
    "san-pham/neurosmart-logo/index.html"
   ],
   [
    "Thử simulator NeuroSmart logO",
    "simulator/neurosmart/index.html"
   ]
  ],
  "thu_tu": 6,
  "link": "tin-tuc/neurosmart-gioi-thieu/index.html"
 },
 {
  "id": "beqiri-2023-llr",
  "loai": "nghien-cuu",
  "chu_de": "Tự điều hòa và CPPopt",
  "khung": "day_du",
  "hinh": "cppopt-u",
  "tieu_de": "Gần một nửa bệnh nhân chấn thương sọ não cần CPP trên 60 mmHg: giới hạn dưới tự điều hòa (LLR) từ CENTER-TBI",
  "tom_tat": "Dữ liệu độ phân giải cao 171 bệnh nhân từ 21 trung tâm châu Âu: giới hạn dưới phản ứng mạch não tính từ PRx trên 60 mmHg ở khoảng 48% bệnh nhân, và thời gian CPP dưới giới hạn này dự báo tử vong.",
  "tom_nhanh": [
   "LLR tính được ở 98,8% bệnh nhân.",
   "Thời gian CPP < LLR dự báo tử vong 6 tháng: AUC 0,73.",
   "Thêm vào mô hình IMPACT: AUC tăng từ 0,84 lên 0,88."
  ],
  "boi_canh": "Hướng dẫn hiện tại đặt đích CPP chung 60–70 mmHg. Một nghiên cứu một trung tâm trước đó cho thấy thời gian CPP dưới giới hạn dưới tự điều hòa của từng bệnh nhân liên quan tử vong; cần kiểm định đa trung tâm.",
  "thiet_ke": "Phân tích dữ liệu sóng độ phân giải cao của nhánh ICU CENTER-TBI (21 trung tâm, 2014–2017). 171 bệnh nhân được phân tích bằng phần mềm ICM+. LLR là mức CPP tại đó PRx cho thấy phản ứng mạch não suy giảm ở phía CPP thấp, cập nhật theo thời gian.",
  "ket_qua": "LLR tính được ở 169/171 bệnh nhân, trung vị 79,8% thời gian ghi.\nLLR trung bình 7 ngày trên 60 mmHg ở khoảng 48% bệnh nhân, trên 70 mmHg ở 18,3%.\nThời gian CPP dưới LLR dự báo tử vong 6 tháng với AUC 0,73; LLR trung vị 65 mmHg ở người tử vong so với 59 mmHg ở người sống (p = 0,003).\nThêm “liều” CPP dưới LLR khi ICP > 20 mmHg vào mô hình IMPACT core nâng AUC từ 0,84 lên 0,88. Liên quan có ý nghĩa từ ngày 3 sau chấn thương.",
  "y_nghia": "Đích CPP 60 mmHg có thể chưa đủ cho gần một nửa bệnh nhân. LLR, cùng với CPPopt, là hướng tiếp cận đích CPP cá thể hóa, động, có thể theo dõi tại giường bằng máy tính toán tự điều hòa như NeuroSmart logO.",
  "han_che": "LLR dùng ngưỡng PRx cố định; chưa có dữ liệu CO2, thuốc vận mạch và thiếu máu khu trú; cần thêm kiểm định trước khi dùng làm đích điều trị. Đã loại trừ bệnh nhân có dẫn lưu não thất hoặc mở sọ giải ép.",
  "nguon": "Beqiri và cộng sự · Critical Care 2023",
  "link_goc": "https://doi.org/10.1186/s13054-023-04485-8",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator NeuroSmart logO: CPP dưới CPPopt",
    "simulator/neurosmart/index.html"
   ]
  ],
  "thu_tu": 7,
  "link": "tin-tuc/beqiri-2023-llr/index.html"
 },
 {
  "id": "maheshwari-2018-clearsight",
  "loai": "nghien-cuu",
  "chu_de": "Huyết động · Gây mê",
  "khung": "day_du",
  "hinh": "or-hypo",
  "tieu_de": "Huyết áp liên tục không xâm lấn giảm gần một nửa lượng tụt huyết áp trong mổ: thử nghiệm ngẫu nhiên 316 bệnh nhân",
  "tom_tat": "Bệnh nhân ASA III–IV mổ ngoài tim đều được đặt vòng bít ngón tay ClearSight; một nửa được kíp gây mê xem số đo liên tục. Nhóm xem được có TWA MAP < 65 mmHg 0,05 so với 0,11 mmHg.",
  "tom_nhanh": [
   "316 bệnh nhân ≥ 45 tuổi, mổ nguy cơ trung bình – cao.",
   "TWA MAP < 65 mmHg: 0,05 so với 0,11 mmHg (p = 0,039).",
   "Thời gian MAP < 65 mmHg trung vị khoảng 2 so với 4 phút."
  ],
  "boi_canh": "Đo huyết áp bằng máy dao động 3–5 phút một lần có thể bỏ sót tụt huyết áp giữa các lần đo. Câu hỏi là theo dõi liên tục không xâm lấn có giúp kíp gây mê phát hiện và xử trí sớm hơn không.",
  "thiet_ke": "Thử nghiệm ngẫu nhiên. Tất cả bệnh nhân được theo dõi ClearSight và máy đo dao động; nhóm can thiệp được xem giá trị liên tục, nhóm chứng bị che (chỉ dùng số đo ngắt quãng). Tiêu chí chính: TWA MAP < 65 mmHg.",
  "ket_qua": "316 bệnh nhân phân tích (158 mỗi nhóm).\nTWA MAP < 65 mmHg: 0,05 [0,00–0,22] so với 0,11 [0,00–0,54] mmHg (p = 0,039).\nTWA MAP < 55 mmHg cũng giảm (p = 0,017). Thời gian dưới 65 mmHg trung vị khoảng 2 so với 4 phút.",
  "y_nghia": "Chỉ cần cho kíp gây mê thấy huyết áp từng nhịp đã giảm gần một nửa lượng tụt huyết áp. Theo dõi liên tục không xâm lấn là lựa chọn cho bệnh nhân nguy cơ không cần đặt catheter động mạch, và là nền để dùng HPI không xâm lấn.",
  "han_che": "Không thiết kế để đánh giá biến chứng sau mổ; ý nghĩa lâm sàng của mức chênh lệch chưa chắc chắn. Nghiên cứu do Edwards Lifesciences tài trợ, một số tác giả có quan hệ tư vấn.",
  "nguon": "Maheshwari và cộng sự · Anesthesia & Analgesia 2018",
  "link_goc": "https://doi.org/10.1213/ANE.0000000000003482",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Trang sản phẩm HemoSphere Alta",
    "san-pham/hemosphere-alta/index.html"
   ]
  ],
  "thu_tu": 8,
  "link": "tin-tuc/maheshwari-2018-clearsight/index.html"
 },
 {
  "id": "tl038",
  "loai": "sang-tao",
  "chu_de": "Gây mê tim",
  "khung": "sang_tao",
  "hinh": "nirs",
  "tieu_de": "Đo hemoglobin liên tục, không xâm lấn bằng NIRS trong mổ tim: sai lệch trung bình 0,08 g/dL",
  "tom_tat": "189 bệnh nhân mổ tim ở 3 trung tâm: thuật toán tính hemoglobin toàn phần từ cảm biến oxy mô não theo sát Hb khí máu, kể cả khi chạy tuần hoàn ngoài cơ thể. Nghiên cứu thăm dò, chưa dùng để quyết định truyền máu.",
  "tom_nhanh": [
   "Không cần dòng máu theo nhịp đập: hoạt động cả khi chạy máy tim phổi.",
   "84% điểm đo ở vùng an toàn của lưới sai số, 0% ở vùng nguy hiểm.",
   "Cần hiệu chuẩn bằng Hb khí máu, trung bình khoảng 1 lần mỗi bệnh nhân."
  ],
  "boi_canh": "Theo dõi hemoglobin trong mổ tim hiện dựa vào khí máu ngắt quãng. Phương pháp đo liên tục, không xâm lấn từ cảm biến cận hồng ngoại (NIRS) đặt trên trán có thể giúp thấy sớm xu hướng thiếu máu hay hiệu quả truyền máu.",
  "noi_dung": "Nhóm nghiên cứu phân tích hậu kiểm dữ liệu tiến cứu từ 3 trung tâm (Amsterdam UMC; Badajoz và Santander, Tây Ban Nha) trên 189 người lớn mổ tim chương trình (2020–2022), so sánh hemoglobin toàn phần (tHb) tính từ cảm biến não ForeSight với Hb khí máu động mạch đo bằng CO-oximetry.\nKết quả: độ lệch 0,08 g/dL, độ chính xác (1 SD) 1,01 g/dL, giới hạn đồng thuận −1,90 đến 2,06 g/dL; sai số tuyệt đối trung bình 0,79 g/dL; đồng hướng thay đổi 86,1%. Lưới sai số: 84% điểm vùng xanh, 16% vùng vàng, 0% vùng đỏ.\nỞ 15 lần truyền máu (10 bệnh nhân), mức tăng Hb đo bằng NIRS là 0,82 ± 0,61 g/dL so với 0,88 ± 0,98 g/dL bằng khí máu.\nTác giả kết luận tHb từ NIRS đủ chính xác để theo dõi xu hướng Hb trong mổ tim. Thông số tHb hiện có trên monitor HemoSphere Alta khi dùng cảm biến ForeSight IQ.",
  "han_che": "Phân tích hậu kiểm, mang tính thăm dò; chỉ người lớn mổ tim, loại trừ rung nhĩ và mổ cấp cứu; cần hiệu chuẩn bằng Hb khí máu. Nhiều tác giả là nhân viên của nhà sản xuất, cần lưu ý xung đột lợi ích.",
  "nguon": "van Wonderen và cộng sự · Anesthesia & Analgesia 2025",
  "link_goc": "https://doi.org/10.1213/ANE.0000000000007618",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 9,
  "link": "tin-tuc/tl038/index.html"
 },
 {
  "id": "santana-2024-pbto2-meta",
  "loai": "nghien-cuu",
  "chu_de": "Oxy mô não",
  "khung": "day_du",
  "hinh": "pbto2",
  "tieu_de": "Phân tích gộp 37.820 bệnh nhân: thêm PbtO2 vào theo dõi ICP gắn với giảm tử vong 6 tháng",
  "tom_tat": "Phân tích gộp 16 nghiên cứu cho thấy theo dõi kết hợp PbtO2 và ICP liên quan tử vong 6 tháng thấp hơn và kết cục chức năng tốt hơn so với theo dõi ICP đơn thuần, đổi lại thời gian nằm viện dài hơn.",
  "tom_nhanh": [
   "16 nghiên cứu, 37.820 bệnh nhân chấn thương sọ não; 2.222 có thêm PbtO2.",
   "Tử vong 6 tháng: OR 0,57 (KTC 95% 0,37–0,89).",
   "Kết cục thuận lợi 6 tháng: OR 2,28 (KTC 95% 1,66–3,14)."
  ],
  "boi_canh": "Hướng dẫn Brain Trauma Foundation chưa khuyến cáo mạnh PbtO2 vì bằng chứng còn phân tán. Các phân tích gộp cập nhật giúp tổng hợp dữ liệu từ thử nghiệm và thuần tập mới.",
  "thiet_ke": "Tổng quan hệ thống và phân tích gộp các nghiên cứu so sánh theo dõi PbtO2 kết hợp ICP với theo dõi ICP đơn thuần ở bệnh nhân chấn thương sọ não.",
  "ket_qua": "Tử vong 6 tháng giảm ở nhóm PbtO2 + ICP: OR 0,57 (KTC 95% 0,37–0,89; p = 0,01).\nKết cục thuận lợi 6 tháng tăng: OR 2,28 (1,66–3,14); kết cục xấu giảm: OR 0,51 (0,34–0,79).\nTử vong trong viện không khác biệt có ý nghĩa (OR 0,81); thời gian nằm viện dài hơn 2,35 ngày; thời gian nằm ICU chưa khác biệt có ý nghĩa.",
  "y_nghia": "Cùng chiều với các phân tích gộp của Gouvêa Bogossian (2022) và Shen (2024): bổ sung PbtO2 vào theo dõi ICP gắn với kết cục dài hạn tốt hơn. Thời gian nằm viện dài hơn có thể phản ánh nhiều bệnh nhân sống sót hơn và cần phục hồi.",
  "han_che": "Phần lớn dữ liệu từ nghiên cứu quan sát, dễ nhiễu do chọn bệnh; số bệnh nhân có PbtO2 chỉ chiếm 5,8%. Các phác đồ điều trị theo PbtO2 khác nhau giữa trung tâm. Cần kết quả các thử nghiệm pha III đang tiến hành.",
  "nguon": "Santana và cộng sự · Neurological Sciences 2024",
  "link_goc": "https://doi.org/10.1007/s10072-024-07392-0",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Trang sản phẩm NeuroSmart logO",
    "san-pham/neurosmart-logo/index.html"
   ]
  ],
  "thu_tu": 10,
  "link": "tin-tuc/santana-2024-pbto2-meta/index.html"
 },
 {
  "id": "tl017",
  "loai": "nghien-cuu",
  "chu_de": "Áp lực nội sọ",
  "khung": "day_du",
  "hinh": "icp-brain",
  "tieu_de": "Tổng quan 2026: các chỉ số từ PRx tiên lượng tốt hơn ngưỡng ICP chuẩn",
  "tom_tat": "9 nghiên cứu, ít nhất 1.240 bệnh nhân chấn thương sọ não nặng: chỉ số dẫn xuất từ PRx phân biệt tử vong tốt hơn ngưỡng ICP chuẩn, và thêm PRx vào mô hình tiên lượng làm AUC tăng.",
  "tom_nhanh": [
   "AUC tiên lượng tử vong: chỉ số PRx 0,648–0,747 so với ICP 0,614–0,660.",
   "Thêm PRx vào mô hình sẵn có làm AUC tăng từ +0,039 đến +0,170 (6 nghiên cứu).",
   "Mức chắc chắn của bằng chứng theo GRADE: thấp đến rất thấp."
  ],
  "boi_canh": "ICP là thông số nền tảng nhưng cùng một giá trị ICP có thể ứng với tình trạng tự điều hòa rất khác nhau. Các chỉ số dẫn xuất từ PRx như ngưỡng ICP cá thể hóa (iICP), thời gian liên tục dài nhất mất tự điều hòa (LCAI), giới hạn dưới phản ứng (LLR) và gánh nặng theo thời gian được đề xuất để bổ sung cho ICP.",
  "thiet_ke": "Tổng quan hệ thống theo PRISMA (đăng ký PROSPERO), tìm trên PubMed, Web of Science, Scopus các nghiên cứu 2000–2025 so sánh trực tiếp giá trị tiên lượng của chỉ số dẫn xuất từ PRx với ICP chuẩn ở người lớn chấn thương sọ não nặng. Chọn 9 nghiên cứu (ít nhất 1.240 bệnh nhân riêng biệt). Do dị biệt lớn nên tổng hợp dạng tường thuật, không gộp số liệu.",
  "ket_qua": "Trong đa số nghiên cứu, các chỉ số dẫn xuất từ PRx phân biệt tử vong tốt hơn ngưỡng ICP chuẩn (AUC 0,648–0,747 so với 0,614–0,660) và cả kết cục chức năng.\nCác chỉ số gánh nặng theo thời gian (ví dụ phần trăm thời gian PRx > 0,20, LCAI) tiên lượng tốt hơn ICP trung bình.\nThêm chỉ số PRx vào mô hình tiên lượng có sẵn (như IMPACT, CRASH) làm AUC tăng +0,039 đến +0,170 trong 6 nghiên cứu.",
  "y_nghia": "Theo dõi liên tục tự điều hòa giúp hiểu rõ hơn mức độ nặng của tổn thương não so với một con số ICP đơn lẻ, và có thể giúp cá thể hóa ngưỡng ICP cho từng bệnh nhân.",
  "han_che": "Mới là mối liên quan, chưa chứng minh điều trị theo PRx cải thiện kết cục. Bằng chứng GRADE thấp (tử vong, giá trị gia tăng) đến rất thấp (kết cục chức năng); ngưỡng và cách tính chỉ số chưa chuẩn hóa giữa các nghiên cứu. Cần nghiên cứu tiến cứu, đa trung tâm.",
  "nguon": "Rodziewicz và cộng sự · Journal of Clinical Medicine 2026",
  "link_goc": "https://doi.org/10.3390/jcm15124611",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 11,
  "link": "tin-tuc/tl017/index.html"
 },
 {
  "id": "alta-thong-so-moi",
  "loai": "san-pham",
  "chu_de": "BD",
  "khung": "san_pham",
  "hinh": "alta",
  "tieu_de": "HemoSphere Alta: áp lực, lưu lượng và oxy mô trên một màn hình, thêm CAI, tHb và GHI",
  "tom_tat": "Nền tảng huyết động mới của BD kết hợp HPI dự báo tụt huyết áp với các chỉ số mới: tự điều hòa não (CAI), hemoglobin liên tục (tHb) và các thông số tim phải với catheter Swan-Ganz IQ.",
  "tom_nhanh": [
   "Màn hình 15,6 inch, xem tối đa 10 xu hướng, màn hình Cockpit.",
   "CAI và tHb cần cảm biến ForeSight IQ; CAI cần thêm đường huyết áp động mạch.",
   "Ba cấu hình máy: All-on-One, Smart Recovery, Cardiac."
  ],
  "noi_dung": "HemoSphere Alta được BD ra mắt tháng 4/2025, định vị là nền tảng “tất cả trong một” cho áp lực, lưu lượng và oxy mô.\nDự báo: phần mềm Acumen HPI dự báo tụt huyết áp, mở bằng cảm biến Acumen IQ (đường động mạch) hoặc băng đo ngón tay Acumen IQ (không xâm lấn).\nThần kinh và máu: với cảm biến ForeSight IQ, máy có thêm chỉ số tự điều hòa não CAI (cần cảm biến cỡ lớn ở não kèm đường động mạch) và hemoglobin toàn phần liên tục tHb.\nTim phải: với catheter Swan-Ganz IQ, máy có các thông số như Global Hypoperfusion Index (GHI), cung lượng tim liên tục CORV, Smart Wedge và áp lực thất phải.\nGiao diện: màn hình cảm ứng 15,6 inch độ phân giải 1920 × 1080, tối đa 10 xu hướng, màn hình Cockpit, các chế độ Trend, Split, Goal Directed Therapy và test đáp ứng dịch. Máy tương thích các cảm biến, catheter thế hệ trước của hãng.\nThông số khả dụng phụ thuộc cấu hình máy và cảm biến đi kèm; vui lòng liên hệ để được tư vấn cấu hình phù hợp với khoa.",
  "nguon": "Thông tin sản phẩm BD Advanced Patient Monitoring",
  "link_goc": "https://www.bd.com/HemoSphereAlta",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Trang sản phẩm HemoSphere Alta",
    "san-pham/hemosphere-alta/index.html"
   ],
   [
    "Thử simulator HemoSphere Alta",
    "simulator/hemosphere/index.html"
   ]
  ],
  "thu_tu": 12,
  "link": "tin-tuc/alta-thong-so-moi/index.html"
 },
 {
  "id": "baggiani-2023-synapse-sah",
  "loai": "nghien-cuu",
  "chu_de": "Chảy máu dưới nhện",
  "khung": "day_du",
  "hinh": "sah",
  "tieu_de": "SYNAPSE-ICU: theo dõi ICP ở xuất huyết dưới nhện nặng gắn với giảm 75% nguy cơ tử vong 6 tháng",
  "tom_tat": "Phân tích dưới nhóm 423 bệnh nhân xuất huyết dưới nhện từ 92 trung tâm, 32 quốc gia: tỷ lệ đặt ICP dao động từ 4,7% đến 79,9% giữa các nước; ở bệnh nhân nặng, theo dõi ICP liên quan kết cục thần kinh tốt hơn và tử vong thấp hơn.",
  "tom_nhanh": [
   "69,7% bệnh nhân được theo dõi ICP.",
   "Bệnh nhân nặng: tử vong 6 tháng HR 0,25 (KTC 95% 0,13–0,49).",
   "Không thấy liên quan ở bệnh nhân còn phản xạ đồng tử hai bên."
  ],
  "boi_canh": "Chỉ định theo dõi ICP trong xuất huyết dưới nhện do vỡ phình chưa thống nhất. SYNAPSE-ICU là nghiên cứu quan sát quốc tế lớn về thực hành theo dõi ICP ở tổn thương não cấp.",
  "thiet_ke": "Phân tích dưới nhóm định trước của SYNAPSE-ICU: thuần tập quan sát tiến cứu, đa trung tâm, 423 bệnh nhân xuất huyết dưới nhện do vỡ phình tại 92 trung tâm ở 32 quốc gia. Kết cục: GOSE và tử vong 6 tháng.",
  "ket_qua": "295 bệnh nhân (69,7%) được theo dõi ICP; tỷ lệ đặt giữa các nước dao động 4,7–79,9% (median odds ratio 3,04).\nỞ bệnh nhân nặng, theo dõi ICP liên quan giảm kết cục thần kinh xấu 6 tháng (OR 0,14; KTC 95% 0,02–0,53) và giảm tử vong 6 tháng (HR 0,25; KTC 95% 0,13–0,49).\nNhóm được theo dõi nhận điều trị tích cực hơn. Không có liên quan ở bệnh nhân còn phản xạ đồng tử hai bên.",
  "y_nghia": "Ở xuất huyết dưới nhện nặng, theo dõi ICP và điều trị theo ICP gắn với sống sót cao hơn rõ rệt. Khác biệt lớn giữa các nước cho thấy còn nhiều dư địa chuẩn hóa thực hành.",
  "han_che": "Nghiên cứu quan sát nên chỉ cho thấy liên quan, chưa chứng minh nhân quả; có thể nhiễu do chỉ định và khác biệt nguồn lực giữa trung tâm.",
  "nguon": "Baggiani và cộng sự · Neurocritical Care 2023",
  "link_goc": "https://doi.org/10.1007/s12028-022-01651-8",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator NeuroSmart logO: co thắt mạch sau xuất huyết dưới nhện",
    "simulator/neurosmart/index.html"
   ]
  ],
  "thu_tu": 13,
  "link": "tin-tuc/baggiani-2023-synapse-sah/index.html"
 },
 {
  "id": "juri-2018-clearsight-mo-lay-thai",
  "loai": "nghien-cuu",
  "chu_de": "Gây mê sản khoa",
  "khung": "day_du",
  "hinh": "pi-spinal",
  "tieu_de": "Mổ lấy thai: theo dõi huyết áp liên tục bằng ClearSight giảm tụt huyết áp mẹ từ 45% xuống 0% trước lấy thai",
  "tom_tat": "Thử nghiệm ngẫu nhiên 40 sản phụ gây tê tủy sống: cùng phác đồ xử trí, nhóm dùng ClearSight không có ca tụt huyết áp từ khởi tê đến lấy thai và ít buồn nôn hơn rõ rệt.",
  "tom_nhanh": [
   "Tụt huyết áp khởi tê → lấy thai: 0% so với 45% (p < 0,001).",
   "Buồn nôn trong mổ: 10% so với 45%.",
   "Sai số ClearSight −4,3 ± 11,7 mmHg; đồng thuận xu hướng khoảng 95%."
  ],
  "boi_canh": "Tụt huyết áp sau gây tê tủy sống mổ lấy thai rất thường gặp, gây buồn nôn ở mẹ và có thể ảnh hưởng thai. Đo ngắt quãng dễ phát hiện muộn.",
  "thiet_ke": "Thử nghiệm ngẫu nhiên có đối chứng, 40 sản phụ mổ lấy thai dưới gây tê tủy sống, chia hai nhóm quản lý huyết áp theo cùng phác đồ: dựa vào ClearSight hoặc máy đo dao động.",
  "ket_qua": "Tụt huyết áp từ khởi tê đến lấy thai: 0% (ClearSight) so với 45% (chứng), p < 0,001.\nTụt huyết áp đến hết mổ: 20% so với 50% (p = 0,049).\nBuồn nôn trong mổ: 10% so với 45% (p = 0,012).\nĐộ chính xác ClearSight: sai số −4,3 ± 11,7 mmHg; đồng thuận bốn góc phần tư khoảng 95%.",
  "y_nghia": "Theo dõi liên tục cho phép dùng thuốc co mạch ngay khi huyết áp bắt đầu giảm, tránh để tụt sâu. Kết hợp với chỉ số tưới máu trước tê (nghiên cứu Thái Nguyên) giúp dự phòng chủ động hơn.",
  "han_che": "Cỡ mẫu nhỏ, một trung tâm, không làm mù kíp gây mê. Chưa đánh giá kết cục sơ sinh chi tiết.",
  "nguon": "Juri và cộng sự · Journal of Anesthesia 2018",
  "link_goc": "https://doi.org/10.1007/s00540-018-2560-2",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator HemoSphere Alta: gây tê tủy sống mổ lấy thai",
    "simulator/hemosphere/index.html"
   ]
  ],
  "thu_tu": 14,
  "link": "tin-tuc/juri-2018-clearsight-mo-lay-thai/index.html"
 },
 {
  "id": "tl012",
  "loai": "nghien-cuu",
  "chu_de": "Đột quỵ chảy máu não",
  "khung": "day_du",
  "hinh": "ct-ich",
  "tieu_de": "Chảy máu não: PRx và CPPopt trong 48 giờ đầu nói nhiều hơn ICP trung bình",
  "tom_tat": "65 bệnh nhân chảy máu não tự phát nặng: PRx cao và CPP dưới CPPopt là yếu tố độc lập liên quan kết cục xấu, trong khi ICP trung bình không khác biệt giữa hai nhóm.",
  "tom_nhanh": [
   "PRx trung bình 0,27 ở nhóm kết cục xấu so với 0,12 ở nhóm còn lại.",
   "CPP thấp hơn CPPopt 4,8 mmHg ở nhóm xấu, cao hơn 4,0 mmHg ở nhóm không xấu.",
   "ICP hai nhóm đều dưới 21 mmHg, không khác biệt."
  ],
  "boi_canh": "Bằng chứng về PRx và CPPopt chủ yếu đến từ chấn thương sọ não và chảy máu dưới nhện. Vai trò của chúng ở chảy máu não tự phát, nhất là trong giai đoạn sớm, còn ít được nghiên cứu.",
  "thiet_ke": "Nghiên cứu quan sát hồi cứu, một trung tâm (Porto, Bồ Đào Nha, 2015–2021) trên 65 bệnh nhân chảy máu não tự phát nặng có theo dõi thần kinh xâm lấn trong 48 giờ đầu. Kết cục: thang điểm Rankin sửa đổi sau 6 tháng (xấu = mRS 5–6).",
  "ket_qua": "PRx trung bình cao hơn ở nhóm kết cục xấu (0,27 so với 0,12).\nỞ nhóm xấu, CPP thực tế thấp hơn CPPopt trung bình 4,8 mmHg; ở nhóm không xấu, CPP cao hơn CPPopt 4,0 mmHg.\nICP không khác biệt giữa hai nhóm, đều dưới 21 mmHg.\nPhân tích đa biến: PRx cao và CPP dưới CPPopt là yếu tố độc lập liên quan kết cục xấu.",
  "y_nghia": "Trong giai đoạn sớm của chảy máu não, ICP trung bình có thể chưa phải thông số tiên lượng tốt nhất; PRx (suy giảm tự điều hòa khi trên khoảng 0,2) và độ lệch so với CPPopt cho thêm thông tin. Kết quả mở rộng khái niệm CPPopt sang đột quỵ chảy máu.",
  "han_che": "Cỡ mẫu nhỏ, hồi cứu, một trung tâm; bệnh nhân có theo dõi xâm lấn là nhóm được chọn lọc nên khó khái quát. Chưa đánh giá điều trị theo CPPopt.",
  "nguon": "Ferreira và cộng sự · Frontiers in Neurology 2026",
  "link_goc": "https://doi.org/10.3389/fneur.2026.1845374",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 15,
  "link": "tin-tuc/tl012/index.html"
 },
 {
  "id": "nhung-2024-hut-dam-icp",
  "loai": "nghien-cuu",
  "chu_de": "Áp lực nội sọ · Việt Nam",
  "khung": "day_du",
  "hinh": "icp-brain",
  "tieu_de": "Nghiên cứu Việt Nam: hút đàm thường quy làm ICP tăng trung bình 16 mmHg ở bệnh nhân tổn thương não cấp",
  "tom_tat": "742 lượt hút đàm ở 51 bệnh nhân có theo dõi ICP liên tục tại Bệnh viện Đại học Y Dược TP.HCM: ICP tăng tối đa gần 30 mmHg, phần lớn hồi phục trong 5 phút nhưng vẫn có đợt kéo dài và ca thoát vị não.",
  "tom_nhanh": [
   "ICP nền 13,9 ± 5,9 mmHg, tối đa khi hút 29,8 ± 10,5 mmHg.",
   "91,3% lượt hồi phục trong 5 phút (trung bình 4,3 phút).",
   "ICP > 20 mmHg kéo dài trên 5 phút ở 3,5% lượt; thoát vị não 2/51 bệnh nhân."
  ],
  "boi_canh": "Hút đàm là thủ thuật chăm sóc hằng ngày ở bệnh nhân thở máy nhưng có thể gây ho, tăng áp lực lồng ngực và tăng ICP. Theo dõi ICP liên tục cho phép đo trực tiếp tác động này.",
  "thiet_ke": "Nghiên cứu hồi cứu tại Đơn vị Hồi sức Ngoại Thần kinh, Bệnh viện Đại học Y Dược TP.HCM (7/2022–12/2023): 51 bệnh nhân tổn thương não cấp thở máy có theo dõi ICP liên tục (chọn từ 241 ca), 742 lượt hút đàm.",
  "ket_qua": "ICP trước hút 13,9 ± 5,9 mmHg; tối đa khi hút 29,8 ± 10,5 mmHg, tăng trung bình 16,1 ± 7,5 mmHg.\n91,3% lượt hồi phục trong 5 phút. Huyết áp trung bình tăng 13,5 ± 5,9 mmHg.\nICP > 20 mmHg kéo dài trên 5 phút ở 26/742 lượt (3,5%); thoát vị não 2/51 bệnh nhân; nhiễm khuẩn hô hấp 5/51.\nICP tối đa cao hơn ở bệnh nhân giãn đồng tử một bên (39,5 mmHg) và hai bên (36,9 mmHg) so với đồng tử đều (27,9 mmHg).",
  "y_nghia": "Theo dõi ICP liên tục giúp nhận ra những thủ thuật chăm sóc làm tăng ICP và nhóm bệnh nhân dễ tổn thương (giãn đồng tử). Tác giả khuyến nghị xây dựng lại quy trình hút đàm, ví dụ tối ưu an thần và rút ngắn thời gian hút ở bệnh nhân có độ giãn nở nội sọ thấp.",
  "han_che": "Hồi cứu, một trung tâm; chưa so sánh các kỹ thuật hút đàm khác nhau; chưa nêu giá trị ICP tuyệt đối sau hút.",
  "nguon": "Ngô Hồng Nhung và cộng sự · Tạp chí Khoa học Trường Đại học Quốc tế Hồng Bàng 2024",
  "link_goc": "https://nsti.vista.gov.vn/publication/download/hE/qFbGhEIDqFhE.html",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 16,
  "link": "tin-tuc/nhung-2024-hut-dam-icp/index.html"
 },
 {
  "id": "tl011",
  "loai": "nghien-cuu",
  "chu_de": "Chảy máu dưới nhện",
  "khung": "day_du",
  "hinh": "sah",
  "tieu_de": "Chảy máu dưới nhện: CPP lệch xa CPPopt trong 72 giờ đầu đi kèm phù não và tử vong cao hơn",
  "tom_tat": "90 bệnh nhân vỡ phình có theo dõi ICP từ 7 ngày: CPP càng lệch xa CPPopt trong 3 ngày đầu thì tổn thương não sớm càng nặng, càng hay phải mở sọ giảm áp và tử vong càng cao.",
  "tom_nhanh": [
   "Tự điều hòa suy giảm từ rất sớm sau vỡ phình mạch.",
   "Độ lệch CPP – CPPopt tương quan với tổn thương não sớm (r = 0,22), mở sọ giảm áp (r = 0,23), tử vong (r = 0,31).",
   "Hồi cứu, mới là mối liên quan."
  ],
  "boi_canh": "Tổn thương não sớm (early brain injury, EBI) trong 72 giờ đầu sau chảy máu dưới nhện là yếu tố quyết định kết cục. Câu hỏi đặt ra là giữ CPP gần mức tối ưu theo tự điều hòa ngay từ đầu có liên quan đến mức độ EBI hay không.",
  "thiet_ke": "Nghiên cứu thuần tập hồi cứu tại Göttingen (2012–2020). Trong 324 bệnh nhân chảy máu dưới nhện do vỡ phình, 90 người được theo dõi ICP từ 7 ngày trở lên nên tính được PRx và CPPopt. EBI chấm bằng thang SEBES ngày thứ 3 (≥ 3 là nặng).",
  "ket_qua": "CPP lệch càng xa CPPopt trong 72 giờ đầu thì EBI càng nặng (r = 0,22), càng hay phải mở sọ giảm áp do phù não tiến triển (r = 0,23) và tử vong càng cao (r = 0,31).",
  "y_nghia": "Gợi ý lợi ích của việc giữ CPP gần CPPopt ngay từ những ngày đầu sau vỡ phình, giai đoạn mà theo dõi ICP và huyết áp động mạch xâm lấn thường đã có sẵn.",
  "han_che": "Hồi cứu, một trung tâm; các hệ số tương quan ở mức yếu đến vừa; mới là mối liên quan, chưa chứng minh nhân quả. Cần thử nghiệm tiến cứu điều trị theo CPPopt sớm.",
  "nguon": "Malinova và cộng sự · Neurocritical Care 2024",
  "link_goc": "https://doi.org/10.1007/s12028-023-01822-1",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 17,
  "link": "tin-tuc/tl011/index.html"
 },
 {
  "id": "wettervik-2025-starship",
  "loai": "nghien-cuu",
  "chu_de": "Tự điều hòa và CPPopt",
  "khung": "day_du",
  "hinh": "prx-cpp",
  "tieu_de": "STARSHIP: ở trẻ chấn thương sọ não, PRx cao và CPP thấp hơn CPPopt kéo dài gắn với kết cục xấu",
  "tom_tat": "Phân tích thứ cấp nghiên cứu đa trung tâm tại 10 PICU Vương quốc Anh: PRx trên 0 kéo dài và ΔCPPopt dưới −20 mmHg kéo dài liên quan kết cục 12 tháng xấu hơn; tổ hợp PRx cao với CPP thấp có hại nhất.",
  "tom_nhanh": [
   "98 trẻ 1–16 tuổi, chấn thương sọ não trung bình – nặng.",
   "PRx > +0,50 luôn bất lợi, bất kể thời gian.",
   "CPP cao hơn CPPopt được dung nạp tốt."
  ],
  "boi_canh": "Sinh lý tưới máu não ở trẻ em thay đổi theo tuổi nên khó đặt một đích CPP chung. PRx và CPPopt có thể giúp cá thể hóa, nhưng bằng chứng ở trẻ em còn ít.",
  "thiet_ke": "Phân tích thứ cấp nghiên cứu quan sát tiến cứu đa trung tâm STARSHIP (10 PICU, 2018–2023). 98 trẻ không mở sọ giải ép, có kết cục 12 tháng. Mối liên quan giữa ICP, PRx, CPP, ΔCPPopt và kết cục được biểu diễn bằng bản đồ nhiệt cường độ – thời gian tổn thương.",
  "ket_qua": "Tuổi trung vị 11; 70% kết cục thuận lợi, 5% tử vong ở 12 tháng.\nTrung vị trong thời gian theo dõi: ICP 14 mmHg, PRx −0,16, CPP 65 mmHg, CPPopt 65 mmHg.\nPRx > 0 kéo dài liên quan chuyển sang kết cục xấu; PRx > +0,50 bất lợi bất kể thời gian. CPP dưới 40 hoặc trên 100 mmHg kéo dài liên quan kết cục xấu; ΔCPPopt dưới −20 mmHg kéo dài bất lợi, còn ΔCPPopt dương được dung nạp tốt.\nPRx > +0,50 kèm ICP > 20 mmHg, CPP < 60 mmHg hoặc ΔCPPopt âm đặc biệt liên quan kết cục xấu.",
  "y_nghia": "Kết quả ở trẻ em tương đồng với người lớn: rối loạn tự điều hòa và CPP thấp hơn CPPopt là các tổn thương thứ phát cần tránh. PRx có thể giúp đặt đích CPP theo từng trẻ.",
  "han_che": "Phân tích thăm dò, không có phân tích đa biến; bản đồ nhiệt nhạy với nhiễu ở các tổn thương hiếm và kéo dài. Cần thử nghiệm tiến cứu điều trị theo PRx/CPPopt ở trẻ em.",
  "nguon": "Svedung Wettervik và cộng sự · Critical Care 2025",
  "link_goc": "https://doi.org/10.1186/s13054-025-05568-4",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 18,
  "link": "tin-tuc/wettervik-2025-starship/index.html"
 },
 {
  "id": "koo-2022-hpi-cot-song",
  "loai": "nghien-cuu",
  "chu_de": "Huyết động · Gây mê",
  "khung": "day_du",
  "hinh": "hpi-wave",
  "tieu_de": "HPI trong hạ huyết áp chỉ huy mổ cột sống: mất máu giảm từ 532 xuống 299 mL, truyền máu từ 27% xuống 3%",
  "tom_tat": "Thử nghiệm ngẫu nhiên tại Hàn Quốc trên 68 bệnh nhân hàn xương cột sống thắt lưng: dùng HPI giúp kiểm soát hạ huyết áp chỉ huy, giảm mất máu và nhu cầu truyền máu mà không tăng thuốc vận mạch hay dịch.",
  "tom_nhanh": [
   "Mất máu trong mổ: 299,3 so với 532 mL (p = 0,001).",
   "Truyền hồng cầu sau mổ: 2,9% so với 27,3% (p = 0,021).",
   "Giảm hemoglobin ngày 1: 1,2 so với 2,6 g/dL."
  ],
  "boi_canh": "Hạ huyết áp chỉ huy giúp giảm chảy máu trong mổ cột sống nhưng phải giữ huyết áp đủ cho tưới máu cơ quan. Thông tin dự báo và các thông số phụ của HPI có thể giúp đi sát giới hạn an toàn.",
  "thiet_ke": "Thử nghiệm ngẫu nhiên có đối chứng, mù đơn, 76 bệnh nhân (68 phân tích: 35 có HPI, 33 không) mổ hàn xương cột sống thắt lưng chương trình dưới hạ huyết áp chỉ huy.",
  "ket_qua": "Mất máu trong mổ 299,3 ± 219,8 mL so với 532 ± 232,7 mL (p = 0,001); giảm ở cả mổ 1–2 tầng và 3–4 tầng.\nTruyền hồng cầu sau mổ 1/35 (2,9%) so với 9/33 (27,3%), p = 0,021.\nMức giảm hemoglobin đến ngày 1: 1,2 so với 2,6 g/dL (p = 0,001).\nLượng thuốc vận mạch và dịch không khác biệt; biến chứng chỉ ở mức Clavien–Dindo I–II.",
  "y_nghia": "Ngoài phòng tụt huyết áp, HPI và các thông số huyết động đi kèm giúp quản lý huyết áp chính xác hơn trong các tình huống cần huyết áp thấp có kiểm soát.",
  "han_che": "Một trung tâm, cỡ mẫu nhỏ, không mù hoàn toàn; tác giả đề nghị thử nghiệm lớn hơn.",
  "nguon": "Koo và cộng sự · Journal of Clinical Medicine 2022",
  "link_goc": "https://doi.org/10.3390/jcm11164646",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator HemoSphere Alta: màn hình HPI",
    "simulator/hemosphere/index.html"
   ]
  ],
  "thu_tu": 19,
  "link": "tin-tuc/koo-2022-hpi-cot-song/index.html"
 },
 {
  "id": "dallagiacoma-2022-synapse-ich",
  "loai": "nghien-cuu",
  "chu_de": "Đột quỵ chảy máu não",
  "khung": "day_du",
  "hinh": "ct-ich",
  "tieu_de": "Xuất huyết não tự phát: theo dõi ICP gắn với giảm một nửa tử vong 6 tháng (SYNAPSE-ICU)",
  "tom_tat": "587 bệnh nhân xuất huyết não tự phát nằm ICU, gần một nửa được theo dõi ICP. Sau hiệu chỉnh bằng điểm xu hướng, theo dõi ICP liên quan tử vong 6 tháng thấp hơn (HR 0,49).",
  "tom_nhanh": [
   "47,9% bệnh nhân được theo dõi ICP, phần lớn bằng dẫn lưu não thất.",
   "46,6% bệnh nhân được theo dõi có ít nhất một đợt ICP ≥ 20 mmHg trong tuần đầu.",
   "Tử vong 6 tháng: HR 0,49 (KTC 95% 0,35–0,71)."
  ],
  "boi_canh": "Vai trò của theo dõi ICP trong xuất huyết não tự phát còn tranh luận: tăng áp lực nội sọ thường gặp, nhưng chưa rõ theo dõi có cải thiện kết cục.",
  "thiet_ke": "Phân tích 587 bệnh nhân xuất huyết não tự phát nằm ICU trong SYNAPSE-ICU (nghiên cứu quan sát tiến cứu quốc tế). Liên quan giữa theo dõi ICP với tử vong và kết cục 6 tháng được đánh giá bằng điểm xu hướng với trọng số nghịch đảo xác suất.",
  "ket_qua": "281/587 (47,9%) bệnh nhân được theo dõi ICP; catheter não thất chiếm 53,6%.\n46,6% bệnh nhân được theo dõi có ít nhất một đợt ICP ≥ 20 mmHg trong tuần đầu.\nTheo dõi ICP liên quan giảm tử vong 6 tháng: HR 0,49 (KTC 95% 0,35–0,71); kết cục thần kinh chưa khác biệt có ý nghĩa (OR 0,83).",
  "y_nghia": "Tăng áp lực nội sọ phổ biến ở bệnh nhân xuất huyết não nặng nằm ICU, và theo dõi ICP gắn với sống sót cao hơn. Kết quả củng cố việc cân nhắc theo dõi ICP ở nhóm hôn mê có nguy cơ tăng áp lực nội sọ.",
  "han_che": "Quan sát, chưa chứng minh nhân quả; chưa thấy cải thiện kết cục chức năng; chỉ định theo dõi khác nhau giữa trung tâm. Tác giả đề nghị thử nghiệm ngẫu nhiên.",
  "nguon": "Dallagiacoma và cộng sự · Neurology 2022",
  "link_goc": "https://doi.org/10.1212/WNL.0000000000200568",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 20,
  "link": "tin-tuc/dallagiacoma-2022-synapse-ich/index.html"
 },
 {
  "id": "wang-2022-nirs-pocd-meta",
  "loai": "nghien-cuu",
  "chu_de": "Oxy mô não · Gây mê tim",
  "khung": "day_du",
  "hinh": "nirs",
  "tieu_de": "Quản lý oxy não bằng NIRS trong mổ tim giảm một nửa suy giảm nhận thức sau mổ: phân tích gộp 13 thử nghiệm",
  "tom_tat": "Phân tích gộp 13 thử nghiệm ngẫu nhiên, 1.669 bệnh nhân mổ tim mạch: theo dõi và can thiệp theo rSO2 giảm suy giảm nhận thức sau mổ (RR 0,50) và rút ngắn thời gian nằm ICU.",
  "tom_nhanh": [
   "Suy giảm nhận thức sau mổ: RR 0,50 (KTC 95% 0,30–0,85).",
   "Thời gian nằm ICU ngắn hơn (SMD −0,14).",
   "Không khác biệt đột quỵ, suy thận, tử vong."
  ],
  "boi_canh": "Tụt bão hòa oxy não trong mổ tim, nhất là khi chạy tuần hoàn ngoài cơ thể, liên quan mê sảng và suy giảm nhận thức. Câu hỏi là can thiệp theo NIRS có cải thiện kết cục thần kinh hay không.",
  "thiet_ke": "Tổng quan hệ thống và phân tích gộp 13 thử nghiệm ngẫu nhiên (1.669 bệnh nhân) so sánh theo dõi kèm can thiệp theo rSO2 với chăm sóc thường quy trong phẫu thuật tim mạch.",
  "ket_qua": "Suy giảm nhận thức sau mổ (8 thử nghiệm, 912 bệnh nhân): RR 0,50 (KTC 95% 0,30–0,85; p = 0,01).\nThời gian nằm ICU: SMD −0,14 (KTC 95% −0,26 đến −0,01).\nThời gian nằm viện, suy thận, nhiễm khuẩn, loạn nhịp, đột quỵ, tử vong trong viện: không khác biệt có ý nghĩa.",
  "y_nghia": "Cùng chiều với phân tích gộp của Tian (2022) về mê sảng: NIRS kèm phác đồ can thiệp là công cụ bảo vệ não trong mổ tim. Đo oxy mô tuyệt đối như ForeSight giúp so sánh giữa các thời điểm và bệnh nhân.",
  "han_che": "Các thử nghiệm nhỏ, dị biệt đáng kể (tuổi là nguồn chính); nguy cơ sai lệch không rõ ở nhiều nghiên cứu; bài có đính chính đã công bố.",
  "nguon": "Wang và cộng sự · Reviews in Cardiovascular Medicine 2022",
  "link_goc": "https://doi.org/10.31083/j.rcm2312388",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 21,
  "link": "tin-tuc/wang-2022-nirs-pocd-meta/index.html"
 },
 {
  "id": "yangi-2025-tel-review",
  "loai": "nghien-cuu",
  "chu_de": "Áp lực nội sọ",
  "khung": "day_du",
  "hinh": "icp-brain",
  "tieu_de": "Đo ICP không dây trong não úng thủy: tổng quan 52 nghiên cứu, Neurovent-P-tel là thiết bị được nghiên cứu nhiều nhất",
  "tom_tat": "Tổng quan hệ thống năm 2025 cho thấy theo dõi ICP không dây giúp giảm nhập viện và thủ thuật xâm lấn trong quản lý não úng thủy; cảm biến dùng được hàng trăm ngày.",
  "tom_nhanh": [
   "52 nghiên cứu đưa vào; RAUMEDIC Neurovent-P-tel chiếm ưu thế trong y văn.",
   "Thời gian hoạt động kỹ thuật trung vị 556 ngày (Norager 2018).",
   "Mổ lại shunt 0,27 so với 0,71 lần mỗi bệnh nhân (Pandit 2024)."
  ],
  "boi_canh": "Bệnh nhân não úng thủy có shunt, tăng áp lực nội sọ vô căn hay rối loạn lưu thông dịch não tủy phức tạp thường phải nhập viện nhiều lần, mổ thăm dò hoặc đo ICP xâm lấn để chẩn đoán. Cảm biến cấy ghép đọc không dây cho phép đo nhiều lần, ở nhiều tư thế, kể cả tại nhà.",
  "thiet_ke": "Tổng quan hệ thống theo PRISMA (Medline, Scopus, Embase đến 3/2025), 52 nghiên cứu, cỡ mẫu từ 2 đến 247 bệnh nhân.",
  "ket_qua": "Neurovent-P-tel (RAUMEDIC) là thiết bị được nghiên cứu nhiều nhất; Sensor Reservoir (Miethke) xuất hiện chủ yếu sau 2015.\nNorager 2018 (119 cảm biến): thời gian sử dụng lâm sàng trung vị 208 ngày, hoạt động kỹ thuật trung vị 556 ngày; tháo bỏ do tổn thương da 4,2%, nhiễm khuẩn 2,5%.\nPandit 2024: 0,27 lần mổ lại shunt mỗi bệnh nhân ở nhóm có cảm biến so với 0,71 ở nhóm chứng.\nLợi ích được báo cáo: giảm nhập viện và thủ thuật xâm lấn.",
  "y_nghia": "Đo ICP không dây giúp ra quyết định đặt hoặc chỉnh shunt dựa trên số đo thay vì phỏng đoán triệu chứng. Các loạt ca ở Berlin, Đan Mạch, Hy Lạp cho thấy kết quả tương tự: chỉnh van theo ICP cải thiện triệu chứng ở nhiều bệnh nhân.",
  "han_che": "Phần lớn nghiên cứu gốc là loạt ca hồi cứu nhỏ; chi phí ban đầu cao và trôi số cảm biến theo thời gian (trung vị 2,5 mmHg ở cảm biến đã tháo) là các thách thức.",
  "nguon": "Yangi và cộng sự · Frontiers in Pediatrics 2025",
  "link_goc": "https://doi.org/10.3389/fped.2025.1632216",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 22,
  "link": "tin-tuc/yangi-2025-tel-review/index.html"
 },
 {
  "id": "alves-2024-flotrac-meta",
  "loai": "nghien-cuu",
  "chu_de": "Huyết động · Gây mê",
  "khung": "day_du",
  "hinh": "flotrac",
  "tieu_de": "29 thử nghiệm, 3.468 bệnh nhân: điều trị theo đích với FloTrac rút ngắn nằm viện 1,4 ngày và nằm ICU 0,8 ngày",
  "tom_tat": "Phân tích gộp năm 2024 về điều trị huyết động theo đích dựa trên cảm biến FloTrac trong phẫu thuật lớn: giảm thời gian nằm viện, nằm ICU, thở máy và suy tim/phù phổi.",
  "tom_nhanh": [
   "Nằm viện −1,43 ngày; nằm ICU −0,77 ngày; thở máy −2,48 giờ.",
   "Suy tim hoặc phù phổi: RR 0,46 (KTC 95% 0,23–0,92).",
   "Tử vong, nhồi máu cơ tim, tổn thương thận chưa khác biệt có ý nghĩa."
  ],
  "boi_canh": "Điều trị huyết động theo đích dùng thể tích nhát bóp, cung lượng tim và biến thiên theo hô hấp để bù dịch, dùng thuốc đúng lúc. FloTrac chỉ cần đường động mạch sẵn có.",
  "thiet_ke": "Tổng quan hệ thống và phân tích gộp 29 thử nghiệm ngẫu nhiên (3.468 bệnh nhân) so sánh điều trị theo đích dùng FloTrac với chăm sóc thường quy hoặc theo dõi xâm lấn khác, trong mổ tim và ngoài tim.",
  "ket_qua": "Thời gian nằm viện: −1,43 ngày (KTC 95% −2,07 đến −0,79).\nThời gian nằm ICU: −0,77 ngày (−1,18 đến −0,36); thở máy −2,48 giờ.\nSuy tim hoặc phù phổi: RR 0,46 (0,23–0,92).\nTử vong RR 0,97; nhồi máu cơ tim RR 0,64; tổn thương thận cấp RR 0,88: chưa khác biệt có ý nghĩa.",
  "y_nghia": "Củng cố các thử nghiệm đơn lẻ như Mayer 2010 (biến chứng 20% so với 50%) và Benes 2010 (30% so với 58,3%): tối ưu huyết động theo đích với FloTrac giúp hồi phục nhanh hơn sau phẫu thuật lớn.",
  "han_che": "Mức chắc chắn thấp – trung bình, không thể làm mù; phác đồ khác nhau giữa thử nghiệm. Nghiên cứu do Edwards Lifesciences tài trợ, một số tác giả là nhân viên hoặc tư vấn của công ty.",
  "nguon": "Alves và cộng sự · Critical Care Science 2024",
  "link_goc": "https://doi.org/10.62675/2965-2774.20240196-en",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator HemoSphere Alta: giảm thể tích tuần hoàn",
    "simulator/hemosphere/index.html"
   ]
  ],
  "thu_tu": 23,
  "link": "tin-tuc/alves-2024-flotrac-meta/index.html"
 },
 {
  "id": "barrit-2023-immm-bien-chung",
  "loai": "nghien-cuu",
  "chu_de": "Oxy mô não · An toàn",
  "khung": "day_du",
  "hinh": "neuro-screen",
  "tieu_de": "Theo dõi đa phương thức trong sọ an toàn đến đâu? Phân tích gộp 1.434 lần đặt: nhiễm khuẩn 0,43%, xuất huyết có ý nghĩa 1%",
  "tom_tat": "Tổng quan 22 nghiên cứu về đầu dò theo dõi ICP, PbtO2 và vi thẩm phân: tỷ lệ biến chứng tương đương các thiết bị nội sọ thường dùng.",
  "tom_nhanh": [
   "22 nghiên cứu, 1.206 bệnh nhân, 1.434 lần đặt; 85,9% qua bolt.",
   "Xuất huyết sau đặt 4%, xuất huyết có ý nghĩa lâm sàng 1%.",
   "Đặt sai vị trí 6%; nhiễm khuẩn thần kinh trung ương 0,43%."
  ],
  "boi_canh": "Lo ngại về biến chứng là một rào cản khi triển khai theo dõi đa phương thức. Dữ liệu an toàn tổng hợp giúp cân nhắc lợi ích – nguy cơ.",
  "thiet_ke": "Tổng quan hệ thống và phân tích gộp (đăng ký PROSPERO) các nghiên cứu báo cáo biến chứng của theo dõi đa phương thức trong sọ.",
  "ket_qua": "54 ca xuất huyết sau đặt: tỷ lệ gộp 4% (KTC 95% 0–10%); xuất huyết có ý nghĩa 1%.\n46 ca đặt sai vị trí: 6% (1–12%).\n16 ca nhiễm khuẩn thần kinh trung ương: 0,43% (0–2%).\nTuột đầu dò 5,7–7,8% và gãy đầu dò 1,6–3,9% ở hai loạt ca báo cáo.",
  "y_nghia": "Đầu dò đa phương thức có độ an toàn tương đương đầu đo ICP thông thường. Đầu dò kết hợp ICP, PbtO2 và nhiệt độ trên một catheter (như Neurovent-PTO) giảm số đường đặt qua sọ.",
  "han_che": "Định nghĩa biến chứng khác nhau giữa nghiên cứu; dị biệt cao với xuất huyết (I² 86%); các biến cố hiếm cần diễn giải thận trọng. Cần hướng dẫn báo cáo chuẩn.",
  "nguon": "Barrit và cộng sự · Neurocritical Care 2023",
  "link_goc": "https://doi.org/10.1007/s12028-023-01885-0",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 24,
  "link": "tin-tuc/barrit-2023-immm-bien-chung/index.html"
 },
 {
  "id": "tu-dieu-hoa-xu-huong",
  "loai": "sang-tao",
  "chu_de": "Thần kinh · Công nghệ",
  "khung": "sang_tao",
  "hinh": "lassen",
  "tieu_de": "Tự điều hòa não đang đi ra khỏi phòng hồi sức thần kinh: từ PRx xâm lấn đến chỉ số không xâm lấn",
  "tom_tat": "PRx từ ICP vẫn là chỉ số tự điều hòa được kiểm chứng nhiều nhất. Song song, các chỉ số dựa trên NIRS và Doppler đang mở rộng khái niệm này sang gây mê và hồi sức tổng quát.",
  "tom_nhanh": [
   "PRx, ORx: cần ICP, PbtO2 xâm lấn; bằng chứng mạnh nhất ở chấn thương sọ não.",
   "TOx, COx và các chỉ số tương tự dùng NIRS trên trán, không xâm lấn.",
   "Monitor huyết động thế hệ mới đã tích hợp chỉ số tự điều hòa não từ NIRS."
  ],
  "boi_canh": "Khái niệm “đích huyết áp cá thể hóa theo tự điều hòa” ra đời từ hồi sức thần kinh, nơi có sẵn ICP xâm lấn để tính PRx. Câu hỏi lớn hiện nay là đưa khái niệm này đến bệnh nhân không có đầu dò nội sọ.",
  "noi_dung": "Ở bệnh nhân có theo dõi xâm lấn, PRx (tương quan MAP – ICP) và ORx (tương quan CPP – PbtO2) cho phép ước tính CPPopt và vùng tự điều hòa của từng người. Các máy theo dõi thần kinh hiện nay tính PRx, ORx và CPPopt ngay tại giường, không cần phần mềm nghiên cứu riêng.\nỞ bệnh nhân không có đầu dò nội sọ, tổng quan của nhóm Uppsala (World Neurosurgery 2022) điểm lại các chỉ số không xâm lấn như Mx, Sx từ Doppler xuyên sọ và TOx từ NIRS. Chúng mở rộng khả năng áp dụng nhưng mức kiểm chứng thấp hơn PRx.\nTrên thị trường, BD giới thiệu chỉ số tự điều hòa não CAI (Cerebral Autoregulation Index) trên monitor HemoSphere Alta khi dùng cảm biến ForeSight IQ ở não kèm một đường huyết áp động mạch, giúp ước đoán tự điều hòa còn nguyên vẹn hay suy giảm.\nHai hướng bổ sung cho nhau: theo dõi xâm lấn cho bệnh nhân tổn thương não nặng cần ICP, PbtO2; chỉ số không xâm lấn cho gây mê và hồi sức tổng quát, nơi đặt đầu dò nội sọ không có chỉ định.",
  "han_che": "Bài tổng hợp xu hướng, không phải tóm tắt một nghiên cứu. Đồng thuận Delphi 2021 ghi nhận chưa có phương pháp đo tự điều hòa nào được kiểm chứng đầy đủ và chưa có cách thống nhất để đưa vào phác đồ.",
  "nguon": "Tổng hợp: Svedung Wettervik 2022; Depreitere 2021; thông tin sản phẩm của nhà sản xuất",
  "link_goc": "https://doi.org/10.1016/j.wneu.2021.11.027",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 25,
  "link": "tin-tuc/tu-dieu-hoa-xu-huong/index.html"
 },
 {
  "id": "tl009",
  "loai": "nghien-cuu",
  "chu_de": "Chảy máu dưới nhện",
  "khung": "day_du",
  "hinh": "sah",
  "tieu_de": "Thiếu máu não muộn: CPP tụt dưới CPPopt khoảng 3 giờ trước khi DCI xuất hiện",
  "tom_tat": "39 bệnh nhân chảy máu dưới nhện: CPPopt tăng từ khoảng 30 giờ trước DCI và CPP tụt dưới CPPopt kèm PRx xấu đi ngay trước biến cố. Nâng huyết áp theo phác đồ chuẩn thường vượt xa mức tối ưu.",
  "tom_nhanh": [
   "CPPopt tăng từ 82,8 lên 86,3 mmHg trong khoảng 30 giờ trước DCI.",
   "Khoảng 3 giờ trước DCI, CPP – CPPopt giảm từ −0,2 xuống −7,7 mmHg.",
   "Nâng huyết áp tâm thu > 180 mmHg đẩy CPP vượt CPPopt trung bình 12,4 mmHg."
  ],
  "boi_canh": "Thiếu máu não muộn (DCI) là nguyên nhân chính gây tàn tật sau chảy máu dưới nhện do vỡ phình. Điều trị thường là nâng huyết áp theo đích cố định cho mọi bệnh nhân, trong khi nhu cầu tưới máu não của từng người khác nhau.",
  "thiet_ke": "Phân tích hồi cứu dữ liệu thu thập tiến cứu trên 39 bệnh nhân chảy máu dưới nhện do vỡ phình có theo dõi thần kinh xâm lấn (20 có DCI, 19 không) tại Bệnh viện Đại học Aachen, phối hợp Columbia và Maastricht.",
  "ket_qua": "CPPopt tăng từ khoảng 30 giờ trước khi DCI xuất hiện (82,8 lên 86,3 mmHg).\nKhoảng 3 giờ trước DCI, CPP tụt xuống dưới CPPopt (chênh lệch từ −0,2 xuống −7,7 mmHg) kèm PRx xấu đi.\nNâng huyết áp chủ động theo phác đồ chuẩn (huyết áp tâm thu > 180 mmHg) đẩy CPP vượt CPPopt trung bình +12,4 mmHg.\nĐáp ứng điều trị không tương quan với giá trị tuyệt đối của CPP hay CPPopt.",
  "y_nghia": "Tự điều hòa xấu đi và CPP tụt dưới CPPopt có thể là tín hiệu cảnh báo sớm DCI. Nâng huyết áp “một cỡ cho tất cả” thường vượt quá mức tối ưu của từng bệnh nhân; tác giả gợi ý cá thể hóa đích huyết áp theo CPPopt.",
  "han_che": "Cỡ mẫu rất nhỏ, phân tích hồi cứu; định nghĩa thời điểm DCI có thể sai lệch. Cần nghiên cứu tiến cứu trước khi dùng CPPopt để hướng dẫn điều trị DCI.",
  "nguon": "Weiss và cộng sự · Critical Care Medicine 2022",
  "link_goc": "https://doi.org/10.1097/CCM.0000000000005396",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 26,
  "link": "tin-tuc/tl009/index.html"
 },
 {
  "id": "tl010",
  "loai": "nghien-cuu",
  "chu_de": "Oxy mô não",
  "khung": "day_du",
  "hinh": "pbto2",
  "tieu_de": "Giữ CPP không thấp hơn CPPopt giúp tránh thiếu oxy mô não sau chảy máu dưới nhện",
  "tom_tat": "131 bệnh nhân ở 2 trung tâm: PbtO2 giảm khi CPP thấp hơn CPPopt và ổn định khi CPP từ CPPopt trở lên. Thiếu oxy mô não chiếm 34,6% số đo.",
  "tom_nhanh": [
   "Quan hệ không tuyến tính giữa độ lệch CPP – CPPopt và PbtO2.",
   "PbtO2 < 20 mmHg chiếm 34,6% số đo, gặp nhiều hơn khi CPP dưới CPPopt.",
   "CPPopt và PbtO2 bổ sung cho nhau, không thay thế nhau."
  ],
  "boi_canh": "CPPopt phản ánh tự điều hòa toàn thể, còn áp lực oxy mô não (PbtO2) đo tình trạng oxy tại một vùng nhu mô. Hiểu mối quan hệ giữa hai thông số giúp quyết định có cần theo dõi đa phương thức hay không.",
  "thiet_ke": "Phân tích hồi cứu dữ liệu tiến cứu từ 2 trung tâm (Columbia, Aachen) trên 131 bệnh nhân chảy máu dưới nhện do vỡ phình, xem quan hệ giữa độ lệch CPP so với CPPopt (ΔCPP) và PbtO2.",
  "ket_qua": "Quan hệ không tuyến tính: PbtO2 giảm khi CPP thấp hơn CPPopt và ổn định khi CPP ≥ CPPopt, nhưng dao động giữa các bệnh nhân lớn.\nThiếu oxy mô não (PbtO2 < 20 mmHg) chiếm 34,6% số đo, gặp nhiều hơn khi ΔCPP < 0.\nDiễn biến tương tự ở nhóm có và không có thiếu máu não muộn.",
  "y_nghia": "Giữ CPP từ CPPopt trở lên giúp tránh giảm oxy mô não. PbtO2 phát hiện thiếu tưới máu khu trú mà CPPopt (thông số toàn thể) không thấy, nên tác giả khuyến nghị theo dõi kết hợp CPP/CPPopt với PbtO2.",
  "han_che": "Phân tích hồi cứu; PbtO2 chỉ phản ánh vùng nhỏ quanh đầu dò và vị trí đặt có thể khác nhau giữa bệnh nhân; dao động cá thể lớn nên khó đặt một ngưỡng chung.",
  "nguon": "Megjhani, Weiss và cộng sự · Stroke 2023",
  "link_goc": "https://doi.org/10.1161/STROKEAHA.122.040339",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Trang sản phẩm NeuroSmart logO",
    "san-pham/neurosmart-logo/index.html"
   ]
  ],
  "thu_tu": 27,
  "link": "tin-tuc/tl010/index.html"
 },
 {
  "id": "flotrac-thuat-toan",
  "loai": "sang-tao",
  "chu_de": "Huyết động · Công nghệ",
  "khung": "sang_tao",
  "hinh": "flotrac",
  "tieu_de": "FloTrac biến mmHg thành mL mỗi nhát bóp như thế nào: giải thích thuật toán trong 3 phút",
  "tom_tat": "Từ một catheter động mạch, FloTrac lấy mẫu sóng 100 lần mỗi giây, tính độ lệch chuẩn áp lực rồi nhân với hệ số Khi phản ánh trương lực mạch để ra thể tích nhát bóp, không cần hiệu chuẩn ngoài.",
  "tom_nhanh": [
   "SV = σAP × Khi; CO = tần số mạch × SV.",
   "Khi cập nhật mỗi 60 giây; bản 4.0 thêm Khi-fast (20 giây) để theo kịp khi dùng thuốc vận mạch.",
   "Chất lượng đường truyền áp lực quyết định độ chính xác."
  ],
  "boi_canh": "Cung lượng tim liên tục từ đường động mạch (APCO) giúp theo dõi lưu lượng mà không cần catheter động mạch phổi. Hiểu nguyên lý giúp đọc đúng con số và biết khi nào cần thận trọng.",
  "noi_dung": "Nguyên lý: áp lực mạch tỷ lệ thuận với thể tích nhát bóp và tỷ lệ nghịch với độ giãn nở của động mạch chủ.\nBước 1: thuật toán lấy mẫu sóng động mạch 100 lần mỗi giây trong 20 giây (2.000 điểm) và tính độ lệch chuẩn của áp lực động mạch (σAP), đại diện cho áp lực mạch.\nBước 2: σAP được nhân với hệ số chuyển đổi Khi (χ), một phương trình đa thức đa biến phản ánh trương lực mạch, tính từ tần số mạch, MAP, độ giãn nở mạch lớn ước tính theo tuổi, giới, diện tích da, cùng độ lệch (skewness) và độ nhọn (kurtosis) của hình dạng sóng.\nKết quả: SV = σAP × χ và CO = tần số mạch × SV. Khi được cập nhật mỗi 60 giây; thế hệ thuật toán 4.0 thêm Khi-fast cập nhật mỗi 20 giây và bổ sung dữ liệu bệnh nhân phẫu thuật nguy cơ cao, tình trạng tăng động hoặc giãn mạch.\nThực hành: kiểm tra chất lượng sóng (test sóng vuông, không nối thêm dây, khóa ba chạc thừa) trước khi tin con số. Nhà sản xuất lưu ý các tình huống khó như hở van động mạch chủ, co mạch ngoại vi nặng khi sốc hoặc hạ thân nhiệt; khi đó có thể cân nhắc đường động mạch đùi hoặc catheter động mạch phổi.\nCó thể tự xem các màn hình FloTrac, Acumen IQ trên simulator HemoSphere Alta của Bác sĩ Hồi sức.",
  "han_che": "Bài giải thích dựa trên tài liệu kỹ thuật (white paper) của nhà sản xuất, không phải nghiên cứu độc lập. Độ chính xác của phương pháp tâm thu động mạch trong từng tình huống lâm sàng cần đối chiếu với các nghiên cứu kiểm định.",
  "nguon": "Frazier, Hatib · White paper FloTrac (BD Advanced Patient Monitoring)",
  "link_goc": "https://www.bd.com/content/dam/bd-assets/na/advanced-patient-monitoring/web-published/eu-assets-for-bd-com/flotrac-algorithm-white-paper.pdf",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator HemoSphere Alta",
    "simulator/hemosphere/index.html"
   ],
   [
    "Trang sản phẩm HemoSphere Alta",
    "san-pham/hemosphere-alta/index.html"
   ]
  ],
  "thu_tu": 28,
  "link": "tin-tuc/flotrac-thuat-toan/index.html"
 },
 {
  "id": "tl020",
  "loai": "nghien-cuu",
  "chu_de": "Oxy mô não",
  "khung": "day_du",
  "hinh": "pbto2",
  "tieu_de": "Phân tích gộp 16 nghiên cứu: thêm oxy mô não vào theo dõi ICP liên quan kết cục tốt hơn",
  "tom_tat": "2.604 bệnh nhân chấn thương sọ não nặng: theo dõi phối hợp PbtO2 và ICP liên quan tỉ lệ kết cục thần kinh thuận lợi sau 6 tháng cao hơn (RR 1,33) và tử vong dài hạn thấp hơn (RR 0,72).",
  "tom_nhanh": [
   "16 nghiên cứu: 4 thử nghiệm ngẫu nhiên, 12 nghiên cứu thuần tập.",
   "Kết cục thần kinh thuận lợi RR 1,33 (1,17–1,51); tử vong dài hạn RR 0,72 (0,59–0,87).",
   "Lợi ích chủ yếu đến từ nghiên cứu thuần tập; riêng 4 RCT chưa có ý nghĩa thống kê."
  ],
  "boi_canh": "Thiếu oxy não có thể xảy ra khi ICP và CPP bình thường. Câu hỏi là thêm theo dõi áp lực oxy mô não (PbtO2) vào ICP có cải thiện kết cục so với chỉ theo dõi ICP hay không.",
  "thiet_ke": "Tổng quan hệ thống và phân tích gộp (PubMed, Embase, Scopus, Cochrane đến 4/2024) gồm 16 nghiên cứu với 2.604 bệnh nhân chấn thương sọ não nặng: 1.039 theo dõi phối hợp PbtO2 + ICP và 1.565 chỉ theo dõi ICP.",
  "ket_qua": "Gộp chung, theo dõi phối hợp liên quan tỉ lệ kết cục thần kinh thuận lợi sau 6 tháng cao hơn (RR 1,33; KTC 95% 1,17–1,51) và tử vong dài hạn thấp hơn (RR 0,72; 0,59–0,87).\nKhông khác biệt về tử vong trong viện (RR 0,81; 0,66–1,01), thời gian nằm ICU và nằm viện.\nKhi chỉ gộp 4 thử nghiệm ngẫu nhiên, khác biệt về kết cục thần kinh (RR 1,12; 0,91–1,37) và tử vong dài hạn (RR 0,71; 0,37–1,33) chưa có ý nghĩa thống kê.",
  "y_nghia": "Ủng hộ việc bổ sung theo dõi oxy mô não bên cạnh ICP ở chấn thương sọ não nặng, đúng với hướng của đồng thuận SIBICC 2020 về xử trí phối hợp ICP và PbtO2.",
  "han_che": "Lợi ích chủ yếu đến từ nghiên cứu thuần tập (phần lớn hồi cứu); có dấu hiệu sai lệch xuất bản; tác giả tự đánh giá chất lượng bằng chứng thấp. PbtO2 chỉ đo một vùng nhỏ, vị trí đặt đầu dò chưa thống nhất. Đang chờ các thử nghiệm ngẫu nhiên lớn.",
  "nguon": "Zhang và cộng sự · PeerJ 2024",
  "link_goc": "https://doi.org/10.7717/peerj.18086",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Phác đồ SIBICC tiếng Việt",
    "quy-trinh/sibicc-icp/index.html"
   ]
  ],
  "thu_tu": 29,
  "link": "tin-tuc/tl020/index.html"
 },
 {
  "id": "tl019",
  "loai": "nghien-cuu",
  "chu_de": "Guideline · Oxy mô não",
  "khung": "kinh_dien",
  "hinh": "ab-matrix",
  "tieu_de": "SIBICC 2020: khi có cả ICP và oxy mô não, xếp bệnh nhân vào 4 loại A–D để xử trí",
  "tom_tat": "42 chuyên gia ở 6 châu lục xây dựng thuật toán xử trí chấn thương sọ não nặng khi đặt đồng thời đầu dò ICP và PbtO2: ma trận 2×2 với ngưỡng ICP 22 mmHg và PbtO2 20 mmHg, mỗi loại bất thường có thuật toán 3 bậc riêng.",
  "tom_nhanh": [
   "Loại C (ICP bình thường, thiếu oxy não) chỉ phát hiện được khi đo PbtO2.",
   "Loại B (ICP cao, PbtO2 bình thường): bậc 3 được cân nhắc tăng thông khí vừa phải (PaCO2 30–32 mmHg).",
   "Loại D (cả hai bất thường): không tăng thông khí; truyền máu để nâng PbtO2 chỉ ở bậc 3."
  ],
  "boi_canh": "Thuật toán SIBICC 2019 dành cho bệnh nhân chỉ theo dõi ICP. Phần tiếp theo (2020) trả lời câu hỏi: khi có thêm áp lực oxy mô não, quyết định điều trị thay đổi thế nào.",
  "thiet_ke": "Đồng thuận Delphi của 42 chuyên gia (hồi sức, phẫu thuật thần kinh, chấn thương, cấp cứu; 6 châu lục): 8 khảo sát trực tuyến, họp trực tiếp tại Seattle 4/2019, ngưỡng đồng thuận ≥ 80%.",
  "ket_qua": "Ma trận 2×2: loại A (ICP và PbtO2 bình thường, không cần điều trị thêm), B (ICP cao, PbtO2 bình thường), C (ICP bình thường, thiếu oxy não), D (cả hai bất thường). Mỗi loại B, C, D có thuật toán 3 bậc, cộng bậc 0 chăm sóc nền tảng.\nLoại C: nâng FiO2 lên 60% ở bậc 1, PaO2 tới 150 mmHg ở bậc 2; tăng oxy đẳng áp trên 150 mmHg và truyền một đơn vị hồng cầu (khi PbtO2 < 20 mmHg kèm Hb < 9) chỉ ở bậc 3.\nLoại B: biết não không thiếu oxy nên có thể cân nhắc tăng thông khí vừa phải (PaCO2 30–32 mmHg) ở bậc 3, điều không an toàn khi không có PbtO2.\nLoại D: không tăng thông khí; phối hợp điều trị ICP và PbtO2 nhưng tránh biện pháp làm nặng bên kia.",
  "y_nghia": "PbtO2 là thông số được hội đồng chọn hàng đầu sau ICP. Thuật toán cho thấy cụ thể thông tin oxy mô não làm thay đổi xử trí ra sao, và là khung tham khảo khi khoa triển khai theo dõi đa phương thức với catheter đo đồng thời ICP, nhiệt độ và PbtO2.",
  "han_che": "Đồng thuận chuyên gia (bằng chứng mức III), không phải tiêu chuẩn chăm sóc; cho phép điều chỉnh theo điều kiện từng trung tâm. Bài gốc theo giấy phép CC BY-NC 4.0; nội dung trên đây là tóm tắt, đọc bài gốc để có đầy đủ thuật toán.",
  "nguon": "Chesnut và cộng sự · Intensive Care Medicine 2020",
  "link_goc": "https://doi.org/10.1007/s00134-019-05900-x",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Phác đồ SIBICC tiếng Việt (chỉ theo dõi ICP)",
    "quy-trinh/sibicc-icp/index.html"
   ]
  ],
  "thu_tu": 30,
  "link": "tin-tuc/tl019/index.html"
 },
 {
  "id": "tl041",
  "loai": "nghien-cuu",
  "chu_de": "Guideline · Áp lực nội sọ",
  "khung": "kinh_dien",
  "hinh": "sibicc",
  "tieu_de": "SIBICC 2019: phác đồ ba bậc khi chỉ theo dõi ICP, đọc trong 5 phút",
  "tom_tat": "Bậc 0 cho mọi bệnh nhân, điều trị khi ICP trên 22 mmHg, ba bậc nguy cơ tăng dần với 10, 4 và 3 biện pháp, đánh giá lại mỗi lần chuyển bậc và nghiệm pháp thử thách MAP ở bậc 2.",
  "tom_nhanh": [
   "Trong một bậc các biện pháp tương đương, không xếp thứ tự; được bỏ bậc khi có lợi.",
   "Tăng thông khí nhẹ PaCO2 32–35 mmHg chỉ ở bậc 2; hạ thân nhiệt 35–36 °C chỉ ở bậc 3.",
   "Bản phác đồ tiếng Việt đầy đủ có ở mục Quy trình – phác đồ."
  ],
  "boi_canh": "Hướng dẫn Brain Trauma Foundation 2016 chỉ đưa ra khuyến cáo dựa trên bằng chứng và không kèm phác đồ. SIBICC bổ sung khoảng trống này bằng đồng thuận chuyên gia để có thuật toán dùng được tại giường.",
  "thiet_ke": "Đồng thuận Delphi của 42 chuyên gia (10 hồi sức thần kinh, 23 phẫu thuật thần kinh, 5 thần kinh/hồi sức thần kinh, 2 phẫu thuật chấn thương, 2 cấp cứu; 6 châu lục): 8 khảo sát trực tuyến, họp trực tiếp tại Seattle 4/2019, ngưỡng đồng thuận 80%.",
  "ket_qua": "Bậc 0: chăm sóc nền tảng cho mọi bệnh nhân có theo dõi ICP (nâng đầu 30–45°, giảm đau an thần, SpO2 ≥ 94%, CPP ban đầu ≥ 60 mmHg, Hb > 7 g/dL…).\nKhi ICP > 22 mmHg: bậc 1 (10 biện pháp, gồm giữ CPP 60–70 mmHg, tăng an thần giảm đau, PaCO2 35–38 mmHg, mannitol hoặc muối ưu trương ngắt quãng, dẫn lưu dịch não tủy); bậc 2 (4 biện pháp, gồm giảm CO2 nhẹ 32–35 mmHg, thuốc giãn cơ, nghiệm pháp thử thách MAP); bậc 3 (3 biện pháp: hôn mê barbiturat, mở sọ giải ép thứ phát, hạ thân nhiệt nhẹ 35–36 °C).\nDanh sách biện pháp không dùng thường quy (ví dụ corticosteroid, furosemid, hạ PaCO2 dưới 30 mmHg, nâng CPP trên 90 mmHg) và định nghĩa “xấu đi thần kinh nghiêm trọng” kèm xử trí khẩn.",
  "y_nghia": "Nghiệm pháp thử thách MAP (tăng MAP 10 mmHg tối đa 20 phút) là cách đánh giá tự điều hòa tại giường khi chưa có PRx liên tục; với máy tính PRx và CPPopt liên tục, bác sĩ có thêm thông tin tự điều hòa theo thời gian thực.",
  "han_che": "Đồng thuận chuyên gia (bằng chứng mức III), không phải tiêu chuẩn chăm sóc và không thay thế phán đoán lâm sàng. Bài gốc theo giấy phép CC BY-NC 4.0.",
  "nguon": "Hawryluk và cộng sự · Intensive Care Medicine 2019",
  "link_goc": "https://doi.org/10.1007/s00134-019-05805-9",
  "xem_them": [
   [
    "Phác đồ SIBICC tiếng Việt (chỉ theo dõi ICP)",
    "quy-trinh/sibicc-icp/index.html"
   ]
  ],
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 31,
  "link": "tin-tuc/tl041/index.html"
 },
 {
  "id": "tl014",
  "loai": "nghien-cuu",
  "chu_de": "Áp lực nội sọ",
  "khung": "day_du",
  "hinh": "meningitis",
  "tieu_de": "Viêm màng não mủ: tăng áp lực nội sọ gặp tới 93% bệnh nhân và liên quan tử vong",
  "tom_tat": "Tổng quan hệ thống 18 nghiên cứu: tăng ICP rất thường gặp trong viêm màng não mủ cộng đồng; theo dõi và xử trí dựa trên ICP có thể cải thiện kết cục, dù bằng chứng còn yếu.",
  "tom_nhanh": [
   "Cơ chế: phù não, mất tự điều hòa, huyết khối tĩnh mạch, não úng thủy.",
   "Tất cả nghiên cứu dùng theo dõi ICP xâm lấn, phổ biến nhất là dẫn lưu não thất ra ngoài.",
   "Chỉ 1 thử nghiệm ngẫu nhiên; chưa có phác đồ chuẩn."
  ],
  "boi_canh": "Viêm màng não mủ cộng đồng vẫn có tử vong và di chứng cao. Tăng áp lực nội sọ là một cơ chế gây tổn thương thứ phát, nhưng theo dõi ICP ở nhóm bệnh này chưa phổ biến như ở chấn thương sọ não.",
  "thiet_ke": "Tổng quan hệ thống theo PRISMA (đăng ký PROSPERO), tìm trên PubMed, Web of Science, Embase, Cochrane được 403 nghiên cứu, chọn 18 (chỉ 1 thử nghiệm ngẫu nhiên có đối chứng).",
  "ket_qua": "Tăng áp lực nội sọ gặp tới 93% bệnh nhân viêm màng não mủ trong các nghiên cứu.\nTất cả nghiên cứu dùng theo dõi ICP xâm lấn; phổ biến nhất là dẫn lưu não thất ra ngoài (EVD), vừa đo vừa điều trị.\nTăng ICP liên quan rõ với tử vong; theo dõi và xử trí dựa trên ICP có thể cải thiện kết cục.",
  "y_nghia": "Mở rộng chỉ định cân nhắc theo dõi ICP sang khoa truyền nhiễm và hồi sức nhiễm khuẩn thần kinh ở các ca viêm màng não mủ nặng. Nghiên cứu thực nghiệm trước đó cũng cho thấy mất tự điều hòa lưu lượng máu não xảy ra trước cả khi ICP tăng.",
  "han_che": "Bằng chứng chủ yếu từ nghiên cứu quan sát, mức độ chắc chắn thấp; các nghiên cứu khác nhau về tiêu chuẩn chọn bệnh, ngưỡng điều trị và kết cục. Cần thử nghiệm ngẫu nhiên và phác đồ chuẩn.",
  "nguon": "El-Hajj và cộng sự · Neurocritical Care 2024",
  "link_goc": "https://doi.org/10.1007/s12028-023-01937-5",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 32,
  "link": "tin-tuc/tl014/index.html"
 },
 {
  "id": "tl007",
  "loai": "nghien-cuu",
  "chu_de": "Huyết động · Gây mê",
  "khung": "kinh_dien",
  "hinh": "hpi-wave",
  "tieu_de": "Kinh điển: thuật toán HPI dự báo tụt huyết áp trước 15 phút ra đời từ 545.959 phút sóng động mạch",
  "tom_tat": "Bài báo gốc của chỉ số dự báo tụt huyết áp: học máy trên sóng áp lực động mạch dự báo MAP < 65 mmHg trước 15 phút với độ nhạy 88%, độ đặc hiệu 87% (AUC 0,95).",
  "tom_nhanh": [
   "Tập huấn luyện 1.334 bệnh nhân, 25.461 cơn tụt huyết áp; kiểm định ngoài 204 bệnh nhân.",
   "Mỗi chu chuyển tim trích 3.022 đặc trưng sóng.",
   "Trước 5 phút: độ nhạy và độ đặc hiệu 92% (AUC 0,97)."
  ],
  "boi_canh": "Sóng áp lực động mạch chứa thông tin về tiền gánh, hậu gánh và sức co bóp. Nhóm tác giả đặt giả thuyết rằng học máy có thể nhận ra dấu hiệu sớm của suy giảm cơ chế bù trừ trước khi huyết áp tụt.",
  "thiet_ke": "Phát triển và kiểm định mô hình học máy trên sóng áp lực động mạch xâm lấn: tập huấn luyện 1.334 bệnh nhân (545.959 phút sóng, 25.461 cơn tụt huyết áp), kiểm định ngoài trên 204 bệnh nhân tiến cứu.",
  "ket_qua": "Dự báo tụt huyết áp (MAP < 65 mmHg) trước 15 phút: độ nhạy 88%, độ đặc hiệu 87%, AUC 0,95.\nTrước 10 phút: AUC 0,95. Trước 5 phút: độ nhạy và độ đặc hiệu 92%, AUC 0,97.",
  "y_nghia": "Đặt nền cho phần mềm Acumen HPI, sau đó được kiểm chứng trong các thử nghiệm ngẫu nhiên như HYPE và HYPE-2. Đây cũng là ví dụ kinh điển về phát triển và kiểm định mô hình dự báo bằng học máy trong y khoa.",
  "han_che": "Kết quả dựa trên dữ liệu hồi cứu; tác giả tự nêu 7 hạn chế và cần nghiên cứu giá trị lâm sàng theo thời gian thực. Tác giả chính thuộc Edwards Lifesciences (nay là BD Advanced Patient Monitoring), cần lưu ý xung đột lợi ích.",
  "nguon": "Hatib và cộng sự · Anesthesiology 2018",
  "link_goc": "https://doi.org/10.1097/ALN.0000000000002300",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Simulator HemoSphere Alta",
    "simulator/hemosphere/index.html"
   ]
  ],
  "thu_tu": 33,
  "link": "tin-tuc/tl007/index.html"
 },
 {
  "id": "tl005",
  "loai": "nghien-cuu",
  "chu_de": "Gây mê · Việt Nam",
  "khung": "day_du",
  "hinh": "pi-spinal",
  "tieu_de": "Chỉ số tưới máu trước gây tê tủy sống giúp dự đoán tụt huyết áp khi mổ lấy thai",
  "tom_tat": "90 sản phụ tại Bệnh viện Trung ương Thái Nguyên: PI đo qua cảm biến SpO2 trước gây tê tương quan nghịch mạnh với mức tụt huyết áp sau gây tê; điểm cắt 3,45 cho độ nhạy 76%.",
  "tom_nhanh": [
   "PI là tỷ lệ lưu lượng máu mạch đập trên không mạch đập ở mô ngoại vi, đo liên tục, không xâm lấn.",
   "Điểm cắt PI = 3,45: độ nhạy 76%, độ đặc hiệu 58%.",
   "Nghiên cứu Việt Nam, tạp chí Y học Cộng đồng 2024."
  ],
  "boi_canh": "Tụt huyết áp sau gây tê tủy sống mổ lấy thai rất thường gặp, và đo huyết áp không xâm lấn ngắt quãng dễ phát hiện muộn. Chỉ số tưới máu (PI) phản ánh trương lực mạch ngoại vi, có sẵn trên nhiều máy SpO2.",
  "thiet_ke": "Nghiên cứu mô tả cắt ngang, tiến cứu trên 90 sản phụ (ASA I–II, một thai đủ tháng) mổ lấy thai dưới gây tê tủy sống tại Bệnh viện Trung ương Thái Nguyên.",
  "ket_qua": "PI trung bình ở mọi thời điểm nằm trong khoảng 3–5.\nPI trước gây tê tương quan nghịch, mạnh với tụt huyết áp sau gây tê.\nĐiểm cắt PI = 3,45 cho độ nhạy 76%, độ đặc hiệu 58%.",
  "y_nghia": "PI trước gây tê trên 3,45 gợi ý nguy cơ tụt huyết áp, giúp kíp gây mê chuẩn bị dự phòng chủ động. Kết hợp với theo dõi huyết động liên tục giúp phát hiện và xử trí sớm hơn so với đo huyết áp ngắt quãng.",
  "han_che": "Một trung tâm, cỡ mẫu vừa phải, chỉ sản phụ nguy cơ thấp (ASA I–II); độ đặc hiệu còn thấp (58%) nên chưa đủ để dùng đơn độc. Tác giả đề nghị nghiên cứu thêm trên nhóm nguy cơ cao.",
  "nguon": "Phạm Thị Lan và cộng sự · Tạp chí Y học Cộng đồng 2024",
  "link_goc": "https://doi.org/10.52163/yhc.v65iCD9.1552",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 34,
  "link": "tin-tuc/tl005/index.html"
 },
 {
  "id": "tl008",
  "loai": "nghien-cuu",
  "chu_de": "Gây mê · Việt Nam",
  "khung": "day_du",
  "hinh": "cardio-curve",
  "tieu_de": "Luận án Đại học Y Hà Nội: phenylephrin giữ huyết áp như ephedrin nhưng ít nôn và ít toan máu cuống rốn hơn",
  "tom_tat": "Thử nghiệm ngẫu nhiên 140 sản phụ mổ lấy thai dưới gây tê tủy sống, theo dõi huyết động liên tục không xâm lấn: phenylephrin cho thể tích nhát bóp cao hơn, nôn buồn nôn 5,7% so với 21,4%.",
  "tom_nhanh": [
   "Huyết áp tương đương giữa hai nhóm.",
   "Phenylephrin: ít nhịp nhanh, ít tăng huyết áp phản ứng hơn nhưng nhịp chậm nhiều hơn.",
   "pH và HCO3⁻ máu cuống rốn nhóm ephedrin thấp hơn có ý nghĩa."
  ],
  "boi_canh": "Tụt huyết áp sau gây tê tủy sống mổ lấy thai cần xử trí nhanh bằng thuốc co mạch. Phenylephrin (chủ vận α1) và ephedrin là hai lựa chọn phổ biến; theo dõi cung lượng tim, thể tích nhát bóp giúp thấy tác động huyết động mà huyết áp đơn thuần không phản ánh.",
  "thiet_ke": "Thử nghiệm lâm sàng ngẫu nhiên, mù đơn trên 140 sản phụ mổ lấy thai theo kế hoạch dưới gây tê tủy sống tại Bệnh viện Hữu nghị Đa khoa Nghệ An (10/2016–9/2018), so sánh phenylephrin với ephedrin. Huyết động đo liên tục, không xâm lấn bằng tim đồ trở kháng.",
  "ket_qua": "Huyết áp tương đương giữa hai nhóm.\nPhenylephrin cho thể tích nhát bóp cao hơn, ít nôn, buồn nôn hơn (5,7% so với 21,4%), ít nhịp nhanh và ít tăng huyết áp phản ứng hơn, nhưng nhịp chậm nhiều hơn.\nTrẻ sơ sinh an toàn ở cả hai nhóm; pH và HCO3⁻ máu cuống rốn nhóm ephedrin thấp hơn có ý nghĩa.",
  "y_nghia": "Kết quả phù hợp đồng thuận quốc tế ưu tiên phenylephrin trong gây tê tủy sống mổ lấy thai, và cho thấy giá trị của theo dõi lưu lượng (CO, SV, SVR) khi đánh giá tác động của thuốc vận mạch.",
  "han_che": "Một trung tâm, mù đơn; huyết động đo bằng tim đồ trở kháng, độ chính xác tuyệt đối có giới hạn so với phương pháp xâm lấn; sản phụ mổ theo kế hoạch nên chưa đại diện cho mổ cấp cứu.",
  "nguon": "Trần Minh Long · Luận án Tiến sĩ, Trường Đại học Y Hà Nội 2019",
  "link_goc": "https://hdl.handle.net/11742/79113",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 35,
  "link": "tin-tuc/tl008/index.html"
 },
 {
  "id": "tl023",
  "loai": "nghien-cuu",
  "chu_de": "Tự điều hòa và CPPopt",
  "khung": "kinh_dien",
  "hinh": "cppopt-u",
  "tieu_de": "Kinh điển: không chỉ một con số CPPopt mà cả “khoảng an toàn” cho từng bệnh nhân",
  "tom_tat": "729 bệnh nhân chấn thương sọ não: từ đường cong CPP – PRx có thể ước tính giới hạn dưới và trên của tự điều hòa. Thời gian CPP dưới giới hạn dưới liên quan tử vong; CPP cao thì không.",
  "tom_nhanh": [
   "CPPopt trung bình 78,6 mmHg; giới hạn dưới 59,3; giới hạn trên 96,0 mmHg.",
   "Chỉ 19% thời gian CPP nằm trong khoảng 60–70 mmHg của hướng dẫn.",
   "Mô hình dùng giới hạn cá thể hóa tiên lượng tử vong tốt nhất (AUC 0,82)."
  ],
  "boi_canh": "CPPopt là điểm thấp nhất của đường cong chữ U giữa CPP và PRx. Nhóm Cambridge đặt câu hỏi: ngoài điểm tối ưu, có thể ước tính cả giới hạn dưới (LLR) và trên (ULR) của vùng phản ứng áp lực còn nguyên vẹn không, và các giới hạn này có giá trị tiên lượng không.",
  "thiet_ke": "Phân tích hồi cứu dữ liệu tiến cứu tại khoa hồi sức thần kinh Cambridge trên 729 bệnh nhân chấn thương sọ não nặng (1996–2016). Đường cong CPP – PRx được khớp tự động bằng phương pháp đa cửa sổ; LLR và ULR là điểm đường cong cắt ngưỡng PRx = 0,3.",
  "ket_qua": "CPPopt trung bình 78,6 mmHg; LLR 59,3 mmHg; ULR 96,0 mmHg. Phương pháp đa cửa sổ nâng thời gian có CPPopt từ 60% lên 93%.\nChỉ 19% thời gian CPP nằm trong khoảng 60–70 mmHg của hướng dẫn.\nPhần trăm thời gian CPP dưới LLR liên quan tử vong (AUC 0,73; OR 1,06) và kết cục xấu (OR 1,04) sau hiệu chỉnh tuổi, GCS, ICP trung bình; thời gian CPP cao (trên 70 mmHg hoặc trên CPPopt + 10) không liên quan tử vong.\nMô hình dùng giới hạn cá thể hóa tiên lượng tử vong tốt nhất (AUC 0,82).",
  "y_nghia": "Đường cong CPP – PRx cho mỗi bệnh nhân một khoảng an toàn riêng (trung bình rộng khoảng 37 mmHg); người cao tuổi có khoảng hẹp hơn và giới hạn dưới cao hơn. Đích CPP linh hoạt theo khoảng này có thể giúp giảm dùng thuốc vận mạch, dịch khi khoảng an toàn rộng.",
  "han_che": "Hồi cứu, một trung tâm; ngưỡng PRx 0,3 để xác định giới hạn là quy ước; chưa có thử nghiệm can thiệp dựa trên LLR/ULR.",
  "nguon": "Donnelly và cộng sự · Critical Care Medicine 2017",
  "link_goc": "https://doi.org/10.1097/CCM.0000000000002575",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 36,
  "link": "tin-tuc/tl023/index.html"
 },
 {
  "id": "aries-2012",
  "loai": "nghien-cuu",
  "chu_de": "Tự điều hòa và CPPopt",
  "khung": "kinh_dien",
  "hinh": "prx-cpp",
  "tieu_de": "Kinh điển: thuật toán tính CPPopt tự động, liên tục ra đời như thế nào",
  "tom_tat": "Bài báo năm 2012 trên 327 bệnh nhân chấn thương sọ não đặt nền cho cách tính CPPopt ngày nay: cửa sổ 4 giờ, cập nhật mỗi phút. CPP dưới CPPopt liên quan tử vong, trên CPPopt liên quan tàn tật nặng.",
  "tom_nhanh": [
   "PRx chia theo khoảng CPP 5 mmHg, khớp parabol, cửa sổ trượt 4 giờ cập nhật mỗi phút.",
   "CPPopt tính được trung bình 55% thời gian ghi; 69% đường cong có hình chữ U.",
   "Ngưỡng cá thể CPPopt − 2 mmHg phân biệt tử vong tốt hơn ngưỡng cố định 60 hay 70 mmHg."
  ],
  "boi_canh": "Trước 2012, CPPopt thường được xác định thủ công, hồi cứu. Để dùng tại giường cần một thuật toán tự động, chạy liên tục và đủ ổn định.",
  "thiet_ke": "Nghiên cứu quan sát hồi cứu trên 327 bệnh nhân chấn thương sọ não tại Bệnh viện Addenbrooke's, Cambridge (2003–2009). Thuật toán chia PRx theo khoảng CPP 5 mmHg, khớp đường cong parabol trên cửa sổ trượt 4 giờ, cập nhật mỗi phút; có CPPopt sau tối thiểu 2 giờ theo dõi.",
  "ket_qua": "CPPopt tính được trung bình 55% thời gian ghi; 69% đường cong hình chữ U, 22% đi lên, 9% đi xuống.\nHiệu số CPP – CPPopt liên quan kết cục 6 tháng (χ² = 45, p < 0,001): CPP thấp hơn CPPopt liên quan tử vong, cao hơn CPPopt liên quan tàn tật nặng; kết cục thuận lợi cao nhất khi CPP quanh CPPopt.\nNgưỡng cá thể CPPopt − 2 mmHg phân biệt tử vong tốt hơn ngưỡng cố định 60 mmHg (χ² = 13) hay 70 mmHg.",
  "y_nghia": "Đây là nền móng của các phần mềm tính CPPopt liên tục hiện nay và của thử nghiệm COGiTATE sau này. Kết quả cũng gợi ý CPP quá cao so với CPPopt không phải vô hại.",
  "han_che": "Quan sát hồi cứu một trung tâm, chỉ cho thấy mối liên quan; CPPopt không tính được gần một nửa thời gian ghi ở phiên bản thuật toán này (các phương pháp đa cửa sổ sau đó đã cải thiện).",
  "nguon": "Aries và cộng sự · Critical Care Medicine 2012",
  "link_goc": "https://doi.org/10.1097/CCM.0b013e3182514eb6",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 37,
  "link": "tin-tuc/aries-2012/index.html"
 },
 {
  "id": "tl022",
  "loai": "nghien-cuu",
  "chu_de": "Tự điều hòa và CPPopt",
  "khung": "day_du",
  "hinh": "delphi",
  "tieu_de": "Đồng thuận Delphi: không có một đích CPP đúng cho mọi bệnh nhân, CPP dưới 50 mmHg không bao giờ chấp nhận được",
  "tom_tat": "25 chuyên gia quốc tế đạt đồng thuận 25 mệnh đề về tự điều hòa mạch não trong chấn thương sọ não nặng: CPP thấp nguy hiểm hơn CPP cao và suy giảm tự điều hòa liên quan độc lập với kết cục xấu.",
  "tom_nhanh": [
   "Vùng CPP an toàn khác nhau giữa các bệnh nhân và thay đổi theo thời gian.",
   "Thông tin tự điều hòa hữu ích nhưng xếp sau ICP, CPP và PbtO2.",
   "Chưa đồng thuận về phương pháp đo nào đủ kiểm chứng và cách đưa vào phác đồ."
  ],
  "boi_canh": "Theo dõi tự điều hòa mạch máu não (cerebrovascular autoregulation, CA) đã có trong nghiên cứu nhiều năm nhưng chưa có hướng dẫn chính thức về cách hiểu và dùng trong lâm sàng.",
  "thiet_ke": "Đồng thuận Delphi của 25 chuyên gia lâm sàng quốc tế: 77 mệnh đề qua 2 vòng khảo sát trực tuyến, 1 buổi họp trực tiếp tại Leuven và vòng khảo sát thứ 3; đồng thuận khi trên 75% đồng ý.",
  "ket_qua": "Đạt đồng thuận 25 mệnh đề, 5 mệnh đề không đạt đồng thuận.\nĐồng thuận: suy giảm tự điều hòa không phải có/không mà là quá trình động làm hẹp và dịch chuyển vùng bình nguyên lưu lượng máu não; không tồn tại đích CPP tuyệt đối chung cho mọi bệnh nhân; không bao giờ chấp nhận CPP < 50 mmHg; CPP thấp có hại hơn CPP cao; suy giảm tự điều hòa làm giảm khả năng chịu đựng ICP cao, PbtO2 thấp và liên quan độc lập với kết cục.\nKhông đạt đồng thuận về độ chính xác, độ tin cậy của bất kỳ phương pháp đo nào, cũng như cách đưa thông tin tự điều hòa vào phác đồ.",
  "y_nghia": "Đồng thuận ủng hộ hướng cá thể hóa đích CPP và coi theo dõi tự điều hòa là thông tin bổ sung có giá trị, đồng thời chỉ rõ khoảng trống cần thử nghiệm ngẫu nhiên (COGiTATE là bước đầu).",
  "han_che": "Là ý kiến chuyên gia (mức bằng chứng thấp), không phải kết quả thử nghiệm; nhóm chuyên gia chủ yếu từ các trung tâm có kinh nghiệm theo dõi tự điều hòa.",
  "nguon": "Depreitere và cộng sự · Neurocritical Care 2021",
  "link_goc": "https://doi.org/10.1007/s12028-020-01185-x",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 38,
  "link": "tin-tuc/tl022/index.html"
 },
 {
  "id": "tl013",
  "loai": "nghien-cuu",
  "chu_de": "Tự điều hòa và CPPopt",
  "khung": "kinh_dien",
  "hinh": "lassen",
  "tieu_de": "Hiểu nhanh tự điều hòa não: PRx, Mx, ORx, TOx khác nhau thế nào",
  "tom_tat": "Bài tổng quan của nhóm Uppsala tóm lược cơ chế tự điều hòa áp lực não, ưu nhược điểm từng phương pháp đo và vai trò trong từng bệnh lý, từ chấn thương sọ não đến viêm màng não.",
  "tom_nhanh": [
   "PRx (từ ICP) là chỉ số được kiểm chứng nhiều nhất.",
   "Bằng chứng mạnh nhất cho điều trị theo CPPopt là ở chấn thương sọ não.",
   "Các chỉ số không xâm lấn (Mx từ Doppler, TOx từ NIRS) mở rộng khả năng áp dụng."
  ],
  "boi_canh": "Tự điều hòa áp lực não giữ lưu lượng máu não ổn định khi huyết áp thay đổi (đường cong Lassen). Sau tổn thương não cấp, cơ chế này thường bị rối loạn và góp phần gây tổn thương thứ phát.",
  "thiet_ke": "Bài tổng quan tường thuật về sinh lý, phương pháp theo dõi và vai trò lâm sàng của tự điều hòa áp lực não, truy cập mở.",
  "ket_qua": "Phương pháp theo dõi: PRx từ ICP, Mx và Sx từ Doppler xuyên sọ, ORx từ PbtO2, TOx từ NIRS; mỗi phương pháp có ưu nhược điểm riêng về độ xâm lấn, độ liên tục và mức kiểm chứng.\nChấn thương sọ não: rối loạn tự điều hòa dự báo kết cục xấu; nhắm đích CPPopt có thể cải thiện chuyển hóa và kết cục.\nChảy máu dưới nhện: co thắt mạch kèm rối loạn tự điều hòa dẫn tới thiếu máu não muộn; vai trò CPPopt chưa rõ.\nĐột quỵ thiếu máu: quản lý huyết áp theo mức tối ưu giảm chuyển dạng chảy máu và phù não. Moyamoya, chảy máu não, viêm màng não do vi khuẩn: rối loạn tự điều hòa thường gặp và liên quan kết cục xấu.",
  "y_nghia": "Là tài liệu nền nên đọc trước khi đi vào các nghiên cứu về PRx và CPPopt; hữu ích khi khoa cân nhắc xây dựng gói theo dõi đa phương thức (ICP, PbtO2, Doppler, NIRS).",
  "han_che": "Tổng quan tường thuật, không phải tổng quan hệ thống; mức bằng chứng ở nhiều bệnh lý ngoài chấn thương sọ não còn hạn chế.",
  "nguon": "Svedung Wettervik và cộng sự · World Neurosurgery 2022",
  "link_goc": "https://doi.org/10.1016/j.wneu.2021.11.027",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "thu_tu": 39,
  "link": "tin-tuc/tl013/index.html"
 },
 {
  "id": "bd-apm",
  "loai": "san-pham",
  "chu_de": "BD",
  "khung": "san_pham",
  "hinh": "alta",
  "tieu_de": "Mảng hồi sức của Edwards nay mang tên BD Advanced Patient Monitoring",
  "tom_tat": "BD hoàn tất mua lại nhóm sản phẩm Critical Care của Edwards Lifesciences từ tháng 9/2024; các dòng Swan-Ganz, FloTrac, ClearSight, ForeSight và HemoSphere nay thuộc BD Advanced Patient Monitoring.",
  "tom_nhanh": [
   "Thương vụ hoàn tất ngày 3/9/2024; đơn vị đặt tại Irvine, California.",
   "Danh mục gồm catheter động mạch phổi Swan-Ganz, cảm biến ít xâm lấn, băng đo ngón tay không xâm lấn, cảm biến oxy mô và monitor.",
   "HemoSphere Alta (ra mắt 4/2025) là sản phẩm lớn đầu tiên sau thương vụ."
  ],
  "noi_dung": "Ngày 3/9/2024, BD (Becton, Dickinson and Company) thông báo hoàn tất mua lại nhóm sản phẩm Critical Care của Edwards Lifesciences và đổi tên thành BD Advanced Patient Monitoring, trực thuộc mảng BD Medical, đặt tại Irvine, California.\nDanh mục bao gồm catheter động mạch phổi Swan-Ganz, cảm biến ít xâm lấn FloTrac và Acumen IQ, băng đo ngón tay không xâm lấn ClearSight, cảm biến oxy mô ForeSight cùng các monitor HemoSphere. BD cho biết việc kết hợp nền tảng theo dõi với hệ thống truyền dịch của hãng mở ra hướng phát triển theo dõi và điều trị vòng kín trong tương lai.\nTháng 4/2025, BD ra mắt HemoSphere Alta, nền tảng theo dõi huyết động có các thuật toán dự báo, là sản phẩm lớn đầu tiên của BD Advanced Patient Monitoring sau thương vụ.\nVới bác sĩ, tên sản phẩm và công nghệ giữ nguyên; tài liệu mới mang nhãn BD thay cho Edwards.",
  "nguon": "Thông cáo báo chí BD · 3/9/2024",
  "link_goc": "https://news.bd.com/2024-09-03-BD-Completes-Acquisition-of-Critical-Care-from-Edwards-Lifesciences",
  "ngay": "2026-12-11",
  "ai_ho_tro": true,
  "xem_them": [
   [
    "Trang sản phẩm HemoSphere Alta",
    "san-pham/hemosphere-alta/index.html"
   ]
  ],
  "thu_tu": 40,
  "link": "tin-tuc/bd-apm/index.html"
 },
 {
  "id": "sim-alta",
  "loai": "simulation",
  "chu_de": "Huyết động",
  "tieu_de": "Simulator HemoSphere Alta đã mở: HPI, GDT và test đáp ứng dịch",
  "tom_tat": "Bấm trực tiếp lên màn hình như trên máy thật: Trend, Cockpit, Split, HPI, Goal Directed Therapy, Fluid Responsiveness Test, kèm sáu kịch bản giảng dạy.",
  "nguon": "Bác sĩ Hồi sức",
  "link": "simulator/hemosphere/index.html",
  "hinh": "alta",
  "ngay": "2026-11-22",
  "thu_tu": 41
 },
 {
  "id": "sim-neuro",
  "loai": "simulation",
  "chu_de": "Thần kinh",
  "tieu_de": "Simulator NeuroSmart logO: luyện xử trí ICP tăng và CPP dưới CPPopt",
  "tom_tat": "Bảy kịch bản: theo dõi thường quy, ICP tăng theo khung SIBICC, CPP dưới CPPopt, thiếu oxy mô não khi ICP bình thường, sóng plateau, sốt, co thắt mạch sau xuất huyết dưới nhện. Có chế độ tự học kèm câu hỏi.",
  "nguon": "Bác sĩ Hồi sức",
  "link": "simulator/neurosmart/index.html",
  "hinh": "neuro-screen",
  "ngay": "2026-11-22",
  "thu_tu": 42
 }
];
