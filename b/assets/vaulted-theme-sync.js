(() => {
  "use strict";

  const palettes = {"midnight":{"--bg-base":"#04060f","--bg-1-base":"#070a17","--bg-2-base":"#0b0f23","--bg-3-base":"#11162e","--bg-4-base":"#181d3a","--accent":"#6ec1ff","--accent-2":"#4090c5","--accent-glow":"#6ec1ffbd","--text":"#d6dbe6","--text-muted":"#8d94a8","--bright-text":"#fff","--border":"#b4c8ff38","--border-2":"#b4c8ff24","--border-3":"#b4c8ff17","--border-4":"#b4c8ff0d"},"darker":{"--bg-base":"#000","--bg-1-base":"#010101","--bg-2-base":"#030303","--bg-3-base":"#050505","--bg-4-base":"#070707","--accent":"#ff82e8","--accent-2":"#d94dbf","--accent-glow":"#ff82e8bd","--text":"#ddd","--text-muted":"#aaa","--bright-text":"#fff","--border":"#ffffff38","--border-2":"#ffffff24","--border-3":"#ffffff17","--border-4":"#ffffff0d"},"forest":{"--bg-base":"#050a07","--bg-1-base":"#08120c","--bg-2-base":"#0c1a12","--bg-3-base":"#112318","--bg-4-base":"#182f20","--accent":"#6ee7a8","--accent-2":"#3fa472","--accent-glow":"#6ee7a8bd","--text":"#d4e5db","--text-muted":"#8aa697","--bright-text":"#f0fff5","--border":"#b4f0c838","--border-2":"#b4f0c824","--border-3":"#b4f0c817","--border-4":"#b4f0c80d"},"sunset":{"--bg-base":"#0c0604","--bg-1-base":"#11090c","--bg-2-base":"#170c08","--bg-3-base":"#1d1109","--bg-4-base":"#25160c","--accent":"#ffaa6b","--accent-2":"#c8703b","--accent-glow":"#ffaa6bbd","--text":"#ecdac9","--text-muted":"#a88a73","--bright-text":"#fff7ee","--border":"#ffdcbe38","--border-2":"#ffdcbe24","--border-3":"#ffdcbe17","--border-4":"#ffdcbe0d"},"nord":{"--bg-base":"#0d1117","--bg-1-base":"#11161e","--bg-2-base":"#161c25","--bg-3-base":"#1c232e","--bg-4-base":"#232b38","--accent":"#88c0d0","--accent-2":"#5e81ac","--accent-glow":"#88c0d0bd","--text":"#d8dee9","--text-muted":"#8a93a4","--bright-text":"#eceff4","--border":"#d8dee938","--border-2":"#d8dee924","--border-3":"#d8dee917","--border-4":"#d8dee90d"},"mono":{"--bg-base":"#000","--bg-1-base":"#060606","--bg-2-base":"#0c0c0c","--bg-3-base":"#131313","--bg-4-base":"#1c1c1c","--accent":"#e5e5e5","--accent-2":"#a3a3a3","--accent-glow":"#ffffffbd","--text":"#d4d4d4","--text-muted":"#888","--bright-text":"#fff","--border":"#ffffff38","--border-2":"#ffffff24","--border-3":"#ffffff17","--border-4":"#ffffff0d"},"light":{"--bg-base":"#fff","--bg-1-base":"#fafafa","--bg-2-base":"#f3f3f3","--bg-3-base":"#eaeaea","--bg-4-base":"#ddd","--accent":"#c63ea7","--accent-2":"#962e7f","--accent-glow":"#c63ea780","--text":"#2a2a2a","--text-muted":"#6b6b6b","--bright-text":"#000","--border":"#00000038","--border-2":"#00000024","--border-3":"#00000017","--border-4":"#00000012"},"abyss":{"--bg-base":"#02020f","--bg-1-base":"#06061a","--bg-2-base":"#0c0c28","--bg-3-base":"#131338","--bg-4-base":"#1e1d4e","--accent":"#6366f1","--accent-2":"#4f46e5","--accent-glow":"#6366f1bd","--text":"#a5b4fc","--text-muted":"#6d7fc4","--bright-text":"#e0e7ff","--border":"#6366f138","--border-2":"#6366f124","--border-3":"#6366f117","--border-4":"#6366f10d"},"matcha":{"--bg-base":"#050d07","--bg-1-base":"#0a1410","--bg-2-base":"#101c16","--bg-3-base":"#18271e","--bg-4-base":"#22362a","--accent":"#4ade80","--accent-2":"#22c55e","--accent-glow":"#4ade80bd","--text":"#86efac","--text-muted":"#5a8f6e","--bright-text":"#dcfce7","--border":"#4ade8038","--border-2":"#4ade8024","--border-3":"#4ade8017","--border-4":"#4ade800d"},"ember":{"--bg-base":"#0f0500","--bg-1-base":"#1a0800","--bg-2-base":"#250d00","--bg-3-base":"#341400","--bg-4-base":"#451d04","--accent":"#f97316","--accent-2":"#ea6c0a","--accent-glow":"#f97316bd","--text":"#fdba74","--text-muted":"#b06b3a","--bright-text":"#fff7ed","--border":"#f9731638","--border-2":"#f9731624","--border-3":"#f9731617","--border-4":"#f973160d"},"glacier":{"--bg-base":"#f0fbff","--bg-1-base":"#e0f7fe","--bg-2-base":"#baeffe","--bg-3-base":"#93e5fb","--bg-4-base":"#67d8f5","--accent":"#0891b2","--accent-2":"#0e7490","--accent-glow":"#0891b2bd","--text":"#164e63","--text-muted":"#4a7e8f","--bright-text":"#083344","--border":"#0891b238","--border-2":"#0891b224","--border-3":"#0891b217","--border-4":"#0891b20d"},"void":{"--bg-base":"#030007","--bg-1-base":"#07000f","--bg-2-base":"#0e0018","--bg-3-base":"#160024","--bg-4-base":"#200033","--accent":"#a855f7","--accent-2":"#9333ea","--accent-glow":"#a855f7bd","--text":"#d8b4fe","--text-muted":"#8b5cb8","--bright-text":"#f3e8ff","--border":"#a855f738","--border-2":"#a855f724","--border-3":"#a855f717","--border-4":"#a855f70d"},"peach":{"--bg-base":"#fff8f5","--bg-1-base":"#fff0ea","--bg-2-base":"#feddcf","--bg-3-base":"#fdc4ad","--bg-4-base":"#fba588","--accent":"#e8511a","--accent-2":"#d04010","--accent-glow":"#e8511abd","--text":"#7c2d12","--text-muted":"#a05a3a","--bright-text":"#431407","--border":"#e8511a38","--border-2":"#e8511a24","--border-3":"#e8511a17","--border-4":"#e8511a0d"},"synthwave":{"--bg-base":"#07000f","--bg-1-base":"#0f0020","--bg-2-base":"#180030","--bg-3-base":"#230042","--bg-4-base":"#300057","--accent":"#e879f9","--accent-2":"#d946ef","--accent-glow":"#e879f9bd","--text":"#f0abfc","--text-muted":"#a855c8","--bright-text":"#fae8ff","--border":"#e879f938","--border-2":"#e879f924","--border-3":"#e879f917","--border-4":"#e879f90d"},"fall":{"--bg-base":"#0d0806","--bg-1-base":"#140c08","--bg-2-base":"#1c120c","--bg-3-base":"#261911","--bg-4-base":"#322117","--accent":"#ec6a3c","--accent-2":"#b8451f","--accent-glow":"#ec6a3cbd","--text":"#e8d5b5","--text-muted":"#a88c6c","--bright-text":"#fff4e0","--border":"#ebc89638","--border-2":"#ebc89624","--border-3":"#ebc89617","--border-4":"#ebc8960d"}};

  const swatches = {midnight:"#6ec1ff",darker:"#ff82e8",forest:"#6ee7a8",sunset:"#ffaa6b",nord:"#88c0d0",mono:"#e5e5e5",light:"#e5e5e5",abyss:"#4f46e5",matcha:"#86efac",ember:"#f97316",glacier:"#a5f3fc",void:"#f472e8",peach:"#fda4af",synthwave:"#e879f9",fall:"#ec6a3c",rosewood:"#e8798f"};
  palettes.rosewood = {"--bg-base":"#10070b","--bg-1-base":"#170a10","--bg-2-base":"#210e17","--bg-3-base":"#2c1420","--bg-4-base":"#381a29","--accent":"#e8798f","--accent-2":"#bd526c","--accent-glow":"#e8798fbd","--text":"#f0dce2","--text-muted":"#ad8793","--bright-text":"#fff7f9","--border":"#f6bfd038","--border-2":"#f6bfd024","--border-3":"#f6bfd017","--border-4":"#f6bfd00d"};
  palettes["acid-lime"] = {"--bg-base":"#0e120e","--bg-1-base":"#161d17","--bg-2-base":"#202a21","--bg-3-base":"#2b392b","--bg-4-base":"#3a4c37","--accent":"#b5ff32","--accent-2":"#82b824","--accent-glow":"#b5ff32bd","--text":"#f2ffda","--text-muted":"#93a696","--bright-text":"#f9ffef","--border":"#b5ff3238","--border-2":"#b5ff3224","--border-3":"#b5ff3217","--border-4":"#b5ff320d"};
  swatches["acid-lime"] = "#b5ff32";
  palettes["laser-pink"] = {"--bg-base":"#110b12","--bg-1-base":"#1a121d","--bg-2-base":"#261a2b","--bg-3-base":"#332338","--bg-4-base":"#452f49","--accent":"#ff3da8","--accent-2":"#b82c79","--accent-glow":"#ff3da8bd","--text":"#ffdcef","--text-muted":"#9e89a8","--bright-text":"#ffeff8","--border":"#ff3da838","--border-2":"#ff3da824","--border-3":"#ff3da817","--border-4":"#ff3da80d"};
  swatches["laser-pink"] = "#ff3da8";
  palettes["ultraviolet"] = {"--bg-base":"#0d0c15","--bg-1-base":"#141422","--bg-2-base":"#1d1c32","--bg-3-base":"#272641","--bg-4-base":"#353256","--accent":"#9257ff","--accent-2":"#693fb8","--accent-glow":"#9257ffbd","--text":"#ebe1ff","--text-muted":"#8e8db5","--bright-text":"#f6f2ff","--border":"#9257ff38","--border-2":"#9257ff24","--border-3":"#9257ff17","--border-4":"#9257ff0d"};
  swatches["ultraviolet"] = "#9257ff";
  palettes["solar-gold"] = {"--bg-base":"#11100f","--bg-1-base":"#1a1a17","--bg-2-base":"#262522","--bg-3-base":"#33322c","--bg-4-base":"#454339","--accent":"#ffc43d","--accent-2":"#b88d2c","--accent-glow":"#ffc43dbd","--text":"#fff4dc","--text-muted":"#9e9d98","--bright-text":"#fffaef","--border":"#ffc43d38","--border-2":"#ffc43d24","--border-3":"#ffc43d17","--border-4":"#ffc43d0d"};
  swatches["solar-gold"] = "#ffc43d";
  palettes["arctic-cyan"] = {"--bg-base":"#091115","--bg-1-base":"#0e1c21","--bg-2-base":"#152831","--bg-3-base":"#1c3640","--bg-4-base":"#254854","--accent":"#28e7f1","--accent-2":"#1da6ae","--accent-glow":"#28e7f1bd","--text":"#d8fbfc","--text-muted":"#7ea2b3","--bright-text":"#eefdfe","--border":"#28e7f138","--border-2":"#28e7f124","--border-3":"#28e7f117","--border-4":"#28e7f10d"};
  swatches["arctic-cyan"] = "#28e7f1";
  // RGB uses a constant-lightness hue cycle so colors change without flashing.
  const rgbColor = (saturation, lightness, alpha = 1) =>
    `hsl(var(--sapphire-rgb-hue, 245) ${saturation}% ${lightness}% / ${alpha})`;
  palettes.rgb = {
    "--bg-base": rgbColor(26, 5), "--bg-1-base": rgbColor(28, 8),
    "--bg-2-base": rgbColor(29, 12), "--bg-3-base": rgbColor(30, 16),
    "--bg-4-base": rgbColor(31, 21), "--accent": rgbColor(68, 66),
    "--accent-2": rgbColor(60, 52), "--accent-glow": rgbColor(68, 66, .65),
    "--text": rgbColor(36, 84), "--text-muted": rgbColor(28, 65),
    "--bright-text": rgbColor(45, 96), "--border": rgbColor(50, 80, .22),
    "--border-2": rgbColor(50, 80, .15), "--border-3": rgbColor(50, 80, .10),
    "--border-4": rgbColor(50, 80, .06)
  };
  swatches.rgb = "#9580ed";

  const properties = [
    "--bg-base", "--bg-1-base", "--bg-2-base", "--bg-3-base", "--bg-4-base",
    "--accent", "--accent-2", "--accent-glow", "--text", "--text-muted",
    "--bright-text", "--border", "--border-2", "--border-3", "--border-4",
  ];

  const start = (attempt = 0) => {
    const root = window.__vaultedShadowRoot;
    const host = root?.host;
    if (!host) {
      if (attempt < 400) setTimeout(() => start(attempt + 1), 100);
      return;
    }

    const styles = document.createElement("style");
    styles.textContent = `
      :host(#_jig29al) .home-page .home-title-text {
        background-image: linear-gradient(180deg, var(--accent-2), color-mix(in srgb, var(--accent) 72%, white)) !important;
        background-clip: text !important;
        -webkit-background-clip: text !important;
        color: transparent !important;
        -webkit-text-fill-color: transparent !important;
      }
      :host(#_jig29al) .home-page .home-credit a {
        color: var(--accent) !important;
        -webkit-text-fill-color: var(--accent) !important;
        background: none !important;
        text-shadow: 0 1px 3px #0009, 0 2px 6px #0005 !important;
      }
    `;
    root.append(styles);
    const ui = document.createElement("style");
    ui.textContent = `
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-title.home-title,
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-title-text.home-title-text,
      :host(.vaulted-home-active.vaulted-home-active) #f.searchbar .sb-input::placeholder {
        color:#fff!important;-webkit-text-fill-color:#fff!important;opacity:1!important;
      }
      :host(.vaulted-home-active.vaulted-home-active) #f.searchbar .sb-search-icon {
        color:#fff!important;stroke:#fff!important;opacity:1!important;
      }
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-greeting.home-greeting {
        user-select:none!important;-webkit-user-select:none!important;
      }
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-greeting.home-greeting {
        font-family:Georgia,"Times New Roman",serif!important;font-weight:400!important;
        font-style:normal!important;font-size:16px!important;letter-spacing:0!important;
      }
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-title-text.home-title-text::before,
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-title-text.home-title-text::after,
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-title.home-title::before,
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-title.home-title::after {
        content:none!important;display:none!important;
      }
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-title-text.home-title-text {
        padding-right:0!important;
      }
      :host(#_jig29al) .home-version-label,.home-version-label{display:none!important;visibility:hidden!important}
      :host(#_jig29al) .home-title-text::before,:host(#_jig29al) .home-title-text::after,
      :host(#_jig29al) .home-title::before,:host(#_jig29al) .home-title::after{content:none!important;display:none!important}
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-version-badge::before,
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-version-badge::after{content:none!important;display:none!important}
      :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-version-badge {
        display:inline-flex!important;align-items:center;justify-content:center;flex:none;
        margin-left:12px;align-self:center;transform:none!important;
        padding:5px 8px;border:1px solid color-mix(in srgb,var(--accent) 55%,transparent);
        border-radius:4px;background:color-mix(in srgb,var(--accent) 12%,var(--bg-base));
        color:var(--accent)!important;-webkit-text-fill-color:var(--accent)!important;
        font:700 15px/1.1 Arial,sans-serif!important;letter-spacing:.06em!important;
        text-shadow:none!important;user-select:none;pointer-events:none;
      }
    `;
    root.append(ui);
    const pageCleanup = document.createElement("style");
    pageCleanup.textContent = ".home-version-label{display:none!important;visibility:hidden!important}";
    document.head.append(pageCleanup);

    // Paint concrete colors into both trees from the same clock.
    const rgbDocumentStyle = document.createElement("style");
    rgbDocumentStyle.textContent = 'html[data-vaulted-palette="rgb"][data-vaulted-palette="rgb"] {}';
    document.head.append(rgbDocumentStyle);
    const rgbShadowStyle = document.createElement("style");
    rgbShadowStyle.textContent = ":host(#_jig29al#_jig29al) {}";
    root.append(rgbShadowStyle);
    const rgbDocumentRule = rgbDocumentStyle.sheet?.cssRules[0];
    const rgbShadowRule = rgbShadowStyle.sheet?.cssRules[0];
    const reducedRgb = matchMedia("(prefers-reduced-motion: reduce)");
    let rgbFrame = 0, rgbStart = 0, lastRgbPaint = -100;
    const applyRgbColors = hue => {
      window.__sapphireRgbHue = hue;
      const colors = properties.map(name => [name, palettes.rgb[name]?.replace("var(--sapphire-rgb-hue, 245)", String(hue))]).filter(([, color]) => color);
      const declarations = colors.map(([name, color]) => name + ":" + color + " !important;").join("");
      if (rgbDocumentRule) {
        for (const [name, color] of colors) rgbDocumentRule.style.setProperty(name, color, "important");
      } else rgbDocumentStyle.textContent = 'html[data-vaulted-palette="rgb"][data-vaulted-palette="rgb"] {' + declarations + "}";
      if (rgbShadowRule) {
        for (const [name, color] of colors) rgbShadowRule.style.setProperty(name, color, "important");
      } else rgbShadowStyle.textContent = ":host(#_jig29al#_jig29al) {" + declarations + "}";
    };
    const paintRgb = now => {
      rgbFrame = 0;
      if (activePalette !== "rgb") return;
      if (!rgbStart) rgbStart = now;
      if (now - lastRgbPaint >= 32) {
        applyRgbColors(Math.round((245 + (now - rgbStart) * 360 / (reducedRgb.matches ? 24000 : 18000)) % 360 * 10) / 10);
        lastRgbPaint = now;
      }
      rgbFrame = requestAnimationFrame(paintRgb);
    };
    const updateRgbClock = () => {
      if (rgbFrame) cancelAnimationFrame(rgbFrame);
      rgbFrame = 0; rgbStart = 0; lastRgbPaint = -100;
      if (activePalette === "rgb") {
        applyRgbColors(245);
        rgbFrame = requestAnimationFrame(paintRgb);
      } else {
        delete window.__sapphireRgbHue;
        if (rgbDocumentRule) rgbDocumentRule.style.cssText = "";
        else rgbDocumentStyle.textContent = 'html[data-vaulted-palette="rgb"][data-vaulted-palette="rgb"] {}';
        if (rgbShadowRule) rgbShadowRule.style.cssText = "";
        else rgbShadowStyle.textContent = ":host(#_jig29al#_jig29al) {}";
      }
    };
    reducedRgb.addEventListener?.("change", updateRgbClock);
    const documentPalette = document.createElement("style");
    document.head.append(documentPalette);
    let activePalette = "";
    const applyPalette = () => {
      const html = document.documentElement;
      const id = html.dataset.theme || "";
      if (id === activePalette) return;
      activePalette = id;
      updateRgbClock();
      const palette = palettes[id];
      if (palette && swatches[id] && id !== "rgb") {
        const accent = swatches[id];
        palette["--accent"] = accent;
        palette["--accent-2"] = `color-mix(in srgb, ${accent} 72%, black)`;
        palette["--accent-glow"] = `${accent}bd`;
      }
      if (!palette) {
        delete html.dataset.vaultedPalette;
        documentPalette.textContent = "";
        return;
      }
      documentPalette.textContent = `html[data-vaulted-palette] { ${properties.map(name => palette[name] ? `${name}:${palette[name]} !important;` : "").join("")} }`;
      html.dataset.vaultedPalette = id;
    };

    let pending = 0;
    const sync = () => {
      pending = 0;
      applyPalette();
      const palette = getComputedStyle(document.documentElement);
      for (const property of properties) {
        const value = palette.getPropertyValue(property).trim();
        if (value && host.style.getPropertyValue(property) !== value) {
          host.style.setProperty(property, value, "important");
        }
      }
      for (const name of ["--bg", "--bg-1", "--bg-2", "--bg-3", "--bg-4"]) {
        host.style.setProperty(name, `var(${name}-base)`, "important");
      }
      // Shadow-root important declarations take precedence over host inline styles.
      // Declare the selected palette in the same shadow tree as the app.
      const values = properties.map(name => [name, activePalette === "rgb" ? palettes.rgb[name] : palette.getPropertyValue(name).trim()]);
      for (const name of ["--bg", "--bg-1", "--bg-2", "--bg-3", "--bg-4"]) {
        values.push([name, `var(${name}-base)`]);
      }
      const declarations = values.filter(([, value]) => value).map(([name, value]) => `${name}:${value} !important;`).join("");
      const css = `:host(#_jig29al), :host(#_jig29al.vaulted-home-active) { ${declarations} }`;
      const paletteStyle = root.querySelector("style[data-vaulted-palette-rules]") || document.createElement("style");
      paletteStyle.dataset.vaultedPaletteRules = "";
      if (paletteStyle.textContent !== css) paletteStyle.textContent = css;
      if (!paletteStyle.isConnected) root.append(paletteStyle);
      window.dispatchEvent(new CustomEvent("vaulted:theme-palette-updated", { detail: { accent: swatches[activePalette] || palette.getPropertyValue("--accent").trim() } }));
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(sync); };
    new MutationObserver(schedule).observe(document.documentElement, {
      attributes: true, attributeFilter: ["style", "data-theme", "data-glass"],
    });
    window.addEventListener("cherri:settings", schedule);
    window.addEventListener("vaulted:theme-selected", () => { if (pending) cancelAnimationFrame(pending); sync(); });
    window.addEventListener("storage", schedule);
    schedule();
  };

  start();
})();
