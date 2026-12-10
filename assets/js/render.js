/* Bác sĩ Hồi sức — dựng thẻ tin, danh sách bài, sóng monitor từ dữ liệu. Cần: hinh.js, tin-tuc.js */
(function () {
  var root = document.documentElement.getAttribute("data-root") || "./";
  var LOAI = window.CATRUC_LOAI_TIN || {};

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function href(link) { return /^https?:\/\//.test(link || "") ? link : root + (link || ""); }
  function ext(link) { return /^https?:\/\//.test(link || "") ? ' target="_blank" rel="noopener"' : ""; }
  function kicker(t) { return '<span class="kicker k-' + esc(t.loai) + '">' + esc(LOAI[t.loai] || t.loai) + (t.chu_de ? " · " + esc(t.chu_de) : "") + "</span>"; }
  function fig(t, slice) { return '<span class="fig">' + window.CatrucHinh.svg(t.hinh, "Minh họa: " + t.tieu_de, slice) + "</span>"; }
  function linkOf(t) { return t.link || ("tin-tuc/bai.html?id=" + encodeURIComponent(t.id)); }
  function byline(t) { return t.nguon ? '<span class="byline">' + esc(t.nguon) + "</span>" : ""; }
  function ngay(t) {
    var d = t.dang_luc || t.ngay; if (!d) return "";
    var m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? (+m[3]) + "/" + (+m[2]) + "/" + m[1] : "";
  }
  function para(x) { return String(x || "").split(String.fromCharCode(10)).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return "<p>" + esc(l) + "</p>"; }).join(""); }
  function sec(title, body) { return body ? '<section class="a-sec"><h2>' + title + "</h2>" + body + "</section>" : ""; }

  var UI = {
    esc: esc, href: href, linkOf: linkOf, ngay: ngay,
    /* Nội dung một bài (dùng chung cho trang bài tĩnh và trang bài từ dashboard) */
    article: function (t) {
      var tags = [];
      if (t.khung === "abstract") tags.push('<span class="a-tag">Điểm tin, tóm tắt từ abstract</span>');
      if (t.ai_ho_tro) tags.push('<span class="a-tag">' + (t.nguoi_duyet_cm ? "Biên soạn với hỗ trợ của AI · Duyệt: " + esc(t.nguoi_duyet_cm) : "Claude (AI) hỗ trợ biên soạn") + "</span>");
      var quick = (t.tom_nhanh || []).filter(Boolean);
      var hc = t.han_che || (t.khung === "abstract" ? "Tóm tắt dựa trên abstract, chưa đánh giá được bản đầy đủ; cần thận trọng khi áp dụng." : "");
      var d = ngay(t);
      return '<header class="a-head"><span class="kicker k-' + esc(t.loai) + '">' + esc(LOAI[t.loai] || t.loai) + (t.chu_de ? " · " + esc(t.chu_de) : "") + "</span>" +
        "<h1>" + esc(t.tieu_de) + "</h1>" + (t.tom_tat ? '<p class="lead">' + esc(t.tom_tat) + "</p>" : "") +
        '<p class="byline">' + esc(t.nguon || "") + (d ? " · Đăng " + d : "") + "</p>" +
        (tags.length ? '<div class="a-tags">' + tags.join("") + "</div>" : "") + "</header>" +
        '<span class="fig a-fig">' + window.CatrucHinh.svg(t.hinh, "Minh họa: " + t.tieu_de) + "</span>" +
        '<div class="a-body">' +
        (quick.length ? '<section class="a-quick"><h2>Tóm nhanh</h2><ul>' + quick.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul></section>" : "") +
        sec("Bối cảnh", para(t.boi_canh)) + sec("Thiết kế nghiên cứu", para(t.thiet_ke)) + sec("Kết quả chính", para(t.ket_qua)) +
        sec("Ý nghĩa lâm sàng", para(t.y_nghia)) + para(t.noi_dung) + sec("Hạn chế", para(hc)) +
        ((t.xem_them || []).length ? '<section class="a-more"><h2>Xem thêm trên Bác sĩ Hồi sức</h2><ul>' + t.xem_them.map(function (x) { return '<li><a href="' + href(x[1]) + '">' + esc(x[0]) + " →</a></li>"; }).join("") + "</ul></section>" : "") +
        (t.link_goc ? '<p class="a-src">Nguồn: <a href="' + esc(t.link_goc) + '" target="_blank" rel="noopener">' + esc(t.nguon || t.link_goc) + " ↗</a></p>" : "") +
        '<p class="a-note">Thông tin dành cho cán bộ y tế, dùng để tham khảo và đào tạo, không thay thế phán đoán lâm sàng và hướng dẫn sử dụng của nhà sản xuất.</p>' +
        "</div>";
    },
    story: function (t, o) {
      o = o || {};
      return '<a class="story" href="' + href(linkOf(t)) + '"' + ext(linkOf(t)) + ">" + (o.fig === false ? "" : fig(t)) + kicker(t) +
        '<span class="story-title">' + esc(t.tieu_de) + "</span>" +
        (o.sum ? '<span class="story-sum">' + esc(t.tom_tat) + "</span>" : "") + byline(t) + "</a>";
    },
    lead: function (t) {
      return '<a class="lead-story" href="' + href(linkOf(t)) + '"' + ext(linkOf(t)) + '><span class="ls-text">' + kicker(t) +
        '<span class="story-title">' + esc(t.tieu_de) + '</span><span class="story-sum">' + esc(t.tom_tat) + "</span>" + byline(t) + "</span>" + fig(t, true) + "</a>";
    },
    feature: function (t) {
      return '<a class="feature-card" href="' + href(linkOf(t)) + '"' + ext(linkOf(t)) + ">" + fig(t) + '<span class="fc-cap">' + kicker(t).replace("kicker ", "kicker k-dark ") +
        '<span class="story-title">' + esc(t.tieu_de) + '</span><span class="story-sum">' + esc(t.tom_tat) + "</span>" + byline(t) + "</span></a>";
    },
    paperItem: function (p) {
      var type = p.chu_de.indexOf("Guideline") >= 0 ? "Guideline" : "Nghiên cứu";
      return '<a class="list-item" href="' + root + "nghien-cuu/index.html#" + esc(p.id) + '">' +
        '<span class="kicker k-' + (type === "Guideline" ? "guideline" : "nghien-cuu") + '">' + esc(p.chu_de.join(" · ")) + "</span>" +
        '<span class="story-title">' + esc(p.ten) + "</span>" +
        '<span class="story-sum">' + esc(p.ket_qua.split(". ")[0].replace(/\.$/, "")) + ".</span>" +
        '<span class="byline"><strong>' + type + "</strong> | " + esc(p.nguon) + " | " +
        (p.viet_nam ? '<span class="badge-vn">Việt Nam</span>' : '<span class="badge-dich">Bản tóm tắt tiếng Việt</span>') + "</span></a>";
    },
    /* Đường sóng monitor dài 2400 đơn vị, lặp lại đều để chạy liên tục */
    wave: function (kind) {
      var g = function (p, c, s) { return Math.exp(-Math.pow((p - c) / s, 2)); };
      var fn = kind === "icp"
        ? function (p) { return g(p, 0.14, 0.05) + 0.9 * g(p, 0.32, 0.06) + 0.55 * g(p, 0.52, 0.07); }
        : function (p) { return p < 0.1 ? Math.sin(p / 0.1 * Math.PI / 2) : Math.exp(-(p - 0.1) * 3.4) * 0.95 + 0.14 * Math.exp(-Math.pow((p - 0.36) / 0.035, 2)); };
      var base = kind === "icp" ? 100 : 84, amp = kind === "icp" ? 80 : 72, d = "";
      for (var x = 0; x <= 2400; x += 3) {
        var p = (x % 150) / 150;
        d += (x ? "L" : "M") + x + " " + (base - amp * fn(p)).toFixed(1) + " ";
      }
      return d;
    },
    waveSvg: function (kind, color) {
      return '<div class="wave-clip"><svg class="wave-run" viewBox="0 0 2400 110" preserveAspectRatio="none" aria-hidden="true"><path d="' + UI.wave(kind) +
        '" fill="none" stroke="' + color + '" stroke-width="2" vector-effect="non-scaling-stroke"/></svg></div>';
    }
  };
  window.CatrucUI = UI;
})();
(function () {
  if (typeof document === "undefined" || !document.querySelectorAll) return;
  Array.prototype.forEach.call(document.querySelectorAll("[data-hinh]"), function (el) {
    el.innerHTML = window.CatrucHinh.svg(el.getAttribute("data-hinh"), el.getAttribute("data-label"), el.hasAttribute("data-slice"));
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-wave]"), function (el) {
    el.innerHTML = window.CatrucUI.waveSvg(el.getAttribute("data-wave"), el.getAttribute("data-color") || "#6ee7a8");
  });
})();
