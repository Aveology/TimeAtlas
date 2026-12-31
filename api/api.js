/* The read-only API, run by nginx's own scripting module (njs) inside the Docker image. See docs/API.md.
   `atlas` and `index` are atlas.json and index.json, written by tools/export.js, loaded once when nginx starts and never changed. njs is not a browser: keep to plain functions and loops,
   with no Map, Set, normalize, destructuring or spread. Test with: node tools/test-api.js */
const V = '/api/v1', MAX = 500;
const has = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
const fail = function (code, message) { return { code: code, body: { error: message, help: '/api/v1' } }; };
const ok = function (body) { return { code: 200, body: body }; };
const thing = function (id) { return has(index.at, id) ? atlas.things[index.at[id]] : null; };
const near = function (id) { return has(index.near, id) ? index.near[id] : []; };
const brief = function (t) { return { id: t.id, name: t.name, kind: t.kind, topic: t.topic, start: t.start }; };

/* one value for each name; a name given twice, or one we do not know, is a mistake worth reporting */
function read(args, allowed) {
  const out = {};
  for (const k in args) {
    if (allowed.indexOf(k) < 0) return { error: 'Unknown filter "' + k + '". Use: ' + (allowed.join(', ') || 'none') + '.' };
    if (typeof args[k] != 'string') return { error: 'Give "' + k + '" once.' };
    if (args[k].length > 200) return { error: '"' + k + '" is too long.' };
    if (args[k] !== '') out[k] = args[k];
  }
  const whole = ['from', 'to', 'year', 'limit', 'offset'];
  for (let i = 0; i < whole.length; i++) {
    const k = whole[i];
    if (allowed.indexOf('limit') < 0 || out[k] === undefined) continue;
    if (!/^-?\d{1,11}$/.test(out[k])) return { error: '"' + k + '" must be a whole number. Years BC are negative.' };
    out[k] = Number(out[k]);
  }
  if (out.limit !== undefined && (out.limit < 1 || out.limit > MAX)) return { error: '"limit" must be from 1 to ' + MAX + '.' };
  if (out.offset !== undefined && out.offset < 0) return { error: '"offset" cannot be negative.' };
  return { a: out };
}

/* the same folding of accents and case that the exporter used for index.text */
const plain = function (s) { return s.replace(/[\u0300-\u036f]/g, '').replace(/[^\u0000-\u007f]/g, function (c) { return has(index.fold, c) ? index.fold[c] : c; }).toLowerCase(); };
const same = function (want, got) { return want === undefined || String(want).toLowerCase() === String(got || '').toLowerCase(); };

function page(all, a, keep) {
  const limit = a.limit || 50, offset = a.offset || 0, items = [];
  let total = 0;
  for (let i = 0; i < all.length; i++) {
    if (!keep(all[i], i)) continue;
    if (total >= offset && items.length < limit) items.push(all[i]);
    total++;
  }
  return ok({ total: total, limit: limit, offset: offset, items: items });
}

function things(args) {
  const r = read(args, ['topic', 'kind', 'group', 'status', 'q', 'from', 'to', 'year', 'limit', 'offset']);
  if (r.error) return fail(400, r.error);
  const a = r.a, q = a.q === undefined ? null : plain(a.q);
  return page(atlas.things, a, function (t, i) {
    if (!same(a.topic, t.topic) || !same(a.kind, t.kind) || !same(a.group, t.group) || !same(a.status, t.status)) return false;
    if ((a.from !== undefined || a.to !== undefined || a.year !== undefined) && t.start === undefined) return false;
    if (a.from !== undefined && t.start < a.from) return false;
    if (a.to !== undefined && t.start > a.to) return false;
    if (a.year !== undefined && (t.start > a.year || t.end !== undefined && t.end < a.year)) return false;
    return q === null || index.text[i].indexOf(q) >= 0;
  });
}

function one(id, args) {
  const r = read(args, []);
  if (r.error) return fail(400, r.error);
  const t = thing(id);
  if (!t) return fail(404, 'Nothing here is called "' + id.slice(0, 100) + '". Find ids with ' + V + '/things?q=NAME.');
  const l = near(id), links = [];
  for (let i = 0; i < l.length; i++) {
    const k = atlas.links[l[i]], out = k.from === id;
    links.push({ direction: out ? 'out' : 'in', kind: k.kind, thing: brief(thing(out ? k.to : k.from)), year: k.year, note: k.note, status: k.status, source: k.source });
  }
  return ok({ thing: t, links: links });
}

function links(args) {
  const r = read(args, ['topic', 'kind', 'thing', 'status', 'limit', 'offset']);
  if (r.error) return fail(400, r.error);
  const a = r.a;
  if (a.thing !== undefined && !thing(a.thing)) return fail(404, 'Nothing here is called "' + a.thing + '".');
  return page(atlas.links, a, function (l) {
    if (a.thing !== undefined && l.from !== a.thing && l.to !== a.thing) return false;
    if (a.topic !== undefined && l.from.split(':')[0] !== a.topic && l.to.split(':')[0] !== a.topic) return false;
    return same(a.kind, l.kind) && same(a.status, l.status);
  });
}

/* the fewest links between two things, whichever way each link points */
function route(args) {
  const r = read(args, ['from', 'to']);
  if (r.error) return fail(400, r.error);
  const a = r.a.from, b = r.a.to;
  if (!a || !b) return fail(400, 'Give both ends: ' + V + '/path?from=life:trex&to=crowns:p.victoria');
  if (!thing(a) || !thing(b)) return fail(404, 'Nothing here is called "' + (thing(a) ? b : a) + '".');
  const came = {}, queue = [a];
  came[a] = -1;
  for (let i = 0; i < queue.length && !has(came, b); i++) {
    const l = near(queue[i]);
    for (let j = 0; j < l.length; j++) {
      const k = atlas.links[l[j]], n = k.from === queue[i] ? k.to : k.from;
      if (!has(came, n)) { came[n] = l[j]; queue.push(n); }
    }
  }
  if (!has(came, b)) return ok({ from: a, to: b, found: false, length: null, things: [], links: [] });
  const T = [brief(thing(b))], K = [];
  for (let c = b; c !== a;) { const k = atlas.links[came[c]]; K.unshift(k); c = k.from === c ? k.to : k.from; T.unshift(brief(thing(c))); }
  return ok({ from: a, to: b, found: true, length: K.length, things: T, links: K });
}

function answer(method, uri, args) {
  if (method !== 'GET' && method !== 'HEAD') return fail(405, 'This API is read-only. Use GET.');
  const p = uri.replace(/\/+$/, '');
  if (p === '/api' || p === V) return ok({
    name: 'Time Atlas', version: 1, things: atlas.things.length, links: atlas.links.length,
    note: 'A small, hand-picked collection. Nobody has reviewed the entries marked draft. Those with a source were written from it, and the rest from general knowledge. Credits and licences: SOURCES.md in the repository.',
    endpoints: [V + '/topics', V + '/things', V + '/things/{id}', V + '/links', V + '/path?from={id}&to={id}', V + '/atlas.json', V + '/openapi.json']
  });
  if (p === V + '/topics') return ok({ total: atlas.topics.length, items: atlas.topics });
  if (p === V + '/things') return things(args);
  if (p.indexOf(V + '/things/') === 0) return one(p.slice(V.length + 8), args);
  if (p === V + '/links') return links(args);
  if (p === V + '/path') return route(args);
  return fail(404, 'There is no such address.');
}

function handle(r) {
  let a;
  try { a = answer(r.method, r.uri, r.args); } catch (e) { r.error('api: ' + e); a = fail(500, 'Something went wrong here.'); }
  r.headersOut['Content-Type'] = 'application/json; charset=utf-8';
  if (a.code === 405) r.headersOut['Allow'] = 'GET, HEAD';
  r.return(a.code, JSON.stringify(a.body) + '\n');
}

export default { handle: handle, answer: answer };
