// Strength growth forecast per lift.
// Model: estimated 1-rep max (e1RM) rises toward a long-term ceiling with diminishing returns:
//   e(w) = C − (C − E0)·exp(−k·w),  k = g·E0 / (C − E0)
// E0 = your current e1RM (best of your last two sessions), C = a trained-lifter ceiling scaled by
// bodyweight, g = weekly gain rate: a beginner prior that is replaced by your own logged rate as
// sessions come in. Working weight = e1RM at (target reps + 2 reps in reserve), rounded to a real step.
const DAY = 864e5;
const P = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
export const e1rm = (kg, reps) => (kg > 0 && reps > 0 ? kg * (1 + Math.min(reps, 15) / 30) : 0);

// Ceiling e1RM ÷ bodyweight for a well-trained natural lifter (per dumbbell for DB moves).
// Rough values from common strength standards; they only shape the curve's long-term bend.
const CEIL = {
  bench: 1.5, dbbench: 0.55, incdb: 0.5, fly: 0.28, cgbench: 1.25, ohext: 0.45,
  row: 1.3, dbrow: 0.65, csrow: 0.5, pullover: 0.45, bbcurl: 0.7, hammer: 0.3, inccurl: 0.25, preacher: 0.24,
  squat: 2.0, bss: 0.5, goblet: 0.6, stepup: 0.45, calf: 0.45,
  ohp: 1.0, dbsp: 0.4, lat: 0.2, rdf: 0.18, shrug: 0.8,
  dl: 2.5, rdl: 2.0, thrust: 2.5, slrdl: 0.45,
};
// Where an untrained beginner usually starts, as a share of the ceiling.
const START = 0.42;
// Lifts with no history borrow from a related lift you have logged.
const BORROW = { dbbench: [["incdb", 1.12], ["bench", 0.4]], csrow: [["dbrow", 0.85]], inccurl: [["hammer", 0.8], ["bbcurl", 0.38]], preacher: [["inccurl", 0.95], ["hammer", 0.75], ["bbcurl", 0.36]], incdb: [["dbbench", 0.9]], dbrow: [["csrow", 1.15]] };
const ISOLATION = /fly|lat$|rdf|curl|hammer|ohext|pullover|calf|shrug/;
const DB_LIKE = /db|fly|lat|rdf|hammer|curl|ohext|pullover|goblet|stepup|bss|slrdl|calf|farmer|csrow/i;

export function history(sessions, id) {
  const by = new Map();
  for (const s of sessions) for (const e of s.exercises || []) {
    if (e.id !== id) continue;
    const b = Math.max(0, ...e.sets.filter((x) => x.done).map((x) => e1rm(parseFloat(x.kg) || 0, parseFloat(x.reps) || 0)));
    if (b > 0) by.set(s.date, Math.max(by.get(s.date) || 0, b));
  }
  return [...by].map(([d, v]) => ({ d, t: P(d), v })).sort((a, b) => a.t - b.t);
}

export function step(id) { return id === "farmer" ? 2 : DB_LIKE.test(id) ? 1 : 2.5; }
export const roundTo = (kg, s) => Math.max(s, Math.round(kg / s) * s);
export const workKg = (e, reps, id, rir = 2) => roundTo(e / (1 + Math.min(reps + rir, 20) / 30), step(id));

export function forecast(sessions, ex, bw, today, weeks = 16) {
  const id = ex.id, ratio = CEIL[id];
  if (!ratio || ex.bodyweight) return null;
  const H = history(sessions, id);
  let E0, source;
  if (H.length) { E0 = Math.max(...H.slice(-2).map((p) => p.v)); source = "logged"; }
  else {
    const b = (BORROW[id] || []).map(([k, f]) => { const h = history(sessions, k); return h.length ? Math.max(...h.slice(-2).map((p) => p.v)) * f : 0; }).find(Boolean);
    E0 = b || ratio * bw * START; source = b ? "related" : "estimate";
  }
  let C = ratio * bw; if (C < E0 * 1.15) C = E0 * 1.15;
  const prior = ISOLATION.test(id) ? 0.015 : 0.02;
  let g = prior, observed = null;
  if (H.length >= 3) {
    const span = (H[H.length - 1].t - H[0].t) / (7 * DAY);
    if (span >= 2) {
      const mt = H.reduce((s, p) => s + p.t, 0) / H.length, mv = H.reduce((s, p) => s + p.v, 0) / H.length;
      let nu = 0, de = 0; for (const p of H) { nu += (p.t - mt) * (p.v - mv); de += (p.t - mt) ** 2; }
      observed = de ? ((nu / de) * 7 * DAY) / E0 : null;
      if (observed != null) { const n = Math.min(H.length, 12); g = Math.max(0, Math.min(0.04, (n * observed + 4 * prior) / (n + 4))); }
    }
  }
  const k = (g * E0) / (C - E0);
  const t0 = P(today), reps = Math.round((ex.reps[0] + ex.reps[1]) / 2);
  const curve = Array.from({ length: weeks + 1 }, (_, w) => {
    const e = C - (C - E0) * Math.exp(-k * w);
    return { w, t: t0 + w * 7 * DAY, e, kg: workKg(e, reps, id) };
  });
  return { id, E0, C, g, observed, source, reps, hist: H, curve, prior };
}
