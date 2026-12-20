(() => {
  "use strict";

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

    let pending = 0;
    const sync = () => {
      pending = 0;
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
      window.dispatchEvent(new Event("vaulted:theme-palette-updated"));
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(sync); };
    new MutationObserver(schedule).observe(document.documentElement, {
      attributes: true, attributeFilter: ["style", "data-theme", "data-glass"],
    });
    window.addEventListener("cherri:settings", schedule);
    window.addEventListener("storage", schedule);
    schedule();
  };

  start();
})();
