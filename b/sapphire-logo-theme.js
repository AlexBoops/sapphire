(() => {
  const logo = /(?:^|\/)assets\/vault\.svg(?:\?|$)/;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  canvas.width = canvas.height = 1;
  let lastHue;
  let originalLogo;
  fetch(new URL("./assets/vault.svg", document.baseURI))
    .then(response => response.text())
    .then(svg => { originalLogo = svg; if (lastHue !== undefined) updateFavicon(lastHue); })
    .catch(() => {});
  function updateFavicon(hue) {
    if (!originalLogo) return;
    const ns = "http://www.w3.org/2000/svg";
    const doc = new DOMParser().parseFromString(originalLogo, "image/svg+xml");
    const root = doc.documentElement;
    if (root.localName !== "svg") return;
    const defs = doc.createElementNS(ns, "defs");
    const filter = doc.createElementNS(ns, "filter");
    filter.id = "sapphireHue";
    filter.setAttribute("color-interpolation-filters", "sRGB");
    const matrix = doc.createElementNS(ns, "feColorMatrix");
    matrix.setAttribute("type", "hueRotate");
    matrix.setAttribute("values", String(hue));
    filter.appendChild(matrix);
    defs.appendChild(filter);
    const group = doc.createElementNS(ns, "g");
    group.setAttribute("filter", "url(#sapphireHue)");
    while (root.firstChild) group.appendChild(root.firstChild);
    root.append(defs, group);
    const icon = document.querySelector('link[rel="icon"]');
    if (icon) icon.href = "data:image/svg+xml," + encodeURIComponent(new XMLSerializer().serializeToString(root));
  }
  const styled = new WeakSet();
  function styleRoot(root) {
    if (!root || styled.has(root)) return;
    const style = document.createElement("style");
    style.textContent = 'img[src*="assets/vault.svg"] { filter: hue-rotate(var(--sapphire-logo-hue, 0deg)) !important; }';
    (root === document ? document.head : root).appendChild(style);
    styled.add(root);
  }
  function update() {
    const shadow = window.__vaultedShadowRoot;
    styleRoot(document);
    styleRoot(shadow);
    const host = shadow?.host || document.documentElement;
    const accent = getComputedStyle(host).getPropertyValue("--accent").trim() ||
      getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    if (!accent || !CSS.supports("color", accent)) return;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 1, 1);
    const [r,g,b] = ctx.getImageData(0,0,1,1).data.map(n => n / 255);
    const max = Math.max(r,g,b), min = Math.min(r,g,b), d = max-min;
    if (d < 0.015) return;
    const h = (60 * (max === r ? (g-b)/d : max === g ? (b-r)/d+2 : (r-g)/d+4) + 360) % 360;
    const shift = Math.round(h - 232);
    if (shift === lastHue) return;
    lastHue = shift;
    updateFavicon(shift);
    document.documentElement.style.setProperty("--sapphire-logo-hue", shift + "deg");
    shadow?.host.style.setProperty("--sapphire-logo-hue", shift + "deg");
  }
  update();
  setInterval(update, 1000);
})();