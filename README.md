<p align="center"><img src="public/icon128.png" width="96" alt=""></p>

<h1 align="center">Sandwich Mode</h1>

<p align="center">Random images on the websites you visit turn into spinning 3D sandwiches.</p>

<p align="center"><a href="https://chromewebstore.google.com/detail/idedpcadgbndpbgnacfbagcmdnioibhm"><b>Get it for Chrome</b></a> · <a href="https://addons.mozilla.org/firefox/addon/sandwich-mode/"><b>Get it for Firefox</b></a></p>

<p align="center"><img src="assets/readme/browsing.gif" alt="Scrolling a gallery of wolf photos where some of the photos are spinning sandwiches"></p>

### How it works

- **Every image rolls once.** When a page loads, each image gets a random number. If it lands under your odds, that image becomes a sandwich.
- **You pick the odds.** Anywhere from every image down to one in a million (0.0001%). Drag the slider or type a number. Default is 10%.
- **Open tabs update live.** No reload. The same images stay sandwiches as you move the slider, they don't reshuffle.
- **No repeats on a page.** Sandwiches get dealt from a shuffled deck of 67, so you see every one before any comes back.

<p align="center"><img src="assets/readme/slider.gif" alt="Dragging the frequency slider from 0 to 100 percent while the photos on the page turn into sandwiches"></p>

### 67 sandwiches

66 of them come from [rotatingsandwiches.com](https://rotatingsandwiches.com). The 67th is the original sesame one this extension started with.

<p align="center"><img src="assets/readme/sandwiches.jpg" alt="Grid of all 67 sandwiches"></p>

### Private

No accounts, analytics or network requests. Every sandwich ships inside the extension. The only thing it stores is your frequency setting. It asks for access to https sites because that's where it swaps the images. The popup follows your light or dark mode.

<p align="center"><img src="assets/readme/popup.png" width="540" alt="The popup in light mode at 10 percent and in dark mode at 0.05 percent"></p>

### Development

- `npm i` to install dependencies
- `npm run build` to build. Then go to `chrome://extensions`, turn on Developer Mode, click Load Unpacked and pick the `dist` folder
- `npm run watch` for live reload. Install [Extensions Reloader](https://chromewebstore.google.com/detail/extensions-reloader/fimgfedafeadlieiabdeeaodndnlbhid) and click it to reload Sandwich Mode
- `npm run build:firefox` builds the Firefox add-on into `firefox/sandwich-mode.zip` (needs Node 20+ and macOS `sed`)

### License

Code is [MIT](LICENSE). The sandwich animations are from [rotatingsandwiches.com](https://rotatingsandwiches.com) and not covered by it.
