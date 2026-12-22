const test = require('node:test');
const assert = require('node:assert/strict');
const { Store } = require('./store');
test('save and read a task in isolated SQLite', t => {
  const store = new Store(':memory:');
  t.after(() => store.db.close());
  const task = store.save('Check API');
  const row = store.db.prepare(
    'SELECT * FROM tasks WHERE id = ?'
  ).get(task.id);
  assert.equal(row.title, 'Check API');
  assert.equal(row.completed, 0);
  assert.equal(row.priority, 'normal');
});
