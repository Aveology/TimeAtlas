# The API

The Docker version answers questions about the data at `/api/v1`. It is read-only, returns JSON, and needs no key. The Android, desktop and `python3 -m http.server` versions do not have it.

Replace `atlas.local:8789` with your own server.

| Address | Gives |
|:--|:--|
| `/api/v1` | Counts, and this list |
| `/api/v1/topics` | The topics, with counts for each |
| `/api/v1/things` | Things that match your filters |
| `/api/v1/things/{id}` | One thing, and everything joined to it |
| `/api/v1/links` | Links that match your filters |
| `/api/v1/path?from={id}&to={id}` | The fewest links between two things |
| `/api/v1/atlas.json` | Everything in one file, about 1 MB |
| `/api/v1/openapi.json` | A machine-readable description, for tools and AI agents |

## Things

| Filter | Means |
|:--|:--|
| `topic` | `crowns`, `films`, `music`, `life`, `myths`, `inventions`, `chips`, `minds`, `energy`, `space` or `london` |
| `kind` | such as `person`, `film` or `crewed mission`. `/topics` lists the kinds in each topic |
| `group` | a wider heading, such as `Europe` in space |
| `status` | `draft` or `checked` |
| `q` | words in the name or summary. Case and accents don't matter |
| `from`, `to` | started between these years |
| `year` | had started, and had not ended, by this year. Things with no known end are included |
| `limit`, `offset` | page size (50, at most 500) and how many to skip |

Filters add up. Years are whole numbers and BC is negative, so 44 BC is `-44`.

```bash
curl "http://atlas.local:8789/api/v1/things?topic=space&kind=crewed%20mission&from=1960&to=1969"
curl "http://atlas.local:8789/api/v1/things?q=flood"
curl "http://atlas.local:8789/api/v1/things/crowns:p.victoria"
```

Every list looks like this. Empty columns are left out. A missing `end` means still going, or not known.

```json
{ "total": 1, "limit": 50, "offset": 0, "items": [ { "id": "…", "topic": "…", "kind": "…", "name": "…", "start": 1969, "status": "draft" } ] }
```

## Links

Filters: `thing` (an id, on either end), `topic`, `kind`, `status`, `limit`, `offset`.

```bash
curl "http://atlas.local:8789/api/v1/links?thing=life:trex"
curl "http://atlas.local:8789/api/v1/path?from=life:trex&to=crowns:p.victoria"
```

`path` counts every link the same, so it can differ from Connect on the front page.

## From Python

```python
import requests
import pandas as pd

atlas = requests.get("http://atlas.local:8789/api/v1/atlas.json").json()
things = pd.DataFrame(atlas["things"]).set_index("id")
links = pd.DataFrame(atlas["links"])
```

## Good to know

- **Mistakes** return 400, 404 or 405 with a sentence in `error`. An unknown filter is an error, so a typing slip does not quietly return everything.
- **Trust:** nearly every entry is a `draft`, which nobody has reviewed. Entries with a `source` were written from it, and the rest from general knowledge. Show or filter `status`.
- **Credit:** if you publish the data, pass on the credits and licences in [SOURCES.md](../SOURCES.md).
- **Access:** any web page or program that can reach the server can read the API. It holds only what the site shows. If you put the site behind a password, the API is behind it too.
- **Updates:** the data is part of the image, so it changes when you update the container.
