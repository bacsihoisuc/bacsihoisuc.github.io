#!/usr/bin/env python3
"""Sinh các trang HTML của Bác sĩ Hồi sức theo giao diện E."""
import os, sys
SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VER = "20261211b"
URL = "https://bacsihoisuc.github.io/"
FONTS = "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Literata:opsz,wght@7..72,500;7..72,700;7..72,800&display=swap"

def page(path, page_id, title, desc, body, scripts=(), extra_head="", root=None, og="chung"):
    depth = path.count("/")
    canon = path.replace("index.html", "") if path != "404.html" else ""
    root = root or ("../" * depth if depth else "./")
    full_title = "Bác sĩ Hồi sức · Hồi sức và Gây mê" if page_id == "home" else f"{title} · Bác sĩ Hồi sức"
    sc = "\n".join(f'<script src="{root}{s}?v={VER}"></script>' for s in scripts)
    html = f"""<!doctype html>
<html lang="vi" data-root="{root}" data-page="{page_id}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{full_title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{URL}{canon}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Bác sĩ Hồi sức">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="{full_title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{URL}{canon}">
<meta property="og:image" content="{URL}assets/img/og/{og}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b1620">
<link rel="icon" href="{root}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{FONTS}">
<link rel="stylesheet" href="{root}assets/css/style.css?v={VER}">{extra_head}
</head>
<body>
<header id="site-header"></header>
{body.replace("{R}", root)}
<footer id="site-footer"></footer>
{sc.replace("{R}", root)}
</body>
</html>
"""
    out = os.path.join(SITE, path)
    os.makedirs(os.path.dirname(out) or SITE, exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)

BASE = ["assets/data/tin-tuc.js", "assets/js/firebase-config.js", "assets/js/fs-public.js", "assets/js/site.js", "assets/js/hinh.js", "assets/js/render.js"]

# ---------------- Trang chủ ----------------
home = """<main class="wrap home">
  <section aria-label="Tin chính">
    <div id="lead"></div>
    <div class="row-4" id="row4" style="margin-top:28px"></div>
  </section>

  <section>
    <div class="sec-head"><h2><a href="{R}tin-tuc/index.html">Tin tức ›</a></h2><span class="sec-mark" aria-hidden="true"></span></div>
    <div class="split"><div id="feat"></div><div class="stack" id="stack"></div></div>
  </section>

  <section>
    <div class="sec-head"><h2><a href="{R}guideline/index.html">Guideline &amp; Phác đồ ›</a></h2><span class="sec-mark blue" aria-hidden="true"></span></div>
    <div class="split-even">
      <a class="story" href="{R}quy-trinh/sibicc-icp/index.html">
        <span class="kicker k-guideline">Guideline · Áp lực nội sọ</span>
        <span class="story-title" style="font-size:clamp(1.4rem,1.1rem + 1vw,1.9rem)">SIBICC: xử trí ICP tăng theo ba bậc</span>
        <span class="story-sum">Điều trị khi ICP trên 22 mmHg; ba bậc với nguy cơ tăng dần, được phép bỏ bậc, đánh giá lại mỗi lần chuyển bậc, nghiệm pháp thử thách MAP ở bậc 2.</span>
        <span class="byline">Hawryluk và cộng sự · Intensive Care Medicine 2019</span>
      </a>
      <span class="fig" data-hinh="sibicc" data-label="Minh họa: bậc thang điều trị ICP theo SIBICC, ngưỡng 22 mmHg"></span>
    </div>
    <div class="mini-grid" id="gl-mini"></div>
  </section>

  <section class="split">
    <div>
      <div class="sec-head"><h2><a href="{R}nghien-cuu/index.html">Nghiên cứu dịch mới nhất ›</a></h2></div>
      <div id="papers"></div>
    </div>
    <aside>
      <div class="sec-head"><h2>Theo chủ đề</h2></div>
      <ul class="topic-list" id="topics"></ul>
    </aside>
  </section>

  <section>
    <div class="sec-head"><h2><a href="{R}san-pham/index.html">Sản phẩm ›</a></h2><span class="sec-mark amber" aria-hidden="true"></span></div>
    <div class="products">
      <a class="product-card" href="{R}san-pham/neurosmart-logo/index.html">
        <span class="device-art" data-hinh="dev-neurosmart" data-label="Minh họa monitor theo dõi thần kinh"></span>
        <span class="maker">RAUMEDIC · THEO DÕI THẦN KINH</span>
        <span class="story-title">NeuroSmart logO</span>
        <span class="story-sum">ICP, CPP, oxy mô não và nhiệt độ não trên một màn hình cảm ứng; tính PRx, ORx và CPPopt.</span>
      </a>
      <a class="product-card" href="{R}san-pham/mpr2-logo/index.html">
        <span class="device-art blue" data-hinh="dev-mpr2" data-label="Minh họa thiết bị ghi dữ liệu ICP"></span>
        <span class="maker">RAUMEDIC · GHI DỮ LIỆU THẦN KINH</span>
        <span class="story-title">MPR2 logO</span>
        <span class="story-sum">Thiết bị nhỏ gọn ghi và lưu ICP, oxy mô não, nhiệt độ não; chạy pin, nối được monitor đầu giường.</span>
      </a>
      <a class="product-card" href="{R}san-pham/hemosphere-alta/index.html">
        <span class="device-art red" data-hinh="dev-alta" data-label="Minh họa monitor huyết động"></span>
        <span class="maker">BD · THEO DÕI HUYẾT ĐỘNG</span>
        <span class="story-title">HemoSphere Alta</span>
        <span class="story-sum">FloTrac và Acumen IQ, chỉ số HPI dự báo tụt huyết áp, Goal Directed Therapy và test đáp ứng dịch.</span>
      </a>
    </div>
  </section>

  <section class="sim-band">
    <div style="display:grid;gap:12px">
      <span class="kicker">Simulation</span>
      <h2>Luyện đọc monitor trước khi vào ca</h2>
      <p>Màn hình cảm ứng dựng theo hướng dẫn sử dụng của máy, có kịch bản lâm sàng, chế độ giảng viên và tự học.</p>
      <div class="sim-links"><a class="g" href="{R}simulator/neurosmart/index.html">NeuroSmart logO ›</a><a class="r" href="{R}simulator/hemosphere/index.html">HemoSphere Alta ›</a></div>
    </div>
    <div class="wave-box">
      <span class="lbl-g">ICP</span><div data-wave="icp" data-color="#6ee7a8"></div>
      <span class="lbl-r">ABP</span><div data-wave="art" data-color="#ff8a8a"></div>
    </div>
  </section>
</main>
<script>
document.addEventListener("DOMContentLoaded", function () { window.BSHS_FS.news().then(function (all) {
  var UI = window.CatrucUI, tin = all.slice(), papers = window.CATRUC_NGHIEN_CUU || [];
  var fi = tin.findIndex(function (t) { return t.noi_bat; }); if (fi < 0) fi = 0;
  var lead = tin.splice(fi, 1)[0];
  document.getElementById("lead").innerHTML = UI.lead(lead);
  document.getElementById("row4").innerHTML = tin.slice(0, 4).map(function (t) { return UI.story(t); }).join("");
  var rest = tin.slice(4);
  if (rest.length) {
    document.getElementById("feat").innerHTML = UI.feature(rest[0]);
    document.getElementById("stack").innerHTML = rest.slice(1, 5).map(function (t) { return UI.story(t, { fig: false, sum: true }); }).join("");
  } else { document.getElementById("feat").closest("section").hidden = true; }
  var gl = papers.filter(function (p) { return p.chu_de.indexOf("Guideline") >= 0 && p.id !== "tl041"; }).slice(0, 3);
  document.getElementById("gl-mini").innerHTML = gl.map(function (p) {
    return '<a class="story" href="' + UI.href("nghien-cuu/index.html#" + p.id) + '"><span class="kicker k-guideline">Guideline</span><span class="story-title">' + UI.esc(p.ten) + '</span><span class="byline">' + UI.esc(p.nguon) + "</span></a>";
  }).join("") + '<a class="story" href="' + UI.href("quy-trinh/sibicc-icp/index.html") + '"><span class="kicker k-san-pham">Quy trình – phác đồ</span><span class="story-title">Phác đồ SIBICC tiếng Việt: bậc 0 đến bậc 3</span><span class="byline">Trình bày lại từ Intensive Care Medicine 2019</span></a>';
  var research = papers.filter(function (p) { return p.chu_de.indexOf("Guideline") < 0 && p.id !== lead.id; }).slice(0, 5);
  document.getElementById("papers").innerHTML = research.map(UI.paperItem).join("");
  document.getElementById("topics").innerHTML = (window.CATRUC_CHU_DE || []).map(function (t) {
    var n = papers.filter(function (p) { return p.chu_de.indexOf(t) >= 0; }).length;
    var link = t === "Guideline" ? "guideline/index.html" : "nghien-cuu/index.html?chu-de=" + encodeURIComponent(t);
    return '<li><a href="' + UI.href(link) + '"><span>' + UI.esc(t) + '</span><span class="count">' + n + " bài</span></a></li>";
  }).join("") + '<li><a href="' + UI.href("nghien-cuu/index.html?chu-de=" + encodeURIComponent("Nghiên cứu Việt Nam")) + '"><span>Nghiên cứu Việt Nam</span><span class="count">' +
    papers.filter(function (p) { return p.viet_nam; }).length + " bài</span></a></li>";
}); });
</script>"""
page("index.html", "home", "Trang chủ", "Bác sĩ Hồi sức: tin nghiên cứu, thư viện tóm tắt tiếng Việt và simulator thiết bị theo dõi cho bác sĩ hồi sức tích cực và gây mê hồi sức.",
     home, BASE + ["assets/data/nghien-cuu.js"], extra_head='''<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":"https://bacsihoisuc.github.io/#web","url":"https://bacsihoisuc.github.io/","name":"Bác sĩ Hồi sức","inLanguage":"vi","description":"Tóm tắt nghiên cứu tiếng Việt, quy trình và mô phỏng lâm sàng cho bác sĩ hồi sức tích cực và gây mê hồi sức.","publisher":{"@id":"https://bacsihoisuc.github.io/#org"}},{"@type":"Organization","@id":"https://bacsihoisuc.github.io/#org","name":"VNMEDICA","url":"https://bacsihoisuc.github.io/","logo":"https://bacsihoisuc.github.io/assets/img/og/chung.png"}]}</script>''')

# ---------------- Tin tức ----------------
news = """<main class="wrap">
  <div class="page-head">
    <span class="kicker">Tin tức</span>
    <h1>Tin hồi sức và gây mê</h1>
    <p class="lead">Nghiên cứu mới, tin sản phẩm, sáng tạo trong hồi sức tích cực, gây mê hồi sức và hoạt động đào tạo.</p>
  </div>
  <nav class="filter-bar" id="filter" aria-label="Lọc theo chuyên mục"></nav>
  <div class="news-list" id="news"></div>
</main>
<script>
document.addEventListener("DOMContentLoaded", function () { window.BSHS_FS.news().then(function (tin) {
  var UI = window.CatrucUI, LOAI = window.CATRUC_LOAI_TIN || {};
  var loai = new URLSearchParams(location.search).get("loai") || "";
  if (!LOAI[loai]) loai = "";
  var f = document.getElementById("filter");
  f.innerHTML = '<a class="chip" href="index.html"' + (loai ? "" : ' aria-current="true"') + ">Tất cả</a>" +
    Object.keys(LOAI).map(function (k) { return '<a class="chip" href="index.html?loai=' + k + '"' + (k === loai ? ' aria-current="true"' : "") + ">" + UI.esc(LOAI[k]) + "</a>"; }).join("");
  var shown = tin.filter(function (t) { return !loai || t.loai === loai; });
  if (loai) document.querySelector(".page-head h1").textContent = LOAI[loai];
  document.getElementById("news").innerHTML = shown.length ? shown.map(function (t) { return UI.story(t, { sum: true }); }).join("") :
    '<p class="empty">Chưa có tin trong mục này. ' + (loai === "su-kien" ? 'Khoa muốn tổ chức buổi đào tạo bằng simulator? <a href="' + UI.href("lien-he/index.html") + '">Liên hệ</a>.' : "") + "</p>";
}); });
</script>"""
page("tin-tuc/index.html", "tin-tuc", "Tin tức", "Tin nghiên cứu, sản phẩm, sáng tạo và đào tạo trong hồi sức tích cực và gây mê hồi sức.", news, BASE)

# ---------------- Thư viện ----------------
lib = """<main class="wrap">
  <div class="page-head">
    <span class="kicker">Thư viện nghiên cứu</span>
    <h1>Nghiên cứu dịch</h1>
    <p class="lead">Tóm tắt tiếng Việt các nghiên cứu về áp lực nội sọ, oxy mô não, tự điều hòa não, huyết động và gây mê: kết quả chính kèm số liệu, ý nghĩa lâm sàng và link bài gốc.</p>
  </div>
  <div class="toolbar">
    <label for="q" class="visually-hidden">Tìm kiếm</label>
    <input type="search" id="q" placeholder="Tìm theo tên bài, tác giả, từ khóa (ví dụ: CPPopt, HPI)">
    <label class="visually-hidden" for="nam">Năm</label><select id="nam" class="year-sel"></select>
  </div>
  <p class="lib-stats" id="lib-stats"></p>
  <div class="chips" id="chips" style="margin-bottom:12px"></div>
  <p class="byline" id="count" style="margin:4px 0 8px"></p>
  <div class="paper-list" id="list"></div>
  <div class="page-block"><div class="note"><strong>Về các bản tóm tắt:</strong> tóm tắt được biên soạn với hỗ trợ của Claude (AI) từ bài gốc, số liệu đối chiếu với bài báo, kèm hạn chế của nghiên cứu. Tóm tắt không thay thế bài gốc; luôn đọc bài gốc trước khi áp dụng.</div></div>
</main>
<script>
document.addEventListener("DOMContentLoaded", function () {
  window.CatrucThuVien.mount({ list: "list", count: "count", chips: "chips", search: "q", years: "nam", filter: function (p) { return !(p.chu_de.length === 1 && p.chu_de[0] === "Guideline"); } });
  var all = window.CATRUC_NGHIEN_CUU || [];
  document.getElementById("lib-stats").textContent = all.length + " tóm tắt tiếng Việt · " + all.filter(function (p) { return p.viet_nam; }).length + " nghiên cứu Việt Nam · " + all.filter(function (p) { return p.chu_de.indexOf("Guideline") >= 0; }).length + " guideline và đồng thuận";
});
</script>"""
page("nghien-cuu/index.html", "thu-vien", "Nghiên cứu dịch", "Tóm tắt tiếng Việt các nghiên cứu về áp lực nội sọ, tự điều hòa não, oxy mô não, huyết động và gây mê.",
     lib, BASE + ["assets/data/nghien-cuu.js", "assets/js/thu-vien.js"])

gl = """<main class="wrap">
  <div class="page-head">
    <span class="kicker k-guideline">Thư viện nghiên cứu</span>
    <h1>Guideline</h1>
    <p class="lead">Hướng dẫn của hội chuyên ngành và đồng thuận chuyên gia, tóm tắt tiếng Việt kèm link bản gốc.</p>
  </div>
  <p class="byline" id="count" style="margin-bottom:8px"></p>
  <div class="paper-list" id="list"></div>
</main>
<script>
document.addEventListener("DOMContentLoaded", function () {
  window.CatrucThuVien.mount({ list: "list", count: "count", filter: function (p) { return p.chu_de.indexOf("Guideline") >= 0; } });
});
</script>"""
page("guideline/index.html", "thu-vien", "Guideline", "Guideline và đồng thuận chuyên gia về hồi sức thần kinh và huyết động, tóm tắt tiếng Việt.",
     gl, BASE + ["assets/data/nghien-cuu.js", "assets/js/thu-vien.js"])

qt = """<main class="wrap">
  <div class="page-head">
    <span class="kicker k-san-pham">Thư viện nghiên cứu</span>
    <h1>Quy trình – phác đồ</h1>
    <p class="lead">Phác đồ tham khảo trình bày lại từ hướng dẫn và đồng thuận quốc tế, kèm nguồn gốc. Áp dụng theo quy trình đã được bệnh viện phê duyệt.</p>
  </div>
  <div class="paper-list">
    <article class="paper">
      <div class="paper-meta"><span class="tags"><span class="tag">Áp lực nội sọ</span><span class="tag">Chấn thương sọ não</span></span></div>
      <h3><a href="sibicc-icp/index.html" style="color:inherit;text-decoration:none">Phác đồ theo dõi áp lực nội sọ SIBICC (chỉ theo dõi ICP)</a></h3>
      <p class="byline src">Trình bày lại từ Hawryluk và cộng sự · Intensive Care Medicine 2019</p>
      <p class="finding">Bậc 0 chăm sóc nền tảng, ba bậc điều trị khi ICP trên 22 mmHg (10 · 4 · 3 biện pháp), nghiệm pháp thử thách MAP, xử trí xấu đi thần kinh nghiêm trọng và tiêu chí rút đầu đo.</p>
      <div class="paper-foot"><a href="sibicc-icp/index.html">Mở phác đồ →</a><span class="draft-note">Đồng thuận chuyên gia, bằng chứng mức III</span></div>
    </article>
    <article class="paper">
      <div class="paper-meta"><span class="tags"><span class="tag">Oxy mô não</span><span class="tag">Chấn thương sọ não</span></span></div>
      <h3><a href="{R}tin-tuc/tl019/index.html" style="color:inherit;text-decoration:none">SIBICC 2020: xử trí khi theo dõi cả ICP và oxy mô não (tóm tắt)</a></h3>
      <p class="byline src">Chesnut và cộng sự · Intensive Care Medicine 2020</p>
      <p class="finding">Ma trận A–D theo ngưỡng ICP 22 mmHg và PbtO2 20 mmHg, mỗi loại bất thường có thuật toán 3 bậc riêng. Bản phác đồ đầy đủ đang được biên soạn.</p>
      <div class="paper-foot"><a href="{R}tin-tuc/tl019/index.html">Đọc tóm tắt →</a></div>
    </article>
  </div>
  <div class="soon-box page-block">
    <strong>Đang biên soạn</strong>
    <ul>
      <li>Phác đồ SIBICC phối hợp ICP và oxy mô não (bản đầy đủ)</li>
      <li>Quy trình đặt, theo dõi và rút catheter đa thông số nhu mô não</li>
      <li>Tối ưu huyết động theo đích trong gây mê</li>
    </ul>
    <p>Khoa của bạn có quy trình muốn chia sẻ? <a href="{R}lien-he/index.html">Gửi cho Bác sĩ Hồi sức</a>.</p>
  </div>
</main>"""
page("quy-trinh/index.html", "thu-vien", "Quy trình – phác đồ", "Phác đồ SIBICC tiếng Việt và các quy trình tham khảo trong hồi sức thần kinh, huyết động.", qt, BASE)

def ul(items): return "<ul>" + "".join(f"<li>{x}</li>" for x in items) + "</ul>"
sib = """<main class="wrap">
  <a class="back-link" href="../index.html">← Quy trình – phác đồ</a>
  <div class="page-head">
    <span class="kicker k-guideline">Phác đồ · Chấn thương sọ não nặng ở người lớn</span>
    <h1>Phác đồ theo dõi áp lực nội sọ SIBICC</h1>
    <p class="lead">Thuật toán xử trí khi chỉ theo dõi ICP, theo đồng thuận Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC) 2019.</p>
  </div>
  <div class="sib-stats">
    <div><b>42</b><span>chuyên gia, 6 châu lục, đồng thuận ≥ 80% qua phương pháp Delphi</span></div>
    <div><b>0 → 3</b><span>chăm sóc nền tảng, rồi 3 bậc điều trị tăng ICP</span></div>
    <div><b>10 · 4 · 3</b><span>biện pháp ở bậc 1 · bậc 2 · bậc 3</span></div>
    <div><b>&gt; 22</b><span>mmHg: ngưỡng điều trị ICP; giữ CPP ≥ 60 mmHg</span></div>
  </div>
  <div class="sib-grid">
    <section class="sib-box b0"><h2>Bậc 0 · Chăm sóc nền tảng</h2><p class="byline">Áp dụng ngay khi nhập ICU, không phụ thuộc ICP. Ở bậc này không nhằm mục tiêu hạ ICP.</p>""" + ul([
 "Đặt nội khí quản, thông khí nhân tạo; duy trì SpO2 ≥ 94%",
 "Đánh giá nhắc lại tri giác và phản xạ đồng tử; huyết áp động mạch xâm lấn liên tục",
 "Nâng đầu giường 30–45°; đầu thẳng trục, nẹp cổ không quá chặt",
 "Giảm đau theo dấu hiệu đau; an thần chống kích động, chống máy",
 "Đo nhiệt độ trung tâm; điều trị khi > 38 °C",
 "CPP ban đầu ≥ 60 mmHg; Hb > 7 g/dL; tránh hạ natri máu",
 "Cân nhắc thuốc chống co giật trong 1 tuần (nếu không có chỉ định dùng tiếp)",
 "Khuyến cáo thêm: catheter tĩnh mạch trung tâm; theo dõi EtCO2"]) + """</section>
    <section class="sib-box no"><h2>Không dùng thường quy khi chỉ theo dõi ICP</h2><p class="byline">Bác sĩ giàu kinh nghiệm vẫn có thể dùng trong tình huống hiếm, được cân nhắc kỹ.</p>""" + ul([
 "Mannitol truyền tĩnh mạch liên tục (không theo liều bolus)",
 "Truyền dung dịch thẩm thấu theo lịch cố định (ví dụ mỗi 4–6 giờ)",
 "Dẫn lưu dịch não tủy qua thắt lưng", "Furosemid", "Corticosteroid thường quy",
 "Hạ thân nhiệt thường quy dưới 35 °C", "Propofol liều cao nhằm đạt ức chế bùng phát",
 "Hạ PaCO2 thường quy dưới 30 mmHg (4,0 kPa)", "Nâng CPP thường quy trên 90 mmHg"]) + """</section>
  </div>
  <section class="sib-start"><b>ICP &gt; 22 mmHg</b> Tăng áp lực nội sọ đã xác lập → bắt đầu từ bậc 1. Trong một đợt tăng ICP có thể thử nhiều biện pháp cùng bậc, riêng lẻ hoặc phối hợp; không đáp ứng thì sớm chuyển lên bậc cao hơn.</section>
  <div class="sib-tiers">
    <section class="sib-box b1"><h2>Bậc 1 · 10 biện pháp</h2><p class="byline">Tương đương nhau, không xếp thứ tự.</p>""" + ul([
 "Duy trì CPP 60–70 mmHg", "Tăng giảm đau để hạ ICP", "Tăng an thần để hạ ICP",
 "PaCO2 ở mức thấp của bình thường: 35–38 mmHg (4,7–5,1 kPa)", "Mannitol bolus ngắt quãng 0,25–1,0 g/kg",
 "Dung dịch muối ưu trương, bolus ngắt quãng *", "Dẫn lưu dịch não tủy nếu đã có EVD",
 "Cân nhắc đặt EVD để dẫn lưu nếu ban đầu dùng đầu dò nhu mô", "Cân nhắc dự phòng co giật 1 tuần (trừ khi cần dùng tiếp)",
 "Cân nhắc theo dõi điện não đồ (co giật dưới lâm sàng)"]) + """</section>
    <section class="sib-box b2"><h2>Bậc 2 · 4 biện pháp</h2>""" + ul([
 "Giảm CO2 máu nhẹ: PaCO2 32–35 mmHg (4,3–4,6 kPa)", "Thuốc giãn cơ ở bệnh nhân đã an thần đủ, nếu có hiệu quả **",
 "Làm nghiệm pháp thử thách MAP để đánh giá tự điều hòa, từ đó đặt đích MAP và CPP cho từng bệnh nhân †",
 "Nâng CPP bằng dịch, thuốc vận mạch và/hoặc tăng co bóp để hạ ICP khi tự điều hòa còn nguyên vẹn"]) + """</section>
    <section class="sib-box b3"><h2>Bậc 3 · 3 biện pháp</h2><p class="byline">Nguy cơ cao nhất.</p>""" + ul([
 "Hôn mê barbiturat (pentobarbital hoặc thiopental), chỉnh liều để kiểm soát ICP nếu có hiệu quả ‡",
 "Mở sọ giải ép thứ phát", "Hạ thân nhiệt nhẹ 35–36 °C bằng làm mát chủ động"]) + """</section>
  </div>
  <p class="byline sib-notes">* Giới hạn cho cả mannitol và muối ưu trương: natri 155 mEq/L, áp lực thẩm thấu 320 (bài gốc ghi mEq/L). ** Dùng một liều thử thuốc giãn cơ; chỉ truyền liên tục khi đã thấy hiệu quả, ngừng sớm nhất có thể. † Theo phương pháp của Rosenthal và cộng sự, 2011. ‡ Chỉ tiếp tục khi có lợi trên ICP; theo dõi EEG; không tăng liều quá mức gây ức chế bùng phát; tránh hạ huyết áp.</p>
  <div class="sib-grid">
    <section class="sib-box"><h2>Nguyên tắc dùng các bậc</h2>""" + ul([
 "Khi có thể, dùng biện pháp ở bậc thấp nhất", "Trong một bậc không có thứ tự ưu tiên",
 "Không cần dùng hết các biện pháp của bậc dưới mới lên bậc trên",
 "Nếu có lợi, có thể bỏ qua một bậc (ví dụ mở sọ sớm khi di lệch đường giữa do phù bán cầu và ICP ban đầu rất cao)"]) + """</section>
    <section class="sib-box"><h2>Mỗi lần chuyển bậc: đánh giá lại</h2>""" + ul([
 "Khám lại; cân nhắc chụp lại CT", "Xem lại chỉ định mổ với tổn thương có thể phẫu thuật (ví dụ ổ đụng dập)",
 "Tìm nguyên nhân ngoài sọ gây tăng ICP", "Kiểm tra các thông số sinh lý cơ bản đã đạt đích chưa (CPP, khí máu)",
 "Cân nhắc hội chẩn hoặc chuyển tuyến có nguồn lực cao hơn, nên chuyển trước khi bệnh nhân quá nặng"]) + """</section>
  </div>
  <div class="sib-grid">
    <section class="sib-box b2"><h2>Nghiệm pháp thử thách MAP · 6 bước</h2>
      <p class="byline">Điều kiện: bác sĩ có khả năng đánh giá đáp ứng trực tiếp giám sát; không thay đổi điều trị khác (ví dụ an thần) trong lúc làm.</p>
      <ol><li>Ghi các thông số nền: ICP, MAP, CPP</li><li>Bắt đầu hoặc chỉnh liều thuốc vận mạch để tăng MAP thêm 10 mmHg, tối đa 20 phút</li><li>Quan sát tương tác giữa MAP, ICP và CPP trong lúc làm</li><li>Ghi lại các thông số khi kết thúc</li><li>Đánh giá tự điều hòa áp lực</li><li>Đặt lại đích MAP theo kết quả</li></ol>
      <p><b>ICP không tăng hoặc giảm:</b> tự điều hòa còn → giữ đích MAP mới, cao hơn.<br><b>ICP tăng kéo dài:</b> tự điều hòa rối loạn → đưa MAP về mức nền.</p>
      <p class="byline">Diễn giải thận trọng: tự điều hòa có thể thay đổi theo thời gian. Máy tính PRx liên tục cho thông tin tự điều hòa theo thời gian thực, bổ sung cho nghiệm pháp này.</p></section>
    <section class="sib-box b3"><h2>Cấp cứu · Xấu đi thần kinh nghiêm trọng</h2>
      <p><b>Nhận biết</b></p>""" + ul(["GCS vận động tự giảm ≥ 1 điểm so với lần khám trước", "Mới giảm phản xạ đồng tử", "Mới có đồng tử không đều hoặc giãn hai bên", "Mới có yếu liệt khu trú", "Tụt kẹt não hoặc tam chứng Cushing"]) + """
      <p><b>Xử trí</b></p>""" + ul(["Đánh giá khẩn tìm nguyên nhân", "Nghi tụt kẹt: tăng thông khí (bỏ giới hạn PaCO2 30 mmHg) và bolus dung dịch ưu trương", "Cân nhắc chụp CT khẩn", "Nhanh chóng tăng mức điều trị"]) + """
      <p class="byline">Nguyên nhân cần nghĩ tới: khối choán chỗ lớn lên, phù não, tăng ICP, đột quỵ, rối loạn điện giải – chuyển hóa, tác dụng thuốc, suy thận hoặc gan, hạ huyết áp, co giật, thiếu oxy, nhiễm trùng thần kinh trung ương, nhiễm khuẩn huyết, hội chứng cai, mất nước, rối loạn thân nhiệt.</p></section>
  </div>
  <section class="sib-box page-block"><h2>Giảm dần · Rút đầu đo ICP và ngừng an thần tạm thời</h2>""" + ul([
 "ICP chấp nhận được 72 giờ: hầu hết chuyên gia đồng ý rút đầu đo ICP",
 "Rút sau 24 giờ chỉ khi CT khá lành tính và khám thần kinh thuận lợi",
 "Yếu tố ảnh hưởng: mức điều trị từng cần, điểm vận động GCS, phân loại CT Marshall, đồng tử",
 "Ngừng an thần để khám: hẹn đủ bác sĩ hồi sức và phẫu thuật thần kinh cùng có mặt"]) + """</section>
  <div class="note page-block"><strong>Nguồn và lưu ý:</strong> Hawryluk GWJ, Aguilera S, Buki A, et al. A management algorithm for patients with intracranial pressure monitoring: the Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC). Intensive Care Med 2019;45:1783–1794. <a href="https://doi.org/10.1007/s00134-019-05805-9" target="_blank" rel="noopener">doi:10.1007/s00134-019-05805-9</a>. Bài gốc theo giấy phép CC BY-NC 4.0; nội dung trên đã được dịch, rút gọn và trình bày lại, không dùng cho mục đích thương mại. Khuyến cáo dựa trên đồng thuận chuyên gia (bằng chứng mức III), không phải tiêu chuẩn chăm sóc, không thay thế phán đoán lâm sàng và quy trình của bệnh viện.</div>
  <p class="page-block"><a href="{R}tin-tuc/tl041/index.html">Đọc bài tóm tắt SIBICC 2019 →</a> · <a href="{R}tin-tuc/tl019/index.html">SIBICC 2020 khi có thêm oxy mô não →</a></p>
</main>"""
page("quy-trinh/sibicc-icp/index.html", "thu-vien", "Phác đồ theo dõi áp lực nội sọ SIBICC", "Phác đồ SIBICC 2019 tiếng Việt: bậc 0, ba bậc điều trị tăng ICP, nghiệm pháp thử thách MAP, xử trí xấu đi thần kinh nghiêm trọng.", sib, BASE)

# ---------------- Sản phẩm ----------------
prod_over = """<main class="wrap">
  <div class="page-head">
    <span class="kicker k-san-pham">Sản phẩm</span>
    <h1>Thiết bị theo dõi cho hồi sức thần kinh và huyết động</h1>
    <p class="lead">Giới thiệu tính năng nổi bật. Hồ sơ kỹ thuật chi tiết, vui lòng liên hệ.</p>
  </div>
  <h2 class="kicker" style="color:var(--muted);margin-bottom:14px">Theo dõi thần kinh · RAUMEDIC</h2>
  <div class="grid-2">
    <a class="product-card" href="neurosmart-logo/index.html">
      <span class="device-art" data-hinh="dev-neurosmart" data-label="Minh họa monitor theo dõi thần kinh"></span>
      <span class="story-title">NeuroSmart logO</span>
      <span class="story-sum">Monitor thần kinh đa thông số, màn hình cảm ứng màu: ICP, CPP, oxy mô não, nhiệt độ não; tính PRx, ORx, CPPopt.</span>
      <span class="byline"><strong>Xem tính năng →</strong></span>
    </a>
    <a class="product-card" href="mpr2-logo/index.html">
      <span class="device-art blue" data-hinh="dev-mpr2" data-label="Minh họa thiết bị ghi dữ liệu ICP"></span>
      <span class="story-title">MPR2 logO</span>
      <span class="story-sum">Thiết bị ghi dữ liệu nhỏ gọn: ICP, oxy mô não, nhiệt độ não; chạy pin, nối monitor đầu giường.</span>
      <span class="byline"><strong>Xem tính năng →</strong></span>
    </a>
  </div>
  <h2 class="kicker" style="color:var(--muted);margin:40px 0 14px">Theo dõi huyết động · BD</h2>
  <div class="grid-2">
    <a class="product-card" href="hemosphere-alta/index.html">
      <span class="device-art red" data-hinh="dev-alta" data-label="Minh họa monitor huyết động"></span>
      <span class="story-title">HemoSphere Alta</span>
      <span class="story-sum">Nền tảng theo dõi huyết động: FloTrac, Acumen IQ, HPI dự báo tụt huyết áp, Goal Directed Therapy.</span>
      <span class="byline"><strong>Xem tính năng →</strong></span>
    </a>
  </div>
  <div class="cta-band page-block">
    <div style="display:grid;gap:6px"><h2>Cần tư vấn hoặc báo giá?</h2><p style="color:var(--muted)">Tư vấn cấu hình, báo giá, demo thiết bị tại khoa hoặc đào tạo bằng simulator.</p></div>
    <a class="btn btn-primary" href="{R}lien-he/index.html">Liên hệ</a>
  </div>
</main>"""
page("san-pham/index.html", "san-pham", "Sản phẩm", "Thiết bị theo dõi thần kinh và huyết động: NeuroSmart logO, MPR2 logO, HemoSphere Alta.", prod_over, BASE)

def product(slug, name, maker, art, art_cls, tagline, features, uses, related, sim, videos=()):
    feats = "".join(f'<div><span class="fnum">{i:02d}</span><h3>{t}</h3><p>{d}</p></div>' for i, (t, d) in enumerate(features, 1))
    use_li = "".join(f"<li>{u}</li>" for u in uses)
    sim_btn = f'<a class="btn" style="background:#6ee7a8;color:#05221a" href="{{R}}simulator/{sim}/index.html">Thử trên simulator</a>' if sim else ""
    rel = ",".join(f'"{r}"' for r in related)
    vb = ""
    if videos:
        vb = '<section class="page-block"><div class="sec-head"><h2>Video hướng dẫn chính thức</h2></div><div class="video-grid">' + "".join(
            f'<a class="video-card" href="{u}" target="_blank" rel="noopener"><span class="kicker">{k}</span><span class="story-title">{t}</span><span class="byline">Mở trang gốc ↗</span></a>' for k, t, u in videos) + '</div><p class="byline" style="margin-top:10px"><a href="{R}video/index.html">Xem tất cả video →</a></p></section>'

    body = f"""<main class="wrap">
  <a class="back-link" href="../index.html">← Danh mục sản phẩm</a>
  <section class="prod-hero">
    <div class="ph-text">
      <span class="kicker">{maker}</span>
      <h1>{name}</h1>
      <p>{tagline}</p>
      <div class="btn-row">{sim_btn}<a class="btn" style="background:#ffffff;color:#0b1620" href="{{R}}lien-he/index.html">Liên hệ tư vấn</a></div>
    </div>
    <span class="device-art {art_cls}" data-hinh="{art}" data-slice data-label="Minh họa {name}"></span>
  </section>

  <section class="page-block">
    <div class="sec-head"><h2>Điểm nổi bật</h2><span class="sec-mark" aria-hidden="true"></span></div>
    <div class="features">{feats}</div>
  </section>

  <section class="page-block split">
    <div>
      <div class="sec-head"><h2>Dùng trong lâm sàng</h2></div>
      <ul class="help-list">{use_li}</ul>
    </div>
    <aside>
      <div class="sec-head"><h2>Nghiên cứu liên quan</h2></div>
      <div id="related"></div>
    </aside>
  </section>

  {{VIDEO_BLOCK}}
  <div class="cta-band page-block">
    <div style="display:grid;gap:6px"><h2>Cần tư vấn, báo giá hoặc demo?</h2><p style="color:var(--muted)">Trang này chỉ giới thiệu tính năng. Thông số chi tiết, cấu hình và báo giá, vui lòng liên hệ.</p></div>
    <a class="btn btn-primary" href="{{R}}lien-he/index.html">Liên hệ</a>
  </div>
  <p class="byline page-block">Hình trên trang là minh họa, không phải ảnh sản phẩm. Tên thương mại thuộc về nhà sản xuất.</p>
</main>
<script>
document.addEventListener("DOMContentLoaded", function () {{
  var ids = [{rel}], ps = window.CATRUC_NGHIEN_CUU || [];
  document.getElementById("related").innerHTML = ids.map(function (id) {{ return ps.find(function (p) {{ return p.id === id; }}); }}).filter(Boolean)
    .map(function (p) {{ return '<a class="list-item" href="' + window.CatrucUI.href("nghien-cuu/index.html#" + p.id) + '"><span class="story-title" style="font-size:1.05rem">' + window.CatrucUI.esc(p.ten) + '</span><span class="byline">' + window.CatrucUI.esc(p.nguon) + "</span></a>"; }}).join("");
}});
</script>"""
    body = body.replace("{VIDEO_BLOCK}", vb)
    page(f"san-pham/{slug}/index.html", "san-pham", name, f"{name}: {tagline}", body, BASE + ["assets/data/nghien-cuu.js"])

product("neurosmart-logo", "NeuroSmart logO", "RAUMEDIC · Theo dõi thần kinh", "dev-neurosmart", "",
  "Monitor thần kinh đa thông số với màn hình cảm ứng màu: áp lực nội sọ, áp lực tưới máu não, oxy mô não và nhiệt độ não, kèm chỉ số tự điều hòa ngay tại giường.",
  [("ICP, CPP, oxy mô não, nhiệt độ", "Hai kênh áp lực xâm lấn (ICP, ART, CVP), một kênh áp lực oxy mô não, hai kênh nhiệt độ não, hiển thị cùng lúc."),
   ("PRx, ORx và CPPopt", "Tính chỉ số tự điều hòa áp lực và oxy, ước tính CPP tối ưu kèm đường hồi quy, giúp cá thể hóa đích CPP."),
   ("Màn hình cảm ứng màu 10 inch", "Xem sóng, xu hướng, giới hạn báo động; tùy chỉnh màu và thang đo."),
   ("Lưu dữ liệu đến 10 ngày", "Hai cổng USB để chép dữ liệu ra USB hoặc máy tính, xem lại bằng phần mềm DataView."),
   ("Nối với monitor đầu giường", "Ngõ ra analog chuyển giá trị áp lực hoặc oxy mô não sang monitor bệnh nhân."),
   ("Chạy pin trong", "Hoạt động bằng pin từ 4 giờ trở lên, nặng khoảng 3 kg, gắn được lên cột.")],
  ["<strong>Chấn thương sọ não nặng</strong><span>Theo dõi ICP, CPP và oxy mô não theo khung Brain Trauma Foundation và SIBICC.</span>",
   "<strong>Chảy máu dưới nhện, chảy máu não</strong><span>Theo dõi CPP so với CPPopt và oxy mô não trong giai đoạn sớm.</span>",
   "<strong>Hồi sức thần kinh sau mổ</strong><span>Theo dõi liên tục tại khoa hồi sức, lưu dữ liệu để hội chẩn và nghiên cứu.</span>"],
  ["tl021", "tl017", "tl020", "tl019", "tl022"], "neurosmart")

product("mpr2-logo", "MPR2 logO", "RAUMEDIC · Ghi dữ liệu thần kinh", "dev-mpr2", "blue",
  "Thiết bị nhỏ gọn ghi và lưu áp lực nội sọ, oxy mô não và nhiệt độ não, chạy pin và nối được với monitor đầu giường.",
  [("ICP, oxy mô não, nhiệt độ não", "Hai kênh áp lực xâm lấn, một kênh áp lực oxy mô não, hai kênh nhiệt độ."),
   ("Tính CPP", "Tính áp lực tưới máu não từ ICP và huyết áp động mạch."),
   ("Nhỏ gọn, chạy pin", "Nặng khoảng 1 kg, hoạt động bằng pin hơn 4 giờ."),
   ("Lưu trend và sóng", "Chọn lưu xu hướng hoặc cả sóng; xem xu hướng từ 4 phút đến 4 giờ trên máy."),
   ("Nối monitor đầu giường", "Hai ngõ ra analog chuyển giá trị ICP hoặc oxy mô não sang monitor bệnh nhân."),
   ("Xem lại trên máy tính", "Cổng USB nối laptop; phần mềm DataView hiển thị dữ liệu và các chỉ số PRx, ORx, CPPopt.")],
  ["<strong>Theo dõi ICP tại khoa</strong><span>Giải pháp gọn cho khoa cần theo dõi ICP và lưu dữ liệu.</span>",
   "<strong>Theo dõi oxy mô não</strong><span>Kết hợp catheter đo áp lực, nhiệt độ và oxy mô não.</span>",
   "<strong>Phân tích sau</strong><span>Xuất dữ liệu sang máy tính để hội chẩn, nghiên cứu.</span>"],
  ["tl020", "tl019", "tl041", "tl024"], "")

product("hemosphere-alta", "HemoSphere Alta", "BD · Theo dõi huyết động", "dev-alta", "red",
  "Nền tảng theo dõi huyết động với màn hình cảm ứng: cung lượng tim từ đường động mạch, chỉ số dự báo tụt huyết áp và công cụ điều trị theo đích.",
  [("FloTrac và Acumen IQ", "CO, SV, SVV, PPV, SVR, dP/dt và Ea dyn từ đường huyết áp động mạch."),
   ("HPI dự báo tụt huyết áp", "Cảnh báo khi nguy cơ tụt huyết áp tăng, kèm màn hình phân tích các thông số liên quan."),
   ("Goal Directed Therapy", "Đặt đích cho từng thông số, theo dõi thời gian nằm trong đích."),
   ("Test đáp ứng dịch", "Nghiệm pháp nâng chân thụ động hoặc bolus dịch, so sánh thay đổi SV."),
   ("Màn hình 15,6 inch, nhiều chế độ xem", "Trend tối đa 10 thông số, Cockpit, Split; thao tác cảm ứng trực quan."),
   ("Oxy mô, tự điều hòa não và Hb liên tục", "Với cảm biến ForeSight IQ: StO2, chỉ số tự điều hòa não CAI (kèm đường động mạch) và hemoglobin liên tục tHb; với Swan-Ganz IQ: các thông số tim phải như GHI, Smart Wedge. Tùy cấu hình.")],
  ["<strong>Gây mê phẫu thuật nguy cơ cao</strong><span>Phát hiện sớm nguy cơ tụt huyết áp trong mổ với HPI.</span>",
   "<strong>Hồi sức tích cực</strong><span>Đánh giá đáp ứng dịch, tối ưu huyết động theo đích.</span>",
   "<strong>Đào tạo</strong><span>Luyện đọc màn hình và xử trí trên simulator trước khi dùng thật.</span>"],
  ["hype", "hype-2", "tl007", "tl038", "tl005"], "hemosphere",
  [("BD", "Giới thiệu nền tảng HemoSphere Alta", "https://www.bd.com/en-us/videos/understanding-hemosphere-alta-advanced-monitoring-platform-video"),
   ("BD · HPI", "Cài đặt phần mềm Acumen HPI", "https://www.bd.com/en-us/videos/acumen-hypotension-prediction-index-hpi-software-on-hemosphere-alta-monitor-setup-video"),
   ("Ca lâm sàng", "HPI: ca lâm sàng điều trị bằng thuốc vận mạch", "https://www.bd.com/en-us/videos/acumen-hypotension-prediction-index-hpi-software-case-study2")])

# ---------------- Simulation ----------------
sim = """<main class="wrap">
  <div class="page-head">
    <span class="kicker k-simulation">Simulation</span>
    <h1>Chọn thiết bị để luyện tập</h1>
    <p class="lead">Màn hình cảm ứng dựng theo hướng dẫn sử dụng của máy, kịch bản lâm sàng, chế độ giảng viên và chế độ tự học có câu hỏi. Mỗi simulator mở ở trang riêng.</p>
  </div>
  <div class="sim-cards">
    <a class="story" href="neurosmart/index.html">
      <span class="fig" data-hinh="neuro-screen" data-label="Minh họa màn hình NeuroSmart logO"></span>
      <span class="kicker k-sang-tao">Theo dõi thần kinh · 7 kịch bản</span>
      <span class="story-title">NeuroSmart logO</span>
      <span class="story-sum">ICP, CPP, oxy mô não, nhiệt độ; màn hình sóng và tự điều hòa PRx, CPPopt. Kịch bản: theo dõi thường quy, ICP tăng, CPP dưới CPPopt, thiếu oxy mô não khi ICP bình thường, sóng plateau, sốt, co thắt mạch sau xuất huyết dưới nhện.</span>
    </a>
    <a class="story" href="hemosphere/index.html">
      <span class="fig" data-hinh="alta" data-label="Minh họa màn hình HemoSphere Alta"></span>
      <span class="kicker k-simulation">Theo dõi huyết động · 6 kịch bản</span>
      <span class="story-title">HemoSphere Alta</span>
      <span class="story-sum">FloTrac và Acumen IQ: Trend, Cockpit, Split, HPI, Goal Directed Therapy, Fluid Responsiveness Test. Kịch bản: ổn định, giảm thể tích, dự báo tụt huyết áp, sốc giãn mạch, cung lượng tim thấp, gây tê tủy sống mổ lấy thai.</span>
    </a>
  </div>
  <div class="page-block"><div class="note"><strong>Lưu ý:</strong> simulator là mô phỏng để đào tạo, không dùng cho bệnh nhân. Số liệu kịch bản đang chờ bác sĩ thẩm định.</div></div>
</main>"""
page("simulator/index.html", "simulator", "Simulation", "Simulator màn hình cảm ứng NeuroSmart logO và HemoSphere Alta cho giảng dạy và tự học.", sim, BASE)

# ---------------- Liên hệ ----------------
contact = """<main class="wrap">
  <div class="page-head">
    <span class="kicker">Liên hệ</span>
    <h1>Liên hệ Bác sĩ Hồi sức</h1>
    <p class="lead">Tư vấn sản phẩm, báo giá, demo thiết bị tại khoa, đào tạo bằng simulator, góp bài cho thư viện. Để lại lời nhắn, chúng tôi sẽ liên hệ lại.</p>
  </div>
  <div class="split">
    <form class="contact-form" id="contact-form" novalidate>
      <div class="form-row">
        <label>Họ tên <span class="req">*</span><input name="ten" required maxlength="120" autocomplete="name"></label>
        <label>Khoa<input name="khoa" maxlength="120" placeholder="Ví dụ: Hồi sức tích cực"></label>
      </div>
      <label>Bệnh viện / đơn vị<input name="benh_vien" maxlength="160" autocomplete="organization"></label>
      <div class="form-row">
        <label>Điện thoại<input name="dien_thoai" type="tel" maxlength="30" autocomplete="tel"></label>
        <label>Email<input name="email" type="email" maxlength="160" autocomplete="email"></label>
      </div>
      <div class="form-row">
        <label>Nội dung cần trao đổi<select name="nhu_cau">
          <option>Tư vấn sản phẩm</option><option>Báo giá</option><option>Demo thiết bị tại khoa</option>
          <option>Đào tạo, simulator</option><option>Góp bài cho thư viện</option><option>Khác</option>
        </select></label>
        <label>Thiết bị quan tâm<select name="thiet_bi">
          <option>Chưa xác định</option><option>NeuroSmart logO</option><option>MPR2 logO</option><option>HemoSphere Alta</option><option>Khác</option>
        </select></label>
      </div>
      <label>Lời nhắn<textarea name="noi_dung" rows="5" maxlength="2500" placeholder="Bạn cần chúng tôi hỗ trợ điều gì?"></textarea></label>
      <label class="hp" aria-hidden="true">Để trống ô này<input name="website" tabindex="-1" autocomplete="off"></label>
      <label class="consent"><input type="checkbox" name="dong_y" value="co"> <span>Tôi đồng ý để Bác sĩ Hồi sức (VNMEDICA) dùng thông tin trên để liên hệ lại về nội dung tôi đã gửi, theo <a href="{R}chinh-sach/index.html" target="_blank">chính sách dữ liệu</a>.</span></label>
      <p class="byline">Cần ít nhất điện thoại hoặc email.</p>
      <button class="btn btn-primary" type="submit">Gửi lời nhắn</button>
      <p class="form-msg" id="form-msg" role="status" aria-live="polite"></p>
    </form>
    <aside style="display:grid;gap:20px;align-content:start">
      <div class="contact-card" id="contact"></div>
      <div class="prose">
        <h2 style="font-size:1.3rem">Về Bác sĩ Hồi sức</h2>
        <p>Trang học tập cho bác sĩ hồi sức tích cực và gây mê hồi sức: tin nghiên cứu, thư viện tóm tắt tiếng Việt và simulator thiết bị theo dõi. Nội dung chỉ dùng để tham khảo và đào tạo, không thay thế quyết định lâm sàng.</p>
        <p id="minh-bach" class="byline"></p>
      </div>
    </aside>
  </div>
</main>
<script>
document.addEventListener("DOMContentLoaded", function () {
  var e = window.CatrucUI.esc, base = window.CATRUC_LIEN_HE || {};
  function showContact(c) {
    var rows = [];
    if (c.ten) rows.push('<div class="row"><span>Người phụ trách</span><strong>' + e(c.ten) + "</strong></div>");
    if (c.dien_thoai) rows.push('<div class="row"><span>Điện thoại</span><span>' + e(c.dien_thoai) + "</span></div>");
    if (c.zalo) rows.push('<div class="row"><span>Zalo</span><span>' + e(c.zalo) + "</span></div>");
    if (c.email) rows.push('<div class="row"><span>Email</span><span>' + e(c.email) + "</span></div>");
    if (!c.email && !c.dien_thoai && !c.zalo) rows.push('<p class="byline">Điện thoại và email đang được cập nhật. Bạn có thể để lại lời nhắn bằng form bên cạnh.</p>');
    document.getElementById("contact").innerHTML = '<span class="kicker">Thông tin liên hệ</span>' + rows.join("");
    document.getElementById("minh-bach").textContent = c.minh_bach || "";
  }
  showContact(base);
  window.BSHS_FS.getDoc("cai_dat/chung").then(function (c) { if (c) showContact(Object.assign({}, base, c)); }).catch(function () {});

  var f = document.getElementById("contact-form"), msg = document.getElementById("form-msg");
  f.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var d = {}; Array.prototype.forEach.call(f.elements, function (el) { if (el.name && el.type !== "checkbox") d[el.name] = el.value.trim(); });
    if (d.website) return;
    if (!d.ten) { msg.textContent = "Vui lòng nhập họ tên."; f.ten.focus(); return; }
    if (!d.dien_thoai && !d.email) { msg.textContent = "Vui lòng nhập điện thoại hoặc email để chúng tôi liên hệ lại."; f.dien_thoai.focus(); return; }
    if (!f.dong_y.checked) { msg.textContent = "Vui lòng đánh dấu đồng ý để chúng tôi được liên hệ lại."; f.dong_y.focus(); return; }
    var btn = f.querySelector("button"); btn.disabled = true; msg.textContent = "Đang gửi…";
    window.BSHS_FS.createContact({ ten: d.ten, khoa: d.khoa, benh_vien: d.benh_vien, email: d.email, dien_thoai: d.dien_thoai,
      nhu_cau: d.nhu_cau, thiet_bi: d.thiet_bi, noi_dung: d.noi_dung, tao_luc: new Date(), trang_thai: "moi" })
      .then(function () { f.reset(); msg.textContent = "Đã gửi. Cảm ơn bạn, chúng tôi sẽ liên hệ lại sớm."; })
      .catch(function () { msg.textContent = "Chưa gửi được. Vui lòng thử lại sau ít phút."; })
      .then(function () { btn.disabled = false; });
  });
});
</script>"""
page("lien-he/index.html", "lien-he", "Liên hệ", "Liên hệ Bác sĩ Hồi sức: demo thiết bị, đào tạo bằng simulator, góp bài cho thư viện.", contact, BASE)

# ---------------- Chính sách ----------------
cs = """<main class="wrap">
  <div class="page-head"><span class="kicker">Chính sách</span><h1>Chính sách dữ liệu và miễn trừ</h1>
  <p class="lead">Bác sĩ Hồi sức tôn trọng dữ liệu cá nhân của bạn và minh bạch về nguồn gốc nội dung.</p></div>
  <div class="prose">
    <h2>Ai vận hành trang này</h2>
    <p>Bác sĩ Hồi sức do VNMEDICA xây dựng. VNMEDICA là nhà phân phối thiết bị theo dõi thần kinh RAUMEDIC và theo dõi huyết động BD tại Việt Nam. Các trang sản phẩm giới thiệu thiết bị do VNMEDICA phân phối.</p>
    <h2>Dữ liệu chúng tôi thu thập</h2>
    <ul><li>Khi bạn gửi form Liên hệ: họ tên, khoa, bệnh viện, điện thoại, email, nội dung cần trao đổi và lời nhắn.</li>
      <li>Chúng tôi không dùng cookie quảng cáo và không bán hay chia sẻ dữ liệu cho bên thứ ba vì mục đích thương mại.</li></ul>
    <h2>Mục đích và thời gian lưu</h2>
    <p>Thông tin chỉ dùng để liên hệ lại về nội dung bạn đã gửi (tư vấn, báo giá, demo, đào tạo, góp bài). Dữ liệu lưu trên hạ tầng Google Firebase, chỉ người được phân quyền trong đội ngũ mới xem được, và được lưu không quá 24 tháng kể từ lần liên hệ cuối, trừ khi bạn yêu cầu xóa sớm hơn.</p>
    <h2>Quyền của bạn</h2>
    <p>Theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân, bạn có quyền được biết, đồng ý, truy cập, chỉnh sửa, xóa và rút lại sự đồng ý. Gửi yêu cầu qua <a href="{R}lien-he/index.html">trang Liên hệ</a>, ghi rõ “Yêu cầu về dữ liệu”.</p>
    <h2>Về nội dung chuyên môn</h2>
    <ul><li>Nội dung dành cho cán bộ y tế, chỉ dùng để tham khảo và đào tạo, không thay thế phán đoán lâm sàng, quy trình của bệnh viện và hướng dẫn sử dụng của nhà sản xuất.</li>
      <li>Tóm tắt nghiên cứu được biên soạn với hỗ trợ của Claude (AI) từ bài gốc, có ghi nguồn, đường dẫn bài gốc và hạn chế của nghiên cứu. Nếu phát hiện sai sót, vui lòng báo qua trang Liên hệ để chúng tôi sửa.</li>
      <li>Simulator là mô phỏng phục vụ đào tạo, không dùng cho bệnh nhân.</li>
      <li>Tên thương mại, nhãn hiệu thuộc về chủ sở hữu tương ứng. Hình trên trang là hình minh họa trừ khi ghi rõ là ảnh sản phẩm.</li></ul>
  </div>
</main>"""
page("chinh-sach/index.html", "", "Chính sách dữ liệu và miễn trừ", "Chính sách dữ liệu cá nhân và miễn trừ trách nhiệm nội dung của Bác sĩ Hồi sức.", cs, BASE)

# ---------------- Video ----------------
VIDEOS = [
 ("Huyết động · BD", "Giới thiệu nền tảng HemoSphere Alta", "Tính năng chính, ứng dụng lâm sàng và cách điều hướng màn hình.", "https://www.bd.com/en-us/videos/understanding-hemosphere-alta-advanced-monitoring-platform-video"),
 ("Huyết động · BD", "Cài đặt phần mềm Acumen HPI trên HemoSphere Alta", "Hướng dẫn từng bước thiết lập chỉ số dự báo tụt huyết áp.", "https://www.bd.com/en-us/videos/acumen-hypotension-prediction-index-hpi-software-on-hemosphere-alta-monitor-setup-video"),
 ("Ca lâm sàng · HPI", "HPI: ca lâm sàng điều trị bằng thuốc vận mạch", "Tình huống minh họa dùng thông tin HPI để quyết định thuốc vận mạch.", "https://www.bd.com/en-us/videos/acumen-hypotension-prediction-index-hpi-software-case-study2"),
 ("Ca lâm sàng · HPI", "HPI: ca lâm sàng bù dịch", "Tình huống minh họa dùng thông tin HPI để hướng dẫn bolus dịch.", "https://www.bd.com/en-us/videos/acumen-hypotension-prediction-index-hpi-software-case-study3"),
 ("Huyết động · BD", "Thông số huyết động từ sóng động mạch", "Các thông số dẫn xuất từ sóng huyết áp động mạch: HPI, Ea dyn, dP/dt.", "https://www.bd.com/en-us/videos/clinical-insights-arterial-based-hemodynamic-monitoring"),
 ("Cài đặt · BD", "Cảm biến Acumen IQ trên HemoSphere Alta", "Lắp đặt, kết nối và cài đặt cảm biến Acumen IQ.", "https://www.bd.com/en-us/videos/setup-video-for-acumen-iq-sensor-on-hemosphere-alta-monitor"),
 ("Cài đặt · BD", "Băng đo ngón tay không xâm lấn trên HemoSphere Alta", "Kết nối và cài đặt băng đo ngón tay.", "https://www.bd.com/en-us/videos/noninvasive-finger-cuff-with-hemosphere-alta-monitor-setup-video"),
 ("Cài đặt · BD", "Cảm biến oxy mô ForeSight trên HemoSphere Alta", "Kết nối, cấu hình cảm biến ForeSight để theo dõi oxy mô.", "https://www.bd.com/en-us/videos/foresight-sensor-on-hemosphere-alta-monitor-setup-video"),
 ("Cài đặt · BD", "Theo dõi SvO2 với catheter Swan-Ganz trên HemoSphere Alta", "Thiết lập theo dõi SvO2 bằng catheter động mạch phổi.", "https://www.bd.com/en-us/videos/svo2-monitoring-with-swan-ganz-catheter-and-hemosphere-alta-moni"),
 ("Thần kinh · Podcast ESICM", "Practicalities of Neuromonitoring", "ESICM Talk: Chiara Robba bàn về chỉ định và công cụ theo dõi thần kinh ở bệnh nhân có và không có tổn thương não.", "https://player.captivate.fm/episode/59854545-ddc7-4345-b947-bcfa4156fc75"),
 ("Thần kinh · Cambridge", "Theo dõi tự điều hòa sau chấn thương sọ não", "Trang giải thích PRx, Mx, ORx, TOx và CPPopt của nhóm phát triển phần mềm ICM+, Đại học Cambridge.", "https://icmplus.neurosurg.cam.ac.uk/home/applications/traumatic-brain-injury/traumatic-brain-injury/optimal-cerebral-perfusion-pressure-cppopt/"),
]
PLAY = '<span class="vc-play"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#6ee7a8"/></svg></span>'
vcards = "".join(f'<a class="video-card" href="{u}" target="_blank" rel="noopener">{PLAY}<span class="kicker">{k}</span><span class="story-title">{t}</span><span class="story-sum">{d}</span><span class="byline">Mở trang gốc ↗</span></a>' for k, t, d, u in VIDEOS)
vid = """<main class="wrap">
  <div class="page-head"><span class="kicker k-simulation">Simulation</span><h1>Video &amp; webinar</h1>
  <p class="lead">Video hướng dẫn chính thức của nhà sản xuất và tài nguyên học tập về theo dõi thần kinh, huyết động. Video phát trên trang gốc, phần lớn bằng tiếng Anh.</p></div>
  <section class="sim-band" style="margin-bottom:28px"><div style="display:grid;gap:10px"><span class="kicker">Tự thao tác</span><h2>Muốn bấm thử thay vì xem?</h2>
    <p>Simulator màn hình cảm ứng NeuroSmart logO và HemoSphere Alta có kịch bản lâm sàng và chế độ tự học.</p>
    <div class="sim-links"><a class="g" href="{R}simulator/neurosmart/index.html">NeuroSmart logO ›</a><a class="r" href="{R}simulator/hemosphere/index.html">HemoSphere Alta ›</a></div></div></section>
  <div class="video-grid">""" + vcards + """</div>
  <p class="byline page-block">Bạn có video bài giảng, webinar muốn giới thiệu? <a href="{R}lien-he/index.html">Gửi cho Bác sĩ Hồi sức</a>.</p>
</main>"""
page("video/index.html", "simulator", "Video & webinar", "Video hướng dẫn chính thức HemoSphere Alta, HPI và tài nguyên học tập về theo dõi thần kinh, tự điều hòa não.", vid, BASE)

# ---------------- Bài viết ----------------
article = """<main class="wrap">
  <article class="article" id="bai"><p class="empty">Đang tải bài…</p></article>
</main>
<script>
document.addEventListener("DOMContentLoaded", function () {
  var UI = window.CatrucUI, box = document.getElementById("bai"), back = '<a class="back-link" href="index.html">← Tin tức</a>';
  var id = new URLSearchParams(location.search).get("id");
  if (!id) { box.innerHTML = back + '<p class="empty">Không tìm thấy bài.</p>'; return; }
  window.BSHS_FS.article(id).then(function (t) {
    if (!t) { box.innerHTML = back + '<p class="empty">Bài chưa được đăng hoặc đã gỡ. <a href="index.html">Xem tin khác</a>.</p>'; return; }
    if (!t.trang_thai && t.link && t.link.indexOf("tin-tuc/" + id + "/") === 0) { location.replace(UI.href(t.link)); return; }
    document.title = t.tieu_de + " · Bác sĩ Hồi sức";
    box.innerHTML = back + UI.article(t);
  }).catch(function () { box.innerHTML = back + '<p class="empty">Chưa tải được bài. Vui lòng thử lại.</p>'; });
});
</script>"""
page("tin-tuc/bai.html", "tin-tuc", "Bài viết", "Bài viết trên Bác sĩ Hồi sức.", article, BASE)

# ---------------- 404 & chuyển hướng ----------------
p404 = """<main class="wrap"><div class="page-head"><span class="kicker">404</span><h1>Không tìm thấy trang</h1>
<p class="lead">Trang có thể đã được đổi địa chỉ. Về <a href="/index.html">trang chủ</a> hoặc mở <a href="/tin-tuc/index.html">Tin tức</a>.</p></div></main>"""
page("404.html", "", "Không tìm thấy trang", "Không tìm thấy trang.", p404, ["assets/js/site.js"], root="/")
print("done")
