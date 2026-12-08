#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="$PWD/safari"
rm -rf "${OUT:?}"
mkdir -p "$OUT"
cp -R dist "$OUT/ext"
sed -i '' 's#chrome-extension://__MSG_@@extension_id__/#/#' "$OUT/ext/content.css"
xcrun safari-web-extension-converter "$OUT/ext" --project-location "$OUT/proj" --app-name "Sandwich Mode" \
  --bundle-identifier com.addisongoolsbee.sandwichmode --macos-only --no-open --no-prompt --copy-resources
sed -i '' 's/"com.addisongoolsbee.Sandwich-Mode"/"com.addisongoolsbee.sandwichmode"/' "$OUT/proj/Sandwich Mode/Sandwich Mode.xcodeproj/project.xcproj"
xcodebuild -project "$OUT/proj/Sandwich Mode/Sandwich Mode.xcodeproj" -scheme "Sandwich Mode" -configuration Debug \
  -derivedDataPath "$OUT/build" CODE_SIGN_IDENTITY="-" CODE_SIGN_STYLE=Manual DEVELOPMENT_TEAM="" build -quiet
echo "$OUT/build/Build/Products/Debug/Sandwich Mode.app"
