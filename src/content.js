const ATTR = "data-sandwich-mode";
const rolls = new WeakMap();
let threshold = 0;

function apply(img, animate) {
  if (!rolls.has(img)) rolls.set(img, Math.random());
  const on = rolls.get(img) < threshold;
  if (on === img.hasAttribute(ATTR)) return;
  img.toggleAttribute(ATTR, on);
  if (animate) {
    img.animate({ filter: ["opacity(0)", "opacity(1)"] }, { duration: 400, easing: "ease-in-out", composite: "add" });
  }
}

function applyAll(root, animate) {
  if (root.tagName === "IMG") apply(root, animate);
  root.querySelectorAll?.("img").forEach((img) => apply(img, animate));
}

chrome.storage.local.get({ sandwichFrequency: 10 }, ({ sandwichFrequency }) => {
  threshold = sandwichFrequency / 100;
  applyAll(document, true);
  new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        if (node.nodeType === 1) applyAll(node, true);
      });
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes.sandwichFrequency) return;
  threshold = changes.sandwichFrequency.newValue / 100;
  applyAll(document, true);
});
