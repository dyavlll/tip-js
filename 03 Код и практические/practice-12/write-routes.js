const jsonBody = require('./json-body');
async function writeRoutes(req, store, send) {
  const match = req.url.match(/^\/api\/tasks\/(\d+)$/);
  const id = match && Number(match[1]);
  if (match && req.method === 'DELETE')
    return send(store.remove(id) ? 200 : 404, {id});
  let body;
  try { body = await jsonBody(req); }
  catch { return send(400, {error:'Invalid JSON'}); }
  if (match && req.method === 'PATCH') {
    if (typeof body?.completed !== 'boolean')
      return send(400, {error:'Expected boolean'});
    const task = store.update(id, body.completed);
    return task ? send(200, task) : send(404, {error:'No task'});
  }
  if (req.method === 'POST' && req.url === '/api/tasks') {
    if (typeof body?.title !== 'string' || !body.title.trim())
      return send(400, {error:'Invalid title'});
    return send(201, store.save(body.title));
  }
  send(404, {error:'Unknown route'});
}
module.exports = { writeRoutes };
