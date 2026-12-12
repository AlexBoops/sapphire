(() => {
  "use strict";
  window.__vaultedRedesignEnabled = true;

  const wait = (callback, attempt = 0) => {
    const root = window.__vaultedShadowRoot;
    const app = root?.querySelector(".glass-shell.vaulted-topnav-shell");
    const tabs = app?.querySelector(":scope > .vaulted-topnav .vaulted-sidebar-tabs");
    const toolbar = app?.querySelector(":scope > .vaulted-browser-toolbar");
    const page = app?.querySelector(":scope > .flex.flex-col.flex-1");
    if (root && app && tabs && toolbar && page) return callback(root, app, tabs, toolbar, page);
    if (attempt < 400) setTimeout(() => wait(callback, attempt + 1), 100);
  };

  const setImportant = (element, property, value) => {
    if (!element) return;
    if (element.style.getPropertyValue(property) !== value || element.style.getPropertyPriority(property) !== "important") {
      element.style.setProperty(property, value, "important");
    }
  };

  wait((root, app, sourceTabs, sourceToolbar, pageColumn) => {
    if (root.querySelector(":scope > .vaulted-redesign")) return;

    const sourceNav = app.querySelector(":scope > .vaulted-topnav");
    const sourceNewTab = sourceTabs.querySelector(".vaulted-sidebar-heading button");
    const sourceInput = sourceToolbar.querySelector(".vaulted-urlbar input");
    const style = document.createElement("style");
    style.dataset.vaultedRedesign = "styles";
    style.textContent = `
      :host([data-vaulted-redesign="active"]) > .glass-shell.vaulted-topnav-shell { position:fixed!important;inset:0!important;display:block!important;width:100vw!important;height:100dvh!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;overflow:hidden!important;background:transparent!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-shell-wallpaper { position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:0!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-home-scene { position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:0!important;pointer-events:none!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-topnav,:host([data-vaulted-redesign="active"]) .vaulted-browser-toolbar,:host([data-vaulted-redesign="active"]) .vaulted-sidebar-collapse { display:none!important; }
      :host([data-vaulted-redesign="active"]) .glass-shell.vaulted-topnav-shell > .flex.flex-col.flex-1 { position:absolute!important;inset:90px 0 0!important;z-index:1!important;display:flex!important;flex-direction:column!important;width:100%!important;height:auto!important;min-width:0!important;min-height:0!important;margin:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-inset { position:relative!important;inset:auto!important;display:flex!important;flex:1 1 0%!important;width:100%!important;height:auto!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-inset > .relative.flex.min-h-0.flex-1 { position:relative!important;inset:auto!important;display:flex!important;flex:1 1 0%!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-surface { position:relative!important;inset:auto!important;display:flex!important;flex:1 1 0%!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-inset .home-page { position:relative!important;inset:auto!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-redesign { position:fixed!important;inset:0!important;z-index:1000!important;display:grid!important;grid-template-rows:40px 50px minmax(0,1fr) 56px!important;pointer-events:none!important;color:var(--bright-text,#f4f5f8);font:500 13px/1.2 Inter,ui-sans-serif,system-ui,sans-serif; }
      :host([data-vaulted-redesign="active"]) .vrd-tabs,:host([data-vaulted-redesign="active"]) .vrd-toolbar { display:flex;align-items:center;gap:8px;min-width:0;padding:0 12px;background:color-mix(in srgb,var(--bg-1-base,#10141b) 58%,transparent);backdrop-filter:blur(20px) saturate(1.2);-webkit-backdrop-filter:blur(20px) saturate(1.2);border-bottom:1px solid color-mix(in srgb,var(--bright-text,#fff) 9%,transparent);pointer-events:auto; }
      :host([data-vaulted-redesign="active"]) .vrd-tabs { gap:4px;padding:0 10px; }
      :host([data-vaulted-redesign="active"]) .vrd-tablist { display:flex;flex-flow:row nowrap;align-items:center;gap:2px;flex:0 1 auto;min-width:0;max-width:calc(100% - 38px);height:100%;overflow-x:auto;overflow-y:hidden;white-space:nowrap;scrollbar-width:none; }
      :host([data-vaulted-redesign="active"]) .vrd-tab { position:relative;display:flex;align-items:center;flex:0 1 220px;width:220px;min-width:112px;max-width:220px;height:36px;border:1px solid transparent;border-bottom-color:transparent;border-radius:12px 12px 0 0;background:transparent;color:inherit; }
      :host([data-vaulted-redesign="active"]) .vrd-tab[aria-selected="true"] { background:color-mix(in srgb,var(--bg-2-base,#29313a) 78%,transparent);border-color:color-mix(in srgb,var(--bright-text,#fff) 11%,transparent);border-bottom-color:transparent; }
      :host([data-vaulted-redesign="active"]) .vrd-tab-main { display:flex;align-items:center;gap:9px;flex:1;min-width:0;width:100%;height:100%;padding:0 10px;border:0;border-radius:12px 0 0 0;background:transparent;color:inherit;text-align:left;cursor:pointer;font:inherit; }
      :host([data-vaulted-redesign="active"]) .vrd-tab,:host([data-vaulted-redesign="active"]) .vrd-tab-main,:host([data-vaulted-redesign="active"]) .vrd-tab-close { transition:none!important;animation:none!important;transform:none!important; }
      :host([data-vaulted-redesign="active"]) .vrd-tab:hover,:host([data-vaulted-redesign="active"]) .vrd-tab-main:hover { transform:none!important;box-shadow:none!important; }
      :host([data-vaulted-redesign="active"]) .vrd-tab-label { display:block;min-width:0;overflow:hidden;color:inherit;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:550; }
      :host([data-vaulted-redesign="active"]) .vrd-tab-main img,:host([data-vaulted-redesign="active"]) .vrd-tab-main svg,:host([data-vaulted-redesign="active"]) .vrd-tab-main .vaulted-sidebar-tab-favicon { width:14px;height:14px;flex:none;object-fit:contain; }
      :host([data-vaulted-redesign="active"]) .vrd-tab-close { display:grid;place-items:center;flex:0 0 26px;width:26px;height:26px;margin-right:5px;padding:0;border:0;border-radius:7px;background:transparent;color:color-mix(in srgb,var(--bright-text,#fff) 65%,transparent);font:500 15px/1 system-ui,sans-serif;cursor:pointer; }
      :host([data-vaulted-redesign="active"]) .vrd-tab-close:hover { background:color-mix(in srgb,var(--bright-text,#fff) 10%,transparent);color:var(--bright-text,#fff); }
      :host([data-vaulted-redesign="active"]) .vrd-button,:host([data-vaulted-redesign="active"]) .vrd-new-tab { display:inline-flex;align-items:center;justify-content:center;gap:8px;flex:none;height:32px;padding:0 11px;border:1px solid transparent;border-radius:10px;background:transparent;color:inherit;cursor:pointer; }
      :host([data-vaulted-redesign="active"]) .vrd-new-tab { width:30px;height:30px;padding:0;border-radius:8px;background:transparent;color:color-mix(in srgb,var(--bright-text,#fff) 75%,transparent);font-size:19px;font-weight:400;line-height:1; }
      :host([data-vaulted-redesign="active"]) .vrd-button:hover,:host([data-vaulted-redesign="active"]) .vrd-new-tab:hover { filter:brightness(1.08); }
      :host([data-vaulted-redesign="active"]) .vrd-new-tab:hover { background:color-mix(in srgb,var(--bright-text,#fff) 10%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-button svg,:host([data-vaulted-redesign="active"]) .vrd-tab svg { width:16px;height:16px;flex:none; }
      :host([data-vaulted-redesign="active"]) .vrd-address { display:flex;align-items:center;flex:1;min-width:80px;height:36px;padding:0 13px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 15%,transparent);border-radius:12px;background:color-mix(in srgb,var(--bg-2-base,#29313a) 62%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-address-lock { display:grid;place-items:center;flex:none;margin-right:9px;color:color-mix(in srgb,var(--bright-text,#fff) 55%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-address-lock svg { width:13px;height:13px; }
      :host([data-vaulted-redesign="active"]) .vrd-address input { width:100%;min-width:0;border:0;outline:0;background:transparent;color:inherit;font:inherit; }
      :host([data-vaulted-redesign="active"]) .vrd-address:focus-within { border-color:var(--accent,#67c9c1); }
      :host([data-vaulted-redesign="active"]) .vrd-page-space { pointer-events:none; }
      :host([data-vaulted-redesign="active"]) .vrd-bottom { grid-row:4;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px;min-width:0;padding:0 14px;background:color-mix(in srgb,var(--bg-1-base,#10141b) 82%,transparent);border-top:1px solid color-mix(in srgb,var(--bright-text,#fff) 10%,transparent);backdrop-filter:blur(18px) saturate(1.2);-webkit-backdrop-filter:blur(18px) saturate(1.2);pointer-events:auto; }
      :host([data-vaulted-redesign="active"]) .vrd-bottom-credit { grid-column:2;color:color-mix(in srgb,var(--bright-text,#fff) 58%,transparent);font-size:11px;font-weight:550;text-align:center;white-space:nowrap; }
      :host([data-vaulted-redesign="active"]) .vrd-bottom-nav { grid-column:3;justify-self:end;display:flex;align-items:center;gap:4px;min-width:0;max-width:100%;height:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none; }
      :host([data-vaulted-redesign="active"]) .vrd-nav-button { display:flex;flex:0 0 54px;flex-direction:column;align-items:center;justify-content:center;gap:3px;height:100%;padding:2px 1px;border:0;border-radius:0;background:transparent;color:color-mix(in srgb,var(--bright-text,#fff) 68%,transparent);cursor:pointer;font:600 9px/1 Inter,ui-sans-serif,system-ui,sans-serif;white-space:nowrap; }
      :host([data-vaulted-redesign="active"]) .vrd-nav-button:hover { color:var(--bright-text,#fff);background:color-mix(in srgb,var(--bright-text,#fff) 7%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-nav-button svg,:host([data-vaulted-redesign="active"]) .vrd-nav-button img { width:15px;height:15px;flex:none;object-fit:contain; }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcuts { display:grid;grid-template-columns:repeat(6,64px);justify-content:center;gap:12px 16px;width:max-content;max-width:calc(100% - 24px);margin:16px auto 0;padding:0; }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut { display:flex;flex-direction:column;align-items:center;gap:7px;width:64px;padding:0;border:0;background:transparent;color:var(--bright-text,#f4f5f8);cursor:pointer;font:600 11px/1.2 Inter,ui-sans-serif,system-ui,sans-serif;text-align:center; }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon { display:grid;place-items:center;box-sizing:border-box;width:64px;height:64px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 12%,transparent);border-radius:15px;background:color-mix(in srgb,var(--bg-2-base,#182437) 86%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut:hover .vrd-home-shortcut-icon { border-color:color-mix(in srgb,var(--accent,#67c9c1) 48%,transparent);background:color-mix(in srgb,var(--bg-2-base,#182437) 96%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon img,:host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon svg { display:block;width:34px;height:34px;object-fit:contain; }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut-label { display:block;max-width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links { display:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-credit { display:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .vaulted-greeting-glass-host { display:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-greeting { color:#fff!important;background:none!important;background-image:none!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 5px #0009!important; }
      @media(max-width:1000px){:host([data-vaulted-redesign="active"]) .vrd-home-shortcuts{grid-template-columns:repeat(6,56px);gap:10px 8px}:host([data-vaulted-redesign="active"]) .vrd-home-shortcut{width:56px}:host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon{width:56px;height:56px}}
      @media(max-width:700px){:host([data-vaulted-redesign="active"]) .vrd-bottom{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:2px;padding:0 4px}:host([data-vaulted-redesign="active"]) .vrd-bottom-nav{gap:0}:host([data-vaulted-redesign="active"]) .vrd-nav-button{flex-basis:42px;font-size:8px}:host([data-vaulted-redesign="active"]) .vrd-bottom-credit{font-size:9px}:host([data-vaulted-redesign="active"]) .vrd-home-shortcuts{grid-template-columns:repeat(4,56px);gap:10px 8px}}
      @media(max-width:600px){:host([data-vaulted-redesign="active"]) .glass-shell.vaulted-topnav-shell > .flex.flex-col.flex-1{inset:82px 0 50px!important}:host([data-vaulted-redesign="active"]) .vaulted-redesign{grid-template-rows:36px 46px minmax(0,1fr) 50px!important}:host([data-vaulted-redesign="active"]) .vrd-tabs{padding:0 6px}:host([data-vaulted-redesign="active"]) .vrd-toolbar{gap:3px;padding:0 5px}:host([data-vaulted-redesign="active"]) .vrd-button{width:30px;padding:0}}
    `;
    root.append(style);

    const layer = document.createElement("div");
    layer.className = "vaulted-redesign";
    layer.setAttribute("aria-label", "Vaulted browser");
    const tabBar = document.createElement("div");
    tabBar.className = "vrd-tabs";
    const tabList = document.createElement("div");
    tabList.className = "vrd-tablist";
    tabList.setAttribute("role", "tablist");
    tabList.setAttribute("aria-label", "Browser tabs");
    tabBar.append(tabList);
    const newTab = document.createElement("button");
    newTab.type = "button";
    newTab.className = "vrd-new-tab";
    newTab.textContent = "+";
    newTab.title = "New tab";
    newTab.setAttribute("aria-label", "New tab");
    newTab.addEventListener("click", () => sourceNewTab?.click());
    tabBar.append(newTab);

    const toolbar = document.createElement("div");
    toolbar.className = "vrd-toolbar";
    const forwarders = [
      ["Back", "Back"], ["Forward", "Forward"], ["Reload", "Reload"],
    ];
    for (const [ariaLabel, title] of forwarders) {
      const original = sourceToolbar.querySelector(`[aria-label="${ariaLabel}"]`);
      if (original) toolbar.append(makeButton(original, title, "vrd-button"));
    }
    const address = document.createElement("label");
    address.className = "vrd-address";
    const addressLock = document.createElement("span");
    addressLock.className = "vrd-address-lock";
    addressLock.setAttribute("aria-hidden", "true");
    addressLock.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>';
    const addressInput = document.createElement("input");
    addressInput.type = "text";
    addressInput.autocomplete = "off";
    addressInput.spellcheck = false;
    addressInput.setAttribute("aria-label", "Search or enter URL");
    addressInput.placeholder = "Search or enter URL";
    addressInput.value = sourceInput?.value || "";
    address.append(addressLock, addressInput);
    toolbar.append(address);
    for (const ariaLabel of ["Bookmark this page", "Open in a new window", "Fullscreen"]) {
      const original = sourceToolbar.querySelector(`[aria-label="${ariaLabel}"]`);
      if (original) toolbar.append(makeButton(original, ariaLabel, "vrd-button"));
    }
    const splitControl = sourceToolbar.querySelector('[aria-label="Split view"]');
    if (splitControl) toolbar.append(makeButton(splitControl, "Split view", "vrd-button"));
    const bottomBar = document.createElement("div");
    bottomBar.className = "vrd-bottom";
    const emptyLeft = document.createElement("div");
    emptyLeft.setAttribute("aria-hidden", "true");
    const credit = document.createElement("span");
    credit.className = "vrd-bottom-credit";
    credit.textContent = "Site made by Xander Cruz <3";
    const bottomNav = document.createElement("nav");
    bottomNav.className = "vrd-bottom-nav";
    bottomNav.setAttribute("aria-label", "Vaulted features");
    const featureButtons = [...sourceNav.querySelectorAll(".vaulted-nav-item > button")];
    for (const original of featureButtons) {
      const label = (original.querySelector("span")?.textContent || original.getAttribute("aria-label") || original.title).trim();
      if (!label) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "vrd-nav-button";
      button.title = label;
      button.setAttribute("aria-label", label);
      const icon = original.querySelector("svg,img");
      if (icon) button.append(icon.cloneNode(true));
      const text = document.createElement("span");
      text.textContent = label;
      button.append(text);
      button.addEventListener("click", () => original.click());
      bottomNav.append(button);
    }
    bottomBar.append(emptyLeft, credit, bottomNav);
    layer.append(tabBar, toolbar, bottomBar);
    root.append(layer);

    function makeButton(original, label, className) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = className;
      button.title = label;
      button.setAttribute("aria-label", label);
      const icon = original.querySelector("svg,img");
      if (icon) button.append(icon.cloneNode(true)); else button.textContent = label;
      button.addEventListener("click", () => original.click());
      return button;
    }

    function ensureHomeShortcuts() {
      const home = pageColumn.querySelector(".home-page");
      const search = home?.querySelector(".home-search");
      // The grid is inserted beside .home-search inside .home-hero, not as a
      // direct child of .home-page. Check the whole home subtree to keep the
      // mutation observer from reinserting it indefinitely.
      if (!home || !search || home.querySelector(".vrd-home-shortcuts")) return;
      const shortcuts = document.createElement("div");
      shortcuts.className = "vrd-home-shortcuts";
      shortcuts.setAttribute("aria-label", "Favorite sites and apps");
      const entries = [
        { label: "YouTube", url: "https://www.youtube.com", icon: "./assets/app-icons/youtube.svg" },
        { label: "TikTok", url: "https://www.tiktok.com", icon: "./assets/app-icons/tiktok-color.svg" },
        { label: "GeForce Now", url: "https://play.geforcenow.com", icon: "./assets/app-icons/geforcenow.png" },
        { label: "Roblox [opmBlox]", url: "https://nowgg.fun/apps/a/19900/b.html", icon: "./assets/media/games/truffled/roblox-a40f9aa8.webp" },
        { label: "Roblox [BACKUP]", url: "https://websitesball.com/", icon: "./assets/media/games/roblox.webp" },
        { label: "Geometry Dash", url: "https://truffled.lol/games/geo/index.html", icon: "./assets/media/games/truffled/gd-f8e1c4d3.webp" },
        { label: "Kick", url: "https://kick.com", mark: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="8" fill="#101311"/><path d="M11 10h8v7l6-7h7l-8 10 8 10h-7l-6-7v7h-8z" fill="#53fc18"/></svg>' },
        { label: "Twitch", url: "https://www.twitch.tv", mark: '<svg viewBox="0 0 40 40" aria-hidden="true" fill="#9146ff"><path d="M8 5h29v21l-8 8h-7l-5 5h-6v-5H5V10zm4 4v21h7v5l5-5h5l4-4V9zm7 5h3v8h-3zm8 0h3v8h-3z"/></svg>' },
        { label: "Snapchat", url: "https://www.snapchat.com", icon: "./assets/app-icons/snapchat.svg" },
        { label: "Instagram", url: "https://www.instagram.com", mark: '<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="vrd-ig-home" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#ffb000"/><stop offset=".5" stop-color="#ff315e"/><stop offset="1" stop-color="#a32bff"/></linearGradient></defs><rect x="2" y="2" width="36" height="36" rx="9" fill="url(#vrd-ig-home)"/><rect x="9" y="9" width="22" height="22" rx="7" fill="none" stroke="white" stroke-width="2.5"/><circle cx="20" cy="20" r="5" fill="none" stroke="white" stroke-width="2.5"/><circle cx="28" cy="12" r="1.8" fill="white"/></svg>' },
        { label: "Discord", url: "https://discord.com/app", icon: "./assets/app-icons/discord.svg" },
        { label: "Music", url: "https://open.spotify.com", icon: "./assets/app-icons/spotify.svg" },
      ];
      for (const entry of entries) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "vrd-home-shortcut";
        button.title = entry.label;
        button.setAttribute("aria-label", entry.label);
        const iconBox = document.createElement("span");
        iconBox.className = "vrd-home-shortcut-icon";
        if (entry.icon) {
          const icon = document.createElement("img");
          icon.src = entry.icon;
          icon.alt = "";
          iconBox.append(icon);
        } else iconBox.innerHTML = entry.mark;
        const label = document.createElement("span");
        label.className = "vrd-home-shortcut-label";
        label.textContent = entry.label;
        button.append(iconBox, label);
        button.addEventListener("click", () => {
          const original = [...sourceNav.querySelectorAll(".vaulted-side-shortcuts > button")]
            .find((item) => item.getAttribute("aria-label") === `Open ${entry.label}`);
          if (original) original.click();
          else { addressInput.value = entry.url; submitAddress(); }
        });
        shortcuts.append(button);
      }
      search.insertAdjacentElement("afterend", shortcuts);
    }

    function syncTabs() {
      const liveTabs = [...sourceTabs.querySelectorAll(":scope > .vaulted-sidebar-tab")];
      const visibleTabs = liveTabs;
      const signature = visibleTabs.map((tab) => `${tab.dataset.tabId}:${tab.querySelector(".vaulted-sidebar-tab-title")?.textContent}:${tab.getAttribute("aria-selected")}`).join("|");
      if (tabList.dataset.signature === signature) return;
      tabList.dataset.signature = signature;
      tabList.replaceChildren();
      for (const tab of visibleTabs) {
        const sourceMain = tab.querySelector(":scope > button:first-child");
        const sourceClose = tab.querySelector(":scope > .vaulted-sidebar-tab-close");
        const sourceTitle = tab.querySelector(".vaulted-sidebar-tab-title")?.textContent?.trim() || "Tab";
        const sourceIcon = sourceMain?.querySelector("svg,img");
        const isBuiltInHome = sourceTitle === "Home" && Boolean(sourceIcon?.tagName.toLowerCase() === "svg");
        const title = isBuiltInHome ? "New Tab" : sourceTitle;
        const item = document.createElement("div");
        item.className = "vrd-tab";
        item.setAttribute("aria-selected", tab.getAttribute("aria-selected") === "true" ? "true" : "false");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "vrd-tab-main";
        button.setAttribute("role", "tab");
        button.setAttribute("aria-selected", tab.getAttribute("aria-selected") === "true" ? "true" : "false");
        button.setAttribute("aria-label", title);
        button.title = title;
        button.addEventListener("click", () => sourceMain?.click());
        const icon = sourceMain?.querySelector("svg,img,.vaulted-sidebar-tab-favicon");
        if (icon) button.append(icon.cloneNode(true));
        const text = document.createElement("span");
        text.className = "vrd-tab-label";
        text.textContent = title;
        button.append(text);
        item.append(button);
        const close = document.createElement("button");
        close.type = "button";
        close.className = "vrd-tab-close";
        close.textContent = "×";
        close.setAttribute("aria-label", `Close ${title}`);
        close.title = `Close ${title}`;
        close.addEventListener("click", (event) => { event.stopPropagation(); sourceClose?.click(); });
        item.append(close);
        tabList.append(item);
      }
    }

    const submitAddress = () => {
      if (!sourceInput) return;
      const value = addressInput.value.trim();
      if (!value) return;
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
      setter?.call(sourceInput, value);
      sourceInput.dispatchEvent(new Event("input", { bubbles: true }));
      sourceInput.dispatchEvent(new Event("change", { bubbles: true }));
      sourceInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true }));
      addressInput.blur();
    };
    addressInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") { event.preventDefault(); submitAddress(); }
      if (event.key === "Escape") addressInput.value = sourceInput?.value || "";
    });
    addressInput.addEventListener("focus", () => { addressInput.value = sourceInput?.value || ""; });

    const applyLayout = () => {
      setImportant(root.host, "position", "fixed");
      setImportant(root.host, "inset", "0");
      setImportant(root.host, "width", "100vw");
      setImportant(root.host, "height", "100dvh");
      setImportant(root.host, "margin", "0");
      setImportant(root.host, "padding", "0");
      setImportant(app, "position", "fixed");
      setImportant(app, "inset", "0");
      setImportant(app, "display", "block");
      setImportant(app, "width", "100vw");
      setImportant(app, "height", "100dvh");
      setImportant(app, "overflow", "hidden");
      setImportant(sourceNav, "display", "none");
      setImportant(sourceToolbar, "display", "none");
      setImportant(app.querySelector(":scope > .vaulted-sidebar-collapse"), "display", "none");
      setImportant(pageColumn, "position", "absolute");
      setImportant(pageColumn, "inset", innerWidth <= 600 ? "82px 0 50px" : "90px 0 56px");
      setImportant(pageColumn, "display", "flex");
      setImportant(pageColumn, "flex-direction", "column");
      setImportant(pageColumn, "width", "100%");
      setImportant(pageColumn, "height", "auto");
      setImportant(pageColumn, "min-height", "0");
      setImportant(pageColumn, "overflow", "hidden");
      const currentPageInset = pageColumn.querySelector(":scope > .vaulted-page-inset");
      const currentPageContent = currentPageInset?.querySelector(":scope > .relative.flex.min-h-0.flex-1");
      const currentPageSurface = currentPageContent?.querySelector(":scope > .vaulted-page-surface")
        || pageColumn.querySelector(".vaulted-page-surface");
      const currentHome = pageColumn.querySelector(".home-page");
      setImportant(currentPageInset, "position", "relative");
      setImportant(currentPageInset, "inset", "auto");
      setImportant(currentPageInset, "display", "flex");
      setImportant(currentPageInset, "flex", "1 1 0%");
      setImportant(currentPageInset, "width", "100%");
      setImportant(currentPageInset, "height", "auto");
      setImportant(currentPageInset, "min-height", "0");
      setImportant(currentPageInset, "overflow", "hidden");
      for (const element of [currentPageContent, currentPageSurface]) {
        setImportant(element, "position", "relative");
        setImportant(element, "inset", "auto");
        setImportant(element, "display", "flex");
        setImportant(element, "flex", "1 1 0%");
        setImportant(element, "width", "100%");
        setImportant(element, "height", "100%");
        setImportant(element, "min-height", "0");
        setImportant(element, "overflow", "hidden");
      }
      setImportant(currentHome, "position", "relative");
      setImportant(currentHome, "inset", "auto");
      setImportant(currentHome, "width", "100%");
      setImportant(currentHome, "height", "100%");
      setImportant(currentHome, "min-height", "0");
      setImportant(currentHome, "overflow", "hidden");
      ensureHomeShortcuts();
      syncTabs();
    };

    root.host.dataset.vaultedRedesign = "active";
    applyLayout();
    const observer = new MutationObserver(() => {
      applyLayout();
      syncTabs();
      if (root.activeElement !== addressInput) addressInput.value = sourceInput?.value || "";
    });
    observer.observe(app, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style", "aria-selected"] });
    window.addEventListener("resize", applyLayout, { passive: true });
  });
})();
