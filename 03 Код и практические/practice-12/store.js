const { DatabaseSync } = require('node:sqlite');
const { readFileSync } = require('node:fs');
const { buildList } = require('./query-builders');
function read(name) { return readFileSync(__dirname+'/'+name,'utf8'); }
class Store {
  constructor(file = ':memory:') {
    this.db = new DatabaseSync(file);
    if (!this.db.prepare("SELECT 1 FROM sqlite_master WHERE name='tasks'").get())
      this.db.exec(read('01_schema.sql'));
  }
  save(title) {
    const sql = 'INSERT INTO tasks(title) VALUES (?) RETURNING *';
    return this.db.prepare(sql).get(title);
  }
  update(id, completed) {
    const sql = 'UPDATE tasks SET completed = ? WHERE id = ? RETURNING *';
    return this.db.prepare(sql).get(Number(completed), id);
  }
  list(filters) {
    const {sql,params} = buildList(filters);
    return this.db.prepare(sql).all(...params);
  }
  remove(id) { return this.db.prepare('DELETE FROM tasks WHERE id=?').run(id).changes; }
}
module.exports = {Store,read};
