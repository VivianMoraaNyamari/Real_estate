const db = require('../config/db');

const User = {
  create: (name, email, hashedPassword, role = 'user') =>
    db.run('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [name, email, hashedPassword, role]),

  findByEmail: (email) =>
    db.get('SELECT * FROM users WHERE email = ?', [email]),

  findById: (id) =>
    db.get('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [id]),

  getAll: () =>
    db.all('SELECT id, name, email, role, created_at FROM users'),
};

module.exports = User;
