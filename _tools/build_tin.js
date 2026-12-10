#!/usr/bin/env node
/* Bác sĩ Hồi sức — sinh dữ liệu và trang bài tĩnh từ thư mục _noi-dung.
   Chạy: node _tools/build_tin.js   (từ thư mục gốc của web)
   - _noi-dung/tin.json        → assets/data/tin-tuc.js + tin-tuc/<id>/index.html (mỗi bài một trang, có thẻ chia sẻ)
   - _noi-dung/nghien-cuu.json → assets/data/nghien-cuu.js
   - sitemap.xml */
const fs = require("fs");
const path = require("path");
const SITE = path.resolve(__dirname, "..");
const URL = "https://bacsihoisuc.github.io/";
const VER = process.env.VER || "20261211b";
const FONTS = "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Literata:opsz,wght@7..72,500;7..72,700;7..72,800&display=swap";
const LOAI = {
  "nghien-cuu": "Nghiên cứu",
  "san-pham": "Sản phẩm",
  "sang-tao": "Sáng tạo",
  "su-kien": "Sự kiện & đào tạo",
  "simulation": "Simulation"
};

const read = (f) => JSON.parse(fs.readFileSync(path.join(SITE, "_noi-dung", f), "utf8"));
const tin = read("tin.json");
const nc = read("nghien-cuu.json");
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* Kiểm tra dữ liệu */
const CAM = /(báo giá|giá bán|\bgiá\b|vnđ|vnd|triệu đồng|gói thầu|hồ sơ thầu|\bthầu\b|tskt)/i;
const ids = new Set();
const problems = [];
tin.forEach((t) => {
  if (ids.has(t.id)) problems.push("Trùng mã tin: " + t.id);
  ids.add(t.id);
  if (!LOAI[t.loai]) problems.push(t.id + ": chuyên mục lạ " + t.loai);
  const txt = [t.tieu_de, t.tom_tat, (t.tom_nhanh || []).join(" "), t.boi_canh, t.thiet_ke, t.ket_qua, t.y_nghia, t.han_che, t.noi_dung].join(" ");
  if (CAM.test(txt)) problems.push(t.id + ": có từ liên quan giá/thầu → " + txt.match(CAM)[0]);
  const own = !t.link || t.trang_rieng;
  if (own && t.loai === "nghien-cuu" && !t.han_che && t.khung !== "abstract") problems.push(t.id + ": bài nghiên cứu thiếu mục hạn chế");
  if (own && ["nghien-cuu", "sang-tao", "san-pham"].includes(t.loai) && !t.link_goc) problems.push(t.id + ": thiếu link bài gốc");
});
nc.bai.forEach((p) => {
  if (ids.has("nc:" + p.id)) problems.push("Trùng mã thư viện: " + p.id);
  ids.add("nc:" + p.id);
  if (/pubmed\.ncbi\.nlm\.nih\.gov\/\?term=/.test(p.link)) problems.push("Thư viện " + p.id + ": link là trang tìm kiếm, nên đổi sang DOI/PubMed");
});
if (problems.length) { console.log("CẢNH BÁO:\n - " + problems.join("\n - ")); }

/* Dữ liệu cho trình duyệt */
const out = tin.map((t, i) => {
  const o = Object.assign({}, t);
  if (!o.link) o.link = "tin-tuc/" + o.id + "/index.html";
  if (o.thu_tu == null) o.thu_tu = i;
  delete o.trang_rieng;
  return o;
});
fs.writeFileSync(path.join(SITE, "assets/data/tin-tuc.js"),
  "/* Bác sĩ Hồi sức — DỮ LIỆU TIN TỨC (tệp sinh tự động từ _noi-dung/tin.json, đừng sửa tay: sửa tin.json rồi chạy node _tools/build_tin.js) */\n" +
  "window.CATRUC_LOAI_TIN = " + JSON.stringify(LOAI, null, 2) + ";\n\nwindow.CATRUC_TIN = " + JSON.stringify(out, null, 1) + ";\n");
fs.writeFileSync(path.join(SITE, "assets/data/nghien-cuu.js"),
  "/* Bác sĩ Hồi sức — DỮ LIỆU THƯ VIỆN (tệp sinh tự động từ _noi-dung/nghien-cuu.json, đừng sửa tay) */\n" +
  "window.CATRUC_CHU_DE = " + JSON.stringify(nc.chu_de) + ";\n\nwindow.CATRUC_NGHIEN_CUU = " + JSON.stringify(nc.bai, null, 1) + ";\n");

/* Dựng trang bằng chính render.js / hinh.js của web để nội dung tĩnh và nội dung từ dashboard giống hệt nhau */
global.window = { CATRUC_LOAI_TIN: LOAI };
global.document = { documentElement: { getAttribute: () => "../../" } };
require(path.join(SITE, "assets/js/hinh.js"));
require(path.join(SITE, "assets/js/render.js"));
const UI = global.window.CatrucUI;

const SCRIPTS = ["assets/data/tin-tuc.js", "assets/js/firebase-config.js", "assets/js/fs-public.js", "assets/js/site.js", "assets/js/hinh.js", "assets/js/render.js"];
let pages = 0;
out.forEach((t) => {
  if (t.link !== "tin-tuc/" + t.id + "/index.html") return;
  const root = "../../";
  const pageUrl = URL + "tin-tuc/" + t.id + "/";
  const img = fs.existsSync(path.join(SITE, "assets/img/og/" + t.id + ".png")) ? URL + "assets/img/og/" + t.id + ".png" : URL + "assets/img/og/chung.png";
  const desc = (t.tom_tat || "").slice(0, 300);
  const ld = {
    "@context": "https://schema.org", "@type": "Article", headline: t.tieu_de, description: desc, inLanguage: "vi",
    datePublished: t.ngay || undefined, image: img, mainEntityOfPage: pageUrl,
    publisher: { "@type": "Organization", name: "Bác sĩ Hồi sức", url: URL }
  };
  const html = `<!doctype html>
<html lang="vi" data-root="${root}" data-page="tin-tuc">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.tieu_de)} · Bác sĩ Hồi sức</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${pageUrl}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Bác sĩ Hồi sức">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${esc(t.tieu_de)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${pageUrl}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b1620">
<link rel="icon" href="${root}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${root}assets/css/style.css?v=${VER}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<header id="site-header"></header>
<main class="wrap">
  <article class="article" id="bai" data-id="${esc(t.id)}">
<a class="back-link" href="${root}tin-tuc/index.html">← Tin tức</a>
${UI.article(t)}
  </article>
  <section class="a-related" id="lien-quan" hidden><div class="sec-head"><h2>Đọc tiếp</h2></div><div class="news-list" id="lq"></div></section>
</main>
<footer id="site-footer"></footer>
${SCRIPTS.map((s) => `<script src="${root}${s}?v=${VER}"></script>`).join("\n")}
<script>
document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("bai"), id = box.getAttribute("data-id"), UI = window.CatrucUI, back = box.querySelector(".back-link").outerHTML;
  window.BSHS_FS.article(id).then(function (t) {
    if (!t) { box.innerHTML = back + '<p class="empty">Bài này đã được gỡ. <a href="' + UI.href("tin-tuc/index.html") + '">Xem tin khác</a>.</p>'; return; }
    if (t.trang_thai) { box.innerHTML = back + UI.article(t); document.title = t.tieu_de + " · Bác sĩ Hồi sức"; }
  }).catch(function () {});
  window.BSHS_FS.news().then(function (all) {
    var me = all.find(function (x) { return x.id === id; }) || {};
    var same = all.filter(function (x) { return x.id !== id && x.loai === me.loai; }), other = all.filter(function (x) { return x.id !== id && x.loai !== me.loai; });
    var pick = same.slice(0, 2).concat(other).slice(0, 3);
    if (!pick.length) return;
    document.getElementById("lq").innerHTML = pick.map(function (x) { return UI.story(x, { sum: true }); }).join("");
    document.getElementById("lien-quan").hidden = false;
  }).catch(function () {});
});
</script>
</body>
</html>
`;
  const dir = path.join(SITE, "tin-tuc", t.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  pages++;
});

/* sitemap.xml */
const fixed = ["", "tin-tuc/", "san-pham/", "san-pham/neurosmart-logo/", "san-pham/mpr2-logo/", "san-pham/hemosphere-alta/",
  "nghien-cuu/", "guideline/", "quy-trinh/", "quy-trinh/sibicc-icp/", "simulator/", "simulator/neurosmart/", "simulator/hemosphere/", "lien-he/"];
const today = new Date().toISOString().slice(0, 10);
const urls = fixed.map((u) => ({ loc: URL + u, lastmod: today }))
  .concat(out.filter((t) => t.link === "tin-tuc/" + t.id + "/index.html").map((t) => ({ loc: URL + "tin-tuc/" + t.id + "/", lastmod: t.ngay || today })));
fs.writeFileSync(path.join(SITE, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join("\n") + "\n</urlset>\n");
console.log("Tin: " + out.length + " · trang bài: " + pages + " · thư viện: " + nc.bai.length + " · sitemap: " + urls.length + " địa chỉ");
