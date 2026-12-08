const ATTR = "data-sandwich-mode";
const SANDWICHES = 66;
const rolls = new WeakMap();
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

function applyAll(root) {
  const imgs = root.tagName === "IMG" ? [root] : root.firstElementChild ? root.getElementsByTagName("img") : [];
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

chrome.storage.local.get({ sandwichFrequency: 10 }, ({ sandwichFrequency }) => {
  threshold = sandwichFrequency / 100;
  applyAll(document.documentElement);
  new MutationObserver((mutations) => {
    for (const m of mutations) for (const node of m.addedNodes) if (node.nodeType === 1) applyAll(node);
  }).observe(document.documentElement, { childList: true, subtree: true });
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes.sandwichFrequency) return;
  threshold = changes.sandwichFrequency.newValue / 100;
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => {
    pending = false;
    applyAll(document.documentElement);
  });
});
