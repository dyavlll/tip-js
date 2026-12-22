const http = require('node:http');
const { Store, read } = require('./store');
const { writeRoutes } = require('./write-routes');
const store = new Store();
store.db.exec(read('02_seed.sql'));
http.createServer(async (req, res) => {
  function send(code, data) {
    res.writeHead(code, {'Content-Type':'application/json'});
    res.end(JSON.stringify(data));
  }
  if (req.method === 'GET' && req.url === '/api/tasks')
    return send(200, store.list());
  if (['POST','PATCH','DELETE'].includes(req.method))
    return writeRoutes(req, store, send);
  send(404, {error:'Unknown route'});
}).listen(3184,'127.0.0.1',()=>console.log('Listening on 3184'));
