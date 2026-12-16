(() => {
  "use strict";

  const LEGACY_SETTINGS_KEY = "cherri_settings";
  // The bundle stores settings under a hashed short key (and only falls back to the legacy key),
  // detected the same way its own migration does: a short key holding JSON with theme + wisp strings.
  const SETUP_DONE_KEY = "vaulted_first_run_fullpage_v2_done";
  const settingsKey = () => {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !/^[0-9a-z]{1,7}$/.test(key)) continue;
        const value = JSON.parse(localStorage.getItem(key) || "null");
        if (typeof value?.theme === "string" && typeof value?.wisp === "string") return key;
      }
    } catch { /* Fall back to the legacy key. */ }
    return LEGACY_SETTINGS_KEY;
  };
  const ASSET_ROOT = new URL("./", document.currentScript?.src || new URL("assets/vaulted-first-run.js", location.origin + "/").href).href;
  const WALLPAPERS = [
  { name: "Sunset Alps", file: "sunset-alps.jpg", thumb: "sunset-alps.jpg" },
  { name: "Green Canopy", file: "green-leaves.jpg", thumb: "green-leaves.jpg" },
  { name: "Mavericks", file: "mavericks.jpg", thumb: "mavericks.jpg" },
  { name: "Lofoten", file: "lofoten.jpg", thumb: "lofoten.jpg" },
  { name: "Alpine Snow", file: "alps-snow-mountains-3840x2160-25451.jpg", thumb: "alps-snow-mountains-3840x2160-25451.jpg" },
  { name: "Teal Mountain Peaks", file: "mountain-peaks-teal-3840x2160-26357.jpg", thumb: "mountain-peaks-teal-3840x2160-26357.jpg" },
  { name: "Slovenia Hilltop", file: "slovenia-hilltop-3840x2160-23639.jpg", thumb: "slovenia-hilltop-3840x2160-23639.jpg" },
  { name: "Misty Forest", file: "thick-forest-misty-3840x2160-26360.jpg", thumb: "thick-forest-misty-3840x2160-26360.jpg" },
];
  const ENGINES = [
    { id: "brave", name: "Brave", note: "Private search, by default" },
    { id: "duckduckgo", name: "DuckDuckGo", note: "Search without tracking" },
    { id: "google", name: "Google", note: "A familiar search experience" },
    { id: "bing", name: "Bing", note: "Microsoft search" },
    { id: "startpage", name: "Startpage", note: "Google results, more privacy" },
    { id: "ecosia", name: "Ecosia", note: "Search and support reforestation" },
  ];
 const WALLPAPER_ACCENTS = {
  "sunset-alps.jpg": "#e49aaf",
  "green-leaves.jpg": "#72bd83",
  "mavericks.jpg": "#d7b87a",
  "lofoten.jpg": "#83b6dc",
  "alps-snow-mountains-3840x2160-25451.jpg": "#b8c5e8",
  "mountain-peaks-teal-3840x2160-26357.jpg": "#63b9b2",
  "slovenia-hilltop-3840x2160-23639.jpg": "#9b8dde",
  "thick-forest-misty-3840x2160-26360.jpg": "#d6a86f",
};
  let shadow = window.__vaultedShadowRoot || null;
  let state = { step: 0, accent: WALLPAPER_ACCENTS[WALLPAPERS[0].file], background: WALLPAPERS[0], backgroundTouched: false, engine: "brave" };
  let overlay = null;
  let accentStyleInstalled = false;
  let settingsPickerMode = false;
  let settingsPickerSnapshot = null;

  // Keep a reference to the app's closed shadow root so its sidebar can inherit the chosen tint.
  const attachShadow = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function (options) {
    const root = attachShadow.call(this, options);
    if (this.id === "_jig29al") { shadow = root; window.__vaultedShadowRoot = root; }
    return root;
  };

  const readSettings = () => {
    try {
      const raw = localStorage.getItem(settingsKey());
      const settings = raw ? JSON.parse(raw) : {};
      const savedWallpaper = localStorage.getItem("cherri_wallpaper");
      if (settings.background?.value?.startsWith("data:,device-wallpaper-") && savedWallpaper) {
        settings.background = { ...settings.background, value: savedWallpaper };
      }
      return settings;
    } catch { return {}; }
  };

  const resolveAccent = (settings) => {
    const saved = settings.customTheme?.accent || "";
    if (/^#[\da-f]{6}$/i.test(saved)) return saved;
    const wall = (settings.background?.value || "").split("/").pop()?.split("?")[0] || "";
    if (WALLPAPER_ACCENTS[wall]) return WALLPAPER_ACCENTS[wall];
    return "";
  };

  const wallpaperAccents = new Map();
  const toHex = (r, g, b) => `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
  // Average the wallpaper (weighted toward saturated pixels), then lift it into a readable accent.
  const sampleWallpaperAccent = (src) => new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onerror = () => resolve("");
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 32;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, 32, 32);
        const data = ctx.getImageData(0, 0, 32, 32).data;
        let r = 0, g = 0, b = 0, total = 0;
        for (let i = 0; i < data.length; i += 4) {
          const max = Math.max(data[i], data[i + 1], data[i + 2]), min = Math.min(data[i], data[i + 1], data[i + 2]);
          const weight = 0.05 + (max ? (max - min) / max : 0) * (max / 255);
          r += data[i] * weight; g += data[i + 1] * weight; b += data[i + 2] * weight; total += weight;
        }
        const [h, s] = rgbToHsl(r / total, g / total, b / total);
        resolve(hslToHex(h, Math.min(0.62, Math.max(0.32, s)), 0.68));
      } catch { resolve(""); }
    };
    img.src = src;
  });
  const rgbToHsl = (r, g, b) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    if (!d) return [0, 0, l];
    const s = d / (1 - Math.abs(2 * l - 1));
    const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(h * 60 + 360) % 360, s, l];
  };
  const hslToHex = (h, s, l) => {
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
    const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return toHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  };
  const wallpaperAccent = (settings) => {
    const src = settings.background?.type === "image" ? settings.background.value || "" : "";
    if (!src) return "";
    const known = WALLPAPER_ACCENTS[src.split("/").pop()?.split("?")[0] || ""];
    if (known) return known;
    if (!wallpaperAccents.has(src)) {
      wallpaperAccents.set(src, "");
      sampleWallpaperAccent(src).then((hex) => {
        wallpaperAccents.set(src, hex);
        if (hex) syncWallpaperAccent();
      });
    }
    return wallpaperAccents.get(src);
  };
  // Themes and accent pickers are gone: the saved theme always mirrors the wallpaper's accent.
  const syncWallpaperAccent = () => {
    if (overlay) return;
    const accent = wallpaperAccent(readSettings());
    if (accent) {
      let raw = {};
      try { raw = JSON.parse(localStorage.getItem(settingsKey()) || "{}") || {}; } catch { /* Rewrite below. */ }
      const theme = raw.customTheme || {};
      if (raw.theme !== "custom" || theme.mode !== "dark" || theme.accent !== accent || Object.keys(theme.vars || {}).length) {
        try {
          localStorage.setItem(settingsKey(), JSON.stringify({ ...raw, theme: "custom", customTheme: { mode: "dark", accent } }));
          window.dispatchEvent(new CustomEvent("cherri:settings"));
        } catch { /* The shadow-root accent below still follows the wallpaper. */ }
      }
    }
    tintSidebar();
  };

  const syncHomeFeatureTiles = () => {
    if (!shadow) return;
    const category = shadow.querySelector('.vaulted-topnav [data-category="Explore"]');
    const links = shadow.querySelector(".home-page .home-feature-links");
    if (!category || !links) return;
    const sources = [...category.querySelectorAll(".vaulted-nav-item > button")];
    if (!sources.length) return;
    const labelFor = (button) => (button.getAttribute("aria-label") || button.title || button.textContent || "").replace(/\s*\(sign in required\)$/i, "").trim();
    const signature = sources.map(labelFor).join("|");
    const existing = links.querySelectorAll(".vaulted-home-feature-tile");
    if (links.dataset.vaultedFeatureSignature === signature && existing.length === sources.length) return;
    existing.forEach((tile) => tile.remove());
    links.dataset.vaultedFeatureSignature = signature;
    for (const source of sources) {
      const label = labelFor(source);
      if (!label) continue;
      const tile = source.cloneNode(true);
      tile.classList.add("vaulted-home-feature-tile");
      tile.dataset.vaultedFeature = label.toLowerCase();
      tile.setAttribute("aria-label", label);
      tile.title = label;
      tile.removeAttribute("aria-current");
      tile.addEventListener("click", (event) => {
        event.preventDefault();
        const current = [...category.querySelectorAll(".vaulted-nav-item > button")].find((button) => labelFor(button) === label);
        current?.click();
      });
      links.append(tile);
    }
  };

  const bindHomeFeatureRefresh = () => {
    if (!shadow || shadow.__vaultedHomeFeatureRefresh) return;
    shadow.__vaultedHomeFeatureRefresh = true;
    shadow.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest(".vaulted-sidebar-tabs, .vaulted-nav-item, .vaulted-toolbar-history, .vaulted-home-feature-tile")) return;
      setTimeout(syncHomeFeatureTiles, 0);
      setTimeout(syncHomeFeatureTiles, 250);
    }, true);
  };


  const bindGamesUrlbarVisibility = () => {
    if (!shadow || shadow.__vaultedGamesUrlbarVisibility) return;
    const shell = shadow.querySelector(".vaulted-topnav-shell");
    const toolbar = shell?.querySelector(".vaulted-browser-toolbar");
    const tabs = shell?.querySelector(".vaulted-sidebar-tabs");
    const page = shell?.querySelector(":scope > .flex.flex-col.flex-1");
    if (!shell || !toolbar) return;
    shadow.__vaultedGamesUrlbarVisibility = true;
    let frame = 0;
    const sync = () => {
      frame = 0;
      const input = toolbar.querySelector(".vaulted-urlbar input");
      let pathname = "";
      try { pathname = new URL(input?.value || "", location.href).pathname; } catch { /* Ignore partial URLs. */ }
      shadow.querySelectorAll(".home-page .vaulted-slash-hint").forEach((hint) => hint.style.setProperty("display", "none", "important"));
      const activeTabLabel = tabs?.querySelector(".vaulted-sidebar-tab.is-active .vaulted-sidebar-tab-title")?.textContent.trim().toLowerCase();
      const gamesLibrary = activeTabLabel === "games" || [...(page?.querySelectorAll(".games-page") || [])].some((view) => view.getClientRects().length > 0);
      const gamePlayer = /\/(?:l|launcher|emu)(?:\/|$)/i.test(pathname);
      shadow.host.classList.toggle("vaulted-hide-urlbar", gamesLibrary || gamePlayer);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(sync); };
    const observer = new MutationObserver(schedule);
    if (page) observer.observe(page, { childList: true, subtree: true });
    if (tabs) observer.observe(tabs, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "aria-selected"] });
    toolbar.querySelector(".vaulted-urlbar input")?.addEventListener("input", schedule);
    toolbar.querySelector(".vaulted-urlbar input")?.addEventListener("change", schedule);
    shadow.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(".vaulted-sidebar-tab")) setTimeout(schedule, 0);
    }, true);
    window.addEventListener("popstate", schedule);
    window.addEventListener("hashchange", schedule);
    schedule();
  };

  const tintSidebar = () => {
    if (!shadow) return;
    bindGamesUrlbarVisibility();
    if (window.__vaultedRedesignEnabled) {
      const settings = readSettings();
      const appAccent = document.documentElement.style.getPropertyValue("--accent").trim()
        || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      const activeAccent = overlay ? state.accent : (wallpaperAccent(settings) || appAccent || resolveAccent(settings));
      const homeWordmark = shadow.querySelector(".home-page .home-title-text");
      const homeTitle = shadow.querySelector(".home-page .home-title");
      const homeGreeting = shadow.querySelector(".home-page .home-greeting");
      const homeHero = shadow.querySelector(".home-page .home-hero");
      if (homeWordmark && activeAccent) {
        homeWordmark.style.setProperty("background-image", `linear-gradient(180deg,color-mix(in srgb,white 24%,${activeAccent}),${activeAccent})`, "important");
        for (const [property, value] of [["background-clip","text"],["-webkit-background-clip","text"],["color","transparent"],["-webkit-text-fill-color","transparent"],["filter","drop-shadow(0 2px 4px #000b) drop-shadow(0 5px 12px #0008)"]]) homeWordmark.style.setProperty(property, value, "important");
      }
      if (homeHero) for (const [property,value] of [["left","0"],["width","100%"],["justify-items","center"]]) homeHero.style.setProperty(property,value,"important");
      if (homeTitle) for (const [property,value] of [["position","relative"],["left","0"],["width","100%"],["display","flex"],["justify-content","center"],["align-items","center"],["margin","0"],["padding","0"],["line-height","1"],["text-align","center"]]) homeTitle.style.setProperty(property,value,"important");
      if (homeGreeting) for (const [property,value] of [["grid-row","2"],["margin","24px auto 0"],["width","fit-content"],["justify-self","center"],["text-align","center"],["translate","none"],["transform","none"]]) homeGreeting.style.setProperty(property,value,"important");
      let accentRules = shadow.querySelector("style[data-vaulted-theme-accent]");
      if (!accentRules) {
        accentRules = document.createElement("style");
        accentRules.setAttribute("data-vaulted-theme-accent", "");
      }
      const accentCss = `${activeAccent ? `:host,:host(.vaulted-home-active){--accent:${activeAccent}!important;--accent-2:color-mix(in srgb,${activeAccent} 72%,black)!important;--accent-glow:color-mix(in srgb,${activeAccent} 32%,transparent)!important;--border:color-mix(in srgb,${activeAccent} 19%,transparent)!important;--border-2:color-mix(in srgb,${activeAccent} 14%,transparent)!important}` : ""}
        :host(.vaulted-home-active) .home-page .home-hero{position:fixed!important;inset:0 0 90px 0!important;box-sizing:border-box!important;width:100vw!important;height:auto!important;min-height:0!important;margin:0!important;padding:20px 18px 48px!important;transform:none!important;display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto auto auto!important;align-content:center!important;justify-items:center!important;row-gap:0!important}
        :host(.vaulted-home-active) .home-page .home-title{width:100%!important;display:flex!important;justify-content:center!important}
        :host(.vaulted-home-active) .home-page .home-title-text{display:inline-block!important;translate:0 0!important;animation:none!important}
        :host(.vaulted-home-active) .home-page .home-greeting{translate:none!important;transform:none!important;margin-top:24px!important;line-height:1.4!important;justify-self:center!important;text-align:center!important}
      :host(.vaulted-home-active) .home-page .home-search{transform:translateY(0) scale(1)!important;transform-origin:center;transition:transform .38s cubic-bezier(.2,.8,.2,1),border-color .28s ease,box-shadow .32s ease,background-color .32s ease;will-change:transform}
      :host(.vaulted-home-active) .home-page .home-search:hover,:host(.vaulted-home-active) .home-page .home-search:focus-within{transform:translateY(-2px) scale(1.012)!important;border-color:color-mix(in srgb,var(--accent) 34%,var(--bright-text) 16%)!important;box-shadow:0 10px 30px #0003!important}
      @media(prefers-reduced-motion:reduce){:host(.vaulted-home-active) .home-page .home-search{transition:none!important}}
      :host(.vaulted-hide-urlbar) .vaulted-browser-toolbar .vaulted-urlbar{display:none!important}`;
      if (accentRules.textContent !== accentCss) accentRules.textContent = accentCss;
      if (accentRules !== shadow.lastElementChild) shadow.append(accentRules);
      bindHomeFeatureRefresh();
      syncHomeFeatureTiles();
      return;
    }
    const shell = [...shadow.querySelectorAll(".glass-shell.vaulted-topnav-shell")]
      .find((candidate) => candidate.querySelector(":scope > .vaulted-topnav"));
    const sidebar = shell?.querySelector(":scope > .vaulted-topnav");
    if (!shell || !sidebar) return;
    const settings = readSettings();
    // The app bundle pins a lime :host accent with !important inside the shadow root, which beats
    // inline host styles, so the theme accent has to be re-declared from a later shadow stylesheet.
    const appAccent = document.documentElement.style.getPropertyValue("--accent").trim()
      || getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    const activeAccent = overlay ? state.accent : (wallpaperAccent(settings) || appAccent || resolveAccent(settings));
    const homeWordmark = shadow.querySelector(".home-page .home-title-text");
    const homeTitle = shadow.querySelector(".home-page .home-title");
    const homeGreeting = shadow.querySelector(".home-page .home-greeting");
    const homeHero = shadow.querySelector(".home-page .home-hero");
    if (homeWordmark && activeAccent) {
      homeWordmark.style.setProperty("background-image", `linear-gradient(180deg,color-mix(in srgb,white 24%,${activeAccent}),${activeAccent})`, "important");
      for (const [property, value] of [["background-clip","text"],["-webkit-background-clip","text"],["color","transparent"],["-webkit-text-fill-color","transparent"],["filter","drop-shadow(0 2px 4px #000b) drop-shadow(0 5px 12px #0008)"]]) homeWordmark.style.setProperty(property, value, "important");
    }
    if (homeHero) for (const [property,value] of [["left","0"],["width","100%"],["justify-items","center"]]) homeHero.style.setProperty(property,value,"important");
    if (homeTitle) for (const [property,value] of [["position","relative"],["left","0"],["width","100%"],["display","flex"],["justify-content","center"],["align-items","center"],["margin","0"],["padding","0"],["line-height","1"],["text-align","center"]]) homeTitle.style.setProperty(property,value,"important");
    if (homeGreeting) for (const [property,value] of [["grid-row","2"],["margin","24px auto 0"],["width","fit-content"],["justify-self","center"],["text-align","center"],["translate","none"],["transform","none"]]) homeGreeting.style.setProperty(property,value,"important");
    let accentRules = shadow.querySelector("style[data-vaulted-theme-accent]");
    if (!accentRules) {
      accentRules = document.createElement("style");
      accentRules.setAttribute("data-vaulted-theme-accent", "");
    }
    if (accentRules !== shadow.lastElementChild) shadow.append(accentRules);
    const accentCss = `${activeAccent ? `:host,:host(.vaulted-home-active){--accent:${activeAccent}!important;--accent-2:color-mix(in srgb,${activeAccent} 72%,black)!important;--accent-glow:color-mix(in srgb,${activeAccent} 32%,transparent)!important;--border:color-mix(in srgb,${activeAccent} 19%,transparent)!important;--border-2:color-mix(in srgb,${activeAccent} 14%,transparent)!important}` : ""}
      :host(.vaulted-home-active) .home-page .home-hero{position:fixed!important;inset:0 0 90px 0!important;box-sizing:border-box!important;width:100vw!important;height:auto!important;min-height:0!important;margin:0!important;padding:20px 18px 48px!important;transform:none!important;display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto auto auto!important;align-content:center!important;justify-items:center!important;row-gap:0!important}
      :host(.vaulted-home-active) .home-page .home-title{width:100%!important;display:flex!important;justify-content:center!important}
      :host(.vaulted-home-active) .home-page .home-title-text{display:inline-block!important;translate:0 0!important;animation:none!important}
        :host(.vaulted-home-active) .home-page .home-greeting{translate:none!important;transform:none!important;margin-top:24px!important;line-height:1.4!important;justify-self:center!important;text-align:center!important}
      :host(.vaulted-home-active) .home-page .home-search{transform:translateY(0) scale(1)!important;transform-origin:center;transition:transform .38s cubic-bezier(.2,.8,.2,1),border-color .28s ease,box-shadow .32s ease,background-color .32s ease;will-change:transform}
      :host(.vaulted-home-active) .home-page .home-search:hover,:host(.vaulted-home-active) .home-page .home-search:focus-within{transform:translateY(-2px) scale(1.012)!important;border-color:color-mix(in srgb,var(--accent) 34%,var(--bright-text) 16%)!important;box-shadow:0 10px 30px #0003!important}
      @media(prefers-reduced-motion:reduce){:host(.vaulted-home-active) .home-page .home-search{transition:none!important}}
      :host(.vaulted-hide-urlbar) .vaulted-browser-toolbar .vaulted-urlbar{display:none!important}`;
    if (accentRules.textContent !== accentCss) accentRules.textContent = accentCss;
    const glassHost = sidebar.querySelector(":scope > .vaulted-reactbits-glass-host");
    if (glassHost) { window.VaultedReactBitsSurfaces?.unmount?.(glassHost); glassHost.remove(); }
    shadow.host.removeAttribute("data-chrome-tone");
    shadow.host.style.setProperty("position", "fixed", "important");
    shadow.host.style.setProperty("inset", "0", "important");
    shadow.host.style.setProperty("width", "100vw", "important");
    shadow.host.style.setProperty("height", "100dvh", "important");
    shadow.host.style.setProperty("margin", "0", "important");
    shadow.host.style.setProperty("padding", "0", "important");
    const tabbarHeight = matchMedia("(max-width:680px)").matches ? "38px" : "40px";
    const toolbarHeight = matchMedia("(max-width:680px)").matches ? "41px" : "49px";
    {
      shell.removeAttribute("data-chrome-tone");
      shell.querySelector(":scope > .vaulted-chrome-glass")?.remove();
      shell.style.setProperty("position", "fixed", "important");
      shell.style.setProperty("inset", "0", "important");
      shell.style.setProperty("display", "grid", "important");
      shell.style.setProperty("grid-template-rows", `${tabbarHeight} ${toolbarHeight} minmax(0,1fr)`, "important");
      shell.style.setProperty("grid-template-columns", "minmax(0,1fr)", "important");
      shell.style.setProperty("grid-template-areas", '"tabs" "toolbar" "page"', "important");
      shell.style.setProperty("align-content", "stretch", "important");
      shell.style.setProperty("justify-content", "stretch", "important");
      shell.style.setProperty("width", "100%", "important");
      shell.style.setProperty("height", "100dvh", "important");
      shell.style.setProperty("margin", "0", "important");
      shell.style.setProperty("padding", "0", "important");
      shell.style.setProperty("gap", "0", "important");
      shell.style.setProperty("border-radius", "14px", "important");
      shell.style.setProperty("overflow", "hidden", "important");
      shell.style.setProperty("box-sizing", "border-box", "important");
      shell.style.setProperty("background", "transparent", "important");
    }
    const toolbar = shell.querySelector(":scope > .vaulted-browser-toolbar");
    if (toolbar) {
      toolbar.style.setProperty("grid-area", "toolbar", "important");
      toolbar.style.setProperty("position", "relative", "important");
      toolbar.style.setProperty("left", "auto", "important");
      toolbar.style.setProperty("right", "auto", "important");
      toolbar.style.setProperty("width", "100%", "important");
      toolbar.style.setProperty("z-index", "20", "important");
      toolbar.style.setProperty("height", toolbarHeight, "important");
      toolbar.style.setProperty("min-height", toolbarHeight, "important");
      toolbar.style.setProperty("max-height", toolbarHeight, "important");
      toolbar.style.setProperty("margin", "0", "important");
      toolbar.style.setProperty("top", "0", "important");
      toolbar.style.setProperty("transform", "none", "important");
      toolbar.style.setProperty("border", "0", "important");
      toolbar.style.setProperty("border-radius", "0", "important");
      toolbar.style.setProperty("background", "color-mix(in srgb,var(--bg-1-base) 18%,transparent)", "important");
      toolbar.style.setProperty("background-image", "none", "important");
      toolbar.style.setProperty("backdrop-filter", "blur(22px) saturate(1.3) brightness(0.92)", "important");
      toolbar.style.setProperty("-webkit-backdrop-filter", "blur(22px) saturate(1.3) brightness(0.92)", "important");
      toolbar.style.setProperty("box-shadow", "none", "important");
    }
    sidebar.style.setProperty("grid-area", "tabs", "important");
    sidebar.style.setProperty("position", "relative", "important");
    sidebar.style.setProperty("left", "auto", "important");
    sidebar.style.setProperty("right", "auto", "important");
    sidebar.style.setProperty("z-index", "20", "important");
    sidebar.style.setProperty("display", "flex", "important");
    sidebar.style.setProperty("flex-direction", "row", "important");
    sidebar.style.setProperty("align-items", "center", "important");
    sidebar.style.setProperty("width", "100%", "important");
    sidebar.style.setProperty("min-width", "0", "important");
    sidebar.style.setProperty("max-width", "none", "important");
    sidebar.style.setProperty("height", tabbarHeight, "important");
    sidebar.style.setProperty("min-height", tabbarHeight, "important");
    sidebar.style.setProperty("max-height", tabbarHeight, "important");
    sidebar.style.setProperty("flex-basis", "auto", "important");
    sidebar.style.setProperty("align-self", "stretch", "important");
    sidebar.style.setProperty("padding", "0 10px", "important");
    sidebar.style.setProperty("margin", "0", "important");
    sidebar.style.setProperty("overflow", "hidden", "important");
    sidebar.style.setProperty("transform", "none", "important");
    sidebar.style.setProperty("opacity", "1", "important");
    sidebar.style.setProperty("border", "0", "important");
    sidebar.style.setProperty("border-right", "0", "important");
    sidebar.style.setProperty("border-radius", "0", "important");
    sidebar.style.setProperty("box-shadow", "none", "important");
    sidebar.style.setProperty("background", "color-mix(in srgb,var(--bg-1-base) 18%,transparent)", "important");
    sidebar.style.setProperty("background-image", "none", "important");
    sidebar.style.setProperty("backdrop-filter", "blur(22px) saturate(1.3) brightness(0.92)", "important");
    sidebar.style.setProperty("-webkit-backdrop-filter", "blur(22px) saturate(1.3) brightness(0.92)", "important");
    const tabList = sidebar.querySelector(".vaulted-sidebar-tabs");
    if (tabList) {
      for (const [property, value] of Object.entries({ display: "flex", flexDirection: "row", alignItems: "center", flex: "1 1 auto", width: "100%", height: "100%", minWidth: "0", minHeight: "0", maxHeight: "none", margin: "0", padding: "0 6px", overflowX: "auto", overflowY: "hidden", border: "0" })) tabList.style.setProperty(property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`), value, "important");
      const heading = tabList.querySelector(".vaulted-sidebar-heading");
      if (heading) for (const [property, value] of Object.entries({ display: "flex", flex: "0 0 auto", alignItems: "center", gap: "8px", width: "auto", minHeight: "0", margin: "0 8px 0 0", padding: "0" })) heading.style.setProperty(property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`), value, "important");
      tabList.querySelectorAll(":scope > .vaulted-sidebar-tab").forEach((tab) => {
        for (const [property, value] of Object.entries({ display: "flex", flex: "0 0 min(210px, 32vw)", width: "min(210px, 32vw)", minWidth: "125px", maxWidth: "210px", height: "32px", minHeight: "32px", margin: "0" })) tab.style.setProperty(property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`), value, "important");
        const mainButton = tab.querySelector("button:first-child");
        if (mainButton) { mainButton.style.setProperty("flex", "1 1 auto", "important"); mainButton.style.setProperty("min-width", "0", "important"); }
      });
    }
    sidebar.querySelectorAll(".vaulted-side-shortcuts,.vaulted-sidebar-divider,[data-category],.vaulted-sidebar-collapse").forEach((element) => element.style.setProperty("display", "none", "important"));
    const pageColumn = shell.querySelector(":scope > .flex.flex-col.flex-1");
    const pageInset = pageColumn?.querySelector(".vaulted-page-inset");
    const urlbar = toolbar?.querySelector(".vaulted-urlbar");
    if (pageInset) {
      pageInset.style.setProperty("display", "flex", "important");
      pageInset.style.setProperty("position", "relative", "important");
      pageInset.style.setProperty("flex", "1 1 0%", "important");
      pageInset.style.setProperty("z-index", "1", "important");
      pageInset.style.setProperty("width", "100%", "important");
      pageInset.style.setProperty("height", "auto", "important");
      pageInset.style.setProperty("min-width", "0", "important");
      pageInset.style.setProperty("min-height", "0", "important");
    }
    if (urlbar) {
      for (const [property, value] of Object.entries({ position: "relative", left: "auto", top: "auto", transform: "none", flex: "1 1 auto", width: "auto", minWidth: "80px", maxWidth: "none" })) urlbar.style.setProperty(property.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`), value, "important");
      urlbar.style.setProperty("background", "rgba(255, 255, 255, 0.08)", "important");
      urlbar.style.setProperty("background-image", "none", "important");
      urlbar.style.setProperty("border-color", "rgba(255, 255, 255, 0.14)", "important");
      urlbar.style.setProperty("backdrop-filter", "none", "important");
      urlbar.style.setProperty("-webkit-backdrop-filter", "none", "important");
      urlbar.style.setProperty("color", "#f4f5f8", "important");
    }
    if (pageColumn && pageColumn.parentElement === shell) {
      pageColumn.style.setProperty("grid-area", "page", "important");
      pageColumn.style.setProperty("position", "relative", "important");
      pageColumn.style.setProperty("z-index", "1", "important");
      pageColumn.style.setProperty("margin", "0", "important");
      pageColumn.style.setProperty("height", "100%", "important");
      pageColumn.style.setProperty("width", "100%", "important");
      pageColumn.style.setProperty("display", "flex", "important");
      pageColumn.style.setProperty("flex-direction", "column", "important");
      pageColumn.style.setProperty("min-height", "0", "important");
      pageColumn.style.setProperty("min-width", "0", "important");
    }
    if (pageInset) {
      pageInset.style.setProperty("margin", "0", "important");
      pageInset.style.setProperty("padding", "0", "important");
      pageInset.style.setProperty("min-width", "0", "important");
      pageInset.style.setProperty("min-height", "0", "important");
    }
    const scene = shell.querySelector(":scope > .vaulted-home-scene");
    if (scene) {
      scene.style.setProperty("position", "absolute", "important");
      scene.style.setProperty("inset", "0", "important");
      scene.style.setProperty("width", "100%", "important");
      scene.style.setProperty("height", "100%", "important");
      scene.style.setProperty("background", "transparent", "important");
      scene.style.setProperty("z-index", "0", "important");
      scene.style.setProperty("pointer-events", "none", "important");
      const arcade = scene.querySelector("vaulted-aurora");
      if (arcade) arcade.style.setProperty("display", "none", "important");
    }
    if (!accentStyleInstalled) {
      const rules = document.createElement("style");
      rules.textContent = `
        :host, :host * { scrollbar-color: color-mix(in srgb,var(--accent) 64%,transparent) transparent; }
        :host *::-webkit-scrollbar-thumb { background: color-mix(in srgb,var(--accent) 64%,transparent)!important; border-radius:999px!important; }
        :host *::-webkit-scrollbar-thumb:hover { background:var(--accent)!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-topnav.vaulted-topnav { grid-area:tabs!important; position:relative!important; left:auto!important; right:auto!important; display:flex!important; flex-direction:row!important; align-items:center!important; justify-content:stretch!important; gap:0!important; width:100%!important; min-width:0!important; max-width:none!important; height:100%!important; min-height:0!important; max-height:none!important; box-sizing:border-box!important; padding:0 10px!important; overflow:hidden!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-topnav>.vaulted-sidebar-tabs { display:flex!important; flex:1 1 auto!important; flex-direction:row!important; align-items:center!important; gap:10px!important; width:100%!important; height:100%!important; min-width:0!important; min-height:0!important; max-height:none!important; margin:0!important; padding:0 6px!important; overflow-x:auto!important; overflow-y:hidden!important; border:0!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-sidebar-heading { display:flex!important; flex:0 0 auto!important; align-items:center!important; gap:8px!important; width:auto!important; min-height:0!important; margin:0 8px 0 0!important; padding:0!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-sidebar-tabs>.vaulted-sidebar-tab { flex:0 0 min(210px,32vw)!important; width:min(210px,32vw)!important; min-width:125px!important; max-width:210px!important; height:32px!important; min-height:32px!important; margin:0!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-sidebar-tabs>.vaulted-sidebar-tab>button:first-child { flex:1 1 auto!important; min-width:0!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-topnav>.vaulted-side-shortcuts,
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-topnav>.vaulted-sidebar-divider,
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-topnav>div[data-category] { display:none!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-topnav.vaulted-topnav>.vaulted-sidebar-collapse { display:none!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-browser-toolbar.vaulted-browser-toolbar { grid-area:toolbar!important; position:relative!important; left:auto!important; right:auto!important; width:100%!important; min-width:0!important; max-width:none!important; box-sizing:border-box!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-page-inset { position:relative!important; z-index:1!important; }
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-browser-toolbar .vaulted-urlbar.vaulted-urlbar.vaulted-urlbar { position:relative!important; left:auto!important; top:auto!important; transform:none!important; flex:1 1 auto!important; width:auto!important; min-width:80px!important; max-width:none!important; }
        :host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links.home-feature-links { display:grid!important; grid-template-columns:repeat(3,minmax(88px,112px))!important; justify-content:center!important; gap:12px!important; width:min(360px,calc(100vw - 32px))!important; max-width:100%!important; margin:20px auto 0!important; }
        :host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links>button:not(.vaulted-home-feature-tile) { display:none!important; }
        :host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links>.vaulted-home-feature-tile { display:flex!important; flex-direction:column!important; align-items:center!important; justify-content:center!important; gap:9px!important; width:100%!important; height:84px!important; min-height:84px!important; padding:10px!important; border:1px solid color-mix(in srgb,var(--accent) 20%,transparent)!important; border-radius:14px!important; background:color-mix(in srgb,var(--bg-1-base) 75%,transparent)!important; color:var(--bright-text)!important; box-shadow:0 8px 20px rgba(0,0,0,.16)!important; text-align:center!important; }
        :host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links>.vaulted-home-feature-tile svg { width:22px!important; height:22px!important; flex:none!important; }
        :host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links>.vaulted-home-feature-tile img { width:22px!important; height:22px!important; flex:none!important; object-fit:contain!important; }
        :host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links>.vaulted-home-feature-tile>span { width:100%!important; overflow:hidden!important; color:inherit!important; font-size:11px!important; line-height:1.15!important; text-overflow:ellipsis!important; text-align:center!important; }
        :host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="settings"] { position:fixed!important; right:22px!important; bottom:20px!important; z-index:120!important; display:flex!important; flex-direction:row!important; gap:8px!important; width:112px!important; height:44px!important; min-height:44px!important; padding:0 12px!important; border-radius:12px!important; }
        @media(max-width:600px){:host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links.home-feature-links{grid-template-columns:repeat(3,minmax(72px,92px))!important;gap:8px!important}:host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links>.vaulted-home-feature-tile{height:76px!important;min-height:76px!important}:host(.vaulted-home-active.vaulted-home-active) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="settings"]{right:12px!important;bottom:12px!important}}
        .vaulted-sidebar-heading { flex:none!important; }
        :host .glass-shell.vaulted-topnav-shell>.vaulted-sidebar-collapse { display:none!important; }
        :host .vaulted-topnav .vaulted-sidebar-tab.is-active { border-color:color-mix(in srgb,var(--accent) 65%,transparent)!important; border-left:3px solid var(--accent)!important; background:color-mix(in srgb,var(--accent) 32%,rgba(12,14,20,.72))!important; color:#fff!important; box-shadow:0 0 0 1px color-mix(in srgb,var(--accent) 24%,transparent)!important; }
        :host .vaulted-topnav .vaulted-sidebar-tab.is-active>button:first-child,:host .vaulted-topnav .vaulted-sidebar-tab>button:first-child { border:0!important; outline:0!important; background:transparent!important; box-shadow:none!important; border-radius:0!important; color:inherit!important; }
        .vaulted-topnav { display:flex!important; flex-direction:column!important; align-items:stretch!important; justify-content:flex-start!important; gap:0!important; min-height:0!important; overflow:hidden!important; }
        .vaulted-topnav>.vaulted-side-shortcuts { display:none!important; }
        .vaulted-topnav>.vaulted-sidebar-divider { flex:1 1 auto!important; min-height:12px!important; }
        .vaulted-topnav>div[data-category] { flex:0 1 auto!important; max-height:55vh!important; overflow:auto!important; }
        .vaulted-sidebar-heading button { border-color:color-mix(in srgb,var(--accent) 48%,transparent)!important; background:var(--accent)!important; color:#111!important; }
        .vaulted-nav-item>button { color:#e4e7ee!important; }
        .vaulted-nav-item>button[aria-current="page"] { border-color:color-mix(in srgb,var(--accent) 42%,transparent)!important; background:color-mix(in srgb,var(--accent) 18%,transparent)!important; color:#fff!important; box-shadow:inset 3px 0 var(--accent)!important; }
        .vaulted-nav-item>button:hover { border-color:color-mix(in srgb,var(--accent) 28%,transparent)!important; color:#fff!important; }
        .vaulted-topnav { border:0!important; border-right:0!important; outline:0!important; box-shadow:none!important; }
        .vaulted-topnav::before { content:none!important; display:none!important; }
        .vaulted-topnav>.vaulted-reactbits-glass-host { display:none!important; }
        :host .glass-shell.glass-shell.vaulted-topnav-shell>.vaulted-topnav.vaulted-topnav,
        :host(.vaulted-home-active.vaulted-home-active) .glass-shell.glass-shell.vaulted-topnav-shell>.vaulted-topnav.vaulted-topnav { background:rgba(12,14,20,.58)!important; background-image:none!important; -webkit-backdrop-filter:blur(22px) saturate(1.3) brightness(.92)!important; backdrop-filter:blur(22px) saturate(1.3) brightness(.92)!important; box-shadow:none!important; }
        :host .glass-shell.glass-shell.vaulted-topnav-shell>.vaulted-browser-toolbar.vaulted-browser-toolbar,
        :host(.vaulted-home-active.vaulted-home-active) .glass-shell.glass-shell.vaulted-topnav-shell>.vaulted-browser-toolbar.vaulted-browser-toolbar { background:rgba(12,14,20,.58)!important; background-image:none!important; -webkit-backdrop-filter:blur(22px) saturate(1.3) brightness(.92)!important; backdrop-filter:blur(22px) saturate(1.3) brightness(.92)!important; box-shadow:none!important; }
        .vaulted-browser-toolbar .vaulted-urlbar input::placeholder { color:rgba(240,242,248,.62)!important; }
        @media(min-width:601px){.vaulted-browser-toolbar .vaulted-urlbar.vaulted-urlbar{left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;width:min(420px,38vw)!important;min-width:0!important;max-width:calc(100% - 220px)!important;border-radius:16px!important}}
        @media(max-width:600px){.vaulted-browser-toolbar .vaulted-urlbar.vaulted-urlbar{position:relative!important;left:auto!important;top:auto!important;transform:none!important;width:auto!important;min-width:0!important;max-width:none!important;flex:1 1 auto!important;border-radius:16px!important}}
        .vaulted-topnav-shell>.vaulted-home-scene { background:transparent!important; }
        .vaulted-home-scene { background:transparent!important; background-image:none!important; }
        .vaulted-logo-glass-host { --vaulted-logo-mask:none; filter:drop-shadow(0 2px 3px rgba(0,0,0,.5)) drop-shadow(0 3px 7px rgba(0,0,0,.26))!important; }
        .vaulted-logo-glass-host>.glass-surface { isolation:isolate!important; }
        :host(#_jig29al.vaulted-home-active.vaulted-home-active) .home-page .home-title-text { padding-right:.20em!important; }
        :host(#_jig29al.vaulted-home-active.vaulted-home-active) .home-page .home-title-text::before { transform:translate(84%,-50%)!important; }
        :host(#_jig29al.vaulted-home-active.vaulted-home-active) .home-page form.home-search kbd.vaulted-slash-hint { display:none!important;visibility:hidden!important;width:0!important;min-width:0!important;margin:0!important;padding:0!important;border:0!important; }
        :host .home-page .vaulted-logo-glass-host .glass-surface__canvas { filter:hue-rotate(var(--vaulted-logo-hue,0deg)) saturate(.92) brightness(1.22) contrast(.84) blur(.8px)!important; }
        .vaulted-logo-glass-host .glass-surface::before { content:""; position:absolute; inset:0; z-index:1; pointer-events:none; background:linear-gradient(180deg,rgba(255,255,255,.46) 0%,rgba(255,255,255,.28) 55%,rgba(255,255,255,.38) 100%)!important; -webkit-mask-image:var(--vaulted-logo-mask); mask-image:var(--vaulted-logo-mask); -webkit-mask-size:contain; mask-size:contain; -webkit-mask-position:center; mask-position:center; -webkit-mask-repeat:no-repeat; mask-repeat:no-repeat; }
        .vaulted-logo-glass-host .glass-surface::after { content:""; position:absolute; inset:0; z-index:1; pointer-events:none; background:var(--accent); opacity:.08; mix-blend-mode:color; -webkit-mask-image:var(--vaulted-logo-mask); mask-image:var(--vaulted-logo-mask); -webkit-mask-size:contain; mask-size:contain; -webkit-mask-position:center; mask-position:center; -webkit-mask-repeat:no-repeat; mask-repeat:no-repeat; }
        .vaulted-logo-glass-host .glass-surface__glow { background:rgba(255,255,255,.24)!important; }
        .vaulted-logo-glass-host .glass-surface__line { background:rgba(255,255,255,.58)!important; }
        .vaulted-logo-glass-host .glass-surface__content { z-index:2!important; }
        :host .home-page .home-title-text.home-title-text { text-shadow:none!important; }
        .home-page .home-title::before { color:#fff!important; -webkit-text-fill-color:#fff!important; opacity:1!important; text-shadow:0 1px 5px #0009!important; }
        @keyframes vaulted-home-title-drift { 0%,100% { transform:translate3d(0,0,0); } 50% { transform:translate3d(0,-5px,0); } }
        @keyframes vaulted-home-greeting-drift { 0%,100% { transform:translate3d(0,0,0); } 50% { transform:translate3d(0,-1px,0); } }
        :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-title.home-title { animation:vaulted-home-title-drift 6s ease-in-out infinite!important; will-change:transform!important; }
        :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-greeting.home-greeting { animation:vaulted-home-greeting-drift 9s ease-in-out -.7s infinite!important; color:#fff!important; -webkit-text-fill-color:#fff!important; -webkit-text-stroke:0!important; background:none!important; background-image:none!important; -webkit-background-clip:border-box!important; background-clip:border-box!important; text-shadow:0 1px 5px #0009!important; filter:none!important; }
        :host(.vaulted-home-active.vaulted-home-active) .home-page .vaulted-greeting-glass-host { display:none!important; }
        @media(prefers-reduced-motion:reduce) { :host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-title.home-title,:host(.vaulted-home-active.vaulted-home-active) .home-page.home-page .home-greeting.home-greeting { animation:none!important; transform:none!important; will-change:auto!important; } }
        .vaulted-home-scene>vaulted-aurora { display:none!important; }
        .vaulted-page-inset>.relative.flex.min-h-0.flex-1 { background:none!important; }
        .vaulted-page-frame { display:none!important; }
        .vaulted-page-surface { border-radius:14px!important; }
        .vaulted-topnav-shell::after { content:none!important; display:none!important; }
        .vaulted-sidebar-collapse:hover { border-color:var(--accent)!important; }
        .vaulted-urlbar:focus-within,#f.searchbar:focus-within,.home-search:focus-within { border-color:var(--accent)!important; box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 20%,transparent)!important; }
        .vaulted-browser-toolbar button:hover { color:var(--accent)!important; }
        :host .vaulted-browser-toolbar.vaulted-browser-toolbar button:not(.vaulted-urlbar button),
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-browser-toolbar.vaulted-browser-toolbar button:not(.vaulted-urlbar button) { background:transparent!important; border-color:transparent!important; box-shadow:none!important; color:rgba(236,239,246,.74)!important; }
        :host .vaulted-browser-toolbar.vaulted-browser-toolbar button:not(.vaulted-urlbar button):hover,
        :host(.vaulted-home-active.vaulted-home-active) .vaulted-browser-toolbar.vaulted-browser-toolbar button:not(.vaulted-urlbar button):hover { background:transparent!important; border-color:transparent!important; color:#fff!important; }
        .vaulted-browser-toolbar .vaulted-urlbar input:not(:focus) { text-align:center!important; padding-right:19px!important; }
        /* Narrow toolbars order Back(10) Reload(12) | Home(13) Bookmark(20); slotting the URL bar after Reload balances both sides. */
        @media(max-width:600px){ .vaulted-browser-toolbar .vaulted-urlbar.vaulted-urlbar { order:12!important; } }
      `;
      shadow.append(rules);
      shadow.append(accentRules);
      accentStyleInstalled = true;
    }
    bindHomeFeatureRefresh();
    syncHomeFeatureTiles();
    setTimeout(syncHomeFeatureTiles, 180);
  };

  const savePreferences = () => {
    const current = readSettings();
    const next = {
      ...current,
      theme: "custom",
      themeDefaultVersion: 5,
      customTheme: { ...current.customTheme, mode: "dark", accent: state.accent },
      background: state.backgroundTouched ? {
        ...current.background,
        type: "image",
        value: state.background.custom ? state.background.value : `${ASSET_ROOT}wallpapers/${state.background.file}`,
        blur: 0,
        opacity: 100,
      } : (current.background || { type: "none", value: "", blur: 0, opacity: 100 }),
      searchEngine: state.engine,
    };
    try {
      localStorage.setItem(settingsKey(), JSON.stringify(next));
    } catch { /* The app will still use the current preview for this session. */ }
    tintSidebar();
  };

  function openSettingsBackgroundPicker() {
    settingsPickerMode = true;
    settingsPickerSnapshot = { accent: state.accent, background: { ...state.background }, backgroundTouched: state.backgroundTouched };
    state.step = 0;
    state.backgroundTouched = false;
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "vfr-overlay";
      overlay.addEventListener("keydown", (event) => { if (event.key === "Escape") event.stopPropagation(); });
      document.body.append(overlay);
    }
    render();
    overlay.querySelector("[data-cancel]")?.focus();
  }

  function cancelSettingsBackgroundPicker() {
    if (!settingsPickerMode) return;
    settingsPickerMode = false;
    if (settingsPickerSnapshot) {
      state.accent = settingsPickerSnapshot.accent;
      state.background = settingsPickerSnapshot.background;
      state.backgroundTouched = settingsPickerSnapshot.backgroundTouched;
    }
    settingsPickerSnapshot = null;
    overlay?.remove();
    overlay = null;
  }

  const style = document.createElement("style");
  style.textContent = `
    .vfr-overlay{position:fixed;inset:0;z-index:2147483000;display:block;overflow:auto;padding:0;background:#121114;font-family:Lexend,Inter,ui-sans-serif,system-ui,sans-serif;color:#f4f3f7}
    .vfr-panel{box-sizing:border-box;width:100%;min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;overflow:hidden;border:0;border-radius:0;background:#171619;box-shadow:none}
    .vfr-head{box-sizing:border-box;width:min(1120px,100%);margin:0 auto;padding:32px clamp(24px,6vw,72px) 0}.vfr-progress{display:flex;gap:7px}.vfr-progress span{height:3px;flex:1;border-radius:9px;background:rgba(255,255,255,.11)}.vfr-progress span.on{background:#e9e7eb}
    .vfr-steps{display:flex;gap:28px;margin-top:10px;color:#77747d;font-size:11px}.vfr-steps .on{color:#f1eff4}
    .vfr-content{box-sizing:border-box;flex:1 0 auto;width:min(1120px,100%);margin:0 auto;overflow:auto;padding:clamp(30px,6vh,66px) clamp(24px,6vw,72px) 36px}.vfr-eyebrow{margin:0 0 5px;color:#92909a;font-size:11px;letter-spacing:.02em}.vfr-title{margin:0;font-size:clamp(26px,3.4vw,40px);line-height:1.2;font-weight:600;letter-spacing:-.045em}.vfr-subtitle{margin:7px 0 21px;color:#a4a1aa;font-size:13px;line-height:1.55}.vfr-label{margin:0 0 9px;color:#aaa7b0;font-size:11px}
    .vfr-colors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.vfr-color{position:relative;display:grid;gap:9px;text-align:left;padding:10px;border-radius:14px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.025);color:inherit;cursor:pointer}.vfr-color:hover,.vfr-wall:hover,.vfr-engine:hover{background:rgba(255,255,255,.07)}.vfr-color.sel,.vfr-wall.sel,.vfr-engine.sel,.vfr-upload.sel{border-color:rgba(255,255,255,.96);box-shadow:0 0 0 2px rgba(255,255,255,.34),0 0 0 5px rgba(255,255,255,.12);background:rgba(255,255,255,.11)}.vfr-preview{height:38px;border-radius:8px;background:#0f0f12;padding:9px;display:grid;gap:5px}.vfr-preview:before,.vfr-preview:after{content:"";height:5px;border-radius:9px;background:rgba(255,255,255,.18);width:78%}.vfr-preview:after{width:53%;background:var(--swatch)}.vfr-dot{position:absolute;top:20px;left:20px;width:10px;height:10px;border-radius:50%;background:var(--swatch);box-shadow:0 0 13px color-mix(in srgb,var(--swatch),transparent 35%)}.vfr-color-name{font-size:12px;color:#c4c1c9}.vfr-custom{display:flex;align-items:center;gap:11px;margin-top:12px;padding:10px 12px;border:1px solid rgba(255,255,255,.09);border-radius:13px;color:#b6b3bc;font-size:12px}.vfr-custom input{width:34px;height:30px;border:0;padding:0;background:transparent;cursor:pointer}
    .vfr-wallpapers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.vfr-wall{padding:5px;border-radius:15px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.025);color:#eee;cursor:pointer;text-align:left}.vfr-wall img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;background:#111}.vfr-wall span{display:block;padding:8px 5px 5px;font-size:12px}.vfr-upload{display:block;padding:5px;border:1px solid rgba(255,255,255,.1);border-radius:15px;background:rgba(255,255,255,.025);color:#eee;cursor:pointer;text-align:left;font:inherit;font-size:12px}.vfr-upload:hover{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.2)}.vfr-upload-preview{display:grid;place-items:center;width:100%;aspect-ratio:16/9;border-radius:10px;background:#29282c;color:#aaa7b0}.vfr-upload-preview b{font-size:28px;font-weight:400;line-height:1}.vfr-upload>span:last-child{display:block;padding:8px 5px 5px;font-size:12px;color:#c8c5ce}.vfr-file-input{display:none}
    .vfr-engines{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.vfr-engine{display:flex;align-items:flex-start;gap:10px;padding:12px;border:1px solid rgba(255,255,255,.09);border-radius:13px;background:rgba(255,255,255,.025);color:#eee;text-align:left;cursor:pointer}.vfr-radio{width:14px;height:14px;flex:none;margin-top:2px;border:1px solid #777;border-radius:50%}.vfr-engine.sel .vfr-radio{border:4px solid #eee}.vfr-engine b{display:block;font-size:12px;font-weight:550}.vfr-engine small{display:block;margin-top:3px;color:#8f8c95;font-size:10px;line-height:1.4}
    .vfr-foot{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;width:min(1120px,100%);margin:0 auto;padding:16px clamp(24px,6vw,72px) 24px;border-top:1px solid rgba(255,255,255,.08)}.vfr-footnote{color:#85818b;font-size:11px}.vfr-actions{display:flex;gap:8px}.vfr-btn{border:0;border-radius:11px;padding:10px 18px;font:inherit;font-size:12px;font-weight:500;cursor:pointer}.vfr-back{background:transparent;color:#c5c2ca}.vfr-next{background:#efedf1;color:#17161a}.vfr-next:hover{filter:brightness(.92)}
    @media(max-width:600px){.vfr-head{padding:22px 20px 0}.vfr-content{padding:34px 20px 24px}.vfr-steps{gap:17px}.vfr-wallpapers{grid-template-columns:repeat(2,minmax(0,1fr))}.vfr-foot{padding:14px 20px 20px}.vfr-footnote{max-width:190px;line-height:1.4}}@media(max-width:380px){.vfr-wallpapers{grid-template-columns:1fr}}
    @media(prefers-reduced-motion:reduce){.vfr-overlay *{scroll-behavior:auto!important}}
  `;
  document.head.append(style);

  function render() {
    const prevScroll = overlay.querySelector(".vfr-content")?.scrollTop || 0;
    const steps = settingsPickerMode ? ["background"] : ["background", "engine"];
    const stepMarkup = state.step === 0
      ? `<p class="vfr-label">wallpaper</p><div class="vfr-wallpapers">${WALLPAPERS.map((wallpaper) => `<button class="vfr-wall ${state.background.file === wallpaper.file ? "sel" : ""}" type="button" data-wall="${wallpaper.file}" aria-pressed="${state.background.file === wallpaper.file}" aria-label="Choose ${wallpaper.name} wallpaper"><img src="${ASSET_ROOT}wallpapers/thumbs/${wallpaper.thumb}" alt=""><span>${wallpaper.name}</span></button>`).join("")}<button class="vfr-upload ${state.background.custom ? "sel" : ""}" type="button" data-upload aria-pressed="${!!state.background.custom}" aria-label="Choose a custom background"><span class="vfr-upload-preview">${state.background.custom ? "" : '<b aria-hidden="true">+</b>'}</span><span>${state.background.custom ? state.background.name : "Choose your own"}</span></button><input class="vfr-file-input" data-background-file type="file" accept="image/*,.gif" aria-label="Choose an image or GIF background"></div>`
      : `<p class="vfr-label">search engine</p><div class="vfr-engines">${ENGINES.map((engine) => `<button class="vfr-engine ${state.engine === engine.id ? "sel" : ""}" type="button" data-engine="${engine.id}" aria-pressed="${state.engine === engine.id}"><i class="vfr-radio"></i><span><b>${engine.name}</b><small>${engine.note}</small></span></button>`).join("")}</div>`;
    const titles = ["Pick a background", "Pick a search engine"];
    const descriptions = ["Choose a wallpaper. Its colors will tint buttons and highlights.", "Choose the search engine Vaulted uses when you search from the home bar."];
    overlay.innerHTML = `<section class="vfr-panel" aria-labelledby="vfr-title"><header class="vfr-head"><div class="vfr-progress">${steps.map((_, i) => `<span class="${i <= state.step ? "on" : ""}"></span>`).join("")}</div><div class="vfr-steps">${steps.map((name, i) => `<span class="${i === state.step ? "on" : ""}">${name}</span>`).join("")}</div></header><main class="vfr-content"><p class="vfr-eyebrow">WELCOME TO VAULTED</p><h1 class="vfr-title" id="vfr-title">${titles[state.step]}</h1><p class="vfr-subtitle">${descriptions[state.step]}</p>${stepMarkup}</main><footer class="vfr-foot"><span class="vfr-footnote">${settingsPickerMode ? "Your wallpaper can be changed anytime in Settings." : "Your choices can be changed later in Settings."}</span><div class="vfr-actions">${settingsPickerMode ? `<button class="vfr-btn vfr-back" type="button" data-cancel>Cancel</button>` : state.step ? `<button class="vfr-btn vfr-back" type="button" data-back>Back</button>` : ""}<button class="vfr-btn vfr-next" type="button" data-next>${settingsPickerMode ? "Apply" : state.step === 1 ? "Finish" : "Next"}</button></div></footer></section>`;
    const contentEl = overlay.querySelector(".vfr-content");
    if (state.background.custom) {
      const customPreview = overlay.querySelector(".vfr-upload-preview");
      if (customPreview) customPreview.style.background = `center / cover no-repeat url("${state.background.value}")`;
    }
    if (contentEl && prevScroll) contentEl.scrollTop = prevScroll;
    overlay.querySelectorAll("[data-color]").forEach((button) => button.addEventListener("click", () => {
      state.accent = button.dataset.color; savePreferences(); render();
    }));
    overlay.querySelector('input[type="color"]')?.addEventListener("input", (event) => {
      state.accent = event.target.value;
      overlay.querySelectorAll("[data-color]").forEach((button) => button.classList.remove("sel"));
      savePreferences();
    });
    overlay.querySelectorAll("[data-wall]").forEach((button) => button.addEventListener("click", () => {
      state.background = WALLPAPERS.find((item) => item.file === button.dataset.wall) || WALLPAPERS[0]; state.accent = WALLPAPER_ACCENTS[state.background.file]; state.backgroundTouched = true; if (!settingsPickerMode) savePreferences(); render();
    }));
    const fileInput = overlay.querySelector("[data-background-file]");
    overlay.querySelector("[data-upload]")?.addEventListener("click", () => fileInput?.click());
    fileInput?.addEventListener("change", () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) { alert("Choose an image file, such as a GIF."); fileInput.value = ""; return; }
      const reader = new FileReader();
      reader.onerror = () => alert("That background could not be read.");
      reader.onload = () => {
        const value = String(reader.result || "");
        if (!value.startsWith("data:image/")) { alert("That background could not be read as an image."); return; }
        state.background = { name: file.name || "Custom background", file: "custom", value, custom: true };
        state.backgroundTouched = true;
        sampleWallpaperAccent(value).then((accent) => { if (accent) state.accent = accent; if (!settingsPickerMode) savePreferences(); render(); });
      };
      reader.readAsDataURL(file);
    });
    overlay.querySelectorAll("[data-engine]").forEach((button) => button.addEventListener("click", () => {
      state.engine = button.dataset.engine; savePreferences(); render();
    }));
    overlay.querySelector("[data-back]")?.addEventListener("click", () => { state.step -= 1; render(); });
    overlay.querySelector("[data-cancel]")?.addEventListener("click", cancelSettingsBackgroundPicker);
    overlay.querySelector("[data-next]")?.addEventListener("click", () => {
      if (state.step === 0) state.backgroundTouched = true;
      if (settingsPickerMode) { savePreferences(); settingsPickerMode = false; settingsPickerSnapshot = null; location.reload(); return; }
      if (state.step < 1) { state.step += 1; render(); return; }
      savePreferences();
      try { localStorage.setItem(SETUP_DONE_KEY, "1"); } catch { /* Keep setup visible if storage is unavailable. */ }
      location.reload();
    });
  }

  async function start() {
    syncWallpaperAccent();
    const current = readSettings();
    const savedAccent = current.customTheme?.accent || "";
    const computedAccent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    state.accent = /^#[\da-f]{6}$/i.test(savedAccent) ? savedAccent
      : /^#[\da-f]{6}$/i.test(computedAccent) ? computedAccent : WALLPAPER_ACCENTS[WALLPAPERS[0].file];
    state.engine = ENGINES.some((item) => item.id === current.searchEngine) ? current.searchEngine : "brave";
    const savedBackground = current.background?.value || "";
    state.background = WALLPAPERS.find((item) => savedBackground.endsWith(item.file)) || (savedBackground.startsWith("data:image/") ? { name: "Custom background", file: "custom", value: savedBackground, custom: true } : WALLPAPERS[0]);
    const observer = new MutationObserver(() => {
      if (!shadow?.querySelector(".vaulted-topnav")) return;
      syncWallpaperAccent();
      observer.disconnect();
    });
    const checkRoot = () => {
      if (!shadow) return false;
      if (shadow.querySelector(".vaulted-topnav")) { syncWallpaperAccent(); return true; }
      observer.observe(shadow, { subtree: true, childList: true });
      return false;
    };
    if (!checkRoot()) {
      const timer = setInterval(() => { if (checkRoot()) clearInterval(timer); }, 100);
      setTimeout(() => { clearInterval(timer); observer.disconnect(); }, 15000);
    }
    window.addEventListener("cherri:settings", () => requestAnimationFrame(syncWallpaperAccent));
    window.addEventListener("storage", (event) => { if (event.key === settingsKey()) syncWallpaperAccent(); });
    // Preset themes switch --accent through stylesheets that may transition, so re-read once it settles.
    const accentWatcher = new MutationObserver(() => { tintSidebar(); setTimeout(tintSidebar, 450); });
    accentWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "data-theme"] });
    // New versioned completion key makes this refreshed full-page setup appear
    // once for every existing installation, regardless of prior settings.
    try { if (localStorage.getItem(SETUP_DONE_KEY) === "1") return; } catch { /* Show setup if storage is unavailable. */ }
    overlay = document.createElement("div");
    overlay.className = "vfr-overlay";
    overlay.addEventListener("keydown", (event) => { if (event.key === "Escape") event.stopPropagation(); });
    document.body.append(overlay);
    render();
  }

  window.addEventListener("vaulted:open-wallpaper-picker", openSettingsBackgroundPicker);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => setTimeout(start, 450), { once: true });
  else setTimeout(start, 450);
})();
