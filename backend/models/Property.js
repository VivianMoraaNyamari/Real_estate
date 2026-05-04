const db = require('../config/db');

const Property = {
  create: (data) =>
    db.run('INSERT INTO properties (title, description, price, location, type, listing_type, owner_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [data.title, data.description, data.price, data.location, data.type, data.listing_type || 'own', data.owner_id]),

  getAll: () => db.all('SELECT * FROM properties'),

  getByListingType: (listing_type) => db.all('SELECT * FROM properties WHERE listing_type = ?', [listing_type]),

  getById: (id) => db.get('SELECT * FROM properties WHERE id = ?', [id]),

  update: (id, data) =>
    db.run('UPDATE properties SET title=?, description=?, price=?, location=?, type=?, listing_type=?, status=? WHERE id=?',
      [data.title, data.description, data.price, data.location, data.type, data.listing_type, data.status, id]),

  delete: (id) => db.run('DELETE FROM properties WHERE id = ?', [id]),
};

module.exports = Property;
