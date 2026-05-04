const db = require('../config/db');

const Application = {
  create: (user_id, property_id, message) =>
    db.run('INSERT INTO applications (user_id, property_id, message) VALUES (?, ?, ?)', [user_id, property_id, message]),

  getAll: () => db.all('SELECT * FROM applications'),

  getByUser: (user_id) => db.all('SELECT * FROM applications WHERE user_id = ?', [user_id]),

  getById: (id) => db.get('SELECT * FROM applications WHERE id = ?', [id]),

  updateStatus: (id, status) =>
    db.run('UPDATE applications SET status = ? WHERE id = ?', [status, id]),

  delete: (id) => db.run('DELETE FROM applications WHERE id = ?', [id]),
};

module.exports = Application;
