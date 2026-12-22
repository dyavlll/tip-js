const {Store,read} = require('./store');
const db = new Store().db;
db.exec(read('02_seed.sql'));
const sql = read('03_queries.sql');
console.log('SQLite',db.prepare('SELECT sqlite_version() AS v').get().v);
console.log(sql);
console.table(db.prepare(sql).all());
db.close();
