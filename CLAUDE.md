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

## Device access (baked token)

Yash chose (2026-12-11, after being told the risk) to bake the `WRITE_TOKEN` repo secret into the deployed site: `.github/workflows/pages.yml` writes it into `js/secret.js` at deploy, so every device can log with no setup. It is readable by anyone viewing the site. In the repo `js/secret.js` must stay empty: never commit a real token. Pages source must be "GitHub Actions". A token pasted in Settings overrides the baked one.

Never commit a GitHub token (repo is public). Each device stores the token in localStorage. To avoid re-creating tokens, Settings → *Link another device* copies a pairing code (`IRONLOG1:` + base64 of token/repo) or shares a `#/pair/<code>` link; new devices tap *Paste pairing code* (home banner or Settings).

## Design

Dark "studio poster" look (Yash's references, 2026-12-11: a STUDIO/01 agency site and a Japanese tattoo-UI board). Near-black panels, cream ink, orange signal `#ff6a1f`, peach disc + peach "This week" band, teal marquee/done states. Huge condensed Anton headlines, Archivo body, Space Mono labels, Caveat hand notes, numbered section headers (01, 02…). Keep it dark.

Decorative Japanese (Noto Sans JP) is aesthetic only: captions after headings (`JP` map + `addJP()` in `js/app.js`), hero kicker, vertical side line, marquee, logo subtitle. Yash doesn't read it, so keep it short and correct.

Art layer (`js/art.js`, all original SVG): hero blueprint panel (rack + orbit + peach planet disc, scan line), HUD panels on home (recovery matrix, terminal log, volume waveform, hazard-stripe deload), Armory gear gallery, page `hudtag` strips. Style refs Yash liked: sci-fi mission posters / HUD dashboards (dense panels, barcodes, coordinates, terminal text). Icon = orange planet with barbell + orbit (`icons/icon.svg`, PNGs rendered with Playwright).

Motion is bold but calm (slide-up titles, disc spin-in, marquee). No particles or screen shake. Yash explicitly does NOT want XP, levels or badges ("that's for kids"). Motivation = streak, weekly lift days, PRs, target weights, short lines.

Shambhavi Mahamudra was removed from the routine at Yash's request; don't add it back.

Settings page was removed (Yash's request). Art = public-domain prints from The Met Open Access (CC0) in `art/warriors/`, listed in `js/gallery.js` (Warriors gallery). Quotes in `js/gallery.js` are public-domain writers/philosophers. Yash asked for copied movie/TV quotes and internet character art; declined because the repo and site are public (copyright). On 2026-12-12 Yash said he bought three images (Dexter still, Sukuna art, Geralt art) and asked to publish them: they are in `art/own/` + `OWN` in `js/gallery.js`; Dexter is the hero. Extra images can also be added on-device via "+ Your art" on the hero panel or the gallery's add tile (IndexedDB, `js/posters.js`); the first one he adds is the hero image.

How-to demos: `js/demos.js` (steps from free-exercise-db, public domain, plus looping videos, see below). `DEMOS` keyed by routine exercise id; `TEXT_DEMOS` regexes match warm-up/finisher/mobility text. When adding a new exercise to the routine, add its demo too (check the photos match the movement).

iPhone + iPad first: touch targets ≥ 44px, inputs ≥ 16px font, safe-area insets. Bump `VERSION` in `sw.js` when shell files change.

## Body analytics (2026-12-13)

Yash weighs in daily on a Dr Trust smart scale (baseline 2026-12-13). Body page = weigh-in form (main scale fields + "more"), Readout insights, bodyweight trend (daily dots + 7-day calendar-window average + start line, 2W/1M/3M/All), fat vs lean change chart, key-number cards, weekly averages. Maths and insight wording are in `js/bodystats.js` (one reading per day, last wins; fat/lean mass derived from weight × body fat if missing). Scale screenshots sent in chat go in as one entry with source "Smart scale (Dr Trust)".

Ideal targets ("perfection point", Yash 2026-12-13): `ideal`, `idealNote` and `ranges.good` on metric definitions drive the Ideal section, chart ideal line + healthy band. Height ≈1.80 m (from BMI), male, born mid-2001. Annual lab checkup: `data/labs/index.json` + `data/labs/<date>.json` (Yash chose to publish openly), page `#/checkup`. No dentist reminders.

Demo videos (2026-12-13, Yash chose "real coach video, looping" over drawn animation): `VIDEOS` at the end of `js/demos.js` maps demo keys to YouTube ids (PureGym 10–25 s how-to clips; pull-over from ScottHermanFitness), shown as looping youtube-nocookie embeds with sound (Yash asked not to mute; iPhone needs a tap to start sound) in the demo sheet. Photo frames are no longer shown. Moves without a video get written steps (`text: true` entries, e.g. kegels from NHS/Mayo guidance). Check a new video with YouTube oEmbed (embeddable) and its thumbnail before adding.

Routine v2 (from 2026-12-17, Yash: "4 days a week, alternate days, home equipment only, research-backed"): Upper A Mon / Lower A Wed / Upper B Fri / Lower B Sun; Tue+Thu zone 2 cardio + mobility, Sat Norwegian 4×4. Equipment: dumbbells, barbell, bench, mat (no rack, no pull-up bar). Citations live in `research` in `data/routines/v2.json` (shown under "Why this plan" on the Routine page). Weekly lift goal = 4 (`data/config.json`).

Warm-ups (Yash, 2026-12-17): push-up variations (a different one each lift day) + pelvic floor training, plus 2 ramp-up sets on the first lift. NO cool-down at all. Yash wants clinical evidence for EVERY exercise: each exercise in v2 has `ev: { lvl, why, src }` (RCT / Meta-analysis / Review / EMG / Cohort / Clinical), shown on the Routine page and in the demo sheet. Give any new exercise an honest `ev` and a `research` entry; prefer moves with training-trial evidence. Pelvic floor (sexual health, his priority): use the trial protocol, not generic kegels. Dorey 2004 Br J Gen Pract RCT = max holds 3 lying + 3 sitting + 3 standing, morning + evening daily (+ 50% lift while walking); Pastore 2014/2018 = PFMT for premature ejaculation. Lift days alternate "max holds" (Mon/Fri) and "quick squeezes + walking lift" (Wed/Sun); rest days and the habit list use max holds. Aerobic exercise is the other proven one for erectile function (Khera 2023 meta-analysis). Incline curl was swapped for a bench preacher curl (id `preacher`) because the trial evidence favoured it (Zabaleta-Korta 2023).

No audio in the app: any Web Audio on iPhone pauses Yash's YouTube Music, so the rest timer is visual (+ vibrate where supported). Don't add sounds back.

Growth forecast (`js/forecast.js`, Progress page + first-time targets in the logger): e1RM rises toward a bodyweight-scaled ceiling with diminishing returns; weekly rate starts at a beginner prior (2% compounds, 1.5% isolation) and blends in Yash's own logged rate after 3 sessions over 2+ weeks. Working weight = e1RM at mid-range reps + 2 RIR, rounded to 1 kg (DB) / 2.5 kg (barbell).
