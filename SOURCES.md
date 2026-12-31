<!-- Made by tools/export.js from site/data/sources.json. Edit that file, not this one. -->
# Sources and licences

Time Atlas is built on open data and open knowledge. This page lists what it uses, who made it and on what terms. The same list is on the Sources page of the site, and every panel in every world links to it.

**476 of the 3,043 entries name their own source.** It is in the `source` column of `site/data/TOPIC/entities.csv`. The others were written from general knowledge, and no list of sources was kept. We say so here because we would rather leave a gap than invent a source.

## Data, facts and fonts

| Source | Made by | Licence | Used for |
|:--|:--|:--|:--|
| [Wikipedia](https://en.wikipedia.org/) | Wikipedia contributors | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Dates and facts for single entries. Each entry links to the article it was written from. The sentences here are our own. |
| [Halopedia](https://www.halopedia.org/) | Halopedia contributors | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | The plots of Halo: Nightfall and the animated The Fall of Reach, told in our own words. |
| [Our World in Data](https://ourworldindata.org/energy) | Hannah Ritchie, Pablo Rosado, Max Roser and others. Original data: Energy Institute, Statistical Review of World Energy (2026); Vaclav Smil, Energy Transitions (2017); US Energy Information Administration; Ember | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | The river of energy since 1800, what each country uses, how electricity is made, and deaths for each unit of electricity. Rounded, and thinned to every fifth year for countries. |
| [Energy Statistics Pocketbook 2025](https://unstats.un.org/unsd/energystats/pubs/documents/2025pb-web.pdf) | United Nations Statistics Division | [© United Nations. Figures quoted with credit](https://www.un.org/en/about-us/terms-of-use) | What each fuel was used for in 2022, from table 78. |
| [Climate Change 2014, Working Group III, Annex III](https://en.wikipedia.org/wiki/Life-cycle_greenhouse_gas_emissions_of_energy_sources) | Intergovernmental Panel on Climate Change, as listed by Wikipedia | Figures quoted with credit | Grams of carbon dioxide for each unit of electricity. |
| [Data on AI models, Capabilities & benchmarking, and Data on machine learning hardware](https://epoch.ai/data) | Epoch AI | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | How much training AI models took, their scores in tests, and many speeds and sizes of graphics and AI chips. Scores are rounded. |
| [Plate model for “Extending full-plate tectonic models into deep time”](https://doi.org/10.5281/zenodo.4485738) | Andrew Merdith and others, 2021 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | The moving continents of the last 540 million years, simplified. |
| [Natural Earth](https://www.naturalearthdata.com/) | Natural Earth contributors | [Public domain](https://www.naturalearthdata.com/about/terms-of-use/) | The shapes of the countries, and the land on the icon. |
| [Alegreya Sans, Barlow, Big Shoulders Display, Caprasimo, Chakra Petch, Courier Prime, Dela Gothic One, Figtree, Hammersmith One, Michroma, Philosopher, Rakkas, Righteous, Shrikhand and Unbounded](https://github.com/Aveology/TimeAtlas/tree/main/site/fonts) | Their designers, named in the licence files beside the fonts | [SIL Open Font License 1.1](https://openfontlicense.org/) | All the lettering. |

## World by world

| World | Entries with a source | How it was written |
|:--|:--|:--|
| Crowns and families | 27 of 1,225 | Most of it was written from general knowledge, without keeping a list of sources. The reigning families were checked against Wikipedia’s list of current monarchies. |
| Films | 41 of 508 | The plots of the older series were written from general knowledge and are told in our own words. Die Hard and Halo were written from Wikipedia and Halopedia. The real science beside the films mostly has its own sources, listed below. Film titles belong to their owners, and this project has no connection with them. |
| Music | 0 of 211 | Written from general knowledge, without keeping a list of sources. The beats and sounds are made by this page and copy no recording. |
| Life on Earth | 0 of 155 | The creatures and dates were written from general knowledge, without keeping a list of sources. The moving continents come from a published plate model. |
| Myths | 0 of 217 | Written from general knowledge, without keeping a list of sources. Each story has many tellings, and this is one. |
| Inventions | 0 of 112 | Written from general knowledge, without keeping a list of sources. |
| Chips and systems | 140 of 140 | Every entry was written from a source and links to it. |
| Thinking machines | 155 of 155 | Every entry was written from a source and links to it. Prices come from the makers’ own price lists. |
| Energy | 113 of 115 | Almost every entry was written from a source and links to it. Two everyday uses are sums, and they show their working. |
| Space | 0 of 98 | Written from general knowledge, without keeping a list of sources. |
| London | 0 of 107 | Written from general knowledge, without keeping a list of sources. The Thames, the lost rivers and the Tube lines were drawn by hand and are rough. |

## Sites that single entries were written from

**Crowns and families:** Wikipedia, list of current monarchies, December 2026.

**Films:** wikipedia.org (12 pages), doi.org (6 pages), science.nasa.gov (3 pages), nobelprize.org (2 pages), halopedia.org (2 pages), denofgeek.com (2 pages), slashfilm.com (2 pages), asm.org, space.com, news.harvard.edu, spectrum.ieee.org, physics.byu.edu, fortune.com, theringer.com, blog.nationalarchives.gov.uk, gizmodo.com, history.com, simulation-argument.com, nautil.us, planetarynames.wr.usgs.gov, universetoday.com, nerdist.com.

**Chips and systems:** wikipedia.org (139 pages), github.com.

**Thinking machines:** wikipedia.org (91 pages), arxiv.org (21 pages), ai.google.dev (3 pages), openai.com (2 pages), anthropic.com (2 pages), elevenlabs.io (2 pages), technologyreview.com, news.adobe.com, stability.ai, nobelprize.org, x.ai, blog.google, thinkingmachines.ai, mistral.ai, tencent.com, qwencloud.com, developers.openai.com.

**Energy:** wikipedia.org (105 pages), ourworldindata.org.

## The apps

The Android app is wrapped with [Capacitor](https://capacitorjs.com/) (MIT), the desktop apps with [Electron](https://www.electronjs.org/) (MIT), and the Docker image runs [nginx](https://nginx.org/) (BSD 2-Clause).

## Something missing or wrong?

[Open an issue](https://github.com/Aveology/TimeAtlas/issues/new). If your work is used here and is not credited properly, we will put it right.
