const db = require('../config/db');

const Project = {
  create: (data) =>
    db.run('INSERT INTO projects (title, description, budget, created_by) VALUES (?, ?, ?, ?)',
      [data.title, data.description, data.budget, data.created_by]),

  getAll: () => db.all('SELECT * FROM projects'),

  getByStatus: (status) => db.all('SELECT * FROM projects WHERE status = ?', [status]),

  getById: (id) => db.get('SELECT * FROM projects WHERE id = ?', [id]),

  update: (id, data) =>
    db.run('UPDATE projects SET title=?, description=?, budget=?, status=? WHERE id=?',
      [data.title, data.description, data.budget, data.status, id]),

  delete: (id) => db.run('DELETE FROM projects WHERE id = ?', [id]),
};

module.exports = Project;
