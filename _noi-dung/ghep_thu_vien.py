# Ghép thư viện: nghien-cuu.json (bài đã có) + thu_vien_them.py (bài bổ sung) → nghien-cuu.json đầy đủ cho build
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from thu_vien_them import C
goc = json.load(open(os.path.join(D, "nghien-cuu-goc.json"), encoding="utf-8"))
ids = set(); out = []
for b in goc["bai"] + C:
    if b["id"] in ids: print("Trùng:", b["id"]); continue
    ids.add(b["id"])
    if not b.get("nam"):
        m = re.findall(r"(19|20)\d\d", b.get("nguon", "")); y = re.search(r"(19|20)\d\d", b.get("nguon", ""))
        b["nam"] = int(y.group(0)) if y else 0
    out.append(b)
# Bài nổi bật giữ thứ tự đầu; còn lại xếp năm giảm dần
dau = [b for b in out if b["id"] in [x["id"] for x in goc["bai"][:6]]]
sau = sorted([b for b in out if b not in dau], key=lambda b: -b["nam"])
goc["bai"] = dau + sau
for cd in ["Nhi khoa"]:
    if cd not in goc["chu_de"] and sum(cd in b["chu_de"] for b in out) >= 3: goc["chu_de"].append(cd)
json.dump(goc, open(os.path.join(D, "nghien-cuu.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(goc["bai"]), "bài; Việt Nam:", sum(1 for b in goc["bai"] if b.get("viet_nam")))
