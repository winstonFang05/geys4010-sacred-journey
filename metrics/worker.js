const siteOrigin = 'https://winstonfang05.github.io';
const counts = 'views, map_opens';
const getCounts = 'SELECT ' + counts + ' FROM site_traffic WHERE id = 1';
const increment = 'INSERT INTO site_traffic (id, views, map_opens) VALUES (1, ?, ?) '
  + 'ON CONFLICT(id) DO UPDATE SET views = views + excluded.views, map_opens = map_opens + excluded.map_opens '
  + 'RETURNING ' + counts;

const events = new Map([
  ['view', [1, 0]],
  ['map', [0, 1]],
  ['view-map', [1, 1]],
]);

function respond(data, status = 200) {
  return Response.json(data, {status, headers: {
    'Access-Control-Allow-Origin': siteOrigin,
    'Cache-Control': 'no-store',
  }});
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/counts') return respond({}, 404);
    const db = env.TRAFFIC_DB;
    if (request.method === 'GET') {
      return respond(await db.prepare(getCounts).first() ?? {views: 0, map_opens: 0});
    }
    if (request.method !== 'POST') return respond({}, 405);
    if (request.headers.get('Origin') !== siteOrigin) return respond({}, 403);

    const deltas = events.get(await request.text());
    if (!deltas) return respond({}, 400);
    const result = await db.prepare(increment).bind(...deltas).first();
    return respond(result);
  },
};
