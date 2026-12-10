#!/bin/sh
# Dựng lại toàn bộ web từ _noi-dung: chạy từ thư mục gốc của web
set -e
python3 _noi-dung/ghep_tin.py
python3 _noi-dung/ghep_thu_vien.py
node _tools/build_tin.js
python3 _tools/build_pages.py
