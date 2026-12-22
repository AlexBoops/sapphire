(() => {
  const styled = new WeakSet();
  const logoUrl = new URL("./assets/vault.svg", document.baseURI).href;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  let originalLogo, lastAccent;

  function styleRoot(root) {
    if (!root || styled.has(root)) return;
    const style = document.createElement("style");
    style.textContent = `
      :host([data-vaulted-redesign="active"]) :is(.vrd-site-nav:hover, .vrd-site-nav.vrd-expanded, .vrd-site-nav.vrd-hovered) .vrd-site-brand-row .vrd-site-brand {
        position: absolute !important;
        left: 50% !important;
        top: 50% !important;
        transform: translate(-50%, -50%) !important;
        width: max-content;
      }
      .vault-games-search { border: 0 !important; background: transparent !important; box-shadow: none !important; outline: none !important; padding: 0 !important; border-radius: 0 !important; }
      .vault-games-search-shell { border-radius: 9999px !important; }
      img[src*="assets/vault.svg"] {
        content: var(--sapphire-logo-image) !important;
        filter: none !important;
      }
      .vrd-nav-badge, svg.lucide-asterisk, svg.lucide-sparkles,
      svg[data-lucide="asterisk"], svg[data-lucide="sparkles"] {
        color: var(--accent) !important;
      }
      svg.lucide-asterisk, svg.lucide-sparkles,
      svg[data-lucide="asterisk"], svg[data-lucide="sparkles"] {
        stroke: currentColor !important;
      }`;
    (root === document ? document.head : root).appendChild(style);
    styled.add(root);
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    const d = max-min, l = (max+min)/2;
    if (!d) return [0,0,l];
    const h = max === r ? ((g-b)/d + (g < b ? 6 : 0)) :
      max === g ? (b-r)/d+2 : (r-g)/d+4;
    return [h*60, d/(1-Math.abs(2*l-1)), l];
  }

  function renderLogo(accent, shadow) {
    if (!originalLogo) return;
    ctx.clearRect(0,0,1,1);
    ctx.fillStyle = accent;
    ctx.fillRect(0,0,1,1);
    const [r,g,b] = ctx.getImageData(0,0,1,1).data;
    const [h,s,l] = rgbToHsl(r,g,b);
    const exact = `rgb(${r},${g},${b})`;
    const doc = new DOMParser().parseFromString(originalLogo, "image/svg+xml");
    const root = doc.documentElement;
    if (root.localName !== "svg") return;
    root.querySelectorAll("[fill]").forEach(node => {
      const fill = node.getAttribute("fill");
      if (!/^#[0-9a-f]{6}$/i.test(fill)) return;
      if (fill.toLowerCase() === "#1727dc") {
        node.setAttribute("fill", exact);
        return;
      }
      const n = parseInt(fill.slice(1),16);
      const oldL = rgbToHsl(n>>16, (n>>8)&255, n&255)[2];
      const base = 243/510;
      const newL = oldL <= base ? l*oldL/base : l+(1-l)*(oldL-base)/(1-base);
      node.setAttribute("fill", `hsl(${h},${s*100}%,${newL*100}%)`);
    });
    const data = "data:image/svg+xml," + encodeURIComponent(new XMLSerializer().serializeToString(root));
    const image = `url("${data}")`;
    document.documentElement.style.setProperty("--sapphire-logo-image", image);
    shadow?.host.style.setProperty("--sapphire-logo-image", image);
    const icon = document.querySelector('link[rel="icon"]');
    if (icon) icon.href = data;
  }

  function update() {
    const shadow = window.__vaultedShadowRoot;
    styleRoot(document);
    styleRoot(shadow);
    const host = shadow?.host || document.documentElement;
    const accent = getComputedStyle(host).getPropertyValue("--accent").trim() ||
      getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    if (!accent || !CSS.supports("color", accent)) return;
    if (accent !== lastAccent) {
      lastAccent = accent;
      renderLogo(accent, shadow);
    } else if (shadow && document.documentElement.style.getPropertyValue("--sapphire-logo-image")) {
      shadow.host.style.setProperty("--sapphire-logo-image", document.documentElement.style.getPropertyValue("--sapphire-logo-image"));
    }
  }
  fetch(logoUrl).then(r => r.text()).then(svg => {
    originalLogo = svg;
    lastAccent = undefined;
    update();
  }).catch(() => {});
  update();
  setInterval(update, 500);
})();