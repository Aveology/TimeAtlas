# The shared data

Made by `node tools/export.js` from each topic's own files. Do not edit the CSV files in the topic folders by hand.

- `TOPIC/entities.csv`: things
- `TOPIC/links.csv`: how they are joined inside a topic
- `bridges.csv`: how they are joined between topics
- `catalog.json`: counts for each topic
- `all.js`, `doors.js`: the same data, packed for the web pages
- `sources.js`: who made the data, from `sources.json`, for the Sources page. `SOURCES.md` is made with it

The Docker version also serves all of this as JSON: see `docs/API.md` in the repository.

Written by hand, and safe to edit: `sources.json`, `bridges.txt`, `topics.json`, `countries.csv`, `accepted-links.csv`, `checked.csv`.

## Things
| Column | Means |
|---|---|
| id | topic, a colon and a short name. In crowns, `d.` is a ruling family, `p.` a person and `i.` an idea |
| kind | what sort of thing it is |
| start, end | years as numbers. BC is negative. Life on Earth uses the same scale, so 66 million years ago is -66000000. An empty end means still going, or not known |
| lat, lon, place | where. Crowns and ideas use the middle of today's country. Artists use the home of their style, not their birthplace |
| group | a wider heading, such as a tree, a style or a series |
| summary | one or two sentences |
| source, status | `source` is the page an entry was written from, and is empty if it was written from general knowledge. `draft` means that nobody has checked it yet. `checked` means that somebody has compared it with the source |

For films, `start` is the release year and `place` holds the year in which the story is set.

## Links
`from`, `to`, `kind`, `year`, `note`, `source`, `status`. Read them left to right: `music:bebop, music:swing, grew out of`.

## Know its limits
The collection is small, chosen by hand and leans towards Europe. Early dates are estimates. Counts from it describe the collection and not the world.
