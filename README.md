# daybeamgames.com

Static site for Daybeam Games, hosted on GitHub Pages. No build step.

| Page | English | Turkish |
|---|---|---|
| Home (under construction) | `/` | `/tr/` |
| Terms of Service | `/en/terms/` | `/tr/terms/` |
| Privacy Policy | `/en/privacy/` | `/tr/privacy/` |
| Account deletion | `/en/delete-account/` | `/tr/delete-account/` |

Short links `/privacy`, `/terms`, `/delete-account` redirect to `/tr/...` when the browser language is Turkish, otherwise `/en/...` (used by existing app store listings, e.g. Word Harvest).

## Games
Each game has a page in both languages and its own folder for game-specific files:

| What | URL |
|---|---|
| Game list | `/en/games/`, `/tr/games/` (short: `/games/`) |
| Game page | `/en/games/<slug>/`, `/tr/games/<slug>/` (short: `/games/<slug>/`) |
| Game files (wiki, press kit, ...) | `/games/<slug>/...` |

Games are registered in `tools/games.py` (`GAMES`). To add a game or refresh its files (e.g. after rebuilding the
Mine by Day wiki), edit the registry if needed and run `python tools/games.py`, then commit. Legal pages are shared
by all games.

## Google Play Console
- Privacy policy URL: `https://daybeamgames.com/en/privacy/`
- Account deletion URL (Data safety): `https://daybeamgames.com/en/delete-account/`

## Local preview
```
python3 -m http.server 8000
```
