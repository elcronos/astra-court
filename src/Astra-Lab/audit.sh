#!/bin/sh
set -eu
cd "$(dirname "$0")"
D="$HOME/.codex/skills/3d-asset-creator"
export ASSET_DEPS_DIR="${ASSET_DEPS_DIR:-/tmp/white9-skill/scripts}"
MODEL=../Astra-Court/site/lab/white-9.glb
node pack.cjs
node "$D/scripts/glb-inspect.mjs" "$MODEL" --class hero --tier desk --out qa --json
node "$D/scripts/turntable.mjs" "$MODEL" --out qa/athlete --bible look-bible.json --camera look-bible.json --size 600 --browser '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' --json
