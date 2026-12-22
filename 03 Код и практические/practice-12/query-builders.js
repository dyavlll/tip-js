function buildList(filters = {}) {
  const conditions = [], params = [];
  if (typeof filters.completed === 'boolean') {
    conditions.push('completed = ?');
    params.push(Number(filters.completed));
  }
  if (filters.priority !== undefined) {
    conditions.push('priority = ?');
    params.push(filters.priority);
  }
  let sql = 'SELECT * FROM tasks';
  if (conditions.length) sql += ' WHERE ' + conditions.join(' AND ');
  return { sql: sql + ' ORDER BY created_at, id', params };
}
module.exports = { buildList };
