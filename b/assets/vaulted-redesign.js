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

    let browserMode = false;
    const sourceNav = app.querySelector(":scope > .vaulted-topnav");
    const sourceNewTab = sourceTabs.querySelector(".vaulted-sidebar-heading button");
    const sourceInput = sourceToolbar.querySelector(".vaulted-urlbar input");
    const style = document.createElement("style");
    style.dataset.vaultedRedesign = "styles";
    style.textContent = `
       :host([data-vaulted-redesign="active"]) > .glass-shell.vaulted-topnav-shell { position:fixed!important;inset:0!important;display:block!important;width:100vw!important;height:100dvh!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;overflow:hidden!important;background:transparent!important; }
       :host([data-vaulted-redesign="active"]) > .glass-shell.vaulted-topnav-shell::before,:host([data-vaulted-redesign="active"]) > .glass-shell.vaulted-topnav-shell::after { content:none!important;display:none!important;background:none!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-shell-wallpaper,:host([data-vaulted-redesign="active"]) .vaulted-home-scene { display:none!important; }
      :host([data-vaulted-redesign="active"]) .particle-rays-background { position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:0!important;pointer-events:none!important; }
      :host([data-vaulted-redesign="active"]) .glass-shell.vaulted-topnav-shell,:host([data-vaulted-redesign="active"]) .vaulted-page-inset,:host([data-vaulted-redesign="active"]) .vaulted-page-surface,:host([data-vaulted-redesign="active"]) .home-page { background:transparent!important; }
       :host([data-vaulted-redesign="active"]) .vaulted-page-frame { display:none!important; }
       :host([data-vaulted-redesign="active"]) .vaulted-page-frame > div { border-radius:0!important;box-shadow:none!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-home-scene { position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:0!important;pointer-events:none!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-topnav,:host([data-vaulted-redesign="active"]) .vaulted-browser-toolbar,:host([data-vaulted-redesign="active"]) .vaulted-sidebar-collapse { display:none!important; }
      :host([data-vaulted-redesign="active"]) .glass-shell.vaulted-topnav-shell > .flex.flex-col.flex-1 { position:absolute!important;inset:0 0 88px!important;z-index:1!important;display:flex!important;flex-direction:column!important;width:100%!important;height:auto!important;min-width:0!important;min-height:0!important;margin:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-inset { position:relative!important;inset:auto!important;display:flex!important;flex:1 1 0%!important;width:100%!important;height:auto!important;min-width:0!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-inset > .relative.flex.min-h-0.flex-1 { position:relative!important;inset:auto!important;display:flex!important;flex:1 1 0%!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-surface { position:relative!important;inset:auto!important;display:flex!important;flex:1 1 0%!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-inset .home-page { position:relative!important;inset:auto!important;width:100%!important;height:100%!important;min-height:0!important;overflow:hidden!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-redesign { position:fixed!important;inset:0!important;z-index:1000!important;display:block!important;pointer-events:none!important;color:var(--bright-text,#f4f5f8);font:500 13px/1.2 Inter,ui-sans-serif,system-ui,sans-serif; }
      :host([data-vaulted-redesign="active"]) .vrd-tabs,:host([data-vaulted-redesign="active"]) .vrd-toolbar { display:flex;align-items:center;gap:8px;min-width:0;padding:0 12px;background:color-mix(in srgb,var(--bg-1-base,#10141b) 58%,transparent);backdrop-filter:blur(20px) saturate(1.2);-webkit-backdrop-filter:blur(20px) saturate(1.2);border-bottom:1px solid color-mix(in srgb,var(--bright-text,#fff) 9%,transparent);pointer-events:auto; }
      :host([data-vaulted-redesign="active"]) .vrd-tabs { position:absolute;left:0;right:0;top:0;bottom:auto;box-sizing:border-box;height:40px;justify-content:flex-start;gap:4px;padding:2px 10px;background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;border:0; }
      :host([data-vaulted-redesign="active"]) .vrd-toolbar { position:absolute;left:0;right:0;top:40px;bottom:auto;box-sizing:border-box;height:50px;gap:8px;border-top:1px solid color-mix(in srgb,var(--bright-text,#fff) 9%,transparent);border-bottom:0; }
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
      :host([data-vaulted-redesign="active"]) .vrd-address { display:flex;align-items:center;flex:1;min-width:80px;height:34px;padding:0 12px;border:1px solid color-mix(in srgb,#9db5e8 18%,transparent);border-radius:9px;background:color-mix(in srgb,#172239 88%,var(--bg-2-base,#29313a) 12%);box-shadow:inset 0 1px color-mix(in srgb,#fff 4%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-address-lock { display:grid;place-items:center;flex:none;margin-right:8px;color:color-mix(in srgb,var(--bright-text,#fff) 48%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-address-lock svg { width:12px;height:12px; }
      :host([data-vaulted-redesign="active"]) .vrd-address input { width:100%;min-width:0;border:0;outline:0;background:transparent;color:inherit;font:500 13px/1 Inter,ui-sans-serif,system-ui,sans-serif; }
      :host([data-vaulted-redesign="active"]) .vrd-address input::placeholder { color:color-mix(in srgb,var(--bright-text,#fff) 48%,transparent);opacity:1; }
      :host([data-vaulted-redesign="active"]) .vrd-address:focus-within { border-color:color-mix(in srgb,#9db5e8 45%,var(--accent,#67c9c1) 55%);background:color-mix(in srgb,#1b2942 92%,var(--bg-2-base,#29313a) 8%); }
      :host([data-vaulted-redesign="active"]) .vrd-page-space { pointer-events:none; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-frame { display:none!important; }
      :host([data-vaulted-redesign="active"]) .vaulted-page-surface { border-radius:0!important;clip-path:none!important;transform:none!important;backface-visibility:visible!important; }
       :host([data-vaulted-redesign="active"]) .vrd-site-nav { position:absolute;top:8px;left:50%;z-index:15;display:flex;flex-direction:column;gap:0;box-sizing:border-box;width:150px;height:38px;padding:6px 12px;overflow:hidden;transform:translateX(-50%);transform-origin:top center;scale:1;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 9%,transparent);border-radius:22px;background:color-mix(in srgb,var(--bg-1-base,#10141b) 88%,transparent);box-shadow:0 8px 24px #0004;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);pointer-events:auto;animation:vrd-nav-nudge 5.2s ease-in-out infinite;transition:width .52s cubic-bezier(.2,.8,.2,1),height .52s cubic-bezier(.2,.8,.2,1),gap .52s cubic-bezier(.2,.8,.2,1),padding .52s cubic-bezier(.2,.8,.2,1),border-radius .52s cubic-bezier(.2,.8,.2,1),box-shadow .52s cubic-bezier(.2,.8,.2,1),top .52s cubic-bezier(.2,.8,.2,1),scale .52s cubic-bezier(.2,.8,.2,1);will-change:width,height,scale; }
      @keyframes vrd-nav-nudge { 0%,76%,100% { scale:1; } 86% { scale:1.025; } 93% { scale:1.008; } }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered { top:2px;gap:5px;width:min(560px,calc(100vw - 24px));height:116px;padding:10px 14px 12px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 15%,transparent);border-radius:25px;background:color-mix(in srgb,var(--bg-1-base,#10141b) 72%,transparent);box-shadow:0 16px 40px #0005;backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);animation:none;scale:1; }
      :host([data-vaulted-redesign="active"]) .vrd-site-brand-row { display:flex;align-items:center;justify-content:space-between;flex:none;width:100%;min-height:24px;padding:0 3px 2px;border:0;background:transparent;color:inherit;cursor:pointer;text-align:left; }
      :host([data-vaulted-redesign="active"]) .vrd-site-brand { display:flex;align-items:center;gap:8px;min-width:0;color:var(--bright-text,#fff); }
      :host([data-vaulted-redesign="active"]) .vrd-brand-mark { display:grid;place-items:center;width:21px;height:21px;flex:none; }
      :host([data-vaulted-redesign="active"]) .vrd-brand-mark img { display:block;width:21px;height:21px;object-fit:contain; }
      :host([data-vaulted-redesign="active"]) .vrd-brand-divider { color:color-mix(in srgb,var(--bright-text,#fff) 28%,transparent);font-size:12px;line-height:1; }
      :host([data-vaulted-redesign="active"]) .vrd-brand-name { overflow:hidden;font:550 12px/1 Inter,ui-sans-serif,system-ui,sans-serif;letter-spacing:0;text-overflow:ellipsis;white-space:nowrap; }
      :host([data-vaulted-redesign="active"]) .vrd-brand-wordmark { display:none;overflow:hidden;font:700 14px/1 VaultedSans,ui-sans-serif,system-ui,sans-serif;letter-spacing:-.045em;text-overflow:ellipsis;white-space:nowrap; }
      :host([data-vaulted-redesign="active"]) .vrd-nav-badge { display:block;color:color-mix(in srgb,var(--bright-text,#fff) 78%,transparent);font:700 16px/1 Inter,ui-sans-serif,system-ui,sans-serif; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-brand-name,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-brand-name,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-brand-name { display:none; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-brand-wordmark,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-brand-wordmark,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-brand-wordmark { display:inline; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-nav-badge,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-nav-badge,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-nav-badge { display:none; }
      :host([data-vaulted-redesign="active"]) .vrd-site-clock { color:color-mix(in srgb,var(--bright-text,#fff) 64%,transparent);font:500 11px/1 Inter,ui-sans-serif,system-ui,sans-serif;text-transform:lowercase;white-space:nowrap;opacity:0;transition:opacity .22s ease; }
      :host([data-vaulted-redesign="active"]) .vrd-site-brand-row { position:relative; }
      :host([data-vaulted-redesign="active"]) .vrd-site-clock { position:absolute;right:3px; }
      :host([data-vaulted-redesign="active"]) .vrd-site-date { display:none;color:color-mix(in srgb,var(--bright-text,#fff) 64%,transparent);font:500 11px/1 Inter,ui-sans-serif,system-ui,sans-serif;text-transform:lowercase;white-space:nowrap; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-site-date,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-site-date,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-site-date { display:block;position:absolute;left:13px;top:7px; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-site-brand,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-site-brand,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-site-brand { position:absolute;left:50%;top:2px;transform:translateX(-50%);gap:7px; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-brand-mark,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-brand-mark,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-brand-mark,:host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-brand-mark img,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-brand-mark img,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-brand-mark img { width:19px;height:19px; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-brand-wordmark,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-brand-wordmark,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-brand-wordmark { font-size:15px; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-site-clock,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-site-clock,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-site-clock { right:13px;top:7px; }
      :host([data-vaulted-redesign="active"]) .vrd-nav-badge { position:absolute;right:3px; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-site-clock,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-site-clock,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-site-clock { opacity:1; }
      :host([data-vaulted-redesign="active"]) .vrd-site-links { display:flex;align-items:center;gap:2px;flex:none;width:100%;height:0;min-width:0;min-height:0;overflow:hidden;visibility:hidden;opacity:0;transform:translateY(-5px);pointer-events:none;scrollbar-width:none;transition:height .52s cubic-bezier(.2,.8,.2,1),opacity .42s ease,transform .52s cubic-bezier(.2,.8,.2,1),visibility 0s linear .42s; }
      :host([data-vaulted-redesign="active"]) .vrd-site-nav:hover .vrd-site-links,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded .vrd-site-links,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered .vrd-site-links { height:58px;min-height:58px;overflow-x:auto;overflow-y:hidden;visibility:visible;opacity:1;transform:translateY(0);pointer-events:auto;transition:height .52s cubic-bezier(.2,.8,.2,1),opacity .42s ease,transform .52s cubic-bezier(.2,.8,.2,1),visibility 0s; }
      :host([data-vaulted-redesign="active"]) .vrd-site-link { display:flex;flex:1 0 53px;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-width:49px;height:56px;padding:3px 5px;border:0;border-radius:13px;background:transparent;color:color-mix(in srgb,var(--bright-text,#fff) 62%,transparent);cursor:pointer;font:550 10px/1 Inter,ui-sans-serif,system-ui,sans-serif;text-align:center;white-space:nowrap;transition:background .38s cubic-bezier(.2,.8,.2,1),color .38s cubic-bezier(.2,.8,.2,1); }
      :host([data-vaulted-redesign="active"]) .vrd-site-link:hover,:host([data-vaulted-redesign="active"]) .vrd-site-link[aria-current="page"] { background:color-mix(in srgb,var(--bright-text,#fff) 8%,transparent);color:var(--bright-text,#fff); }
      :host([data-vaulted-redesign="active"]) .vrd-site-link svg,:host([data-vaulted-redesign="active"]) .vrd-site-link img { display:block;width:17px;height:17px;flex:none;object-fit:contain;transform-origin:center;transition:transform .38s cubic-bezier(.2,.8,.2,1),color .38s cubic-bezier(.2,.8,.2,1),filter .38s cubic-bezier(.2,.8,.2,1); }
      :host([data-vaulted-redesign="active"]) .vrd-site-link:is(:hover,:focus-visible,:active) svg,:host([data-vaulted-redesign="active"]) .vrd-site-link:is(:hover,:focus-visible,:active) img { transform:scale(1.18); }
      :host([data-vaulted-redesign="active"]) .vrd-site-link > span { color:color-mix(in srgb,var(--bright-text,#fff) 78%,transparent); }
      :host([data-vaulted-redesign="active"]) .vrd-site-link[data-vrd-nav="home"]:is(:hover,:focus-visible,:active) svg { color:#fb923c; }
      :host([data-vaulted-redesign="active"]) .vrd-site-link[data-vrd-nav="games"]:is(:hover,:focus-visible,:active) svg { color:#ef4444; }
      :host([data-vaulted-redesign="active"]) .vrd-site-link[data-vrd-nav="browser"]:is(:hover,:focus-visible,:active) svg { color:#22d3ee; }
      :host([data-vaulted-redesign="active"]) .vrd-site-link[data-vrd-nav="apps"]:is(:hover,:focus-visible,:active) svg { color:#a78bfa; }
      :host([data-vaulted-redesign="active"]) .vrd-site-link[data-vrd-nav="solar-ai"]:is(:hover,:focus-visible,:active) svg { color:#facc15; }
      :host([data-vaulted-redesign="active"]) .vrd-site-link[data-vrd-nav="extensions"]:is(:hover,:focus-visible,:active) svg { color:#34d399; }
      :host([data-vaulted-redesign="active"]) .vrd-site-link[data-vrd-nav="settings"]:is(:hover,:focus-visible,:active) svg { color:#60a5fa; }
      :host([data-vaulted-redesign="active"]) .vrd-site-link[data-vrd-nav="about"]:is(:hover,:focus-visible,:active) svg { color:#f472b6; }
      :host([data-vaulted-redesign="active"]) .vrd-site-divider { align-self:center;flex:0 0 1px;width:1px;height:30px;margin:0 3px;background:color-mix(in srgb,var(--bright-text,#fff) 26%,transparent); }
      @media(prefers-reduced-motion:reduce){:host([data-vaulted-redesign="active"]) .vrd-site-nav{animation:none!important}}
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcuts { display:grid;grid-template-columns:repeat(6,68px);justify-content:center;gap:13px 17px;width:max-content;max-width:calc(100% - 24px);margin:16px auto 0;padding:2px; }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut { display:flex;flex-direction:column;align-items:center;gap:7px;width:68px;padding:0;border:0;background:transparent;color:var(--bright-text,#f4f5f8);cursor:pointer;font:600 11px/1.2 Inter,ui-sans-serif,system-ui,sans-serif;text-align:center; }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon { display:grid;place-items:center;box-sizing:border-box;width:62px;height:62px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 14%,transparent);border-radius:16px;background:linear-gradient(145deg,color-mix(in srgb,var(--bg-2-base,#24334a) 84%,transparent),color-mix(in srgb,var(--bg-1-base,#10141b) 88%,transparent));box-shadow:inset 0 1px color-mix(in srgb,var(--bright-text,#fff) 8%,transparent),0 5px 14px #0003;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:border-color .16s ease,background .16s ease,box-shadow .16s ease; }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut:hover .vrd-home-shortcut-icon { border-color:color-mix(in srgb,var(--accent,#67c9c1) 48%,var(--bright-text,#fff) 10%);background:linear-gradient(145deg,color-mix(in srgb,var(--bg-2-base,#24334a) 96%,transparent),color-mix(in srgb,var(--bg-1-base,#10141b) 94%,transparent));box-shadow:inset 0 1px color-mix(in srgb,var(--bright-text,#fff) 12%,transparent),0 7px 18px #0004; }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon img,:host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon svg { display:block;width:34px;height:34px;object-fit:contain; }
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcut-label { display:block;max-width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
       :host([data-vaulted-redesign="active"]) .games-page.vault-games-library { box-sizing:border-box!important;width:min(calc(100% - 64px),100rem)!important;max-width:100rem!important;margin-inline:auto!important; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-backdrop { position:fixed;inset:0;z-index:1200;display:grid;place-items:center;padding:22px;background:#05091233;backdrop-filter:none;-webkit-backdrop-filter:none;pointer-events:auto;opacity:0;animation:vrd-settings-in .2s ease-out forwards; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-panel { display:flex;flex-direction:column;width:min(680px,calc(100vw - 32px));max-height:min(760px,calc(100dvh - 40px));overflow:hidden;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 14%,transparent);border-radius:22px;background:rgba(8,10,14,.12);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);color:var(--bright-text,#f4f5f8);box-shadow:0 28px 90px #0009;transform:translateY(12px) scale(.98);animation:vrd-settings-panel-in .34s cubic-bezier(.2,.8,.2,1) forwards; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-head { display:flex;align-items:center;justify-content:space-between;padding:19px 22px 14px;border-bottom:1px solid color-mix(in srgb,var(--bright-text,#fff) 10%,transparent); }
       :host([data-vaulted-redesign="active"]) .vrd-settings-title { margin:0;font-size:18px;font-weight:650; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-close { display:grid;place-items:center;width:32px;height:32px;border:0;border-radius:9px;background:transparent;color:inherit;font-size:22px;cursor:pointer; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-close:hover,:host([data-vaulted-redesign="active"]) .vrd-settings-tab:hover { background:color-mix(in srgb,var(--bright-text,#fff) 9%,transparent); }
       :host([data-vaulted-redesign="active"]) .vrd-settings-tabrow { display:flex;gap:8px;padding:12px 22px 0; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-tab { padding:9px 14px;border:0;border-radius:10px;background:transparent;color:color-mix(in srgb,var(--bright-text,#fff) 68%,transparent);font:550 12px/1 Inter,ui-sans-serif,system-ui,sans-serif;cursor:pointer; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-tab[aria-selected="true"] { background:color-mix(in srgb,var(--accent,#67c9c1) 20%,transparent);color:var(--bright-text,#fff); }
       :host([data-vaulted-redesign="active"]) .vrd-settings-content { overflow:auto;padding:20px 22px 24px; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-row { display:flex;align-items:center;justify-content:space-between;gap:18px;padding:13px 0;border-bottom:1px solid color-mix(in srgb,var(--bright-text,#fff) 8%,transparent); }
       :host([data-vaulted-redesign="active"]) .vrd-settings-row:last-child { border-bottom:0; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-label { font-size:13px;font-weight:550; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-hint { margin-top:4px;color:color-mix(in srgb,var(--bright-text,#fff) 55%,transparent);font-size:11px; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-control { box-sizing:border-box;min-width:180px;max-width:58%;height:36px;padding:0 10px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 16%,transparent);border-radius:10px;background:color-mix(in srgb,var(--bg-2-base,#29313a) 90%,transparent);color:inherit;font:500 12px Inter,ui-sans-serif,system-ui,sans-serif; }
       :host([data-vaulted-redesign="active"]) .vrd-settings-control[type="range"] { min-width:120px;padding:0;border:0;background:transparent;accent-color:var(--accent,#67c9c1); }
       :host([data-vaulted-redesign="active"]) .vrd-settings-upload { flex:none;height:36px;padding:0 13px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 15%,transparent);border-radius:10px;background:color-mix(in srgb,var(--bg-2-base,#29313a) 90%,transparent);color:inherit;font:550 12px Inter,ui-sans-serif,system-ui,sans-serif;cursor:pointer; }
       :host([data-vaulted-redesign="active"]) .vrd-about-backdrop { position:fixed;inset:0;z-index:1200;display:grid;place-items:center;padding:20px;background:#05091233;backdrop-filter:none;-webkit-backdrop-filter:none;pointer-events:auto;opacity:0;animation:vrd-settings-in .2s ease-out forwards; }
       :host([data-vaulted-redesign="active"]) .vrd-about-window { display:flex;flex-direction:column;width:min(720px,calc(100vw - 32px));max-height:min(780px,calc(100dvh - 40px));overflow:hidden;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 14%,transparent);border-radius:22px;background:rgba(8,10,14,.12);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);color:var(--bright-text,#f4f5f8);box-shadow:0 28px 90px #0009;transform:translateY(12px) scale(.98);animation:vrd-settings-panel-in .34s cubic-bezier(.2,.8,.2,1) forwards; }
       :host([data-vaulted-redesign="active"]) .vrd-about-head { display:flex;align-items:center;justify-content:space-between;padding:19px 22px 15px;border-bottom:1px solid color-mix(in srgb,var(--bright-text,#fff) 10%,transparent); }
       :host([data-vaulted-redesign="active"]) .vrd-about-title { margin:0;font-size:19px;font-weight:650; }
       :host([data-vaulted-redesign="active"]) .vrd-about-close { display:grid;place-items:center;width:34px;height:34px;border:0;border-radius:10px;background:transparent;color:inherit;font-size:22px;cursor:pointer; }
       :host([data-vaulted-redesign="active"]) .vrd-about-close:hover { background:color-mix(in srgb,var(--bright-text,#fff) 9%,transparent); }
       :host([data-vaulted-redesign="active"]) .vrd-about-content { overflow:auto;padding:20px 22px 24px; }
       :host([data-vaulted-redesign="active"]) .vrd-about-card { padding:16px 18px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 9%,transparent);border-radius:16px;background:color-mix(in srgb,var(--bg-2-base,#29313a) 40%,transparent); }
       :host([data-vaulted-redesign="active"]) .vrd-about-card + .vrd-about-card { margin-top:14px; }
       :host([data-vaulted-redesign="active"]) .vrd-about-card-title { margin:0 0 13px;font-size:13px;font-weight:650; }
       :host([data-vaulted-redesign="active"]) .vrd-about-credit { display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:7px 0;border-bottom:1px solid color-mix(in srgb,var(--bright-text,#fff) 6%,transparent);font-size:12px; }
       :host([data-vaulted-redesign="active"]) .vrd-about-credit:last-child { border-bottom:0; }
       :host([data-vaulted-redesign="active"]) .vrd-about-credit-name { color:var(--bright-text,#fff);font-weight:550; }
       :host([data-vaulted-redesign="active"]) .vrd-about-credit-name a { color:#93c5fd;text-decoration:underline;text-underline-offset:3px; }
       :host([data-vaulted-redesign="active"]) .vrd-about-credit-role { flex:none;color:color-mix(in srgb,var(--bright-text,#fff) 56%,transparent);font:11px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace;text-align:right; }
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-picker{margin-top:22px;padding-top:18px;border-top:1px solid color-mix(in srgb,var(--bright-text,#fff) 10%,transparent)}
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-title{margin:0;font-size:14px;font-weight:650}
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-description{margin:5px 0 13px;color:color-mix(in srgb,var(--bright-text,#fff) 58%,transparent);font-size:12px;line-height:1.45}
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-card{display:flex;min-width:0;flex-direction:column;gap:7px;padding:5px;border:1px solid color-mix(in srgb,var(--bright-text,#fff) 12%,transparent);border-radius:13px;background:color-mix(in srgb,var(--bg-2-base,#29313a) 44%,transparent);color:var(--bright-text,#fff);font:550 11px/1.2 Inter,ui-sans-serif,system-ui,sans-serif;text-align:left;cursor:pointer;transition:border-color .2s ease,background .2s ease,transform .25s cubic-bezier(.2,.8,.2,1)}
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--accent,#67c9c1) 55%,transparent);background:color-mix(in srgb,var(--bg-2-base,#29313a) 75%,transparent)}
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-card[aria-pressed="true"]{border-color:var(--accent,#67c9c1);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent,#67c9c1) 28%,transparent)}
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-card img,:host([data-vaulted-redesign="active"]) .appearance-wallpaper-plus{display:grid;place-items:center;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:9px;background:color-mix(in srgb,var(--bright-text,#fff) 8%,transparent)}
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-card>span:last-child{padding:0 3px 2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
       :host([data-vaulted-redesign="active"]) .appearance-wallpaper-plus{color:color-mix(in srgb,var(--bright-text,#fff) 62%,transparent);font-size:28px;font-weight:300}
       @media(max-width:520px){:host([data-vaulted-redesign="active"]) .appearance-wallpaper-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
       @keyframes vrd-settings-in { to { opacity:1 } } @keyframes vrd-settings-panel-in { to { transform:translateY(0) scale(1) } }
      :host([data-vaulted-redesign="active"]) .home-page .home-feature-links { display:none!important; }
      :host(#_jig29al) .home-page .home-credit{display:block!important;position:fixed!important;left:50%!important;bottom:8px!important;z-index:100!important;transform:translateX(-50%)!important;margin:0!important;opacity:1!important;pointer-events:auto!important;font:700 14px/1.2 VaultedSans,ui-sans-serif,system-ui,sans-serif!important;letter-spacing:-.045em!important;white-space:nowrap!important;text-align:center!important;color:var(--accent)!important;-webkit-text-fill-color:var(--accent)!important;background:none!important;background-image:none!important;background-clip:border-box!important;-webkit-background-clip:border-box!important;text-shadow:0 1px 5px #0008!important}
      :host(#_jig29al) .home-page .home-credit a{display:inline-block!important;color:var(--accent)!important;-webkit-text-fill-color:var(--accent)!important;font:inherit!important;text-decoration:none!important;background:none!important;background-image:none!important;background-clip:border-box!important;-webkit-background-clip:border-box!important;text-shadow:0 1px 2px #000b,0 2px 6px #0008!important}
      :host([data-vaulted-redesign="active"]) .home-page .vaulted-greeting-glass-host { display:none!important; }
      :host([data-vaulted-redesign="active"]) .home-page .home-greeting { color:#fff!important;background:none!important;background-image:none!important;-webkit-text-fill-color:#fff!important;text-shadow:0 0 3px #000c, 0 1px 5px #000a!important; }
      @media(max-width:1000px){:host([data-vaulted-redesign="active"]) .vrd-home-shortcuts{grid-template-columns:repeat(6,60px);gap:10px 7px}:host([data-vaulted-redesign="active"]) .vrd-home-shortcut{width:60px}:host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon{width:54px;height:54px;border-radius:14px}:host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon img,:host([data-vaulted-redesign="active"]) .vrd-home-shortcut-icon svg{width:30px;height:30px}}
      :host([data-vaulted-redesign="active"]) .vrd-home-shortcuts { order:4!important; }
      @media(max-width:700px){:host([data-vaulted-redesign="active"]) .vrd-home-shortcuts{grid-template-columns:repeat(4,56px);gap:10px 8px}}
       @media(max-width:600px){:host([data-vaulted-redesign="active"]) .glass-shell.vaulted-topnav-shell > .flex.flex-col.flex-1{inset:0 0 84px!important}:host([data-vaulted-redesign="active"]) .vrd-tabs{top:0;bottom:auto;height:38px;padding:1px 6px}:host([data-vaulted-redesign="active"]) .vrd-toolbar{top:38px;bottom:auto;height:46px;gap:3px;padding:0 5px}:host([data-vaulted-redesign="active"]) .vrd-tablist{max-width:calc(100% - 32px)}:host([data-vaulted-redesign="active"]) .vrd-tab{min-width:90px}:host([data-vaulted-redesign="active"]) .vrd-new-tab{width:24px;height:30px}:host([data-vaulted-redesign="active"]) .vrd-button{width:30px;padding:0}:host([data-vaulted-redesign="active"]) .vrd-site-nav{top:6px;width:150px;height:38px;padding:6px 10px;border-radius:22px}:host([data-vaulted-redesign="active"]) .vrd-site-nav:hover,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-expanded,:host([data-vaulted-redesign="active"]) .vrd-site-nav.vrd-hovered{width:calc(100vw - 18px);height:116px;padding:8px 8px 10px;border-radius:21px}:host([data-vaulted-redesign="active"]) .vrd-site-link{flex-basis:49px;min-width:46px;font-size:9px}:host([data-vaulted-redesign="active"]) .vrd-settings-row{align-items:flex-start;flex-direction:column;gap:9px}:host([data-vaulted-redesign="active"]) .vrd-settings-control{width:100%;max-width:100%}}
    `;
    style.textContent += `
      /* The bundled theme also sets sidebar display with !important.
         Keep the original controls mounted for delegation, while hiding their chrome. */
      :host(#_jig29al) .glass-shell.vaulted-topnav-shell > .vaulted-topnav,
      :host(#_jig29al) .glass-shell.vaulted-topnav-shell > .vaulted-browser-toolbar,
      :host(#_jig29al) .glass-shell.vaulted-topnav-shell > .vaulted-sidebar-collapse {
        display:none!important;
      }
      :host([data-vaulted-browser="active"]) .vrd-tabs { left:0!important;right:auto!important;width:var(--vrd-sidebar-width, 208px)!important;height:auto!important;box-sizing:border-box;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:8px;padding:10px 8px;background:color-mix(in srgb,var(--bg-1-base,#10141b) 85%,transparent);border-right:1px solid #8883; }
      :host([data-vaulted-browser="active"]) .vrd-tablist { order:1;flex:1 1 auto;flex-direction:column;align-items:stretch;justify-content:flex-start;max-width:none;width:100%;height:auto;overflow-x:hidden;overflow-y:auto;gap:4px; }
      :host([data-vaulted-browser="active"]) .vrd-tab { flex:none;width:100%;min-width:0;max-width:none;height:36px;border-radius:9px;border-bottom-color:transparent; }
      :host([data-vaulted-browser="active"]) .vrd-tab-main { min-width:0;flex:1; }
      :host([data-vaulted-browser="active"]) .vrd-new-tab { width:100%;justify-content:flex-start;padding:0 10px;background:#8882; }
      :host([data-vaulted-browser="active"]) .vrd-new-tab::after { content:"New tab";font-size:13px; }
      :host([data-vaulted-browser="active"]) .vrd-toolbar { top:0!important;height:50px!important; }
      :host([data-vaulted-browser="active"]) .vrd-browser-home { align-items:center;border:0;background:transparent;color:inherit;cursor:pointer;padding:5px;font:500 13px system-ui; }
      @media(max-width:600px) { :host([data-vaulted-browser="active"]) { --vrd-sidebar-width:120px; } }
    `;
    root.append(style);
    const syncPagePosition = () => {
      const mobile = window.matchMedia("(max-width:600px)").matches;
      const activeTab = sourceTabs.querySelector(':scope > .vaulted-sidebar-tab[aria-selected="true"]');
      const activeTitle = activeTab?.querySelector(".vaulted-sidebar-tab-title")?.textContent?.trim();
      const homeActive = !activeTitle || activeTitle === "Home" || activeTitle === "New Tab";
      const gamePlayer = root.host.classList.contains("vaulted-hide-urlbar");
      const tabsOnHome = homeActive && sourceTabs.querySelectorAll(":scope > .vaulted-sidebar-tab").length > 1;
      setImportant(pageColumn, "inset", browserMode ? "50px 0 0 var(--vrd-sidebar-width, 208px)" : homeActive ? (tabsOnHome ? (mobile ? "38px 0px 0px" : "40px 0px 0px") : "0px") : mobile ? gamePlayer ? "38px 0px 0px" : "84px 0px 0px" : gamePlayer ? "40px 0px 0px" : "90px 0px 0px");
      for (const node of pageColumn.querySelectorAll(".vaulted-page-inset,.vaulted-page-surface,.vaulted-page-inset > .relative.flex.min-h-0.flex-1,.home-page")) {
        setImportant(node, "border-radius", "0");
        setImportant(node, "clip-path", "none");
      }
    };
    setImportant(pageColumn, "position", "absolute");
    setImportant(pageColumn, "z-index", "1");
    syncPagePosition();
    window.addEventListener("resize", syncPagePosition, { passive: true });

    const layer = document.createElement("div");
    layer.className = "vaulted-redesign";
    layer.setAttribute("aria-label", "Sapphire browser");
    const tabBar = document.createElement("div");
    tabBar.className = "vrd-tabs";
    const tabList = document.createElement("div");
    tabList.className = "vrd-tablist";
    tabList.setAttribute("role", "tablist");
    tabList.setAttribute("aria-label", "Browser tabs");
    const newTab = document.createElement("button");
    newTab.type = "button";
    newTab.className = "vrd-new-tab";
    newTab.textContent = "+";
    newTab.title = "New tab";
    newTab.setAttribute("aria-label", "New tab");
    newTab.addEventListener("click", () => sourceNewTab?.click());
    const toolbar = document.createElement("div");
    toolbar.className = "vrd-toolbar";
    tabBar.append(tabList, newTab);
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
    const siteNav = document.createElement("section");
    siteNav.className = "vrd-site-nav";
    siteNav.setAttribute("aria-label", "Sapphire navigation");
    const setNavHovered = (hovered) => siteNav.classList.toggle("vrd-hovered", hovered);
    siteNav.addEventListener("pointerenter", (event) => { if (event.pointerType !== "touch") setNavHovered(true); });
    siteNav.addEventListener("pointerleave", () => { if (!siteNav.contains(document.activeElement)) setNavHovered(false); });
    siteNav.addEventListener("focusin", () => setNavHovered(true));
    siteNav.addEventListener("focusout", (event) => { if (!siteNav.contains(event.relatedTarget)) setNavHovered(false); });
    const brandRow = document.createElement("button");
    brandRow.type = "button";
    brandRow.className = "vrd-site-brand-row";
    brandRow.setAttribute("aria-expanded", "false");
    const brand = document.createElement("div");
    brand.className = "vrd-site-brand";
    const brandMark = document.createElement("span");
    brandMark.className = "vrd-brand-mark";
    brandMark.setAttribute("aria-hidden", "true");
    const brandImage = document.createElement("img");
    brandImage.src = "./assets/vault.svg?v=sapphire-logo-20261220";
    brandImage.alt = "";
    brandMark.append(brandImage);
    const date = document.createElement("time");
    date.className = "vrd-site-date";
    const brandName = document.createElement("span");
    brandName.className = "vrd-brand-name";
    brandName.textContent = "Home";
    const brandWordmark = document.createElement("span");
    brandWordmark.className = "vrd-brand-wordmark";
    brandWordmark.textContent = "sapphire";
    brand.append(brandMark, brandName, brandWordmark);
    const clock = document.createElement("time");
    clock.className = "vrd-site-clock";
    const updateClock = () => {
      const now = new Date();
      clock.dateTime = now.toISOString();
      clock.textContent = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(now);
      date.dateTime = now.toISOString().slice(0, 10);
      date.textContent = new Intl.DateTimeFormat(undefined, { month: "2-digit", day: "2-digit", year: "2-digit" }).format(now);
    };
    updateClock();
    window.setInterval(updateClock, 15000);
    const navBadge = document.createElement("span");
    navBadge.className = "vrd-nav-badge";
    navBadge.setAttribute("aria-hidden", "true");
    navBadge.textContent = "✳";
    brandRow.append(date, brand, navBadge, clock);
    brandRow.addEventListener("click", () => {
      const expanded = siteNav.classList.toggle("vrd-expanded");
      brandRow.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
    const siteLinks = document.createElement("nav");
    siteLinks.className = "vrd-site-links";
    siteLinks.setAttribute("aria-label", "Sapphire sections");
    const homeOriginal = sourceToolbar.querySelector('[aria-label="Home"]');
    const addSiteLink = (label, original) => {
      if (!original) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "vrd-site-link";
      button.title = label;
      button.setAttribute("aria-label", label);
      const navKey = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      button.dataset.vrdNav = navKey;
      if (navKey === "extensions" && !siteLinks.querySelector(".vrd-site-divider")) {
        const divider = document.createElement("span");
        divider.className = "vrd-site-divider";
        divider.setAttribute("aria-hidden", "true");
        siteLinks.append(divider);
      }
      const icon = original.querySelector("svg,img");
      if (icon) button.append(icon.cloneNode(true));
      const text = document.createElement("span");
      text.textContent = label;
      button.append(text);
      button.addEventListener("click", () => {
        siteNav.classList.remove("vrd-expanded");
        brandRow.setAttribute("aria-expanded", "false");
        if (label.toLowerCase() === "settings") { openSettings(); return; }
        if (label.toLowerCase() === "about") { openAboutWindow(); return; }
        brandName.textContent = label;
        original.click();
      });
      siteLinks.append(button);
    };
    addSiteLink("Home", homeOriginal);
    const browserLink = document.createElement("button");
    browserLink.type = "button";
    browserLink.className = "vrd-site-link";
    browserLink.dataset.vrdNav = "browser";
    browserLink.setAttribute("aria-label", "Browser");
    browserLink.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg><span>Browser</span>';
    browserLink.addEventListener("click", () => {
      browserMode = true;
      root.host.dataset.vaultedBrowser = "active";
      siteNav.classList.remove("vrd-expanded");
      brandRow.setAttribute("aria-expanded", "false");
      applyLayout();
    });
    siteLinks.append(browserLink);
    const featureButtons = [...sourceNav.querySelectorAll(".vaulted-nav-item > button")];
    for (const original of featureButtons) {
      const label = (original.querySelector("span")?.textContent || original.getAttribute("aria-label") || original.title).trim();
      if (label && !/^(profile|about|changelog|music)$/i.test(label)) addSiteLink(label, original);
    }
    const aboutTemplate = document.createElement("span");
    aboutTemplate.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>';
    addSiteLink("About", aboutTemplate);
    const navOrder = ["home", "games", "apps", "browser", "ai", "extensions", "settings", "about"];
    const navItems = [...siteLinks.querySelectorAll(".vrd-site-link")];
    const navRank = item => {
      const key = item.dataset.vrdNav || "";
      const index = navOrder.indexOf(key === "solar-ai" ? "ai" : key);
      return index < 0 ? navOrder.length : index;
    };
    const divider = siteLinks.querySelector(".vrd-site-divider");
    for (const item of navItems.sort((a, b) => navRank(a) - navRank(b))) {
      if (item.dataset.vrdNav === "extensions" && divider) siteLinks.append(divider);
      siteLinks.append(item);
    }
    siteNav.append(brandRow, siteLinks);
    const browserHome = document.createElement("button");
    browserHome.type = "button";
    browserHome.className = "vrd-browser-home";
    browserHome.textContent = "Home";
    browserHome.addEventListener("click", () => {
      browserMode = false;
      delete root.host.dataset.vaultedBrowser;
      homeOriginal?.click();
      applyLayout();
    });
    tabBar.prepend(browserHome, newTab);
    layer.append(tabBar, toolbar, siteNav);
    root.append(layer);

    const originalSettingsButton = [...sourceNav.querySelectorAll(".vaulted-nav-item > button")].find((button) => (button.querySelector("span")?.textContent || button.getAttribute("aria-label") || button.title).trim().toLowerCase() === "settings");
    function openSettings() {
      // Delegate to the app-owned React modal so Settings keeps every original
      // category and option while remaining an overlay on the active tab.
      window.dispatchEvent(new CustomEvent("vaulted:open-settings"));
    }

    function openAboutWindow() {
      if (layer.querySelector(".vrd-about-backdrop")) return;
      const credits = [
        ["Xander", "Owner", "https://slidesum.cash/"], ["CheddarOS", "Contributor", "https://cheddarware.win/"],
        ["Rafael", "Contributor"], ["Jacob", "Co-owner"], ["Proxy engine", "Proxy"], ["OpenRouter", "AI Provider"],
        ["api.navy", "AI Provider (Alt)"], ["Games", "Sapphire Games"], ["GN Math", "Game Source 1"],
        ["Truffled", "Game Source 2"], ["UGS", "Game Source 3"], ["CKV", "Game Source 4"],
        ["Seraph", "Game Source 5"], ["GMShelf", "Game Source 6"], ["Discord", "Shop Assets"],
        ["Extensions", "GH x8rr/sapphire"], ["Cherri", "Huge inspirations"], ["Achroma", "Huge inspirations"],
        ["Staff", "Moderation"], ["x8rr/movies", "Movie API", "https://github.com/x8rr/movies"],
        ["The Movie Database (TMDB)", "Movie metadata", "https://www.themoviedb.org/"],
      ];
      const backdrop = document.createElement("div");
      backdrop.className = "vrd-about-backdrop";
      backdrop.setAttribute("role", "presentation");
      const panel = document.createElement("section");
      panel.className = "vrd-about-window";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      panel.setAttribute("aria-labelledby", "vrd-about-title");
      const header = document.createElement("header");
      header.className = "vrd-about-head";
      const title = document.createElement("h2");
      title.className = "vrd-about-title";
      title.id = "vrd-about-title";
      title.textContent = "About Sapphire";
      const close = document.createElement("button");
      close.className = "vrd-about-close";
      close.type = "button";
      close.setAttribute("aria-label", "Close About");
      close.textContent = "×";
      header.append(title, close);
      const content = document.createElement("div");
      content.className = "vrd-about-content";
      const buildCard = document.createElement("section");
      buildCard.className = "vrd-about-card";
      const buildTitle = document.createElement("h3");
      buildTitle.className = "vrd-about-card-title";
      buildTitle.textContent = "Build";
      buildCard.append(buildTitle);
      const buildRow = document.createElement("div");
      buildRow.className = "vrd-about-credit";
      buildRow.innerHTML = '<span class="vrd-about-credit-name">Version</span><span class="vrd-about-credit-role">1.2.0 · 110e9e5a00000031</span>';
      const builtRow = document.createElement("div");
      builtRow.className = "vrd-about-credit";
      builtRow.innerHTML = '<span class="vrd-about-credit-name">Built</span><span class="vrd-about-credit-role">October 17, 2026, 1:47 PM</span>';
      buildCard.append(buildRow, builtRow);
      const creditsCard = document.createElement("section");
      creditsCard.className = "vrd-about-card";
      const creditsTitle = document.createElement("h3");
      creditsTitle.className = "vrd-about-card-title";
      creditsTitle.textContent = "Credits";
      creditsCard.append(creditsTitle);
      for (const [name, role, href] of credits) {
        const row = document.createElement("div");
        row.className = "vrd-about-credit";
        const nameNode = document.createElement("span");
        nameNode.className = "vrd-about-credit-name";
        if (href) {
          const link = document.createElement("a");
          link.href = href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = name;
          nameNode.append(link);
        } else nameNode.textContent = name;
        const roleNode = document.createElement("span");
        roleNode.className = "vrd-about-credit-role";
        roleNode.textContent = role;
        row.append(nameNode, roleNode);
        creditsCard.append(row);
      }
      content.append(buildCard, creditsCard);
      panel.append(header, content);
      backdrop.append(panel);
      layer.append(backdrop);
      const closeWindow = () => backdrop.remove();
      close.addEventListener("click", closeWindow);
      backdrop.addEventListener("click", (event) => { if (event.target === backdrop) closeWindow(); });
      panel.addEventListener("keydown", (event) => { if (event.key === "Escape") closeWindow(); });
      close.focus();
    }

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
      const siteFavicon = (url) => new URL("/favicon.ico", url).href;
      const entries = [
        { label: "YouTube", url: "https://www.youtube.com" },
        { label: "TikTok", url: "https://www.tiktok.com" },
        { label: "Kick", url: "https://kick.com" },
        { label: "Snapchat", url: "https://www.snapchat.com" },
        { label: "Instagram", url: "https://www.instagram.com" },
        { label: "Discord", url: "https://discord.com/app" },
      ];
      for (const entry of entries) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "vrd-home-shortcut";
        button.title = entry.label;
        button.setAttribute("aria-label", entry.label);
        const iconBox = document.createElement("span");
        iconBox.className = "vrd-home-shortcut-icon";
        const icon = document.createElement("img");
        icon.src = siteFavicon(entry.url);
        icon.alt = "";
        icon.referrerPolicy = "no-referrer";
        icon.addEventListener("error", () => {
          if (icon.dataset.fallback) return;
          icon.dataset.fallback = "true";
          icon.src = `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(entry.url)}&sz=64`;
        });
        iconBox.append(icon);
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

    const isHomeTabActive = () => {
      const tab = sourceTabs.querySelector(':scope > .vaulted-sidebar-tab[aria-selected="true"]');
      const title = tab?.querySelector(".vaulted-sidebar-tab-title")?.textContent?.trim();
      return !title || title === "Home" || title === "New Tab";
    };

    function syncTabs() {
      const liveTabs = [...sourceTabs.querySelectorAll(":scope > .vaulted-sidebar-tab")];
      const visibleTabs = liveTabs;
      const activeTab = visibleTabs.find((tab) => tab.getAttribute("aria-selected") === "true");
      const activeTitle = activeTab?.querySelector(".vaulted-sidebar-tab-title")?.textContent?.trim();
      const activeId = activeTab?.dataset.tabId || "";
      if (activeTitle && activeId !== brandName.dataset.sourceTabId) {
        brandName.dataset.sourceTabId = activeId;
        brandName.textContent = activeTitle === "New Tab" ? "Home" : activeTitle;
      }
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


    let batteryManager = null;
    const batteryLabel = document.createElement("span");
    batteryLabel.className = "vrd-home-battery";
    batteryLabel.style.cssText = "display:inline-flex;align-items:center;gap:5px;white-space:nowrap;color:#fff;font:500 13px/1.4 VaultedSans,system-ui,sans-serif;text-shadow:0 0 3px #000c,0 1px 5px #000a;pointer-events:none";
    batteryLabel.innerHTML = '<svg width="17" height="14" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="1" y="3" width="19" height="12" rx="2"/><path d="M22 7v4"/><rect class="vrd-battery-fill" x="4" y="6" width="0" height="6" rx="1" fill="currentColor" stroke="none"/></svg><span></span>';
    const batteryText = batteryLabel.querySelector("span");
    const batteryFill = batteryLabel.querySelector(".vrd-battery-fill");
    const updateBattery = () => {
      if (!batteryManager || !Number.isFinite(batteryManager.level)) {
        batteryText.textContent = "Battery unavailable or using desktop";
        batteryFill.setAttribute("width", "0");
        return;
      }
      const percent = Math.round(batteryManager.level * 100);
      batteryFill.setAttribute("width", String(13 * batteryManager.level));
      const seconds = batteryManager.dischargingTime;
      const minutes = Math.ceil(seconds / 60);
      const remaining = Number.isFinite(seconds) && seconds >= 0 ? Math.floor(minutes / 60) + ":" + String(minutes % 60).padStart(2, "0") + " left" : "time unavailable";
      batteryText.textContent = percent + "% · " + (batteryManager.charging ? "Charging" : remaining);
    };
    const attachBattery = () => {
      const weather = pageColumn.querySelector(".vaulted-home-weather");
      if (!weather) return;
      weather.style.display = "flex";
      weather.style.alignItems = "center";
      weather.style.justifyContent = "center";
      weather.style.flexWrap = "wrap";
      weather.style.gap = "12px";
      weather.style.width = "max-content";
      weather.style.maxWidth = "calc(100% - 24px)";
      setImportant(weather, "position", "fixed");
      setImportant(weather, "top", "20px");
      setImportant(weather, "left", "24px");
      setImportant(weather, "right", "24px");
      setImportant(weather, "width", "auto");
      setImportant(weather, "max-width", "none");
      setImportant(weather, "height", "24px");
      setImportant(weather, "margin", "0");
      const weatherButton = weather.querySelector(":scope > button");
      if (weatherButton) { setImportant(weatherButton, "position", "absolute"); setImportant(weatherButton, "left", "0"); setImportant(weatherButton, "top", "0"); setImportant(weatherButton, "margin", "0"); }
      setImportant(batteryLabel, "position", "absolute");
      setImportant(batteryLabel, "right", "0");
      setImportant(batteryLabel, "top", "0");
      setImportant(batteryLabel, "margin", "0");
      if (batteryLabel.parentElement !== weather) weather.append(batteryLabel);
    };
    updateBattery();
    if (typeof navigator.getBattery === "function") {
      navigator.getBattery().then(manager => {
        batteryManager = manager;
        for (const event of ["levelchange", "chargingchange", "dischargingtimechange"]) manager.addEventListener(event, updateBattery);
        updateBattery();
      }).catch(updateBattery);
    }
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
      setImportant(app.querySelector(":scope > .vaulted-topnav"), "display", "none");
      setImportant(app.querySelector(":scope > .vaulted-browser-toolbar"), "display", "none");
      setImportant(app.querySelector(":scope > .vaulted-sidebar-collapse"), "display", "none");
      setImportant(pageColumn, "position", "absolute");
      syncPagePosition();
      setImportant(pageColumn, "display", "flex");
      setImportant(pageColumn, "flex-direction", "column");
      setImportant(pageColumn, "width", browserMode ? "calc(100% - var(--vrd-sidebar-width, 208px))" : "100%");
      setImportant(pageColumn, "height", "auto");
      setImportant(pageColumn, "min-height", "0");
      setImportant(pageColumn, "overflow", "hidden");
      const currentPageInset = pageColumn.querySelector(":scope > .vaulted-page-inset");
      const currentPageContent = currentPageInset?.querySelector(":scope > .relative.flex.min-h-0.flex-1");
      const currentPageSurface = currentPageContent?.querySelector(":scope > .vaulted-page-surface")
        || pageColumn.querySelector(".vaulted-page-surface");
      const currentHome = pageColumn.querySelector(".home-page");
      const homeActive = isHomeTabActive();
      if (app.dataset.vaultedBackgroundMotion !== (homeActive ? "active" : "paused")) {
        app.dataset.vaultedBackgroundMotion = homeActive ? "active" : "paused";
        window.dispatchEvent(new Event("vaulted:background-motion"));
      }
      const urlbarHidden = root.host.classList.contains("vaulted-hide-urlbar");
      setImportant(browserHome, "display", browserMode ? "flex" : "none");
      setImportant(pageColumn, "visibility", "visible");
      const hasOtherTabs = sourceTabs.querySelectorAll(":scope > .vaulted-sidebar-tab").length > 1;
      setImportant(siteNav, "display", browserMode ? "none" : homeActive ? "flex" : "none");
      if (homeActive && hasOtherTabs) setImportant(siteNav, "top", "48px");
      else siteNav.style.removeProperty("top");
      setImportant(toolbar, "display", browserMode ? "flex" : homeActive || urlbarHidden ? "none" : "flex");
      if (browserMode) {
        setImportant(toolbar, "position", "fixed");
        setImportant(toolbar, "top", "0px");
        setImportant(toolbar, "left", "0px");
        setImportant(toolbar, "right", "0px");
        setImportant(toolbar, "height", "50px");
        setImportant(toolbar, "z-index", "2147483000");
        setImportant(toolbar, "background", "var(--bg-1-base, #17141e)");
        setImportant(toolbar, "pointer-events", "auto");
      } else {
        for (const property of ["position", "top", "left", "right", "height", "z-index", "background", "pointer-events"]) toolbar.style.removeProperty(property);
      }
      setImportant(address, "display", browserMode ? "flex" : urlbarHidden ? "none" : "flex");
      setImportant(tabBar, "display", browserMode ? "flex" : homeActive && !hasOtherTabs ? "none" : "flex");
      setImportant(tabBar, "top", browserMode ? "50px" : "0px");
      setImportant(tabBar, "bottom", browserMode ? "0px" : "auto");
      if (homeActive) setImportant(currentHome?.querySelector(".home-hero"), "inset", "0px");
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
      attachBattery();
      syncTabs();
    };

    root.host.dataset.vaultedRedesign = "active";
    applyLayout();
    let layoutFrame = 0;
    const hideOriginalNavigation = () => {
      for (const nav of app.querySelectorAll(":scope > .vaulted-topnav")) {
        if (!nav.hidden) nav.hidden = true;
        setImportant(nav, "display", "none");
        setImportant(nav, "visibility", "hidden");
      }
    };
    const navigationObserver = new MutationObserver(() => observeNavigation());
    const observeNavigation = () => {
      hideOriginalNavigation();
      navigationObserver.disconnect();
      navigationObserver.observe(app, { childList: true });
      for (const nav of app.querySelectorAll(":scope > .vaulted-topnav")) {
        navigationObserver.observe(nav, { attributes: true, attributeFilter: ["style", "hidden"] });
      }
    };
    observeNavigation();
    const observeLayout = () => {
      // Observe structure across the shell, but watch attributes only on
      // navigation elements that can actually change the layout. Animated
      // descendants otherwise wake the observer on every frame.
      observer.observe(app, { subtree: true, childList: true });
      observer.observe(pageColumn, { attributes: true, attributeFilter: ["class"] });
      observer.observe(sourceTabs, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["aria-selected"] });
      observer.observe(root.host, { attributes: true, attributeFilter: ["class"] });
    };
    const scheduleLayout = () => {
      if (layoutFrame) return;
      layoutFrame = requestAnimationFrame(() => {
        layoutFrame = 0;
        // Layout writes must not schedule another layout pass.
        observer.disconnect();
        try {
          applyLayout();
          if (root.activeElement !== addressInput) addressInput.value = sourceInput?.value || "";
        } finally {
          observeLayout();
        }
      });
    };
    const layoutNodes = ".home-page, .vaulted-page-inset, .vaulted-page-surface, .vaulted-home-weather, .vrd-home-battery";
    const observer = new MutationObserver(records => {
      for (const record of records) {
        const target = record.target;
        if (target === root.host || target === app || target === pageColumn || sourceTabs.contains(target)) {
          scheduleLayout();
          return;
        }
        if (record.type === "childList") {
          for (const node of [...record.addedNodes, ...record.removedNodes]) {
            if (node.nodeType === 1 && (node.matches(layoutNodes) || node.querySelector(layoutNodes))) {
              scheduleLayout();
              return;
            }
          }
        }
      }
    });
    observeLayout();
    window.addEventListener("resize", scheduleLayout, { passive: true });
  });
})();
