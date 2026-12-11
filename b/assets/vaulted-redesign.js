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
      :host([data-vaulted-redesign="active"]) .vaulted-redesign { position:fixed!important;inset:0!important;z-index:1000!important;display:grid!important;grid-template-rows:40px 50px minmax(0,1fr)!important;pointer-events:none!important;color:var(--bright-text,#f4f5f8);font:500 13px/1.2 Inter,ui-sans-serif,system-ui,sans-serif; }
      :host([data-vaulted-redesign="active"]) .vrd-tabs,:host([data-vaulted-redesign="active"]) .vrd-toolbar { display:flex;align-items:center;gap:8px;min-width:0;padding:0 12px;background:color-mix(in srgb,var(--bg-1-base,#10141b) 58%,transparent);backdrop-filter:blur(20px) saturate(1.2);-webkit-backdrop-filter:blur(20px) saturate(1.2);border-bottom:1px solid color-mix(in srgb,var(--bright-text,#fff) 9%,transparent);pointer-events:auto; }
      :host([data-vaulted-redesign="active"]) .vrd-tabs { gap:6px;padding-left:10px; }
      :host([data-vaulted-redesign="active"]) .vrd-tablist { display:flex;flex-flow:row nowrap;align-items:center;gap:8px;flex:1;min-width:0;height:100%;overflow-x:auto;overflow-y:hidden;white-space:nowrap;scrollbar-width:none; }
      :host([data-vaulted-redesign="active"]) .vrd-tab { position:relative;display:grid;place-items:center;flex:0 0 34px;width:34px;min-width:34px;height:34px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 13%,transparent);border-radius:50%;background:color-mix(in srgb,var(--bg-2-base,#29313a) 55%,transparent);color:inherit; }
      :host([data-vaulted-redesign="active"]) .vrd-tab[aria-selected="true"] { background:color-mix(in srgb,var(--accent,#67c9c1) 24%,var(--bg-2-base,#29313a));border-color:var(--accent,#67c9c1);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent,#67c9c1) 20%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-tab-main { display:grid;place-items:center;width:100%;height:100%;min-width:0;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;font:inherit; }
      :host([data-vaulted-redesign="active"]) .vrd-tab,:host([data-vaulted-redesign="active"]) .vrd-tab-main,:host([data-vaulted-redesign="active"]) .vrd-tab-close { transition:none!important;animation:none!important;transform:none!important; }
      :host([data-vaulted-redesign="active"]) .vrd-tab:hover,:host([data-vaulted-redesign="active"]) .vrd-tab-main:hover { transform:none!important;box-shadow:none!important; }
      :host([data-vaulted-redesign="active"]) .vrd-tab-label { position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap; }
      :host([data-vaulted-redesign="active"]) .vrd-tab-main img,:host([data-vaulted-redesign="active"]) .vrd-tab-main .vaulted-sidebar-tab-favicon { width:16px;height:16px;flex:none;object-fit:contain; }
      :host([data-vaulted-redesign="active"]) .vrd-tab-close { position:absolute;top:-3px;right:-3px;display:none;place-items:center;width:14px;height:14px;padding:0;border:1px solid var(--bg-1-base,#10141b);border-radius:50%;background:var(--bg-2-base,#29313a);color:inherit;font:700 11px/1 system-ui,sans-serif;cursor:pointer; }
      :host([data-vaulted-redesign="active"]) .vrd-tab:hover .vrd-tab-close,:host([data-vaulted-redesign="active"]) .vrd-tab:focus-within .vrd-tab-close { display:grid; }
      :host([data-vaulted-redesign="active"]) .vrd-button,:host([data-vaulted-redesign="active"]) .vrd-new-tab { display:inline-flex;align-items:center;justify-content:center;gap:8px;flex:none;height:32px;padding:0 11px;border:1px solid transparent;border-radius:10px;background:transparent;color:inherit;cursor:pointer; }
      :host([data-vaulted-redesign="active"]) .vrd-new-tab { height:28px;border-radius:999px;background:var(--accent,#67c9c1);color:var(--bg-1-base,#10141b);font-weight:700; }
      :host([data-vaulted-redesign="active"]) .vrd-button:hover,:host([data-vaulted-redesign="active"]) .vrd-new-tab:hover { filter:brightness(1.08); }
      :host([data-vaulted-redesign="active"]) .vrd-button svg,:host([data-vaulted-redesign="active"]) .vrd-tab svg { width:16px;height:16px;flex:none; }
      :host([data-vaulted-redesign="active"]) .vrd-address { display:flex;align-items:center;flex:1;min-width:80px;height:36px;padding:0 13px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 15%,transparent);border-radius:12px;background:color-mix(in srgb,var(--bg-2-base,#29313a) 62%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-address input { width:100%;min-width:0;border:0;outline:0;background:transparent;color:inherit;font:inherit; }
      :host([data-vaulted-redesign="active"]) .vrd-address:focus-within { border-color:var(--accent,#67c9c1); }
      :host([data-vaulted-redesign="active"]) .vrd-page-space { pointer-events:none; }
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
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile svg,:host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile img { width:15px!important;height:15px!important;flex:none!important;object-fit:contain!important;color:var(--shortcut-icon)!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile>span { position:static!important;top:auto!important;left:auto!important;display:inline!important;width:auto!important;max-width:none!important;overflow:visible!important;color:inherit!important;font-size:11px!important;font-weight:650!important;line-height:1!important;text-align:center!important;white-space:nowrap!important;transform:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .vaulted-logo-glass-host,:host([data-vaulted-redesign="active"]) .home-page .vaulted-greeting-glass-host { display:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-title-text { color:#fff!important;background:none!important;background-image:none!important;-webkit-text-fill-color:#fff!important;text-shadow:0 2px 10px #0009!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-greeting { color:#fff!important;background:none!important;background-image:none!important;-webkit-text-fill-color:#fff!important;text-shadow:0 1px 5px #0009!important; }
      @media(max-width:600px){:host([data-vaulted-redesign="active"]) .home-page .home-feature-links{justify-content:start!important;gap:6px!important}:host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile{height:29px!important;min-height:29px!important;padding:0 10px!important;font-size:10px!important}:host([data-vaulted-redesign="active"]) .home-page .home-feature-links>.vaulted-home-feature-tile[data-vaulted-feature="settings"]{right:12px!important;bottom:12px!important}}
      @media(max-width:600px){:host([data-vaulted-redesign="active"]) .glass-shell.vaulted-topnav-shell > .flex.flex-col.flex-1{inset:82px 0 0!important}:host([data-vaulted-redesign="active"]) .vaulted-redesign{grid-template-rows:36px 46px minmax(0,1fr)!important}:host([data-vaulted-redesign="active"]) .vrd-tabs{padding:0 6px}:host([data-vaulted-redesign="active"]) .vrd-toolbar{gap:3px;padding:0 5px}:host([data-vaulted-redesign="active"]) .vrd-button{width:30px;padding:0}}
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
    newTab.textContent = "+ New tab";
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
    const homeControl = sourceToolbar.querySelector(".vaulted-toolbar-home");
    if (homeControl) toolbar.append(makeButton(homeControl, "Home", "vrd-button"));
    const address = document.createElement("label");
    address.className = "vrd-address";
    const addressInput = document.createElement("input");
    addressInput.type = "text";
    addressInput.autocomplete = "off";
    addressInput.spellcheck = false;
    addressInput.setAttribute("aria-label", "Search or enter URL");
    addressInput.placeholder = "Search or enter URL";
    addressInput.value = sourceInput?.value || "";
    address.append(addressInput);
    toolbar.append(address);
    for (const ariaLabel of ["Bookmark this page", "Open in a new window", "Fullscreen"]) {
      const original = sourceToolbar.querySelector(`[aria-label="${ariaLabel}"]`);
      if (original) toolbar.append(makeButton(original, ariaLabel, "vrd-button"));
    }
    const splitControl = sourceToolbar.querySelector('[aria-label="Split view"]');
    if (splitControl) toolbar.append(makeButton(splitControl, "Split view", "vrd-button"));
    layer.append(tabBar, toolbar);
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
      const visibleTabs = liveTabs.filter((tab) => {
        const title = tab.querySelector(".vaulted-sidebar-tab-title")?.textContent?.trim();
        const mainButton = tab.querySelector(":scope > button:first-child");
        const isBuiltInHome = title === "Home" && Boolean(mainButton?.querySelector("svg")) && !mainButton?.querySelector("img");
        return !isBuiltInHome;
      });
      const signature = visibleTabs.map((tab) => `${tab.dataset.tabId}:${tab.querySelector(".vaulted-sidebar-tab-title")?.textContent}:${tab.getAttribute("aria-selected")}`).join("|");
      if (tabList.dataset.signature === signature) return;
      tabList.dataset.signature = signature;
      tabList.replaceChildren();
      for (const tab of visibleTabs) {
        const sourceMain = tab.querySelector(":scope > button:first-child");
        const sourceClose = tab.querySelector(":scope > .vaulted-sidebar-tab-close");
        const title = tab.querySelector(".vaulted-sidebar-tab-title")?.textContent?.trim() || "Tab";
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
      setImportant(pageColumn, "inset", innerWidth <= 600 ? "82px 0 0" : "90px 0 0");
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
      const logoText = currentHome?.querySelector(".home-title-text");
      const logoCanvas = currentHome?.querySelector(".vaulted-logo-glass-host");
      setImportant(logoCanvas, "display", "none");
      setImportant(logoCanvas, "visibility", "hidden");
      setImportant(logoCanvas, "opacity", "0");
      setImportant(logoText, "display", "inline-block");
      setImportant(logoText, "visibility", "visible");
      setImportant(logoText, "opacity", "1");
      setImportant(logoText, "color", "#fff");
      setImportant(logoText, "-webkit-text-fill-color", "#fff");
      setImportant(logoText, "-webkit-text-stroke", "0 transparent");
      setImportant(logoText, "background", "none");
      setImportant(logoText, "background-image", "none");
      setImportant(logoText, "background-clip", "border-box");
      setImportant(logoText, "-webkit-background-clip", "border-box");
      setImportant(logoText, "filter", "none");
      setImportant(logoText, "mix-blend-mode", "normal");
      setImportant(logoText, "text-shadow", "0 2px 10px #0009");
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
