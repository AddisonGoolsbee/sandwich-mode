#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="$PWD/firefox"
rm -rf "${OUT:?}"
mkdir -p "$OUT"
cp -R dist "$OUT/ext"
rm "$OUT/ext/background.js"
sed -i '' 's#chrome-extension://#moz-extension://#' "$OUT/ext/content.css"
node -e '
const fs = require("fs");
const file = process.argv[1];
const m = JSON.parse(fs.readFileSync(file, "utf8"));
delete m.background;
m.browser_specific_settings = { gecko: { id: "sandwich-mode@addisongoolsbee.com", strict_min_version: "140.0", data_collection_permissions: { required: ["none"] } }, gecko_android: { strict_min_version: "142.0" } };
fs.writeFileSync(file, JSON.stringify(m, null, 4) + "\n");
' "$OUT/ext/manifest.json"
(cd "$OUT/ext" && zip -qr -X "$OUT/sandwich-mode.zip" .)
echo "$OUT/sandwich-mode.zip"
