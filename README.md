# IRONLOG — home gym training log

A static, no-build website for logging home-gym sessions, following the current routine (with every past routine version kept), tracking PRs and streaks, and charting body metrics. Neo-brutalist dark theme, built for iPhone and iPad first, installable to the Home Screen.

**Live site:** https://yashaggarwal85d.github.io/workout/ (after GitHub Pages is switched on: Settings → Pages → Source: *GitHub Actions*).

## Logging a session from your phone

1. Open the site in Safari → Share → **Add to Home Screen**. It now opens full-screen like an app.
2. One time only, in the app: ⚙ Settings → paste a GitHub **fine-grained token** (repo: `workout` only, permission *Contents: Read and write*).
3. At the gym: tap **Log** → today's workout is pre-loaded from the routine. Type kg and reps (or leave them blank to use the grey hint = last time's weight / top of the rep range) and tap **✓** per set. The rest timer starts automatically.
4. Tap **Finish & save**. The session is committed to `data/sessions/<year>.json` in this repo, and the site rebuilds in about a minute.

No signal? The session is kept on the phone and syncs automatically when you're back online (or tap *Sync now*). No token? It stays on the device; *Settings → Copy unsynced for Claude* lets you paste it to Claude instead.

## Where the data lives

| File | What |
| --- | --- |
| `data/config.json` | Name, weekly lift goal, training-block start date (for the 8-week deload cycle) |
| `data/routines/index.json` | List of routine versions and the dates each was in use; `current` points at the live one |
| `data/routines/vN.json` | One full routine version. Old versions are never edited |
| `data/sessions/index.json` + `data/sessions/<year>.json` | Every logged session. Each one records which routine version it used |
| `data/metrics.json` | Body metric definitions, readings (`entries`) and check-ups |

See `CLAUDE.md` for the exact rules for changing the routine and adding metric reports.

## Development

Plain HTML/CSS/ES modules, no build step. Serve the folder with any static server, e.g. `python3 -m http.server`, and open `http://localhost:8000`.
