# Proposals

Where a model, a script or a person puts suggestions. Nothing here is part of the atlas yet.

1. Write one CSV file. Two kinds are understood:
   - **Links:** `from,to,kind,year,note,source,reason`. `from` and `to` are ids such as `music:bach`. `kind` can be `joined to`. `note` is the sentence people will read.
   - **Checked entries:** `id,source,checked_on,checked_by`, to say that somebody opened a source and it agrees.
2. Run `node tools/check-proposal.js proposals/YOUR-FILE.csv`. It refuses rows without a source, ids that do not exist and links that are already there.
3. **A person opens each source** and deletes the rows that are wrong.
4. Run it again with `--accept`, then `node tools/export.js`, and delete the proposal file.

If a source disagrees with an entry, correct the entry in its topic's own data file (such as `site/music/src.js`), not here.

The Suggested links page in the Lab copies rows in the first format, but leaves `source` empty for you to fill in.
