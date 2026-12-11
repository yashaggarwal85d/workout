# Notes for Claude

This repo is Yash's home-gym training site (static, GitHub Pages, no build). Yash asks for changes in chat; the data files are the source of truth. Always keep JSON valid (an invalid file breaks the site); check with `python3 -m json.tool`. The app itself commits session logs straight to `main`, so pull before editing data.

## Changing the routine (never edit an old version)

1. Copy the current `data/routines/vN.json` to `data/routines/v(N+1).json`.
2. Edit the copy: set `id`, `effectiveFrom` (the date the new routine starts), `changes` (one plain sentence on what changed and why).
3. In `data/routines/index.json`: set the old version's `to` to the day before the new `effectiveFrom`, append the new version entry (`id`, `name`, `from`, `to: null`, `summary`), and set `current` to the new id.
4. Keep exercise `id`s stable when an exercise carries over, so PR history and charts stay continuous. Give a new id only to a genuinely different movement.

Day keys in `schedule` must exist in `days`. Exercise shape: `{ id, name, sets, reps: [lo, hi], rest (seconds), heavy?, note? }`. Rest days use `{ name, rest: true, items: [...] }`.

## Adding a body-metrics report

Append one object to `entries` in `data/metrics.json`, keeping `entries` sorted by date:

```json
{ "date": "2026-12-20", "source": "Smart scale (brand)", "values": { "weight": 80.1, "bodyFat": 18.6 }, "notes": "optional" }
```

- Use existing keys in `definitions` where they fit (check units; convert if the report uses different units, and say so in `notes`).
- For a new metric, add a definition first: `"key": { "label", "unit", "group", "better": "up" | "down" | "context", "ranges"?: { "good": [min, max], "warn"?: [min, max] } }`. `group` must be one of the ids in `groups` (add a group if needed).
- Values are numbers. Non-numeric results (e.g. "negative") can go in `notes`.
- Check-ups: update `checkups[].last` (YYYY-MM-DD) when Yash reports a dentist visit or blood test.

## Sessions

`data/sessions/<year>.json` → `{ year, sessions: [...] }`, and `data/sessions/index.json` lists the years. If Yash pastes sessions in chat (from *Copy unsynced for Claude*), merge them by `id`, add the year to the index if new.

## Design

Neo-brutalism "game mode" (Yash disliked the first rainbow version): black, one acid-green accent (#c8ff00) + hot red for PRs/fire, giant type. Motivation runs on XP, levels, ranks and badges in `js/game.js`, derived from sessions (nothing stored). Also streaks, PRs, progress cues, iPhone + iPad first: touch targets ≥ 44px, inputs ≥ 16px font, safe-area insets. Bump `VERSION` in `sw.js` when shell files change.
