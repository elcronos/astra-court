#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
D="${D:-$HOME/.codex/skills/3d-asset-creator}"
node "$D/scripts/glb-inspect.mjs" White-9.glb --class hero --tier phone --out qa --json
node "$D/scripts/turntable.mjs" White-9.glb --out qa/white9 --bible look-bible.json --camera look-bible.json --size 620 --browser '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' --json
