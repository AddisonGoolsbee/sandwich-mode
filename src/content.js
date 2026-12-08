const ATTR = "data-sandwich-mode";
const SANDWICHES = 66;
const PER_PAGE = 12;
const palette = Array.from({ length: SANDWICHES }, (_, i) => i)
  .sort(() => Math.random() - 0.5)
  .slice(0, PER_PAGE);
const rolls = new WeakMap();
let threshold = 0;
let pending = false;

function roll(img) {
  let r = rolls.get(img);
  if (!r) {
    r = [Math.random(), String(palette[Math.floor(Math.random() * PER_PAGE)])];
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
    const [r, pick] = roll(img);
    const on = r < threshold;
    if (on !== img.hasAttribute(ATTR)) changes.push([img, on, pick]);
  }
  const fades = changes.map(([img]) => onScreen(img));
  changes.forEach(([img, on, pick], i) => {
    if (on) img.setAttribute(ATTR, pick);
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
