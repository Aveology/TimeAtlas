# A whole new topic

The atlas works because each topic moves in its own way: a record, a night sky, a machine, a solar system. Decide that before writing data.

## 1. Pitch it, then stop

Give the person one recommendation, on half a page:
- **The question** it answers in one line, like “What is inside a smartphone?”
- **The metaphor:** what the screen looks like, what moves, and what pressing play does. It must not repeat a topic that is here.
- **The shape of the data:** columns, about how many things, what links them, and which dates are uncertain.
- **Doors:** five real links to at least three other topics.
- **The look:** background, ink, accent and a typeface, different from the others in `LOOK` in `hub.js`.
- **Sources** that cover most of the entries, and anything sensitive about the subject.

Wait for a yes. This is much cheaper to change now.

## 2. Build a thin slice

Copy the structure of `site/london/`. Ten well-sourced entries, moving and tappable, before the rest of the data.

- `data.js`: rows separated by `|`. The first line explains the columns.
- `index.html`: the variables from `CLAUDE.md`, a `claude:search` description, and scripts in the order kit, data, app, nav.
- `app.js`: built on `K` from `shared/kit.js`: `K.frame`, `K.clock`, `K.run`, `K.show`, `K.search`, `K.pairs`. Set `K.here='topic:id'` before `K.show`. Define `window.topicGo` for both `{id}` and `{t: year}`.
- In `K.clock`, `w` and `wi` must be opposites, and `wi` may move in steps. If early things sit far from late ones, make the view follow while the clock plays, as `inventions/app.js` does.
- Fonts go into `site/fonts` as woff2 with their open licence, and into `fonts.css`. Nothing is loaded from elsewhere.

Show it, then add the rest of the data in batches, each with sources.

## 3. Join it to everything

`node tools/status.js --check` catches the ones marked *.

- `site/data/topics.json` (the order of the shelf)
- `tools/export.js`: a block that calls `add` and `link`, and an entry in `PF` *
- `site/hub.js`: `LOOK`, `ART`, `PICK`, `NOT` *, and `goTo` if ids are not simply `topic:id`
- `site/shared/nav.js`: `NM` *
- `site/data/bridges.txt`: the doors
- `site/data/sources.json`: every outside source with its maker and licence, and in `how`, how the topic was written *
- `.github/workflows/apps.yml`: the list of pages the APK must contain *
- `tools/status.js`: a section for anything in it that can go out of date, and a check for positions
- `.claude/skills/update-atlas/SKILL.md` and `extend-atlas/SKILL.md`: a row in their tables

Then correct the count and the list of names. Find them with `grep -rniE "eleven (topics|worlds)" README.md site app`, and look at `README.md`, `site/index.html`, `site/manifest.webmanifest` and `app/desktop/package.json`. Check that the front page still works with one more panel, at 360px and wide: on a phone the tiles scroll, so they can grow, but on a wide screen eleven panels side by side are close to the limit. The icon is a globe with one patch of colour for each topic: add a colour to `COLOURS` in `tools/icon.py` and run it.

## 4. Before calling it finished

- `node tools/export.js` and `node tools/status.js --check` pass, and `node --check` on each new script.
- In a browser: 360px and wide, touch and keyboard, reduced motion, play from start to end, search, a door in and a door out, Connect to another topic, and Moment in a year with and without something to show. If no browser is available, say which of these nobody has seen.
- Every entry has a source you opened, and the page says what is uncertain.
- Tell the person that the README needs a screenshot in `docs/images/`.
