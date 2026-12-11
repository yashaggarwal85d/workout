// Data layer: reads the JSON files in /data, writes sessions back to GitHub.
// Without a GitHub token the site still works read-only, and new sessions are
// kept on this device (outbox) until a token is added.

import { BAKED_TOKEN } from "./secret.js";

const LS = {
  token: "gt.token",
  repo: "gt.repo",
  draft: "gt.draft",
  outbox: "gt.outbox",
  metricOutbox: "gt.metricOutbox",
};

const lsGet = (k, d = null) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };

export const store = {
  config: null,
  routineIndex: null,
  routines: {},      // id -> routine
  sessions: [],      // full session objects, newest first
  metrics: null,
  loadedVia: "static",
  error: null,
};

// ---------- settings ----------
// The token baked in at deploy wins; an old token saved on a device (possibly revoked) is cleared.
if (BAKED_TOKEN) { try { localStorage.removeItem(LS.token); } catch {} }
export function getToken() { return BAKED_TOKEN || lsGet(LS.token, "") || ""; }
export const isBaked = () => !!BAKED_TOKEN;
export function setToken(t) { lsSet(LS.token, t ? t.trim() : null); }
export function getRepo() {
  const saved = lsGet(LS.repo);
  const def = (store.config && store.config.github) || { owner: "yashaggarwal85d", repo: "workout", branch: "main" };
  return { ...def, ...(saved || {}) };
}
export function setRepo(r) { lsSet(LS.repo, r); }

// ---------- draft ----------
export const getDraft = () => lsGet(LS.draft);
export const setDraft = (d) => lsSet(LS.draft, d);
export const clearDraft = () => lsSet(LS.draft, null);

// ---------- outbox (sessions not yet on GitHub) ----------
export const getOutbox = () => lsGet(LS.outbox, []);
const setOutbox = (o) => lsSet(LS.outbox, o);
export const getMetricOutbox = () => lsGet(LS.metricOutbox, []);
const setMetricOutbox = (o) => lsSet(LS.metricOutbox, o);

// ---------- GitHub API ----------
const API = "https://api.github.com";
async function gh(path, opts = {}) {
  const token = getToken();
  const res = await fetch(API + path, {
    ...opts,
    headers: {
      Accept: opts.raw ? "application/vnd.github.raw+json" : "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...(opts.body ? { "Content-Type": "application/json" } : {}),
    },
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    let msg = res.status + "";
    try { const j = await res.json(); msg += " " + (j.message || ""); } catch {}
    const err = new Error(msg); err.status = res.status; throw err;
  }
  return opts.raw ? res.text() : res.json();
}

async function readRemote(path, ref) {
  const { owner, repo, branch } = getRepo();
  const txt = await gh(`/repos/${owner}/${repo}/contents/${path}?ref=${encodeURIComponent(ref || branch)}`, { raw: true });
  return txt == null ? null : JSON.parse(txt);
}

async function readStatic(path) {
  const res = await fetch(`./${path}?t=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

async function readJSON(path) {
  if (getToken()) {
    try { const v = await readRemote(path); store.loadedVia = "github"; return v; }
    catch (e) { if (e.status === 401) store.error = BAKED_TOKEN ? "GitHub rejected the built-in WRITE_TOKEN (expired or revoked?). Make a new token, update the WRITE_TOKEN secret, and tell Claude to redeploy." : "Your GitHub token was rejected. Check it in Settings."; }
  }
  return readStatic(path);
}

// Commit several files in one commit, on top of the latest branch head.
// `build(readAtHead)` returns [{path, content}] and may read files at that head.
async function commitFiles(message, build, attempt = 0) {
  const { owner, repo, branch } = getRepo();
  const base = `/repos/${owner}/${repo}`;
  const ref = await gh(`${base}/git/ref/heads/${branch}`);
  if (!ref) throw new Error(`Branch "${branch}" not found in ${owner}/${repo}`);
  const head = ref.object.sha;
  const commit = await gh(`${base}/git/commits/${head}`);
  const files = await build((p) => readRemote(p, head));
  const tree = await gh(`${base}/git/trees`, {
    method: "POST",
    body: JSON.stringify({
      base_tree: commit.tree.sha,
      tree: files.map((f) => ({ path: f.path, mode: "100644", type: "blob", content: f.content })),
    }),
  });
  const next = await gh(`${base}/git/commits`, {
    method: "POST",
    body: JSON.stringify({ message, tree: tree.sha, parents: [head] }),
  });
  try {
    await gh(`${base}/git/refs/heads/${branch}`, { method: "PATCH", body: JSON.stringify({ sha: next.sha }) });
  } catch (e) {
    if (e.status === 422 && attempt < 3) return commitFiles(message, build, attempt + 1); // someone pushed meanwhile
    throw e;
  }
  return next.sha;
}

const pretty = (o) => JSON.stringify(o, null, 2) + "\n";

// ---------- load everything ----------
export async function loadAll() {
  store.error = null;
  store.config = (await readStatic("data/config.json")) || {};
  const [ri, sIdx, metrics] = await Promise.all([
    readJSON("data/routines/index.json"),
    readJSON("data/sessions/index.json"),
    readJSON("data/metrics.json"),
  ]);
  store.routineIndex = ri || { current: null, versions: [] };
  const routines = await Promise.all(store.routineIndex.versions.map((v) => readJSON(`data/routines/${v.id}.json`)));
  store.routines = {};
  routines.forEach((r) => { if (r) store.routines[r.id] = r; });
  const years = (sIdx && sIdx.years) || [];
  const lists = await Promise.all(years.map((y) => readJSON(`data/sessions/${y}.json`)));
  let all = lists.flatMap((l) => (l && l.sessions) || []);
  // local, not-yet-synced sessions win over remote copies
  const ob = getOutbox();
  const ids = new Set(ob.map((s) => s.id));
  all = all.filter((s) => !ids.has(s.id)).concat(ob.map((s) => ({ ...s, _local: true })));
  all.sort((a, b) => (a.date === b.date ? (b.id > a.id ? 1 : -1) : a.date < b.date ? 1 : -1));
  store.sessions = all;
  store.metrics = metrics || { groups: [], definitions: {}, entries: [], checkups: [] };
  const mob = getMetricOutbox();
  if (mob.length) store.metrics.entries = store.metrics.entries.concat(mob.map((e) => ({ ...e, _local: true })));
  return store;
}

// ---------- save a session ----------
export async function saveSession(session) {
  const clean = JSON.parse(JSON.stringify(session));
  delete clean._local;
  // keep locally first so nothing is ever lost
  const ob = getOutbox().filter((s) => s.id !== clean.id);
  ob.push(clean);
  setOutbox(ob);
  upsertLocal(clean, true);
  if (!getToken()) return { synced: false, reason: "no-token" };
  try { await flushOutbox(); return { synced: true }; }
  catch (e) { return { synced: false, reason: e.message }; }
}

export async function deleteSession(id) {
  setOutbox(getOutbox().filter((s) => s.id !== id));
  const s = store.sessions.find((x) => x.id === id);
  store.sessions = store.sessions.filter((x) => x.id !== id);
  if (!s || s._local || !getToken()) return;
  const year = s.date.slice(0, 4);
  await commitFiles(`Delete session ${id}`, async (read) => {
    const file = (await read(`data/sessions/${year}.json`)) || { sessions: [] };
    file.sessions = file.sessions.filter((x) => x.id !== id);
    return [{ path: `data/sessions/${year}.json`, content: pretty(file) }];
  });
}

function upsertLocal(s, local) {
  store.sessions = store.sessions.filter((x) => x.id !== s.id);
  store.sessions.push(local ? { ...s, _local: true } : s);
  store.sessions.sort((a, b) => (a.date === b.date ? (b.id > a.id ? 1 : -1) : a.date < b.date ? 1 : -1));
}

export async function flushOutbox() {
  const ob = getOutbox();
  const mob = getMetricOutbox();
  if ((!ob.length && !mob.length) || !getToken()) return 0;
  const byYear = {};
  ob.forEach((s) => { (byYear[s.date.slice(0, 4)] ||= []).push(s); });
  const parts = [];
  if (ob.length) parts.push(ob.length === 1 ? `Log session ${ob[0].date} (${ob[0].title})` : `Log ${ob.length} sessions`);
  if (mob.length) parts.push(`add ${mob.length} metric reading${mob.length > 1 ? "s" : ""}`);
  await commitFiles(parts.join(", "), async (read) => {
    const out = [];
    if (ob.length) {
      const idx = (await read("data/sessions/index.json")) || { years: [] };
      for (const [y, list] of Object.entries(byYear)) {
        const file = (await read(`data/sessions/${y}.json`)) || { year: +y, sessions: [] };
        const ids = new Set(list.map((s) => s.id));
        file.sessions = file.sessions.filter((s) => !ids.has(s.id)).concat(list);
        file.sessions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1));
        out.push({ path: `data/sessions/${y}.json`, content: pretty(file) });
        if (!idx.years.includes(+y)) idx.years.push(+y);
      }
      idx.years.sort();
      out.push({ path: "data/sessions/index.json", content: pretty(idx) });
    }
    if (mob.length) {
      const m = (await read("data/metrics.json")) || { groups: [], definitions: {}, entries: [] };
      for (const e of mob) {
        const same = m.entries.find((x) => x.date === e.date && x.source === e.source);
        if (same) Object.assign(same.values, e.values);
        else m.entries.push({ date: e.date, source: e.source, values: e.values });
      }
      m.entries.sort((a, b) => (a.date < b.date ? -1 : 1));
      out.push({ path: "data/metrics.json", content: pretty(m) });
    }
    return out;
  });
  setOutbox([]);
  setMetricOutbox([]);
  store.sessions = store.sessions.map((s) => { const c = { ...s }; delete c._local; return c; });
  if (store.metrics) store.metrics.entries.forEach((e) => delete e._local);
  return ob.length + mob.length;
}

export async function addMetricReading(date, values) {
  const e = { date, source: "Logged in app", values };
  const mob = getMetricOutbox();
  mob.push(e);
  setMetricOutbox(mob);
  store.metrics.entries.push({ ...e, _local: true });
  if (!getToken()) return { synced: false, reason: "no-token" };
  try { await flushOutbox(); return { synced: true }; }
  catch (err) { return { synced: false, reason: err.message }; }
}

export async function testConnection() {
  const { owner, repo } = getRepo();
  const r = await gh(`/repos/${owner}/${repo}`);
  if (!r) throw new Error(`Can't see ${owner}/${repo} with this token`);
  if (!r.permissions || !r.permissions.push) throw new Error("Token can read but not write. Give it Contents: Read and write.");
  return r.full_name;
}
