"""Game registry + page generator for daybeamgames.com.

The site itself has no build step. Run this after adding a game or updating a game's files, then commit:

    python tools/games.py              copy the files of every game, write all pages
    python tools/games.py packwild     copy the files of the named games only, write all pages

Layout it produces:
    /en/games/ , /tr/games/                      game list (per language)
    /en/games/<slug>/ , /tr/games/<slug>/        game page (per language)
    /games/ , /games/<slug>/                     short links, redirect by browser language
    /games/<slug>/<path>                         files that belong to one game (wiki, press kit, ...)

Legal pages (/privacy, /terms, /delete-account) are shared by all games and are not copied per game.
"""
import os
import shutil
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

# ---- registry -------------------------------------------------------------------------------------------------
# files: published path under /games/<slug>/  ->  absolute source file or folder (copied as-is on every run;
#        a folder replaces the published one, so files removed from the source disappear here too)
# links: buttons on the game page; 'path' is relative to /games/<slug>/, or a full https:// URL (store links);
#        use {'en': ..., 'tr': ...} when it differs per language
GAMES = [
    {
        'slug': 'mine-by-day',
        'name': 'Mine by Day',
        'status': {'en': 'In development', 'tr': 'Geliştiriliyor'},
        'tagline': {
            'en': 'Mine by day, hold the walls by night.',
            'tr': 'Gündüz kaz, gece surları tut.',
        },
        'files': {
            'wiki/index.html': r'D:\Projects\Personal\Idle Miner\tools\wiki\out\index.html',
        },
        'links': [
            {'path': 'wiki/', 'label': {'en': 'Wiki (Turkish)', 'tr': 'Wiki'}},
        ],
    },
    {
        'slug': 'packwild',
        'name': 'Packwild',
        'status': {'en': 'In development', 'tr': 'Geliştiriliyor'},
        'tagline': {
            'en': 'Open packs, discover 180 monster species and evolve your favorite cards.',
            'tr': 'Paket aç, 180 canavar türünü keşfet ve favori kartlarını evrimleştir.',
        },
        'files': {
            'wiki': r'D:\Projects\Personal\Capybara Idle\Packwild-Wiki\site',
        },
        'links': [
            {'path': {'en': 'wiki/?lang=en', 'tr': 'wiki/?lang=tr'}, 'label': {'en': 'Wiki', 'tr': 'Wiki'}},
        ],
    },
]

# ---- text -----------------------------------------------------------------------------------------------------
T = {
    'en': {'games': 'Games', 'all': 'All games', 'desc': 'Games made by Daybeam Games.',
           'terms': 'Terms of Service', 'privacy': 'Privacy Policy', 'delete': 'Delete Account',
           'legal': 'Our Privacy Policy, Terms of Service and account deletion page apply to all our games:'},
    'tr': {'games': 'Oyunlar', 'all': 'Tüm oyunlar', 'desc': 'Daybeam Games tarafından geliştirilen oyunlar.',
           'terms': 'Hizmet Şartları', 'privacy': 'Gizlilik Politikası', 'delete': 'Hesap Silme',
           'legal': 'Gizlilik Politikası, Hizmet Şartları ve hesap silme sayfası tüm oyunlarımız için geçerlidir:'},
}
OTHER = {'en': 'tr', 'tr': 'en'}


def page(lang, rel, title, desc, body, alt_path):
    """rel: '../' * depth back to the site root; alt_path: this page's path after the /<lang>/ prefix."""
    t = T[lang]
    o = OTHER[lang]
    if lang == 'en':
        switch = f'<span aria-current="true">EN</span><a href="{rel}tr/{alt_path}">TR</a>'
        home = rel
    else:
        switch = f'<a href="{rel}en/{alt_path}">EN</a><span aria-current="true">TR</span>'
        home = rel + 'tr/'
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{desc}">
  <link rel="alternate" hreflang="{lang}" href="https://daybeamgames.com/{lang}/{alt_path}">
  <link rel="alternate" hreflang="{o}" href="https://daybeamgames.com/{o}/{alt_path}">
  <link rel="icon" href="{rel}assets/favicon.svg" type="image/svg+xml">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{rel}assets/style.css">
</head>
<body>
  <header class="site-header">
    <div class="inner">
      <a class="brand" href="{home}"><span class="brand-mark"></span>Daybeam Games</a>
      <div class="lang">{switch}</div>
    </div>
  </header>

  <main>
{body}
  </main>

  <footer class="site-footer">
    <div class="inner">
      <span>&copy; 2026 Daybeam Games</span>
      <nav>
        <a href="{rel}{lang}/games/">{t['games']}</a>
        <a href="{rel}{lang}/terms/">{t['terms']}</a>
        <a href="{rel}{lang}/privacy/">{t['privacy']}</a>
        <a href="{rel}{lang}/delete-account/">{t['delete']}</a>
      </nav>
    </div>
  </footer>
</body>
</html>
'''


def redirect(target, title):
    """Language-aware short link: /tr/<target> for Turkish browsers, otherwise /en/<target>."""
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title} · Daybeam Games</title>
  <link rel="canonical" href="https://daybeamgames.com/en/{target}">
  <meta name="robots" content="noindex">
  <script>
    (function () {{
      var langs = navigator.languages || [navigator.language || ""];
      var tr = String(langs[0] || "").toLowerCase().indexOf("tr") === 0;
      location.replace("/" + (tr ? "tr" : "en") + "/{target}" + location.search + location.hash);
    }})();
  </script>
  <meta http-equiv="refresh" content="0; url=/en/{target}">
</head>
<body>
  <p><a href="/en/{target}">{title} (EN)</a> · <a href="/tr/{target}">{title} (TR)</a></p>
</body>
</html>
'''


def write(path, text):
    full = os.path.join(ROOT, *path.split('/'))
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)


def link_href(g, link, rel, lang):
    p = link['path']
    if isinstance(p, dict):
        p = p[lang]
    return p if p.startswith('http') else f"{rel}games/{g['slug']}/{p}"


def copy(src, full):
    """Copy a file or a whole folder; returns the published size in bytes."""
    os.makedirs(os.path.dirname(full), exist_ok=True)
    if os.path.isfile(src):
        shutil.copyfile(src, full)
        return os.path.getsize(full)
    if os.path.isdir(full):
        shutil.rmtree(full)
    shutil.copytree(src, full)
    return sum(os.path.getsize(os.path.join(d, f)) for d, _, names in os.walk(full) for f in names)


def main():
    only = sys.argv[1:]
    unknown = set(only) - {g['slug'] for g in GAMES}
    if unknown:
        raise SystemExit(f"unknown game: {', '.join(sorted(unknown))}")
    for g in GAMES:
        if only and g['slug'] not in only:
            continue
        for dst, src in g['files'].items():
            # a folder source must hold a page, so a missing or half-built one never replaces the published copy
            if not os.path.isfile(src) and not os.path.isfile(os.path.join(src, 'index.html')):
                raise SystemExit(f"missing source for games/{g['slug']}/{dst}: {src}")
            size = copy(src, os.path.join(ROOT, 'games', g['slug'], *dst.split('/')))
            print('copied', f"games/{g['slug']}/{dst}", f'{size // 1024} KB')

    for lang in ('en', 'tr'):
        t = T[lang]
        cards = '\n'.join(
            f'''      <a class="game-card" href="{g['slug']}/">
        <span class="badge">{g['status'][lang]}</span>
        <h2>{g['name']}</h2>
        <p>{g['tagline'][lang]}</p>
      </a>''' for g in GAMES)
        write(f'{lang}/games/index.html', page(
            lang, '../../', f"{t['games']} · Daybeam Games", t['desc'],
            f'''    <h1>{t['games']}</h1>
    <div class="game-list">
{cards}
    </div>''', 'games/'))

        rel = '../../../'
        for g in GAMES:
            buttons = '\n'.join(f'      <a class="contact-link" href="{link_href(g, l, rel, lang)}">{l["label"][lang]}</a>'
                                for l in g['links'])
            write(f"{lang}/games/{g['slug']}/index.html", page(
                lang, rel, f"{g['name']} · Daybeam Games", g['tagline'][lang],
                f'''    <p class="updated"><a href="../">&larr; {t['all']}</a></p>
    <span class="badge">{g['status'][lang]}</span>
    <h1>{g['name']}</h1>
    <p>{g['tagline'][lang]}</p>
    <div class="game-links">
{buttons}
    </div>
    <div class="note">{t['legal']}
      <a href="{rel}{lang}/privacy/">{t['privacy']}</a> &middot;
      <a href="{rel}{lang}/terms/">{t['terms']}</a> &middot;
      <a href="{rel}{lang}/delete-account/">{t['delete']}</a></div>''', f"games/{g['slug']}/"))

    write('games/index.html', redirect('games/', 'Games'))
    for g in GAMES:
        write(f"games/{g['slug']}/index.html", redirect(f"games/{g['slug']}/", g['name']))
    print('pages: games +', ', '.join(g['slug'] for g in GAMES))


if __name__ == '__main__':
    main()
