# Tạo ảnh chia sẻ (OG 1200x630) cho trang chủ và từng bài tin: python3 _tools/og.py (cần playwright)
import json, sys, html, os
from playwright.sync_api import sync_playwright
SITE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out=os.path.join(SITE,"assets/img/og"); os.makedirs(out,exist_ok=True)
tin=json.load(open(SITE+"/_noi-dung/tin.json",encoding="utf-8"))
items=tin if isinstance(tin,list) else tin.get("tin",tin)
pages=[("chung","Bác sĩ Hồi sức","Tóm tắt nghiên cứu tiếng Việt · quy trình · mô phỏng lâm sàng cho bác sĩ hồi sức và gây mê","Hồi sức thần kinh · Huyết động")]
for t in items:
    if os.path.exists(f"{SITE}/tin-tuc/{t['id']}/index.html"):
        pages.append((t['id'], t.get('tieu_de') or t.get('ten'), t.get('tom_tat') or t.get('mo_ta') or "", (t.get('chu_de') if isinstance(t.get('chu_de'),str) else (t.get('chu_de') or ['Tin chuyên môn'])[0])))
TPL="""<html><head><style>
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;font-family:Inter,'DejaVu Sans',sans-serif;background:#0b1620;color:#fff;position:relative;overflow:hidden}
.g{position:absolute;inset:0;background:radial-gradient(900px 500px at 85%% 110%%,rgba(10,111,147,.55),transparent 60%%),radial-gradient(600px 400px at 0%% 0%%,rgba(110,231,168,.10),transparent 60%%)}
.w{position:absolute;left:0;right:0;bottom:118px;height:120px;opacity:.35}
.c{position:absolute;inset:64px 72px 56px 72px;display:flex;flex-direction:column}
.k{font-size:24px;letter-spacing:.14em;text-transform:uppercase;color:#6ee7a8;font-weight:600}
h1{font-size:%(fs)dpx;line-height:1.14;font-weight:800;margin-top:22px;letter-spacing:-.01em;max-width:1040px}
p{font-size:28px;line-height:1.4;color:#b9c7d2;margin-top:22px;max-width:1000px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.f{margin-top:auto;display:flex;align-items:center;gap:16px;font-size:26px;font-weight:700}
.f small{font-weight:500;color:#8aa0b0;font-size:22px;margin-left:auto}
</style></head><body><div class="g"></div>
<svg class="w" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 70 H360 L400 40 L440 100 L480 20 L520 85 L560 60 H1200" fill="none" stroke="#6ee7a8" stroke-width="3"/></svg>
<div class="c"><div class="k">%(k)s</div><h1>%(t)s</h1><p>%(d)s</p>
<div class="f"><svg width="44" height="44" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#12324a"/><path d="M4 18h6l2-6 3 10 2-12 3 8h8" fill="none" stroke="#6ee7a8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Bác sĩ Hồi sức<small>bacsihoisuc.github.io</small></div></div></body></html>"""
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":1200,"height":630})
    for pid,t,d,k in pages:
        t=t or "Bác sĩ Hồi sức"; fs=64 if len(t)<60 else (54 if len(t)<95 else 46)
        pg.set_content(TPL%dict(t=html.escape(t),d=html.escape(d or ""),k=html.escape(k),fs=fs))
        pg.screenshot(path=f"{out}/{pid}.png")
    b.close()
print(len(pages))
