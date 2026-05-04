const Property = require('../models/Property');

exports.getAll = (req, res) => res.json(Property.getAll());

exports.getById = (req, res) => {
  const property = Property.getById(req.params.id);
  if (!property) return res.status(404).json({ error: 'Not found' });
  res.json(property);
};

exports.create = (req, res) => {
  const result = Property.create({ ...req.body, owner_id: req.user.id });
  res.status(201).json({ id: result.lastInsertRowid });
};

exports.update = (req, res) => {
  Property.update(req.params.id, req.body);
  res.json({ message: 'Updated' });
};

exports.delete = (req, res) => {
  Property.delete(req.params.id);
  res.json({ message: 'Deleted' });
};
