(() => {
  "use strict";
  const key = "vaulted_music_catalog";
  const favoritesKey = "vaulted_music_favorites";
  const read = (name, fallback) => {
    try { return JSON.parse(localStorage.getItem(name)) ?? fallback; } catch { return fallback; }
  };
  const save = (name, value) => { try { localStorage.setItem(name, JSON.stringify(value)); } catch {} };
  const trackKey = t => String(t.source || "") + ":" + String(t.id);
  const start = (attempt = 0) => {
    const root = window.__vaultedShadowRoot;
    if (!root) { if (attempt < 400) setTimeout(() => start(attempt + 1), 100); return; }
    const style = document.createElement("style");
    style.textContent = `
      .vaulted-music-backdrop{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:#0007;backdrop-filter:blur(5px);padding:16px}
      .vaulted-music-backdrop[hidden]{display:none!important}
      .vaulted-music-panel{width:min(720px,100%);max-height:min(760px,90dvh);display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--border-2,#444);border-radius:20px;background:var(--bg-1-base,#171717);color:var(--text,#eee);box-shadow:0 18px 70px #0008;font:400 14px/1.4 Arial,sans-serif}
      .vaulted-music-panel *{box-sizing:border-box}
      .vaulted-music-panel header,.vaulted-music-panel footer{display:flex;align-items:center;gap:10px;padding:16px 20px;border-bottom:1px solid var(--border-3,#444)}
      .vaulted-music-panel header h2{font-size:22px;font-weight:600;margin:0;flex:1;color:var(--bright-text,#fff)}
      .vaulted-music-panel button,.vaulted-music-panel input{font:inherit;color:inherit}
      .vaulted-music-panel button{cursor:pointer;border:1px solid var(--border-2,#444);border-radius:9px;padding:8px 12px;background:var(--bg-2-base,#222)}
      .vaulted-music-panel button:hover,.vaulted-music-panel button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
      .vaulted-music-panel .vm-body{overflow:auto;min-height:160px;padding:16px 20px}
      .vaulted-music-panel form,.vaulted-music-panel .vm-controls,.vaulted-music-panel .vm-tabs{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .vaulted-music-panel input[type=text]{min-width:0;flex:1;border:1px solid var(--border-2,#444);border-radius:9px;padding:9px 12px;background:var(--bg-2-base,#222)}
      .vaulted-music-panel .vm-tabs{margin:14px 0}
      .vaulted-music-panel .vm-list{display:grid;gap:7px}
      .vaulted-music-panel .vm-track{display:flex;align-items:center;gap:8px;padding:8px;border-radius:10px;background:var(--bg-2-base,#222)}
      .vaulted-music-panel .vm-track img,.vaulted-music-panel .vm-art{width:42px;height:42px;border-radius:7px;object-fit:cover;background:var(--bg-3-base,#333);flex:none}
      .vaulted-music-panel .vm-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}
      .vaulted-music-panel small{display:block;color:var(--text-muted,#aaa)}
      .vaulted-music-panel footer{border-bottom:0;border-top:1px solid var(--border-3,#444);flex-wrap:wrap}
      .vaulted-music-panel .vm-now{flex:1;min-width:100px}
      .vaulted-music-panel input[type=range]{accent-color:var(--accent);min-width:70px}
      .vaulted-music-panel .vm-progress{width:100%}
      .vaulted-music-panel .vm-status{color:var(--text-muted,#aaa);margin:10px 0}
      .vaulted-music-panel details{margin:12px 0}.vaulted-music-panel summary{cursor:pointer}
    `;
    root.append(style);
    const backdrop = document.createElement("div");
    backdrop.className = "vaulted-music-backdrop";
    backdrop.hidden = true;
    backdrop.innerHTML = `<section class="vaulted-music-panel" role="dialog" aria-modal="true" aria-label="Music">
      <header><h2>Music</h2><button data-close aria-label="Close music">Close</button></header>
      <div class="vm-body">
        <form data-search><input type="text" aria-label="Search music" placeholder="Search tracks"><button>Search</button></form>
        <details><summary>Music source</summary>
          <form data-source><input type="text" aria-label="Cherri music API origin" placeholder="Your Cherri API origin (https://…)"><button>Save</button></form>
          <small>Use a public Cherri-compatible music API, or open local audio files.</small>
        </details>
        <div class="vm-tabs"><button data-tab="results" aria-pressed="true">Results</button><button data-tab="queue">Queue</button><button data-tab="favorites">Favorites</button>
          <button data-local>Open audio files</button><input data-files type="file" accept="audio/*" multiple hidden></div>
        <p class="vm-status" role="status"></p><div class="vm-list"></div>
      </div>
      <footer>
        <div class="vm-now"><strong data-title>Nothing playing</strong><small data-artist></small></div>
        <div class="vm-controls"><button data-prev aria-label="Previous">‹</button><button data-play>Play</button><button data-next aria-label="Next">›</button>
          <button data-shuffle aria-pressed="false">Shuffle</button><button data-repeat aria-pressed="false">Repeat</button></div>
        <input class="vm-progress" data-progress type="range" min="0" max="100" value="0" aria-label="Playback position">
        <small>Volume</small><input data-volume type="range" min="0" max="1" step=".01" value=".7" aria-label="Volume">
      </footer><audio preload="metadata"></audio>
    </section>`;
    root.append(backdrop);
    const $ = selector => backdrop.querySelector(selector);
    const audio = $("audio"), list = $(".vm-list"), status = $(".vm-status");
    let origin = read(key, window.location.origin), favorites = read(favoritesKey, []), results = [], queue = [], index = -1;
    let tab = "results", shuffle = false, repeat = false, request = 0, previousFocus;
    audio.volume = .7;
    $("[data-source] input").value = origin;
    const setStatus = message => { status.textContent = message; };
    const sourceUrl = track => {
      if (track.localUrl) return track.localUrl;
      if (!origin) return "";
      const url = new URL("/api/music/stream", origin);
      for (const field of ["id", "source", "isrc", "title", "artist", "duration"]) {
        if (track[field] != null) url.searchParams.set(field, String(track[field]));
      }
      return url.href;
    };
    const render = () => {
      list.replaceChildren();
      const tracks = tab === "queue" ? queue : tab === "favorites" ? favorites : results;
      backdrop.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tab === tab)));
      for (const track of tracks) {
        const row = document.createElement("div"); row.className = "vm-track";
        const art = track.artwork ? document.createElement("img") : document.createElement("div");
        art.className = "vm-art";
        if (track.artwork) { art.src = track.artwork; art.alt = ""; }
        const name = document.createElement("div"); name.className = "vm-name";
        const title = document.createElement("strong"); title.textContent = track.title || "Untitled";
        const artist = document.createElement("small"); artist.textContent = track.artist || "Unknown artist";
        name.append(title, artist);
        const play = document.createElement("button"); play.textContent = "Play";
        play.onclick = () => {
          if (tab === "queue") index = queue.indexOf(track);
          else { queue = [...tracks]; index = queue.indexOf(track); }
          load();
        };
        const fav = document.createElement("button"); fav.textContent = "★"; fav.title = "Toggle favorite";
        const isFav = () => favorites.some(t => trackKey(t) === trackKey(track));
        fav.setAttribute("aria-pressed", String(isFav()));
        fav.onclick = () => {
          favorites = isFav() ? favorites.filter(t => trackKey(t) !== trackKey(track)) : [...favorites, track];
          save(favoritesKey, favorites.filter(t => !t.localUrl)); render();
        };
        row.append(art, name, play, fav); list.append(row);
      }
    };
    const load = () => {
      const track = queue[index]; if (!track) return;
      const url = sourceUrl(track);
      if (!url) { setStatus("Connect a music source or open a local audio file."); return; }
      $("[data-title]").textContent = track.title || "Untitled";
      $("[data-artist]").textContent = track.artist || "Unknown artist";
      audio.src = url; audio.play().catch(() => setStatus("Playback unavailable for this track."));
    };
    const next = () => {
      if (!queue.length) return;
      index = shuffle && queue.length > 1 ? (index + 1 + Math.floor(Math.random() * (queue.length - 1))) % queue.length : (index + 1) % queue.length;
      load();
    };
    $("[data-play]").onclick = () => {
      if (!audio.src) { if (queue.length) { index = Math.max(0, index); load(); } return; }
      if (audio.paused) audio.play().catch(() => setStatus("Playback unavailable.")); else audio.pause();
    };
    $("[data-next]").onclick = next;
    $("[data-prev]").onclick = () => { if (audio.currentTime > 3) audio.currentTime = 0; else if (queue.length) { index = (index - 1 + queue.length) % queue.length; load(); } };
    $("[data-shuffle]").onclick = e => { shuffle = !shuffle; e.currentTarget.setAttribute("aria-pressed", String(shuffle)); };
    $("[data-repeat]").onclick = e => { repeat = !repeat; e.currentTarget.setAttribute("aria-pressed", String(repeat)); };
    audio.onended = () => { if (repeat) { audio.currentTime = 0; audio.play().catch(() => {}); } else if (index + 1 < queue.length || shuffle) next(); };
    audio.onplay = () => { $("[data-play]").textContent = "Pause"; };
    audio.onpause = () => { $("[data-play]").textContent = "Play"; };
    audio.ontimeupdate = () => { $("[data-progress]").value = Number.isFinite(audio.duration) && audio.duration ? audio.currentTime / audio.duration * 100 : 0; };
    $("[data-progress]").oninput = e => { if (Number.isFinite(audio.duration)) audio.currentTime = Number(e.target.value) / 100 * audio.duration; };
    $("[data-volume]").oninput = e => { audio.volume = Number(e.target.value); };
    backdrop.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
    $("[data-local]").onclick = () => $("[data-files]").click();
    $("[data-files]").onchange = e => {
      results = [...e.target.files].map((file, n) => ({ id: Date.now() + n, title: file.name.replace(/\.[^.]+$/, ""), artist: "Local file", localUrl: URL.createObjectURL(file) }));
      tab = "results"; setStatus("Local audio files"); render(); e.target.value = "";
    };
    $("[data-source]").onsubmit = e => {
      e.preventDefault();
      try {
        const value = e.currentTarget.querySelector("input").value.trim();
        const url = new URL(value);
        if (url.protocol !== "https:" && url.hostname !== "localhost") throw Error();
        origin = url.origin; save(key, origin); setStatus("Music source saved.");
      } catch { setStatus("Enter a valid HTTPS backend origin."); }
    };
    $("[data-search]").onsubmit = async e => {
      e.preventDefault();
      const query = e.currentTarget.querySelector("input").value.trim();
      if (!query) return;
      if (!origin) { $("details").open = true; setStatus("Connect your Cherri music backend or open local files."); return; }
      const id = ++request; setStatus("Searching…");
      try {
        const url = new URL("/api/music/search", origin); url.searchParams.set("q", query);
        const response = await fetch(url);
        if (!response.ok) throw Error();
        const data = await response.json(); if (id !== request) return;
        results = Array.isArray(data.items) ? data.items : [];
        tab = "results"; setStatus(results.length ? results.length + " tracks" : "No tracks found."); render();
      } catch { if (id === request) setStatus("Music catalog unavailable. Check the source or open local audio files."); }
    };
    const close = () => { backdrop.hidden = true; previousFocus?.focus?.(); };
    $("[data-close]").onclick = close;
    backdrop.addEventListener("click", e => { if (e.target === backdrop) close(); });
    backdrop.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); close(); } });
    window.addEventListener("vaulted:open-music", () => {
      previousFocus = root.activeElement; backdrop.hidden = false;
      setStatus(origin ? "Search your music catalog or open local audio files." : "Open local audio or connect a music source."); render(); $("[data-close]").focus();
    });
  };
  start();
})();
