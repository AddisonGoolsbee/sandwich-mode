const attachShadow = Element.prototype.attachShadow;

Element.prototype.attachShadow = function (init) {
  const root = attachShadow.call(this, init);
  if (root.mode === "open") this.dispatchEvent(new Event("sandwich-mode-shadow", { composed: true }));
  return root;
};
