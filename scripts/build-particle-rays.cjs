// Adapt the upstream React Bits component to the app's standalone script loader.
// The shader and rendering effect are taken directly from the vendored source.
const fs = require('node:fs');
const path = require('node:path');
const assets = path.join(__dirname, '..', 'b', 'assets');
const source = fs.readFileSync(path.join(assets, 'particle-rays-upstream.jsx'), 'utf8');
const start = source.indexOf('const MAX_WAVES');
const effect = source.indexOf('  useEffect(() => {\n    const canvas = canvasRef.current;');
const end = source.indexOf('  }, [generation]);', effect);
if (start < 0 || effect < 0 || end < 0) throw Error('Unexpected upstream component structure');
const shaders = source.slice(start, source.indexOf('export default function ParticleRays'));
const body = source.slice(effect + '  useEffect(() => {\n'.length, end)
  .replace('const canvas = canvasRef.current;', '')
  .replace('const restored = () => setGeneration(n => n + 1);', 'const restored = () => { dispose?.(); dispose = mount(canvas, current); };')
  .replace("    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');\n", '')
  .replace('current.current.intro && !motion.matches', 'current.current.intro')
  .replace('strength <= 0 || motion.matches', 'strength <= 0')
  .replace('      if (motion.matches) {\n        reveal = 1;\n        waveCount = 0;\n        pointer.strength = 0;\n      } else {', '      {')
  .replace('!motion.matches && (s.speed > 0 || reveal < 1 || waveCount || hovering || pointer.strength > 0.001)', 's.speed > 0 || reveal < 1 || waveCount || hovering || pointer.strength > 0.001')
  .replace('!visible || motion.matches', '!visible')
  .replace("    motion.addEventListener('change', wake, options);\n", '');
const output = `/* React Bits Particle Rays. Source and license are in particle-rays-upstream.jsx and particle-rays-LICENSE.md. */\n(() => {\n'use strict';\n${shaders}\nfunction mount(canvas, current) {\nlet dispose;\nconst setup = () => {\n${body}\n};\ndispose = setup();\nreturn () => dispose?.();\n}\n` + `
const presets = {
  ember: {},
  aurora: { rayCount: 18, spread: 1.2, speed: 0.72 },
  ocean: { rayCount: 9, spread: 0.86, speed: 0.48 },
  sunset: { rayCount: 15, spread: 1.08, speed: 0.84 },
  starlight: { rayCount: 8, particleCount: 23000, speed: 0.35, particleSize: 1.2 }
};
const defaults = { intensity: 1, spread: 1, length: 1, originX: 0.5, angle: 0,
  rayCount: 12, particleCount: 16500, particleSize: 1, speed: 1, sparkle: 1,
  hoverRadius: 0.16, rippleStrength: 1, rippleSpeed: 1, intro: true,
  introDuration: 1.6, lightMode: false };
const wait = (attempt = 0) => {
  const app = window.__vaultedShadowRoot?.querySelector('.glass-shell.vaulted-topnav-shell');
  const page = app?.querySelector(':scope > .flex.flex-col.flex-1');
  if (!page) { if (attempt < 400) setTimeout(() => wait(attempt + 1), 100); return; }
  if (app.querySelector(':scope > .particle-rays-background')) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'particle-rays-background';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.background = 'var(--bg-base, #080808)';
  app.insertBefore(canvas, page);
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;color:var(--accent,#f97316)';
  app.append(probe);
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = colorCanvas.height = 1;
  const colorContext = colorCanvas.getContext('2d', { willReadFrequently: true });
  const readColor = () => {
    colorContext.fillStyle = '#f97316';
    colorContext.fillStyle = getComputedStyle(probe).color;
    colorContext.fillRect(0, 0, 1, 1);
    const [r, g, b] = colorContext.getImageData(0, 0, 1, 1).data;
    const hex = values => '#' + values.map(n => Math.round(n).toString(16).padStart(2, '0')).join('');
    return [hex([r, g, b]), hex([r, g, b].map(n => n + (255 - n) * 0.22))];
  };
  const readPreset = () => { try { const id = localStorage.getItem('vaulted_particle_rays_preset'); return presets[id] ? id : 'ember'; } catch { return 'ember'; } };
  let preset = readPreset();
  const getSettings = () => {
    const [color, particleColor] = readColor();
    return { ...defaults, ...presets[preset], color: rgb(color), particleColor: rgb(particleColor),
      lightMode: document.documentElement.dataset.theme === 'light' };
  };
  const current = { current: getSettings() };
  const wakeRef = { current: null };
  const originalMount = mount;
  // The upstream effect receives the same mutable settings and wake callback as its React refs.
  const update = () => { current.current = getSettings(); wakeRef.current?.(); };
  window.addEventListener('vaulted:theme-palette-updated', update);
  new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'data-theme'] });
  window.addEventListener('vaulted:particle-rays-preset', event => { if (presets[event.detail?.preset]) { preset = event.detail.preset; update(); } });
  window.addEventListener('storage', () => { preset = readPreset(); update(); });
  originalMount(canvas, current, wakeRef);
};
wait();
})();\n`;
// Expose the wake ref to the unchanged upstream frame loop.
fs.writeFileSync(path.join(assets, 'vaulted-particle-rays.js'), output.replace('function mount(canvas, current)', 'function mount(canvas, current, wakeRef)').replace('mount(canvas, current);', 'mount(canvas, current, wakeRef);').replace(/[ \t]+$/gm, ''));
