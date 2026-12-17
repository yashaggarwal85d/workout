import {
  store, isBaked, loadAll, saveSession, deleteSession, flushOutbox, addMetricReading, testConnection,
  getToken, setToken, getRepo, setRepo, getDraft, setDraft, clearDraft, getOutbox, getMetricOutbox,
} from "./store.js";
import { initFx, setMode, burst, frontFx, reveal, shake, countUp } from "./fx.js";
import { RACK, GEAR, ORBIT, barcode, wave } from "./art.js";
import { DEMOS, demosForText } from "./demos.js";
import * as BS from "./bodystats.js";
import { forecast, step } from "./forecast.js";
const howT = (t) => (demosForText(t).length ? `<button class="howbtn mini" data-act="how" data-fin="${esc(t)}" aria-label="How to do it">▶</button>` : "");
import { WARRIORS, QUOTES, REST_QUOTES, OWN } from "./gallery.js";
import { listPosters, addPosters, removePoster, getLines, setLines, DEFAULT_LINES, REST_LINES } from "./posters.js";
let POSTERS = [];

// ---------- helpers ----------
const PAD = (n) => String(n).padStart(2, "0");
const ymd = (d) => `${d.getFullYear()}-${PAD(d.getMonth() + 1)}-${PAD(d.getDate())}`;
const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const monday = (s) => addDays(s, -((parse(s).getDay() + 6) % 7));
const today = () => ymd(new Date());
const DOW = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const WEEK = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nice = (s, o = { day: "numeric", month: "short" }) => parse(s).toLocaleDateString(undefined, o);
const num = (v) => { const n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : 0; };
const fmt = (n, d = 1) => (Math.round(n * 10 ** d) / 10 ** d).toLocaleString(undefined, { maximumFractionDigits: d });
const e1rm = (w, r) => (w > 0 && r > 0 ? w * (1 + Math.min(r, 15) / 30) : 0);
const PC = ["var(--acid)"];
const $ = (s, el = document) => el.querySelector(s);

const ICON = {
  home: '<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>',
  routine: '<path d="M4 4h16v4H4zM4 10h16v4H4zM4 16h10v4H4z"/>',
  log: '<path d="M2 10h3V7h3v10H5v-3H2zM22 10h-3V7h-3v10h3v-3h3zM8 11h8v2H8z"/>',
  history: '<path d="M4 3h16v18H4zM8 7h8M8 11h8M8 15h5" fill="none" stroke="currentColor" stroke-width="3"/>',
  progress: '<path d="M3 20 9 13l4 4 8-11" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>',
  body: '<path d="M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM5 9h14v3h-4.5v10h-3v-5h-3v5h-3V12H5z"/>',
  gear: '<circle cx="12" cy="12" r="5.5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M10.5 1h3v4h-3zM10.5 19h3v4h-3zM1 10.5h4v3H1zM19 10.5h4v3h-4zM3.7 5.8l2.1-2.1 2.8 2.8-2.1 2.1zM15.4 17.5l2.1-2.1 2.8 2.8-2.1 2.1zM3.7 18.2l2.8-2.8 2.1 2.1-2.8 2.8zM15.4 6.5l2.8-2.8 2.1 2.1-2.8 2.8z"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICON[k]}</svg>`;


// ---------- routine lookups ----------
function routineFor(date) {
  const vs = (store.routineIndex && store.routineIndex.versions) || [];
  const hit = vs.find((v) => v.from <= date && (!v.to || date <= v.to));
  const id = hit ? hit.id : (vs.some((v) => v.from > date) ? vs[0].id : store.routineIndex.current);
  return store.routines[id] || store.routines[store.routineIndex.current];
}
const currentRoutine = () => store.routines[store.routineIndex.current];
const planFor = (date) => { const r = routineFor(date); return r ? r.schedule[DOW[parse(date).getDay()]] : null; };
const dayDef = (r, key) => (r && r.days[key]) || null;
function exName(id) {
  for (const r of Object.values(store.routines)) for (const d of Object.values(r.days)) for (const e of d.exercises || []) if (e.id === id) return e.name;
  for (const s of store.sessions) for (const e of s.exercises || []) if (e.id === id) return e.name;
  return id;
}

// ---------- stats ----------
const routineStart = () => (store.routineIndex.versions[0] || {}).from || today();
// A lift day in the past (since the routine started) with no session logged.
function isMissed(ds, t, by) {
  if (ds >= t || ds < routineStart()) return false;
  const dd = dayDef(routineFor(ds), planFor(ds));
  if (!dd || dd.rest) return false;
  return !(by[ds] || []).some(isActive);
}
const doneSets = (s) => (s.exercises || []).flatMap((e) => e.sets.filter((x) => x.done));
const isLift = (s) => !s.rest && doneSets(s).length > 0;
const isActive = (s) => isLift(s) || (s.rest && (Object.values(s.restItems || {}).some(Boolean) || num(s.cardioMin) > 0));
const volume = (s) => doneSets(s).reduce((a, x) => a + num(x.kg) * num(x.reps), 0);
const bestOf = (e) => e.sets.filter((x) => x.done).reduce((b, x) => Math.max(b, e1rm(num(x.kg), num(x.reps))), 0);

let _prCache = null;
function prData() {
  if (_prCache) return _prCache;
  const best = {}, bySession = {}, timeline = {};
  const chron = store.sessions.slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1));
  for (const s of chron) {
    bySession[s.id] = [];
    for (const e of s.exercises || []) {
      const b = bestOf(e);
      if (!b) continue;
      (timeline[e.id] ||= []).push({ date: s.date, id: s.id, v: b });
      if (best[e.id] && b > best[e.id].v + 0.01) bySession[s.id].push({ id: e.id, v: b, prev: best[e.id].v });
      if (!best[e.id] || b > best[e.id].v) best[e.id] = { v: b, date: s.date };
    }
  }
  return (_prCache = { best, bySession, timeline });
}
const invalidate = () => { _prCache = null; };

function sessionsByDate() { const m = {}; for (const s of store.sessions) (m[s.date] ||= []).push(s); return m; }

function dayStreak() {
  const by = sessionsByDate();
  let d = today(), n = 0;
  if (!(by[d] || []).some(isActive)) d = addDays(d, -1);
  while ((by[d] || []).some(isActive)) { n++; d = addDays(d, -1); }
  return n;
}
function liftDaysInWeek(mon) {
  const set = new Set();
  for (const s of store.sessions) if (s.date >= mon && s.date <= addDays(mon, 6) && isLift(s)) set.add(s.date);
  return set.size;
}
function weekStreak() {
  const goal = (store.config && store.config.weeklyLiftGoal) || 5;
  let mon = monday(today()), n = 0;
  if (liftDaysInWeek(mon) >= goal) n++;
  mon = addDays(mon, -7);
  while (liftDaysInWeek(mon) >= goal) { n++; mon = addDays(mon, -7); }
  return n;
}
function blockWeek(date) {
  const start = store.config && store.config.blockStart;
  if (!start || date < start) return 0;
  const every = (currentRoutine() && currentRoutine().deload && currentRoutine().deload.every) || 8;
  return (Math.floor(daysBetween(start, date) / 7) % every) + 1;
}

// ---------- draft ----------
function newDraft(date, key) {
  const r = routineFor(date);
  key = key || planFor(date) || "rest";
  const d = dayDef(r, key);
  const prev = store.sessions.find((s) => s.date === date && s.day === key);
  if (prev) return JSON.parse(JSON.stringify({ ...prev, _editing: true }));
  return {
    id: date, date, routine: r.id, day: key, title: d.name + (d.sub ? " " + d.sub : ""),
    rest: !!d.rest, startedAt: new Date().toISOString(),
    warmup: {}, cooldown: {}, restItems: {}, cardioMin: "",
    exercises: (d.exercises || []).map((e) => ({ id: e.id, name: e.name, target: { sets: e.sets, reps: e.reps }, sets: Array.from({ length: e.sets }, () => ({ kg: "", reps: "", done: false })) })),
    finisher: false, energy: null, notes: "",
  };
}
function lastSetsFor(exId, before) {
  for (const s of store.sessions) {
    if (s.date >= before) continue;
    const e = (s.exercises || []).find((x) => x.id === exId);
    if (e && e.sets.some((x) => x.done)) return e.sets.filter((x) => x.done);
  }
  return null;
}

// ---------- rendering infra ----------
const app = () => $("#app");
let route = { name: "home", args: [] };
function parseRoute() {
  const h = location.hash.replace(/^#\/?/, "");
  const [name, ...args] = h.split("/").filter(Boolean);
  route = { name: name || "home", args: args.map(decodeURIComponent) };
}
function navHTML() {
  const items = [["home", "Home"], ["routine", "Routine"], ["log", "Log"], ["history", "History"], ["progress", "Progress"], ["body", "Body"]];
  const on = route.name === "session" ? "history" : route.name === "metric" || route.name === "checkup" ? "body" : route.name;
  return items.map(([k, l]) => `<a href="#/${k}" class="${k === "log" ? "log " : ""}${on === k ? "on" : ""}" ${on === k ? 'aria-current="page"' : ""}>${icon(k)}<span>${l}</span></a>`).join("");
}
function topbar(extra = "") {
  return `<div class="topbar"><a class="logo" href="#/home">IRONLOG <span>/ 01</span><i class="jp">鉄の記録</i></a><span class="sp"></span>${extra}<a class="pill" href="#/log">Train ↗</a></div>`;
}
function syncBanner() {
  const n = getOutbox().length + getMetricOutbox().length;
  let h = "";
  if (store.error) h += `<div class="banner bad">${esc(store.error)}${isBaked() ? "" : ``}</div>`;
  if (n) h += `<div class="banner"><span>${n} item${n > 1 ? "s" : ""} saved on this device only</span>${getToken() ? `<button class="btn sm dark" data-act="sync">Sync now</button>` : ``}</div>`;
  return h;
}
function toast(msg, bad) {
  const t = document.createElement("div");
  t.className = "toast" + (bad ? " bad" : "");
  t.setAttribute("role", "status");
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

const VIEWS = {};
function render() {
  parseRoute();
  $("#nav").innerHTML = navHTML();
  if (route.name === "settings") { location.replace("#/home"); route.name = "home"; }
  const v = VIEWS[route.name] || VIEWS.home;
  app().innerHTML = v(...route.args);
  document.body.classList.toggle("notlog", route.name !== "log");
  const restDay = route.name === "home" && (dayDef(routineFor(today()), planFor(today())) || {}).rest;
  setMode(restDay ? "snow" : "embers");
  addJP(app());
  reveal(app()); countUp(app());
  if (route.name !== "log") stopClock();
  else startClock();
}

// Decorative Japanese captions under headings (aesthetic only).
const JP = { "Today's plan": "今日の稽古", "Your numbers": "数字", "This week": "今週", "Body": "身体", "Readout": "所見", "Ideal": "理想", "Checkup": "健診", "Records": "記録", "Last session": "前回", "History": "履歴", "Progress": "進歩", "Settings": "設定", "Customize": "設定", "The week": "一週間", "Routine history": "過去の計画", "Warm-up": "準備", "Cool-down": "整理", "Your posters": "ポスター", "Your lines": "言葉", "System status": "状態", "Armory": "武器庫", "Warriors": "戦士" };
const TAG = { "History": "LOG.ARCHIVE", "Progress": "STRENGTH.CURVE", "Body": "BIO.METRICS", "Settings": "CONFIG", "Customize": "CONFIG", "The week": "SCHEDULE", "Routine history": "VERSIONS" };
function addJP(root) {
  root.querySelectorAll(".sec > h2").forEach((h, i) => {
    const t = (h.firstChild && h.firstChild.textContent || "").trim();
    if (TAG[t] && !h.previousElementSibling) h.insertAdjacentHTML("beforebegin", `<div class="hudtag" aria-hidden="true"><span>SYS/${TAG[t]}</span>${barcode(t.length * 13)}<span>${PAD(i + 1)} / 鉄</span></div>`);
  });
  root.querySelectorAll(".sechead h2, .sec > h2, .card > h2").forEach((h) => {
    const t = (h.firstChild && h.firstChild.textContent || "").trim();
    if (JP[t] && !h.querySelector(".jp")) h.insertAdjacentHTML("beforeend", `<span class="jp" aria-hidden="true">${JP[t]}</span>`);
  });
}

// ---------- HOME ----------
const SIGIL = `<svg class="sigil" viewBox="0 0 200 200" fill="none" stroke="#ebe3d2" aria-hidden="true"><circle cx="100" cy="100" r="92" stroke-width="1.5"/><circle cx="100" cy="100" r="80" stroke-width=".8" stroke-dasharray="2 6"/><path d="M100 18v150M92 150h16M80 140h40l-6 6H86zM100 24l6 10v96h-12V34z" stroke-width="2"/><circle cx="100" cy="176" r="6" stroke-width="2"/><path d="M30 100h20M150 100h20M100 8v6" stroke-width="1.5"/></svg>`;
const pick = (arr, seed) => arr[Math.abs(seed) % arr.length];
const daySeed = (d) => { const x = parse(d); return x.getFullYear() * 400 + x.getMonth() * 31 + x.getDate(); };
const secH = (n, title, sub = "", link = "") => `<div class="sechead"><span class="rn">${PAD(n)}</span><h2>${title}</h2>${sub ? `<small>${sub}</small>` : ""}<span class="rule"></span>${link}</div>`;
const HERO_ART = `<svg viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="#0e1116" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M70 78c0-20 13-34 30-34s30 14 30 34"/><path d="M83 78c0-11 7-19 17-19s17 8 17 19"/><path d="M58 98c0-14 10-22 24-22h36c14 0 24 8 24 22 0 30-14 58-42 58S58 128 58 98z" fill="#0e1116"/><path d="M82 112h36M82 126h28" stroke="#ff9e6d" stroke-width="6"/><path d="M22 170h156M34 160v20M166 160v20M44 164v12M156 164v12" stroke-width="6"/><path d="M150 40l8-8M162 52l10-2M146 28l2-10" stroke-width="4"/></svg>`;

// What to lift today, from last time's sets and the rep range.
const SMALL_INC = /\bDB\b|dumbbell|hammer|lateral|rear delt|fly|pullover|step-up|goblet|split squat|single-leg|shrug/i;
function target(ex, date) {
  const last = lastSetsFor(ex.id, date);
  const hi = ex.reps[1];
  if (!last) {
    const F = !ex.bodyweight && forecast(store.sessions, ex, bodyW(), date);
    if (F) return { kg: F.curve[0].kg, text: `First time: start around ${fmt(F.curve[0].kg)} kg (${F.source === "related" ? "from a related lift" : "estimate"}) and adjust so ${ex.reps.join("–")} reps leave 1–2 in the tank`, up: false, last: null, est: true };
    return { kg: "", text: "First time: find a weight you can do for " + (ex.reps[0] === hi ? hi : ex.reps.join("–")) + " clean reps", up: false, last: null };
  }
  const top = Math.max(0, ...last.map((x) => num(x.kg)));
  const hit = last.length >= ex.sets && last.every((x) => num(x.reps) >= hi);
  if (!top) return { kg: "", text: hit ? "Hit every set last time: add a rep or slow the tempo" : `Chase ${hi} reps on every set`, up: hit, last };
  const inc = SMALL_INC.test(ex.name) ? 2 : 2.5;
  return hit ? { kg: top + inc, text: `${fmt(top + inc)} kg (+${inc}): you earned it`, up: true, last } : { kg: top, text: `${fmt(top)} kg again: chase ${hi} reps on every set`, up: false, last };
}
const lastStr = (last) => (last ? last.map((x) => `${x.kg || "BW"}×${x.reps}`).join(" · ") : "first time");

VIEWS.home = () => {
  const t = today(), r = routineFor(t), key = planFor(t), d = dayDef(r, key);
  const draft = getDraft();
  const doneToday = store.sessions.find((s) => s.date === t && isActive(s));
  const goal = (store.config && store.config.weeklyLiftGoal) || 5;
  const mon = monday(t), wk = liftDaysInWeek(mon);
  const streak = dayStreak();
  const bw = blockWeek(t), every = (r.deload && r.deload.every) || 8;
  const pr = prData();
  const recentPRs = store.sessions.filter((s) => daysBetween(s.date, t) <= 30).flatMap((s) => pr.bySession[s.id].map((p) => ({ ...p, date: s.date })));
  const vow = pick(d.rest ? REST_QUOTES : QUOTES, daySeed(t));
  const art = POSTERS.length ? { url: POSTERS[0].url, own: true } : { url: OWN[0].src, own: true };
  const hr = new Date().getHours();
  const startLabel = draft && draft.date === t ? "Continue session" : d.rest ? "Start easy day" : "Start workout";

  let h = topbar() + syncBanner();
  const nLifts = d.rest ? d.items.length : d.exercises.length, nSets = d.rest ? 0 : d.exercises.reduce((a, e) => a + e.sets, 0);
  const words = d.name.toUpperCase();
  h += `<section class="hero2${doneToday ? " done" : ""}">
    <div class="h2top"><span class="lbl">${hr < 12 ? "Morning" : hr < 17 ? "Afternoon" : "Evening"}, ${esc((store.config && store.config.athlete) || "")} / ${nice(t, { weekday: "short", day: "numeric", month: "short" })}</span><span class="lbl">${bw === every ? "Deload week" : bw ? `Block wk ${bw}/${every}` : ""}</span></div>
    <div class="h2grid"><div class="h2txt">
      <p class="jpk" aria-hidden="true">${doneToday ? "完了。" : d.rest ? "休め。整えろ。" : "進め。<em>強くなれ。</em>"}</p>
      <p class="lbl acc">${doneToday ? "Done today ✓" : d.rest ? "Today · rest day" : "Today's workout"}</p>
      <h1 class="slam" style="font-size:min(132px, ${(108 / Math.max(...words.split(" ").map((w) => w.length))).toFixed(2)}cqw)">${esc(words)}<span class="dot">.</span></h1>
      ${d.sub ? `<p class="sub">${esc(d.sub)}</p>` : ""}
      <p class="lede">“${esc(vow.q)}” <span class="by">— ${esc(vow.a)}</span></p>
      <div class="h2meta"><div><b>${nLifts}</b><span>${d.rest ? "tasks" : "lifts"}</span></div>${d.rest ? "" : `<div><b>${nSets}</b><span>sets</span></div>`}<div><b>~${d.rest ? 45 : 60}</b><span>min</span></div></div>
      ${doneToday ? `<a class="btn ghost big" href="#/session/${esc(doneToday.id)}">See today's session ↗</a>` : `<a class="btn go" href="#/log">${startLabel} ↗</a>`}
    </div>
    <div class="h2art artpanel"><div class="aphead"><span>UNIT 鉄-01</span><span>${d.rest ? "RECOVERY MODE" : "SYSTEM OVERVIEW"}</span><span class="rec">● LIVE</span></div>
      <div class="apbody"><span class="tate" aria-hidden="true">${d.rest ? "休息もまた修行" : "鉄は熱いうちに打て"}</span>${ORBIT}<div class="disc${d.rest ? " teal" : ""}${art.own ? " own" : ""}">${art ? `<img src="${art.url}" alt="">` : ""}</div>${RACK}<span class="scan"></span><span class="hand">${d.rest ? "recover hard." : "no excuses."}</span><span class="stampnum">${PAD(new Date().getDate())}</span></div>
      <div class="apfoot">${barcode(daySeed(t))}<label class="addart">+ Your art<input type="file" accept="image/*" multiple data-act="addposter" hidden></label><span>X: ${(daySeed(t) % 9000 / 7).toFixed(2)}<br>Y: -${(daySeed(t) % 7000 / 3).toFixed(2)}</span></div></div>
  </section>`;
  const allDays = [...new Set(WEEK.map((k) => (r.days[r.schedule[k]] || {}).name).filter(Boolean))];
  h += `<div class="band"><div class="marq"><span>${allDays.map(esc).join(" ／ ")} ／ 鍛錬 ／ 根性 ／ 継続は力なり ／&nbsp;</span><span aria-hidden="true">${allDays.map(esc).join(" ／ ")} ／ 鍛錬 ／ 根性 ／ 継続は力なり ／&nbsp;</span></div></div>`;
  if (bw === every && !d.rest) h += `<div class="banner info">Deload week: use ${esc(r.deload.intensity)} and stop well short of failure.</div>`;

  // ---- I. today's plan
  if (d.rest) {
    h += `<section class="sec" data-r>${secH(1, "Today's plan", "easy day")}<div class="plan">${d.items.map((x, i) => `<div class="pl"${demosForText(x).length ? ` data-act="how" data-fin="${esc(x)}"` : ""}><span class="pn">${i + 1}</span><div class="grow"><b>${esc(x)}</b></div>${demosForText(x).length ? `<span class="play" aria-hidden="true">▶</span>` : ""}</div>`).join("")}</div></section>`;
  } else {
    h += `<section class="sec" data-r>${secH(1, "Today's plan", "your targets")}<div class="plan">`;
    d.exercises.forEach((e, i) => {
      const tg = target(e, t);
      h += `<a class="pl" href="#/log" data-act="how" data-id="${esc(e.id)}"><span class="pn">${i + 1}</span><div class="grow"><b>${esc(e.name)}</b><span class="sr">${e.sets} × ${e.reps[0] === e.reps[1] ? e.reps[0] : e.reps.join("–")}${e.heavy ? " · heavy" : ""}${e.note ? " · " + esc(e.note) : ""}</span><span class="lt">Last: ${esc(lastStr(tg.last))}</span></div><span class="play" aria-hidden="true">▶</span><span class="tg${tg.up ? " up" : ""}">${tg.kg ? `${fmt(tg.kg)}<small>kg</small>` : `<small>pick a<br>weight</small>`}${tg.up ? "<i>▲</i>" : ""}</span></a>`;
    });
    h += `</div>${d.finisher ? `<p class="fin">Finisher · ${esc(d.finisher)} <button class="howbtn" data-act="how" data-fin="${esc(d.finisher)}">▶ How</button></p>` : ""}<p class="hint">Tap any lift to see how it's done. Target weight comes from last session: hit the top of the rep range on every set and it goes up.</p></section>`;
  }

  h += telemetry(r, key, t, bw, every);

  // ---- II. numbers
  const lastMon = addDays(mon, -7);
  const volW = store.sessions.filter((s) => s.date >= mon && s.date <= t).reduce((a, s) => a + volume(s), 0);
  const volL = store.sessions.filter((s) => s.date >= lastMon && s.date < mon).reduce((a, s) => a + volume(s), 0);
  const volDelta = volL ? Math.round(((volW - volL) / volL) * 100) : null;
  const act = store.sessions.filter(isActive);
  const monthN = act.filter((s) => s.date.slice(0, 7) === t.slice(0, 7)).length;
  const durs = act.filter((s) => s.durationMin).slice(0, 10).map((s) => s.durationMin);
  const avgDur = durs.length ? Math.round(durs.reduce((a, b) => a + b, 0) / durs.length) : 0;
  const byD = sessionsByDate(), missIn = (a, b) => { let n = 0; for (let d = a; d < t && d <= b; d = addDays(d, 1)) if (isMissed(d, t, byD)) n++; return n; };
  const missW = missIn(mon, t), missM = missIn(t.slice(0, 8) + "01", t), missAll = missIn(routineStart(), t);
  const bestEver = Object.entries(pr.best).sort((a, b) => b[1].v - a[1].v)[0];
  const tile = (val, label, hint, cls = "", extra = "") => `<div class="tile ${cls}"><b ${/^\d+(\.\d+)?$/.test(String(val)) ? `data-count="${val}"` : ""}>${val}</b><span>${label}</span><em>${hint}</em>${extra}</div>`;
  h += `<section class="sec" data-r>${secH(3, "Your numbers")}<div class="tiles six">
    ${tile(streak, "Day streak", streak ? `best ${bestStreak()} days` : "log today to start it", "fire")}
    ${tile(`${wk}/${goal}`, "Lift days this week", wk >= goal ? "week goal hit" : `${goal - wk} to go`, "", `<div class="bar"><i style="width:${Math.min(100, (wk / goal) * 100)}%"></i></div>`)}
    ${tile(fmt(volW / 1000, 1), "Tonnes this week", volDelta == null ? "no data for last week" : `${volDelta >= 0 ? "▲" : "▼"} ${Math.abs(volDelta)}% vs last week`)}
    ${tile(recentPRs.length, "PRs · 30 days", bestEver ? `top lift: ${esc(exName(bestEver[0]))}` : "first ones come fast")}
    ${tile(act.length, "Sessions logged", `${monthN} this month`)}
    ${tile(missW, "Missed this week", missW ? `${missM} this month · ${missAll} since ${nice(routineStart())}` : missM ? `${missM} this month` : "none missed. keep it that way", missW ? "miss" : "")}
  </div></section>`;

  // ---- III. week
  const by = sessionsByDate();
  h += `<section class="sec peach" data-r>${secH(4, "This week", "", `<a class="more" href="#/history">History →</a>`)}<div class="week">`;
  for (let i = 0; i < 7; i++) {
    const ds = addDays(mon, i), k = planFor(ds), dd = dayDef(routineFor(ds), k);
    const ss = (by[ds] || []).filter(isActive);
    const cls = ss.length ? "done" : isMissed(ds, t, by) ? "miss" : "";
    const href = ss.length ? `#/session/${esc(ss[0].id)}` : ds === t ? "#/log" : `#/log/${ds}`;
    h += `<a class="wd ${cls}${ds === t ? " today" : ""}" href="${href}"><span class="d">${WEEK[i]}</span><span class="n">${ss.length ? "✦" : parse(ds).getDate()}</span><span class="t">${dd ? esc(dd.rest ? "Rest" : dd.name.split(" ")[0]) : ""}</span>${cls === "miss" ? `<span class="mx">Missed</span>` : ""}</a>`;
  }
  h += `</div>`;
  const tmr = addDays(t, 1), td = dayDef(routineFor(tmr), planFor(tmr));
  if (td) h += `<p class="upnext"><span>Tomorrow</span> ${esc(td.name)}${td.rest ? " · easy day" : ` · ${td.exercises.length} lifts`}</p>`;
  if (bw) h += `<div class="block">${Array.from({ length: every }, (_, i) => `<i class="${i + 1 < bw ? "past" : ""}${i + 1 === bw ? " cur" : ""}${i + 1 === every ? " dl" : ""}">${i + 1 === every ? "DL" : "W" + (i + 1)}</i>`).join("")}</div><p class="hint">${bw === every ? "Deload week: lighter weights, let the body catch up." : `Training block: ${every - bw} hard week${every - bw > 1 ? "s" : ""} left before the deload.`}</p>`;
  h += `</section>`;

  // ---- IV. body
  const keyMetrics = ["weight", "bodyFat", "muscleMass", "waist", "restingHr", "bpSys"].filter((k) => metricSeries(k).length);
  h += `<section class="sec" data-r>${secH(5, "Body", "", `<a class="more" href="#/body">All metrics →</a>`)}`;
  if (keyMetrics.length) {
    h += `<div class="mgrid">${keyMetrics.slice(0, 4).map((k) => { const def = metricDef(k), ser = metricSeries(k), L = ser[ser.length - 1], P = ser[ser.length - 2], dd = P ? L.y - P.y : 0; return `<a class="metric" href="#/metric/${k}"><div class="k">${esc(def.label)}</div><div class="v">${esc(L.raw)}<small>${esc(def.unit)}</small></div><div class="d ${deltaClass(def, dd)}">${P ? `${dd > 0 ? "▲" : dd < 0 ? "▼" : "■"} ${fmt(Math.abs(dd), 1)} since ${nice(P.d)}` : nice(L.d)}</div>${spark(ser.map((s) => s.y))}</a>`; }).join("")}</div>`;
  } else h += `<div class="empty"><b>No readings yet</b>Send a body report in the Health chat, or <a href="#/body">log your weight</a>.</div>`;
  h += `</section>`;

  // ---- V. records
  h += `<section class="sec" data-r>${secH(6, "Records", recentPRs.length ? "last 30 days" : "all time", `<a class="more" href="#/progress">Progress →</a>`)}`;
  const recs = recentPRs.length ? recentPRs.slice(-5).reverse().map((p) => [p.id, p.v, `+${fmt(p.v - p.prev)}`, p.date]) : Object.entries(pr.best).sort((a, b) => b[1].v - a[1].v).slice(0, 5).map(([id, b]) => [id, b.v, "", b.date]);
  h += recs.length ? `<div class="card y"><ul class="prlist">${recs.map(([id, v, plus, dt]) => `<li><span>${esc(exName(id))}<span class="tiny mute" style="display:block">${nice(dt)}</span></span><span>${fmt(v)} kg ${plus ? `<span class="tiny">${plus}</span>` : ""}</span></li>`).join("")}</ul><p class="hint" style="margin-top:8px">Estimated 1-rep max from your best set.</p></div>` : `<div class="empty"><b>No records yet</b>Every set you log builds your strength history.</div>`;
  h += `</section>`;

  // ---- VI. last session
  const last = store.sessions.find(isActive);
  if (last) h += `<section class="sec" data-r>${secH(7, "Last session")}${sessRow(last)}</section>`;
  h += gallery(t);
  h += armory(r);
  h += `<section class="cta" data-r><span class="ctajp" aria-hidden="true">今日</span><p class="lbl">Ready? <span class="jp">準備はいいか</span></p><h2>Let's make<br>today count<span class="dot">.</span></h2>${doneToday ? `<a class="btn ghost" href="#/history">See your history ↗</a>` : `<a class="btn go" href="#/log">${startLabel} ↗</a>`}<p class="foot">Routine ${esc(r.id)} · <a href="#/routine">see the full plan</a></p></section>`;
  return h;
};
// ---- HUD telemetry: recovery status, terminal log, volume signal, deload warning
const GROUP = { chest: "Chest / Triceps", back: "Back / Biceps", legs: "Quads / Calves", shoulders: "Delts / Core", post: "Glutes / Hams" };
function telemetry(r, key, t, bw, every) {
  const act = store.sessions.filter(isActive);
  const rows = Object.keys(GROUP).filter((k) => r.days[k]).map((k) => {
    const s = act.find((x) => x.day === k), ago = s ? daysBetween(s.date, t) : null;
    const st = ago === 0 ? ["LOADED", "hot"] : ago != null && ago <= 2 ? ["RECOVERING", "warm"] : ["READY", "ok"];
    return `<li class="${st[1]}${k === key ? " now" : ""}"><span>${GROUP[k]}</span><b>${k === key && ago !== 0 ? "TODAY" : st[0]}</b><i style="--p:${ago == null ? 100 : Math.min(100, ago * 25)}%"></i></li>`;
  }).join("");
  const pr = prData();
  const log = [];
  act.slice(0, 4).reverse().forEach((s) => {
    log.push(`${s.date.slice(5)} ${esc(s.title)} · ${doneSets(s).length} sets${volume(s) ? ` · ${fmt(volume(s) / 1000, 1)} t` : ""}`);
    (pr.bySession[s.id] || []).slice(0, 1).forEach((p) => log.push(`<em>PR ▲ ${esc(exName(p.id))} ${fmt(p.v)} kg</em>`));
  });
  if (!log.length) log.push("no sessions on record yet", "awaiting first transmission");
  const tmr = addDays(t, 1), td = dayDef(routineFor(tmr), planFor(tmr));
  const vals = Array.from({ length: 28 }, (_, i) => { const ds = addDays(t, i - 27); return store.sessions.filter((s) => s.date === ds).reduce((a, s) => a + volume(s) + (isActive(s) && !volume(s) ? 800 : 0), 0); });
  const peak = Math.max(...vals);
  const toDl = bw ? (every - bw) * 7 - ((parse(t).getDay() + 6) % 7) : null;
  return `<section class="sec" data-r>${secH(2, "System status", "live from your log")}<div class="hud">
    <div class="panel status"><div class="ph"><span>RECOVERY MATRIX</span><span>回復</span></div><ul>${rows}</ul><p class="pfoot">Ready = 3+ days since you trained it.</p></div>
    <div class="panel term"><div class="ph"><span>IRONLOG_TERMINAL.EXE</span><span class="x">×</span></div><ol>${log.slice(-6).map((l, i) => `<li style="animation-delay:${(0.3 + i * 0.35).toFixed(2)}s">&gt; ${l}</li>`).join("")}<li class="next" style="animation-delay:${(0.3 + Math.min(6, log.length) * 0.35).toFixed(2)}s">&gt; next: ${td ? esc(td.name) : "—"}<span class="cur">_</span></li></ol></div>
    <div class="panel sig"><div class="ph"><span>VOLUME SIGNAL · 28 DAYS</span><span class="rec">● REC</span></div>${wave(vals)}<div class="sigmeta"><div><span>PEAK</span><b>${peak ? fmt(peak / 1000, 1) + " t" : "—"}</b></div><div><span>DAYS ON</span><b>${vals.filter(Boolean).length}/28</b></div><div><span>TODAY</span><b>${vals[27] ? fmt(vals[27] / 1000, 1) + " t" : "—"}</b></div></div></div>
    <div class="panel haz"><div class="stripes"></div><div class="ph"><span>${bw === every ? "DELOAD ACTIVE" : "NEXT DELOAD"}</span><span>警告</span></div><b>${bw === every ? "EASE OFF" : toDl != null ? `${Math.max(0, toDl)} DAYS` : "—"}</b><p class="pfoot">${bw === every ? "Lighter weights this week. Leave reps in the tank." : `Week ${bw || "?"} of ${every}. Push hard while you can.`}</p></div>
  </div></section>`;
}
function gallery(t) {
  const start = daySeed(t) % WARRIORS.length, list = WARRIORS.slice(start).concat(WARRIORS.slice(0, start));
  return `<section class="sec" data-r>${secH(8, "Warriors", "public-domain prints")}<div class="gallery">${POSTERS.map((p, i) => `<div class="print tall own"><img src="${p.url}" alt=""><span class="pn2">YOURS-${PAD(i + 1)}</span><button class="rm" data-act="rmposter" data-id="${esc(p.id)}" aria-label="Remove image">✕</button></div>`).join("")}${OWN.map((w, i) => `<div class="print own${w.tall ? " tall" : ""}"><img src="${esc(w.src)}" alt="${esc(w.title)}" loading="lazy"><span class="pn2">ICON-${PAD(i + 1)}</span><span class="cap"><b>${esc(w.title)}</b></span></div>`).join("")}<label class="print tall addtile"><input type="file" accept="image/*" multiple data-act="addposter" hidden><b>+</b><span>Add your own art<br><small>stays on this device</small></span></label>${list.map((w, i) => `<a class="print${w.tall ? " tall" : ""}" href="${esc(w.url)}" target="_blank" rel="noopener"><img src="${esc(w.src)}" alt="${esc(w.title)}" loading="lazy"><span class="pn2">PRT-${PAD(i + 1)}</span><span class="cap"><b>${esc(w.title)}</b>${esc(w.artist || "")}${w.date ? ` · ${esc(w.date)}` : ""}</span></a>`).join("")}</div><p class="hint">Art: The Met, Open Access (public domain).</p></section>`;
}
function armory(r) {
  const eq = (r.equipment || []).join(" ").toLowerCase();
  const tiles = [["plate", "Barbell + plates", "鉄板"], ["dumbbell", "Dumbbells", "鉄亜鈴"], ["bench", "Flat / incline bench", "台"]];
  if (/rope/.test(eq)) tiles.push(["rope", "Skipping rope", "縄跳び"]);
  return `<section class="sec" data-r>${secH(9, "Armory", "your home gym")}<div class="armory">${tiles.map(([k, l, jp], i) => `<div class="gear"><span class="gn">EQ-0${i + 1}</span><span class="gj">${jp}</span>${GEAR[k]}<b>${l}</b></div>`).join("")}<a class="gear go" href="#/routine"><span class="gn">PLAN</span><b>Full routine →</b><span class="gj big">計画</span></a></div></section>`;
}
function bestStreak() {
  const ds = [...new Set(store.sessions.filter(isActive).map((s) => s.date))].sort();
  let best = 0, run = 0, prev = null;
  for (const d of ds) { run = prev && daysBetween(prev, d) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return best;
}

// ---------- LOG ----------
let D = null; // working draft
function persist() { setDraft(D); }

VIEWS.log = (date) => {
  const existing = getDraft();
  if (date && (!existing || existing.date !== date)) {
    if (existing && !existing._editing && hasProgress(existing) && !confirm(`You have an unfinished ${existing.title} session from ${nice(existing.date)}. Replace it?`)) { D = existing; }
    else { D = newDraft(date); persist(); }
  } else if (existing) D = existing;
  else { D = newDraft(today()); persist(); }
  return logHTML();
};
const hasProgress = (d) => d && ((d.exercises || []).some((e) => e.sets.some((s) => s.done || s.kg !== "" || s.reps !== "")) || Object.values(d.restItems || {}).some(Boolean) || d.notes);

function exDone(e) { return e.sets.filter((s) => s.done).length >= ((e.target && e.target.sets) || e.sets.length); }

function logHTML() {
  const r = store.routines[D.routine] || routineFor(D.date);
  const d = dayDef(r, D.day) || { name: D.title, exercises: [] };
  const pr = prData();
  let h = `<div class="loghead"><div class="row between"><div class="grow"><div class="tiny mute" style="font-weight:700;text-transform:uppercase;letter-spacing:.08em">${D._editing ? "Editing · " : ""}${nice(D.date, { weekday: "short", day: "numeric", month: "short" })} · routine ${esc(D.routine)}</div><h1>${esc(D.title)}</h1></div><span class="clock" id="clock">0:00</span></div>`;
  if (!D.rest) { const tot = D.exercises.reduce((a, e) => a + Math.max(e.sets.length, (e.target && e.target.sets) || 0), 0), dn = D.exercises.reduce((a, e) => a + e.sets.filter((x) => x.done).length, 0), cur = D.exercises.findIndex((e) => !exDone(e)); h += `<div class="logprog"><span>${cur < 0 ? "All lifts done · finish below" : `Lift ${cur + 1} of ${D.exercises.length} · ${esc(D.exercises[cur].name)}`}</span><span>${dn}/${tot} sets</span></div>`; }
  h += `<div class="row" style="flex-wrap:nowrap;margin-top:10px"><div class="plates grow" style="margin:0">${D.exercises.map((e, i) => `<i class="${exDone(e) ? "on" : ""}" style="--pc:${PC[i % PC.length]}"></i>`).join("")}</div></div>`;
  h += `</div>`;

  // setup
  const keys = Object.keys(r.days);
  h += `<div class="setup"><label class="lbl">Date<input class="field" type="date" data-act="date" value="${esc(D.date)}" max="${today()}"></label><label class="lbl">Workout<select class="field" data-act="day">${keys.map((k) => `<option value="${k}"${k === D.day ? " selected" : ""}>${esc(r.days[k].name)}</option>`).join("")}</select></label></div>`;

  const bw = blockWeek(D.date), every = (r.deload && r.deload.every) || 8;
  if (bw === every && !D.rest) h += `<div class="banner info">Deload week: ${esc(r.deload.intensity)}. Stop well short of failure.</div>`;

  if (D.rest) {
    h += `<section class="card sh-y"><h2>Easy day <small>recover, move, breathe</small></h2><ul class="checks">${d.items.map((x, i) => chk("restItems", i, x, D.restItems[i])).join("")}</ul></section>`;
    h += `<section class="card"><label class="lbl">Cardio minutes<input class="field" inputmode="numeric" data-act="cardio" value="${esc(D.cardioMin)}" placeholder="30"></label></section>`;
  } else {
    const warm = (r.common.warmup || []).map((x, i) => ["c" + i, x]).concat((d.warmup || []).map((x, i) => ["s" + i, x]), r.common.rampUp ? [["ramp", r.common.rampUp]] : []);
    const wdone = warm.filter(([k]) => D.warmup[k]).length;
    h += `<details class="card sh-c fold"${wdone < warm.length && !D.exercises.some((e) => e.sets.some((s) => s.done)) ? " open" : ""}><summary><h2>Warm-up <small>${wdone}/${warm.length} · ~5 min</small></h2></summary><ul class="checks">${warm.map(([k, x]) => chk("warmup", k, x, D.warmup[k])).join("")}</ul></details>`;

    D.exercises.forEach((e, i) => {
      const def = (d.exercises || []).find((x) => x.id === e.id) || {};
      const [lo, hi] = (e.target && e.target.reps) || def.reps || [0, 0];
      const last = lastSetsFor(e.id, D.date);
      const tg = target({ id: e.id, name: e.name, sets: e.target ? e.target.sets : e.sets.length, reps: [lo, hi] }, D.date);
      const prevBest = (() => { let b = 0; for (const t of pr.timeline[e.id] || []) if (t.date < D.date) b = Math.max(b, t.v); return b; })();
      const rest = def.rest || 90;
      h += `<article id="ex${i}" class="ex${exDone(e) ? " done" : ""}" style="--pc:${PC[i % PC.length]}"><header><span class="num">${i + 1}</span><div><h3>${esc(e.name)}</h3><button class="howbtn" data-act="how" data-id="${esc(e.id)}">▶ How to do it</button><p class="tgt">${e.target ? e.target.sets : e.sets.length} × ${lo === hi ? lo : lo + "–" + hi}${def.heavy ? " · heavy" : ""}${def.note ? " · " + esc(def.note) : ""}</p></div></header>`;
      h += `<div class="exinfo"><div><span>Last time</span><b>${esc(lastStr(last))}</b></div><div class="${tg.up ? "up" : ""}"><span>Today's target</span><b>${esc(tg.text)}</b></div>${prevBest ? `<div><span>Best e1RM</span><b>${fmt(prevBest)} kg</b></div>` : ""}</div>`;
      h += `<div class="sets"><div class="sh"><span>Set</span><span>kg</span><span>Reps</span><span></span></div>`;
      e.sets.forEach((s, j) => {
        const lw = tg.kg !== "" ? fmt(tg.kg) : last && last[Math.min(j, last.length - 1)] ? last[Math.min(j, last.length - 1)].kg : "";
        const lr = hi || "";
        const isPR = s.done && prevBest > 0 && e1rm(num(s.kg), num(s.reps)) > prevBest + 0.01;
        h += `<div class="set${s.done ? " ok" : ""}"><span>${j + 1}</span>
          <input inputmode="decimal" enterkeyhint="next" data-act="kg" data-e="${i}" data-j="${j}" value="${esc(s.kg)}" placeholder="${esc(lw)}" aria-label="${esc(e.name)} set ${j + 1} kilograms">
          <input inputmode="numeric" enterkeyhint="done" data-act="reps" data-e="${i}" data-j="${j}" value="${esc(s.reps)}" placeholder="${esc(lr)}" aria-label="${esc(e.name)} set ${j + 1} reps">
          <button class="tick" data-act="tick" data-e="${i}" data-j="${j}" data-rest="${rest}" aria-pressed="${s.done}" aria-label="Mark set ${j + 1} done">✓</button>
          ${isPR ? `<span class="pr">★ New PR · ${fmt(e1rm(num(s.kg), num(s.reps)))} kg e1RM</span>` : ""}</div>`;
      });
      h += `</div><div class="exbtns">${exDone(e) ? "" : `<button class="btn sm" data-act="allsets" data-e="${i}" data-rest="${rest}">✓ All sets as shown</button>`}<button class="btn sm ghost" data-act="addset" data-e="${i}">+ Set</button>${e.sets.length > 1 ? `<button class="btn sm ghost" data-act="rmset" data-e="${i}">− Set</button>` : ""}<button class="btn sm ghost" data-act="timer" data-s="${rest}">Rest ${Math.floor(rest / 60)}:${PAD(rest % 60)}</button></div></article>`;
    });

    if (d.finisher) h += `<section class="card sh-p"><h2>Finisher</h2><button class="howbtn" data-act="how" data-fin="${esc(d.finisher)}">▶ How</button><ul class="checks">${chk("finisher", "x", d.finisher, D.finisher)}</ul></section>`;
    const cd = r.common.cooldown || [];
    if (cd.length) h += `<section class="card sh-l"><h2>Cool-down <small>5 min</small></h2><ul class="checks">${cd.map((x, i) => chk("cooldown", "c" + i, x, D.cooldown["c" + i])).join("")}</ul></section>`;
  }

  h += `<section class="card"><h2>How did it feel?</h2><div class="energy">${[1, 2, 3, 4, 5].map((n) => `<button data-act="energy" data-n="${n}" class="${D.energy === n ? "on" : ""}" aria-label="Energy ${n} of 5">${["😵", "😮‍💨", "😐", "💪", "🔥"][n - 1]}</button>`).join("")}</div>
    <textarea class="field" style="margin-top:12px" data-act="notes" placeholder="Notes: sleep, pain, what felt strong…">${esc(D.notes)}</textarea></section>`;

  h += `<div class="stack" style="margin-top:22px"><button class="btn big lime" data-act="finish">Finish & save 💾</button>
    <button class="btn ghost" style="width:100%" data-act="discard">${D._editing ? "Cancel editing" : "Discard draft"}</button></div>`;
  h += `<p class="foot">Tap ✓ to log a set. Grey numbers are today's target: leave a box empty to use them. Ticking starts the rest timer.</p>`;
  return h;
}
const chk = (grp, k, text, on) => `<li><label><input type="checkbox" data-act="chk" data-g="${grp}" data-k="${k}"${on ? " checked" : ""}><span>${text}</span></label>${howT(text)}</li>`;

// session clock
let clockInt = null;
function startClock() {
  stopClock();
  const tickc = () => {
    const el = $("#clock"); if (!el || !D) return;
    const s = Math.max(0, Math.floor((Date.now() - new Date(D.startedAt).getTime()) / 1000));
    el.textContent = s > 5 * 3600 || D._editing ? "—" : `${Math.floor(s / 60)}:${PAD(s % 60)}`;
  };
  tickc(); clockInt = setInterval(tickc, 1000);
  requestWake();
}
function stopClock() { clearInterval(clockInt); clockInt = null; releaseWake(); }
let wake = null;
async function requestWake() { try { if ("wakeLock" in navigator && !wake) { wake = await navigator.wakeLock.request("screen"); wake.addEventListener("release", () => { wake = null; }); } } catch {} }
function releaseWake() { try { wake && wake.release(); } catch {} wake = null; }
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && route.name === "log") requestWake(); });

// rest timer
let tEnd = 0, tInt = null;
// No sound on purpose: any Web Audio on iPhone takes over the audio session and pauses
// YouTube Music / Spotify. The timer finishing is shown on screen (and vibrates where supported).
function beep() { try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch {} }
function unlockAudio() {}
function tickTimer() {
  const el = $("#timer"); const left = Math.max(0, Math.ceil((tEnd - Date.now()) / 1000));
  $("#tleft").textContent = `${Math.floor(left / 60)}:${PAD(left % 60)}`;
  if (!left) { clearInterval(tInt); tInt = null; el.classList.add("over"); $("#tmsg").textContent = "Go. Next set."; beep(); }
}
function startTimer(sec) {
  unlockAudio();
  const el = $("#timer"); tEnd = Date.now() + sec * 1000; el.hidden = false; el.classList.remove("over"); $("#tmsg").textContent = "Rest";
  clearInterval(tInt); tickTimer(); tInt = setInterval(tickTimer, 250);
}

function jumpNext(i) {
  const n = D.exercises.findIndex((e, k) => k > i && !exDone(e));
  const el = n >= 0 ? $("#ex" + n) : $('[data-act="finish"]');
  if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: n >= 0 ? "start" : "center" }), 450);
}
function refreshLog() { const y = window.scrollY; app().innerHTML = logHTML(); window.scrollTo(0, y); startClock(); }

function finalize(d) {
  const s = JSON.parse(JSON.stringify(d));
  delete s._editing;
  s.finishedAt = s.finishedAt || new Date().toISOString();
  const mins = Math.round((new Date(s.finishedAt) - new Date(s.startedAt)) / 60000);
  if (mins > 0 && mins < 300) s.durationMin = mins;
  s.exercises = (s.exercises || []).map((e) => ({ ...e, sets: e.sets.filter((x) => x.done).map((x) => ({ kg: x.kg === "" ? 0 : num(x.kg), reps: num(x.reps), done: true })) })).filter((e) => e.sets.length);
  for (const k of ["warmup", "cooldown", "restItems"]) for (const kk in s[k] || {}) if (!s[k][kk]) delete s[k][kk];
  if (s.cardioMin !== "" && s.cardioMin != null) s.cardioMin = num(s.cardioMin); else delete s.cardioMin;
  // unique id when a second, different workout is logged on the same date
  const clash = store.sessions.find((x) => x.id === s.id && x.day !== s.day);
  if (clash) { let n = 2; while (store.sessions.some((x) => x.id === `${s.date}-${n}`)) n++; s.id = `${s.date}-${n}`; }
  return s;
}

async function finish() {
  if (!D.rest && !D.exercises.some((e) => e.sets.some((s) => s.done))) {
    if (!confirm("No sets ticked yet. Save anyway?")) return;
  }
  const s = finalize(D);
  const btn = $('[data-act="finish"]'); if (btn) { btn.disabled = true; btn.textContent = "Saving…"; }
  const res = await saveSession(s);
  invalidate();

  clearDraft(); D = null;
  $("#timer").hidden = true; clearInterval(tInt);
  celebrate(s, res);
}

function celebrate(s, res) {
  const pr = prData().bySession[s.id] || [];
  const sets = doneSets(s).length, vol = volume(s), streak = dayStreak();
  const words = pr.length ? ["Unstoppable.", "Record broken."] : s.rest ? ["Restored.", "The blade rests."] : ["It is done.", "Another day conquered."];
  const ov = document.createElement("div");
  ov.className = "overlay";
  ov.innerHTML = `<div class="shock"></div><div class="inner"><p class="doneword">${words[0]}<small>${words[1]}</small></p>
    <div class="card"><div class="strip" style="margin-top:0;border-top:0">
      <a><b class="bignum" data-count="${s.rest ? (s.cardioMin || 0) : sets}">0</b><span>${s.rest ? "cardio min" : "sets"}</span></a>
      <a><b class="bignum" data-count="${s.rest ? Object.keys(s.restItems || {}).length : (vol / 1000).toFixed(1)}">0</b><span>${s.rest ? "tasks" : "tonnes"}</span></a>
      <a><b class="bignum fire" data-count="${streak}">0</b><span>day streak</span></a></div>
    ${pr.length ? `<div class="orn">✦ new records ✦</div><ul class="prlist">${pr.map((p) => `<li><span>${esc(exName(p.id))}</span><span>${fmt(p.v)} kg (+${fmt(p.v - p.prev)})</span></li>`).join("")}</ul>` : ""}
    <p class="small mute" style="margin:16px 0 0">${res.synced ? "Saved to GitHub." : res.reason === "no-token" ? "Saved on this device. It will sync automatically." : "Saved on this device. Upload failed (" + esc(res.reason) + "), it will retry."}</p>
    <div class="stack" style="margin-top:16px"><a class="btn go" href="#/home">Onward</a><a class="btn ghost" style="width:100%" href="#/session/${esc(s.id)}">View session</a></div></div></div>`;
  document.body.appendChild(ov);
  countUp(ov);
  frontFx(true);
  setTimeout(() => { shake(innerWidth / 2, innerHeight * 0.3, true); burst(innerWidth / 2, innerHeight * 0.3, 220); }, 380);
  ov.addEventListener("click", (e) => { if (e.target.closest("a")) { ov.remove(); frontFx(false); } });
}
// ---------- EVIDENCE ----------
function evLine(ev) { return ev ? `<span class="ev"><i>${esc(ev.lvl)}</i>${esc(ev.why)} <span class="evs">${esc(ev.src)}</span></span>` : ""; }
function evFor(id) { const r = currentRoutine(); for (const d of Object.values((r && r.days) || {})) for (const e of d.exercises || []) if (e.id === id && e.ev) return e.ev; return null; }
// ---------- HOW-TO DEMO ----------
function showDemo(id, fin) {
  let list = [];
  if (fin) list = demosForText(fin).map((k) => DEMOS[k]);
  else { const d0 = DEMOS[id]; list = d0 && d0.combo ? d0.combo.map((k) => DEMOS[k]) : d0 ? [d0] : []; const ev = evFor(id); if (ev && list.length === 1) list = [{ ...list[0], ev }]; }
  list = list.filter((x) => x && (x.frames || x.text));
  if (!list.length) { toast("No demo for this one yet", true); return; }
  const vsrc = (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&loop=1&playlist=${id}&controls=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3`;
  const card = (x) => `<div class="dm${x.video ? "" : " txt"}">${x.video ? `<div class="dmvid"><iframe src="${vsrc(x.video)}" title="${esc(x.title)} demo" allow="autoplay; encrypted-media; picture-in-picture" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe><span class="dmtag">● LOOP</span></div><p class="tiny mute dmby">Video: ${esc(x.videoBy)} on <a href="https://www.youtube.com/watch?v=${x.video}" target="_blank" rel="noopener">YouTube</a>${x.videoBy === "PureGym" ? " (personal-trainer how-tos)" : ""}</p>` : `<div class="dmtxt"><span class="lbl acc">NO VIDEO · STEP BY STEP</span></div>`}
    <h3>${esc(x.title)}</h3><div class="chips">${x.primary.map((m) => `<span class="chip fill-o">${esc(m)}</span>`).join("")}${(x.secondary || []).slice(0, 3).map((m) => `<span class="chip">${esc(m)}</span>`).join("")}</div>
    ${x.note ? `<p class="dmnote">${esc(x.note)}</p>` : ""}<ol class="dmsteps">${x.steps.map((st) => `<li>${esc(st)}</li>`).join("")}</ol>${x.ev ? `<p class="dmev">${evLine(x.ev)}</p>` : ""}${x.text ? `<p class="tiny mute">${/et al|20\d\d/.test(x.source) ? "Evidence" : "Steps"}: ${esc(x.source)}</p>` : ""}</div>`;
  const ov = document.createElement("div");
  ov.className = "demo";
  ov.innerHTML = `<div class="dminner" role="dialog" aria-modal="true" aria-label="How to do it"><div class="dmhead"><span class="lbl">HOW TO · <span class="jp">型</span></span><button class="dmx" aria-label="Close">✕</button></div>${list.map(card).join("")}${list.some((x) => !x.text) ? `<p class="tiny mute dmsrc">Written steps for lifts: free-exercise-db (public domain).</p>` : ""}</div>`;
  document.body.appendChild(ov);
  document.body.classList.add("noscroll");
  const close = () => { ov.remove(); document.body.classList.remove("noscroll"); };
  ov.addEventListener("click", (e) => { if (e.target === ov || e.target.closest(".dmx")) close(); });
  window.addEventListener("hashchange", close, { once: true });
}

// ---------- HISTORY ----------
function sessRow(s) {
  const pr = prData().bySession[s.id] || [];
  const ds = doneSets(s);
  const c = s.rest ? "var(--cyan)" : pr.length ? "var(--yellow)" : "var(--lime)";
  const info = s.rest ? `${s.cardioMin ? s.cardioMin + " min cardio · " : ""}${Object.keys(s.restItems || {}).length} tasks` : `${ds.length} sets · ${fmt(volume(s), 0)} kg${s.durationMin ? " · " + s.durationMin + " min" : ""}`;
  return `<a class="sess" style="--c:${c}" href="#/session/${esc(s.id)}"><div class="dt"><b>${parse(s.date).getDate()}</b><span>${nice(s.date, { weekday: "short" })}</span></div><div class="grow"><h3>${esc(s.title)}</h3><p>${info}</p><div class="chips"><span class="chip">${esc(s.routine)}</span>${pr.length ? `<span class="chip fill-y">★ ${pr.length} PR${pr.length > 1 ? "s" : ""}</span>` : ""}${s._local ? `<span class="chip fill-o">Not synced</span>` : ""}</div></div></a>`;
}

VIEWS.history = () => {
  let h = topbar() + syncBanner();
  const all = store.sessions.filter(isActive);
  const t = today();
  const weeks = 18, start = addDays(monday(t), -7 * (weeks - 1));
  const by = sessionsByDate();
  h += `<section class="sec"><h2>History <small>${all.length} sessions</small></h2>`;
  h += `<div class="card"><h3>Last ${weeks} weeks</h3><div class="heat" role="img" aria-label="Training calendar">`;
  for (let i = 0; i < weeks * 7; i++) {
    const ds = addDays(start, i), ss = (by[ds] || []).filter(isActive);
    const cls = ds > t ? "f" : ss.some(isLift) ? "l" : ss.length ? "r" : "";
    h += `<i class="${cls}${ds === t ? " t" : ""}" title="${ds}"></i>`;
  }
  h += `</div><div class="legend"><span><i style="background:var(--acc)"></i>Lift</span><span><i style="background:var(--teal)"></i>Cardio / mobility</span><span><i style="background:var(--line)"></i>Nothing</span></div></div>`;
  if (!all.length) h += `<div class="empty"><b>Clean slate</b>Your first logged session shows up here.</div>`;
  let curM = "";
  let open = false;
  for (const s of all) {
    const m = s.date.slice(0, 7);
    if (m !== curM) {
      if (open) h += `</div>`;
      curM = m;
      const inMonth = all.filter((x) => x.date.startsWith(m));
      h += `<div class="month">${parse(m + "-01").toLocaleDateString(undefined, { month: "long", year: "numeric" })} · ${inMonth.filter(isLift).length} lifts · ${fmt(inMonth.reduce((a, x) => a + volume(x), 0) / 1000, 1)} t</div><div class="sessgrid">`;
      open = true;
    }
    h += sessRow(s);
  }
  if (open) h += `</div>`;
  return h + `</section><p class="foot">Every session is stored in <code>data/sessions/</code> in your repo.</p>`;
};

VIEWS.session = (id) => {
  const s = store.sessions.find((x) => x.id === id);
  if (!s) return topbar() + `<div class="empty"><b>Not found</b>That session isn't in the log. <a href="#/history">Back to history</a></div>`;
  const r = store.routines[s.routine];
  const pr = prData().bySession[s.id] || [];
  const prIds = new Set(pr.map((p) => p.id));
  let h = topbar();
  h += `<section class="card ${s.rest ? "c" : "y"} hero"><div class="kicker">${nice(s.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div><h1>${esc(s.title)}</h1>
    <div class="row" style="margin-top:10px"><a class="chip fill-p" href="#/routine/${esc(s.routine)}">Routine ${esc(s.routine)}${r && r.id !== store.routineIndex.current ? " (archived)" : ""}</a>${s.durationMin ? `<span class="chip">${s.durationMin} min</span>` : ""}${s.energy ? `<span class="chip">Energy ${s.energy}/5</span>` : ""}${s._local ? `<span class="chip fill-o">Not synced</span>` : ""}</div></section>`;
  if (!s.rest) {
    const ds = doneSets(s);
    h += `<div class="tiles"><div class="tile" style="--c:var(--lime)"><b>${ds.length}</b><span>sets</span></div><div class="tile" style="--c:var(--yellow)"><b>${fmt(volume(s) / 1000, 2)}t</b><span>volume</span></div><div class="tile" style="--c:var(--pink)"><b>${ds.reduce((a, x) => a + num(x.reps), 0)}</b><span>reps</span></div><div class="tile" style="--c:var(--cyan)"><b>${pr.length}</b><span>PRs</span></div></div>`;
    (s.exercises || []).forEach((e, i) => {
      h += `<section class="card" style="box-shadow:5px 5px 0 ${PC[i % PC.length]}"><div class="row between"><h3>${esc(e.name)}</h3>${prIds.has(e.id) ? `<span class="chip fill-y">★ PR</span>` : ""}</div>
        <table class="t"><thead><tr><th>Set</th><th class="n">kg</th><th class="n">Reps</th><th class="n">e1RM</th></tr></thead><tbody>${e.sets.map((x, j) => `<tr><td>${j + 1}</td><td class="n">${x.kg || "BW"}</td><td class="n">${x.reps}</td><td class="n">${e1rm(num(x.kg), num(x.reps)) ? fmt(e1rm(num(x.kg), num(x.reps))) : "—"}</td></tr>`).join("")}</tbody></table></section>`;
    });
    if (!(s.exercises || []).length) h += `<div class="empty">No sets were logged in this session.</div>`;
  } else {
    const d = r && r.days[s.day];
    h += `<section class="card">${s.cardioMin ? `<h2>${s.cardioMin} min cardio</h2>` : ""}<ul class="checks">${((d && d.items) || []).map((x, i) => `<li><label><input type="checkbox" disabled${s.restItems && s.restItems[i] ? " checked" : ""}><span>${esc(x)}</span></label></li>`).join("")}</ul></section>`;
  }
  const extras = [s.finisher && "Finisher ✓", Object.keys(s.warmup || {}).length && `Warm-up ${Object.keys(s.warmup).length} items`, Object.keys(s.cooldown || {}).length && `Cool-down ${Object.keys(s.cooldown).length} items`].filter(Boolean);
  if (extras.length) h += `<div class="row" style="margin-top:18px">${extras.map((x) => `<span class="chip fill-l">${esc(x)}</span>`).join("")}</div>`;
  if (s.notes) h += `<section class="card sh-p"><h3>Notes</h3><p style="margin:8px 0 0;white-space:pre-wrap">${esc(s.notes)}</p></section>`;
  h += `<div class="row" style="margin-top:24px"><button class="btn ghost sm" data-act="edit" data-id="${esc(s.id)}">Edit</button><button class="btn ghost sm" data-act="del" data-id="${esc(s.id)}">Delete</button><a class="btn sm" href="#/history">All sessions</a></div>`;
  return h;
};

// ---------- PROGRESS ----------
let exSel = null;
// ---------- GROWTH FORECAST ----------
const bodyW = () => { const s = BS.stats(store.metrics.entries, "weight", num); return s ? s.trend : 78; };
let fcSel = null;
function fcChart(F, unit = "kg") {
  const W = 640, H = 320, Pd = { l: 64, r: 18, t: 30, b: 40 };
  const pts = F.hist.map((p) => ({ t: p.t, v: p.v })), cv = F.curve;
  const xs = pts.map((p) => p.t).concat(cv.map((c) => c.t)), ys = pts.map((p) => p.v).concat(cv.map((c) => c.e));
  const x0 = Math.min(...xs), x1 = Math.max(...xs); let y0 = Math.min(...ys), y1 = Math.max(...ys); const pd = Math.max((y1 - y0) * 0.15, 1); y0 = Math.max(0, y0 - pd); y1 += pd;
  const X = (t) => Pd.l + ((t - x0) / (x1 - x0 || 1)) * (W - Pd.l - Pd.r), Y = (v) => H - Pd.b - ((v - y0) / (y1 - y0)) * (H - Pd.t - Pd.b);
  let g = "";
  for (let i = 0; i <= 3; i++) { const v = y0 + ((y1 - y0) * i) / 3; g += `<line x1="${Pd.l}" x2="${W - Pd.r}" y1="${Y(v)}" y2="${Y(v)}" class="g"/><text x="${Pd.l - 8}" y="${Y(v) + 5}" text-anchor="end" class="ax">${fmt(v, 0)}</text>`; }
  const f = (t) => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short", timeZone: "UTC" });
  g += `<text x="${Pd.l}" y="${H - 10}" class="ax">${f(x0)}</text><text x="${W - Pd.r}" y="${H - 10}" text-anchor="end" class="ax">${f(x1)}</text>`;
  g += `<line class="bl" x1="${X(cv[0].t)}" x2="${X(cv[0].t)}" y1="${Pd.t}" y2="${H - Pd.b}"/><text class="ax blt" x="${X(cv[0].t) + 6}" y="${Pd.t + 14}">TODAY</text>`;
  g += `<path class="fcl" d="${cv.map((c, i) => `${i ? "L" : "M"}${X(c.t).toFixed(1)},${Y(c.e).toFixed(1)}`).join("")}"/>`;
  g += pts.map((p) => `<circle class="pt pr" r="6" cx="${X(p.t).toFixed(1)}" cy="${Y(p.v).toFixed(1)}"/>`).join("");
  const L = cv[cv.length - 1];
  g += `<text class="lv" text-anchor="end" x="${W - Pd.r}" y="${Math.max(24, Y(L.e) - 14)}">${fmt(L.e, 0)} ${unit}</text>`;
  return `<svg class="chart big" viewBox="0 0 ${W} ${H}" role="img" aria-label="Strength forecast">${g}</svg>
    <div class="legend"><span><i class="lg-raw" style="background:var(--acc);opacity:1"></i>Your sessions</span><span><i class="lg-fc"></i>Forecast</span></div>`;
}
function forecastSection() {
  const r = currentRoutine(), bw = bodyW(), t = today();
  const lifts = []; const seen = new Set();
  for (const d of Object.values(r.days)) for (const e of d.exercises || []) if (!seen.has(e.id)) { seen.add(e.id); const F = forecast(store.sessions, e, bw, t); if (F) lifts.push({ e, F }); }
  if (!lifts.length) return "";
  const sel = lifts.find((x) => x.e.id === fcSel) || lifts.find((x) => x.F.source === "logged") || lifts[0];
  fcSel = sel.e.id;
  const F = sel.F, at = (w) => F.curve[Math.min(w, F.curve.length - 1)];
  const unitNote = /\bDB\b|dumbbell|fly/i.test(sel.e.name) || /fly|raise|curl|pullover|carry|step|split|calf/i.test(sel.e.name) ? " per dumbbell" : "";
  let h = `<section class="sec" data-r>${secH(1, "Growth forecast", "predicted working weights")}<div class="card">`;
  h += `<label class="lbl">Lift<select class="field" data-act="fcsel">${lifts.map((x) => `<option value="${x.e.id}"${x === sel ? " selected" : ""}>${esc(x.e.name)}</option>`).join("")}</select></label>`;
  h += `<div class="tiles" style="margin-top:14px"><div class="tile"><b>${fmt(at(0).kg, 1)}</b><span>now · ${F.reps} reps${unitNote}</span></div><div class="tile"><b>${fmt(at(4).kg, 1)}</b><span>in 4 weeks</span></div><div class="tile"><b>${fmt(at(8).kg, 1)}</b><span>in 8 weeks</span></div><div class="tile fire"><b>${fmt(at(16).kg, 1)}</b><span>in 16 weeks</span></div></div>`;
  h += fcChart(F);
  h += `<table class="t" style="margin-top:12px"><thead><tr><th>Week of</th><th class="n">Working weight</th><th class="n">e1RM</th></tr></thead><tbody>${[0, 1, 2, 3, 4, 6, 8, 12, 16].map((w) => `<tr><td>${new Date(at(w).t).toLocaleDateString(undefined, { day: "numeric", month: "short", timeZone: "UTC" })}${w ? ` <span class="tiny mute">+${w} wk</span>` : ` <span class="tiny mute">now</span>`}</td><td class="n"><b>${fmt(at(w).kg, 1)} kg</b> × ${F.reps}</td><td class="n mute">${fmt(at(w).e, 0)}</td></tr>`).join("")}</tbody></table>`;
  const why = F.source === "logged" ? (F.observed != null ? `Based on your ${F.hist.length} sessions: you're gaining about ${fmt(F.observed * 100, 1)}% a week on this lift, blended with a beginner rate of ${fmt(F.prior * 100, 1)}%.` : `Starts from your last session (${fmt(F.E0, 0)} kg e1RM) at a beginner rate of ${fmt(F.prior * 100, 1)}% a week. After 3 sessions over 2+ weeks it switches to your own rate.`) : F.source === "related" ? "No sessions yet: estimated from a related lift you've logged. One session recalibrates it." : "No sessions yet: estimated from your bodyweight. Log it once and it recalibrates.";
  h += `<p class="small mute" style="margin:10px 0 0">${why} Gains slow as you approach about ${fmt(F.C, 0)} kg e1RM, a well-trained level for your ${fmt(bw, 0)} kg bodyweight. Weights assume ${F.reps} reps with 2 left in the tank, rounded to ${step(F.id)} kg steps.</p></div>`;
  // all lifts
  h += `<div class="card"><h3>Every lift, forecast</h3><table class="t"><thead><tr><th>Lift</th><th class="n">Now</th><th class="n">+4 wk</th><th class="n">+12 wk</th></tr></thead><tbody>${lifts.map((x) => `<tr><td><a href="#/progress" data-act="fcpick" data-id="${x.e.id}">${esc(x.e.name)}</a>${x.F.source !== "logged" ? ` <span class="tiny mute">est.</span>` : ""}</td><td class="n">${fmt(x.F.curve[0].kg, 1)}</td><td class="n">${fmt(x.F.curve[4].kg, 1)}</td><td class="n"><b>${fmt(x.F.curve[12].kg, 1)}</b></td></tr>`).join("")}</tbody></table><p class="tiny mute" style="margin:8px 0 0">kg for ${"the middle of each lift's rep range"}; dumbbell moves are per dumbbell. It updates every time you log.</p></div></section>`;
  return h;
}

VIEWS.progress = (ex) => {
  const pr = prData();
  const ids = Object.keys(pr.timeline);
  let h = topbar() + `<section class="sec"><h2>Progress</h2>` + forecastSection();
  // weekly volume
  const t = today(), weeks = 12, mon0 = addDays(monday(t), -7 * (weeks - 1));
  const vols = Array.from({ length: weeks }, (_, i) => { const m = addDays(mon0, 7 * i); return { label: nice(m), v: store.sessions.filter((s) => s.date >= m && s.date <= addDays(m, 6)).reduce((a, s) => a + volume(s), 0) / 1000 }; });
  h += `<div class="card sh-y"><h3>Weekly volume <small class="mute" style="font:600 13px var(--body);text-transform:none">tonnes lifted</small></h3>${barChart(vols, "var(--yellow)")}</div>`;
  if (!ids.length) return h + `<div class="empty"><b>No lifts yet</b>Log a session and your strength lines start here.</div></section>`;
  exSel = ex || (exSel && ids.includes(exSel) ? exSel : null) || ids.sort((a, b) => pr.timeline[b].length - pr.timeline[a].length)[0];
  const tl = pr.timeline[exSel] || [];
  const best = pr.best[exSel];
  // group by routine day for select
  const r = currentRoutine();
  const opts = [];
  const seen = new Set();
  for (const k of Object.keys(r.days)) { const d = r.days[k]; if (!d.exercises) continue; const o = d.exercises.filter((e) => ids.includes(e.id)); if (o.length) { opts.push(`<optgroup label="${esc(d.name)}">${o.map((e) => (seen.add(e.id), `<option value="${e.id}"${e.id === exSel ? " selected" : ""}>${esc(e.name)}</option>`)).join("")}</optgroup>`); } }
  const other = ids.filter((i) => !seen.has(i));
  if (other.length) opts.push(`<optgroup label="Older routines">${other.map((i) => `<option value="${i}"${i === exSel ? " selected" : ""}>${esc(exName(i))}</option>`).join("")}</optgroup>`);
  h += `<div class="card"><label class="lbl">Lift<select class="field" data-act="exsel">${opts.join("")}</select></label>`;
  h += `<div class="tiles" style="margin-top:14px"><div class="tile" style="--c:var(--yellow)"><b>${fmt(best.v)}</b><span>Best e1RM (kg) · ${nice(best.date)}</span></div><div class="tile" style="--c:var(--lime)"><b>${tl.length}</b><span>Sessions</span></div>`;
  if (tl.length > 1) { const d = tl[tl.length - 1].v - tl[0].v; h += `<div class="tile" style="--c:${d >= 0 ? "var(--lime)" : "var(--pink)"}"><b>${d >= 0 ? "+" : ""}${fmt(d)}</b><span>kg since first log</span></div>`; }
  h += `</div>`;
  if (tl.length >= 2) {
    let run = 0; const pts = tl.map((p) => { const isPr = p.v > run; run = Math.max(run, p.v); return { d: p.date, y: p.v, pr: isPr }; });
    h += `<p class="small mute" style="margin:14px 0 0">Estimated 1-rep max per session (filled dots are PRs)</p>${lineChart(pts, "kg", "var(--yellow)")}`;
  } else h += `<div class="empty">One session logged. The chart appears after the second.</div>`;
  const rows = store.sessions.filter((s) => (s.exercises || []).some((e) => e.id === exSel)).slice(0, 10);
  h += `<table class="t"><thead><tr><th>Date</th><th>Sets</th><th class="n">e1RM</th></tr></thead><tbody>${rows.map((s) => { const e = s.exercises.find((x) => x.id === exSel); return `<tr><td><a href="#/session/${esc(s.id)}">${nice(s.date)}</a></td><td>${e.sets.filter((x) => x.done).map((x) => `${x.kg || "BW"}×${x.reps}`).join(", ")}</td><td class="n">${fmt(bestOf(e))}</td></tr>`; }).join("")}</tbody></table></div>`;
  // overview of every lift
  h += `<div class="card"><h2>All lifts <small>tap one to chart it</small></h2><table class="t"><thead><tr><th>Lift</th><th class="n">Last top set</th><th class="n">Best e1RM</th><th class="n">Trend</th></tr></thead><tbody>${ids.slice().sort((a, b) => exName(a).localeCompare(exName(b))).map((id) => {
    const tl2 = pr.timeline[id], L = tl2[tl2.length - 1], P = tl2[tl2.length - 2];
    const ls = store.sessions.find((s) => s.id === L.id), e = ls && ls.exercises.find((x) => x.id === id);
    const top = e ? e.sets.filter((x) => x.done).reduce((m, x) => (num(x.kg) > num(m.kg) || (num(x.kg) === num(m.kg) && num(x.reps) > num(m.reps)) ? x : m), { kg: 0, reps: 0 }) : null;
    const d = P ? L.v - P.v : 0;
    return `<tr><td><a href="#/progress/${id}">${esc(exName(id))}</a></td><td class="n">${top ? `${top.kg || "BW"}×${top.reps}` : "—"}</td><td class="n">${fmt(pr.best[id].v)}</td><td class="n ${d > 0 ? "good" : d < 0 ? "bad" : "flat"}">${P ? (d > 0 ? "▲" : d < 0 ? "▼" : "■") + " " + fmt(Math.abs(d)) : "new"}</td></tr>`;
  }).join("")}</tbody></table></div>`;
  // all-time bests
  return h + `</section><p class="foot">e1RM = weight × (1 + reps ÷ 30). It lets sets with different reps be compared.</p>`;
};

// ---------- charts ----------
function lineChart(pts, unit, color) {
  const W = 640, H = 260, P = { l: 46, r: 16, t: 28, b: 30 };
  const xs = pts.map((p) => parse(p.d).getTime()), ys = pts.map((p) => p.y);
  let x0 = Math.min(...xs), x1 = Math.max(...xs); if (x0 === x1) { x0 -= 3 * 864e5; x1 += 3 * 864e5; }
  let y0 = Math.min(...ys), y1 = Math.max(...ys); const pd = Math.max((y1 - y0) * 0.15, Math.abs(y1) * 0.02, 0.5); y0 -= pd; y1 += pd;
  const X = (t) => P.l + ((t - x0) / (x1 - x0)) * (W - P.l - P.r), Y = (v) => H - P.b - ((v - y0) / (y1 - y0)) * (H - P.t - P.b);
  let g = "";
  for (let i = 0; i <= 3; i++) { const v = y0 + ((y1 - y0) * i) / 3, y = Y(v); g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}" class="g"/><text x="${P.l - 8}" y="${y + 4}" text-anchor="end" class="ax">${fmt(v, Math.abs(y1 - y0) < 5 ? 1 : 0)}</text>`; }
  const f = (t) => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  g += `<text x="${P.l}" y="${H - 8}" class="ax">${f(x0)}</text><text x="${W - P.r}" y="${H - 8}" text-anchor="end" class="ax">${f(x1)}</text>`;
  g += `<path class="ln" d="${pts.map((p, i) => `${i ? "L" : "M"}${X(xs[i]).toFixed(1)},${Y(p.y).toFixed(1)}`).join("")}"/>`;
  g += pts.map((p, i) => `<circle class="pt${p.pr ? " pr" : ""}" r="5.5" cx="${X(xs[i]).toFixed(1)}" cy="${Y(p.y).toFixed(1)}"/>`).join("");
  const L = pts[pts.length - 1];
  g += `<text class="lv" text-anchor="end" x="${W - P.r}" y="${Math.max(16, Y(L.y) - 14)}">${fmt(L.y)} ${esc(unit)}</text>`;
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" style="--c:${color}" role="img" aria-label="Chart, latest ${fmt(L.y)} ${esc(unit)}">${g}</svg>`;
}
function barChart(items, color) {
  const W = 640, H = 200, P = { l: 10, r: 10, t: 24, b: 28 };
  const max = Math.max(1, ...items.map((i) => i.v));
  const bw = (W - P.l - P.r) / items.length;
  let g = `<line x1="${P.l}" x2="${W - P.r}" y1="${H - P.b}" y2="${H - P.b}" class="g"/>`;
  items.forEach((it, i) => {
    const h = ((H - P.t - P.b) * it.v) / max, x = P.l + i * bw + 4;
    if (it.v > 0) g += `<rect class="bar" x="${x}" y="${H - P.b - h}" width="${bw - 8}" height="${h}"/><text class="ax" x="${x + (bw - 8) / 2}" y="${H - P.b - h - 6}" text-anchor="middle">${fmt(it.v, 1)}</text>`;
    if (i % 3 === 0 || i === items.length - 1) g += `<text class="ax" x="${x + (bw - 8) / 2}" y="${H - 8}" text-anchor="middle">${esc(it.label)}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" style="--c:${color}" role="img" aria-label="Weekly volume">${g}</svg>`;
}
function spark(vals, color) {
  if (vals.length < 2) return "";
  const min = Math.min(...vals), max = Math.max(...vals), rng = max - min || 1;
  const d = vals.map((v, i) => `${i ? "L" : "M"}${((i / (vals.length - 1)) * 100).toFixed(1)},${(36 - ((v - min) / rng) * 32).toFixed(1)}`).join("");
  return `<svg class="spark" viewBox="0 0 100 40" preserveAspectRatio="none" style="--c:${color}" aria-hidden="true"><path d="${d}"/></svg>`;
}

// ---------- BODY / METRICS ----------
function metricSeries(key) {
  return store.metrics.entries.filter((e) => e.values && e.values[key] != null && e.values[key] !== "").map((e) => ({ d: e.date, y: num(e.values[key]), raw: e.values[key], source: e.source })).sort((a, b) => (a.d < b.d ? -1 : 1));
}
function metricDef(key) { return store.metrics.definitions[key] || { label: key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()), unit: "", group: "other", better: "context" }; }
function deltaClass(def, d) { if (!d) return "flat"; if (def.better === "up") return d > 0 ? "good" : "bad"; if (def.better === "down") return d < 0 ? "good" : "bad"; return "flat"; }
function rangeChip(def, v) {
  const g = def.ranges && def.ranges.good; if (!g) return "";
  if (v >= g[0] && v <= g[1]) return `<span class="chip fill-l">In range</span>`;
  const w = def.ranges.warn; if (w && v >= w[0] && v <= w[1]) return `<span class="chip fill-o">Watch</span>`;
  return `<span class="chip fill-r">Out of range</span>`;
}

// ---- body analytics views (daily readings: 7-day trend, pace, composition, insights)
const BKEYS = ["weight", "bodyFat", "muscleMass", "fatMass", "leanMass", "visceralFat", "bodyWater", "bmr"];
const WEIGH_MAIN = ["weight", "bodyFat", "muscleMass", "visceralFat", "bodyWater", "bmr"];
const RANGES = [[14, "2W"], [30, "1M"], [90, "3M"], [0, "All"]];
const bRange = () => +(localStorage.getItem("gt.bodyRange") ?? 30);
const inRange = (sm) => { const r = bRange(); if (!r || !sm.length) return sm; const end = sm[sm.length - 1].t; return sm.filter((p) => end - p.t < r * 864e5); };
const rangeBar = () => `<div class="rseg" role="group" aria-label="Chart range">${RANGES.map(([v, l]) => `<button data-act="brange" data-v="${v}" class="${bRange() === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
const signed = (n, d = 1) => `${n > 0 ? "+" : n < 0 ? "−" : "±"}${fmt(Math.abs(n), d)}`;

function trendChart(sm, unit, opt = {}) {
  const W = 640, H = opt.h || 340, P = { l: 70, r: 16, t: 36, b: 40 };
  const base = sm.length > 1 ? opt.base : null, ideal = opt.ideal, good = opt.good;
  const xs = sm.map((p) => p.t), all = sm.flatMap((p) => [p.y, p.a]).concat(base != null ? [base] : [], ideal != null ? [ideal] : []);
  let x0 = Math.min(...xs), x1 = Math.max(...xs); if (x0 === x1) { x0 -= 3 * 864e5; x1 += 3 * 864e5; }
  let y0 = Math.min(...all), y1 = Math.max(...all); const pd = Math.max((y1 - y0) * 0.18, Math.abs(y1) * 0.004, 0.2); y0 -= pd; y1 += pd;
  const X = (t) => P.l + ((t - x0) / (x1 - x0)) * (W - P.l - P.r), Y = (v) => H - P.b - ((v - y0) / (y1 - y0)) * (H - P.t - P.b);
  const dp = Math.abs(y1 - y0) < 4 ? 1 : 0;
  let g = "";
  for (let i = 0; i <= 3; i++) { const v = y0 + ((y1 - y0) * i) / 3, y = Y(v); g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}" class="g"/><text x="${P.l - 8}" y="${y + 4}" text-anchor="end" class="ax">${fmt(v, dp)}</text>`; }
  const f = (t) => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short", timeZone: "UTC" });
  g += `<text x="${P.l}" y="${H - 8}" class="ax">${f(x0)}</text><text x="${W - P.r}" y="${H - 8}" text-anchor="end" class="ax">${f(x1)}</text>`;
  if (good) { const ya = Y(Math.min(good[1], y1)), yb = Y(Math.max(good[0], y0)); if (yb > ya) g += `<rect class="gband" x="${P.l}" width="${W - P.l - P.r}" y="${ya}" height="${yb - ya}"/><text class="ax gbt" x="${W - P.r - 4}" y="${yb - 8}" text-anchor="end">HEALTHY ${good[0]}–${good[1]}</text>`; }
  if (ideal != null) g += `<line class="il" x1="${P.l}" x2="${W - P.r}" y1="${Y(ideal)}" y2="${Y(ideal)}"/><text class="ax ilt" x="${P.l + 4}" y="${Y(ideal) + (Y(ideal) < P.t + 30 ? 22 : -8)}">IDEAL ${fmt(ideal, 1)}</text>`;
  if (base != null) g += `<line class="bl" x1="${P.l}" x2="${W - P.r}" y1="${Y(base)}" y2="${Y(base)}"/><text class="ax blt" x="${P.l + 4}" y="${Y(base) - 6}">START ${fmt(base, 1)}</text>`;
  g += sm.map((p) => `<circle class="raw" r="${sm.length > 60 ? 2.5 : 4}" cx="${X(p.t).toFixed(1)}" cy="${Y(p.y).toFixed(1)}"/>`).join("");
  if (sm.length > 1) g += `<path class="ln" d="${sm.map((p, i) => `${i ? "L" : "M"}${X(p.t).toFixed(1)},${Y(p.a).toFixed(1)}`).join("")}"/>`;
  const L = sm[sm.length - 1];
  g += `<circle class="pt pr" r="6" cx="${X(L.t).toFixed(1)}" cy="${Y(L.a).toFixed(1)}"/>`;
  g += `<text class="lv" text-anchor="end" x="${W - P.r}" y="${Math.max(18, Math.min(Y(L.a) - 14, H - P.b - 8))}">${fmt(L.a, 1)} ${esc(unit)}</text>`;
  return `<svg class="chart big tchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Trend, 7-day average ${fmt(L.a, 1)} ${esc(unit)}">${g}</svg>
    <div class="legend"><span><i class="lg-raw"></i>Daily reading</span><span><i class="lg-avg"></i>7-day average</span>${base != null ? `<span><i class="lg-base"></i>Start</span>` : ""}${ideal != null ? `<span><i class="lg-ideal"></i>Ideal</span>` : ""}${good ? `<span><i class="lg-good"></i>Healthy range</span>` : ""}</div>`;
}

// Change since start for two series on one axis (fat vs lean mass).
function deltaChart(a, b, ba, bb) {
  const W = 640, H = 300, P = { l: 70, r: 16, t: 30, b: 40 };
  const pa = a.map((p) => ({ t: p.t, v: p.a - ba })), pb = b.map((p) => ({ t: p.t, v: p.a - bb }));
  const xs = pa.concat(pb).map((p) => p.t), vs = pa.concat(pb).map((p) => p.v).concat([0]);
  let x0 = Math.min(...xs), x1 = Math.max(...xs); if (x0 === x1) x1 = x0 + 864e5;
  let y0 = Math.min(...vs), y1 = Math.max(...vs); const pd = Math.max((y1 - y0) * 0.2, 0.3); y0 -= pd; y1 += pd;
  const X = (t) => P.l + ((t - x0) / (x1 - x0)) * (W - P.l - P.r), Y = (v) => H - P.b - ((v - y0) / (y1 - y0)) * (H - P.t - P.b);
  let g = `<line class="bl" x1="${P.l}" x2="${W - P.r}" y1="${Y(0)}" y2="${Y(0)}"/>`;
  for (let i = 0; i <= 3; i++) { const v = y0 + ((y1 - y0) * i) / 3; g += `<text x="${P.l - 8}" y="${Y(v) + 4}" text-anchor="end" class="ax">${signed(v, 1)}</text>`; }
  const line = (pts, cls) => `<path class="${cls}" d="${pts.map((p, i) => `${i ? "L" : "M"}${X(p.t).toFixed(1)},${Y(p.v).toFixed(1)}`).join("")}"/>`;
  g += line(pa, "ln ln-fat") + line(pb, "ln ln-lean");
  const f = (t) => new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short", timeZone: "UTC" });
  g += `<text x="${P.l}" y="${H - 8}" class="ax">${f(x0)}</text><text x="${W - P.r}" y="${H - 8}" text-anchor="end" class="ax">${f(x1)}</text>`;
  const la = pa[pa.length - 1], lb = pb[pb.length - 1];
  return `<svg class="chart big" viewBox="0 0 ${W} ${H}" role="img" aria-label="Fat and lean mass change">${g}</svg>
    <div class="legend"><span><i class="lg-fat"></i>Fat mass <b>${signed(la.v)} kg</b></span><span><i class="lg-lean"></i>Lean mass <b>${signed(lb.v)} kg</b></span></div>`;
}

const tOpt = (k, S) => { const d = metricDef(k); return { base: S.base.y, ideal: d.ideal, good: d.ranges && d.ranges.good }; };
// Gap from where you are to the ideal for each metric that has one.
function idealRows(S) {
  const rows = [];
  for (const k of ["weight", "bodyFat", "fatMass", "bmi", "visceralFat", "bodyWater", "metabolicAge"]) {
    const st = S[k] || BS.stats(store.metrics.entries, k, num); if (!st) continue;
    const d = metricDef(k), cur = st.trend, g = d.ranges && d.ranges.good;
    let goal = d.ideal, tgt = goal != null ? `${fmt(goal, 1)}` : g ? `${g[0]}–${g[1]}` : null; if (!tgt) continue;
    let gap = goal != null ? goal - cur : cur < g[0] ? g[0] - cur : cur > g[1] ? g[1] - cur : 0;
    const done = goal != null ? (d.better === "up" ? cur >= goal : k === "metabolicAge" ? cur <= goal : Math.abs(gap) < (k === "weight" || k === "fatMass" ? 0.5 : 0.3)) : gap === 0;
    const start = st.base.y, pct = goal != null && start !== goal ? Math.max(0, Math.min(100, ((start - cur) / (start - goal)) * 100)) : done ? 100 : 0;
    rows.push({ k, d, cur, tgt, gap, done, pct, inRange: g && cur >= g[0] && cur <= g[1] });
  }
  return rows;
}
function idealCard(S) {
  const rows = idealRows(S); if (!rows.length) return "";
  return `<div class="card ideal">${rows.map((r) => `<a class="irow" href="#/metric/${r.k}"><div class="it"><b>${esc(r.d.label)}</b><span class="mono">${fmt(r.cur, 1)} → <em>${r.tgt}</em> ${esc(r.d.unit)}</span></div>
    <div class="ig">${r.done ? `<span class="chip fill-l">✓ ${r.d.ideal != null && r.k !== "metabolicAge" ? "At ideal" : "In range"}</span>` : `<span class="togo">${signed(r.gap, 1)} ${esc(r.d.unit)} to go</span>${r.inRange ? `<span class="tiny mute"> · already in healthy range</span>` : ""}`}</div>
    ${r.d.ideal != null && !r.done ? `<div class="ibar"><i style="width:${r.pct}%"></i></div>` : ""}</a>`).join("")}</div>`;
}
function trendCard(k, S) {
  const def = metricDef(k), early = S.days < 3, val = early ? S.last.y : S.trend, d = S.change;
  const dp = Math.abs(val) >= 500 ? 0 : 1, cls = deltaClass(def, Math.round(d * 100) / 100);
  return `<a class="metric" href="#/metric/${encodeURIComponent(k)}"><div class="k">${esc(def.label)}</div><div class="v">${fmt(val, dp)}<small>${esc(def.unit)}</small></div>
    <div class="d ${S.days ? cls : "flat"}">${S.days ? `${signed(d, dp ? 1 : 0)} since start` : "Baseline"}</div>
    <div class="tiny mute">${early ? `Latest · ${nice(S.last.d)}` : `7-day avg${S.pace != null ? ` · ${signed(S.pace, dp ? 2 : 0)}/wk` : ""}`}</div>${def.ideal != null ? `<div class="tiny ilc">Ideal ${def.ideal}</div>` : def.ranges && def.ranges.good ? `<div class="tiny mute">Healthy ${def.ranges.good[0]}–${def.ranges.good[1]}</div>` : ""}${spark(S.ser.slice(-30).map((p) => p.a))}</a>`;
}

VIEWS.body = () => {
  const m = store.metrics, E = m.entries, T = today();
  const keys = new Set(E.flatMap((e) => Object.keys(e.values || {})));
  const S = Object.fromEntries(BKEYS.map((k) => [k, BS.stats(E, k, num)]).filter(([, s]) => s));
  const C = BS.consistency(E, T);
  let n = 1;
  let h = topbar() + syncBanner() + `<section class="sec"><h2>Body <small>${C.total} day${C.total === 1 ? "" : "s"} logged</small></h2>`;

  // 01 weigh-in
  const todays = E.filter((e) => e.date === T && e.values && e.values.weight != null).pop();
  const lastOf = (k) => { const s = BS.daily(E, k, num); return s.length ? s[s.length - 1].y : ""; };
  const field = (k) => { const d = metricDef(k); return `<label class="lbl">${esc(d.label)}${d.unit ? ` <span class="u">${esc(d.unit)}</span>` : ""}<input class="field" data-wk="${k}" inputmode="decimal" placeholder="${esc(lastOf(k))}"></label>`; };
  const more = Object.keys(m.definitions).filter((k) => (m.definitions[k].group === "body") && !WEIGH_MAIN.includes(k));
  h += `<section class="sec" data-r>${secH(n++, "Weigh-in", todays ? "Done today" : nice(T, { weekday: "long", day: "numeric", month: "short" }))}`;
  if (todays) h += `<div class="card sh-l done-in"><b>✓ ${fmt(num(todays.values.weight), 1)} kg logged today.</b> <span class="mute">See you tomorrow morning.</span></div>`;
  h += `<details class="card fold weigh"${todays ? "" : " open"}><summary><h3>${todays ? "Log again / fix today" : "Today's scale readings"}</h3></summary>
    <p class="small mute" style="margin:8px 0 12px">Morning, after the toilet, before food or water. Fill what the scale shows; grey numbers are your last reading. Or just send the screenshot in chat.</p>
    <div class="wgrid">${WEIGH_MAIN.map(field).join("")}</div>
    <details class="morefields"><summary>More from the scale (${more.length})</summary><div class="wgrid">${more.map(field).join("")}</div></details>
    <div class="wrow"><label class="lbl">Date<input class="field" id="wd" type="date" value="${T}" max="${T}"></label><button class="btn" data-act="weigh">Save readings</button></div></details></section>`;

  if (!S.weight && !keys.size) h += `<div class="card sh-c"><h3>No readings yet</h3><p style="margin:8px 0 0">Log your first weigh-in above, or send a scale screenshot in chat.</p></div>`;

  if (S.weight) {
    // 02 readout
    const ins = BS.insights(E, T, num);
    h += `<section class="sec" data-r>${secH(n++, "Readout", "what the numbers say")}<div class="insights">${ins.map((i) => `<div class="ins ${i.tone}"><b>${esc(i.title)}</b><p>${esc(i.text)}</p></div>`).join("")}</div></section>`;

    h += `<section class="sec" data-r>${secH(n++, "Ideal", "your perfection point")}${idealCard(S)}${S.leanMass && metricDef("bodyFat").ideal ? `<div class="ins info" style="margin-top:12px"><b>The real goal</b><p>Keep your ~${fmt(S.leanMass.trend, 1)} kg of lean mass and get to ${metricDef("bodyFat").ideal}% body fat, and you'd weigh about ${fmt(S.leanMass.trend / (1 - metricDef("bodyFat").ideal / 100), 1)} kg. So it's about losing fat, not just weight: lift heavy and eat enough protein so the muscle stays.</p></div>` : ""}<p class="small mute" style="margin-top:8px">Bar = how far you've come from day one. Tap a row for its chart and where the target comes from.</p></section>`;
    // 03 trend
    const W = S.weight;
    h += `<section class="sec" data-r>${secH(n++, "Trend", "bodyweight", rangeBar())}`;
    h += `<div class="tiles"><div class="tile"><b>${fmt(W.days < 3 ? W.last.y : W.trend, 1)}</b><span>${W.days < 3 ? "Latest" : "7-day avg"} · kg</span></div>
      <div class="tile"><b>${W.days ? signed(W.change) : "0"}</b><span>since ${nice(W.base.d)}</span></div>
      <div class="tile"><b>${W.pace != null ? signed(W.pace, 2) : "—"}</b><span>kg / week</span>${W.pace == null ? `<em>after ~1 week of data</em>` : ""}</div>
      <div class="tile"><b>${C.streak}</b><span>day streak</span><em>${C.last14}/14 days logged</em></div></div>`;
    h += `<div class="card">${trendChart(inRange(W.ser), "kg", tOpt("weight", W))}${W.ser.length < 2 ? `<p class="small mute" style="margin:8px 0 0">Day one. Each morning adds a dot, and a 7-day average line appears to smooth out water and food swings.</p>` : ""}</div>`;
    h += `</section>`;

    // 04 composition
    if (S.fatMass && S.leanMass) {
      h += `<section class="sec" data-r>${secH(n++, "Composition", "fat vs lean, change since start")}`;
      h += S.fatMass.ser.length >= 2 ? `<div class="card">${deltaChart(inRange(S.fatMass.ser), inRange(S.leanMass.ser), S.fatMass.base.y, S.leanMass.base.y)}</div>` : `<div class="card"><h3>Fat mass</h3>${trendChart(S.fatMass.ser, "kg", tOpt("fatMass", S.fatMass))}<p class="small mute" style="margin:8px 0 0">From tomorrow this becomes fat vs lean: how much of any change is fat and how much is muscle and water.</p></div>`;
      h += `</section>`;
    }

    // 05 key metrics
    h += `<section class="sec" data-r>${secH(n++, "Key numbers", "tap for detail")}<div class="mgrid">${BKEYS.filter((k) => S[k] && keys.has(k)).map((k) => trendCard(k, S[k])).join("")}</div></section>`;

    // 06 weekly
    const wk = BS.weekly(W.ser);
    if (wk.length >= 1 && W.ser.length >= 3) {
      const wf = (k) => { const s = S[k]; if (!s) return new Map(); return new Map(BS.weekly(s.ser).map((w) => [w.d, w.avg])); };
      const bf = wf("bodyFat"), mm = wf("muscleMass");
      h += `<section class="sec" data-r>${secH(n++, "Weekly averages")}<div class="card"><table class="t"><thead><tr><th>Week of</th><th class="n">Weight</th><th class="n">Δ</th><th class="n">Fat %</th><th class="n">Muscle</th></tr></thead><tbody>${wk.slice().reverse().slice(0, 12).map((w, i, arr) => { const prev = arr[i + 1]; const d = prev ? w.avg - prev.avg : null; return `<tr><td>${nice(w.d)} <span class="tiny mute">${w.n}d</span></td><td class="n">${fmt(w.avg, 1)}</td><td class="n ${d == null ? "" : d < 0 ? "dn" : d > 0 ? "up" : ""}">${d == null ? "—" : signed(d)}</td><td class="n">${bf.has(w.d) ? fmt(bf.get(w.d), 1) : "—"}</td><td class="n">${mm.has(w.d) ? fmt(mm.get(w.d), 1) : "—"}</td></tr>`; }).join("")}</tbody></table></div></section>`;
    }
  }

  // all metrics by group
  const groups = m.groups.concat(m.groups.some((g) => g.id === "other") ? [] : [{ id: "other", name: "Other" }]);
  let gh = "";
  for (const g of groups) {
    const ks = [...keys].filter((k) => (metricDef(k).group || "other") === g.id && !BKEYS.includes(k));
    if (!ks.length) continue;
    gh += `<h3 style="margin-top:22px">${esc(g.name)}</h3><div class="mgrid">`;
    for (const k of ks) {
      const def = metricDef(k), ser = metricSeries(k), L = ser[ser.length - 1], F = ser[0];
      const d = ser.length > 1 ? L.y - F.y : 0;
      gh += `<a class="metric" href="#/metric/${encodeURIComponent(k)}"><div class="k">${esc(def.label)}</div><div class="v">${esc(L.raw)}<small>${esc(def.unit)}</small></div>
        <div class="d ${deltaClass(def, d)}">${ser.length > 1 ? `${signed(d, 2)} since start` : nice(L.d)}</div>${rangeChip(def, L.y)}${spark(ser.map((s) => s.y))}</a>`;
    }
    gh += `</div>`;
  }
  if (gh) h += `<section class="sec" data-r>${secH(n++, "All metrics")}${gh}</section>`;

  if ((m.checkups || []).length) {
    h += `<div class="card sh-p"><h2>Check-ups</h2><table class="t"><tbody>${m.checkups.map((c) => {
      let tag = `<span class="chip fill-o">Not logged</span>`;
      if (c.last) { const nx = parse(c.last); nx.setMonth(nx.getMonth() + (c.everyMonths || 12)); const left = daysBetween(today(), ymd(nx)); tag = left < 0 ? `<span class="chip fill-r">Overdue ${-left} d</span>` : `<span class="chip ${left < 45 ? "fill-o" : "fill-l"}">Next by ${nice(ymd(nx))}</span>`; }
      return `<tr><td>${c.link ? `<a href="${esc(c.link)}"><b>${esc(c.label)}</b> →</a>` : `<b>${esc(c.label)}</b>`}${c.note ? `<div class="tiny mute">${esc(c.note)}</div>` : ""}</td><td class="n">${c.last ? nice(c.last, { day: "numeric", month: "short", year: "numeric" }) : "—"}</td><td class="n">${tag}</td></tr>`;
    }).join("")}</tbody></table></div>`;
  }

  const defs = Object.entries(m.definitions).filter(([, d]) => d.group !== "body");
  h += `<details class="card fold sh-y"><summary><h2>Other reading</h2></summary><p class="small mute" style="margin:8px 0 0">Waist, blood pressure, resting heart rate…</p><div class="stack" style="margin-top:12px">
    <label class="lbl">Metric<select class="field" id="qm">${defs.map(([k, d]) => `<option value="${k}">${esc(d.label)}${d.unit ? " (" + esc(d.unit) + ")" : ""}</option>`).join("")}</select></label>
    <div class="setup" style="margin:0"><label class="lbl">Value<input class="field" id="qv" inputmode="decimal" placeholder="80.5"></label><label class="lbl">Date<input class="field" id="qd" type="date" value="${T}" max="${T}"></label></div>
    <button class="btn" data-act="qlog">Add reading</button></div></details>`;

  if (E.length) {
    h += `<h3 style="margin-top:30px">Latest reports</h3>`;
    for (const e of E.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 7)) {
      const vs = Object.entries(e.values || {});
      h += `<details class="card fold"><summary><div><b>${nice(e.date, { day: "numeric", month: "short", year: "numeric" })}</b> <span class="mute small">· ${esc(e.source || "report")} · ${vs.length} value${vs.length === 1 ? "" : "s"}</span>${e._local ? ` <span class="chip fill-o">Not synced</span>` : ""}</div></summary>
        <table class="t"><tbody>${vs.map(([k, v]) => `<tr><td><a href="#/metric/${encodeURIComponent(k)}">${esc(metricDef(k).label)}</a></td><td class="n">${esc(v)} ${esc(metricDef(k).unit)}</td></tr>`).join("")}</tbody></table>${e.notes ? `<p class="small mute">${esc(e.notes)}</p>` : ""}</details>`;
    }
  }
  return h + `</section><p class="foot">Trend = average of the last 7 days, so one salty dinner doesn't look like fat gain. Data lives in <code>data/metrics.json</code>.</p>`;
};

VIEWS.metric = (key) => {
  const def = metricDef(key), S = BS.stats(store.metrics.entries, key, num);
  let h = topbar() + `<section class="sec"><h2>${esc(def.label)} <small>${esc(def.unit)}</small></h2>`;
  if (!S) return h + `<div class="empty">No readings yet.</div></section>`;
  const dp = Math.abs(S.last.y) >= 500 ? 0 : key === "weight" ? 1 : 2, early = S.days < 3;
  const cls = deltaClass(def, Math.round(S.change * 100) / 100);
  h += `<div class="tiles"><div class="tile"><b>${fmt(S.last.y, dp)}</b><span>Latest · ${nice(S.last.d)}</span></div>
    <div class="tile"><b>${early ? "—" : fmt(S.trend, dp)}</b><span>7-day avg</span>${early ? `<em>after 3 days</em>` : ""}</div>
    <div class="tile${S.days && cls === "good" ? " fire" : ""}"><b>${S.days ? signed(S.change, dp) : "0"}</b><span>since ${nice(S.base.d)}</span></div>
    <div class="tile"><b>${S.pace != null ? signed(S.pace, dp) : "—"}</b><span>per week</span>${S.noise != null ? `<em>daily swing ±${fmt(S.noise, dp)}</em>` : ""}</div></div>`;
  h += `<div class="card">${S.ser.length >= 2 ? `<div class="chead">${rangeBar()}</div>` : ""}${trendChart(inRange(S.ser), def.unit, tOpt(key, S))}</div>`;
  if (def.idealNote) h += `<p class="small mute">${def.ideal != null ? `<b class="ilc">Ideal ${def.ideal} ${esc(def.unit)}.</b> ` : ""}${esc(def.idealNote)}</p>`;
  if (def.ranges && def.ranges.good) h += `<p class="small mute">Healthy range: ${def.ranges.good[0]}–${def.ranges.good[1]} ${esc(def.unit)} ${rangeChip(def, S.last.y)}</p>`;
  const wk = BS.weekly(S.ser);
  if (wk.length >= 2) h += `<div class="card"><h3>Weekly averages</h3><table class="t"><tbody>${wk.slice().reverse().slice(0, 12).map((w, i, a) => { const p = a[i + 1]; return `<tr><td>${nice(w.d)} <span class="tiny mute">${w.n}d</span></td><td class="n">${fmt(w.avg, dp)}</td><td class="n mute">${p ? signed(w.avg - p.avg, dp) : ""}</td></tr>`; }).join("")}</tbody></table></div>`;
  h += `<div class="card"><h3>Every reading</h3><table class="t"><tbody>${S.ser.slice().reverse().map((s) => `<tr><td>${nice(s.d, { weekday: "short", day: "numeric", month: "short" })}</td><td class="n">${fmt(s.y, dp)}</td><td class="n mute">${S.ser.length > 2 ? `avg ${fmt(s.a, dp)}` : ""}</td></tr>`).join("")}</tbody></table></div>`;
  return h + `</section><p class="foot"><a href="#/body">← Body</a></p>`;
};


// ---------- ANNUAL CHECKUP (data/labs) ----------
let LABS = null, labsLoading = false;
async function loadLabs() {
  if (labsLoading) return; labsLoading = true;
  const get = async (p) => { const r = await fetch(`./${p}?t=${Date.now()}`, { cache: "no-store" }); return r.ok ? r.json() : null; };
  const idx = (await get("data/labs/index.json")) || { reports: [] };
  const reps = (await Promise.all(idx.reports.map((d) => get(`data/labs/${d}.json`)))).filter(Boolean).sort((a, b) => (a.date < b.date ? -1 : 1));
  LABS = { idx, reps };
  if (route.name === "checkup") render();
}
const labStatus = (t) => {
  if (t.info) return "info";
  if (t.value == null) return t.ok === false ? "out" : "ok";
  if (t.lo != null && t.value < t.lo) return "low";
  if (t.hi != null && t.value > t.hi) return "high";
  return "ok";
};
const labRange = (t) => (t.lo != null && t.hi != null ? `${t.lo}–${t.hi}` : t.hi != null ? `< ${t.hi}` : t.lo != null ? `> ${t.lo}` : "");
function labBar(t) {
  if (t.value == null || (t.lo == null && t.hi == null)) return "";
  const lo = t.lo ?? 0, hi = t.hi ?? t.lo * 2, span = hi - lo || 1;
  const a = lo - span * 0.35, b = hi + span * 0.35, pos = Math.max(0, Math.min(100, ((t.value - a) / (b - a)) * 100));
  const g0 = ((lo - a) / (b - a)) * 100, g1 = ((hi - a) / (b - a)) * 100;
  return `<div class="rbar" aria-hidden="true"><span class="ok" style="left:${g0}%;width:${g1 - g0}%"></span><i class="${labStatus(t)}" style="left:${pos}%"></i></div>`;
}

VIEWS.checkup = (date) => {
  let h = topbar() + `<section class="sec"><h2>Checkup <small>annual blood work</small></h2>`;
  if (!LABS) { loadLabs(); return h + `<div class="empty">Loading…</div></section>`; }
  const reps = LABS.reps;
  if (!reps.length) return h + `<div class="empty"><b>No checkups yet</b>Send the lab report PDF in chat.</div></section>`;
  const R = reps.find((r) => r.date === date) || reps[reps.length - 1];
  const prev = reps.filter((r) => r.date < R.date).pop();
  const pv = new Map(prev ? prev.panels.flatMap((p) => p.tests).map((t) => [t.key, t]) : []);
  const tests = R.panels.flatMap((p) => p.tests), scored = tests.filter((t) => labStatus(t) !== "info");
  const flagged = scored.filter((t) => !["ok"].includes(labStatus(t)));
  const due = parse(R.date); due.setMonth(due.getMonth() + (LABS.idx.everyMonths || 12));
  const left = daysBetween(today(), ymd(due));
  let n = 1;
  if (reps.length > 1) h += `<div class="rseg yrs">${reps.map((r) => `<a href="#/checkup/${r.date}" class="${r === R ? "on" : ""}">${r.date.slice(0, 4)}</a>`).join("")}</div>`;
  h += `<div class="tiles"><div class="tile"><b>${scored.length - flagged.length}<small>/${scored.length}</small></b><span>in range</span></div>
    <div class="tile${flagged.length ? " fire" : ""}"><b>${flagged.length}</b><span>flagged</span></div>
    <div class="tile"><b>${nice(R.date, { month: "short" })}</b><span>tested ${nice(R.date, { day: "numeric", month: "short", year: "numeric" })}</span></div>
    <div class="tile"><b>${left < 0 ? "Due" : Math.ceil(left / 30) + "<small>mo</small>"}</b><span>${left < 0 ? `overdue since ${nice(ymd(due))}` : `next by ${nice(ymd(due), { month: "short", year: "numeric" })}`}</span></div></div>`;

  // headline readout
  const by = (k) => tests.find((t) => t.key === k);
  const good = [["Blood sugar", ["glucoseFasting", "hba1c"]], ["Cholesterol", ["ldl", "hdl", "triglycerides", "cholTotal"]], ["Thyroid", ["tsh", "t3", "t4"]], ["Vitamins D & B12", ["vitD", "b12"]], ["Kidneys", ["creatinine", "egfr", "uacr"]], ["Liver enzymes", ["ast", "alt", "alp", "ggt"]], ["Haemoglobin & iron indices", ["hb", "mcv", "mch"]]]
    .filter(([, ks]) => ks.every((k) => !by(k) || labStatus(by(k)) === "ok") && ks.some(by)).map(([l]) => l);
  h += `<section class="sec" data-r>${secH(n++, "Readout", "the short version")}<div class="insights">`;
  if (good.length) h += `<div class="ins good"><b>All normal</b><p>${esc(good.join(", "))}.</p></div>`;
  for (const t of flagged) h += `<div class="ins warn"><b>${esc(t.name)} · ${labStatus(t) === "high" ? "high" : "low"}</b><p><span class="mono">${esc(t.value)} ${esc(t.unit || "")}</span> (range ${esc(labRange(t))}). ${esc(t.note || "Slightly outside the lab's range.")}</p></div>`;
  if (prev) {
    const moved = scored.filter((t) => pv.has(t.key) && t.value != null && labStatus(pv.get(t.key)) !== labStatus(t));
    h += `<div class="ins info"><b>vs ${prev.date.slice(0, 4)}</b><p>${moved.length ? `${moved.length} result${moved.length > 1 ? "s" : ""} changed status: ${esc(moved.map((t) => `${t.name} (${labStatus(pv.get(t.key))} → ${labStatus(t)})`).join(", "))}.` : "Nothing changed between in-range and out-of-range."}</p></div>`;
  }
  h += `</div><p class="small mute" style="margin-top:10px">Ranges are the lab's own. A value just outside a range is common and usually not a problem by itself; flagged items are worth mentioning at your next doctor visit.</p></section>`;

  // panels
  for (const p of R.panels) {
    const bad = p.tests.filter((t) => !["ok", "info"].includes(labStatus(t))).length;
    h += `<section class="sec" data-r>${secH(n++, esc(p.name), bad ? `${bad} flagged` : "all normal")}<div class="card labs">`;
    for (const t of p.tests) {
      const st = labStatus(t), o = pv.get(t.key);
      const d = o && o.value != null && t.value != null ? t.value - o.value : null;
      h += `<div class="lab ${st}"><div class="lt"><b>${esc(t.name)}</b>${st === "high" || st === "low" ? `<span class="chip fill-o">${st}</span>` : ""}</div>
        <div class="lv"><span class="val">${t.value != null ? esc(t.value) : esc(t.text)}</span> <small>${esc(t.unit || "")}</small>${d != null ? `<span class="prev">${d > 0 ? "▲" : d < 0 ? "▼" : "■"} ${fmt(Math.abs(d), 2)} vs ${o.value}</span>` : ""}</div>
        ${labBar(t)}${labRange(t) ? `<div class="tiny mute">Range ${esc(labRange(t))} ${esc(t.unit || "")}</div>` : ""}${t.note && st === "ok" ? `<div class="tiny mute">${esc(t.note)}</div>` : ""}</div>`;
    }
    h += `</div></section>`;
  }
  return h + `</section><p class="foot">Source: ${esc(R.source)}, ${nice(R.date, { day: "numeric", month: "long", year: "numeric" })}. Not medical advice. Data in <code>data/labs/</code>.</p>`;
};

// ---------- ROUTINE ----------
VIEWS.routine = (vid) => {
  const idx = store.routineIndex;
  const r = store.routines[vid] || currentRoutine();
  const meta = idx.versions.find((v) => v.id === r.id) || {};
  const isCur = r.id === idx.current;
  const tk = DOW[new Date().getDay()];
  let h = topbar();
  h += `<section class="card ${isCur ? "y" : "o"} hero"><div class="kicker">${isCur ? "Current routine" : "Archived routine"} · ${esc(r.id)}</div><h1>${esc(r.name)}</h1>
    <div class="meta">${isCur ? "Since" : "Used"} ${nice(meta.from || r.effectiveFrom, { day: "numeric", month: "short", year: "numeric" })}${meta.to ? " → " + nice(meta.to, { day: "numeric", month: "short", year: "numeric" }) : ""}</div><p style="margin:0;font-weight:600">${esc(r.changes || meta.summary || "")}</p></section>`;
  if (idx.versions.length > 1) h += `<div class="versions">${idx.versions.slice().reverse().map((v) => `<a class="chip ${v.id === r.id ? "fill-y" : ""}" href="#/routine/${esc(v.id)}">${esc(v.id)}${v.id === idx.current ? " · now" : ""}</a>`).join("")}</div>`;
  h += `<section class="sec"><h2>The week</h2><div class="sched">${WEEK.map((k) => { const d = r.days[r.schedule[k]]; return `<div class="${d.rest ? "rest" : ""}${isCur && k === tk ? " now" : ""}"><b>${k.toUpperCase()}</b><span>${esc(d.name)}</span></div>`; }).join("")}</div></section>`;
  h += `<section class="card sh-c daycard"><h2>Every gym day</h2><p class="k">Warm-up · ~5 min</p><ol>${(r.common.warmup || []).map((x) => `<li>${esc(x)} ${howT(x)}</li>`).join("")}<li>The day's push-ups (a different variation each day) + pelvic floor set (max holds and quick squeezes alternate)</li>${r.common.rampUp ? `<li>${esc(r.common.rampUp)}</li>` : ""}</ol>${(r.common.cooldown || []).length ? `<p class="k">Cool-down · 5 min</p><ol>${r.common.cooldown.map((x) => `<li>${esc(x)} ${howT(x)}</li>`).join("")}</ol>` : ""}${r.common.after ? `<p class="k">Then</p><p style="margin:6px 0 0">${esc(r.common.after)}</p>` : ""}</section>`;
  h += `<div class="daygrid">`;
  const order = []; for (const k of WEEK) if (!order.includes(r.schedule[k])) order.push(r.schedule[k]);
  order.forEach((key, i) => {
    const d = r.days[key]; const days = WEEK.filter((k) => r.schedule[k] === key).map((k) => k.toUpperCase()).join(" & ");
    h += `<section class="card daycard" style="--c:${PC[i % PC.length]};box-shadow:5px 5px 0 ${PC[i % PC.length]}"><div class="row between"><h2>${esc(d.name)}${d.sub ? ` <small>${esc(d.sub)}</small>` : ""}</h2><span class="chip">${days}</span></div>`;
    if (d.rest) h += `<ul>${d.items.map((x) => `<li>${esc(x)} ${howT(x)}</li>`).join("")}</ul>`;
    else {
      h += `<p class="k">Warm-up</p><p style="margin:6px 0 0">${d.warmup.map((x) => `${esc(x)}${howT(x)}`).join(" · ")}</p><ul class="exl" style="margin-top:8px">${d.exercises.map((e) => `<li data-act="how" data-id="${esc(e.id)}"><span><b>▶ ${esc(e.name)}</b>${e.note ? `<br><span class="small mute">${esc(e.note)}</span>` : ""}${evLine(e.ev)}</span><span class="sr">${e.sets} × ${e.reps[0] === e.reps[1] ? e.reps[0] : e.reps.join("–")}</span></li>`).join("")}</ul>`;
      if (d.finisher) h += `<p class="k">Finisher</p><p style="margin:6px 0 0">${esc(d.finisher)} <button class="howbtn" data-act="how" data-fin="${esc(d.finisher)}">▶ How</button></p>`;
      if (isCur) h += `<a class="btn sm" style="margin-top:14px" href="#/log/${today()}" data-act="startday" data-day="${key}">Start this workout</a>`;
    }
    h += `</section>`;
  });
  h += `</div>`;
  h += `<section class="card"><h2>Rules</h2><ul class="prlist">${r.rules.map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ul></section>`;
  if (r.research && r.research.length) h += `<details class="card fold"><summary><h2>Why this plan <small>the research</small></h2></summary><ul class="prlist">${r.research.map((x) => `<li><span><b>${esc(x.claim)}</b><br><span class="tiny mute">${esc(x.source)}</span></span></li>`).join("")}</ul></details>`;
  if (r.habits && r.habits.length) h += `<section class="card sh-l"><h2>Daily habits</h2><table class="t"><tbody>${r.habits.map((x) => `<tr><td><b>${esc(x.name)}</b></td><td class="n mute">${esc(x.target)}</td></tr>`).join("")}</tbody></table></section>`;
  if (r.equipment) h += `<section class="card"><h2>Home gym kit</h2><div class="row" style="margin-top:10px">${r.equipment.map((x) => `<span class="chip">${esc(x)}</span>`).join("")}</div></section>`;
  if (r.notes) h += r.notes.map((n) => `<section class="card sh-p"><p style="margin:0">${esc(n)}</p></section>`).join("");
  if (idx.versions.length) h += `<section class="sec"><h2>Routine history</h2>${idx.versions.slice().reverse().map((v) => `<a class="sess" href="#/routine/${esc(v.id)}" style="--c:${v.id === idx.current ? "var(--yellow)" : "var(--line)"}"><div class="dt"><b>${esc(v.id)}</b></div><div class="grow"><h3>${esc(v.name)}</h3><p>${nice(v.from, { day: "numeric", month: "short", year: "numeric" })} → ${v.to ? nice(v.to, { day: "numeric", month: "short", year: "numeric" }) : "now"}</p><p>${esc(v.summary || "")}</p></div></a>`).join("")}</section>`;
  return h + `<p class="foot">Want a change? Ask Claude in the Health project. The old version stays here.</p>`;
};

// ---------- SETTINGS ----------
// ---- device pairing: move this device's GitHub connection to another device (never stored in the repo)
const PAIR = "IRONLOG1:";
const pairCode = () => PAIR + btoa(JSON.stringify({ t: getToken(), ...getRepo() }));
function readPair(txt) {
  const m = String(txt || "").match(/IRONLOG1:([A-Za-z0-9+/=_-]+)/) || String(txt || "").match(/#\/pair\/([A-Za-z0-9+/=_%-]+)/);
  if (!m) return null;
  try { const o = JSON.parse(atob(decodeURIComponent(m[1]))); return o.t ? o : null; } catch { return null; }
}
async function applyPair(o) {
  setToken(o.t); setRepo({ owner: o.owner, repo: o.repo, branch: o.branch || "main" });
  try { const name = await testConnection(); toast(`Paired · connected to ${name} ✓`); await loadAll(); invalidate(); try { await flushOutbox(); } catch {} }
  catch (err) { toast("Pairing code didn't work: " + err.message, true); }
}
const pairBox = () => `<div class="card o pairbox"><h2>Connect this device</h2><p class="small" style="margin:8px 0 12px">On a device that's already connected, open Settings → <b>Link another device</b> → Copy pairing code. Then come back here.</p><div class="row"><button class="btn pink" data-act="pastepair">Paste pairing code</button></div><label class="lbl" style="margin-top:12px">…or paste it here<input class="field" id="paircode" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="IRONLOG1:…"></label><button class="btn ghost sm" style="margin-top:10px" data-act="usepair">Connect</button></div>`;

VIEWS.pair = (code) => {
  const o = readPair("IRONLOG1:" + (code || ""));
  if (o) setTimeout(async () => { await applyPair(o); location.hash = "#/home"; }, 50);
  return topbar() + `<section class="sec"><h2>Pairing</h2>${o ? `<p class="hint">Connecting this device…</p>` : `<div class="empty"><b>That link didn't work</b>Copy a fresh pairing code from a connected device.</div>`}</section>`;
};

VIEWS.settings = () => {
  const repo = getRepo(), tok = getToken();
  const n = getOutbox().length + getMetricOutbox().length;
  let h = topbar() + `<section class="sec"><h2>${isBaked() ? "Customize" : "Settings"}</h2>${isBaked() ? `<p class="hint">Sessions sync to GitHub automatically on every device. Nothing to set up.</p>` : ""}`;
  if (isBaked()) {
    if (n) h += `<div class="banner"><span>${n} item${n > 1 ? "s" : ""} waiting to sync</span><button class="btn sm dark" data-act="sync">Sync now</button></div>`;
  } else {
  h += `<div class="card ${tok ? "l" : "o"}"><h2>${tok ? "Connected to GitHub" : "Not connected"}</h2><p style="margin:8px 0 0;font-weight:600">${tok ? `Sessions you finish are committed to <b>${esc(repo.owner)}/${esc(repo.repo)}</b> straight from this device.` : "Sessions are saved on this device only until you add a GitHub token."}</p>${n ? `<p style="margin:8px 0 0;font-weight:700">${n} item${n > 1 ? "s" : ""} waiting to sync.</p>` : ""}${tok && n ? `<button class="btn dark sm" style="margin-top:12px" data-act="sync">Sync now</button>` : ""}</div>`;
  if (!tok) h += pairBox();
  else h += `<div class="card y"><h2>Link another device</h2><p class="small" style="margin:8px 0 12px">Connect your iPad or another phone without making a new token. Copy the code here, then on the other device open IRONLOG and tap <b>Paste pairing code</b>. With the same Apple ID, the copy goes across by itself (Universal Clipboard). Or AirDrop the pair link.</p><div class="row"><button class="btn pink" data-act="copypair">Copy pairing code</button><button class="btn ghost" data-act="sharepair">Share pair link</button></div><p class="tiny mute" style="margin:10px 0 0">The code contains your token: only send it to your own devices.</p></div>`;
  h += `<div class="card"><h2>GitHub token</h2><ol class="small" style="padding-left:20px">
    <li>Open <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub → new fine-grained token</a>.</li>
    <li>Repository access: <b>Only select repositories</b> → <b>${esc(repo.repo)}</b>.</li>
    <li>Permissions → Repository → <b>Contents: Read and write</b>. Nothing else.</li>
    <li>Set an expiry you're happy with, generate, paste it below.</li></ol>
    <div class="stack"><label class="lbl">Token<input class="field" id="tok" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" value="${tok ? "••••••••••••" : ""}"></label>
    <div class="setup" style="margin:0"><label class="lbl">Owner<input class="field" id="rowner" value="${esc(repo.owner)}" autocapitalize="off"></label><label class="lbl">Repo<input class="field" id="rrepo" value="${esc(repo.repo)}" autocapitalize="off"></label></div>
    <label class="lbl">Branch<input class="field" id="rbranch" value="${esc(repo.branch)}" autocapitalize="off"></label>
    <div class="row"><button class="btn" data-act="savetok">Save & test</button>${tok ? `<button class="btn ghost" data-act="forget">Forget token</button>` : ""}</div></div>
    <p class="tiny mute" style="margin:12px 0 0">The token is stored only in this browser's local storage on this device. Anyone with this unlocked device could use it to edit this one repo.</p></div>`;
  }
  const lines = getLines();
  h += `<div class="card y"><h2>Your posters <small>kept on this device only</small></h2>
    <p style="margin:8px 0 0;font-family:var(--serif);font-size:17px">Add the warriors that fire you up. Pick images from Photos and they appear in the orange planet on the home screen. They never leave this phone or iPad.</p>
    <div class="postergrid">${POSTERS.map((p) => `<div><img src="${p.url}" alt=""><button data-act="rmposter" data-id="${esc(p.id)}" aria-label="Remove image">✕</button></div>`).join("")}</div>
    <label class="btn" style="margin-top:14px;width:100%">+ Add images<input type="file" accept="image/*" multiple data-act="addposter" hidden></label></div>`;
  h += `<div class="card"><h2>Your lines <small>shown on the poster</small></h2>
    <ul class="linelist">${lines.map((l, i) => `<li><span>“${esc(l)}”</span><button data-act="rmline" data-i="${i}" aria-label="Remove line">✕</button></li>`).join("") || `<li><span class="mute">No lines yet. Built-in lines are used.</span></li>`}</ul>
    <div class="row" style="margin-top:10px;flex-wrap:nowrap"><input class="field" id="newline" placeholder="A line that hits hard" autocomplete="off"><button class="btn sm" data-act="addline">Add</button></div></div>`;
  h += `<div class="card sh-c"><h2>Add to Home Screen</h2><p style="margin:8px 0 0">iPhone / iPad: open this site in <b>Safari</b> → Share → <b>Add to Home Screen</b>. It opens full-screen like an app and works offline at the gym. Add your token once inside the home-screen app (it has its own storage).</p></div>`;
  h += `<div class="card"><h2>Data</h2><div class="row" style="margin-top:12px"><button class="btn ghost sm" data-act="export">Download all data</button><button class="btn ghost sm" data-act="copyout">Copy unsynced for Claude</button><button class="btn ghost sm" data-act="reload">Reload from GitHub</button></div>
    <p class="tiny mute" style="margin:12px 0 0">Loaded via ${store.loadedVia === "github" ? "GitHub API (live)" : "the published site (may lag ~1 min after a save)"}.</p></div>`;
  return h + `</section>`;
};

// ---------- events ----------
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-act]");
  if (!b || /^(INPUT|SELECT|TEXTAREA)$/.test(b.tagName)) return;
  const a = b.dataset.act;
  if (a === "how") { e.preventDefault(); showDemo(b.dataset.id, b.dataset.fin); return; }
  if (a === "tick") {
    const ex = D.exercises[+b.dataset.e], s = ex.sets[+b.dataset.j];
    s.done = !s.done;
    if (s.done) {
      const row = b.parentElement, [wi, ri] = row.querySelectorAll("input");
      if (s.kg === "") s.kg = wi.placeholder;
      if (s.reps === "") s.reps = ri.placeholder;
      startTimer(+b.dataset.rest);
      const r = b.getBoundingClientRect();
      const prev = (() => { let m = 0; for (const t of prData().timeline[ex.id] || []) if (t.date < D.date) m = Math.max(m, t.v); return m; })();
      const isPR = prev > 0 && e1rm(num(s.kg), num(s.reps)) > prev + 0.01;
      shake(r.left + r.width / 2, r.top + r.height / 2, isPR || exDone(ex));
    }
    persist(); invalidate(); refreshLog();
    if (s.done && exDone(ex)) jumpNext(+b.dataset.e);
  } else if (a === "allsets") {
    const i = +b.dataset.e, ex = D.exercises[i], card = $("#ex" + i);
    ex.sets.forEach((s, j) => { if (s.done) return; const row = card.querySelectorAll(".set")[j]; const ins = row.querySelectorAll("input"); if (s.kg === "") s.kg = ins[0].placeholder; if (s.reps === "") s.reps = ins[1].placeholder; s.done = true; });
    const r = b.getBoundingClientRect(); shake(r.left + r.width / 2, r.top, true); startTimer(+b.dataset.rest);
    persist(); invalidate(); refreshLog(); jumpNext(i);
  } else if (a === "addset") {
    const ex = D.exercises[+b.dataset.e], p = ex.sets[ex.sets.length - 1] || {};
    ex.sets.push({ kg: p.kg || "", reps: "", done: false }); persist(); refreshLog();
  } else if (a === "rmset") {
    const ex = D.exercises[+b.dataset.e]; if (ex.sets.length > 1) ex.sets.pop(); persist(); refreshLog();
  } else if (a === "timer") startTimer(+b.dataset.s);
  else if (a === "tadd") { tEnd = Math.max(tEnd, Date.now()) + 30000; $("#timer").classList.remove("over"); $("#tmsg").textContent = "Rest"; clearInterval(tInt); tickTimer(); tInt = setInterval(tickTimer, 250); }
  else if (a === "tstop") { clearInterval(tInt); $("#timer").hidden = true; }
  else if (a === "energy") { D.energy = D.energy === +b.dataset.n ? null : +b.dataset.n; persist(); refreshLog(); }
  else if (a === "finish") finish();
  else if (a === "discard") { if (D._editing || !hasProgress(D) || confirm("Throw away this session?")) { const back = D._editing ? `#/session/${D.id}` : "#/home"; clearDraft(); D = null; $("#timer").hidden = true; location.hash = back; } }
  else if (a === "startday") { e.preventDefault(); const dr = newDraft(today(), b.dataset.day); const ex = getDraft(); if (ex && hasProgress(ex) && !confirm(`Replace your unfinished ${ex.title} session?`)) return; setDraft(dr); location.hash = "#/log"; }
  else if (a === "edit") { const s = store.sessions.find((x) => x.id === b.dataset.id); const d = JSON.parse(JSON.stringify(s)); d._editing = true; d.exercises.forEach((x) => x.sets.forEach((y) => { y.done = true; })); setDraft(d); location.hash = "#/log"; }
  else if (a === "del") { if (!confirm("Delete this session for good?")) return; try { await deleteSession(b.dataset.id); invalidate(); toast("Session deleted"); location.hash = "#/history"; } catch (err) { toast("Delete failed: " + err.message, true); } }
  else if (a === "sync") { b.disabled = true; try { const n = await flushOutbox(); invalidate(); toast(n ? `Synced ${n} item${n > 1 ? "s" : ""} ✓` : "Nothing to sync"); } catch (err) { toast("Sync failed: " + err.message, true); } render(); }
  else if (a === "copypair") { try { await navigator.clipboard.writeText(pairCode()); toast("Pairing code copied ✓ Now paste it on the other device"); } catch { prompt("Copy this pairing code:", pairCode()); } }
  else if (a === "sharepair") { const url = location.href.split("#")[0] + "#/pair/" + encodeURIComponent(pairCode().slice(PAIR.length)); try { if (navigator.share) await navigator.share({ title: "IRONLOG pair link", url }); else { await navigator.clipboard.writeText(url); toast("Pair link copied"); } } catch {} }
  else if (a === "pastepair" || a === "usepair") {
    let txt = a === "usepair" ? ($("#paircode") || {}).value : "";
    if (a === "pastepair") { try { txt = await navigator.clipboard.readText(); } catch { txt = ""; } }
    const o = readPair(txt);
    if (!o) { toast(a === "pastepair" ? "No pairing code on the clipboard. Copy it on the other device first, or paste it in the box." : "That isn't a pairing code", true); const f = $("#paircode"); if (f) f.focus(); return; }
    b.disabled = true; await applyPair(o); render();
  }
  else if (a === "savetok") {
    const raw = $("#tok").value.trim(), po = readPair(raw);
    if (po) { b.disabled = true; await applyPair(po); render(); return; }
    const v = raw;
    if (v && !v.startsWith("••")) setToken(v);
    setRepo({ owner: $("#rowner").value.trim(), repo: $("#rrepo").value.trim(), branch: $("#rbranch").value.trim() || "main" });
    b.disabled = true; b.textContent = "Testing…";
    try { const name = await testConnection(); toast(`Connected to ${name} ✓`); await loadAll(); invalidate(); try { await flushOutbox(); } catch {} }
    catch (err) { toast("Couldn't connect: " + err.message, true); }
    render();
  } else if (a === "forget") { setToken(""); toast("Token removed from this device"); render(); }
  else if (a === "export") {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), sessions: store.sessions, metrics: store.metrics, routines: store.routines }, null, 2)], { type: "application/json" });
    const u = URL.createObjectURL(blob), l = document.createElement("a"); l.href = u; l.download = `ironlog-${today()}.json`; l.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
  } else if (a === "copyout") {
    const txt = "Please add these to my training log:\n```json\n" + JSON.stringify({ sessions: getOutbox(), metrics: getMetricOutbox() }, null, 2) + "\n```";
    try { await navigator.clipboard.writeText(txt); toast("Copied. Paste it to Claude in the Health project."); } catch { toast("Copy failed", true); }
  } else if (a === "reload") { await boot(true); toast("Reloaded"); }
  else if (a === "rmposter") { POSTERS = await removePoster(b.dataset.id); render(); }
  else if (a === "addline") { const v = $("#newline").value.trim(); if (!v) return; setLines(getLines().concat(v)); render(); }
  else if (a === "rmline") { const l = getLines(); l.splice(+b.dataset.i, 1); setLines(l); render(); }
  else if (a === "fcpick") { e.preventDefault(); fcSel = b.dataset.id; const y = scrollY; render(); scrollTo(0, y); }
  else if (a === "brange") { localStorage.setItem("gt.bodyRange", b.dataset.v); const y = scrollY; render(); scrollTo(0, y); }
  else if (a === "weigh") {
    const vals = {};
    for (const el of document.querySelectorAll("[data-wk]")) { const v = el.value.trim(); if (v === "") continue; if (!isFinite(num(v)) || num(v) <= 0) { toast("Check " + metricDef(el.dataset.wk).label, true); el.focus(); return; } vals[el.dataset.wk] = num(v); }
    if (!Object.keys(vals).length) { toast("Enter at least your weight", true); return; }
    b.disabled = true;
    const res = await addMetricReading($("#wd").value || today(), vals);
    toast(res.synced ? "Saved ✓" : "Saved on this device", !res.synced && res.reason !== "no-token");
    render();
  }
  else if (a === "qlog") {
    const k = $("#qm").value, v = $("#qv").value.trim(), d = $("#qd").value || today();
    if (!v || !isFinite(num(v))) { toast("Enter a number", true); return; }
    b.disabled = true;
    const res = await addMetricReading(d, { [k]: num(v) });
    toast(res.synced ? "Saved ✓" : "Saved on this device", !res.synced && res.reason !== "no-token");
    render();
  }
});

document.addEventListener("input", (e) => {
  const el = e.target, a = el.dataset && el.dataset.act;
  if (!a || !D) return;
  if (a === "kg" || a === "reps") { D.exercises[+el.dataset.e].sets[+el.dataset.j][a] = el.value.trim(); persist(); }
  else if (a === "notes") { D.notes = el.value; persist(); }
  else if (a === "cardio") { D.cardioMin = el.value.trim(); persist(); }
});
document.addEventListener("change", async (e) => {
  const el = e.target, a = el.dataset && el.dataset.act;
  if (!a) return;
  if (a === "chk" && D) {
    const g = el.dataset.g, k = el.dataset.k;
    if (g === "finisher") D[g] = el.checked; else D[g][k] = el.checked;
    persist();
    if (g === "warmup") { const s = el.closest("details").querySelector("summary small"); if (s) { const all = el.closest("ul").querySelectorAll("input"); s.textContent = `${[...all].filter((x) => x.checked).length}/${all.length} · ~10 min`; } }
  } else if (a === "day" && D) {
    if (hasProgress(D) && !confirm("Switch workout? Sets logged so far will be cleared.")) { el.value = D.day; return; }
    const keep = { date: D.date, startedAt: D.startedAt }; D = { ...newDraft(D.date, el.value), ...keep }; persist(); refreshLog();
  } else if (a === "date" && D) {
    if (!el.value) return;
    D.date = el.value; D.id = el.value; D.routine = routineFor(el.value).id; persist(); invalidate(); refreshLog();
  } else if (a === "exsel") { exSel = el.value; render(); }
  else if (a === "fcsel") { fcSel = el.value; const y = scrollY; render(); scrollTo(0, y); }
  else if (a === "addposter" && el.files.length) { toast("Adding…"); POSTERS = await addPosters([...el.files]); toast(`${el.files.length} image${el.files.length > 1 ? "s" : ""} added`); render(); }
});
// Enter on the kg box jumps to reps; on reps, blur (keyboard down)
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const el = e.target;
  if (el.dataset && el.dataset.act === "kg") { e.preventDefault(); el.nextElementSibling && el.nextElementSibling.focus(); }
  else if (el.dataset && el.dataset.act === "reps") { e.preventDefault(); el.blur(); }
});

window.addEventListener("hashchange", () => { document.querySelectorAll(".overlay").forEach((o) => o.remove()); frontFx(false); render(); window.scrollTo(0, 0); });
window.addEventListener("online", async () => { try { if (await flushOutbox()) { invalidate(); toast("Back online, synced ✓"); render(); } } catch {} });

async function boot(force) {
  if (!force) app().innerHTML = `<p class="load">Forging…</p>`;
  POSTERS = await listPosters();
  try { await loadAll(); }
  catch (err) { store.error = "Couldn't load data: " + err.message; }
  invalidate();
  render();
  if (getToken() && (getOutbox().length || getMetricOutbox().length)) {
    try { await flushOutbox(); invalidate(); render(); } catch {}
  }
}

if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});
initFx();
boot();
