#!/usr/bin/env node
/* What may have gone out of date, and what the exporter cannot see. Changes nothing.
   node tools/status.js               everything worth looking up again: reigns, living people, new adults, missions, plans, films, places
   node tools/status.js --check       mistakes that export without an error: no position, children, unknown worlds, half-added topics
   node tools/status.js --at LON,LAT  where that place goes on the map in music (XY) and inventions (last two numbers of POS) */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../site'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const load = (files, want) => (0, eval)(`(()=>{${files.map(read).join('\n;')}\n;return ${want}})()`);
const rows = s => s.trim().split('\n').map(l => l.split('|'));
const args = process.argv.slice(2), now = new Date(), YEAR = now.getFullYear();

/* Natural Earth projection, fitted to the positions already in music/data.js */
function place(lon, lat) {
  const { GEN, XY } = load(['music/data.js'], '{GEN,XY}'), rad = Math.PI / 180;
  const ne = (l, p) => { const a = p * p, b = a * a; return [l * (.8707 - .131979 * a + b * (-.013791 + b * (.003971 * a - .001529 * b))), p * (1.007226 + a * (.015085 + b * (-.044475 + .028874 * a - .005916 * b)))]; };
  const known = rows(GEN).filter(r => XY[r[0]]).map(r => [...r[4].split(',').map(Number), ...XY[r[0]]]);
  const wrap = l => ((l + 540) % 360) - 180;
  const line = (x, y) => { const n = x.length, mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n; let s = 0, q = 0; x.forEach((v, i) => { s += (v - mx) * (y[i] - my); q += (v - mx) ** 2; }); const k = s / q, c = my - k * mx; return { k, c, off: Math.max(...x.map((v, i) => Math.abs(k * v + c - y[i]))) }; };
  let best;
  for (let mid = -30; mid <= 30; mid += .5) {
    const P = known.map(r => ne(wrap(r[0] - mid) * rad, r[1] * rad)), X = line(P.map(p => p[0]), known.map(r => r[2])), Y = line(P.map(p => p[1]), known.map(r => r[3]));
    if (!best || X.off + Y.off < best.off) best = { mid, X, Y, off: X.off + Y.off };
  }
  const p = ne(wrap(lon - best.mid) * rad, lat * rad), r1 = v => Math.round(v * 10) / 10;
  return { xy: [r1(best.X.k * p[0] + best.X.c), r1(best.Y.k * p[1] + best.Y.c)], off: r1(best.off) };
}

const people = () => {
  let tree = ''; const out = [];
  for (const l of load(['crowns/kin.js'], 'PEOPLE').trim().split('\n')) {
    if (l[0] == '#') { tree = l.slice(1).split('|')[0]; continue; }
    if (l[0] == '=') continue;
    const [id, , name, born, died, parents, family, reign] = l.split('|');
    out.push({ id, name, born: +born, died, family, reign, tree });
  }
  return out;
};
const films = () => load(['films/data.js', 'films/marvel-bsg.js', 'films/more-series.js', 'films/diehard-halo.js', 'films/connect-data.js'], '[BSG,STARWARS,BTTF,TERM,MCU,BLADERUNNER,APES,ALIEN,AVATAR,JURASSIC,TRON,TREK,MATRIX,DUNE,DIEHARD,HALO]');
const engines = () => { const out = []; const walk = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).forEach(x => x.isDirectory() ? walk(d + x.name + '/') : /(app|hub|lab|index)\.(js|html)$/.test(x.name) && out.push(d + x.name)); walk(''); return out; };

if (args[0] == '--at') {
  const [lon, lat] = (args[1] || '').split(',').map(Number);
  if (!(Math.abs(lon) <= 180 && Math.abs(lat) <= 90)) { console.error('Give longitude first: node tools/status.js --at -0.13,51.51'); process.exit(2); }
  const p = place(lon, lat); console.log(JSON.stringify(p.xy) + `   (known places come out within ${p.off} units on a map about 2000 wide)`);
} else if (args[0] == '--check') {
  const bad = [], look = [];
  const TREES = load(['crowns/trees.js'], 'TREES');
  for (const p of people()) {
    if (!TREES[p.tree]?.n[p.id]) bad.push(`crowns: ${p.name} (${p.id}) has no position in tree "${p.tree}" of crowns/trees.js`);
    if (!p.died && p.born > YEAR - 18) bad.push(`crowns: ${p.name} (${p.id}) is under 18. Leave them out.`);
    if (!p.died && p.born == YEAR - 18) look.push(`crowns: ${p.name} (${p.id}) turns 18 this year. Check the birthday has passed.`);
  }
  const music = load(['music/data.js'], '{GEN,XY}');
  rows(music.GEN).forEach(r => music.XY[r[0]] || bad.push(`music: ${r[0]} has no position in XY`));
  if (!read('music/data.js').startsWith(read('music/src.js').trimEnd())) bad.push('music: src.js and the first part of data.js differ. Make the same change in both.');
  const myths = load(['myths/data.js'], '{CUL,GODS,STAR}');
  rows(myths.GODS).forEach(r => myths.STAR[r[0]] || bad.push(`myths: ${r[0]} has no position in STAR`));
  rows(myths.CUL).forEach(r => Number.isFinite(+r[6]) && r[6] && r[7] || bad.push(`myths: ${r[0]} has no year or note for the timeline`));
  const inv = load(['inventions/data.js'], '{INV,POS}'), year = {};
  rows(inv.INV).forEach(r => { year[r[0]] = +r[2]; });
  rows(inv.INV).forEach(r => {
    if (inv.POS[r[0]]?.length != 4) bad.push(`inventions: ${r[0]} needs four numbers in POS`);
    r[4].split(' ').filter(Boolean).forEach(q => year[q] > +r[2] && bad.push(`inventions: ${r[0]} (${r[2]}) needs ${q}, which came later (${year[q]})`));
  });
  const space = load(['space/data.js'], '{WORLDS,WHO,MIS}'), worlds = new Set([...rows(space.WORLDS).map(r => r[0]), 'moon', 'comet', 'scope', 'out']);
  rows(space.MIS).forEach(r => {
    if (!worlds.has(r[5])) bad.push(`space: ${r[0]} goes to "${r[5]}", which is not a world here`);
    if (!space.WHO[r[4]]) bad.push(`space: ${r[0]} has an unknown agency "${r[4]}"`);
    if (+r[2] > YEAR) bad.push(`space: ${r[0]} has not launched. Put it in PLANS.`);
  });
  const ch = load(['chips/data.js'], '{CHIPS:READ(CHIPS),SYS:READ(SYS),RUNS:READ(RUNS),FAM:READ(FAM),VERS:READ(VERS),AREA:READ(AREA),SPEED:READ(SPEED),CAN,TEAM,PACE,LANE,KIND,LANG,HOW,SRC}'), born = {};
  [...ch.CHIPS, ...ch.SYS].forEach(r => { born[r[0]] = +r[2]; });
  const sysId = new Set(ch.SYS.map(r => r[0])), chipId = new Set(ch.CHIPS.map(r => r[0])), from = s => ch.SRC[(s || '').split(':')[0]];
  ch.CHIPS.forEach(r => {
    if (r.length != 13) bad.push(`chips: ${r[0]} has ${r.length} columns, not 13`);
    if (!ch.KIND[r[3]]) bad.push(`chips: ${r[0]} has an unknown kind "${r[3]}"`);
    if (r[3] == 'cpu' && (!ch.LANG[r[8]] || !r[9])) bad.push(`chips: ${r[0]} needs a language from LANG and a level`);
    if (!ch.LANE[r[6]]) bad.push(`chips: ${r[0]} needs a lane from 0 to ${ch.LANE.length - 1}`);
  });
  ch.SYS.forEach(r => r.length == 9 || bad.push(`chips: ${r[0]} has ${r.length} columns, not 9`));
  [...ch.CHIPS.map(r => [r, r[7]]), ...ch.SYS.map(r => [r, r[6]])].forEach(([r, p]) => {
    if (!from(r.at(-1))) bad.push(`chips: ${r[0]} has no source`);
    p.split(' ').filter(Boolean).forEach(q => { if (!born[q]) bad.push(`chips: ${r[0]} grew out of "${q}", which is not here`); else if (born[q] > +r[2]) bad.push(`chips: ${r[0]} (${r[2]}) grew out of ${q}, which came later (${born[q]})`); });
  });
  ch.RUNS.forEach(r => { if (!sysId.has(r[0]) || !chipId.has(r[1]) || !ch.HOW[r[2]] || !from(r.at(-1))) bad.push(`chips: check the RUNS row ${r.slice(0, 3).join('|')}`); });
  ch.FAM.forEach(r => { if (!sysId.has(r[0]) || !ch.LANG[r[1]] || !ch.HOW[r[4]] || !from(r.at(-1))) bad.push(`chips: check the FAM row ${r.slice(0, 5).join('|')}`); });
  const seen = new Set(), last = {};
  ch.VERS.forEach(r => {
    if (r.length != 6 || !sysId.has(r[0]) || !+r[1] || !r[2] || !r[4] || !from(r[5]) || r[3].split(' ').filter(Boolean).some(c => !ch.CAN[c])) return bad.push(`chips: check the VERS row ${r.slice(0, 4).join('|')}`);
    if (+r[1] < born[r[0]]) bad.push(`chips: ${r[0]} ${r[2]} (${r[1]}) is older than the system (${born[r[0]]})`);
    if (+r[1] < (last[r[0]] || 0)) bad.push(`chips: ${r[0]} ${r[2]} is out of order in VERS`);
    last[r[0]] = +r[1];
  });
  ch.SYS.forEach(r => last[r[0]] || bad.push(`chips: ${r[0]} has no releases in VERS`));
  ch.AREA.forEach(r => { if (r.length != 4 || !chipId.has(r[0]) || !(+r[1] > 0) || !from(r[3]) || seen.has(r[0])) bad.push(`chips: check the AREA row ${r.slice(0, 2).join('|')}`); seen.add(r[0]); });
  ch.SPEED.forEach(r => { const k = r[0] + ' ' + r[1]; if (r.length != 5 || !chipId.has(r[0]) || !ch.PACE[r[1]] || !(+r[2] > 0) || !from(r[4]) || seen.has(k)) bad.push(`chips: check the SPEED row ${r.slice(0, 3).join('|')}`); seen.add(k); });
  const mi = load(['minds/data.js'], '{M:READ(MODELS),P:READ(PRICE),TAPE,MAKES,SRC}'), when = {}, src = s => mi.SRC[(s || '').split(':')[0]];
  let prev = '';
  mi.M.forEach(r => {
    const [id, , d, off, tape, , makes, parents, sums, sure, score] = r;
    if (r.length != 14) bad.push(`minds: ${id} has ${r.length} columns, not 14`);
    if (!/^\d{4}(-\d\d){0,2}$/.test(d) || off && !/^\d{4}(-\d\d){0,2}$/.test(off)) bad.push(`minds: ${id} has a date that is not 2026, 2026-12 or 2026-12-31`);
    if (d.slice(0, 4) < prev.slice(0, 4)) bad.push(`minds: ${id} is out of date order`);
    prev = d;
    if (!mi.TAPE[tape]) bad.push(`minds: ${id} is on a tape that does not exist, "${tape}"`);
    if (makes.split(' ').some(k => !mi.MAKES[k])) bad.push(`minds: ${id} makes something that is not in MAKES`);
    if (sums && (isNaN(sums) || !'clsu'.includes(sure || '?')) || score && isNaN(score)) bad.push(`minds: check the figures of ${id}`);
    if (!src(r.at(-1))) bad.push(`minds: ${id} has no source`);
    parents.split(' ').filter(Boolean).forEach(q => { if (!when[q]) bad.push(`minds: ${id} grew out of "${q}", which is not above it`); });
    when[id] = d;
  });
  mi.P.forEach(r => { if (!when[r[0]] || r.length != 6 || !(+r[1] > 0) || !src(r[5])) bad.push(`minds: check the PRICE row ${r[0]}`); });
  const en = load(['energy/data.js'], '{W:READ(WAYS),T:READ(TURNS),H:READ(THINGS),L:READ(LANDS),R:READ(RIVER),F:READ(FLOW),STREAM,GROUP,PART,YEARS,EACH,SRC}'), esrc = s => s == 'c:' || en.SRC[(s || '').split(':')[0]], way = new Set(en.W.map(r => r[0])), art = read('energy/draw.js');
  en.W.forEach(r => {
    if (r.length != 12 || !en.GROUP[r[2]] || r[5] && !en.STREAM[r[5]] || !esrc(r[11]) || [r[3], r[6], r[7]].some(v => v && isNaN(v))) bad.push(`energy: check the WAYS row ${r[0]}`);
    if (r[8] && !way.has(r[8])) bad.push(`energy: ${r[0]} grew out of "${r[8]}", which does not exist`);
    if (!art.includes(`\n${r[0]}(){`)) bad.push(`energy: ${r[0]} has no drawing in draw.js`);
  });
  en.T.forEach((r, i) => { if (r.length != 7 || !/^\d{4}(-\d\d){0,2}$/.test(r[2]) || !en.STREAM[r[3]] || r[4] && !way.has(r[4]) || !esrc(r[6])) bad.push(`energy: check the TURNS row ${r[0]}`); if (i && r[2].slice(0, 4) < en.T[i - 1][2].slice(0, 4)) bad.push(`energy: ${r[0]} is out of date order`); });
  en.H.forEach((r, i) => { if (r.length != 5 || !(+r[2] > 0) || !esrc(r[4]) || i && +r[2] < +en.H[i - 1][2]) bad.push(`energy: check the THINGS row ${r[0]}, smallest first`); });
  en.R.forEach((r, i) => { const v = r[0].split(' '); if (v.length != 11 || v.some(isNaN) || i && +v[0] <= +en.R[i - 1][0].split(' ')[0]) bad.push(`energy: check the RIVER row ${v[0]}`); });
  en.L.forEach(r => { if (r.length != 5 || !en.PART[r[2]] || [r[3], r[4]].some(c => c.split(' ').length != en.YEARS.length)) bad.push(`energy: check the LANDS row ${r[0]}`); });
  if (en.EACH.length != en.YEARS.length || en.F.some(r => r.length != 7)) bad.push('energy: check EACH and FLOW');
  const hub = read('hub.js'), nav = read('shared/nav.js'), exp = fs.readFileSync(path.join(__dirname, 'export.js'), 'utf8'), apps = fs.readFileSync(path.join(__dirname, '../.github/workflows/apps.yml'), 'utf8');
  for (const t of JSON.parse(read('data/topics.json'))) {
    const has = (name, src) => { const i = src.search(new RegExp(`const [^;\\n]*\\b${name}=|\\b${name}=\\{`)); return i >= 0 && new RegExp(`[{,\\n\\s]${t.id}[:(]`).test(src.slice(i)); };
    for (const n of ['LOOK', 'ART', 'PICK', 'NOT']) if (!has(n, hub)) bad.push(`${t.id}: missing from ${n} in hub.js`);
    if (!has('NM', nav)) bad.push(`${t.id}: missing from NM in shared/nav.js`);
    if (!exp.includes(`'${t.id}:`)) bad.push(`${t.id}: missing from PF in tools/export.js`);
    if (!apps.includes(`${t.id}/index.html`)) bad.push(`${t.id}: missing from the APK check in .github/workflows/apps.yml`);
    if (!/window\.topicGo\s*=/.test(fs.readdirSync(path.join(root, t.id)).filter(f => /\.(js|html)$/.test(f)).map(f => read(t.id + '/' + f)).join('\n'))) bad.push(`${t.id}: does not define window.topicGo`);
  }
  look.forEach(l => console.log('look: ' + l));
  if (bad.length) { console.error(bad.join('\n') + `\n${bad.length} to fix.`); process.exit(1); }
  console.log('Nothing missing.');
} else {
  const head = t => console.log(`\n## ${t}`);
  console.log(`# Worth looking up again, ${now.toISOString().slice(0, 10)}\nThis lists what the atlas says now. It does not know what has changed.`);
  head('Reigning now (crowns/dynasties.js, last ruler of each living family)');
  rows(load(['crowns/dynasties.js'], 'DYN')).filter(r => /-n$/.test(r[2])).forEach(r => console.log(`- ${r[1]} [${r[0]}]: ${(r[5] || '').split(';').at(-1)}`));
  const alive = people().filter(p => !p.died);
  head('Living people (crowns/kin.js)');
  alive.sort((a, b) => a.born - b.born).forEach(p => console.log(`- ${p.name} [${p.id}], born ${p.born}, ${YEAR - p.born - 1} or ${YEAR - p.born}${p.reign ? ', ' + p.reign : ''}`));
  console.log(`Anyone born in ${YEAR - 18} or earlier may be 18 now. Look for children of the people above who are not listed.`);
  const { MIS, PLANS } = load(['space/data.js'], '{MIS,PLANS}');
  head('Missions with no end date (space/data.js)');
  rows(MIS).filter(r => !r[3]).forEach(r => console.log(`- ${r[1]} [${r[0]}], ${r[2]}, to ${r[5]}: ${r[7]}`));
  head('Plans (PLANS in space/data.js)');
  PLANS.forEach(p => console.log(`- ${p[0]}, ${p[1]}: ${p[2]}${parseInt(p[1]) <= YEAR ? '  <- due' : ''}`));
  head('Newest entry in each film series');
  films().forEach(s => { const m = Math.max(...s.items.map(i => i.rel)); console.log(`- ${s.title} [${s.id}]: ${s.items.filter(i => i.rel >= Math.min(m, YEAR)).map(i => `${i.title} (${i.rel}${i.rel > YEAR ? ', not out yet' : ''})`).join(', ')}`); });
  head('Newest inventions and music styles');
  console.log('- ' + rows(load(['inventions/data.js'], 'INV')).filter(r => +r[2] >= 2010).map(r => `${r[1]} (${r[2]})`).join(', '));
  console.log('- ' + rows(load(['music/data.js'], 'GEN')).filter(r => +r[2] >= 2005).map(r => `${r[1]} (${r[2]})`).join(', '));
  head('Chips and systems: newest of each kind, and pairs still said to run (chips/data.js)');
  const ch = load(['chips/data.js'], '{CHIPS:READ(CHIPS),SYS:READ(SYS),RUNS:READ(RUNS),FAM:READ(FAM),VERS:READ(VERS),AREA:READ(AREA),SPEED:READ(SPEED),KIND}');
  Object.keys(ch.KIND).filter(k => k != 'sys').forEach(k => console.log(`- ${ch.KIND[k][0]}: ` + ch.CHIPS.filter(r => r[3] == k).slice(-3).map(r => `${r[1]} (${r[2]})`).join(', ')));
  console.log('- Newest release listed: ' + ch.SYS.map(s => { const v = ch.VERS.filter(r => r[0] == s[0]).at(-1); return [+v[1], `${s[1]} ${v[2]} (${v[1]})`]; }).filter(v => v[0] > 2016).map(v => v[1]).join(', '));
  const have = t => new Set(t.map(r => r[0])), dead = ch.CHIPS.filter(r => r[3] != 'quantum' && +r[2] > 1970);
  console.log('- No size in square millimetres: ' + dead.filter(r => !have(ch.AREA).has(r[0])).map(r => r[1]).join(', '));
  console.log('- No speed: ' + dead.filter(r => !have(ch.SPEED).has(r[0])).map(r => r[1]).join(', '));
  console.log('- Operating system: ' + ch.SYS.slice(-3).map(r => `${r[1]} (${r[2]})`).join(', '));
  ch.SYS.forEach(s => { const e = ch.RUNS.filter(r => r[0] == s[0] && ['made', 'port'].includes(r[2]) && !r[4]).map(r => r[1]), f = ch.FAM.filter(r => r[0] == s[0] && ['fam', 'port'].includes(r[4]) && !r[6]).map(r => `${r[1]} ${r[2]}-${r[3]}`); if (e.length + f.length) console.log(`- ${s[1]} [${s[0]}] still runs on: ${[...e, ...f].join(', ')}`); });
  const mi = load(['minds/data.js'], '{M:READ(MODELS),P:READ(PRICE),TAPE,CHECKED}');
  head(`Thinking machines: newest on each tape, and prices read on ${mi.CHECKED} (minds/data.js)`);
  Object.keys(mi.TAPE).forEach(t => console.log(`- ${mi.TAPE[t]}: ` + mi.M.filter(r => r[4] == t).slice(-2).map(r => `${r[1]} (${r[2]})`).join(', ')));
  console.log('- Prices: ' + mi.P.map(r => `${mi.M.find(m => m[0] == r[0])[1]}, ${r[3]}`).join('; '));
  const en = load(['energy/data.js'], '{T:READ(TURNS),R:READ(RIVER),FROM,YEARS}');
  head('Energy: the figures come out once a year (energy/data.js)');
  console.log(`- The river ends in ${en.R.at(-1)[0].split(' ')[0]}, countries in ${en.YEARS.at(-1)}, uses in 2022. Newest turning points: ` + en.T.slice(-3).map(r => `${r[1]} (${r[2]})`).join(', '));
  Object.values(en.FROM).forEach(f => console.log(`- ${f[0]}`));
  head('London since 2000, and still there');
  console.log('- ' + rows(load(['london/data.js'], 'SITES')).filter(r => +r[3] >= 2000 && !r[4]).map(r => `${r[1]} (${r[3]})`).join(', '));
  if (YEAR > 2026) {
    head('“Today” is still written as 2026 or 2027 here');
    engines().forEach(f => read(f).split('\n').forEach((l, i) => { for (const m of l.matchAll(/202[67]/g)) console.log(`- site/${f}:${i + 1}  …${l.slice(Math.max(0, m.index - 30), m.index + 20)}…`); }));
  }
}
