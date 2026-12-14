#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
source env.sh
bash sheets.sh
node sheets.cjs
"$py" detect.py > run.log
"$cvpy" prep.py > prep.log
"$py" native.py > native.log
"$cvpy" assess.py | tee assess.log
"$cvpy" verify.py
bash sheets.sh
node sheets.cjs
