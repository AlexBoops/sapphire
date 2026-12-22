(() => {
  const styled = new WeakSet();
  const transparent = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="160" height="160"/%3E';
  const logoUrl = new URL("./assets/vault.svg", document.baseURI).href;
  let originalLogo;
  let lastAccent;
  fetch(logoUrl).then(r => r.text()).then(svg => {
    originalLogo = svg;
    if (lastAccent) updateFavicon(lastAccent);
  }).catch(() => {});
  function styleRoot(root) {
    if (!root || styled.has(root)) return;
    const style = document.createElement("style");
    style.textContent = `
      img[src*="assets/vault.svg"] {
        content: url('${transparent}') !important;
        background-color: var(--accent) !important;
        -webkit-mask: url("${logoUrl}") center / contain no-repeat !important;
        mask: url("${logoUrl}") center / contain no-repeat !important;
        filter: none !important;
      }
      svg.lucide-asterisk, svg.lucide-sparkles,
      svg[data-lucide="asterisk"], svg[data-lucide="sparkles"] {
        color: var(--accent) !important;
        stroke: currentColor !important;
      }`;
    (root === document ? document.head : root).appendChild(style);
    styled.add(root);
  }
  function updateFavicon(accent) {
    if (!originalLogo) return;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    accent = `rgba(${r},${g},${b},${a / 255})`;
    const doc = new DOMParser().parseFromString(originalLogo, "image/svg+xml");
    const root = doc.documentElement;
    if (root.localName !== "svg") return;
    root.querySelectorAll("[fill]").forEach(node => {
      if (node.getAttribute("fill") !== "none") node.setAttribute("fill", accent);
    });
    const icon = document.querySelector('link[rel="icon"]');
    if (icon) icon.href = "data:image/svg+xml," + encodeURIComponent(new XMLSerializer().serializeToString(root));
  }
  function update() {
    const shadow = window.__vaultedShadowRoot;
    styleRoot(document);
    styleRoot(shadow);
    const host = shadow?.host || document.documentElement;
    const accent = getComputedStyle(host).getPropertyValue("--accent").trim() ||
      getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    if (!accent || accent === lastAccent || !CSS.supports("color", accent)) return;
    lastAccent = accent;
    updateFavicon(accent);
  }
  update();
  setInterval(update, 500);
})();