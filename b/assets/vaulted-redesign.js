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
      :host([data-vaulted-redesign="active"]) .vrd-quick-access { display:flex;align-items:center;gap:10px;min-width:0;overflow:hidden; }
      :host([data-vaulted-redesign="active"]) .vrd-quick-label { flex:none;color:color-mix(in srgb,var(--bright-text,#fff) 72%,transparent);font-size:10px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap; }
      :host([data-vaulted-redesign="active"]) .vrd-quick-list { display:flex;align-items:center;gap:5px;min-width:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none; }
      :host([data-vaulted-redesign="active"]) .vrd-quick-button { display:grid;place-items:center;flex:none;width:32px;height:32px;padding:0;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 10%,transparent);border-radius:9px;background:color-mix(in srgb,var(--bright-text,#fff) 6%,transparent);cursor:pointer; }
      :host([data-vaulted-redesign="active"]) .vrd-quick-button:hover { background:color-mix(in srgb,var(--bright-text,#fff) 13%,transparent);border-color:color-mix(in srgb,var(--bright-text,#fff) 22%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-quick-button img,:host([data-vaulted-redesign="active"]) .vrd-quick-button svg { display:block;width:19px;height:19px;object-fit:contain; }
      :host([data-vaulted-redesign="active"]) .vrd-bottom-credit { grid-column:2;color:color-mix(in srgb,var(--bright-text,#fff) 58%,transparent);font-size:11px;font-weight:550;text-align:center;white-space:nowrap; }
      :host([data-vaulted-redesign="active"]) .vrd-settings { grid-column:3;justify-self:end;display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 12px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 10%,transparent);border-radius:999px;background:color-mix(in srgb,var(--bg-2-base,#29313a) 65%,transparent);color:var(--bright-text,#fff);cursor:pointer;font:600 11px/1 Inter,ui-sans-serif,system-ui,sans-serif; }
      :host([data-vaulted-redesign="active"]) .vrd-settings:hover { background:color-mix(in srgb,var(--bg-2-base,#29313a) 88%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-settings svg { width:15px;height:15px;flex:none; }
      :host([data-vaulted-redesign="active"]) .home-page .home-credit { display:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links { display:flex!important;flex-flow:row nowrap!important;align-items:center!important;justify-content:center!important;gap:7px!important;width:max-content!important;max-width:calc(100% - 24px)!important;margin:20px auto 0!important;padding:4px 2px!important;overflow-x:auto!important;overflow-y:hidden!important;scrollbar-width:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>button:not(.vaulted-home-feature-tile) { display:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile { --shortcut-icon:#82d6ca;position:relative!important;display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;justify-content:center!important;gap:7px!important;box-sizing:border-box!important;width:max-content!important;min-width:0!important;height:30px!important;min-height:30px!important;margin:0!important;padding:0 13px!important;overflow:hidden!important;border:1px solid color-mix(in srgb,var(--bright-text) 9%,transparent)!important;border-radius:999px!important;background:rgba(10,11,15,.78)!important;color:var(--bright-text)!important;box-shadow:none!important;text-align:center!important;white-space:nowrap!important;transition:none!important;transform:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile:hover { border-color:color-mix(in srgb,var(--accent) 40%,transparent)!important;background:rgba(10,11,15,.9)!important;box-shadow:none!important;transform:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="games"] { --shortcut-icon:#ffb45e; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="apps"] { --shortcut-icon:#70b9ff; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature^="solar"] { --shortcut-icon:#f4d46a; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="extensions"] { --shortcut-icon:#c49cff; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="changelog"] { --shortcut-icon:#ff929b; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="profile"] { --shortcut-icon:#70d5b4; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="settings"] { --shortcut-icon:#88b9ff;position:fixed!important;right:22px!important;bottom:20px!important;z-index:120!important;display:flex!important;flex-direction:row!important;gap:8px!important;height:36px!important;min-height:36px!important;padding:0 13px!important;border-radius:999px!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="settings"] { display:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile svg,:host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile img { width:15px!important;height:15px!important;flex:none!important;object-fit:contain!important;color:var(--shortcut-icon)!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile>span { position:static!important;top:auto!important;left:auto!important;display:inline!important;width:auto!important;max-width:none!important;overflow:visible!important;color:inherit!important;font-size:11px!important;font-weight:650!important;line-height:1!important;text-align:center!important;white-space:nowrap!important;transform:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .vaulted-greeting-glass-host { display:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-greeting { color:#fff!important;background:none!important;background-image:none!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 5px #0009!important; }
      @media(max-width:600px){:host([data-vaulted-redesign="active"]) .home-page .home-feature-links{justify-content:start!important;gap:6px!important}:host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile{height:29px!important;min-height:29px!important;padding:0 10px!important;font-size:10px!important}:host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="settings"]{right:12px!important;bottom:12px!important}}
      @media(max-width:700px){:host([data-vaulted-redesign="active"]) .vrd-bottom{grid-template-columns:minmax(0,1fr) auto minmax(0,auto);gap:5px;padding:0 6px}:host([data-vaulted-redesign="active"]) .vrd-quick-access{gap:6px}:host([data-vaulted-redesign="active"]) .vrd-quick-label{font-size:8px;letter-spacing:.05em}:host([data-vaulted-redesign="active"]) .vrd-quick-list{gap:3px}:host([data-vaulted-redesign="active"]) .vrd-quick-button{width:28px;height:28px;border-radius:8px}:host([data-vaulted-redesign="active"]) .vrd-quick-button img,:host([data-vaulted-redesign="active"]) .vrd-quick-button svg{width:17px;height:17px}:host([data-vaulted-redesign="active"]) .vrd-bottom-credit{font-size:9px}:host([data-vaulted-redesign="active"]) .vrd-settings{height:30px;padding:0 8px;font-size:10px}}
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
    const quickAccess = document.createElement("div");
    quickAccess.className = "vrd-quick-access";
    const quickLabel = document.createElement("span");
    quickLabel.className = "vrd-quick-label";
    quickLabel.textContent = "Quick access";
    const quickList = document.createElement("div");
    quickList.className = "vrd-quick-list";
    const quickApps = [
      { label: "YouTube", url: "https://www.youtube.com", icon: "./assets/app-icons/youtube.svg" },
      { label: "TikTok", url: "https://www.tiktok.com", icon: "./assets/app-icons/tiktok-color.svg" },
      { label: "GeForce Now", url: "https://play.geforcenow.com", icon: "./assets/app-icons/geforcenow.png" },
      { label: "Kick", url: "https://kick.com", mark: '<span style="font:900 17px/1 system-ui,sans-serif;color:#53fc18">K</span>' },
      { label: "Twitch", url: "https://www.twitch.tv", mark: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="#9146ff"><path d="M4 3h18v13l-5 5h-4l-3 3H7v-3H3V6zm2 2v14h4v3l3-3h4l3-3V5zm5 3h2v6h-2zm5 0h2v6h-2z"/></svg>' },
      { label: "Snapchat", url: "https://www.snapchat.com", icon: "./assets/app-icons/snapchat.svg" },
      { label: "Instagram", url: "https://www.instagram.com", mark: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="vrd-ig" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#ffb000"/><stop offset=".5" stop-color="#ff315e"/><stop offset="1" stop-color="#a32bff"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="6" fill="url(#vrd-ig)"/><rect x="6" y="6" width="12" height="12" rx="4" fill="none" stroke="white" stroke-width="1.8"/><circle cx="12" cy="12" r="3" fill="none" stroke="white" stroke-width="1.8"/><circle cx="17" cy="7" r="1.2" fill="white"/></svg>' },
      { label: "Discord", url: "https://discord.com/app", icon: "./assets/app-icons/discord.svg" },
    ];
    for (const appLink of quickApps) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "vrd-quick-button";
      button.title = appLink.label;
      button.setAttribute("aria-label", appLink.label);
      if (appLink.icon) {
        const icon = document.createElement("img");
        icon.src = appLink.icon;
        icon.alt = "";
        button.append(icon);
      } else button.innerHTML = appLink.mark;
      button.addEventListener("click", () => {
        const original = [...sourceNav.querySelectorAll(".vaulted-side-shortcuts > button")]
          .find((item) => item.getAttribute("aria-label") === `Open ${appLink.label}`);
        if (original) original.click();
        else { addressInput.value = appLink.url; submitAddress(); }
      });
      quickList.append(button);
    }
    quickAccess.append(quickLabel, quickList);
    const credit = document.createElement("span");
    credit.className = "vrd-bottom-credit";
    credit.textContent = "Site made by Xander Cruz <3";
    const settingsOriginal = [...sourceNav.querySelectorAll(".vaulted-nav-item > button")]
      .find((item) => (item.querySelector("span")?.textContent || item.getAttribute("aria-label") || item.title).trim().toLowerCase() === "settings");
    const settingsButton = document.createElement("button");
    settingsButton.type = "button";
    settingsButton.className = "vrd-settings";
    settingsButton.title = "Settings";
    settingsButton.setAttribute("aria-label", "Settings");
    const settingsIcon = settingsOriginal?.querySelector("svg,img");
    if (settingsIcon) settingsButton.append(settingsIcon.cloneNode(true));
    const settingsText = document.createElement("span");
    settingsText.textContent = "Settings";
    settingsButton.append(settingsText);
    settingsButton.addEventListener("click", () => settingsOriginal?.click());
    bottomBar.append(quickAccess, credit, settingsButton);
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
