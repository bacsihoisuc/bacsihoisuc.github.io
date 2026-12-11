# -*- coding: utf-8 -*-
# Thư viện mở rộng (12/2026): mỗi bài tóm tắt từ abstract/toàn văn công khai (PMC, trang tạp chí). Số liệu chép đúng nguồn.
C = []
def bai(id, ten, tac_gia, nguon, nam, chu_de, ket_qua, y_nghia, link, vn=False):
    C.append(dict(id=id, ten=ten, tac_gia=tac_gia, nguon=nguon, nam=nam, chu_de=chu_de, ket_qua=ket_qua, y_nghia=y_nghia, link=link, viet_nam=vn, nhap=False, ai=True))

# ---------- Đợt 1: tự điều hòa, oxy mô não, HPI ----------
bai("zeiler-2020-prx-pbto2", "Oxy mô não và phản ứng mạch não trong chấn thương sọ não: phân tích gánh nặng tổn thương từ CENTER-TBI",
    "Zeiler và cộng sự", "Journal of Neurotrauma", 2020, ["Tự điều hòa và CPPopt", "Oxy mô não"],
    "Phân tích thăm dò 43 bệnh nhân chấn thương sọ não trung bình – nặng có theo dõi ICP và PbtO2. Phần trăm thời gian PRx vượt ngưỡng 0, +0,25 và +0,35 liên quan tử vong 6 tháng (AUC 0,734; 0,747; 0,745). Thời gian ICP > 20 mmHg hay PbtO2 < 20 mmHg không khác giữa các nhóm kết cục.",
    "Các chỉ số phản ứng mạch não (PRx) cho thấy liên quan kết cục nhất quán nhất so với ICP và PbtO2. Cỡ mẫu nhỏ, mang tính thăm dò.",
    "https://doi.org/10.1089/neu.2020.7024")
bai("zeiler-2020-prx-impact", "Thêm PRx vào mô hình IMPACT cải thiện tiên lượng tử vong trong chấn thương sọ não (CENTER-TBI)",
    "Zeiler và cộng sự", "Journal of Neurotrauma", 2020, ["Tự điều hòa và CPPopt"],
    "Thuần tập tiến cứu đa trung tâm 193 bệnh nhân. Thêm phần trăm thời gian PRx > +0,35 vào mô hình IMPACT Core nâng AUC tiên lượng tử vong 6 tháng từ 0,707 lên 0,812; PRx giải thích thêm tới 19,3% biến thiên kết cục tử vong.",
    "PRx giữ liên quan mạnh với tử vong sau khi hiệu chỉnh các đặc điểm lúc nhập viện. Cần kiểm định ngoài.",
    "https://doi.org/10.1089/neu.2019.6808")
bai("adams-2017-temporal", "Diễn biến ICP và PRx theo thời gian trong chấn thương sọ não nặng và liên quan tử vong",
    "Adams và cộng sự", "PLoS Medicine", 2017, ["Áp lực nội sọ", "Tự điều hòa và CPPopt"],
    "601 bệnh nhân chấn thương sọ não nặng tại một trung tâm (2002–2016). ICP trung bình 21,0 so với 15,1 mmHg và PRx 0,16 so với 0,05 ở nhóm tử vong so với nhóm sống (p < 0,001). Mô hình dựa trên PRx 48 giờ đầu đạt AUC 0,86 cho tử vong.",
    "Khác biệt ICP và PRx rõ nhất trong 72 giờ đầu, gợi ý một cửa sổ tiên lượng và điều trị sớm. Một trung tâm, cần kiểm định đa trung tâm.",
    "https://doi.org/10.1371/journal.pmed.1002353")
bai("riemann-2020-lprx", "PRx độ phân giải thấp (LPRx) và CPPopt suy ra từ đó trong chấn thương sọ não (CENTER-TBI)",
    "Riemann và cộng sự", "Critical Care", 2020, ["Tự điều hòa và CPPopt"],
    "224 bệnh nhân. AUC tiên lượng tử vong của PRx 0,70 và LPRx 0,66 (khác biệt không có ý nghĩa). Thêm PRx vào mô hình IMPACT core nâng AUC từ 0,74 lên 0,80; thêm LPRx lên 0,78.",
    "LPRx tính từ giá trị trung bình mỗi phút có thể dùng khi không có dữ liệu sóng độ phân giải cao, nhưng PRx chuẩn phân biệt tốt hơn.",
    "https://doi.org/10.1186/s13054-020-02974-8")
bai("gomez-2022-cahr", "PRx và oxy mô não cho thông tin bổ sung về giới hạn dưới và trên của tự điều hòa (CAHR-TBI)",
    "Gomez và cộng sự", "Intensive Care Medicine Experimental", 2022, ["Oxy mô não", "Tự điều hòa và CPPopt"],
    "77 bệnh nhân, 377.744 phút dữ liệu. PbtO2 theo CPP có dạng ba pha với bình nguyên ứng với PbtO2 25–30 mmHg; bình nguyên ngắn lại khi phản ứng áp lực mạch não bị rối loạn.",
    "PbtO2 phản ánh lưu lượng máu não trong khoảng CPP phụ thuộc tình trạng tự điều hòa; kết hợp PRx và PbtO2 giúp hiểu giới hạn tưới máu của từng bệnh nhân.",
    "https://doi.org/10.1186/s40635-022-00482-3")
bai("ponce-2012-probe", "Vị trí đầu dò quyết định giá trị tiên lượng của PbtO2 trong chấn thương sọ não nặng",
    "Ponce và cộng sự", "Neurosurgery", 2012, ["Oxy mô não"],
    "405 bệnh nhân có theo dõi PbtO2. Đầu dò ở nhu mô bất thường: PbtO2 trung bình 28,8 mmHg ở nhóm kết cục tốt so với 19,5 mmHg ở nhóm xấu (p = 0,01); ở nhu mô trông bình thường không có khác biệt.",
    "Vị trí đặt đầu dò ảnh hưởng giá trị PbtO2 và mối liên quan với kết cục; cần ghi nhận vị trí khi đọc PbtO2. Vị trí không được phân ngẫu nhiên.",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC3954543/")
bai("hirschi-2018-pbto2", "Phân tích PbtO2 tần số cao: ngưỡng điều trị nào gắn với kết cục?",
    "Hirschi và cộng sự", "Journal of Neurosurgery", 2018, ["Oxy mô não"],
    "1.380.841 giá trị PbtO2 từ 190 bệnh nhân chấn thương sọ não. Ngưỡng 19 mmHg phân tách kết cục tốt nhất, nhất là ngày 3–5, và là yếu tố tiên lượng có ý nghĩa duy nhất ngoài tuổi; 19,0% giá trị ngày 1–30 dưới 15 mmHg.",
    "Thiếu oxy mô não thường gặp kéo dài; ngưỡng truyền thống 15–20 mmHg cần được hiệu chỉnh theo dữ liệu. Kết cục đánh giá khi ra viện.",
    "https://doi.org/10.3171/2018.4.JNS172604")
bai("wettervik-2023-pbto2-1", "Theo dõi oxy mô não trong chấn thương sọ não (phần I): PbtO2 phản ánh sinh lý não toàn thể đến đâu?",
    "Svedung Wettervik và cộng sự", "Critical Care", 2023, ["Oxy mô não"],
    "425 bệnh nhân tại Cambridge (2002–2022). PbtO2 < 20 mmHg chiếm trung vị 17% thời gian theo dõi nhưng dưới 5% thời gian đó trùng với ICP > 20, PRx > 0,30, CPP < 60 hay CPP thấp hơn CPPopt > 5 mmHg.",
    "Thiếu oxy mô não thường là biến cố độc lập với các thông số toàn thể, nên chỉ phát hiện được khi đo trực tiếp PbtO2.",
    "https://doi.org/10.1186/s13054-023-04627-y")
bai("bao-2024-hpi", "Hướng dẫn bằng HPI trong mổ ngoài tim: thử nghiệm đa trung tâm một nhánh",
    "Bao và cộng sự", "Perioperative Medicine", 2024, ["Huyết động", "Gây mê"],
    "11 trung tâm, 406 bệnh nhân phân tích hiệu quả. Thời gian MAP < 65 mmHg trung bình 9 ± 13 phút so với 25 ± 41 phút ở nhóm lịch sử (giảm 65%); phân tích trọng số xu hướng: giảm 35% thời gian tụt huyết áp (p < 0,001). Tỷ lệ tổn thương thận cấp không khác biệt có ý nghĩa.",
    "Dùng phần mềm dự báo liên quan giảm đáng kể thời gian tụt huyết áp. So với nhóm chứng lịch sử, có thể có hiệu ứng Hawthorne.",
    "https://doi.org/10.1186/s13741-024-00369-9")
bai("lai-2024-hpi", "HPI dự phòng tụt huyết áp trong gây mê toàn thân: thử nghiệm ngẫu nhiên",
    "Lai và cộng sự", "Perioperative Medicine", 2024, ["Huyết động", "Gây mê"],
    "60 bệnh nhân, chia 1:1. TWA MAP < 65 mmHg trung vị 0,02 so với 0,37 (p < 0,001); thời gian MAP < 65 mmHg 3,05 so với 59,47 phút (p < 0,001); MAP trung vị trong mổ 87,5 so với 77,9 mmHg.",
    "Hướng dẫn bằng HPI giúp phòng tụt huyết áp trong gây mê toàn thân. Một trung tâm, theo dõi 30 ngày.",
    "https://doi.org/10.1186/s13741-024-00414-7")
bai("sribar-2023-hpi", "HPI so với điều trị theo đích thông thường trong phẫu thuật lồng ngực: thử nghiệm ngẫu nhiên",
    "Šribar và cộng sự", "BMC Anesthesiology", 2023, ["Huyết động", "Gây mê"],
    "34 bệnh nhân cắt thực quản hoặc phổi. Số bệnh nhân có tụt huyết áp 7/17 (Acumen IQ) so với 13/17 (FloTrac), p = 0,04; tổng thời gian tụt huyết áp 22 so với 105 phút; TWA trung vị 0,01 so với 0,08 mmHg (p = 0,04).",
    "Tối ưu hóa dựa trên học máy giảm số lần và thời gian tụt huyết áp so với điều trị theo đích từ phân tích sóng mạch. Chưa đủ lực cho kết cục lâm sàng.",
    "https://doi.org/10.1186/s12871-023-02069-1")
bai("felippe-2025-hpi-meta", "Hiệu quả HPI trong mổ ngoài tim: tổng quan hệ thống, phân tích gộp và phân tích tuần tự",
    "Felippe và cộng sự", "Brazilian Journal of Anesthesiology", 2025, ["Huyết động", "Gây mê"],
    "11 thử nghiệm ngẫu nhiên, 789 bệnh nhân. HPI giảm TWA MAP < 65 mmHg (MD −0,23), thời gian MAP < 65 mmHg (MD −16,22 phút) và số cơn tụt huyết áp mỗi bệnh nhân (MD −3,38); không khác biệt về biến cố bất lợi.",
    "Bằng chứng gộp từ thử nghiệm ngẫu nhiên cho thấy HPI giảm thời gian và mức độ tụt huyết áp trong mổ; dị biệt giữa các thử nghiệm cao.",
    "https://doi.org/10.1016/j.bjane.2025.844649")

# ---------- Đợt 2 ----------
bai("alvarado-2024-eadyn", "Giá trị của độ đàn hồi động mạch động (Ea dyn) trong dự báo cai thuốc vận mạch: phân tích gộp",
    "Alvarado-Sánchez và cộng sự", "Annals of Intensive Care", 2024, ["Huyết động"],
    "5 nghiên cứu, 183 bệnh nhân hồi sức (76% sốc nhiễm khuẩn). Ea dyn dự báo tụt huyết áp khi giảm noradrenalin với AUC gộp 0,85, độ nhạy 0,87, độ đặc hiệu 0,76, tỷ số chẩn đoán 19,07; dị biệt thấp (I² = 0%).",
    "Ea dyn (tỷ số PPV/SVV) giúp nhận ra bệnh nhân có thể giảm vận mạch mà không tụt MAP. Số nghiên cứu còn ít.",
    "https://doi.org/10.1186/s13613-024-01345-8")
bai("chaves-2024-fluid", "Đánh giá đáp ứng dịch bằng PPV, SVV, PVI, CVP và biến thiên tĩnh mạch chủ dưới ở bệnh nhân thở máy: phân tích gộp",
    "Chaves và cộng sự", "Critical Care", 2024, ["Huyết động"],
    "69 nghiên cứu, 2.711 bệnh nhân, 3.185 lần test dịch. PPV (40 nghiên cứu): AUC 0,87, ngưỡng trung bình 11,5%; SVV (24 nghiên cứu): AUC 0,87, ngưỡng 12,1%; CVP chỉ đạt AUC 0,77.",
    "Ở bệnh nhân thở máy, các chỉ số động (PPV, SVV) dự báo đáp ứng dịch tốt hơn chỉ số tĩnh như CVP. Các nghiên cứu khá dị biệt.",
    "https://doi.org/10.1186/s13054-024-05078-9")
bai("kranawetter-2024-iht", "CPPopt trong lúc nâng huyết áp chủ động và nhồi máu não muộn sau chảy máu dưới nhện",
    "Kranawetter và cộng sự", "Scientific Reports", 2024, ["Tự điều hòa và CPPopt"],
    "93 bệnh nhân chảy máu dưới nhện (58 có nâng huyết áp chủ động). Thời gian CPP dưới CPPopt khi nâng huyết áp liên quan nhồi máu não muộn (r = 0,39; p = 0,002); CPP lệch xa CPPopt liên quan kết cục xấu ở cả nhóm có (p = 0,04) và không nâng huyết áp (p = 0,0007).",
    "Tính CPPopt có thể giúp định hướng mức nâng huyết áp cho từng bệnh nhân. Hồi cứu, cỡ mẫu nhỏ.",
    "https://doi.org/10.1038/s41598-024-82507-3")
bai("diedler-2014-ich", "CPP tối ưu ở bệnh nhân chảy máu não: loạt ca quan sát",
    "Diedler và cộng sự", "Critical Care", 2014, ["Tự điều hòa và CPPopt"],
    "38 bệnh nhân chảy máu não nặng. Suy giảm phản ứng áp lực (PRx > 0,2) gặp ở 47,4%; PRx trung bình và thời gian PRx > 0,2 tương quan với mRS 3 tháng (r = 0,50 và 0,46). Tính được CPPopt trung vị 57,1% thời gian; tử vong 10% khi CPP trong khoảng CPPopt so với 38,1% khi thấp hơn.",
    "Mất phản ứng áp lực thường gặp sau chảy máu não nặng và liên quan kết cục xấu; đánh giá CPPopt thời gian thực là khả thi. Liên quan giữa CPPopt và kết cục chưa đạt ý nghĩa thống kê.",
    "https://doi.org/10.1186/cc13796")
bai("ridha-2023-ich", "Tưới máu não dưới mức tối ưu liên quan thiếu máu não sau chảy máu não",
    "Ridha và cộng sự", "Neurocritical Care", 2023, ["Tự điều hòa và CPPopt"],
    "13 bệnh nhân, 984 giờ dữ liệu. Nhóm có tổn thương thiếu máu trên MRI khuếch tán dành 49,85% thời gian dưới giới hạn dưới tự điều hòa so với 14,70% ở nhóm không có (OR 5,77); ICP 17,5 so với 10,9 mmHg.",
    "Hạ huyết áp xuống dưới giới hạn dưới tự điều hòa liên quan thiếu máu não sau chảy máu não, gợi ý đích huyết áp cá thể hóa. Cỡ mẫu rất nhỏ, tạo giả thuyết.",
    "https://doi.org/10.1007/s12028-023-01863-6")
bai("wettervik-2021-sah", "Diễn biến ICP, CPP, PRx và CPPopt trong chảy máu dưới nhện nặng và liên quan kết cục",
    "Svedung Wettervik và cộng sự", "Neurocritical Care", 2021, ["Áp lực nội sọ", "Tự điều hòa và CPPopt"],
    "242 bệnh nhân chảy máu dưới nhện có theo dõi ICP 10 ngày đầu. Giai đoạn co thắt muộn: PRx trung bình 0,22 ở nhóm kết cục xấu so với 0,14 ở nhóm tốt (p < 0,001); giai đoạn sớm: thời gian ICP > 20 mmHg 6% so với 3%.",
    "Tránh tăng ICP sớm và giữ CPP đủ cao trong giai đoạn co thắt mạch, khi tự điều hòa rối loạn nhiều nhất, có thể cải thiện kết cục. Hồi cứu.",
    "https://doi.org/10.1007/s12028-020-01162-4")
bai("stendel-2003-neurovent", "Đánh giá lâm sàng đầu đo áp lực nội sọ Neurovent-P",
    "Stendel và cộng sự", "Acta Neurochirurgica", 2003, ["Áp lực nội sọ"],
    "Nghiên cứu tiến cứu 2 trung tâm: 98 bệnh nhân dùng Neurovent-P, nhóm chứng 50 bệnh nhân dùng đầu đo khác. Độ trôi điểm 0 trung bình 0,2 ± 0,41 mmHg (tối đa 3 mmHg) so với 0,4 ± 0,57 mmHg (tối đa 12 mmHg); chảy máu nhu mô liên quan đầu đo 1%; trên MRI chỉ có nhiễu ảnh nhỏ, không tăng nhiệt.",
    "Đầu đo vi chip nhu mô Neurovent-P (RAUMEDIC) an toàn, độ trôi điểm 0 thấp và tương thích MRI có điều kiện.",
    "https://doi.org/10.1007/s00701-002-1052-0")

# ---------- Đợt 3 ----------
bai("poqi-2024", "Đồng thuận quốc tế POQI 2024 về quản lý huyết áp động mạch chu phẫu",
    "Saugel và cộng sự", "British Journal of Anaesthesia", 2024, ["Guideline", "Huyết động", "Gây mê"],
    "Đồng thuận Delphi tại hội nghị POQI lần 11 (London, 2023). Khuyến cáo: giữ MAP trong mổ ≥ 60 mmHg ở bệnh nhân nguy cơ; tăng đích MAP khi áp lực tĩnh mạch hoặc khoang tăng; điều trị tụt huyết áp theo nguyên nhân (giãn mạch, giảm thể tích, nhịp chậm, cung lượng tim thấp). Theo dõi huyết áp động mạch liên tục giảm mức độ và thời gian tụt huyết áp so với đo ngắt quãng (bằng chứng chất lượng cao).",
    "Khung tham chiếu cập nhật cho quản lý huyết áp trong và sau mổ; nhấn mạnh xử trí theo cơ chế thay vì chỉ nâng con số huyết áp.",
    "https://doi.org/10.1016/j.bja.2024.04.046")
bai("wang-2022-clearsight", "Cung lượng tim không xâm lấn ClearSight so với hòa loãng nhiệt động mạch phổi trong mổ tim",
    "Wang và cộng sự", "Perioperative Medicine", 2022, ["Huyết động"],
    "Nghiên cứu đa trung tâm tại Trung Quốc, 95 cặp đo ở trạng thái ổn định. Sai lệch 0,32 L/phút, giới hạn đồng thuận −0,67 đến 1,31 L/phút, sai số phần trăm 25,2%; hệ số tương quan 0,77.",
    "Tác giả kết luận cung lượng tim từ băng đo ngón tay ClearSight tương đương phương pháp hòa loãng nhiệt ở bệnh nhân mổ tim. Chưa đánh giá khả năng theo dõi xu hướng.",
    "https://doi.org/10.1186/s13741-022-00248-1")
bai("frank-2021-clearsight", "Theo dõi huyết áp liên tục không xâm lấn trong khởi mê mổ tim",
    "Frank và cộng sự", "Annals of Cardiac Anaesthesia", 2021, ["Huyết động", "Gây mê"],
    "54 bệnh nhân mổ tim lớn. So với huyết áp động mạch xâm lấn, MAP từ ClearSight có sai lệch −5,47 mmHg, sai số phần trăm khoảng 26%.",
    "ClearSight là lựa chọn tốt để theo dõi huyết động trong giai đoạn khởi mê, trước khi đặt đường động mạch. Độ chính xác giảm khi tưới máu ngoại vi kém, co mạch hay phù ngón tay.",
    "https://doi.org/10.4103/aca.ACA_120_20")
bai("benni-2017-foresight", "Phương pháp kiểm định máy đo oxy mô NIRS cho não và mô ngoại vi",
    "Benni và cộng sự", "Journal of Clinical Monitoring and Computing", 2017, ["Oxy mô não", "Huyết động"],
    "Kiểm định máy FORE-SIGHT ELITE trên người tình nguyện khỏe mạnh trong quy trình gây giảm oxy có kiểm soát. StO2 não so với tham chiếu máu cảnh – động mạch: sai lệch −0,14 ± 3,07% (25 người); StO2 mô ngoại vi: 0,04 ± 4,22% (24 người).",
    "Mô tả cách kiểm định NIRS theo khuyến nghị của FDA và cho thấy độ chính xác của StO2 tuyệt đối từ ForeSight.",
    "https://doi.org/10.1007/s10877-017-0015-1")
bai("rajajee-2017-alf", "Theo dõi ICP xâm lấn theo phác đồ trong suy gan cấp: khả thi, an toàn và tác động lên điều trị",
    "Rajajee và cộng sự", "Critical Care", 2017, ["Áp lực nội sọ"],
    "24 bệnh nhân suy gan cấp được đặt đầu đo ICP theo phác đồ: chảy máu nội sọ 1/24 (4%, không triệu chứng); tăng ICP kéo dài 13/24 (54%); 6/8 người sống được theo dõi 6 tháng có kết cục chức năng tốt.",
    "Theo dõi ICP theo phác đồ ở suy gan cấp khả thi, ít biến chứng nặng và thay đổi đáng kể quyết định điều trị. Cỡ mẫu nhỏ.",
    "https://doi.org/10.1186/s13054-017-1762-6")
bai("kamat-2012-alf-nhi", "Theo dõi ICP xâm lấn hỗ trợ xử trí bệnh não gan nặng ở trẻ suy gan cấp",
    "Kamat và cộng sự", "Pediatric Critical Care Medicine", 2012, ["Áp lực nội sọ"],
    "14 trẻ suy gan cấp có theo dõi ICP: 8 trẻ được ghép gan và đều sống, thần kinh nguyên vẹn; 4 trẻ hồi phục tự nhiên; 1 trẻ chảy máu nội sọ nhỏ 9 mm, không nhiễm khuẩn nội sọ.",
    "Theo dõi ICP ít biến chứng, giúp điều trị phù não và đánh giá thần kinh trước ghép. Loạt ca nhỏ.",
    "https://doi.org/10.1097/PCC.0b013e31820ac08f")
bai("tsitsipanis-2022-nhi", "Tăng áp lực nội sọ và kết cục ở trẻ chấn thương sọ não nặng: kinh nghiệm 15 năm",
    "Tsitsipanis và cộng sự", "Pediatric Reports", 2022, ["Áp lực nội sọ"],
    "118 trẻ chấn thương sọ não nặng tại một khoa hồi sức nhi. Tử vong 23% ở nhóm có tăng ICP so với 2,5% ở nhóm không (p = 0,001); GCS < 5 liên quan nguy cơ tăng ICP (OR 3,8).",
    "Tăng ICP gắn chặt với kết cục xấu ở trẻ; theo dõi ICP giúp định hướng các quyết định điều trị quan trọng. Hồi cứu, một trung tâm.",
    "https://doi.org/10.3390/pediatric14030042")

# ---------- Đợt 4 ----------
bai("frassanito-2021-hpi-cs", "HPI từ sóng huyết áp không xâm lấn (ClearSight) trong phẫu thuật ung thư phụ khoa",
    "Frassanito và cộng sự", "Journal of Clinical Monitoring and Computing", 2021, ["Huyết động", "Gây mê"],
    "31 bệnh nhân, 135 cơn tụt huyết áp. HPI tính từ băng đo ngón tay dự báo tụt huyết áp trước 5 phút: độ nhạy và đặc hiệu 0,86, AUC 0,93; trước 10 phút AUC 0,90; trước 15 phút AUC 0,95.",
    "HPI không xâm lấn dự báo chính xác tụt huyết áp sắp xảy ra, mở rộng khả năng dùng HPI cho bệnh nhân không đặt đường động mạch. Hồi cứu, cỡ mẫu nhỏ.",
    "https://doi.org/10.1007/s10877-021-00763-4")
bai("maheshwari-2020-hpi-cs", "Hiệu năng của HPI với sóng huyết áp không xâm lấn ở bệnh nhân mổ ngoài tim",
    "Maheshwari và cộng sự", "Journal of Clinical Monitoring and Computing", 2020, ["Huyết động", "Gây mê"],
    "Phân tích hậu kiểm 305 bệnh nhân ASA 3–4. AUC dự báo tụt huyết áp 0,93 (5 phút), 0,90 (10 phút), 0,84 (15 phút); HPI 80–89 cảnh báo trung vị 6,0 phút trước khi MAP < 65 mmHg; giá trị dự báo dương 0,83 ở ngưỡng 85.",
    "HPI phát triển trên sóng xâm lấn vẫn dự báo khá tốt khi dùng sóng không xâm lấn. Nghiên cứu do nhà sản xuất tài trợ.",
    "https://doi.org/10.1007/s10877-020-00463-5")
bai("sarhadi-2025-hpi", "HPI: so sánh đầu vào huyết áp xâm lấn và không xâm lấn",
    "Sarhadi và cộng sự", "BMC Anesthesiology", 2025, ["Huyết động", "Gây mê"],
    "36 bệnh nhân, 6.862 cặp giá trị HPI. AUC dự báo tụt huyết áp trước 5 phút 0,883 (xâm lấn) so với 0,860 (không xâm lấn); độ chính xác cảnh báo HPI 86,3%; tương quan Spearman 0,76.",
    "Giá trị và khả năng dự báo của HPI tương đương giữa đầu vào xâm lấn và băng đo ngón tay. Một trung tâm, cỡ mẫu nhỏ.",
    "https://doi.org/10.1186/s12871-025-03086-y")
bai("birg-2021-nhiet-do-nao", "Nhiệt độ não ảnh hưởng ICP và CPP sau chấn thương sọ não (CENTER-TBI)",
    "Birg và cộng sự", "Neurocritical Care", 2021, ["Áp lực nội sọ"],
    "21 bệnh nhân, 2.435 giờ đo đồng thời nhiệt độ não và ICP. Nhiệt độ não > 37,5 °C liên quan ICP cao hơn (p < 0,001); trong 79 đợt tăng nhiệt độ não, ICP trung vị tăng 4,5 mmHg và CPP giảm 7,5 mmHg.",
    "Theo dõi nhiệt độ não giúp nhận ra giai đoạn sốt làm tăng ICP, giảm CPP. Cỡ mẫu nhỏ.",
    "https://doi.org/10.1007/s12028-021-01294-1")
bai("leroux-2014-mmm", "Hội nghị đồng thuận quốc tế về theo dõi đa phương thức trong hồi sức thần kinh (NCS – ESICM)",
    "Le Roux và cộng sự", "Neurocritical Care", 2014, ["Guideline", "Áp lực nội sọ", "Oxy mô não"],
    "Đồng thuận đa chuyên ngành theo GRADE. Khuyến cáo mạnh: theo dõi ICP và CPP như một phần của chăm sóc theo phác đồ ở bệnh nhân có nguy cơ tăng ICP; theo dõi oxy não (PbtO2 hoặc SjvO2) ở bệnh nhân có hoặc có nguy cơ thiếu máu, thiếu oxy não. Ngưỡng PbtO2 < 20 mmHg có thể dùng để bắt đầu điều trị; theo dõi tự điều hòa liên tục tại giường đã khả thi; CPPopt có thể giúp cá thể hóa CPP.",
    "Văn bản nền tảng cho theo dõi đa phương thức; không dùng ICP đơn độc để tiên lượng.",
    "https://doi.org/10.1007/s12028-014-0077-6")
bai("mnm-delphi-2023", "Tiêu chuẩn thực hành theo dõi thần kinh đa phương thức: đồng thuận Delphi",
    "Nhóm đồng thuận quốc tế", "Critical Care Medicine", 2023, ["Guideline", "Oxy mô não", "Áp lực nội sọ"],
    "Đồng thuận Delphi 3 vòng với chuyên gia hồi sức người lớn và trẻ em; 80/164 mệnh đề đạt đồng thuận. Theo dõi đa phương thức hữu ích ở bệnh nhân hôn mê do chấn thương sọ não, chảy máu dưới nhện, chảy máu não; bộ công nghệ tối thiểu gồm ICP, CPP, oxy mô não, EEG liên tục, đo đồng tử định lượng, huyết áp động mạch, EtCO2, hiển thị đồng bộ thời gian.",
    "Tích hợp và đọc dữ liệu đa phương thức cần kỹ năng chuyên biệt và chương trình đào tạo riêng.",
    "https://doi.org/10.1097/CCM.0000000000006016")
bai("prasad-2023-boost2", "Can thiệp điều trị và tự điều hòa não sau chấn thương sọ não nặng: phân tích thứ cấp BOOST-II",
    "Prasad và cộng sự", "Neurocritical Care", 2023, ["Oxy mô não", "Tự điều hòa và CPPopt"],
    "55 bệnh nhân có đồng thời huyết áp động mạch, ICP và PbtO2. Sau can thiệp nâng CPP, PbtO2 trung bình tăng từ 18,4 lên 21,9 mmHg (p = 0,01) và thời gian CPP dưới giới hạn dưới tự điều hòa giảm từ 23% xuống 11%.",
    "Thiếu oxy mô não gắn với CPP dưới giới hạn dưới tự điều hòa; nâng CPP có thể cải thiện tự điều hòa. Phân tích can thiệp chỉ gồm 6 bệnh nhân.",
    "https://doi.org/10.1007/s12028-023-01896-x")

# ---------- Đợt 5: Việt Nam + ORx ----------
bai("tien-2023-icp-bacninh", "Đánh giá kết quả đo áp lực nội sọ qua nhu mô não ở bệnh nhân chấn thương sọ não nặng tại Bệnh viện Đa khoa tỉnh Bắc Ninh",
    "Trần Công Tiến, Lưu Quang Thùy", "Tạp chí Y học Việt Nam, tập 532, số 2", 2023, ["Áp lực nội sọ"],
    "41 bệnh nhân chấn thương sọ não nặng; đo ICP thành công 100%, 1 trường hợp máu tụ dưới màng cứng. Ra viện 35 sống, 6 tử vong (4 ca do không kiểm soát được áp lực nội sọ). Tử vong khác biệt có ý nghĩa giữa nhóm ICP > 20 mmHg và ≤ 20 mmHg (p = 0,035).",
    "Đo ICP qua nhu mô não là kỹ thuật đơn giản, an toàn, ít biến chứng và hiệu quả trong theo dõi, điều trị tại bệnh viện tuyến tỉnh.",
    "https://nsti.vista.gov.vn/publication/view/danh-gia-ket-qua-do-ap-luc-noi-so-qua-nhu-mo-nao-o-benh-nhan-chan-thuong-so-nao-nang-tai-benh-vien-da-khoa-tinh-bac-ninh-377404.html", vn=True)
bai("tuan-pbto2-bachmai", "Giá trị tiên lượng tử vong của PbtO2 trên bệnh nhân hồi sức thần kinh tại Trung tâm Cấp cứu A9, Bệnh viện Bạch Mai",
    "Nguyễn Anh Tuấn, Trần Nhật Tuân", "Tạp chí Y học Việt Nam", 2026, ["Oxy mô não"],
    "Ở nhóm tử vong, PbtO2 tương quan chặt với áp lực tưới máu não (r = 0,806; p = 0,009) và nghịch với áp lực trong sọ (r = −0,782; p = 0,013); PbtO2 cao và ICP thấp ở nhóm sống khác biệt có ý nghĩa so với nhóm tử vong.",
    "Theo dõi áp lực oxy nhu mô não có giá trị tiên lượng và hướng dẫn điều trị ở bệnh nhân hồi sức thần kinh do đột quỵ não cấp.",
    "https://vnras.com/?p=47985", vn=True)
bai("viet-2020-flotrac-175", "Khảo sát chỉ số huyết động bằng FloTrac ở bệnh nhân sốc nhiễm khuẩn tại Bệnh viện Quân y 175",
    "Trần Quốc Việt và cộng sự", "Tạp chí Y Dược Thực hành 175, số 21", 2020, ["Huyết động"],
    "31 bệnh nhân sốc nhiễm khuẩn. Tại thời điểm đầu: SVV 14,42 ± 7,36% (61,3% tăng, gợi ý thiếu dịch), SV giảm ở 61,3%, SVR giảm ở 48,4%; SV và CO cải thiện có ý nghĩa ở giờ thứ 6, 12, 24.",
    "Theo dõi huyết động bằng phân tích sóng huyết áp (FloTrac) có ý nghĩa trong chẩn đoán thiếu dịch, hướng dẫn bù dịch và điều chỉnh vận mạch.",
    "https://tapchi.benhvien175.vn/yduocthuchanh175/article/download/167/150/247", vn=True)
bai("ngan-2024-nirs-viet-duc", "Thay đổi bão hòa oxy vùng của não bằng NIRS và yếu tố liên quan tụt bão hòa trong phẫu thuật tim mạch",
    "Nguyễn Thị Thúy Ngân và cộng sự", "Tạp chí Y học Cộng đồng, tập 65, số đặc biệt 9", 2024, ["Oxy mô não", "Gây mê"],
    "66 bệnh nhân mổ tim có chạy tuần hoàn ngoài cơ thể tại Bệnh viện Hữu nghị Việt Đức. rSO2 nền 65,32 ± 5,35%, thấp nhất khi chạy máy (58,88 ± 4,60%). Yếu tố liên quan tụt rSO2: tuổi ≥ 65, đái tháo đường, MAP < 50 mmHg và Hb < 7,5 g/dL khi chạy máy.",
    "Theo dõi NIRS giúp nhận ra tụt bão hòa oxy não trong mổ tim và các yếu tố có thể điều chỉnh (huyết áp, hemoglobin).",
    "https://nsti.vista.gov.vn/publication/download/hE/qFbGTyqbGTyqnsX.html", vn=True)
bai("tien-2024-picco-bacninh", "Kiểm soát huyết động cho bệnh nhân sốc đa chấn thương theo hướng dẫn PiCCO tại Bệnh viện Đa khoa tỉnh Bắc Ninh",
    "Trần Công Tiến và cộng sự", "Tạp chí Y học Cộng đồng, tập 65, số đặc biệt 9", 2024, ["Huyết động"],
    "30 bệnh nhân sốc đa chấn thương. Lúc đặt catheter: GEDI 547,5 ± 163,2 mL/m², CI 3,56 ± 0,97; GEDI và CI tăng có ý nghĩa ở các thời điểm sau; ELWI luôn dưới 10 mL/kg.",
    "Huyết động không ổn định trong 6 giờ đầu và dần ổn định khi điều chỉnh theo thông số thăm dò huyết động.",
    "https://doi.org/10.52163/yhc.v65iCD9.1548", vn=True)
bai("wettervik-2025-orx", "Nhìn lại ORx trong chấn thương sọ não: giá trị bổ sung của theo dõi tự điều hòa khu trú và toàn thể",
    "Svedung Wettervik và cộng sự", "Critical Care", 2025, ["Tự điều hòa và CPPopt", "Oxy mô não"],
    "425 bệnh nhân (239 có kết cục 6 tháng). ORx tăng khi ICP cao và khi CPP dưới khoảng 60–70 mmHg hoặc dưới CPPopt; ORx > +0,50 kéo dài gắn với kết cục xấu; ORx liên quan độc lập với tử vong (OR 11,3).",
    "ORx nhạy với giới hạn dưới của tự điều hòa và bổ sung cho PRx; PRx và ORx cùng cao báo hiệu kết cục xấu hơn.",
    "https://doi.org/10.1186/s13054-025-05261-6")
bai("wettervik-2024-prx-range", "Khoảng PRx tối ưu khác nhau giữa chảy máu dưới nhện và chấn thương sọ não",
    "Svedung Wettervik và cộng sự", "Journal of Clinical Monitoring and Computing", 2024, ["Tự điều hòa và CPPopt"],
    "487 bệnh nhân chảy máu dưới nhện và 413 chấn thương sọ não. Ở chảy máu dưới nhện, thời gian PRx từ 0 đến +0,25 liên quan kết cục tốt (OR 1,09), PRx cực trị cả hai phía đều bất lợi; ở chấn thương sọ não chỉ PRx +0,75 đến +1,0 liên quan kết cục xấu (OR 0,91).",
    "Cách đọc PRx nên tính đến bệnh lý nền; gợi ý cơ chế rối loạn tự điều hòa khác nhau giữa hai bệnh.",
    "https://doi.org/10.1007/s10877-024-01168-9")
bai("kastenholz-2023-orx", "ORx phản ánh rối loạn điều hòa tưới máu khu trú sau chảy máu dưới nhện",
    "Kastenholz và cộng sự", "Critical Care", 2023, ["Oxy mô não", "Tự điều hòa và CPPopt"],
    "76 bệnh nhân chảy máu dưới nhện. Ở nhóm thiếu máu não muộn có đầu dò nằm trong vùng giảm tưới máu, ORx trung bình 0,28 so với 0,18 khi đầu dò ở vùng khác (p < 0,05); PRx không khác biệt; PRx và ORx không tương quan (r = −0,01).",
    "PRx và ORx không thay thế nhau; ORx có thể là dấu hiệu hỗ trợ phát hiện rối loạn tưới máu khu trú trước thiếu máu não muộn.",
    "https://doi.org/10.1186/s13054-023-04452-3")
bai("kouz-2023-hyprotect", "Tụt huyết áp trong mổ khi dùng phần mềm HPI: sổ đăng ký đa trung tâm châu Âu EU HYPROTECT",
    "Kouz và cộng sự", "BJA Open", 2023, ["Huyết động", "Gây mê"],
    "702 bệnh nhân mổ lớn ngoài tim tại 12 trung tâm, 5 nước châu Âu. TWA MAP < 65 mmHg trung vị 0,03 mmHg; 285 bệnh nhân (41%) không có cơn MAP < 65 mmHg nào ≥ 1 phút; thời gian dưới 65 mmHg trung vị 2 phút.",
    "Dùng HPI trong thực hành thường quy đi kèm mức tụt huyết áp rất thấp. Là sổ đăng ký quan sát, không có nhóm chứng song song.",
    "https://doi.org/10.1016/j.bjao.2023.100140")

# ---------- Đợt 6: tụt huyết áp, điều trị theo đích, NIRS ----------
bai("gregory-2020-ioh", "Tụt huyết áp trong mổ liên quan biến cố tim mạch – mạch não sau mổ ngoài tim",
    "Gregory và cộng sự", "Anesthesia & Analgesia", 2020, ["Huyết động", "Gây mê"],
    "Thuần tập hồi cứu đa trung tâm 368.222 ca mổ ngoài tim. Mỗi 5 mmHg MAP giảm sâu hơn dưới 65 mmHg làm tăng 17% nguy cơ biến cố tim mạch – mạch não 30 ngày (OR 1,17); dưới 55 mmHg tăng 26% (OR 1,26).",
    "Tụt huyết áp trong mổ gắn với biến cố nặng theo kiểu phụ thuộc liều ở mọi nhóm tuổi; cơ sở để chủ động phòng tụt huyết áp.",
    "https://doi.org/10.1213/ANE.0000000000005250")
bai("mathis-2020-aki", "Nguy cơ trước mổ và liên quan giữa tụt huyết áp với tổn thương thận cấp sau mổ",
    "Mathis và cộng sự", "Anesthesiology", 2020, ["Huyết động", "Gây mê"],
    "138.021 ca mổ ngoài tim tại 8 bệnh viện; tổn thương thận cấp 9,0%. Ở nhóm nguy cơ cao nhất, MAP 55–59 mmHg liên quan tổn thương thận (OR 1,34); ở nhóm nguy cơ trung bình, MAP < 50 mmHg liên quan mạnh (OR 2,62).",
    "Tụt huyết áp tuyệt đối là yếu tố nguy cơ độc lập của tổn thương thận cấp, nhất là ở bệnh nhân nguy cơ cao; phân tầng nguy cơ giúp chọn bệnh nhân cần theo dõi chặt.",
    "https://doi.org/10.1097/ALN.0000000000003063")
bai("jessen-2022-gdht", "Điều trị huyết động theo đích trong gây mê toàn thân mổ ngoài tim: phân tích gộp 76 thử nghiệm",
    "Jessen và cộng sự", "British Journal of Anaesthesia", 2022, ["Huyết động", "Gây mê"],
    "76 thử nghiệm ngẫu nhiên, 9.081 bệnh nhân. Điều trị theo đích giảm viêm phổi (OR 0,69), nhiễm khuẩn vết mổ (OR 0,54), rò miệng nối (OR 0,61) với mức chắc chắn trung bình; thời gian nằm viện giảm 0,72 ngày; tử vong OR 0,84 (chưa có ý nghĩa).",
    "Điều trị huyết động theo đích có thể giảm biến chứng và thời gian nằm viện; hiệu quả lớn hơn ở mổ bụng, mổ nguy cơ rất cao và khi dùng chỉ số biến thiên theo hô hấp.",
    "https://doi.org/10.1016/j.bja.2021.10.046")
bai("deng-2018-gdft", "Điều trị dịch theo đích dựa trên chỉ số động: cần kết hợp đích cung lượng tim",
    "Deng và cộng sự", "Critical Care", 2018, ["Huyết động", "Gây mê"],
    "37 thử nghiệm ngẫu nhiên, 2.910 bệnh nhân phẫu thuật. Khi kết hợp chỉ số động với đích cung lượng tim/chỉ số tim: tử vong ngắn hạn OR 0,45, biến chứng chung OR 0,41, viêm phổi OR 0,4, nhồi máu cơ tim OR 0,35; dùng chỉ số động đơn thuần không cải thiện kết cục.",
    "Tối ưu hóa đáp ứng dịch cần đi kèm đích lưu lượng (CO/CI) để cải thiện tưới máu mô và kết cục.",
    "https://doi.org/10.1186/s13054-018-2251-2")
bai("dushianthan-2020-gdht-phoi", "Điều trị huyết động theo đích và biến chứng phổi sau mổ: phân tích gộp",
    "Dushianthan và cộng sự", "Perioperative Medicine", 2020, ["Huyết động", "Gây mê"],
    "66 thử nghiệm, 9.548 người. Điều trị theo đích giảm tổng biến chứng phổi (OR 0,74), viêm phổi (OR 0,72) và phù phổi (OR 0,47); lợi ích thấy khi phối hợp dịch với thuốc tăng co bóp/vận mạch (OR 0,62), không thấy khi chỉ dùng dịch.",
    "Ủng hộ điều trị theo đích có dùng thuốc vận mạch, tăng co bóp dựa trên thông số lưu lượng; chất lượng bằng chứng trung bình.",
    "https://doi.org/10.1186/s13741-020-00161-5")
bai("cecconi-2013-gdt", "Điều trị theo đích ở bệnh nhân phẫu thuật: hiệu quả theo nhóm nguy cơ",
    "Cecconi và cộng sự", "Critical Care", 2013, ["Huyết động", "Gây mê"],
    "32 thử nghiệm ngẫu nhiên, 2.808 bệnh nhân mổ nguy cơ cao ngoài tim. Điều trị theo đích giảm biến chứng (OR 0,45) ở mọi nhóm nguy cơ và giảm tử vong (OR 0,52), rõ nhất ở nhóm nguy cơ cực cao (OR 0,20).",
    "Bệnh nhân nguy cơ tử vong cao nhất hưởng lợi nhiều nhất từ tối ưu huyết động theo đích.",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC3679445/")
bai("tian-2022-nirs-tim", "Theo dõi oxy não trong mổ tim và mê sảng, suy giảm nhận thức sau mổ: phân tích gộp cập nhật",
    "Tian và cộng sự", "Frontiers in Cardiovascular Medicine", 2022, ["Oxy mô não", "Gây mê"],
    "12 thử nghiệm ngẫu nhiên, 1.868 bệnh nhân mổ tim. Can thiệp theo oxy não giảm mê sảng sau mổ (OR 0,28) và suy giảm nhận thức (OR 0,38), rút ngắn nằm ICU 0,22 ngày; tụt bão hòa oxy não liên quan mê sảng (OR 2,02).",
    "Theo dõi NIRS kèm phác đồ can thiệp có thể giảm biến chứng thần kinh sau mổ tim; tác giả coi là bằng chứng tạo giả thuyết.",
    "https://doi.org/10.3389/fcvm.2021.814313")
bai("robba-2023-synapse-til", "Điều trị tăng áp lực nội sọ ở bệnh nhân tổn thương não cấp: mức độ, thời điểm và kết cục (SYNAPSE-ICU)",
    "Robba và cộng sự", "Intensive Care Medicine", 2023, ["Áp lực nội sọ"],
    "2.320 bệnh nhân tổn thương não cấp. Tuần đầu: 16,5% không/điều trị cơ bản, 70,8% mức nhẹ – trung bình, 12,7% mức tích cực nhất. So với điều trị tích cực, nhóm không/điều trị cơ bản có tử vong 6 tháng cao hơn (HR 1,61).",
    "Điều trị hạ ICP rất phổ biến và khác nhau giữa các trung tâm, chưa theo đúng tiếp cận bậc thang của hướng dẫn; ở bệnh nhân nặng, điều trị tích cực gắn với tử vong thấp hơn.",
    "https://doi.org/10.1007/s00134-022-06937-1")

# ---------- Đợt 7: ICP không dây (telemetric), SAH, nhồi máu ác tính ----------
bai("baggiani-2023-synapse-sah", "Theo dõi ICP trong xuất huyết dưới nhện do vỡ phình: thực hành, điều trị và kết cục (SYNAPSE-ICU)",
    "Baggiani và cộng sự", "Neurocritical Care", 2023, ["Áp lực nội sọ"],
    "Phân tích dưới nhóm định trước của SYNAPSE-ICU: 423 bệnh nhân từ 92 trung tâm, 32 quốc gia. 69,7% được đặt ICP, tỷ lệ dao động 4,7–79,9% giữa các nước. Ở bệnh nhân nặng, theo dõi ICP liên quan giảm kết cục thần kinh xấu 6 tháng (OR 0,14; KTC 95% 0,02–0,53) và giảm tử vong 6 tháng (HR 0,25; KTC 95% 0,13–0,49).",
    "Ở xuất huyết dưới nhện nặng, theo dõi ICP gắn với kết cục tốt hơn và điều trị tích cực hơn. Nghiên cứu quan sát nên chỉ cho thấy liên quan, chưa chứng minh nhân quả.",
    "https://doi.org/10.1007/s12028-022-01651-8")
bai("alhamdan-2025-mca", "Áp lực nội sọ, tự điều hòa và tưới máu não sau mở sọ giải ép ở nhồi máu não ác tính động mạch não giữa",
    "Alhamdan và cộng sự", "Acta Neurochirurgica", 2025, ["Áp lực nội sọ", "Tự điều hòa và CPPopt"],
    "Thuần tập hồi cứu 70 bệnh nhân có theo dõi ICP ≥ 12 giờ. ICP trên khoảng 15 mmHg và CPP dưới khoảng 80 mmHg liên quan kết cục xấu; PRx > 0 liên quan kết cục xấu dần, PRx > 0,5 luôn bất lợi. CPPopt tính được trong 54% thời gian theo dõi; di lệch đường giữa lớn sau mổ tương quan ICP (r = 0,28) và PRx (r = 0,29).",
    "Theo dõi ICP và PRx sau mở sọ giải ép mang thông tin tiên lượng, ngưỡng đặc thù bệnh có thể thấp hơn ngưỡng chuẩn. Mức tương quan yếu, một trung tâm, cần nghiên cứu đa trung tâm.",
    "https://doi.org/10.1007/s00701-025-06537-0")
bai("pennacchietti-2020-tel", "Kinh nghiệm một trung tâm với đo ICP không dây ở bệnh nhân rối loạn lưu thông dịch não tủy",
    "Pennacchietti và cộng sự", "Acta Neurochirurgica", 2020, ["Áp lực nội sọ"],
    "21 bệnh nhân nhi và người trẻ tại Charité Berlin (2010–2018): 8 dùng Neurovent-P-tel, 13 dùng Sensor Reservoir. Điều chỉnh van dựa trên đo ICP không dây cải thiện triệu chứng ở 6 bệnh nhân mỗi nhóm; ở 6 bệnh nhân chưa đặt shunt, kết quả đo hỗ trợ chỉ định shunt ở 4. Sống không mổ lại shunt 68,3% sau 77,9 tháng.",
    "Đo ICP không dây hữu ích trong quản lý não úng thủy phức tạp có shunt và hỗ trợ chẩn đoán chỉ định shunt. Loạt ca hồi cứu, cỡ mẫu nhỏ; ghi nhận một ca nhiễm khuẩn mỗi nhóm.",
    "https://doi.org/10.1007/s00701-020-04421-7")
bai("velazquez-2021-iih", "Theo dõi ICP không dây dài hạn trong chẩn đoán và tối ưu điều trị tăng áp lực nội sọ vô căn",
    "Velazquez Sanchez và cộng sự", "BMC Neurology", 2021, ["Áp lực nội sọ"],
    "Thuần tập hồi cứu 20 bệnh nhân nghi tăng áp lực nội sọ vô căn (2014–2020), xác định chẩn đoán ở 18. Tổng 48 lần chỉnh van sau mổ; số lần khám ngoại trú trung bình 3,16 ở nhóm theo dõi từ xa so với 4,37 ở nhóm theo dõi tại nhà; thời gian lưu cảm biến trung vị 129,5 ngày. Không có biến chứng lớn.",
    "Theo dõi ICP dài hạn giúp cài đặt van shunt hợp lý ở ca phức tạp và giảm số lần tái khám. Cỡ mẫu nhỏ, cần thêm nghiên cứu.",
    "https://doi.org/10.1186/s12883-021-02349-8")
bai("yangi-2025-tel-review", "Theo dõi ICP không dây ở bệnh nhân não úng thủy: tổng quan hệ thống",
    "Yangi và cộng sự", "Frontiers in Pediatrics", 2025, ["Áp lực nội sọ"],
    "Tổng quan theo PRISMA, 52 nghiên cứu đưa vào. Neurovent-P-tel (RAUMEDIC) là thiết bị được nghiên cứu nhiều nhất. Thời gian hoạt động trung bình khoảng 338 ngày (Pedersen 2024) và trung vị 556 ngày (Norager 2018); một nghiên cứu ghi nhận 0,27 lần mổ lại shunt mỗi bệnh nhân ở nhóm có cảm biến so với 0,71 ở nhóm chứng.",
    "Theo dõi ICP không dây là công cụ liên tục, giúp giảm nhập viện và thủ thuật xâm lấn trong quản lý não úng thủy. Chi phí ban đầu và trôi số cảm biến là các thách thức.",
    "https://doi.org/10.3389/fped.2025.1632216")

# ---------- Đợt 8: PbtO2 (thử nghiệm, phân tích gộp), nhi khoa, huyết áp liên tục ----------
bai("okonkwo-2017-boost2", "BOOST-II: theo dõi và điều trị theo oxy mô não trong chấn thương sọ não nặng (thử nghiệm ngẫu nhiên pha II)",
    "Okonkwo và cộng sự", "Critical Care Medicine", 2017, ["Oxy mô não"],
    "10 ICU tại Mỹ, 119 bệnh nhân: 62 điều trị theo ICP đơn thuần, 57 theo ICP + PbtO2. Tỷ lệ thời gian PbtO2 < 20 mmHg giảm từ 0,44 xuống 0,15 (p < 0,0001); gánh nặng thiếu oxy mô não giảm 77%. Tử vong 6 tháng 34% so với 25%, tỷ lệ GOS-E thuận lợi cao hơn 11 điểm phần trăm (chưa có ý nghĩa thống kê). Không có xuất huyết hay nhiễm khuẩn liên quan đầu dò.",
    "Điều trị theo PbtO2 an toàn, khả thi và giảm rõ thiếu oxy mô não; xu hướng kết cục tốt hơn là cơ sở cho thử nghiệm pha III. Nghiên cứu không đủ cỡ mẫu để đánh giá hiệu quả lâm sàng.",
    "https://doi.org/10.1097/CCM.0000000000002619")
bai("shen-2024-pbto2-meta", "Theo dõi PbtO2 và tiên lượng bệnh nhân chấn thương sọ não: phân tích gộp",
    "Shen và cộng sự", "Neurosurgical Review", 2024, ["Oxy mô não"],
    "11 nghiên cứu (9 thuần tập, 2 thử nghiệm ngẫu nhiên), 37.492 bệnh nhân. Theo dõi PbtO2 liên quan giảm tử vong (OR 0,73; KTC 95% 0,56–0,96) và giảm ICP trung bình ngày 1,93 mmHg; CPP không khác biệt có ý nghĩa; thời gian nằm viện dài hơn 2,03 ngày.",
    "Bổ sung PbtO2 vào theo dõi ICP/CPP gắn với giảm tử vong ở chấn thương sọ não nặng. Phần lớn là nghiên cứu hồi cứu, cần thử nghiệm chất lượng cao.",
    "https://doi.org/10.1007/s10143-024-02439-4")
bai("santana-2024-pbto2-meta", "PbtO2 kết hợp ICP so với ICP đơn thuần trong chấn thương sọ não: phân tích gộp cập nhật",
    "Santana và cộng sự", "Neurological Sciences", 2024, ["Oxy mô não"],
    "16 nghiên cứu, 37.820 bệnh nhân (2.222 có thêm PbtO2). Ở thời điểm 6 tháng: giảm tử vong (OR 0,57; KTC 95% 0,37–0,89), tăng kết cục thuận lợi (OR 2,28; KTC 95% 1,66–3,14), giảm kết cục xấu (OR 0,51). Tử vong trong viện không khác biệt có ý nghĩa; thời gian nằm viện dài hơn 2,35 ngày.",
    "Thêm PbtO2 vào theo dõi ICP gắn với giảm tử vong và phục hồi chức năng tốt hơn ở 6 tháng.",
    "https://doi.org/10.1007/s10072-024-07392-0")
bai("bogossian-2022-pbto2-meta", "Ảnh hưởng của điều trị theo oxy mô não xâm lấn lên kết cục chấn thương sọ não: tổng quan hệ thống và phân tích gộp",
    "Gouvêa Bogossian và cộng sự", "Neurocritical Care", 2022, ["Oxy mô não"],
    "15 nghiên cứu (4 thử nghiệm ngẫu nhiên), 37.245 bệnh nhân, 2.184 được điều trị theo PbtO2. So với điều trị theo ICP, điều trị theo PbtO2 + ICP liên quan kết cục thần kinh thuận lợi (OR 2,21; KTC 95% 1,72–2,84) và sống sót khi ra viện (OR 1,15; KTC 95% 1,04–1,28); sống sót 6 tháng chưa khác biệt có ý nghĩa.",
    "Điều trị theo PbtO2 có thể cải thiện kết cục thần kinh và sống sót trong viện. Chất lượng bằng chứng thấp – trung bình; đang chờ các thử nghiệm pha III.",
    "https://doi.org/10.1007/s12028-022-01613-0")
bai("norager-2018-ptel", "Thời gian hoạt động và trôi số của cảm biến ICP không dây Neurovent-P-tel",
    "Norager và cộng sự", "Acta Neurochirurgica", 2018, ["Áp lực nội sọ"],
    "119 cảm biến cấy ghép (2011–2017). Tháo bỏ do tổn thương da 4,2%, nhiễm khuẩn vết mổ 2,5%, dị ứng ethylene oxide 1,7%; không có biến chứng khác. Thời gian sử dụng lâm sàng trung vị 208 ngày, thời gian hoạt động kỹ thuật trung vị 556 ngày; trôi số đường nền của cảm biến đã tháo trung vị 2,5 mmHg.",
    "Cảm biến ICP không dây cho số đo tin cậy trong đa số trường hợp và dùng được dài hạn; cần cân nhắc trôi số khi đọc giá trị tuyệt đối sau thời gian dài.",
    "https://doi.org/10.1007/s00701-018-3691-9")
bai("wettervik-2023-nhi-insult", "ICP, PRx, CPP và ΔCPPopt ở chấn thương sọ não trẻ em: tác động kết hợp của cường độ và thời gian tổn thương",
    "Svedung Wettervik và cộng sự", "Child's Nervous System", 2023, ["Áp lực nội sọ", "Tự điều hòa và CPPopt", "Nhi khoa"],
    "61 trẻ chấn thương sọ não nặng tại Uppsala (2007–2018). ICP > 25 mmHg chỉ vài phút, hoặc 20–25 mmHg kéo dài khoảng 20 phút, liên quan kết cục xấu; PRx > 0,25 ngắn hạn liên quan kết cục xấu; ΔCPPopt dưới −10 mmHg là điểm chuyển rõ sang kết cục xấu. 85% kết cục thuận lợi; CPPopt tính được trong 53% thời gian.",
    "Ở trẻ em cần tránh ICP cao và CPP thấp kéo dài; PRx và CPPopt gợi ý vai trò của điều trị theo tự điều hòa. Phân tích mô tả, một trung tâm.",
    "https://doi.org/10.1007/s00381-023-05982-5")
bai("velle-2024-nhi-cmd", "Tình trạng tự điều hòa áp lực não, mức CPP và chuyển hóa não ở chấn thương sọ não trẻ em",
    "Velle và cộng sự", "Acta Neurochirurgica", 2024, ["Tự điều hòa và CPPopt", "Nhi khoa"],
    "21 trẻ có theo dõi ICP và vi thẩm phân não. PRx ≥ 0,1 liên quan lactate cao hơn (4,57 so với 4,00 mM) và tỷ lệ lactate/pyruvate cao hơn (28,33 so với 26,54), p < 0,001; CPP cao hơn CPPopt trên 10 mmHg cũng liên quan lactate và LPR cao hơn.",
    "Rối loạn tự điều hòa và CPP vượt giới hạn trên tự điều hòa gắn với rối loạn chuyển hóa não; điều trị theo CPPopt là hướng hứa hẹn. Cỡ mẫu nhỏ, chưa phân tích đa biến.",
    "https://doi.org/10.1007/s00701-024-06085-z")
bai("wettervik-2025-starship", "Tổn thương tự điều hòa ở chấn thương sọ não trẻ em trung bình – nặng: phân tích thứ cấp nghiên cứu đa trung tâm STARSHIP",
    "Svedung Wettervik và cộng sự", "Critical Care", 2025, ["Tự điều hòa và CPPopt", "Nhi khoa"],
    "98 trẻ 1–16 tuổi tại 10 PICU Vương quốc Anh (2018–2023). Trung vị ICP 14 mmHg, PRx −0,16, CPP 65 mmHg. PRx > 0 kéo dài và ΔCPPopt dưới −20 mmHg kéo dài liên quan kết cục xấu 12 tháng; PRx > +0,50 luôn bất lợi, nhất là khi kèm ICP > 20 mmHg hoặc CPP < 60 mmHg.",
    "Rối loạn tự điều hòa và lệch khỏi CPPopt gắn với kết cục xấu ở trẻ em; PRx có thể giúp cá thể hóa đích CPP. Phân tích thăm dò, cần thử nghiệm tiến cứu.",
    "https://doi.org/10.1186/s13054-025-05568-4")
bai("monnet-2016-fluid", "Dự đoán đáp ứng bù dịch: cập nhật",
    "Monnet và cộng sự", "Annals of Intensive Care", 2016, ["Huyết động"],
    "Tổng quan: nâng chân thụ động có độ nhạy gộp 85% và độ đặc hiệu 91% (21 nghiên cứu, khoảng 1.000 bệnh nhân) với ngưỡng tăng cung lượng tim ≥ 10%, cần đo trực tiếp cung lượng tim. Biến thiên áp lực mạch: độ nhạy 88%, độ đặc hiệu 89%, ngưỡng khoảng 12%. Nghiệm pháp tắc cuối thì thở ra 15 giây: tăng cung lượng tim > 5%.",
    "Áp lực tĩnh mạch trung tâm không dự đoán tốt đáp ứng dịch; các nghiệm pháp động bổ sung cho nhau và cần thiết bị đo cung lượng tim chính xác. Quyết định bù dịch còn phải cân nhắc nguy cơ quá tải dịch.",
    "https://doi.org/10.1186/s13613-016-0216-7")
bai("maheshwari-2018-clearsight", "Thử nghiệm ngẫu nhiên theo dõi huyết áp liên tục không xâm lấn trong mổ ngoài tim",
    "Maheshwari và cộng sự", "Anesthesia & Analgesia", 2018, ["Huyết động", "Gây mê"],
    "316 bệnh nhân ASA III–IV mổ nguy cơ trung bình – cao, đều đặt ClearSight; một nửa được xem số đo liên tục. TWA MAP < 65 mmHg 0,05 so với 0,11 mmHg (p = 0,039); thời gian MAP < 65 mmHg trung vị khoảng 2 so với 4 phút.",
    "Theo dõi huyết áp liên tục không xâm lấn giảm gần một nửa lượng tụt huyết áp trong mổ. Chưa thiết kế để đánh giá kết cục sau mổ; nghiên cứu được Edwards tài trợ.",
    "https://doi.org/10.1213/ANE.0000000000003482")
bai("frassanito-2023-hpi-gyn", "Điều trị theo đích có HPI và lượng tụt huyết áp trong mổ ung thư phụ khoa lớn: thử nghiệm ngẫu nhiên",
    "Frassanito và cộng sự", "Journal of Clinical Monitoring and Computing", 2023, ["Huyết động", "Gây mê"],
    "60 bệnh nhân (30 HPI, 30 điều trị theo đích chuẩn). TWA MAP < 65 mmHg 0,14 so với 0,77 mmHg (p < 0,001); thời gian tụt huyết áp trung vị 7 so với 35 phút (2,7% so với 13,7% thời gian theo dõi); 20 phút đầu sau khởi mê TWA 0,53 so với 2,15 mmHg.",
    "Kết hợp HPI với phác đồ điều trị theo đích giảm tụt huyết áp, kể cả giai đoạn khởi mê. Nhóm HPI có nhiều đợt tăng huyết áp > 110 mmHg hơn; chưa đủ cỡ mẫu cho kết cục lâm sàng.",
    "https://doi.org/10.1007/s10877-023-01017-1")

# ---------- Đợt 9: GDT với FloTrac, SAH/ICH, catheter động mạch phổi ----------
bai("mayer-2010-flotrac-gdt", "Điều trị theo đích trong mổ dựa trên phân tích sóng huyết áp tự hiệu chuẩn giảm thời gian nằm viện ở bệnh nhân nguy cơ cao",
    "Mayer và cộng sự", "Critical Care", 2010, ["Huyết động", "Gây mê"],
    "Thử nghiệm ngẫu nhiên 60 bệnh nhân nguy cơ cao mổ bụng lớn, nhóm can thiệp theo chỉ số tim đo bằng FloTrac/Vigileo. Thời gian nằm viện trung vị 15 so với 19 ngày (p = 0,006); số bệnh nhân có biến chứng 20% so với 50% (p = 0,03); tổng số biến chứng 17 so với 49 (p = 0,001). Thời gian nằm ICU không khác biệt.",
    "Phác đồ tối ưu chỉ số tim bằng thiết bị ít xâm lấn giảm biến chứng và thời gian nằm viện. Một trung tâm, không đủ cỡ mẫu cho tử vong.",
    "https://doi.org/10.1186/cc8875")
bai("benes-2010-svv", "Tối ưu dịch trong mổ theo biến thiên thể tích nhát bóp ở bệnh nhân nguy cơ cao: thử nghiệm ngẫu nhiên",
    "Benes và cộng sự", "Critical Care", 2010, ["Huyết động", "Gây mê"],
    "120 bệnh nhân mổ bụng nguy cơ cao, nhóm can thiệp bù dịch theo SVV đo bằng Vigileo. Biến chứng 30 ngày 30% so với 58,3% (p = 0,0033), tổng biến chứng 34 so với 77; số đợt tụt huyết áp trong mổ trung vị 2 so với 3,5 (p = 0,0001); lactate cuối mổ 1,78 so với 2,25 mmol/L.",
    "Bù dịch theo SVV giúp huyết động ổn định hơn, lactate thấp hơn và ít biến chứng sau mổ. Một trung tâm, cần thử nghiệm đa trung tâm.",
    "https://doi.org/10.1186/cc9070")
bai("dallagiacoma-2022-synapse-ich", "Theo dõi ICP ở bệnh nhân xuất huyết não tự phát: kết quả từ SYNAPSE-ICU",
    "Dallagiacoma và cộng sự", "Neurology", 2022, ["Áp lực nội sọ"],
    "587 bệnh nhân xuất huyết não tự phát nằm ICU, 47,9% được theo dõi ICP; 46,6% bệnh nhân có ít nhất một đợt ICP ≥ 20 mmHg trong tuần đầu. Sau hiệu chỉnh bằng điểm xu hướng, theo dõi ICP liên quan giảm tử vong 6 tháng (HR 0,49; KTC 95% 0,35–0,71); kết cục thần kinh không khác biệt có ý nghĩa.",
    "Theo dõi ICP gắn với tử vong thấp hơn ở xuất huyết não tự phát; cần thử nghiệm ngẫu nhiên vì dữ liệu quan sát chưa chứng minh nhân quả.",
    "https://doi.org/10.1212/WNL.0000000000200568")
bai("kadosh-2023-pac-cicu", "Sử dụng catheter động mạch phổi và tử vong tại ICU tim mạch",
    "Kadosh và cộng sự", "JACC: Heart Failure", 2023, ["Huyết động"],
    "Sổ bộ 34 ICU tim mạch Bắc Mỹ, 13.618 lượt nhập viện, 3.827 ca sốc. Catheter động mạch phổi dùng ở 45,8% ca sốc, dao động 8,3–73,2% giữa các trung tâm. Tử vong trong viện ở ca sốc 28,4% khi có catheter so với 35,0% khi không (OR hiệu chỉnh 0,79; KTC 95% 0,66–0,96).",
    "Dùng catheter động mạch phổi gắn với sống sót cao hơn ở bệnh nhân sốc tại ICU tim mạch; tác giả nhấn mạnh cần thử nghiệm ngẫu nhiên vì có thể còn nhiễu do chỉ định.",
    "https://doi.org/10.1016/j.jchf.2023.04.007")

# ---------- Đợt 10 ----------
bai("alves-2024-flotrac-meta", "Điều trị theo đích dựa trên cảm biến FloTrac trong phẫu thuật lớn: tổng quan hệ thống và phân tích gộp",
    "Alves và cộng sự", "Critical Care Science", 2024, ["Huyết động", "Gây mê"],
    "29 thử nghiệm ngẫu nhiên, 3.468 bệnh nhân. Điều trị theo đích với FloTrac rút ngắn thời gian nằm viện 1,43 ngày, nằm ICU 0,77 ngày và thở máy 2,48 giờ; giảm suy tim hoặc phù phổi (RR 0,46; KTC 95% 0,23–0,92). Tử vong, nhồi máu cơ tim và tổn thương thận cấp không khác biệt có ý nghĩa.",
    "FloTrac hướng dẫn điều trị theo đích gắn với rút ngắn nằm viện và ICU trong phẫu thuật lớn. Mức chắc chắn thấp – trung bình; nghiên cứu do Edwards tài trợ.",
    "https://doi.org/10.62675/2965-2774.20240196-en")
bai("nhung-2024-hut-dam-icp", "Ảnh hưởng của hút đàm thường quy lên áp lực nội sọ ở bệnh nhân tổn thương não cấp thở máy",
    "Ngô Hồng Nhung và cộng sự", "Tạp chí Khoa học Trường Đại học Quốc tế Hồng Bàng, số 27", 2024, ["Áp lực nội sọ"],
    "Hồi cứu 51 bệnh nhân có theo dõi ICP liên tục tại Đơn vị Hồi sức Ngoại Thần kinh, Bệnh viện Đại học Y Dược TP.HCM (2022–2023), 742 lượt hút đàm. ICP nền 13,9 ± 5,9 mmHg, tăng tối đa 29,8 ± 10,5 mmHg khi hút (tăng trung bình 16,1 mmHg); 91,3% lượt hồi phục trong 5 phút. ICP > 20 mmHg kéo dài trên 5 phút ở 3,5% lượt; thoát vị não 2/51 bệnh nhân.",
    "Theo dõi ICP liên tục cho thấy thủ thuật chăm sóc thường quy có thể gây tăng ICP đột ngột; cơ sở để điều chỉnh quy trình hút đàm ở bệnh nhân tổn thương não. Hồi cứu, một trung tâm.",
    "https://nsti.vista.gov.vn/publication/download/hE/qFbGhEIDqFhE.html", vn=True)
bai("yang-2022-hich-prx", "Ý nghĩa của theo dõi ICP đa thông số trong tiên lượng xuất huyết não do tăng huyết áp",
    "Yang và cộng sự", "Journal of Clinical Medicine", 2022, ["Áp lực nội sọ", "Tự điều hòa và CPPopt"],
    "Hồi cứu 53 bệnh nhân. AUC tiên lượng kết cục xấu 6 tháng: PRx trung bình 0,987, ICP trung bình 0,967, RAP 0,941, CPP 0,860. ICP trung bình 27,68 so với 10,12 mmHg và CPP 55,88 so với 73,65 mmHg ở nhóm kết cục xấu so với tốt (p < 0,001).",
    "Các chỉ số dẫn xuất từ ICP, nhất là PRx, bổ sung cho ICP trung bình trong tiên lượng và hướng dẫn điều trị xuất huyết não. Cỡ mẫu nhỏ, một trung tâm.",
    "https://doi.org/10.3390/jcm11030671")
bai("garan-2020-pac-cs", "Đánh giá huyết động đầy đủ bằng catheter động mạch phổi trong sốc tim liên quan tử vong trong viện thấp hơn",
    "Garan và cộng sự", "JACC: Heart Failure", 2020, ["Huyết động"],
    "Sổ bộ Cardiogenic Shock Working Group, 8 bệnh viện Mỹ, 1.414 bệnh nhân sốc tim. So với có dữ liệu catheter động mạch phổi đầy đủ trước hỗ trợ tuần hoàn cơ học, không có dữ liệu liên quan tử vong cao hơn (OR hiệu chỉnh 1,57; KTC 95% 1,06–2,33), dữ liệu không đầy đủ cũng vậy (OR 1,71).",
    "Đánh giá huyết động đầy đủ sớm gắn với tử vong thấp hơn, rõ nhất ở sốc giai đoạn muộn. Hồi cứu, chưa chứng minh nhân quả.",
    "https://doi.org/10.1016/j.jchf.2020.08.012")
bai("helbok-2015-ebi-sah", "Tổn thương não sớm sau xuất huyết dưới nhện do vỡ phình: nghiên cứu theo dõi thần kinh đa phương thức",
    "Helbok và cộng sự", "Critical Care", 2015, ["Oxy mô não", "Áp lực nội sọ"],
    "26 bệnh nhân độ nặng cao theo dõi ICP, PbtO2 và vi thẩm phân não. Thiếu oxy mô não (PbtO2 < 20 mmHg) gặp ở 63% bệnh nhân lúc bắt đầu, giảm còn 29% sau 48 giờ và 12% sau 96 giờ. Trong 12 giờ đầu, IL-6 vi thẩm phân 16.281 pg/mL khi CPP < 70 mmHg so với 3.266 pg/mL khi CPP ≥ 70 mmHg; IL-6 cao liên quan thiếu máu não muộn và kết cục xấu.",
    "Theo dõi đa phương thức phát hiện thiếu oxy, rối loạn chuyển hóa và viêm thần kinh sớm sau xuất huyết dưới nhện, gợi ý đích điều trị giai đoạn sớm. Nghiên cứu thí điểm, cỡ mẫu nhỏ.",
    "https://doi.org/10.1186/s13054-015-0809-9")

# ---------- Đợt 11 ----------
bai("shen-2016-icp-meta", "Ảnh hưởng của theo dõi ICP lên tử vong ở chấn thương sọ não nặng: phân tích gộp",
    "Shen và cộng sự", "PLoS ONE", 2016, ["Áp lực nội sọ"],
    "18 nghiên cứu, 25.229 bệnh nhân chấn thương sọ não nặng. Tử vong chung RR 0,85 (KTC 95% 0,73–0,98); ở bệnh nhân nhập viện sau hướng dẫn BTF 2007: RR 0,72 (0,63–0,83), tử vong trong viện RR 0,69; tử vong 2 tuần RR 0,62 và tử vong 6 tháng RR 0,83.",
    "Theo dõi ICP gắn với giảm tử vong, rõ ở giai đoạn sau khi có chỉ định theo dõi ICP trong hướng dẫn 2007. Phần lớn là nghiên cứu quan sát, dị biệt cao; nhóm thử nghiệm ngẫu nhiên chưa có ý nghĩa thống kê.",
    "https://doi.org/10.1371/journal.pone.0168901")
bai("truong-2025-flotrac-invos-108", "So sánh phenylephrin và ephedrin lên huyết động (FloTrac) và bão hòa oxy não (NIRS) khi gây tê tủy sống ở người cao tuổi thay khớp háng",
    "Nguyễn Quang Trường và cộng sự", "Tạp chí Y học Cộng đồng, tập 66, số đặc biệt 13", 2025, ["Huyết động", "Oxy mô não", "Gây mê"],
    "Thử nghiệm ngẫu nhiên có đối chứng tại Bệnh viện Trung ương Quân đội 108 (2024–2025), 92 bệnh nhân ≥ 60 tuổi (47 phenylephrin, 45 ephedrin). Nhóm phenylephrin có nhịp tim, cung lượng tim và rSO2 hai bán cầu thấp hơn ở hầu hết thời điểm (p < 0,05), trong khi huyết áp trung bình và sức cản mạch hệ thống tăng nhanh hơn; huyết áp tâm thu không khác biệt.",
    "Theo dõi cung lượng tim và oxy não liên tục giúp thấy khác biệt huyết động giữa hai thuốc co mạch mà huyết áp đơn thuần không phản ánh, quan trọng ở người cao tuổi có dự trữ tưới máu não hạn chế. Số liệu chi tiết chủ yếu trình bày dạng biểu đồ.",
    "https://tapchiyhcd.vn/index.php/yhcd/article/download/3196/2768/3102", vn=True)
bai("wang-2022-nirs-pocd-meta", "Bão hòa oxy não vùng trong mổ và suy giảm nhận thức sau phẫu thuật tim mạch: phân tích gộp thử nghiệm ngẫu nhiên",
    "Wang và cộng sự", "Reviews in Cardiovascular Medicine", 2022, ["Oxy mô não", "Gây mê"],
    "13 thử nghiệm ngẫu nhiên, 1.669 bệnh nhân. Theo dõi và can thiệp theo rSO2 giảm suy giảm nhận thức sau mổ (RR 0,50; KTC 95% 0,30–0,85; 8 thử nghiệm, 912 bệnh nhân) và rút ngắn thời gian nằm ICU; thời gian nằm viện, suy thận, nhiễm khuẩn, đột quỵ và tử vong không khác biệt có ý nghĩa.",
    "Quản lý oxy não trong mổ tim giúp giảm suy giảm nhận thức sau mổ. Các thử nghiệm còn nhỏ, dị biệt đáng kể (liên quan tuổi); bài có đính chính đã công bố.",
    "https://doi.org/10.31083/j.rcm2312388")
bai("kirschen-2021-mapopt-nhi", "Lệch khỏi huyết áp tối ưu theo NIRS liên quan kết cục xấu sau ngừng tim ở trẻ em",
    "Kirschen và cộng sự", "Resuscitation", 2021, ["Tự điều hòa và CPPopt", "Oxy mô não", "Nhi khoa"],
    "34 trẻ sau ngừng tim tại Children's Hospital of Philadelphia, tự điều hòa đánh giá bằng chỉ số COx từ NIRS. Trong 24 giờ đầu, thời gian MAP thấp hơn MAPopt − 5 mmHg là 38% ở nhóm kết cục xấu so với 24% ở nhóm tốt (p = 0,03); gánh nặng MAP dưới ngưỡng liên quan kết cục xấu (OR 4,93). MAPopt tương ứng bách phân vị 77 theo tuổi.",
    "NIRS cho phép ước tính huyết áp tối ưu cá thể hóa sau ngừng tim ở trẻ em; chưa rõ điều chỉnh theo MAPopt có cải thiện kết cục. Cỡ mẫu nhỏ, một trung tâm.",
    "https://doi.org/10.1016/j.resuscitation.2021.09.023")
bai("shin-2021-hpi-tim", "Sử dụng HPI trong phẫu thuật tim",
    "Shin và cộng sự", "Journal of Cardiothoracic and Vascular Anesthesia", 2021, ["Huyết động", "Gây mê"],
    "37 bệnh nhân mổ tim có chạy tuần hoàn ngoài cơ thể. Với ngưỡng HPI 85, dự báo MAP < 65 mmHg trước 5 phút đạt AUC 0,90 (độ nhạy 84%, độ đặc hiệu 84%), trước 10 và 15 phút AUC 0,83; độ chính xác tương tự khi mở hay đóng ngực, trước hay sau chạy máy. 97% bệnh nhân có ít nhất một đợt tụt huyết áp.",
    "HPI dự báo tốt tụt huyết áp cả trong mổ tim. Nghiên cứu nhỏ, chưa đánh giá kết cục lâm sàng.",
    "https://doi.org/10.1053/j.jvca.2020.12.025")
bai("laurikkala-2021-comacare", "Rối loạn phản ứng mạch não sau ngừng tim và tổn thương não: phân tích thứ cấp thử nghiệm COMACARE",
    "Laurikkala và cộng sự", "Critical Care", 2021, ["Tự điều hòa và CPPopt", "Oxy mô não"],
    "108 bệnh nhân hôn mê sau ngừng tim ngoại viện theo dõi NIRS 48 giờ. 70% có rối loạn phản ứng mạch não (TOx > 0), liên quan tăng huyết áp mạn (OR 2,95). Nhóm kết cục xấu có giới hạn trên MAP thấp hơn (90,5 so với 94,7 mmHg) và khoảng MAP duy trì tự điều hòa hẹp hơn (19 so với 28 mmHg) trong 12 giờ đầu; NfL cao hơn ở nhóm rối loạn (43,0 so với 20,4 pg/mL).",
    "Theo dõi NIRS phát hiện rối loạn tự điều hòa thường gặp sau ngừng tim, gắn với kết cục thần kinh xấu và tổn thương sợi trục; gợi ý cá thể hóa đích huyết áp. Phân tích quan sát, chỉ tạo giả thuyết.",
    "https://doi.org/10.1186/s13054-021-03764-6")
bai("tachino-2023-cvar-ca", "Thay đổi tự điều hòa mạch não theo thời gian sau ngừng tim và kết cục: thuần tập tiến cứu",
    "Tachino và cộng sự", "Journal of Cerebral Blood Flow & Metabolism", 2023, ["Tự điều hòa và CPPopt", "Oxy mô não"],
    "100 bệnh nhân có tuần hoàn tự nhiên trở lại sau ngừng tim tại Nhật Bản, theo dõi tự điều hòa bằng NIRS đến 96 giờ. Tự điều hòa được ghi nhận ở toàn bộ 24 bệnh nhân kết cục tốt. Thời gian mất tự điều hòa liên quan tử vong (HR hiệu chỉnh 4,02; KTC 95% 1,82–8,85).",
    "Chỉ số tự điều hòa từ NIRS có thể hỗ trợ quản lý sau ngừng tim. Một trung tâm, quan sát; ngưỡng và cửa sổ đánh giá có thể ảnh hưởng kết quả.",
    "https://doi.org/10.1177/0271678X231185658")
bai("genbrugge-2015-mapopt-ca", "Đích huyết động chung hay cá thể hóa sau ngừng tim: nghiên cứu NIRS về tự điều hòa não",
    "Genbrugge và cộng sự", "Critical Care", 2015, ["Tự điều hòa và CPPopt", "Oxy mô não"],
    "51 bệnh nhân sau ngừng tim theo dõi NIRS. Tự điều hòa còn bảo tồn liên quan sống sót 180 ngày (OR 4,62). MAP tối ưu theo COx trung bình 85 mmHg khi tự điều hòa bảo tồn và 100 mmHg khi rối loạn; thời gian dưới MAP tối ưu cá nhân liên quan sống sót thấp hơn, trong khi thời gian dưới các ngưỡng cố định 65–80 mmHg thì không.",
    "Đích MAP cá thể hóa theo NIRS phản ánh kết cục tốt hơn đích chung, nhất là ở bệnh nhân có tăng huyết áp trước đó. Cần nghiên cứu lớn hơn.",
    "https://doi.org/10.1186/cc14512")
bai("childs-2013-nhiet-do-nao", "Tổng quan: chênh lệch nhiệt độ não – cơ thể ở người lớn chấn thương sọ não nặng",
    "Childs và cộng sự", "Critical Care", 2013, ["Áp lực nội sọ"],
    "Tổng quan hệ thống 11 nghiên cứu, 272 bệnh nhân, 15 phép so sánh. Chênh lệch trung bình nhiệt độ não trừ nhiệt độ trung tâm dao động khoảng −0,8 °C đến +1,4 °C; chênh lệch lớn nhất khi hạ thân nhiệt.",
    "Nhiệt độ trung tâm không thay thế tin cậy cho nhiệt độ não; đo trực tiếp nhiệt độ não là cách tốt nhất, nhất là khi kiểm soát thân nhiệt. Các nghiên cứu gốc nhỏ, mô tả.",
    "https://doi.org/10.1186/cc11892")
bai("jiang-2026-ich-icp", "Điều trị dựa trên theo dõi ICP ở bệnh nhân xuất huyết não nặng được phẫu thuật",
    "Jiang và cộng sự", "Frontiers in Neurology", 2026, ["Áp lực nội sọ"],
    "Thuần tập hồi cứu ghép cặp điểm xu hướng, 114 bệnh nhân (57 mỗi nhóm): lấy máu tụ kèm theo dõi ICP qua dẫn lưu não thất so với lấy máu tụ đơn thuần. Kết cục thuận lợi 3 tháng 87,72% so với 49,12% (p < 0,001); biến chứng 7,02% so với 22,81%; thời gian nằm viện 11,18 so với 16,10 ngày.",
    "Theo dõi ICP phối hợp phẫu thuật gắn với kết cục chức năng tốt hơn và ít biến chứng. Hồi cứu một trung tâm, không tách được hiệu quả theo dõi với dẫn lưu dịch não tủy.",
    "https://doi.org/10.3389/fneur.2026.1943765")

# ---------- Đợt 12: HPI không xâm lấn, CPPopt/LLR, nhi khoa ----------
bai("beqiri-2023-llr", "Giới hạn dưới phản ứng mạch não (LLR) làm đích CPP cá thể hóa trong chấn thương sọ não: phân tích CENTER-TBI",
    "Beqiri và cộng sự", "Critical Care", 2023, ["Tự điều hòa và CPPopt"],
    "171 bệnh nhân thuộc nhánh dữ liệu độ phân giải cao của CENTER-TBI. LLR tính được ở 98,8% bệnh nhân; LLR trung bình 7 ngày trên 60 mmHg ở khoảng 48% bệnh nhân. Phần trăm thời gian CPP dưới LLR dự báo tử vong 6 tháng (AUC 0,73); thêm chỉ số này vào mô hình IMPACT nâng AUC từ 0,84 lên 0,88.",
    "Gần một nửa bệnh nhân cần CPP trên 60 mmHg để tránh dưới giới hạn tự điều hòa; ủng hộ nghiên cứu đích CPP cá thể hóa, động. LLR cần thêm kiểm định trước khi dùng làm đích lâm sàng.",
    "https://doi.org/10.1186/s13054-023-04485-8")
bai("stein-2023-tren-cppopt", "Thời gian CPP trên CPPopt không liên quan kết cục kém cải thiện trong chấn thương sọ não",
    "Stein và cộng sự", "Intensive Care Medicine Experimental", 2023, ["Tự điều hòa và CPPopt"],
    "103 bệnh nhân chấn thương sọ não trung bình – nặng (Winnipeg). Thời gian CPP dưới CPPopt liên quan không cải thiện kết cục từ tháng 1 đến tháng 6, trong khi thời gian CPP trên CPPopt liên quan cải thiện (ví dụ ΔCPPopt theo PAx > 10 mmHg: AUC 0,675).",
    "Ủng hộ quan điểm tránh CPP thấp hơn CPPopt; CPP cao hơn CPPopt dường như không gây hại. Cỡ mẫu nhỏ, một trung tâm, ý nghĩa thống kê chưa nhất quán.",
    "https://doi.org/10.1186/s40635-023-00579-3")
bai("shen-2025-nhi-icp", "Theo dõi ICP liên quan tử vong trong viện thấp hơn ở chấn thương sọ não nặng trẻ em: nghiên cứu đa trung tâm",
    "Shen và cộng sự", "Intensive Care Medicine – Paediatrics and Neonatal", 2025, ["Áp lực nội sọ", "Nhi khoa"],
    "431 trẻ chấn thương sọ não nặng tại 23 ICU ở châu Á và Mỹ Latinh (2014–2022), 24,1% được theo dõi ICP. Sau hiệu chỉnh, theo dõi ICP liên quan giảm tử vong trong viện (OR hiệu chỉnh 0,35; KTC 95% 0,14–0,90). Chỉ 7/23 trung tâm theo đúng khuyến cáo theo dõi ICP của BTF.",
    "Theo dõi ICP gắn với sống sót cao hơn ở trẻ em tại các nước thu nhập trung bình, chưa thấy khác biệt chức năng ngắn hạn. Quan sát, có thể nhiễu do chỉ định; số liệu OR giữa tóm tắt và toàn văn chưa thống nhất.",
    "https://doi.org/10.1007/s44253-025-00102-4")
bai("lorente-2022-gdht-gay-co-xuong-dui", "Điều trị huyết động theo đích bằng theo dõi không xâm lấn ở người cao tuổi gãy cổ xương đùi",
    "Lorente và cộng sự", "Perioperative Medicine", 2022, ["Huyết động", "Gây mê"],
    "Nghiên cứu can thiệp không ngẫu nhiên, 551 bệnh nhân > 64 tuổi (279 can thiệp theo thể tích nhát bóp đo bằng ClearSight/EV1000, 272 chứng lịch sử). Nhóm can thiệp ít mất ổn định huyết động trong mổ (28,0% so với 37,5%), ít biến chứng tim mạch (7,2% so với 18,8%), hô hấp (3,6% so với 15,1%), nhiễm khuẩn (3,9% so với 21%), nằm viện ngắn hơn (8 so với 11 ngày) và sống 1 năm cao hơn (HR hiệu chỉnh 0,61).",
    "Điều trị theo đích với theo dõi không xâm lấn gắn với ít biến chứng và sống sót tốt hơn ở người cao tuổi gãy xương đùi. Nhóm can thiệp có nhiều biến chứng thận hơn; thiết kế chứng lịch sử hạn chế suy luận nhân quả.",
    "https://doi.org/10.1186/s13741-022-00277-w")
bai("fan-2021-prx-dci", "Giảm tưới máu đánh giá bằng PRx liên quan thiếu máu não muộn sau xuất huyết dưới nhện",
    "Fan và cộng sự", "Chinese Neurosurgical Journal", 2021, ["Tự điều hòa và CPPopt"],
    "Hồi cứu 52 bệnh nhân xuất huyết dưới nhện có tính CPPopt. Phần trăm thời gian CPP thấp hơn CPPopt trên 10 mmHg là 22,28% ở nhóm thiếu máu não muộn so với 5,90% ở nhóm chứng (p < 0,001), AUC dự báo 0,909; thời gian giảm tưới máu (PRx > 0,3 kèm CPP dưới CPPopt) 29,23% so với 10,66%. Cả hai chỉ số liên quan độc lập với kết cục xấu 3 tháng.",
    "Thời gian CPP thấp hơn CPPopt có thể giúp nhận diện sớm nguy cơ thiếu máu não muộn. Cỡ mẫu nhỏ, thăm dò; cần xác nhận tiến cứu.",
    "https://doi.org/10.1186/s41016-021-00231-7")
bai("chow-2021-pac-meta", "Catheter động mạch phổi ở bệnh nhân sốc tim: tổng quan hệ thống và phân tích gộp",
    "Chow và cộng sự", "Canadian Journal of Anesthesia", 2021, ["Huyết động"],
    "19 nghiên cứu quan sát, khoảng 2,7 triệu bệnh nhân sốc tim. Sau hiệu chỉnh, dùng catheter động mạch phổi liên quan giảm tử vong ở thời điểm theo dõi dài nhất (RR 0,72; KTC 95% 0,60–0,87); tử vong 30 ngày chưa khác biệt có ý nghĩa; nằm viện dài hơn 3,5 ngày.",
    "Bằng chứng quan sát gợi ý cân nhắc catheter động mạch phổi để đánh giá huyết động trong sốc tim. Chất lượng bằng chứng rất thấp, dị biệt lớn; cần thử nghiệm ngẫu nhiên.",
    "https://doi.org/10.1007/s12630-021-02083-2")
bai("vanderven-2021-hpi-icu", "Hiệu năng thuật toán học máy dự báo tụt huyết áp ở bệnh nhân COVID-19 thở máy tại ICU",
    "van der Ven và cộng sự", "Journal of Clinical Monitoring and Computing", 2021, ["Huyết động"],
    "41 bệnh nhân COVID-19 thở máy có catheter động mạch quay tại Amsterdam UMC. HPI dự báo tụt huyết áp với AUC 0,95; ngưỡng 90: độ nhạy 0,91, độ đặc hiệu 0,87, thời gian cảnh báo trung vị 3,93 phút; ngưỡng 85: độ nhạy 0,92, độ đặc hiệu 0,83. 93% bệnh nhân có ít nhất một đợt tụt huyết áp.",
    "Kiểm định ngoài đầu tiên của HPI ở ICU cho thấy khả năng phân biệt rất tốt. Cỡ mẫu nhỏ, một trung tâm, Edwards tài trợ một phần; chưa kiểm chứng can thiệp theo HPI ở ICU.",
    "https://doi.org/10.1007/s10877-021-00778-x")
bai("liu-2023-rso2-nhi-tim", "Tối ưu bão hòa oxy não vùng trong mổ tim trẻ nhũ nhi và mê sảng sau mổ",
    "Liu và cộng sự", "Annals of Thoracic and Cardiovascular Surgery", 2023, ["Oxy mô não", "Nhi khoa"],
    "Hồi cứu 61 trẻ nhũ nhi mổ tim bẩm sinh có tụt rScO2 ≥ 10% so với nền. Nhóm được xử trí khi tụt có tỷ lệ mê sảng sau mổ 25,0% so với 55,2% (p = 0,020), thời gian tụt ngắn hơn (4,5 so với 6,8 phút), thở máy ngắn hơn (4,2 so với 5,0 ngày) và nằm ICU tim ngắn hơn (8,2 so với 9,1 ngày). Xử trí phục hồi rScO2 ở 78,1% trường hợp.",
    "Chủ động xử trí tụt bão hòa oxy não trong mổ tim trẻ nhỏ gắn với ít mê sảng và kết cục ngắn hạn tốt hơn. Hồi cứu, một trung tâm, cần nghiên cứu tiến cứu.",
    "https://doi.org/10.5761/atcs.oa.23-00057")
bai("tol-2024-hpi-tu-tho", "HPI dự báo tụt huyết áp ở bệnh nhân tự thở, không thở máy tại phòng hồi tỉnh và ICU",
    "Tol và cộng sự", "Journal of Personalized Medicine", 2024, ["Huyết động"],
    "282 bệnh nhân (242 ICU, 40 phòng hồi tỉnh) với ít nhất 3 giờ dữ liệu không thở máy. HPI dự báo MAP < 65 mmHg với AUROC 0,94; ở ngưỡng 85: độ nhạy 1,00, độ đặc hiệu 0,79, giá trị dự báo dương 0,85. Bệnh nhân ở trạng thái tụt huyết áp 10,4% thời gian theo dõi.",
    "Không có thông khí áp lực dương không làm giảm hiệu năng của HPI; mở rộng khả năng dùng HPI sau mổ và tại ICU. Cần nghiên cứu hiệu quả can thiệp.",
    "https://doi.org/10.3390/jpm14020210")

# ---------- Đợt 13: an toàn đầu dò, dạng sóng ICP, nhi khoa ----------
bai("barrit-2023-immm-bien-chung", "Biến chứng của theo dõi đa phương thức trong sọ ở hồi sức thần kinh: tổng quan hệ thống và phân tích gộp",
    "Barrit và cộng sự", "Neurocritical Care", 2023, ["Áp lực nội sọ", "Oxy mô não"],
    "22 nghiên cứu, 1.206 bệnh nhân, 1.434 lần đặt đầu dò đa phương thức (ICP, PbtO2, vi thẩm phân), phần lớn qua bolt. Tỷ lệ gộp: xuất huyết sau đặt 4% (xuất huyết có ý nghĩa lâm sàng 1%), đặt sai vị trí 6%, nhiễm khuẩn thần kinh trung ương 0,43%.",
    "Theo dõi đa phương thức trong sọ có độ an toàn tương đương các thiết bị nội sọ thường dùng. Định nghĩa biến chứng giữa các nghiên cứu khác nhau, cần báo cáo theo chuẩn thống nhất.",
    "https://doi.org/10.1007/s12028-023-01885-0")
bai("volovici-2019-evd-nhu-mo", "Dẫn lưu não thất so với catheter nhu mô trong điều trị chấn thương sọ não dựa trên theo dõi ICP: phân tích gộp",
    "Volovici và cộng sự", "Journal of Neurotrauma", 2019, ["Áp lực nội sọ"],
    "6 nghiên cứu (1 thử nghiệm ngẫu nhiên, 5 thuần tập). Tử vong và kết cục chức năng không khác biệt giữa hai phương pháp (tử vong RR 0,90); dẫn lưu não thất có nhiều biến chứng hơn (RR 2,56; KTC 95% 1,17–5,61), chủ yếu nhiễm khuẩn như viêm màng não.",
    "Catheter đo ICP trong nhu mô cho kết cục tương đương với ít biến chứng nhiễm khuẩn hơn dẫn lưu não thất. Chất lượng nghiên cứu gốc thấp.",
    "https://doi.org/10.1089/neu.2018.6086")
bai("zeiler-2019-wicp", "ICP hiệu chỉnh theo dự trữ bù trừ (wICP) so với ICP trong liên quan kết cục chấn thương sọ não: kiểm định CENTER-TBI",
    "Zeiler và cộng sự", "Acta Neurochirurgica", 2019, ["Áp lực nội sọ"],
    "196 bệnh nhân từ 21 trung tâm châu Âu. wICP = (1 − RAP) × ICP. AUC phân biệt sống/tử vong: wICP 0,712 so với ICP trung bình 0,642; phân biệt kết cục thuận lợi/không thuận lợi: 0,627 so với 0,495 (khác biệt có ý nghĩa, p = 0,002).",
    "Kết hợp chỉ số dự trữ bù trừ RAP với ICP cho thông tin tiên lượng tốt hơn ICP đơn thuần. Phân tích đơn biến, còn mang tính thử nghiệm.",
    "https://doi.org/10.1007/s00701-019-03915-3")
bai("rakkar-2023-nhi-pbto2", "Diễn biến oxy mô não và oxy hệ thống liên quan tử vong sau chấn thương sọ não nặng ở trẻ em",
    "Rakkar và cộng sự", "Neurocritical Care", 2023, ["Oxy mô não", "Nhi khoa"],
    "Hồi cứu 138 trẻ có theo dõi ICP, trong đó 71 có PbtO2; tử vong 18%. Trẻ tử vong có PbtO2 thấp hơn ở ngày 1 và ngày 3–5. Ngưỡng phân biệt tối ưu: PbtO2 30 mmHg và tỷ số PbtO2/PaO2 0,12; PbtO2 < 30 mmHg, PaO2 ≥ 300 mmHg và PbtO2/PaO2 < 0,12 liên quan tử vong.",
    "Gợi ý ở trẻ em có thể cần ngưỡng PbtO2 cao hơn khuyến cáo hiện tại, đồng thời tránh tăng oxy máu quá mức. Phân tích đơn biến, hồi cứu một trung tâm.",
    "https://doi.org/10.1007/s12028-022-01602-3")
bai("wettervik-2026-psi", "Theo dõi độ giãn nở nội sọ bằng chỉ số hình dạng sóng (PSI) trong chấn thương sọ não",
    "Svedung Wettervik và cộng sự", "Critical Care", 2026, ["Áp lực nội sọ"],
    "Hồi cứu 321 bệnh nhân có ít nhất 12 giờ theo dõi ICP/PSI. PSI (chỉ số trí tuệ nhân tạo từ 1 bình thường đến 4 rối loạn) tăng theo ICP, biên độ sóng ICP và RAP; PSI trong giờ trước đó dự báo gánh nặng ICP > 20 mmHg (R² khoảng 30%). Sau hiệu chỉnh, PSI không có giá trị tiên lượng độc lập.",
    "Phân tích hình dạng sóng ICP giúp cảnh báo sớm tăng áp lực nội sọ sắp xảy ra và bổ sung thông tin cho ICP trung bình. Cần đánh giá tiến cứu.",
    "https://doi.org/10.1186/s13054-026-06071-0")
bai("lilja-2014-ptel", "Kinh nghiệm lâm sàng với theo dõi ICP không dây tại một trung tâm phẫu thuật thần kinh Đan Mạch",
    "Lilja và cộng sự", "Clinical Neurology and Neurosurgery", 2014, ["Áp lực nội sọ"],
    "21 bệnh nhân cấy Neurovent-P-tel (não úng thủy, tăng áp lực nội sọ vô căn, não úng thủy áp lực bình thường). Thời gian lưu cảm biến trung vị 248 ngày; 86 lần ghi đo, trong đó 29 lần dẫn tới mổ chỉnh shunt, 30 lần điều chỉnh acetazolamide hoặc van lập trình, 20 lần không cần can thiệp. Không có biến chứng phẫu thuật ngoài 2 ca nhiễm khuẩn vết mổ muộn.",
    "Theo dõi ICP không dây hữu ích ở bệnh nhân rối loạn lưu thông dịch não tủy phức tạp, giúp chỉnh van và phát hiện trục trặc shunt tái diễn. Loạt ca hồi cứu.",
    "https://test01.ku.dk/:obvius/pureproxy/3974268/en/publications/clinical-experience-with-telemetric-intracranial-pressure-monitor")
bai("banos-2019-ptel", "Theo dõi áp lực nội sọ không dây: loạt ca lâm sàng",
    "Banos và cộng sự", "Hospital Chronicles", 2019, ["Áp lực nội sọ"],
    "6 bệnh nhân cấy Neurovent-P-tel, tổng 890 giờ ghi. Tăng ICP được xác nhận ở 4/6 (3 được đặt shunt), loại trừ ở 2/6 nghi tăng áp lực nội sọ lành tính. Mọi bệnh nhân tăng ICP đều có đợt tăng về đêm (3–6 giờ sáng, > 25 mmHg). Không có trục trặc kỹ thuật; 1 ca phù quanh catheter không triệu chứng, 1 ca co giật sau rút bolt.",
    "Ghi ICP dài hạn không dây giúp xác định chẩn đoán và hướng dẫn điều trị ở bệnh nhân chọn lọc; phát hiện được tăng ICP về đêm mà đo ngắn hạn dễ bỏ sót. Loạt ca rất nhỏ.",
    "https://core.ac.uk/download/287224103.pdf")
bai("koo-2022-hpi-cot-song", "HPI giúp giảm mất máu trong mổ hàn xương cột sống thắt lưng có hạ huyết áp chỉ huy: thử nghiệm ngẫu nhiên",
    "Koo và cộng sự", "Journal of Clinical Medicine", 2022, ["Huyết động", "Gây mê"],
    "68 bệnh nhân mổ hàn xương cột sống thắt lưng dưới hạ huyết áp chỉ huy (35 có HPI, 33 không). Mất máu trong mổ 299,3 so với 532 mL (p = 0,001); truyền hồng cầu sau mổ 2,9% so với 27,3% (p = 0,021); mức giảm hemoglobin ngày 1 sau mổ 1,2 so với 2,6 g/dL. Lượng thuốc vận mạch và dịch không khác biệt.",
    "Thông tin huyết động kịp thời từ HPI giúp kiểm soát hạ huyết áp chỉ huy an toàn hơn, giảm mất máu và truyền máu. Một trung tâm, cỡ mẫu nhỏ, chưa mù hoàn toàn.",
    "https://doi.org/10.3390/jcm11164646")
bai("ruf-2015-nirs-than-nhi", "NIRS thận trong mổ phát hiện sớm tổn thương thận cấp ở trẻ nhũ nhi mổ tim có chạy tuần hoàn ngoài cơ thể",
    "Ruf và cộng sự", "Critical Care", 2015, ["Oxy mô não", "Nhi khoa"],
    "59 trẻ dưới 12 tháng, 48% có tổn thương thận cấp. Điểm thời gian – mức NIRS thận dưới 65% trong mổ: trung vị 598 so với 154 phút·% (p = 0,01); điểm giảm 25% so với nền: 131 so với 0 phút·% (p = 0,001), độ nhạy 67%, độ đặc hiệu 76%. NGAL nước tiểu và huyết tương không khác biệt; cystatin C chỉ tăng ở 24 giờ.",
    "NIRS thận bắt đầu từ trong mổ có thể phát hiện tổn hại huyết động và dự báo tổn thương thận sớm hơn chất chỉ điểm sinh học. Ngưỡng cần kiểm định ở nhóm lớn hơn.",
    "https://doi.org/10.1186/s13054-015-0760-9")
bai("juri-2018-clearsight-mo-lay-thai", "Theo dõi huyết áp liên tục không xâm lấn và tụt huyết áp mẹ khi mổ lấy thai: thử nghiệm ngẫu nhiên",
    "Juri và cộng sự", "Journal of Anesthesia", 2018, ["Huyết động", "Gây mê"],
    "40 sản phụ mổ lấy thai dưới gây tê tủy sống, quản lý huyết áp cùng phác đồ theo ClearSight hoặc máy đo dao động. Tụt huyết áp từ khởi tê đến lấy thai 0% so với 45% (p < 0,001); đến hết mổ 20% so với 50%; buồn nôn trong mổ 10% so với 45%. Sai số trung bình của ClearSight −4,3 ± 11,7 mmHg, độ đồng thuận xu hướng khoảng 95%.",
    "ClearSight có độ chính xác và khả năng theo xu hướng chấp nhận được trong mổ lấy thai, giúp giảm tụt huyết áp và buồn nôn ở mẹ. Cỡ mẫu nhỏ.",
    "https://doi.org/10.1007/s00540-018-2560-2")
bai("weinberg-2017-gdft-whipple", "Thuật toán tối ưu dịch hạn chế theo cung lượng tim cải thiện kết cục sau mổ cắt khối tá tụy: thử nghiệm ngẫu nhiên đa trung tâm",
    "Weinberg và cộng sự", "PLoS ONE", 2017, ["Huyết động", "Gây mê"],
    "52 bệnh nhân tại 4 bệnh viện, nhóm can thiệp bù dịch theo chỉ số tim và SVV trên EV1000/FloTrac. Thời gian nằm viện trung vị 9,5 so với 12,5 ngày (p = 0,002); tổng số biến chứng 44 so với 92 (IRR 0,41); truyền máu 0 so với 9 bệnh nhân; lượng dịch trong mổ 2.050 so với 4.088 mL.",
    "Bù dịch \"chính xác\" theo cung lượng tim giúp tránh cả thiếu và thừa dịch, rút ngắn nằm viện sau mổ Whipple. Tỷ lệ bệnh nhân có biến chứng không khác biệt có ý nghĩa; cần nghiên cứu lớn hơn.",
    "https://doi.org/10.1371/journal.pone.0183313")
bai("picetti-2017-icp-sau-mo-so", "Theo dõi ICP sau mở sọ giải ép nguyên phát trong chấn thương sọ não",
    "Picetti và cộng sự", "Acta Neurochirurgica", 2017, ["Áp lực nội sọ"],
    "34 bệnh nhân theo dõi ICP sau mở sọ giải ép nguyên phát, tổng 308 ngày theo dõi. Tăng áp lực nội sọ xảy ra ở 76,5% bệnh nhân và CPP < 60 mmHg ở 64,7%; GOS liên quan với ICP trung bình sau giải ép và CPP tối thiểu (p < 0,04). Tăng ICP dai dẳng được xử trí bằng hôn mê barbiturate, dẫn lưu não thất, mở rộng cửa sổ sọ hoặc lấy máu tụ mới.",
    "Tăng ICP và CPP thấp vẫn thường gặp sau mở sọ giải ép và gắn với kết cục xấu; theo dõi ICP giúp hướng dẫn điều trị tiếp. Hồi cứu, cỡ mẫu nhỏ.",
    "https://www.springermedicine.com/intracranial-pressure-monitoring-after-primary-decompressive-cra/21270378")
bai("kim-2014-icp-sau-dc", "Ý nghĩa của theo dõi ICP sau mở sọ giải ép sớm ở chấn thương sọ não nặng",
    "Kim và cộng sự", "Journal of Korean Neurosurgical Society", 2014, ["Áp lực nội sọ"],
    "Hồi cứu 78 bệnh nhân chấn thương sọ não nặng được mở sọ giải ép sớm: 25 có theo dõi ICP, 53 không. Tử vong 2 tuần 24,0% so với 50,9% (p = 0,025); sau hiệu chỉnh giới, GCS và đồng tử, theo dõi ICP liên quan giảm tử vong (OR 0,22; KTC 95% 0,059–0,790).",
    "Theo dõi ICP kết hợp điều trị sau mở sọ giải ép sớm gắn với tử vong ngắn hạn thấp hơn. Cỡ mẫu nhỏ, hồi cứu; cần thử nghiệm ngẫu nhiên và kết cục chức năng dài hạn.",
    "https://doi.org/10.3340/jkns.2014.55.1.26")
bai("jung-2024-icp-xu-huong-mmi", "Xu hướng ICP và kết cục sau mở sọ giải ép ở nhồi máu ác tính động mạch não giữa",
    "Jung và cộng sự", "Annals of Intensive Care", 2024, ["Áp lực nội sọ"],
    "Hồi cứu 66 bệnh nhân có theo dõi ICP sau mở sọ giải ép tại Asan Medical Center. Nhóm ICP tăng dần (+1,0 mmHg/ngày) so với nhóm giảm dần (−0,9 mmHg/ngày): kết cục thuận lợi 3 tháng 29,7% so với 62,1% (OR hiệu chỉnh 0,11), tử vong ICU 40,5% so với 6,9% (OR 6,98). Không có nhiễm khuẩn hay xuất huyết liên quan theo dõi ICP.",
    "Theo dõi ICP liên tục sau giải ép giúp nhận diện bệnh nhân có ICP tăng dần, nhóm có nguy cơ tử vong và kết cục xấu cao hơn, dù ICP tuyệt đối có thể chưa vượt ngưỡng. Hồi cứu, một trung tâm.",
    "https://doi.org/10.1186/s13613-024-01412-0")
bai("vasile-2023-clearsight-mo-lay-thai", "Theo dõi không xâm lấn trong mổ lấy thai: tỷ lệ tụt huyết áp và ảnh hưởng lên trẻ sơ sinh",
    "Vasile và cộng sự", "Journal of Clinical Medicine", 2023, ["Huyết động", "Gây mê"],
    "Thuần tập tiến cứu 145 sản phụ nguy cơ (nghiệm pháp thay đổi tư thế dương tính) mổ lấy thai dưới gây tê tủy sống, theo dõi ClearSight/EV1000. Tụt MAP < 65 mmHg gặp ở 54,5% và < 60 mmHg ở 42,1%; toan nặng sơ sinh 1,4%; Apgar ≥ 9 ở 95,9% tại phút 1 và 100% tại phút 5.",
    "Theo dõi liên tục không xâm lấn phát hiện sớm tụt huyết áp mẹ và cho phép xử trí kịp thời, với kết cục sơ sinh tốt. Quan sát, không có nhóm chứng.",
    "https://doi.org/10.3390/jcm12237295")
bai("veelo-2017-gdt-thuc-quan", "Điều trị theo đích và kết cục sau mổ thực quản: nghiên cứu cải tiến chất lượng",
    "Veelo và cộng sự", "PLoS ONE", 2017, ["Huyết động", "Gây mê"],
    "Nghiên cứu trước – sau tại Amsterdam, 199 bệnh nhân (100 điều trị theo thể tích nhát bóp với FloTrac/EV1000). Tổng biến chứng không khác biệt (54% so với 56%), nhưng viêm phổi giảm từ 29% xuống 15%, áp xe trung thất từ 12% xuống 3%, hoại tử ống dạ dày từ 5% xuống 0% và nằm ICU/hồi tỉnh > 48 giờ từ 28% xuống 12%; cân bằng dịch trong mổ thấp hơn.",
    "Bù dịch theo thể tích nhát bóp gắn với giảm biến chứng hô hấp và biến chứng đặc thù mổ thực quản. Thiết kế trước – sau có nguy cơ sai lệch; cần thử nghiệm ngẫu nhiên lớn.",
    "https://doi.org/10.1371/journal.pone.0172806")
bai("flechet-2019-nirs-aki-nhi", "Đo oxy não bằng NIRS dự báo tổn thương thận cấp nặng ở trẻ sau mổ tim",
    "Flechet và cộng sự", "Critical Care Explorations", 2019, ["Oxy mô não", "Nhi khoa"],
    "Nghiên cứu tiến cứu mù 156 trẻ dưới 12 tuổi sau mổ tim bẩm sinh tại Leuven; 35% có tổn thương thận cấp nặng. Độ biến thiên tín hiệu NIRS não (RMSSD) dự báo trước 6 giờ với AUROC 0,68; kết hợp với mô hình lâm sàng nâng AUROC từ 0,75 lên 0,79 (p < 0,001).",
    "Thông tin biến thiên từ NIRS não bổ sung giá trị cho dữ liệu lâm sàng thường quy trong dự báo tổn thương thận sau mổ tim trẻ em. Một trung tâm, cần kiểm định ngoài.",
    "https://doi.org/10.1097/CCE.0000000000000063")
bai("gist-2016-nirs-than-nhi", "Giảm NIRS thận trong mổ và kết cục bất lợi ở trẻ sau phẫu thuật tim",
    "Gist và cộng sự", "Pediatric Critical Care Medicine", 2016, ["Oxy mô não", "Nhi khoa"],
    "106 trẻ ≤ 4 tuổi hoặc ≤ 15 kg mổ tim có chạy tuần hoàn ngoài cơ thể. Giảm NIRS thận ≥ 20% kéo dài 20 phút (11,3% trẻ) liên quan thở máy dài hơn (58 so với 26 giờ), nằm ICU dài hơn (11 so với 5 ngày) và nằm viện dài hơn (22 so với 10 ngày); không liên quan tổn thương thận cấp (phần lớn mức nhẹ).",
    "Theo dõi NIRS thận theo thời gian thực có thể giúp dự báo diễn biến hậu phẫu nặng ở trẻ mổ tim. Nhóm có biến cố NIRS nhiều tim một thất và thời gian chạy máy dài hơn; cần nghiên cứu đa trung tâm.",
    "https://doi.org/10.1097/PCC.0000000000000674")
bai("ko-2011-ich-cpp-pbto2", "Theo dõi đa phương thức để tối ưu CPP ở bệnh nhân hôn mê do xuất huyết não",
    "Ko và cộng sự", "Stroke", 2011, ["Oxy mô não", "Tự điều hòa và CPPopt"],
    "18 bệnh nhân xuất huyết não hôn mê theo dõi ICP, PbtO2, vi thẩm phân (trung vị 164 giờ). Xác suất thiếu oxy mô não tăng từ 21% lên 58% khi CPP giảm từ > 90 xuống < 50 mmHg; CPP < 60 mmHg (OR 1,8) và 70–80 mmHg (OR 1,5) đều tăng nguy cơ so với > 100 mmHg. Người sống có PRx 0,05 so với 0,32 và ICP 7,8 so với 16,4 mmHg ở người tử vong.",
    "PbtO2 giúp xác định đích CPP cho từng bệnh nhân xuất huyết não; khi không có theo dõi đa phương thức, duy trì CPP > 80 mmHg có thể giảm thiếu oxy mô não. Nghiên cứu thăm dò, cỡ mẫu nhỏ.",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC3202076/")
bai("shaw-2022-ioh-akd", "Tụt huyết áp trong mổ liên quan bệnh thận cấp kéo dài sau mổ ngoài tim: thuần tập đa trung tâm",
    "Shaw và cộng sự", "British Journal of Anaesthesia", 2022, ["Huyết động", "Gây mê"],
    "112.912 ca mổ ngoài tim (cơ sở dữ liệu Optum, 2008–2017). Bệnh thận cấp kéo dài (0,6%) liên quan tụt huyết áp trong mổ ở ngưỡng MAP 55 mmHg theo trung bình trọng số thời gian (HR 1,13). Tỷ lệ tái nhập viện 30 ngày 33,5% ở nhóm bệnh thận cấp kéo dài so với 8,5% ở nhóm không bệnh thận.",
    "Tụt huyết áp trong mổ không chỉ gắn với tổn thương thận cấp mà cả rối loạn thận kéo dài và tăng sử dụng dịch vụ y tế; chủ động phòng tụt huyết áp là cơ hội giảm biến chứng và chi phí. Quan sát.",
    "https://doi.org/10.1016/j.bja.2022.03.027")
bai("tang-2019-ioh-aki-tre", "Tụt huyết áp trong mổ và tổn thương thận cấp sau mổ ngoài tim ở bệnh nhân dưới 60 tuổi",
    "Tang và cộng sự", "Kidney and Blood Pressure Research", 2019, ["Huyết động", "Gây mê"],
    "Hồi cứu 4.952 bệnh nhân 18–60 tuổi; tổn thương thận cấp 3,76%. MAP < 55 mmHg kéo dài trên 20 phút liên quan mạnh tổn thương thận cấp (OR hiệu chỉnh 14,11; KTC 95% 5,02–39,69); trên 10 phút liên quan tổn thương thận giai đoạn I, trên 20 phút liên quan giai đoạn II–III.",
    "Ngay cả bệnh nhân trẻ cũng cần kiểm soát huyết áp chặt trong mổ. Một trung tâm, hồi cứu; ngưỡng thời gian trình bày chưa thống nhất giữa tóm tắt và toàn văn.",
    "https://doi.org/10.1159/000498990")

# ---------- Đợt 15 ----------
bai("kovacs-2021-cpp-theo-pbto2", "CPP tối ưu hướng dẫn bằng đo áp lực oxy mô não",
    "Kovacs và cộng sự", "Frontiers in Neurology", 2021, ["Oxy mô não", "Tự điều hòa và CPPopt"],
    "53 bệnh nhân tổn thương não cấp tại Erasme. Ngày 1, nâng CPP từng bậc 73 → 83 → 92 mmHg làm PbtO2 tăng 20 → 22 → 24 mmHg (p < 0,001); CPP trung vị để đạt PbtO2 ≥ 20 mmHg là 79 mmHg, ổn định ở các ngày 2–5 (khoảng 80 mmHg). 47% bệnh nhân đáp ứng, nhóm này có PbtO2 nền thấp hơn (17 so với 22 mmHg).",
    "PbtO2 giúp cá thể hóa đích CPP, thường cao hơn mức > 60 mmHg chung, nhất là khi PbtO2 nền thấp. Một trung tâm, cỡ mẫu nhỏ.",
    "https://doi.org/10.3389/fneur.2021.732830")
bai("lund-2024-thieu-oxy-icp-binh-thuong", "Thiếu oxy não và khủng hoảng chuyển hóa thường gặp ở tổn thương não cấp dù ICP bình thường",
    "Lund và cộng sự", "Scientific Reports", 2024, ["Oxy mô não", "Áp lực nội sọ"],
    "Hồi cứu 94 bệnh nhân (52 xuất huyết dưới nhện, 42 chấn thương sọ não) tại Copenhagen. Khi ICP bình thường vẫn có thiếu oxy não (PbtO2 < 20 mmHg) ở 40% số đo xuất huyết dưới nhện và 31% chấn thương sọ não; khủng hoảng chuyển hóa ở 8% và 16%. CPP < 60 mmHg tăng nguy cơ thiếu oxy (OR 2,13); thời gian PbtO2 < 20 mmHg liên quan kết cục 6 tháng ở phân tích chung.",
    "Theo dõi ICP/CPP thông thường không phát hiện hết các đợt nguy hiểm cho não; theo dõi đa phương thức giúp phát hiện thiếu máu ẩn và cá thể hóa điều trị. Hồi cứu một trung tâm, liên quan kết cục chưa rõ ở từng nhóm bệnh.",
    "https://doi.org/10.1038/s41598-024-75129-2")
bai("ferreira-2025-pediasat", "Điều trị theo đích với theo dõi ScvO2 liên tục trong mổ tim trẻ em: thử nghiệm ngẫu nhiên PediaSat",
    "Ferreira và cộng sự", "Brazilian Journal of Anesthesiology", 2025, ["Huyết động", "Nhi khoa"],
    "65 trẻ mổ tim bẩm sinh có chạy tuần hoàn ngoài cơ thể tại São Paulo (32 theo dõi ScvO2 liên tục bằng catheter PediaSat). Kết cục chính (thanh thải lactate 24 giờ > 30%) không khác biệt (59,4% so với 60,6%); nhóm PediaSat thở máy ngắn hơn (22 so với 64 giờ), dùng vận mạch ngắn hơn và nằm ICU ngắn hơn (6 so với 8 ngày).",
    "Theo dõi ScvO2 liên tục có thể rút ngắn thở máy và nằm ICU sau mổ tim trẻ em, dù không thay đổi thanh thải lactate. Một trung tâm, không mù; một số số liệu trong bảng chưa nhất quán.",
    "https://doi.org/10.1016/j.bjane.2025.844614")
bai("lee-2014-hvx-nhi-ngung-tim", "Nghiên cứu thí điểm phản ứng mạch não sau ngừng tim ở trẻ em",
    "Lee và cộng sự", "Resuscitation", 2014, ["Tự điều hòa và CPPopt", "Oxy mô não", "Nhi khoa"],
    "36 trẻ sau ngừng tim tại PICU Johns Hopkins, tự điều hòa đánh giá bằng chỉ số HVx từ NIRS. Ở trẻ không ECMO, diện tích dưới MAP tối ưu lớn hơn liên quan tử vong do thần kinh (giờ 0–48, p = 0,04) và cần mở khí quản/mở dạ dày (giờ 24–48); MAP tối ưu xác định được ở mọi trẻ, tăng theo tuổi và thường khác bách phân vị 50 theo tuổi.",
    "Thời gian huyết áp dưới khoảng tối ưu cá thể có thể dự báo kết cục thần kinh xấu sau ngừng tim ở trẻ em; gợi ý cá thể hóa đích huyết áp. Thí điểm nhỏ, lực thống kê thấp.",
    "https://doi.org/10.1016/j.resuscitation.2014.07.006")
bai("veldeman-2025-dci-hoi-phuc", "Đặc điểm chuyển hóa và tự điều hòa của thiếu máu não muộn có hồi phục sau xuất huyết dưới nhện: thuần tập theo dõi đa phương thức",
    "Veldeman và cộng sự", "Critical Care", 2025, ["Tự điều hòa và CPPopt", "Oxy mô não"],
    "Thuần tập tiến cứu 268 bệnh nhân, 126 bệnh nhân hôn mê được theo dõi ICP, PbtO2 và/hoặc vi thẩm phân; phân tích 63 bệnh nhân có giảm tưới máu trên CT. PRx thấp hơn (OR 2,70) và tỷ lệ lactate/pyruvate thấp hơn (OR 1,02) liên quan độc lập với đáp ứng điều trị và tránh nhồi máu, ghi nhận trước giảm tưới máu hơn 24 giờ.",
    "Mất phản ứng mạch não và rối loạn chuyển hóa xuất hiện trước giảm tưới máu; theo dõi thần kinh xâm lấn giúp nhận diện bệnh nhân có khả năng đáp ứng điều trị thiếu máu não muộn. Cỡ mẫu nhỏ, vi thẩm phân mang tính khu trú.",
    "https://doi.org/10.1186/s13054-025-05460-1")
bai("owen-2022-prx-orx-sah", "Tự điều hòa não liên quan kết cục và khử cực lan tỏa trong xuất huyết dưới nhện do vỡ phình",
    "Owen và cộng sự", "Stroke", 2022, ["Tự điều hòa và CPPopt", "Oxy mô não"],
    "19 bệnh nhân mổ kẹp phình có theo dõi khử cực lan tỏa, tổng 4.102 giờ. PRx từ đầu dò nhu mô (cửa sổ 30 phút) ở ngưỡng 0,3 phân tách hoàn toàn kết cục tốt và xấu 90 ngày; ORx (chỉ số phản ứng oxy) cũng liên quan kết cục xấu (OR 1,208). PRx và ORx liên quan sự xuất hiện khử cực lan tỏa, ngưỡng phân biệt chủ yếu 0,3–0,5.",
    "PRx và ORx là các chỉ số tự điều hòa hữu ích nhất trong dự báo kết cục xuất huyết dưới nhện; khử cực lan tỏa có thể là cơ chế của thiếu máu não muộn. Một trung tâm, cỡ mẫu nhỏ.",
    "https://doi.org/10.1161/STROKEAHA.121.037184")
bai("ikeda-2014-foresight-sjvo2", "Độ chính xác của máy đo oxy não NIRS và giá trị ước tính bão hòa oxy tĩnh mạch cảnh",
    "Ikeda và cộng sự", "Anesthesia & Analgesia", 2014, ["Oxy mô não"],
    "18 người tình nguyện khỏe mạnh qua quy trình gây thiếu oxy có kiểm soát (246 mẫu động mạch, 253 mẫu tĩnh mạch cảnh). SctO2 của FORE-SIGHT so với giá trị tham chiếu: sai số 0,09%, độ lệch chuẩn 2,92%, hệ số tương hợp 0,83. SnvO2 tính không xâm lấn so với SjvO2 đo máu: sai số 0,20%, hệ số tương hợp 0,79, độ dốc 0,98.",
    "FORE-SIGHT đo chính xác bão hòa oxy mô não thùy trán và có thể ước tính không xâm lấn bão hòa oxy tĩnh mạch cảnh. Nghiên cứu trên người khỏe, do nhà sản xuất tài trợ; cần xác định giá trị lâm sàng.",
    "https://doi.org/10.1213/ANE.0000000000000463")
bai("nasr-2018-foresight-elite-nhi", "Kiểm định máy NIRS thế hệ hai ở trẻ em bệnh tim bẩm sinh",
    "Nasr và cộng sự", "Anesthesia & Analgesia", 2018, ["Oxy mô não", "Nhi khoa"],
    "61 trẻ (trung bình 4,5 tuổi, 17 kg) thông tim, so sánh SctO2 của FORE-SIGHT Elite (cảm biến cỡ trung) với tham chiếu 0,3 × SaO2 + 0,7 × SjbO2. Sai số −0,30% (giới hạn đồng thuận −10,56% đến 9,95%), hệ số tương hợp 0,873, độ dốc hồi quy Deming 0,966; tương quan hai bên trán r = 0,91.",
    "FORE-SIGHT Elite đo chính xác bão hòa oxy não tuyệt đối ở trẻ em bệnh tim bẩm sinh. Nghiên cứu có tài trợ của nhà sản xuất.",
    "https://b2b.sigmaaldrich.com/KR/ko/tech-docs/paper/1216954")
bai("purins-2014-pto-vi-tham-phan", "Oxy mô não và kiểu chuyển hóa não trong chấn thương sọ não khu trú và lan tỏa",
    "Purins và cộng sự", "Frontiers in Neurology", 2014, ["Oxy mô não"],
    "23 bệnh nhân chấn thương sọ não nặng tại Uppsala theo dõi bằng đầu dò Neurovent-PTO (ICP, PbtO2, nhiệt độ) kèm vi thẩm phân, trung bình 199 giờ. Khi PbtO2 < 5 mmHg, đáp ứng chuyển hóa khác nhau theo loại tổn thương và vị trí đầu dò: glutamate tăng rõ nhất ở tổn thương sợi trục lan tỏa (78,2 µmol/L); PbtO2 < 10 mmHg chiếm khoảng 5,8–11,4% số mẫu tùy nhóm.",
    "Theo dõi PbtO2 bổ sung thông tin quan trọng cho ICP và CPP, và bổ trợ chứ không thay thế vi thẩm phân. Cỡ mẫu nhỏ, chưa phân tích đa biến.",
    "https://doi.org/10.3389/fneur.2014.00064")

# ---------- Đợt 16: liều áp lực – thời gian, ngưỡng ICP, ECMO ----------
bai("guiza-2015-icp-thoi-gian", "Trực quan hóa gánh nặng áp lực – thời gian của tăng áp lực nội sọ ở người lớn và trẻ em chấn thương sọ não",
    "Güiza và cộng sự", "Intensive Care Medicine", 2015, ["Áp lực nội sọ", "Tự điều hòa và CPPopt", "Nhi khoa"],
    "261 người lớn và 99 trẻ em (dữ liệu từng phút, nhiều trung tâm châu Âu). Ranh giới giữa đợt ICP gắn với kết cục xấu có dạng gần hàm mũ: ở người lớn, ICP 15, 20, 25, 30 mmHg trở nên bất lợi sau lần lượt 223, 37, 12 và 8 phút; ở trẻ em, ICP 15 và 20 mmHg bất lợi sau 48 và 8 phút. Khi tự điều hòa còn, đợt ICP > 20 mmHg được dung nạp khoảng 233 phút so với 19 phút khi tự điều hòa suy giảm.",
    "ICP càng cao thì thời gian an toàn càng ngắn; trẻ em tổn thương ở ngưỡng thấp hơn, và tự điều hòa quyết định khả năng chịu đựng ICP cao. Nghiên cứu thăm dò, chưa phải khuyến cáo điều trị trực tiếp.",
    "https://doi.org/10.1007/s00134-015-3806-1")
bai("akerlund-2020-icp-lieu", "Thời gian và mức tăng ICP với kết cục chấn thương sọ não nặng: phân tích dữ liệu độ phân giải cao CENTER-TBI",
    "Åkerlund và cộng sự", "PLoS ONE", 2020, ["Áp lực nội sọ", "Tự điều hòa và CPPopt"],
    "227 người lớn. ICP khoảng 18 ± 4 mmHg là ngưỡng cường độ gắn với kết cục xấu; ICP > 22 mmHg kéo dài trên 5 phút hoặc > 16 mmHg trên 60 phút liên quan kết cục xấu với độ chắc chắn cao. Khi PRx > 0,3 (24,9% thời gian theo dõi) không tìm được ngưỡng ICP an toàn. Liều áp lực – thời gian trên 20 mmHg cao hơn ở nhóm kết cục xấu (232,9 so với 35,1 mmHg·giờ).",
    "Kết quả phù hợp ngưỡng 22 mmHg của BTF và cho thấy khả năng chịu đựng ICP phụ thuộc tự điều hòa, ủng hộ theo dõi PRx cùng ICP. Liên quan quan sát, không phải nhân quả.",
    "https://doi.org/10.1371/journal.pone.0243427")
bai("nourallah-2018-nguong-icp", "Ngưỡng ICP tới hạn thay đổi theo thời gian ở bệnh nhân chấn thương sọ não không mở sọ giải ép",
    "Nourallah và cộng sự", "Acta Neurochirurgica", 2018, ["Áp lực nội sọ"],
    "Hồi cứu 355 bệnh nhân tại Cambridge (2005–2016). Ngưỡng ICP chung cho tử vong 21,3 mmHg và cho kết cục xấu 20,5 mmHg; ngày 1 ngưỡng tử vong 24,7 mmHg, từ ngày 2 giảm xuống khoảng 15–20 mmHg. Ở người trên 55 tuổi, ngưỡng tử vong 14,7 mmHg so với 20,7 mmHg ở người trẻ hơn.",
    "Ngưỡng ICP gây hại có thể thấp hơn 22 mmHg sau ngày đầu và ở người cao tuổi, gợi ý cá thể hóa ngưỡng theo thời gian và bệnh nhân. Tác giả nhấn mạnh kết quả sơ bộ, chưa nên thay đổi ngưỡng điều trị hiện hành.",
    "https://doi.org/10.1007/s00701-018-3555-3")
bai("schneck-2020-hpi-khop-hang", "Quản lý huyết động theo phác đồ dựa trên HPI giảm tụt huyết áp trong thay khớp háng",
    "Schneck và cộng sự", "Journal of Clinical Monitoring and Computing", 2020, ["Huyết động", "Gây mê"],
    "Thử nghiệm ngẫu nhiên khả thi, 99 bệnh nhân thay khớp háng (25 HPI, 24 chứng đồng thời, 50 chứng lịch sử). Tỷ lệ bệnh nhân tụt huyết áp 48% so với 87,5% và 80%; số đợt trung vị 0 so với 5 và 2; tỷ lệ thời gian tụt huyết áp trung vị 0% so với 6% và 7% thời gian gây mê (p < 0,001).",
    "HPI kết hợp phác đồ điều trị theo đích giảm cả tần suất và thời gian tụt huyết áp trong mổ thay khớp háng. Nghiên cứu khả thi một trung tâm, có nhóm chứng lịch sử.",
    "https://doi.org/10.1007/s10877-019-00433-6")
bai("pozzebon-2018-nirs-ecmo", "NIRS não ở bệnh nhân người lớn chạy ECMO tĩnh mạch – động mạch",
    "Pozzebon và cộng sự", "Neurocritical Care", 2018, ["Oxy mô não"],
    "Hồi cứu 56 bệnh nhân VA-ECMO theo dõi bằng FORE-SIGHT Elite. Tụt bão hòa oxy não (rSO2 < 60% trên 5% thời gian theo dõi) gặp ở 74%; tụt bão hòa liên quan độc lập tử vong trong viện (OR 7,93) và gặp ở 94% bệnh nhân có biến chứng não cấp. rSO2 thấp nhất 52% dự báo biến chứng não với độ nhạy 71%, độ đặc hiệu 72%.",
    "Theo dõi rSO2 là công cụ hữu ích để giám sát não bệnh nhân VA-ECMO, phát hiện nhóm nguy cơ biến chứng thần kinh và tử vong. Hồi cứu, cỡ mẫu nhỏ; chưa chứng minh điều trị theo NIRS cải thiện kết cục.",
    "https://doi.org/10.1007/s12028-018-0512-1")
bai("lealnoval-2006-truyen-mau-pbto2", "Truyền hồng cầu làm tăng oxy mô não ở mức độ khác nhau ở bệnh nhân chấn thương sọ não nặng",
    "Leal-Noval và cộng sự", "Intensive Care Medicine", 2006, ["Oxy mô não"],
    "60 bệnh nhân chấn thương sọ não nặng thiếu máu (Hb < 100 g/L) được truyền 1–2 đơn vị hồng cầu, theo dõi PtiO2. Sau 3 giờ PtiO2 tăng ở 78,3% bệnh nhân (đỉnh tăng trung bình 26,2%), sau 24 giờ còn tăng ở 50%. Mọi bệnh nhân có PtiO2 nền < 15 mmHg đều tăng PtiO2 so với 74,5% nhóm nền ≥ 15 mmHg.",
    "Truyền máu cải thiện oxy mô não ở mức khác nhau giữa bệnh nhân; PbtO2 nền thấp giúp chọn người hưởng lợi nhiều nhất. Nghiên cứu quan sát, sơ bộ, chưa đo lưu lượng máu não.",
    "https://doi.org/10.1007/s00134-006-0376-2")
bai("dhar-2017-truyen-mau-sah", "Truyền hồng cầu cải thiện cung cấp oxy não trong xuất huyết dưới nhện",
    "Dhar và cộng sự", "Critical Care Medicine", 2017, ["Oxy mô não"],
    "52 bệnh nhân xuất huyết dưới nhện có nguy cơ thiếu máu não muộn, truyền 1 đơn vị hồng cầu, chụp PET 15O trước và sau. Hb tăng từ 9,6 lên 10,8 g/dL; cung cấp oxy não toàn bộ tăng 10%; ở vùng dễ tổn thương tăng 16% và phân suất tách oxy giảm từ 0,49 xuống 0,44; số vùng dễ tổn thương giảm từ 9 xuống 4.",
    "Truyền máu cải thiện cung cấp oxy, ưu tiên vùng não dễ tổn thương, gợi ý chiến lược truyền máu hạn chế đồng loạt có thể chưa phù hợp với xuất huyết dưới nhện. Nghiên cứu sinh lý, hiệu ứng khiêm tốn, chưa chứng minh lợi ích lâm sàng.",
    "https://doi.org/10.1097/CCM.0000000000002266")
bai("agrawal-2016-icp-an-do", "Phân tích điểm xu hướng về tác động của theo dõi ICP xâm lấn lên kết cục sau chấn thương sọ não nặng",
    "Agrawal và cộng sự", "Journal of Neurotrauma", 2016, ["Áp lực nội sọ"],
    "Sổ bộ chấn thương sọ não nặng tại Ấn Độ, 1.345 bệnh nhân (497 có theo dõi ICP). Sau hiệu chỉnh điểm xu hướng, xác suất tử vong trong viện 0,247 khi có theo dõi ICP so với 0,320 khi không (chênh −0,073; p = 0,003); kết quả tương tự khi loại bệnh nhân mở sọ giải ép sớm. Kết cục chức năng 6 tháng ở người sống không khác biệt có ý nghĩa.",
    "Ở một nước thu nhập trung bình, theo dõi ICP gắn với giảm tử vong trong viện, bổ sung góc nhìn ngoài thử nghiệm BEST TRIP. Quan sát, chỉ 52% người sống có dữ liệu 6 tháng.",
    "https://doi.org/10.1089/neu.2015.4015")
bai("farahvar-2012-icp-tu-vong", "Tăng tử vong ở bệnh nhân chấn thương sọ não nặng được điều trị mà không theo dõi ICP",
    "Farahvar và cộng sự", "Journal of Neurosurgery", 2012, ["Áp lực nội sọ"],
    "Cơ sở dữ liệu 22 trung tâm chấn thương bang New York (2000–2009), 2.134 bệnh nhân; trong 1.446 bệnh nhân được điều trị hạ ICP, 1.202 có đầu đo ICP và 244 không. Sau hiệu chỉnh tuổi, GCS, tụt huyết áp và CT, nhóm có theo dõi ICP có tử vong 2 tuần thấp hơn (p = 0,02).",
    "Khi đã điều trị hạ áp lực nội sọ, điều trị nên được hướng dẫn bằng số đo ICP thay vì điều trị mù. Nghiên cứu quan sát.",
    "https://doi.org/10.3171/2012.7.JNS111816")
bai("dawes-2015-icp-ghep-cap", "Theo dõi ICP và tử vong trong viện ở chấn thương sọ não nặng: phân tích ghép cặp điểm xu hướng",
    "Dawes và cộng sự", "Journal of Trauma and Acute Care Surgery", 2015, ["Áp lực nội sọ"],
    "844 bệnh nhân chấn thương sọ não nặng tại 14 trung tâm (2009–2010), 46,0% được đặt đầu đo ICP. Tử vong chưa hiệu chỉnh 30,7% so với 45,7% (p < 0,001); sau ghép cặp điểm xu hướng, theo dõi ICP liên quan giảm 8,3 điểm phần trăm tử vong hiệu chỉnh.",
    "Theo dõi ICP còn được dùng dưới một nửa số bệnh nhân đủ chỉ định và gắn với tử vong thấp hơn sau hiệu chỉnh. Quan sát; cần xác định nhóm hưởng lợi nhiều nhất.",
    "https://stanfordhealthcare.org/publications/799/799117.html")
bai("lorente-2023-predict-h", "Tối ưu huyết động bằng HPI so với điều trị theo đích trong mổ bụng lớn: thử nghiệm ngẫu nhiên đa trung tâm Predict-H",
    "Lorente và cộng sự", "Frontiers in Anesthesiology", 2023, ["Huyết động", "Gây mê"],
    "80 bệnh nhân tại 5 bệnh viện Tây Ban Nha (40 HPI, 40 điều trị theo đích chuẩn), mù kép. TWA MAP < 65 mmHg trung vị 0 so với 0,06 mmHg (p = 0,015); thời gian MAP < 65 mmHg 0 so với 4,6 phút (p = 0,008); số đợt tụt huyết áp 0 so với 1. Biến chứng sau mổ 22,5% so với 32,5% (chưa có ý nghĩa thống kê); oxy mô và nguy cơ tổn thương thận không khác biệt.",
    "Phác đồ dựa trên HPI giảm thời gian và mức độ tụt huyết áp so với điều trị theo đích chuẩn. Kết cục phụ chưa đủ cỡ mẫu; cần thử nghiệm lớn hơn.",
    "https://doi.org/10.3389/fanes.2023.1193886")

# ---------- Đợt 17: nghiên cứu Việt Nam ----------
bai("phuong-2025-tap-huan-dd-icp", "Hiệu quả chương trình tập huấn điều dưỡng chăm sóc người bệnh có đặt thiết bị theo dõi áp lực nội sọ xâm lấn",
    "Đặng Lê Phương và cộng sự", "Tạp chí Y học Thành phố Hồ Chí Minh, tập 28, số 12", 2025, ["Áp lực nội sọ"],
    "Nghiên cứu bán thực nghiệm trước – sau trên 47 điều dưỡng Khoa Ngoại Thần kinh, Bệnh viện Đại học Y Dược TP.HCM (5/2024), chương trình 4 đợt theo Thông tư 26/2020/TT-BYT. Tỷ lệ điều dưỡng đạt chuẩn kiến thức tăng từ 15% lên 85%; tỷ lệ tự tin tăng từ 60% lên 95% (p < 0,001); mức hài lòng chung 87%.",
    "Tập huấn chuẩn hóa giúp điều dưỡng chăm sóc người bệnh có đầu đo ICP an toàn và tự tin hơn; bộ công cụ đánh giá dùng được trong đào tạo lâm sàng. Chưa có nhóm chứng, chưa đo trực tiếp thực hành.",
    "https://doi.org/10.32895/hcjm.m.2025.12.19", vn=True)
bai("duc-2025-tut-ha-khoi-me-bach-mai", "Các yếu tố tiên lượng tụt huyết áp sau khởi mê ở bệnh nhân cao tuổi phẫu thuật tiêu hóa",
    "Lê Hồng Đức và cộng sự", "Tạp chí Y học Việt Nam, số 2", 2025, ["Huyết động", "Gây mê"],
    "Thuần tập tiến cứu 321 bệnh nhân trên 60 tuổi gây mê toàn thân mổ tiêu hóa tại Bệnh viện Bạch Mai (4–9/2024). Tỷ lệ tụt huyết áp sau khởi mê 64,5%. Các yếu tố tiên lượng: ASA III, nhịn ăn uống trước mổ ≥ 5 giờ, Hb trước mổ ≥ 114 g/L, tiền sử tăng huyết áp, tiền sử bệnh gan.",
    "Gần hai phần ba bệnh nhân cao tuổi tụt huyết áp sau khởi mê, cho thấy nhu cầu theo dõi sát và chủ động phòng tụt huyết áp ở nhóm này tại Việt Nam. Trang công bố chưa nêu giá trị OR từng yếu tố.",
    "https://sti.vista.gov.vn/publication/view/d8f905389035e2e0a665af31bdf2d5f8-c5f2f9cd69162fa66d2e867f1d188e25-406559.html", vn=True)
bai("duat-2024-scvo2-nhi-tw", "Thay đổi ScvO2 ở trẻ em sau phẫu thuật tim mở tim bẩm sinh tại Bệnh viện Nhi Trung ương",
    "Trần Nhân Duật và cộng sự", "Tạp chí Y học Việt Nam, tập 536, số 2", 2024, ["Huyết động", "Nhi khoa"],
    "Nghiên cứu tiến cứu 117 trẻ dưới 5 tuổi sau mổ tim mở (4–9/2023). ScvO2 khi vào hồi sức 57,26 ± 14,42%, thấp nhất sau 6 giờ (54,42 ± 12,76%), tăng dần ở 12 giờ (59,06%) và 24 giờ (63,80%). Trẻ dưới 5 kg (61,5%) và nhóm RACHS-1 ≥ 3 có ScvO2 thấp hơn.",
    "Giai đoạn 6 giờ đầu sau mổ là thời điểm cung cấp oxy dễ mất cân bằng nhất, nhất là ở trẻ nhỏ cân và phẫu thuật phức tạp; gợi ý giá trị của theo dõi bão hòa oxy tĩnh mạch liên tục. Cỡ mẫu giữa phần tóm tắt tiếng Việt và tiếng Anh chưa khớp.",
    "https://nsti.vista.gov.vn/publication/download/hE/qFnsXCjqFCjqF.html", vn=True)

# ---------- Đợt 18: ngưỡng kinh điển, huyết áp cá thể hóa, guideline nhi ----------
bai("sorrentino-2012-nguong-prx", "Ngưỡng tới hạn của phản ứng mạch não sau chấn thương sọ não",
    "Sorrentino và cộng sự", "Neurocritical Care", 2012, ["Tự điều hòa và CPPopt", "Áp lực nội sọ"],
    "Cơ sở dữ liệu Cambridge, 459 bệnh nhân. Ngưỡng phân tách tốt nhất: PRx 0,25 cho sống/tử vong và 0,05 cho kết cục thuận lợi; CPP 70 mmHg và ICP 22 mmHg cho cả hai kết cục. Ngưỡng ICP cho kết cục thuận lợi thấp hơn (18 mmHg) ở nữ và người trên 55 tuổi. Tuổi, GCS, ICP và PRx liên quan độc lập với tử vong và kết cục xấu.",
    "Nghiên cứu nền cho các ngưỡng PRx dùng rộng rãi hiện nay (0,25 và 0,05) và cho ngưỡng ICP 22 mmHg của BTF 2016; gợi ý nhóm cao tuổi và nữ dễ tổn thương hơn với tăng ICP. Một trung tâm, hồi cứu.",
    "https://doi.org/10.1007/s12028-011-9630-8")
bai("wesselink-2018-ioh-review", "Tụt huyết áp trong mổ và nguy cơ kết cục bất lợi sau mổ: tổng quan hệ thống",
    "Wesselink và cộng sự", "British Journal of Anaesthesia", 2018, ["Huyết động", "Gây mê"],
    "Tổng quan 42 nghiên cứu về các định nghĩa tụt huyết áp tuyệt đối và tương đối sau mổ ngoài tim. Nguy cơ tổn thương cơ quan tăng khi MAP < 80 mmHg kéo dài ≥ 10 phút và khi MAP < 70 mmHg trong thời gian ngắn hơn; nguy cơ tăng theo thời gian với MAP < 65–60 mmHg và với bất kỳ phơi nhiễm nào dưới 55–50 mmHg.",
    "Tổn thương cơ quan có thể bắt đầu ở mức huyết áp cao hơn ngưỡng 65 mmHg thường dùng, và nguy cơ tăng dần khi huyết áp càng thấp; cơ sở cho theo dõi liên tục và phòng tụt huyết áp chủ động. Các nghiên cứu gốc hồi cứu, định nghĩa không đồng nhất.",
    "https://researchinformation.umcutrecht.nl/en/publications/intraoperative-hypotension-and-the-risk-of-postoperative-adverse-/")
bai("futier-2017-inpress", "INPRESS: quản lý huyết áp cá thể hóa so với chuẩn và rối loạn chức năng cơ quan sau mổ lớn ở bệnh nhân nguy cơ cao",
    "Futier và cộng sự", "JAMA", 2017, ["Huyết động", "Gây mê"],
    "Thử nghiệm ngẫu nhiên đa trung tâm tại 9 bệnh viện Pháp, 292 bệnh nhân phân tích. Nhóm cá thể hóa (huyết áp tâm thu trong khoảng 10% so với giá trị nền, truyền noradrenaline liên tục) có tỷ lệ SIRS kèm rối loạn chức năng cơ quan đến ngày 7 là 38,1% so với 51,7% (RR hiệu chỉnh 0,73); rối loạn chức năng cơ quan đến ngày 30 46,3% so với 63,4% (HR 0,66); rối loạn chức năng thận 32,7% so với 49,0%.",
    "Giữ huyết áp gần mức nền của từng bệnh nhân giảm biến chứng cơ quan sau mổ lớn; muốn làm được cần theo dõi huyết áp liên tục và xử trí sớm. Tử vong 30 ngày và thời gian nằm viện không khác biệt; hiệu quả nhỏ hơn mức thử nghiệm dự kiến.",
    "https://doi.org/10.1001/jama.2017.14172")
bai("kochanek-2019-btf-nhi", "Hướng dẫn quản lý chấn thương sọ não nặng trẻ em, phiên bản 3 (Brain Trauma Foundation 2019)",
    "Kochanek và cộng sự", "Pediatric Critical Care Medicine", 2019, ["Guideline", "Áp lực nội sọ", "Nhi khoa"],
    "Cập nhật từ 48 nghiên cứu mới, 22 khuyến cáo (9 mới hoặc sửa đổi). Gợi ý theo dõi ICP để cải thiện kết cục (mức III); điều trị nhắm ICP dưới 20 mmHg; duy trì CPP tối thiểu 40 mmHg; nếu theo dõi oxy mô não, duy trì PbtO2 trên 10 mmHg. Kèm thuật toán điều trị hai bậc dựa trên đồng thuận.",
    "Hướng dẫn chuẩn cho hồi sức chấn thương sọ não nặng ở trẻ em, khẳng định vai trò theo dõi ICP và đưa PbtO2 vào nhóm theo dõi nâng cao. Phần lớn khuyến cáo ở mức III do bằng chứng còn hạn chế.",
    "https://doi.org/10.1097/PCC.0000000000001736")
bai("greenberg-2022-aha-ich", "Hướng dẫn AHA/ASA 2022 về quản lý xuất huyết não tự phát: theo dõi thần kinh xâm lấn và ICP",
    "Greenberg và cộng sự", "Stroke", 2022, ["Guideline", "Áp lực nội sọ"],
    "Mục 5.5: dẫn lưu não thất cho bệnh nhân xuất huyết não hoặc xuất huyết não thất có não úng thủy làm giảm ý thức để giảm tử vong (COR 1, LOE B-NR); ở bệnh nhân xuất huyết não trung bình – nặng có giảm ý thức (GCS ≤ 8), có thể cân nhắc theo dõi và điều trị ICP để giảm tử vong và cải thiện kết cục (COR 2b, LOE B-NR); liệu pháp thẩm thấu liều bolus có thể cân nhắc để hạ ICP tạm thời; không dùng corticoid để điều trị tăng ICP.",
    "Hướng dẫn hiện hành của Mỹ xếp theo dõi và điều trị ICP vào nhóm có thể cân nhắc ở xuất huyết não hôn mê, bổ sung cho các dữ liệu quan sát như SYNAPSE-ICU. Mức bằng chứng còn từ nghiên cứu không ngẫu nhiên.",
    "https://doi.org/10.1161/STR.0000000000000407")

# ---------- Đợt 19: dP/dt động mạch (HPI), oxy hóa não ----------
bai("ostadal-2019-dpdt-suy-tim", "dP/dtmax động mạch đo liên tục để theo dõi co bóp thất trái ở bệnh nhân suy tim cấp",
    "Ostadal và cộng sự", "Critical Care", 2019, ["Huyết động"],
    "Nghiên cứu tiến cứu thí điểm 48 bệnh nhân suy tim cấp tại hồi sức tim mạch. dP/dtmax động mạch quay (nền tảng EV1000 với phần mềm HPI) tương quan với dP/dtmax thất trái đo bằng siêu âm Doppler dòng hở hai lá: r = 0,70 (KTC 95% 0,51–0,82). Tương quan chặt hơn khi sức cản mạch hệ thống cao (r = 0,91) và khi cung lượng tim thấp dưới 6 L/phút (r = 0,81).",
    "Chỉ số dP/dt trên ống động mạch có thể dùng theo dõi xu hướng co bóp thất trái, nhất là trong tình huống cung lượng thấp, sức cản cao như sốc tim. Tương quan yếu khi cung lượng tim hoặc thể tích nhát bóp cao; cỡ mẫu nhỏ, đo một thời điểm, tác giả đề nghị thử nghiệm lớn hơn.",
    "https://doi.org/10.1186/s13054-019-2654-8")
bai("monge-garcia-2018-dpdt-dong-vat", "So sánh dP/dtmax thất trái và động mạch trong đánh giá chức năng tâm thu dưới các điều kiện tải và co bóp khác nhau",
    "Monge García và cộng sự", "Critical Care", 2018, ["Huyết động"],
    "Nghiên cứu trên 10 lợn gây mê, thay đổi lần lượt hậu tải, tiền tải và co bóp (esmolol, dobutamine). Độ đàn hồi cuối tâm thu (Ees) là yếu tố chính quyết định cả dP/dtmax thất trái lẫn dP/dtmax động mạch đùi và quay. Esmolol giảm dP/dtmax thất trái 53%, dobutamine tăng 83%; dP/dtmax động mạch thấp hơn thất trái (chênh 625 mmHg/s ở động mạch quay) nhưng thay đổi cùng chiều.",
    "Cơ sở sinh lý cho việc dùng dP/dtmax động mạch như chỉ số theo dõi xu hướng co bóp theo thời gian thực. Nghiên cứu trên động vật khỏe, chưa đánh giá sốc nhiễm khuẩn hay bệnh van động mạch chủ; giá trị tuyệt đối khác giá trị thất trái.",
    "https://doi.org/10.1186/s13054-018-2260-1")
bai("ghosh-2016-oxy-cao-chuyen-hoa", "Tăng oxy hít vào làm tăng chuyển hóa ái khí sau tổn thương não cấp",
    "Ghosh, Highton và cộng sự", "Journal of Cerebral Blood Flow & Metabolism", 2016, ["Oxy mô não"],
    "16 bệnh nhân tổn thương não cấp thở máy (7 chấn thương sọ não, 8 xuất huyết dưới nhện, 1 xuất huyết não), 24–72 giờ sau tổn thương; FiO2 tăng lên 0,6 rồi 1,0. PbtO2 tăng 30,9 mmHg ở FiO2 1,0; tỷ lệ lactate/pyruvate vi thẩm phân giảm 3,07 và vẫn thấp khi về FiO2 nền; oxy hóa cytochrome c oxidase (đo bằng quang phổ cận hồng ngoại) tăng; CMRO2 ước tính 107,5% so với nền.",
    "Một phần mô não có thể bị giới hạn chuyển hóa do thiếu oxy ngay cả khi PbtO2 trên ngưỡng thiếu máu kinh điển; củng cố giá trị theo dõi PbtO2 đa thông số. Cỡ mẫu nhỏ, can thiệp ngắn; tác giả lưu ý tác hại tiềm tàng của tăng oxy.",
    "https://doi.org/10.1177/0271678X16679171")
bai("steiner-2002-cppopt", "Theo dõi liên tục phản ứng áp lực mạch não cho phép xác định CPP tối ưu ở bệnh nhân chấn thương sọ não",
    "Steiner và cộng sự", "Critical Care Medicine", 2002, ["Tự điều hòa và CPPopt"],
    "114 bệnh nhân chấn thương sọ não (1997–2000), 13.633 giờ dữ liệu MAP và ICP; PRx tính trực tuyến. CPPopt xác định được ở 68 bệnh nhân (60%). Ở bệnh nhân có CPP trung bình dưới CPPopt, kết cục 6 tháng tương quan với khoảng chênh CPP − CPPopt (r = 0,53, p < 0,001); ở nhóm có CPP trên CPPopt, r = −0,40 (p < 0,05).",
    "Nghiên cứu đầu tiên đưa ra khái niệm CPPopt: bệnh nhân được duy trì CPP gần CPPopt của chính mình có kết cục tốt hơn. Nền tảng cho các nghiên cứu CPPopt và thử nghiệm COGiTATE sau này. Hồi cứu dữ liệu thu thập tiến cứu, một trung tâm; không tìm được CPPopt ở khoảng 40% bệnh nhân.",
    "https://doi.org/10.1097/00003246-200204000-00002")
bai("spiotta-2010-pbto2-tbi", "Điều trị theo oxy mô não và kết cục ở bệnh nhân chấn thương sọ não nặng",
    "Spiotta và cộng sự", "Journal of Neurosurgery", 2010, ["Oxy mô não", "Áp lực nội sọ"],
    "70 bệnh nhân được theo dõi ICP và PbtO2 (đích ICP < 20 mmHg, CPP > 60 mmHg và PbtO2 > 20 mmHg) so với 53 bệnh nhân chứng lịch sử chỉ theo dõi ICP. Tử vong 25,7% so với 45,3% (p < 0,05); kết cục ngắn hạn thuận lợi 64,3% so với 40% (p = 0,01). Trong nhóm PbtO2, tử vong liên quan PbtO2 trung bình thấp và thời gian PbtO2 dưới 20 và 15 mmHg dài hơn.",
    "Thêm PbtO2 vào ICP/CPP gắn với tử vong thấp hơn, nhất là khi thiếu oxy mô não được điều chỉnh; một trong các dữ liệu quan sát dẫn tới các thử nghiệm BOOST. Thiết kế so sánh với chứng lịch sử, không ngẫu nhiên.",
    "https://pure.psu.edu/en/publications/brain-tissue-oxygen-directed-management-and-outcome-in-patients-w/")
bai("veldeman-2020-inm-sah-nhe", "Điều trị thiếu máu não muộn ở xuất huyết dưới nhện độ nhẹ: vai trò của theo dõi thần kinh xâm lấn",
    "Veldeman và cộng sự", "Neurocritical Care", 2020, ["Oxy mô não"],
    "54 trong 135 bệnh nhân xuất huyết dưới nhện Hunt–Hess 1–2 có tiến triển xấu thứ phát; so sánh trước (28) và sau (26) khi áp dụng theo dõi PbtO2 (Neurovent-PTO) và vi thẩm phân. Sau áp dụng: nhồi máu im lặng 7,7% so với 28,6% (p = 0,048); nhồi máu do thiếu máu não muộn giảm (p = 0,027); số lần chụp CT trong giai đoạn nguy cơ 6,1 so với 9,8 (p = 0,003) và số lần vận chuyển bệnh nhân giảm. Chảy máu liên quan đầu dò 11,6%, không di chứng vĩnh viễn.",
    "Ở bệnh nhân không đánh giá lâm sàng được, theo dõi thần kinh xâm lấn giúp phát hiện và xử trí thiếu máu não muộn với ít chụp CT và vận chuyển hơn, có thể giảm nhồi máu. Phân bố GOSE chung không khác biệt có ý nghĩa; so sánh trước–sau, cỡ mẫu nhỏ, chênh lệch tỷ lệ can thiệp nội mạch giữa hai giai đoạn.",
    "https://doi.org/10.1007/s12028-020-01169-x")
bai("citerio-2004-neurovent-bench", "Đánh giá trên bàn thử nghiệm đầu đo ICP Neurovent-P: báo cáo kỹ thuật của nhóm BrainIT",
    "Citerio và cộng sự (BrainIT)", "Acta Neurochirurgica", 2004, ["Áp lực nội sọ"],
    "10 đầu đo Neurovent-P thử nghiệm tổng cộng 60 ngày, so với cột áp thủy tĩnh chuẩn. Khi kết nối monitor hồi sức, mọi catheter hiển thị 0 ± 1 mmHg, không cần chỉnh trước khi đặt. Trôi điểm 0 sau 5 ngày trung bình 0,6 ± 0,9 mmHg (khoảng 0–2 mmHg); ở áp suất tĩnh 20 mmHg, giá trị đo 20,6 ± 0,8 mmHg. Thử nghiệm động 5–50 mmHg: R² = 0,997, sai lệch trung bình −0,66 ± 0,85 mmHg (giới hạn 95% từ −2 đến 1 mmHg).",
    "Đầu đo áp điện đặt nhu mô cho trôi điểm 0 rất nhỏ khi ghi liên tục dài ngày và đáp ứng động tốt trên dải áp lực rộng; là bước tiền đề cho đánh giá lâm sàng đa trung tâm. Kết quả trên bàn thử nghiệm, điều kiện lâm sàng khắt khe hơn.",
    "https://doi.org/10.1007/s00701-004-0351-z")
bai("antes-2016-ptel-247", "Theo dõi áp lực nội sọ không dây với Neurovent-P-tel: kinh nghiệm trên 247 bệnh nhân",
    "Antes và cộng sự", "World Neurosurgery", 2016, ["Áp lực nội sọ"],
    "247 bệnh nhân được cấy đầu đo nhu mô không dây qua lỗ khoan trán: 123 nghi ngờ và 124 đã biết rối loạn áp lực nội sọ. Hệ thống gồm cảm biến cấy thụ động, ăng-ten chủ động và monitor lưu trữ, ghi 1 Hz hoặc 5 Hz. Ở tần số 5 Hz, phân tích được hồ sơ ICP dài ngày gồm giá trị trung bình, đỉnh dương và âm, sóng chậm bệnh lý và biên độ mạch; giúp xác nhận não úng thủy áp lực bình thường, tăng áp lực nội sọ lành tính, rối loạn chức năng shunt và dẫn lưu quá mức, đồng thời theo dõi sau mổ và chỉnh van shunt.",
    "Theo dõi ICP không dây dài ngày là công cụ chẩn đoán có giá trị và hiệu quả ở bệnh nhân chọn lọc, nhất là não úng thủy và bệnh nhân mang shunt; có thể đo lặp lại mà không cần đặt lại đầu đo. Báo cáo kinh nghiệm một trung tâm, không có nhóm so sánh.",
    "https://doi.org/10.1016/j.wneu.2016.03.096")

# ---------- Đợt 20: PbtO2 nhi, nhiệt độ não ----------
bai("figaji-2009-pbto2-nhi", "Theo dõi oxy mô não ở trẻ em chấn thương sọ não nặng, phần 1: liên quan với kết cục",
    "Figaji và cộng sự", "Child's Nervous System", 2009, ["Oxy mô não", "Nhi khoa"],
    "Nghiên cứu quan sát tiến cứu 52 trẻ dưới 15 tuổi chấn thương sọ não nặng, theo dõi liên tục PbtO2 và ICP. 77% kết cục thuận lợi, tử vong 9,6%. Trong phân tích đa biến, các chỉ số PbtO2 liên quan độc lập mạnh nhất với kết cục xấu; PbtO2 dưới 5 mmHg kéo dài trên 1 giờ có OR hiệu chỉnh 27,4 (KTC 95% 1,9–391). Sau khi hiệu chỉnh theo PbtO2, không biến số nào khác liên quan độc lập với tử vong.",
    "Ở trẻ em, PbtO2 thấp là yếu tố tiên lượng độc lập và mạnh hơn các chỉ số kinh điển như ICP, CPP; cơ sở cho khuyến cáo theo dõi PbtO2 trong hướng dẫn BTF nhi. Cỡ mẫu nhỏ, khoảng tin cậy rất rộng.",
    "https://doi.org/10.1007/s00381-009-0822-x")
bai("addis-2021-nhiet-do-nao-sah", "Điều hòa nhiệt độ não ở bệnh nhân xuất huyết dưới nhện độ nặng: nghiên cứu theo dõi thần kinh đa phương thức",
    "Addis và cộng sự", "Journal of Cerebral Blood Flow & Metabolism", 2021, ["Oxy mô não"],
    "46 bệnh nhân xuất huyết dưới nhện độ nặng tại Innsbruck, đo nhiệt độ não bằng đầu dò nhu mô NEUROVENT-P-TEMP kèm ICP, nhiệt độ trung tâm qua sonde bàng quang. Nhiệt độ não tương quan chặt với nhiệt độ trung tâm (r = 0,948) và cao hơn trong 73,7% thời gian (chênh trung vị +0,18 °C). Chênh lệch trên 0,2 °C liên quan nguy cơ rối loạn chức năng ty thể thấp hơn (OR 0,2) và kết cục tốt sau 3 tháng (OR hiệu chỉnh 1,6; KTC 95% 1–2,5).",
    "Chênh nhiệt độ não – trung tâm có thể phản ánh hoạt động chuyển hóa não còn bảo tồn; đo nhiệt độ não trực tiếp bổ sung thông tin ngoài nhiệt độ trung tâm. Một trung tâm, cỡ mẫu nhỏ, chỉ bệnh nhân độ nặng.",
    "https://pmc.ncbi.nlm.nih.gov/articles/PMC7812508/")
bai("rossi-2001-nhiet-do-nao-icp", "Nhiệt độ não, nhiệt độ trung tâm và áp lực nội sọ trong tổn thương não cấp",
    "Rossi, Stocchetti và cộng sự", "Journal of Neurology, Neurosurgery & Psychiatry", 2001, ["Áp lực nội sọ"],
    "20 bệnh nhân tổn thương não cấp (10 chấn thương sọ não nặng, 8 xuất huyết dưới nhện), đo nhiệt độ não và ICP bằng catheter não thất, nhiệt độ trung tâm ở động mạch phổi. Sốt rất thường gặp: 73% số đo nhiệt độ não ≥ 38 °C so với 57,5% nhiệt độ trung tâm. Nhiệt độ não cao hơn trung tâm trung bình 0,3 °C (tối đa 2,3 °C), chênh lệch tăng từ 0,16 lên 0,41 °C ở đỉnh sốt. Khi nhiệt độ não tăng, ICP tăng từ 14,9 lên 22 mmHg (p < 0,05).",
    "Nhiệt độ trung tâm có thể đánh giá thấp nhiệt độ não đúng vào lúc nhiệt độ ảnh hưởng ICP nhiều nhất; lý do để theo dõi nhiệt độ não trực tiếp và kiểm soát sốt chủ động. Cỡ mẫu nhỏ, một trung tâm.",
    "https://doi.org/10.1136/jnnp.71.4.448")
bai("bogossian-2024-sot-meta", "Ảnh hưởng của sốt lên kết cục bệnh nhân tổn thương não cấp không do thiếu oxy: tổng quan hệ thống và phân tích gộp",
    "Gouvêa Bogossian, Salvagno và cộng sự", "Critical Care", 2024, ["Áp lực nội sọ"],
    "180 nghiên cứu (khoảng 460.800 bệnh nhân chấn thương sọ não, đột quỵ, xuất huyết não, xuất huyết dưới nhện). Sốt liên quan kết cục thần kinh xấu (OR gộp 2,37; KTC 95% 2,08–2,71), tử vong (OR 1,31), thiếu máu não muộn (OR 1,96), nhồi máu lớn (OR 2,94) và khối máu tụ lớn (OR 2,38).",
    "Sốt là yếu tố gây tổn thương thứ phát phổ biến và có hại sau tổn thương não cấp; ủng hộ theo dõi nhiệt độ sát sao trong hồi sức thần kinh. Phần lớn là nghiên cứu hồi cứu, dị biệt rất cao; lợi ích của đích thân nhiệt bình thường cho mọi bệnh nhân cần nghiên cứu riêng.",
    "https://doi.org/10.1186/s13054-024-05132-6")

# ---------- Đợt 21: điều trị theo đích trong mổ tim, AKI, ICP xuất huyết não thất ----------
bai("kapoor-2017-gdt-opcab", "Điều trị theo đích cải thiện kết cục bệnh nhân tim nguy cơ cao mổ bắc cầu chủ vành không dùng tuần hoàn ngoài cơ thể",
    "Kapoor và cộng sự", "Annals of Cardiac Anaesthesia", 2017, ["Huyết động", "Gây mê"],
    "Thử nghiệm ngẫu nhiên đa trung tâm tại Ấn Độ, bệnh nhân EuroSCORE ≥ 3 mổ OPCAB; phân tích 66 nhóm điều trị theo đích (FloTrac, catheter đo ScvO2 liên tục, nền tảng EV1000) và 76 nhóm chứng. Thời gian nằm viện 5,61 so với 7,42 ngày, nằm ICU 2,53 so với 4,20 ngày (cùng p < 0,001); thời gian dùng thuốc trợ tim ngắn hơn (p = 0,005). ScvO2 và chỉ số tim tương quan nghịch với thời gian nằm viện.",
    "Tối ưu huyết động theo đích bằng theo dõi cung lượng tim và ScvO2 liên tục rút ngắn nằm viện và nằm ICU ở bệnh nhân mổ tim nguy cơ cao. Tử vong, suy thận và thời gian thở máy không khác biệt có ý nghĩa; không làm mù được, khoảng 13% bệnh nhân bị loại sau phân nhóm.",
    "https://doi.org/10.4103/0971-9784.197842")
bai("kapoor-2016-gdt-cabg", "Điều trị theo đích chu phẫu ở bệnh nhân tim nguy cơ cao mổ bắc cầu chủ vành: nghiên cứu kết cục lâm sàng và dấu ấn sinh học",
    "Kapoor và cộng sự", "Annals of Cardiac Anaesthesia", 2016, ["Huyết động", "Gây mê"],
    "Thử nghiệm ngẫu nhiên đa trung tâm 130 bệnh nhân EuroSCORE ≥ 3 mổ bắc cầu có tuần hoàn ngoài cơ thể (phân tích 60 mỗi nhóm). Nhóm điều trị theo đích dùng FloTrac theo dõi chỉ số tim và catheter ScvO2 liên tục, với đích CI 2,5–4,2 L/phút/m², SVV dưới 10%, ScvO2 trên 70%. Thời gian thở máy (18,05 so với 19,89 giờ), nằm ICU và nằm viện ngắn hơn có ý nghĩa; lactate giảm sớm từ giờ thứ 6 tại ICU (nhóm chứng đến giờ 12); BNP và NGAL thấp hơn.",
    "Điều trị theo đích kéo dài từ trong mổ sang ICU giúp phục hồi tưới máu sớm hơn và giảm dấu ấn tổn thương tim, thận. Tử vong và biến chứng khác không khác biệt; nhóm can thiệp được truyền thêm dịch và chỉnh thuốc trợ tim nhiều hơn.",
    "https://pesquisa.bvsalud.org/gim/resource/ar/sea-180926")
bai("giglio-2019-gdt-aki", "Điều trị huyết động theo đích và tổn thương thận sau mổ: phân tích gộp cập nhật kèm phân tích tuần tự thử nghiệm",
    "Giglio và cộng sự", "Critical Care", 2019, ["Huyết động", "Gây mê"],
    "65 thử nghiệm ngẫu nhiên, 9.308 bệnh nhân phẫu thuật. Tổn thương thận cấp sau mổ 6,84% ở nhóm điều trị theo đích so với 9,01% nhóm chứng (OR 0,64; KTC 95% 0,62–0,87), không dị biệt thống kê; phân tích tuần tự thử nghiệm xác nhận kết quả. Lợi ích rõ ở bệnh nhân nguy cơ cao (OR 0,72), mổ bụng lớn (OR 0,78), mổ chỉnh hình (OR 0,51), khi đích là cung lượng tim hoặc cung cấp oxy và khi phối hợp dịch với thuốc trợ tim (OR 0,73).",
    "Tối ưu cung lượng tim và cung cấp oxy chu phẫu giảm khoảng một phần ba nguy cơ tổn thương thận, nhất là ở bệnh nhân nguy cơ cao; lý do để theo dõi cung lượng tim liên tục trong mổ lớn. Dị biệt về công cụ theo dõi, đích và định nghĩa AKI giữa các thử nghiệm.",
    "https://doi.org/10.1186/s13054-019-2516-4")
bai("ziai-2019-icp-ivh-clear3", "Tăng áp lực nội sọ và giảm CPP ở xuất huyết não thất do tăng huyết áp: tần suất và liên quan với kết cục (CLEAR III)",
    "Ziai và cộng sự", "Critical Care Medicine", 2019, ["Áp lực nội sọ"],
    "Phân tích định trước từ thử nghiệm CLEAR III, 499 bệnh nhân dẫn lưu não thất tại 73 trung tâm. 72,8% bệnh nhân có ít nhất một lần ICP trên 20 mmHg. ICP trên 20 mmHg liên quan tử vong ngày 30 (OR 1,48) và ICP trên 30 mmHg (OR 2,47); CPP dưới 60 mmHg liên quan tử vong ngày 30 (OR 2,82), CPP dưới 65 mmHg liên quan tử vong và mRS xấu ngày 180. Cả mức độ và thời gian của các tổn thương này đều liên quan tử vong.",
    "Tăng ICP và giảm CPP thường gặp ở xuất huyết não thất nặng và liên quan kết cục, trong đó gánh nặng CPP thấp có thể quan trọng hơn ICP; ủng hộ theo dõi liên tục cả ICP lẫn CPP. Quan sát, số đo ngắt quãng mỗi 4 giờ, tác giả xem là kết quả tạo giả thuyết.",
    "https://doi.org/10.1097/CCM.0000000000003848")

# ---------- Đợt 22: chỉ số động (PPV/SVV) dẫn đường bù dịch, CPPopt khi nâng huyết áp ----------
bai("benes-2014-gdft-dong-meta", "Hiệu quả của bù dịch theo đích dựa trên chỉ số động lên kết cục sau mổ: phân tích gộp các thử nghiệm ngẫu nhiên",
    "Benes, Giglio, Brienza, Michard", "Critical Care", 2014, ["Huyết động", "Gây mê"],
    "14 thử nghiệm ngẫu nhiên, 961 bệnh nhân phẫu thuật; chỉ số dùng gồm SVV (8 nghiên cứu), PPV (4), SPV và PVI, ngưỡng kích hoạt khoảng 9–13%. Bù dịch theo chỉ số động giảm biến chứng chung (OR 0,51; KTC 95% 0,34–0,75), biến chứng nhiễm trùng (OR 0,45), tim mạch (OR 0,55), tiêu hóa – gan (OR 0,56) và rút ngắn nằm ICU 0,75 ngày.",
    "Dùng SVV/PPV để quyết định truyền dịch trong mổ giảm khoảng một nửa nguy cơ biến chứng; chỉ số động có thể thay thế các phác đồ dựa trên lưu lượng. Thử nghiệm nhỏ, dị biệt về phác đồ; một số tác giả có liên quan nhà sản xuất thiết bị.",
    "https://doi.org/10.1186/s13054-014-0584-z")
bai("lopes-2007-ppv-gdt", "Bù dịch theo đích dựa trên biến thiên áp lực mạch trong phẫu thuật nguy cơ cao: thử nghiệm ngẫu nhiên thí điểm",
    "Lopes và cộng sự", "Critical Care", 2007, ["Huyết động", "Gây mê"],
    "33 bệnh nhân phẫu thuật nguy cơ cao (17 can thiệp, 16 chứng). Nhóm can thiệp truyền dịch để đưa ΔPP từ 22% xuống dưới 10%. Biến chứng mỗi bệnh nhân 1,4 so với 3,9 (p = 0,015); tỷ lệ có biến chứng 41% so với 75%; thời gian thở máy trung vị 1 so với 5 ngày, nằm ICU 3 so với 9 ngày, nằm viện 7 so với 17 ngày (p < 0,01).",
    "Thử nghiệm kinh điển cho thấy tối ưu dịch theo PPV trong mổ có thể giảm mạnh biến chứng và thời gian nằm viện. Cỡ mẫu nhỏ, dừng sớm sau phân tích giữa kỳ nên có thể phóng đại hiệu quả; nhóm chứng không theo phác đồ dịch chuẩn.",
    "https://doi.org/10.1186/cc6117")
bai("malbouisson-2017-ppv-da-trung-tam", "Bù dịch theo đích dựa trên biến thiên áp lực mạch trong phẫu thuật nguy cơ cao: nghiên cứu thực hành đa trung tâm",
    "Malbouisson và cộng sự", "BMC Anesthesiology", 2017, ["Huyết động", "Gây mê"],
    "Nghiên cứu trước – sau tại 3 bệnh viện Brazil, 256 bệnh nhân (ghép điểm xu hướng 84 mỗi nhóm), ngưỡng PPV 10%. Thời gian nằm viện sau mổ 8 so với 11 ngày (HR 0,6); biến chứng và tử vong gộp OR 0,59; tỷ lệ truyền máu 24 giờ đầu 13,1% so với 32,1%; còn thở máy ở giờ 24: 3,2% so với 9,7%; dịch tinh thể trong mổ ít hơn (4.500 so với 5.000 mL).",
    "Áp dụng PPV vào thực hành thường quy ở nhiều trung tâm vẫn rút ngắn nằm viện và giảm biến chứng, đồng thời không làm tăng lượng dịch. Không ngẫu nhiên, không làm mù; tử vong không khác biệt có ý nghĩa.",
    "https://doi.org/10.1186/s12871-017-0356-9")
bai("kranawetter-2024-cppopt-nang-huyet-ap", "CPP tối ưu khi nâng huyết áp điều trị và ảnh hưởng lên nhồi máu muộn, kết cục sau xuất huyết dưới nhện",
    "Kranawetter, Malinova và cộng sự", "Scientific Reports", 2024, ["Tự điều hòa và CPPopt"],
    "93 bệnh nhân xuất huyết dưới nhện có theo dõi ICP và huyết áp xâm lấn (58 được nâng huyết áp điều trị). Xác định được CPPopt dạng đường cong lõm ở 76,9% trường hợp; CPPopt trung vị khi nâng huyết áp 103 mmHg. Bệnh nhân nhồi máu muộn có 57% thời gian nâng huyết áp với CPP dưới CPPopt, so với 33% ở nhóm không nhồi máu; thời gian dưới CPPopt tương quan với nhồi máu (r = 0,39) và độ lệch CPP − CPPopt tương quan với mRS.",
    "CPPopt có thể dẫn đường cho liệu pháp nâng huyết áp trong co thắt mạch: nâng chưa tới CPPopt gắn với nhồi máu muộn nhiều hơn. Hồi cứu, một trung tâm, chỉ định nâng huyết áp không theo phác đồ cố định.",
    "https://doi.org/10.1038/s41598-024-82507-3")

# ---------- Đợt 23: HPI dẫn đường điều trị ----------
bai("tsoumpa-2021-hpi-gdht", "HPI tích hợp trong phác đồ điều trị huyết động theo đích ở phẫu thuật nguy cơ trung bình và cao",
    "Tsoumpa và cộng sự", "Journal of Clinical Medicine", 2021, ["Huyết động", "Gây mê"],
    "Thử nghiệm ngẫu nhiên một trung tâm tại Athens, 99 bệnh nhân phân tích (49 HPI, 50 chứng), chủ yếu mổ tiêu hóa và gan mật. TWA của MAP dưới 65 mmHg 0,16 so với 0,50 mmHg (p = 0,0003); thời gian tụt huyết áp 8,7 so với 24,2 phút; số cơn tụt huyết áp 26 so với 73. Bác sĩ xử trí theo 91% cảnh báo HPI; lượng dịch tương đương; biến chứng, thời gian nằm viện và tử vong không khác biệt.",
    "Đưa HPI vào phác đồ huyết động theo đích giảm khoảng hai phần ba gánh nặng tụt huyết áp trong mổ. Nhóm HPI có thời gian tăng huyết áp dài hơn, tác giả cho là do xử trí quá mức và khuyến nghị tinh chỉnh phác đồ; một trung tâm, không đủ lực cho kết cục lâm sàng.",
    "https://doi.org/10.3390/jcm10245884")
bai("yoshikawa-2024-hpi-vs-flotrac", "HPI so với điều trị huyết động theo đích kinh điển để giảm tụt huyết áp trong mổ ngoài tim: thử nghiệm ngẫu nhiên",
    "Yoshikawa và cộng sự", "Journal of Clinical Anesthesia", 2024, ["Huyết động", "Gây mê"],
    "Thử nghiệm ngẫu nhiên một trung tâm tại Sapporo, 64 người lớn mổ lớn ngoài tim; nhóm chứng điều trị theo đích bằng FloTrac, nhóm can thiệp thêm HPI (loại trừ dP/dt và Eadyn khỏi phác đồ để đánh giá riêng tác dụng của HPI). TWA vùng dưới ngưỡng 0,19 so với 0,66 mmHg (chênh trung vị −0,41; KTC 95% −0,69 đến −0,10; p = 0,005). Nhóm HPI dùng noradrenaline sớm hơn (40% so với 17%); lượng dịch và chế phẩm máu không khác biệt.",
    "HPI tự nó giảm gánh nặng tụt huyết áp so với điều trị theo đích đơn thuần, chủ yếu nhờ dùng thuốc co mạch sớm. Một trung tâm, cỡ mẫu nhỏ, chưa đánh giá kết cục lâm sàng.",
    "https://doi.org/10.1016/j.jclinane.2023.111348")
bai("szrama-2024-hpi-mo-bung", "Tần suất tụt huyết áp chu phẫu trong mổ bụng lớn khi theo dõi bằng phân tích sóng động mạch và HPI: phân tích hồi cứu",
    "Szrama và cộng sự", "Journal of Personalized Medicine", 2024, ["Huyết động", "Gây mê"],
    "123 bệnh nhân mổ bụng lớn tại Ba Lan: 61 theo dõi cung lượng tim qua sóng động mạch (FloTrac) và 62 có thêm thuật toán HPI. Thời gian tụt huyết áp trung bình 8,1 phút ở nhóm HPI so với 27,9 phút ở nhóm FloTrac (p = 0,000023); TWA tụt huyết áp cũng thấp hơn có ý nghĩa (p = 0,000009).",
    "Trong thực hành thường quy, bổ sung HPI vào theo dõi sóng động mạch giảm cả tần suất lẫn thời gian tụt huyết áp chu phẫu. Hồi cứu, một trung tâm, không ngẫu nhiên.",
    "https://doi.org/10.3390/jpm14020174")

# ---------- Đợt 24: theo dõi ICP/PbtO2 và tử vong ở quy mô lớn ----------
bai("alali-2013-icp-tqip", "Theo dõi áp lực nội sọ trong chấn thương sọ não nặng: kết quả từ chương trình TQIP của Hội Phẫu thuật viên Hoa Kỳ",
    "Alali và cộng sự", "Journal of Neurotrauma", 2013, ["Áp lực nội sọ"],
    "10.628 người lớn chấn thương sọ não nặng (GCS ≤ 8 có tổn thương nội sọ cấp) tại 155 trung tâm chấn thương Mỹ và Canada, 2009–2011; 17,6% được theo dõi ICP. Theo dõi ICP liên quan tử vong trong viện thấp hơn (OR hiệu chỉnh 0,44; KTC 95% 0,31–0,63). Ở cấp bệnh viện, nhóm bệnh viện dùng theo dõi ICP nhiều nhất có tử vong thấp hơn nhóm dùng ít nhất (OR 0,52).",
    "Dữ liệu sổ bộ lớn ủng hộ mở rộng theo dõi ICP ở chấn thương sọ não nặng. Hồi cứu, có thể còn nhiễu và sai lệch chọn bệnh; chỉ đánh giá tử vong trong viện, thiếu dữ liệu đồng tử.",
    "https://doi.org/10.1089/neu.2012.2802")
bai("nangunoori-2012-pbto2-tong-quan", "Điều trị dựa trên oxy mô não và kết cục sau chấn thương sọ não nặng: tổng quan hệ thống",
    "Nangunoori, Maloney-Wilensky, Stiefel và cộng sự", "Neurocritical Care", 2012, ["Oxy mô não"],
    "Tổng quan các nghiên cứu 1993–2010 so sánh điều trị theo ICP/CPP kết hợp PbtO2 với ICP/CPP đơn thuần; 4 nghiên cứu với 491 bệnh nhân vào phân tích cuối. Kết cục thuận lợi 61,2% ở nhóm có PbtO2 so với 41,9% ở nhóm chỉ ICP/CPP; điều trị dựa trên PbtO2 liên quan kết cục thuận lợi (OR 2,1; KTC 95% 1,4–3,1).",
    "Phối hợp PbtO2 với ICP/CPP gắn với kết cục tốt hơn; mức lợi ích tiềm năng lớn là cơ sở cho các thử nghiệm ngẫu nhiên lớn như BOOST-3 và BONANZA. Dữ liệu từ nghiên cứu quan sát với chứng lịch sử hoặc đồng thời.",
    "https://doi.org/10.1007/s12028-011-9621-9")
bai("gerber-2013-btf-tu-vong", "Giảm rõ rệt tử vong ở bệnh nhân chấn thương sọ não nặng khi tuân thủ hướng dẫn Brain Trauma Foundation",
    "Gerber, Chiu, Carney, Härtl, Ghajar", "Journal of Neurosurgery", 2013, ["Áp lực nội sọ", "Guideline"],
    "Dữ liệu 22 trung tâm chấn thương bang New York, 2001–2009. Tử vong 2 tuần do chấn thương sọ não nặng giảm từ 22% xuống 13%, song song với tăng tuân thủ hướng dẫn, đặc biệt các khuyến cáo theo dõi ICP và quản lý CPP. Tỷ lệ bệnh nhân có ICP trên 25 mmHg giảm từ 42% xuống 29% (p = 0,0001).",
    "Tuân thủ hướng dẫn, trong đó theo dõi ICP và quản lý CPP là trọng tâm, đi kèm giảm mạnh tử vong; ủng hộ triển khai phác đồ có theo dõi áp lực nội sọ. Nghiên cứu xu hướng theo thời gian, không chứng minh được quan hệ nhân quả.",
    "https://vivo.weill.cornell.edu/display/pubid24098983")
