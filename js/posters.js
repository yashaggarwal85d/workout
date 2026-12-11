// Yash's own poster images and lines. Stored only on this device (IndexedDB + localStorage), never uploaded.
const DB = "ironlog-posters", STORE = "img";
function open() {
  return new Promise((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: "id" }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
}
async function tx(mode, fn) { const db = await open(); return new Promise((res, rej) => { const t = db.transaction(STORE, mode); const out = fn(t.objectStore(STORE)); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); }); }

let cache = null; // [{id, url}]
export async function listPosters() {
  if (cache) return cache;
  try {
    const all = await new Promise(async (res, rej) => { const db = await open(); const r = db.transaction(STORE).objectStore(STORE).getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    cache = all.sort((a, b) => a.added - b.added).map((p) => ({ id: p.id, url: URL.createObjectURL(p.blob) }));
  } catch { cache = []; }
  return cache;
}
async function shrink(file) {
  // keep storage small: max 1400px on the long side, JPEG
  const img = await createImageBitmap(file).catch(() => null);
  if (!img) return file;
  const k = Math.min(1, 1400 / Math.max(img.width, img.height));
  const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return new Promise((r) => c.toBlob((b) => r(b || file), "image/jpeg", .85));
}
export async function addPosters(files) {
  for (const f of files) { const blob = await shrink(f); await tx("readwrite", (s) => s.put({ id: Date.now() + "-" + Math.random().toString(36).slice(2, 7), blob, added: Date.now() })); }
  cache = null; return listPosters();
}
export async function removePoster(id) { await tx("readwrite", (s) => s.delete(id)); cache = null; return listPosters(); }

const LK = "gt.lines";
export function getLines() { try { return JSON.parse(localStorage.getItem(LK)) || []; } catch { return []; } }
export function setLines(l) { localStorage.setItem(LK, JSON.stringify(l)); }

export const DEFAULT_LINES = [
  "Steel is not born. It is beaten into shape.",
  "No one is coming to save you. Pick up the iron.",
  "Forged in silence. Proven under the bar.",
  "Pain is the toll. Pay it and walk on.",
  "Bleed in the forge so you never break in the field.",
  "The weight remembers who showed up.",
  "Rise before the doubt does.",
  "Every rep is a vow kept.",
  "Be the storm the soft man fears.",
  "They will not sing of the days you rested.",
  "The blade is sharpened one stroke at a time.",
];
export const REST_LINES = [
  "Even the sharpest blade rests in its sheath.",
  "Recover like it is your duty. It is.",
  "The wolf rests. The wolf does not stop hunting.",
  "Mend the armour. Tomorrow there is war.",
];
