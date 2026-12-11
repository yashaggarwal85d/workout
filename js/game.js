// Gamification: XP, levels, ranks and badges, all derived from the session log.
// Nothing here is stored; it is recomputed from data/sessions so it can never drift.

export const XP = { set: 10, pr: 100, lift: 50, easyDay: 40, task: 5, shambhavi: 15, finisher: 20, streakPerDay: 5, streakCap: 50 };

export const RANKS = [
  [1, "Rookie"], [3, "Grinder"], [6, "Plate Loader"], [10, "Iron Apprentice"], [15, "Barbell Bandit"],
  [20, "Garage Warrior"], [26, "Iron Monk"], [33, "Steel Beast"], [41, "Garage Legend"], [50, "Titan"],
];
export const rankFor = (lvl) => RANKS.filter(([l]) => lvl >= l).pop()[1];
export const nextRank = (lvl) => RANKS.find(([l]) => l > lvl) || null;
export const xpForLevel = (lvl) => 300 + 100 * (lvl - 1); // xp needed to go from lvl to lvl+1

export function levelFromXp(xp) {
  let lvl = 1, left = xp;
  while (left >= xpForLevel(lvl)) { left -= xpForLevel(lvl); lvl++; }
  return { level: lvl, into: left, need: xpForLevel(lvl), rank: rankFor(lvl) };
}

// helpers passed in from app to avoid circular imports
export function computeGame(sessions, h) {
  const chron = sessions.filter(h.isActive).slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1));
  const per = {};
  let total = 0, streak = 0, lastDate = null;
  const pr = h.prData().bySession;
  for (const s of chron) {
    if (s.date !== lastDate) {
      streak = lastDate && h.daysBetween(lastDate, s.date) === 1 ? streak + 1 : 1;
      lastDate = s.date;
    }
    const parts = [];
    const sets = h.doneSets(s).length;
    if (sets) parts.push(["Sets", sets * XP.set]);
    if (h.isLift(s)) parts.push(["Session", XP.lift]);
    if (s.rest) {
      const t = Object.values(s.restItems || {}).filter(Boolean).length;
      parts.push(["Easy day", XP.easyDay + t * XP.task]);
    }
    const prs = (pr[s.id] || []).length;
    if (prs) parts.push([`PR${prs > 1 ? "s" : ""}`, prs * XP.pr]);
    if (s.finisher) parts.push(["Finisher", XP.finisher]);
    if (s.shambhavi) parts.push(["Shambhavi", XP.shambhavi]);
    if (streak > 1) parts.push([`${streak}-day streak`, Math.min(XP.streakCap, streak * XP.streakPerDay)]);
    const xp = parts.reduce((a, [, v]) => a + v, 0);
    per[s.id] = { xp, parts, before: total };
    total += xp;
  }
  return { total, per, ...levelFromXp(total) };
}

// Rough XP on offer for a planned day, to show before starting.
export function xpOnOffer(day) {
  if (!day) return 0;
  if (day.rest) return XP.easyDay + day.items.length * XP.task + XP.shambhavi;
  const sets = day.exercises.reduce((a, e) => a + e.sets, 0);
  return sets * XP.set + XP.lift + (day.finisher ? XP.finisher : 0) + XP.shambhavi;
}

export function badges(sessions, h) {
  const act = sessions.filter(h.isActive);
  const lifts = act.filter(h.isLift);
  const sets = act.reduce((a, s) => a + h.doneSets(s).length, 0);
  const vol = act.reduce((a, s) => a + h.volume(s), 0);
  const prCount = Object.values(h.prData().bySession).reduce((a, l) => a + l.length, 0);
  const sham = act.filter((s) => s.shambhavi).length;
  const bestStreak = h.bestDayStreak();
  const early = act.some((s) => s.startedAt && new Date(s.startedAt).getHours() < 7);
  const fullWeek = h.bestWeekLifts() >= 5;
  const B = [
    ["first", "First Blood", "Log your first session", act.length >= 1, `${Math.min(act.length, 1)}/1`],
    ["week", "Full Week", "5 lift days in one week", fullWeek, `${Math.min(h.bestWeekLifts(), 5)}/5`],
    ["s7", "On Fire", "7-day streak", bestStreak >= 7, `${Math.min(bestStreak, 7)}/7`],
    ["s30", "Unbreakable", "30-day streak", bestStreak >= 30, `${Math.min(bestStreak, 30)}/30`],
    ["pr1", "New Territory", "Set your first PR", prCount >= 1, `${Math.min(prCount, 1)}/1`],
    ["pr10", "Record Breaker", "10 PRs", prCount >= 10, `${Math.min(prCount, 10)}/10`],
    ["pr50", "Limitless", "50 PRs", prCount >= 50, `${Math.min(prCount, 50)}/50`],
    ["set100", "Century", "100 sets done", sets >= 100, `${Math.min(sets, 100)}/100`],
    ["set1k", "Thousand Sets", "1,000 sets done", sets >= 1000, `${Math.min(sets, 1000)}/1000`],
    ["t10", "10 Tonnes", "Lift 10,000 kg total", vol >= 10000, `${Math.round(Math.min(vol, 10000) / 1000)}/10 t`],
    ["t100", "100 Tonnes", "Lift 100,000 kg total", vol >= 100000, `${Math.round(Math.min(vol, 100000) / 1000)}/100 t`],
    ["l25", "Quarter Century", "25 lifting sessions", lifts.length >= 25, `${Math.min(lifts.length, 25)}/25`],
    ["l100", "Iron Habit", "100 lifting sessions", lifts.length >= 100, `${Math.min(lifts.length, 100)}/100`],
    ["zen", "Inner Engineer", "Shambhavi 30 times", sham >= 30, `${Math.min(sham, 30)}/30`],
    ["early", "Dawn Patrol", "Start a session before 7 am", early, early ? "1/1" : "0/1"],
  ];
  return B.map(([id, name, desc, got, prog]) => ({ id, name, desc, got, prog }));
}
