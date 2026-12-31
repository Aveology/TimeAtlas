#!/usr/bin/env node
/* Tests the API: node tools/test-api.js runs its code here, and node tools/test-api.js http://localhost:8789 asks a running container. */
const fs = require('fs'), path = require('path'), assert = require('assert/strict');
const dir = path.join(__dirname, '../api'), base = process.argv[2], json = f => JSON.parse(fs.readFileSync(dir + '/' + f, 'utf8')), data = json('atlas.json'), index = json('index.json');
const get = async (url, method = 'GET') => {
  if (base) { const r = await fetch(base + url, { method }), t = await r.text(); return { code: r.status, body: t ? JSON.parse(t) : null, headers: r.headers }; }
  globalThis.atlas = data; globalThis.index = index;
  const api = (await import('data:text/javascript,' + encodeURIComponent(fs.readFileSync(dir + '/api.js', 'utf8')))).default, u = new URL('http://x' + url), args = {};
  for (const k of new Set(u.searchParams.keys())) { const v = u.searchParams.getAll(k); args[k] = v.length > 1 ? v : v[0]; }
  const a = api.answer(method, decodeURIComponent(u.pathname), args); return { code: a.code, body: JSON.parse(JSON.stringify(a.body)) };
};
const tests = {
  'the front page counts everything': async () => { for (const u of ['/api', '/api/', '/api/v1']) { const r = await get(u); assert.equal(r.code, 200); assert.equal(r.body.things, data.things.length); assert.equal(r.body.links, data.links.length); } },
  'topics': async () => assert.deepEqual((await get('/api/v1/topics')).body.items.map(t => t.id), data.topics.map(t => t.id)),
  'filters by topic and kind, in pages': async () => {
    const want = data.things.filter(t => t.topic == 'space' && t.kind == 'crewed mission').map(t => t.id), got = [];
    for (let o = 0; o < want.length; o += 7) { const r = await get(`/api/v1/things?topic=space&kind=crewed%20mission&limit=7&offset=${o}`); assert.equal(r.body.total, want.length); got.push(...r.body.items.map(t => t.id)); }
    assert.deepEqual(got, want);
  },
  'search ignores accents and case': async () => { for (const q of ['TYR', 'týr', 'Ty\u0301r']) assert.ok(((await get('/api/v1/things?topic=myths&q=' + encodeURIComponent(q))).body.items || []).some(t => t.id == 'myths:tyr'), q); },
  'years, BC too': async () => {
    const a = (await get('/api/v1/things?from=-3000&to=-2000&limit=500')).body; assert.ok(a.total > 0 && a.items.every(t => t.start >= -3000 && t.start <= -2000));
    const b = (await get('/api/v1/things?topic=crowns&year=1850&limit=500')).body; assert.ok(b.items.some(t => t.id == 'crowns:p.victoria') && b.items.every(t => t.start <= 1850 && (t.end == null || t.end >= 1850)));
  },
  'one thing and its links': async () => { const r = (await get('/api/v1/things/crowns:p.victoria')).body; assert.equal(r.thing.id, 'crowns:p.victoria'); assert.equal(r.links.length, index.near['crowns:p.victoria'].length); assert.ok(r.links.every(l => l.thing.name)); },
  'an id with a slash, plain and escaped': async () => { for (const u of ['films:jurassic/jp1', 'films%3Ajurassic%2Fjp1']) assert.equal((await get('/api/v1/things/' + u)).body.thing.id, 'films:jurassic/jp1'); },
  'links of one thing': async () => assert.equal((await get('/api/v1/links?thing=life:trex')).body.total, index.near['life:trex'].length),
  'a path joins up': async () => {
    const r = (await get('/api/v1/path?from=life:trex&to=crowns:p.victoria')).body; assert.ok(r.found && r.length > 1); assert.equal(r.things.length, r.length + 1); assert.equal(r.things[0].id, 'life:trex'); assert.equal(r.things.at(-1).id, 'crowns:p.victoria');
    r.links.forEach((l, i) => assert.deepEqual([l.from, l.to].sort(), [r.things[i].id, r.things[i + 1].id].sort()));
    assert.equal((await get('/api/v1/path?from=life:trex&to=life:trex')).body.length, 0);
  },
  'mistakes are explained': async () => {
    for (const [u, c] of [['/api/v1/things/nobody', 404], ['/api/v1/things/__proto__', 404], ['/api/v1/nowhere', 404], ['/api/v1/things?limit=0', 400], ['/api/v1/things?limit=501', 400], ['/api/v1/things?year=soon', 400], ['/api/v1/things?colour=red', 400], ['/api/v1/things?q=a&q=b', 400], ['/api/v1/path?from=life:trex', 400], ['/api/v1/path?from=life:trex&to=constructor', 404]]) { const r = await get(u); assert.equal(r.code, c, u); assert.ok(r.body.error, u); }
  },
  'nothing can be written': async () => { for (const m of ['POST', 'PUT', 'DELETE']) assert.equal((await get('/api/v1/things', m)).code, 405, m); },
  'the description names real addresses': async () => { const d = JSON.parse(fs.readFileSync(dir + '/openapi.json', 'utf8')); for (const p of Object.keys(d.paths)) if (!/\{|json$|path$/.test(p)) assert.equal((await get('/api/v1' + (p == '/' ? '' : p))).code, 200, p); },
};
if (base) Object.assign(tests, {
  'whole files': async () => { assert.equal((await get('/api/v1/atlas.json')).body.things.length, data.things.length); assert.equal((await get('/api/v1/openapi.json')).body.openapi, '3.1.0'); },
  'headers for other pages and programs': async () => { for (const u of ['/api/v1', '/api/v1/nowhere', '/api/v1/atlas.json']) { const h = (await get(u)).headers; assert.match(h.get('content-type'), /^application\/json/); assert.equal(h.get('access-control-allow-origin'), '*'); assert.equal(h.get('x-content-type-options'), 'nosniff'); } },
  'HEAD has no body': async () => { const r = await get('/api/v1/topics', 'HEAD'); assert.equal(r.code, 200); assert.equal(r.body, null); },
  'the site is still there': async () => { const r = await fetch(base + '/'); assert.equal(r.status, 200); assert.match(await r.text(), /Time Atlas/); },
});
(async () => { let bad = 0; for (const [n, f] of Object.entries(tests)) try { await f(); console.log('ok    ' + n); } catch (e) { bad++; console.error('FAIL  ' + n + '\n      ' + e.message.split('\n').slice(0, 4).join(' ')); } console.log(`${Object.keys(tests).length - bad} of ${Object.keys(tests).length} passed`); process.exit(bad ? 1 : 0); })();
