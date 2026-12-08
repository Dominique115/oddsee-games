# Oddsee Minigames

 https://dominique115.github.io/oddsee-games/

A lightweight static hub for the Oddsee minigames. The game catalog and category
filters live in `games.js`. Cards use optional thumbnails from `assets/` and
fall back to built-in emoji artwork, so no build step is needed.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server.

## Publish with GitHub Pages

1. In the repository's **Settings → Pages**, choose **Deploy from a branch**.
2. Select the `main` branch and the `/(root)` folder, then save.
3. Open the published Pages URL shown on that settings page.

All local files use relative paths, so the hub works at a project-repository URL
such as `https://<username>.github.io/oddsee-games/`.

## Add a game

Add a game object to `GAMES` in `games.js`, with a unique `id`, title, category,
and URL. Categories are listed in `CATEGORIES`; their game counts update
automatically.
