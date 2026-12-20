(() => {
  "use strict";

  const PRESETS = {
    ember: { rays: 18, particles: 520, speed: 1, spread: 1, size: 1 },
    aurora: { rays: 24, particles: 680, speed: 0.72, spread: 1.2, size: 1.1 },
    ocean: { rays: 14, particles: 420, speed: 0.48, spread: 0.86, size: 0.9 },
    sunset: { rays: 20, particles: 560, speed: 0.84, spread: 1.08, size: 1 },
    starlight: { rays: 12, particles: 760, speed: 0.35, spread: 0.72, size: 1.2 },
  };
  const PRESET_KEY = "vaulted_particle_rays_preset";
  const getPreset = () => {
    try { return PRESETS[localStorage.getItem(PRESET_KEY)] ? localStorage.getItem(PRESET_KEY) : "ember"; }
    catch { return "ember"; }
  };

  const wait = (attempt = 0) => {
    const root = window.__vaultedShadowRoot;
    const app = root?.querySelector(".glass-shell.vaulted-topnav-shell");
    const page = app?.querySelector(":scope > .flex.flex-col.flex-1");
    if (!root || !app || !page) {
      if (attempt < 400) setTimeout(() => wait(attempt + 1), 100);
      return;
    }
    if (app.querySelector(":scope > .particle-rays-background")) return;

    const canvas = document.createElement("canvas");
    canvas.className = "particle-rays-background";
    canvas.setAttribute("aria-hidden", "true");
    app.insertBefore(canvas, page);
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let time = 0;
    let last = 0;
    let particles = [];
    let currentPreset = getPreset();
    let accent = "#f97316";
    let dust = "#ff9d70";

    const readAccent = () => {
      const probe = document.createElement("span");
      probe.style.color = "var(--accent, #f97316)";
      app.append(probe);
      const value = getComputedStyle(probe).color;
      probe.remove();
      const match = value.match(/[\d.]+/g)?.map(Number);
      if (match?.length >= 3) {
        const [r, g, b] = match;
        accent = `rgb(${r}, ${g}, ${b})`;
        dust = `rgb(${Math.round(r + (255 - r) * 0.22)}, ${Math.round(g + (255 - g) * 0.22)}, ${Math.round(b + (255 - b) * 0.22)})`;
      }
    };
    const resize = () => {
      const rect = app.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = PRESETS[currentPreset].particles;
      particles = Array.from({ length: count }, (_, i) => ({
        x: ((i * 0.61803398875) % 1),
        y: ((i * 0.75487766625) % 1),
        phase: (i * 2.3999632297) % (Math.PI * 2),
        drift: 0.2 + ((i * 0.193) % 0.8),
      }));
    };
    const draw = (now) => {
      frame = 0;
      if (document.hidden) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      time += dt * PRESETS[currentPreset].speed;
      const settings = PRESETS[currentPreset];
      const cx = width * 0.5;
      const originY = -height * 0.025;
      const reach = height * 0.9;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      const glow = ctx.createRadialGradient(cx, originY, 0, cx, originY, reach * 1.12);
      glow.addColorStop(0, accent.replace("rgb(", "rgba(").replace(")", ", 0.16)"));
      glow.addColorStop(0.22, accent.replace("rgb(", "rgba(").replace(")", ", 0.075)"));
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const halfFan = width * (0.38 + settings.spread * 0.12);
      for (let i = 0; i < settings.rays; i++) {
        const t = settings.rays === 1 ? 0 : (i / (settings.rays - 1)) * 2 - 1;
        const sway = Math.sin(time * 0.38 + i * 1.7) * width * 0.009;
        const endX = cx + t * halfFan + sway;
        const endY = height * (0.48 + 0.5 * Math.abs(t));
        const pulse = 0.55 + 0.45 * Math.sin(time * 0.62 + i * 2.1);
        const edge = 1 - Math.abs(t) * 0.62;
        const ray = ctx.createLinearGradient(cx, originY, endX, endY);
        ray.addColorStop(0, accent.replace("rgb(", "rgba(").replace(")", `, ${0.03 + pulse * 0.045})`));
        ray.addColorStop(0.32, accent.replace("rgb(", "rgba(").replace(")", `, ${0.008 + pulse * 0.02})`));
        ray.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = ray;
        ctx.lineWidth = (5 + 10 * edge) * settings.spread;
        ctx.beginPath();
        ctx.moveTo(cx, originY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }

      const particleRgb = dust.match(/[\d.]+/g).map(Number);
      for (const particle of particles) {
        particle.y += dt * (0.018 + particle.drift * 0.038) * settings.speed;
        if (particle.y > 1.06) { particle.y = -0.04; particle.x = Math.random(); }
        const spread = (particle.y + 0.08) * width * (0.3 + settings.spread * 0.2);
        const x = cx + (particle.x * 2 - 1) * spread + Math.sin(time * 0.45 + particle.phase) * 8;
        const y = particle.y * height;
        const twinkle = 0.16 + 0.54 * (0.5 + 0.5 * Math.sin(time * 1.7 + particle.phase));
        const alpha = Math.max(0, twinkle * (1 - Math.max(0, particle.y - 0.84) * 4));
        if (alpha < 0.02 || x < -4 || x > width + 4) continue;
        ctx.fillStyle = `rgba(${particleRgb[0]},${particleRgb[1]},${particleRgb[2]},${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, settings.size * (0.55 + particle.drift * 0.7), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      frame = requestAnimationFrame(draw);
    };
    const wake = () => { if (!frame && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(draw); } };
    const setPreset = (name) => {
      if (!PRESETS[name]) return;
      currentPreset = name;
      try { localStorage.setItem(PRESET_KEY, name); } catch { /* The live choice still applies. */ }
      resize();
      wake();
    };

    readAccent();
    resize();
    wake();
    new ResizeObserver(resize).observe(app);
    const themeObserver = new MutationObserver(() => { readAccent(); wake(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "data-theme"] });
    window.addEventListener("vaulted:theme-palette-updated", () => { readAccent(); wake(); });
    window.addEventListener("vaulted:particle-rays-preset", (event) => setPreset(event.detail?.preset));
    window.addEventListener("storage", (event) => { if (event.key === PRESET_KEY) setPreset(getPreset()); });
    document.addEventListener("visibilitychange", () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else wake(); });
    window.addEventListener("resize", resize, { passive: true });
  };

  wait();
})();
