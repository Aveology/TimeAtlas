---
name: extend-atlas
description: Add new content to the Time Atlas - new entries in a topic that exists (a film or film series, mission, royal or ruling family, music style, invention, species, god or culture, London place, or links between topics), or a whole new world/topic such as sport, food, art or another city. Use when asked to add, extend, expand or suggest content, or to create a new topic, world or domain. To bring existing entries up to date with recent events, use update-atlas.
argument-hint: "[what to add]"
---

# Add to the atlas

Read `CLAUDE.md`, `AGENTS.md` and `site/data/README.md` first. Their rules win over this file.

**Which job is it?**
- It fits a topic that is already here: follow [Entries](#entries).
- It needs its own shape, its own way of moving or its own look: read [new-topic.md](new-topic.md).
- Unsure: a topic earns its place with about 60 or more things that have dates, links among themselves and doors to at least three other topics. Anything smaller is usually better as entries. Recommend one and say why.

## Entries

### 1. Agree on what goes in

Look at what is there, so that nothing is added twice (`grep -i NAME site/data/*/entities.csv`). Then suggest a list, with one line on why each belongs and what it links to. The collection leans towards Europe, so look for candidates elsewhere before adding a tenth of something. For more than a handful, get agreement on the list before writing it.

### 2. Research

Open a source for every date and claim. No source, no row. Give the sources to the person with the draft. New entries stay `draft`: that is automatic, and only a person's review changes it. No invented links, no royals under 18, private facts about nobody, and living faiths described with respect as one version among several.

### 3. Write it

The first line of each data file explains its columns. Ids are short, lower case and never reused; other files point at them. Match the voice of the entries around it: one or two plain sentences, and something worth telling somebody else.

| Topic | File | Also needs |
|:--|:--|:--|
| Space | `space/data.js`, `MIS`, in launch order | a world in `WORLDS`, or `moon`, `comet`, `scope`, `out`. Not launched yet: `PLANS` |
| Crowns, family | `crowns/dynasties.js` | links in `KIN`; an entry in `peoples.js` if people would search for it by another name |
| Crowns, person | `crowns/kin.js` | a place in `crowns/trees.js`: `n.ID: [x, y]`, and the id in the parents' entry in `u`. Its generator is not in this project, so do it by hand: generations about 133 apart, neighbours about 173 |
| Crowns, idea | `crowns/ideas.js` | country codes that exist in `site/data/countries.csv` |
| Music | `music/src.js`, and the same change at the top of `music/data.js` | a new style needs `XY` in `data.js`. A new artist needs only its style |
| Inventions | `inventions/data.js`, `INV` | `POS`: `[x, y, map x, map y]`. `x` runs in date order, 46 apart. Everything it needs must be older |
| Energy | `energy/data.js`: `WAYS`, `TURNS` in date order, `THINGS` smallest first | a way needs a drawing in `energy/draw.js`. Figures come only from the files named in `FROM` |
| Life | `life/data.js` | a parent line that branched off earlier |
| Myths | `myths/data.js` | a god: `STAR`, as an offset from its culture. A culture: also a place in the sky, a year and a note for the timeline. A story: `TALES`, and one line in `TOLD` for each god |
| Chips and systems | `chips/data.js`: `CHIPS` or `SYS` | what runs on what: one system on one chip in `RUNS`, a rule for a whole family in `FAM`. A pair in `RUNS` wins, and the first rule that fits wins. Start with the family rules, then check each answer in “Will it run?” A system also needs its major releases in `VERS`, oldest first, with what each brought (`CAN`). A chip needs its area in `AREA` and its speed in `SPEED` where a source gives them: leave them out rather than guess, and never mix the four kinds of speed |
| Thinking machines | `minds/data.js`, `MODELS`, in date order | its place is worked out from its date and tape. Training figures and scores come only from Epoch AI's files, and stay empty if it has none. A price needs a row in `PRICE`, from the maker's own list |
| London | `london/data.js` | latitude first, then longitude |
| Links between topics | `data/bridges.txt` | ids on both sides, and a sentence people will want to read |

Map positions for music and inventions: `node tools/status.js --at LONGITUDE,LATITUDE`.

**Film in a series that is here:** add an item with `mk()` beside its neighbours. The formats are explained at the top of `films/data.js` and `films/marvel-bsg.js`. `rel` is the release year and `y0` the story year. Name characters in `chars` before using them, and check that `from` and `to` point at real events. Use a drawing (`mo`) and scene that exist in `films/art.js`, or draw an original one. No stills, logos, likenesses or quoted dialogue. Tell the plot in your own words.

**New film series:** also add it to `BUILT` in `films/app.js`, to the film lists in `tools/export.js` and `tools/status.js`, to `RING` in `films/connect-data.js`, and correct “sixteen” wherever it counts series (`films/index.html`, `data/topics.json`, `README.md`).

Then add doors to other topics in `bridges.txt` where a true and interesting one exists.

### 4. Check

    node tools/export.js
    node tools/status.js --check
    node --check site/TOPIC/data.js      # each file you changed

Fix everything they report. Look at the new entry in a browser if one is available: its label should not sit on a neighbour, at 360px and on a wide screen. If there is no browser, say that it has not been seen. Correct the totals in `README.md`.

Finish by listing what was added with its sources, and what was left out and why. Commit or push only when asked.
