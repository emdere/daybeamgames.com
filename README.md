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

Games are registered in `tools/games.py` (`GAMES`). To add a game or refresh its files (e.g. after rebuilding a
wiki), edit the registry if needed and run `python tools/games.py <slug>` (no slug: all games), then commit. Legal
pages are shared by all games.

| Wiki | URL |
|---|---|
| Mine by Day | `/games/mine-by-day/wiki/` |
| Packwild | `/games/packwild/wiki/` (`?lang=tr` or `?lang=en`, then `#/<page>`; phone language if omitted) |

## Google Play Console
- Privacy policy URL: `https://daybeamgames.com/en/privacy/`
- Account deletion URL (Data safety): `https://daybeamgames.com/en/delete-account/`

## Local preview
```
python3 -m http.server 8000
```
