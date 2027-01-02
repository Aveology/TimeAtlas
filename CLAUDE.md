# Time Atlas

Static site in `site/`. No framework, no build step, no outside requests. Classic scripts.

- `index.html`, `hub.js`, `hub.css`: the front page, Connect, Moment, search. Topics open in one iframe.
- `shared/kit.js`, `kit.css`: the engine for new topics: header, camera (pan, pinch, zoom), labels that avoid one another, moving clock, panels, search, “how are they connected?”.
- `shared/nav.js`: the all-topics button, links arriving from outside, and doors to other topics.
- One folder per topic, each with its own look and its own data file. The first line of each data file explains its columns. `films` and `crowns` came first and have their own engines.
- `lab/`: the Lab. `sources/`: who made the data, made from `data/sources.json`.
- `data/`: the shared data. See `site/data/README.md`.
- `sw.js`, `files.js`: the offline copy for the installed web app. `files.js` is written by the exporter.

Outside `site/`: `app/android` (Capacitor) and `app/desktop` (Electron) wrap the same pages, and `.github/workflows` builds them and the Docker image. A release gives the installers fixed names; the README, `docs/BUILD.md` and `.github/release-notes.md` link to them, so change all of them together. See `docs/BUILD.md`.

`api/`: the read-only API in the Docker image, run by nginx (njs). Test with `node tools/test-api.js`. See `docs/API.md`.

After changing any data, or adding or removing a file in `site/`, run `node tools/export.js`. It checks every link and rewrites the shared files, and the two JSON files in `api/`. GitHub refuses a push where that was forgotten.

`node tools/status.js` lists what may have gone out of date. With `--check` it finds mistakes the exporter cannot see, such as a person with no place on a tree. Two skills in `.claude/skills` use it: `update-atlas` refreshes what is here, and `extend-atlas` adds entries or a whole topic.

Some files are generated: `music/data.js` positions, `myths/data.js` positions (`STAR`), `inventions/data.js` positions (`POS`), `life/plates.js`, `crowns/geo.js` and `crowns/trees.js`. New entries in those topics need a position added by hand, near something related.

## Adding a topic
1. Make a folder with `index.html`, `data.js` and `app.js`. `london/` is the simplest one to copy.
2. Set the look with the variables at the top of `index.html`: `--bg --up --card --bar --ink --dim --acc --on --hot --face`.
3. Set `K.here='topic:id'` before showing a panel, so that doors to other topics appear.
4. Define `window.topicGo`, which receives `{id}` or `{t: year}`.
5. Add it to `data/topics.json`, to the exporter, to `PF` there, to `LOOK`, `ART`, `PICK` and `NOT` in `hub.js` and to `NM` in `shared/nav.js`.
6. Join it to the others in `data/bridges.txt`.
7. Say how it was written, and what it uses, in `data/sources.json`.

## House rules
- Each topic keeps its own colours, type and way of moving. Shared parts take their colours from the topic.
- Credit every outside source in `data/sources.json`, with its maker and licence. The exporter makes the Sources page and `SOURCES.md` from it. Never invent a source.
- Say what is uncertain. Mark entries `draft` until somebody has checked a source.
- No song lyrics, film stills, logos or likenesses. All art and sound here is original.
- Works at 360px and up, touch targets 44px, respects reduced motion.
- Fonts are in `site/fonts`. Do not load anything from a CDN.
