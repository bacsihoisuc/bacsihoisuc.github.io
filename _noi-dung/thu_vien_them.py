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
