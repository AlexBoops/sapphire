// SharedWorker endpoint discovery used by the existing "ld" probe message.
// This intentionally checks for the Wisp server hello frame, not just a
// successful WebSocket handshake.
const WISP_ENDPOINTS = [
  "wss://wisp.mercurywork.shop/",
  "wss://lunaar.org/wisp/",
  "wss://pgis-wisp.joytree.site/",
  "wss://girlspreples.org/wi/",
  "wss://boxcasa.net/wi/",
  "wss://api.scvmath.org/wi/",
  "wss://kristenblackburnvolleyballcamps.com/socket/",
  "wss://southpadreislandkiteboarding.com/socket/",
  "wss://shop.kristenblackburnvolleyballcamps.com/wi/",
  "wss://learn.southpadreislandkiteboarding.com/wi/",
  "wss://bananadogstore.com/socket/",
  "wss://aplusmartialarts-templehills.com/socket/",
  "wss://actingoutdoor.com/socket/",
  "wss://restorecounselingcenter.org/socket/",
  "wss://fern.best/socket/",
  "wss://fern.best/wisp/",
];

const PROBE_TIMEOUT_MS = 6000;
const CACHE_TTL_MS = 10 * 60 * 1000;
const ports = new Set();
let state = { ok: [], bad: [], done: false, at: 0 };
let probing = false;

function publish(port) {
  try {
    port.postMessage({ ld: "wisps", ok: [...state.ok], bad: [...state.bad], done: state.done });
  } catch {
    ports.delete(port);
  }
}

function publishAll() {
  for (const port of ports) publish(port);
}

function isWispHello(data) {
  if (!(data instanceof ArrayBuffer) && !ArrayBuffer.isView(data)) return false;
  const bytes = data instanceof ArrayBuffer
    ? new Uint8Array(data)
    : new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  if (bytes.length < 5 || bytes[0] !== 3) return false;
  return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(1, true) === 0;
}

function probe(endpoint) {
  return new Promise((resolve) => {
    let socket;
    let settled = false;
    const finish = (healthy) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { socket?.close(); } catch { /* The socket may already be closed. */ }
      resolve(healthy);
    };
    const timer = setTimeout(() => finish(false), PROBE_TIMEOUT_MS);

    try {
      socket = new WebSocket(endpoint);
      socket.binaryType = "arraybuffer";
      socket.onmessage = async ({ data }) => {
        try {
          if (data instanceof Blob) data = await data.arrayBuffer();
          finish(isWispHello(data));
        } catch {
          finish(false);
        }
      };
      socket.onerror = () => finish(false);
      socket.onclose = () => finish(false);
    } catch {
      finish(false);
    }
  });
}

async function discover() {
  if (probing || (state.done && Date.now() - state.at < CACHE_TTL_MS)) return;
  probing = true;
  state = { ok: [], bad: [], done: false, at: Date.now() };
  publishAll();

  try {
    for (const endpoint of WISP_ENDPOINTS) {
      (await probe(endpoint) ? state.ok : state.bad).push(endpoint);
      publishAll();
    }
  } finally {
    state.done = true;
    state.at = Date.now();
    probing = false;
    publishAll();
  }
}

self.addEventListener("connect", (event) => {
  const port = event.ports?.[0];
  if (!port) return;
  ports.add(port);
  port.onmessage = ({ data }) => {
    if (data?.ld !== "probe") return;
    publish(port);
    void discover();
  };
  port.start?.();
});
