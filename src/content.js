const ATTR = "data-sandwich-mode";
const SANDWICHES = 67;
const rolls = new WeakMap();
const roots = new Set();
const watched = new WeakSet();
let deck = [];
let previous = null;
let threshold = 0;
let pending = false;

function draw() {
  if (!deck.length) {
    deck = Array.from({ length: SANDWICHES }, (_, i) => String(i));
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    if (deck[deck.length - 1] === previous) [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
  }
  return (previous = deck.pop());
}

function roll(img) {
  let r = rolls.get(img);
  if (!r) {
    r = { chance: Math.random(), pick: null };
    rolls.set(img, r);
  }
  return r;
}

function onScreen(img) {
  const r = img.getBoundingClientRect();
  return r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth && r.width > 0;
}

function imagesIn(root) {
  if (root.nodeType === 11) return root.querySelectorAll("img");
  return root.tagName === "IMG" ? [root] : root.firstElementChild ? root.getElementsByTagName("img") : [];
}

function applyAll(root) {
  const imgs = imagesIn(root);
  const changes = [];
  for (const img of imgs) {
    const r = roll(img);
    const on = r.chance < threshold;
    if (on !== img.hasAttribute(ATTR)) changes.push([img, on, r]);
  }
  const fades = changes.map(([img]) => onScreen(img));
  changes.forEach(([img, on, r], i) => {
    if (on) img.setAttribute(ATTR, (r.pick ??= draw()));
    else img.removeAttribute(ATTR);
    if (fades[i]) img.animate({ filter: ["opacity(0)", "opacity(1)"] }, { duration: 300, easing: "ease-out", composite: "add" });
  });
}

function applyEverywhere() {
  applyAll(document.documentElement);
  for (const ref of roots) {
    const root = ref.deref();
    if (root) applyAll(root);
    else roots.delete(ref);
  }
}

const observer = new MutationObserver((mutations) => {
  for (const m of mutations)
    for (const node of m.addedNodes)
      if (node.nodeType === 1) {
        applyAll(node);
        findShadows(node);
      }
});

let sheet;

function shadowSheet() {
  if (sheet) return sheet;
  sheet = new CSSStyleSheet();
  let css = `img[${ATTR}] { object-position: -99999px 0 !important; background: center / contain no-repeat !important; }`;
  for (let i = 0; i < SANDWICHES; i++) css += `img[${ATTR}="${i}"] { background-image: url("${chrome.runtime.getURL(`sandwiches/${i}.webp`)}") !important; }`;
  sheet.replaceSync(css);
  return sheet;
}

function watch(root) {
  if (!root || watched.has(root)) return;
  watched.add(root);
  roots.add(new WeakRef(root));
  root.adoptedStyleSheets.push(shadowSheet());
  observer.observe(root, { childList: true, subtree: true });
  applyAll(root);
  findShadows(root);
}

function findShadows(node) {
  if (node.shadowRoot) watch(node.shadowRoot);
  if (!node.firstElementChild) return;
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT);
  while (walker.nextNode()) if (walker.currentNode.shadowRoot) watch(walker.currentNode.shadowRoot);
}

chrome.storage.local.get({ sandwichFrequency: 10 }, ({ sandwichFrequency }) => {
  threshold = sandwichFrequency / 100;
  applyAll(document.documentElement);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("sandwich-mode-shadow", (e) => {
    const host = e.composedPath()[0];
    queueMicrotask(() => watch(host.shadowRoot));
  }, true);
  findShadows(document.documentElement);
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes.sandwichFrequency) return;
  threshold = changes.sandwichFrequency.newValue / 100;
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    applyEverywhere();
  });
});
