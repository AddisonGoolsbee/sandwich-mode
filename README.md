# Sandwich Mode

A Google Chrome extension which randomly transforms website images into 3D rotating sandwiches

![Demo of Sandwich Mode](assets/demo.webp)

## Development

- `npm i` to install dependencies
- `npm run build` to build. Then, go to `chrome://extensions`, toggle `Developer Mode`, click `Load Unpacked`, and select the `dist` folder 
- `npm run watch` to enable live reload. Download [Extensions Reloader](https://chromewebstore.google.com/detail/extensions-reloader/fimgfedafeadlieiabdeeaodndnlbhid), and click the extension to reload the Sandwich Mode extension.
- `npm run build:firefox` to build the Firefox add-on into `firefox/sandwich-mode.zip` (requires Node 20+ and macOS `sed`)
 
