// Body-metric analytics for daily scale readings: one value per day, a 7-day
// trailing average to smooth water/food noise, pace, and plain-language insights.
const DAY = 864e5;
const P2 = (n) => String(n).padStart(2, "0");
export const toT = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
export const toD = (t) => { const d = new Date(t); return `${d.getUTCFullYear()}-${P2(d.getUTCMonth() + 1)}-${P2(d.getUTCDate())}`; };

// Keep one reading per day (the last one logged that day).
export function daily(entries, key, num) {
  const by = new Map();
  for (const e of entries) {
    const v = e.values && e.values[key];
    if (v == null || v === "" || !isFinite(num(v))) continue;
    by.set(e.date, num(v));
  }
  // derive fat / lean mass from weight + body fat when the scale value is missing
  if (!by.size && (key === "fatMass" || key === "leanMass")) {
    for (const e of entries) {
      const w = num(e.values?.weight), bf = num(e.values?.bodyFat);
      if (w > 0 && bf > 0) by.set(e.date, key === "fatMass" ? (w * bf) / 100 : w * (1 - bf / 100));
    }
  }
  return [...by].map(([d, y]) => ({ d, t: toT(d), y })).sort((a, b) => a.t - b.t);
}

// Trailing average over the last `win` calendar days (not the last N readings),
// so missed days don't distort it.
export function smooth(ser, win = 7) {
  return ser.map((p, i) => {
    let s = 0, n = 0;
    for (let j = i; j >= 0 && p.t - ser[j].t < win * DAY; j--) { s += ser[j].y; n++; }
    return { ...p, a: s / n };
  });
}

// Least-squares slope of the smoothed line over the last `days`, per week.
export function pace(sm, days = 14) {
  if (sm.length < 2) return null;
  const end = sm[sm.length - 1].t, pts = sm.filter((p) => end - p.t <= days * DAY);
  if (pts.length < 4 || (end - pts[0].t) / DAY < 5) return null;
  const mx = pts.reduce((s, p) => s + p.t, 0) / pts.length, my = pts.reduce((s, p) => s + p.a, 0) / pts.length;
  let nu = 0, de = 0;
  for (const p of pts) { nu += (p.t - mx) * (p.a - my); de += (p.t - mx) ** 2; }
  return de ? (nu / de) * 7 * DAY : null;
}

// Typical daily swing around the trend line.
export function noise(sm) {
  const pts = sm.slice(-21);
  if (pts.length < 5) return null;
  return pts.reduce((s, p) => s + Math.abs(p.y - p.a), 0) / pts.length;
}

export function weekly(sm) {
  const wk = new Map();
  for (const p of sm) {
    const d = new Date(p.t), mon = p.t - ((d.getUTCDay() + 6) % 7) * DAY;
    if (!wk.has(mon)) wk.set(mon, []);
    wk.get(mon).push(p.y);
  }
  return [...wk].map(([t, ys]) => ({ d: toD(t), n: ys.length, avg: ys.reduce((a, b) => a + b, 0) / ys.length })).sort((a, b) => (a.d < b.d ? -1 : 1));
}

export function stats(entries, key, num) {
  const ser = daily(entries, key, num);
  if (!ser.length) return null;
  const sm = smooth(ser), L = sm[sm.length - 1], B = sm[0];
  return { ser: sm, last: L, base: B, trend: L.a, change: L.a - B.y, pace: pace(sm), noise: noise(sm), days: Math.round((L.t - B.t) / DAY) };
}

// Days logged in the last `n` days and current daily streak.
export function consistency(entries, todayStr) {
  const days = new Set(entries.filter((e) => e.values && Object.keys(e.values).length).map((e) => e.date));
  const t = toT(todayStr);
  let streak = 0;
  for (let k = days.has(todayStr) ? 0 : 1; days.has(toD(t - k * DAY)); k++) streak++;
  let last14 = 0;
  for (let k = 0; k < 14; k++) if (days.has(toD(t - k * DAY))) last14++;
  return { streak, last14, total: days.size, today: days.has(todayStr) };
}

const f1 = (n, d = 1) => (Math.round(n * 10 ** d) / 10 ** d).toFixed(d).replace(/\.0+$/, "");
const sg = (n, d = 1) => (n > 0 ? "+" : n < 0 ? "−" : "±") + f1(Math.abs(n), d);

// Plain-language readout. Each item: { tone: "good"|"warn"|"info", title, text }.
export function insights(entries, todayStr, num) {
  const out = [], W = stats(entries, "weight", num), BF = stats(entries, "bodyFat", num);
  const FM = stats(entries, "fatMass", num), LM = stats(entries, "leanMass", num) || stats(entries, "muscleMass", num);
  const C = consistency(entries, todayStr);
  if (!W) return out;

  if (W.days < 3) {
    if (W.days >= 1) out.push({ tone: "info", title: `Day ${W.days + 1} of weigh-ins`, text: `${f1(W.last.y)} kg today, ${sg(W.last.y - W.base.y)} kg from the start. Too early to call a trend: a day-to-day change this size is mostly water and food. The 7-day line takes over from day 3.` });
    else out.push({ tone: "info", title: "Baseline set", text: `Day one is ${f1(W.base.y)} kg${BF ? ` at ${f1(BF.base.y)}% body fat` : ""}. Weigh in every morning, same way: after the toilet, before food or water. The trend line shows after 3 days, pace after a week.` });
  } else {
    out.push({ tone: "info", title: `Trend weight ${f1(W.trend)} kg`, text: `That is the 7-day average, ${sg(W.change)} kg since you started ${W.days} days ago. Judge progress by this line, not by single days.` });
  }

  if (W.pace != null) {
    const pct = (W.pace / W.trend) * 100, a = Math.abs(pct);
    let tone = "info", txt;
    if (pct <= -1) { tone = "warn"; txt = `Losing ${f1(-W.pace, 2)} kg a week (${f1(a)}% of bodyweight). That is fast: keep protein high and watch whether your lifts drop.`; }
    else if (pct <= -0.25) { tone = "good"; txt = `Losing ${f1(-W.pace, 2)} kg a week (${f1(a)}% of bodyweight). A steady fat-loss pace that usually spares muscle.`; }
    else if (pct < 0.15) { txt = `Holding steady (${sg(W.pace, 2)} kg a week). Good for recomposition if body fat is falling; otherwise nothing is moving yet.`; }
    else if (pct <= 0.5) { tone = "good"; txt = `Gaining ${f1(W.pace, 2)} kg a week (${f1(a)}%). A lean-bulk pace: mostly muscle if training stays hard.`; }
    else { tone = "warn"; txt = `Gaining ${f1(W.pace, 2)} kg a week (${f1(a)}%). Faster than muscle can grow, so some of it is fat.`; }
    out.push({ tone, title: "Pace", text: txt });
  }

  if (FM && LM && FM.days >= 7) {
    const df = FM.change, dl = LM.change;
    let tone = "info", txt;
    if (df < -0.2 && dl >= -0.1) { tone = "good"; txt = `Fat mass ${sg(df)} kg, lean mass ${sg(dl)} kg. You are losing fat and keeping muscle: exactly the goal.`; }
    else if (df < -0.2 && dl < -0.1) { tone = "warn"; txt = `Fat mass ${sg(df)} kg, but lean mass ${sg(dl)} kg too. Keep lifts heavy and protein high to hold on to muscle.`; }
    else if (df >= -0.2 && dl > 0.2) { tone = df > 0.3 ? "info" : "good"; txt = `Lean mass ${sg(dl)} kg, fat mass ${sg(df)} kg. Building.`; }
    else txt = `Fat mass ${sg(df)} kg, lean mass ${sg(dl)} kg since the start. Composition is mostly unchanged so far.`;
    out.push({ tone, title: "Composition", text: txt + " Smart scales estimate these from hydration, so trust the trend over weeks." });
  } else if (BF && BF.days >= 7) {
    out.push({ tone: BF.change < 0 ? "good" : "info", title: "Body fat", text: `${f1(BF.trend)}% on the 7-day average, ${sg(BF.change)} points since the start.` });
  }

  // Flag implausible overnight swings (bioimpedance scales read hydration, not just fat).
  if (BF && BF.ser.length >= 2) {
    const a = BF.ser[BF.ser.length - 2], b = BF.ser[BF.ser.length - 1], dd = (b.t - a.t) / DAY;
    if (dd <= 3 && Math.abs(b.y - a.y) >= 1.5) out.push({ tone: "warn", title: "Scale swing, not fat", text: `Body fat read ${f1(a.y)}% then ${f1(b.y)}% ${dd <= 1 ? "a day later" : `${Math.round(dd)} days later`}. Real fat can't move ${f1(Math.abs(b.y - a.y))} points that fast: smart scales estimate it from water in the body, which shifts with training, food and sleep. The 7-day average (${f1(BF.trend)}%) is the number to watch.` });
  }
  if (W.noise != null) out.push({ tone: "info", title: "Daily swing", text: `Your readings bounce about ±${f1(W.noise, 1)} kg around the trend. That is water, salt and food, not fat. Ignore single-day jumps.` });

  if (C.total > 1) {
    const tone = C.last14 >= 10 ? "good" : C.last14 >= 5 ? "info" : "warn";
    out.push({ tone, title: C.streak > 1 ? `${C.streak}-day weigh-in streak` : "Consistency", text: `${C.last14} of the last 14 days logged.${C.today ? "" : " Nothing logged today yet."} Daily readings make the average far more accurate.` });
  }
  return out;
}
