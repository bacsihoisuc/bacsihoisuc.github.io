# Ghép tin.json từ các tệp tin_moi_*.py và tin cũ còn giữ (chạy lại an toàn)
import json, os, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from tin_moi_1 import A
from tin_moi_2 import B
cu = {t["id"]: t for t in json.load(open(os.path.join(D, "tin_cu.json"), encoding="utf-8"))}
moi = {t["id"]: t for t in A + B}
XEM = {
 "tl021": [["Simulator NeuroSmart logO: kịch bản CPP dưới CPPopt", "simulator/neurosmart/index.html"]],
 "tl018": [["Simulator NeuroSmart logO", "simulator/neurosmart/index.html"]],
 "hype": [["Simulator HemoSphere Alta: màn hình HPI", "simulator/hemosphere/index.html"]],
 "hype-2": [["Simulator HemoSphere Alta: màn hình HPI", "simulator/hemosphere/index.html"]],
 "tl007": [["Simulator HemoSphere Alta", "simulator/hemosphere/index.html"]],
 "flotrac-thuat-toan": [["Simulator HemoSphere Alta", "simulator/hemosphere/index.html"], ["Trang sản phẩm HemoSphere Alta", "san-pham/hemosphere-alta/index.html"]],
 "alta-thong-so-moi": [["Trang sản phẩm HemoSphere Alta", "san-pham/hemosphere-alta/index.html"], ["Thử simulator HemoSphere Alta", "simulator/hemosphere/index.html"]],
 "bd-apm": [["Trang sản phẩm HemoSphere Alta", "san-pham/hemosphere-alta/index.html"]],
 "neurosmart-gioi-thieu": [["Trang sản phẩm NeuroSmart logO", "san-pham/neurosmart-logo/index.html"], ["Thử simulator NeuroSmart logO", "simulator/neurosmart/index.html"]],
 "tl010": [["Trang sản phẩm NeuroSmart logO", "san-pham/neurosmart-logo/index.html"]],
 "tl020": [["Phác đồ SIBICC tiếng Việt", "quy-trinh/sibicc-icp/index.html"]],
 "tl019": [["Phác đồ SIBICC tiếng Việt (chỉ theo dõi ICP)", "quy-trinh/sibicc-icp/index.html"]],
}
THU_TU = ["tl021","synapse-icu","hype","tl018","hype-2","neurosmart-gioi-thieu","tl038","tl017","alta-thong-so-moi","tl012","tl011",
 "tu-dieu-hoa-xu-huong","tl009","tl010","flotrac-thuat-toan","tl020","tl019","tl041","tl014","tl007","tl005","tl008","tl023","aries-2012","tl022","tl013","bd-apm",
 "sim-alta","sim-neuro"]
out = []
for i, k in enumerate(THU_TU):
    t = dict(moi.get(k) or cu[k])
    if k in XEM: t["xem_them"] = (t.get("xem_them") or []) + [x for x in XEM[k] if x not in (t.get("xem_them") or [])]
    t["thu_tu"] = i
    out.append(t)
left = [k for k in moi if k not in THU_TU]
if left: print("Chưa xếp:", left)
json.dump(out, open(os.path.join(D, "tin.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(out), "tin")
