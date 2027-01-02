<div align="center">

# Time Atlas

**Eleven worlds that share one set of facts. Step into one, or join them up.**

<img src="docs/images/home.png" alt="The Time Atlas front page: eleven tall illustrated panels for crowns, films, music, life on Earth, myths, inventions, chips and systems, thinking machines, energy, space and London" width="100%">

</div>

What did Bach do for Amy Winehouse? Are you related to a mushroom? How do you get from *Tyrannosaurus rex* to Queen Victoria?

Time Atlas is an interactive way to explore big subjects through time. Each topic has its own look and its own way of moving. Underneath, they all share the same data: **3,043 things and 5,263 links between them**. So a question can start in one topic and finish in another.

## Download

| Your device | Download | First time you open it |
|:--|:--|:--|
| **Windows** | [TimeAtlas-Windows.exe](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Windows.exe) | **More info → Run anyway** |
| **Mac**, Apple chip (M1 or later) | [TimeAtlas-Mac-Apple-chip.dmg](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Mac-Apple-chip.dmg) | **System Settings → Privacy & Security → Open Anyway** |
| **Mac**, Intel | [TimeAtlas-Mac-Intel.dmg](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Mac-Intel.dmg) | The same |
| **Linux**, Intel or AMD | [TimeAtlas-Linux.AppImage](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Linux.AppImage) | Run `chmod +x` on the file |
| **Android** 8 or later | [TimeAtlas-Android.apk](https://github.com/Aveology/TimeAtlas/releases/latest/download/TimeAtlas-Android.apk) | Allow installs from your browser |
| **Your own server** | [Docker image](docs/BUILD.md#docker), for Intel, AMD and ARM | See below |

The apps hold the whole atlas and work offline. They are not signed with a paid certificate, which is why your device asks the first time. [Older versions](https://github.com/Aveology/TimeAtlas/releases) · [Help with installing](docs/BUILD.md)

With Docker, run this and open `http://YOUR-SERVER-IP:8789`:

```bash
docker run -d --name time-atlas --restart unless-stopped -p 8789:80 ghcr.io/aveology/timeatlas:latest
```

## Press play

Every place on the London map has a date, so you can watch the city grow from one Roman bridge.

<img src="docs/images/london-grows.gif" alt="Animation of the London map growing from a Roman settlement in AD 51 to the city of 2026" width="100%">

## Pick a world

| | |
|:--|:--|
| <img src="docs/images/crowns.png" alt="World map and timeline of ruling families in AD 117"><br>**Crowns and families**<br>Who ruled, who married whom, and how the map kept changing. | <img src="docs/images/films.png" alt="Films joined by coloured lines, placed by the year they are set"><br>**Films**<br>Sixteen film worlds on one clock, placed by when they are set. |
| <img src="docs/images/music.png" alt="A giant vinyl record with music styles as rays from the centre"><br>**Music**<br>Seventy-eight styles on one giant record. The centre is the past and the edge is today. | <img src="docs/images/life.jpg" alt="A globe showing the continents 100 million years ago"><br>**Life on Earth**<br>Four billion years of relatives, on a planet whose continents drift as you watch. |
| <img src="docs/images/myths.png" alt="Constellations of gods, with the flood story traced between cultures"><br>**Myths and gods**<br>Fourteen cultures as constellations. Follow one story, like the great flood, across the sky. | <img src="docs/images/inventions.png" alt="A smartphone taken apart into the inventions it needed"><br>**Inventions**<br>Take a smartphone apart and find 60 earlier inventions, right back to fire and rope. |
| <img src="docs/images/space.jpg" alt="The solar system with the paths of missions leaving Earth"><br>**Space**<br>Eighty-three missions leaving Earth, on a turning solar system. | <img src="docs/images/london.png" alt="London in 1666 with the area burnt by the Great Fire in red"><br>**London**<br>Two thousand years on one map, with the Great Fire, the lost rivers and the Tube. |
| <img src="docs/images/chips.png" alt="Operating systems as lit windows in a dark strip, above a green circuit board of chips, with time running from left to right"><br>**Chips and systems**<br>A hundred and three chips, from cabinets to quantum: how big, how fast, and which of 37 operating systems really run on them. Each system has its major releases and what they brought. | <img src="docs/images/minds.png" alt="Eight piles showing what one dollar makes: pages of words, pictures, seconds of video, songs and speech"><br>**Thinking machines**<br>A hundred and fifty-five steps in AI, from a maze-solving mouse to models that make words, pictures, films and songs, and what a dollar buys. |
| <img src="docs/images/energy.png" alt="A river of energy widening from the 1840s to 2025, with streams for wood, coal, oil, gas, nuclear, water, wind and sun, and turning points standing on its banks"><br>**Energy**<br>Two centuries of wood, coal, oil, atoms, wind and sun as one widening river. Then 26 ways to make or store it, 120 countries side by side, and how many days of hard work by hand go into one hot shower. | |

## Join them up

| Connect anything to anything | See one year, everywhere |
|:--|:--|
| <img src="docs/images/connect.png" alt="Seven steps from Tyrannosaurus rex to Queen Victoria, by way of the dodo"> | <img src="docs/images/moment.png" alt="What was happening in every topic in 1969"> |
| Choose any two things and get the path between them. *T. rex* reaches Queen Victoria in seven steps, by way of the dodo. | Drag to a year and see what every topic was doing. In 1969 that means Apollo 11, heavy metal and the first piece of the internet. |

There is also **the Lab**, where you can browse and copy the data, see findings worked out from it, and pick up a data science or AI project.

## Run it from the source

There is no build step and no account:

```bash
git clone https://github.com/Aveology/TimeAtlas.git
cd TimeAtlas
python3 -m http.server -d site 8000
```

Then open <http://localhost:8000>. It works on phones, tablets and computers.

## Read the data from your own programs

The Docker version has a small read-only API, with no key and no account:

```bash
curl "http://YOUR-SERVER-IP:8789/api/v1/things?topic=space&year=1969"
curl "http://YOUR-SERVER-IP:8789/api/v1/path?from=life:trex&to=crowns:p.victoria"
```

**[All the addresses and filters](docs/API.md)**

## Data and AI projects

```bash
pip install pandas networkx
python notebooks/start.py
```

The Lab lists nine projects with a brief to copy. Suggestions go into `proposals/`, where a checker and then a person look at them before they join the atlas. `AGENTS.md` holds the rules for AI helpers.

Two Claude Code skills come with the project: `/update-atlas` brings the data up to date, and `/extend-atlas` adds entries or a whole new topic. Both [ask before changing anything](docs/BUILD.md#change-it).

## How far to trust it

This is a project for curiosity, not a reference work. Most entries were written from general knowledge and are still drafts. **476 of the 3,043 name their own source**: chips, thinking machines and energy were written from sources, mostly Wikipedia, and so were Die Hard and Halo. Nobody has checked those a second time yet. So far 27 entries, the reigning royal families, have been reviewed against a source. AI prices and scores are a snapshot from 31 December 2026 and go out of date quickly. The collection also leans towards Europe.

**Spotted a mistake, or something missing?** [Open an issue](https://github.com/Aveology/TimeAtlas/issues/new) and include a source if you have one. Corrections are the most useful thing you can send.

## Who made the data

Time Atlas stands on open data and open knowledge. **[Sources and licences](SOURCES.md)** lists all of it, world by world, and every panel in the site links to the same list.

| Used for | Source | Licence |
|:--|:--|:--|
| Facts for single entries | [Wikipedia](https://en.wikipedia.org/) and [Halopedia](https://www.halopedia.org/) contributors | CC BY-SA 4.0 |
| Energy since 1800 and by country | [Our World in Data](https://ourworldindata.org/energy), from the Energy Institute, Smil, the US EIA and Ember | CC BY 4.0 |
| What energy is used for | [United Nations Statistics Division](https://unstats.un.org/unsd/energystats/pubs/documents/2025pb-web.pdf) | © United Nations, quoted with credit |
| AI training, test scores and chip speeds | [Epoch AI](https://epoch.ai/data) | CC BY 4.0 |
| Moving continents | [Merdith and others, 2021](https://doi.org/10.5281/zenodo.4485738) | CC BY 4.0 |
| Country shapes | [Natural Earth](https://www.naturalearthdata.com/) | Public domain |
| Lettering | 15 typefaces in [`site/fonts`](site/fonts) | SIL Open Font License 1.1 |

---

<sub>Film titles belong to their owners. This is an unofficial project, and all the artwork in it is original.</sub>
