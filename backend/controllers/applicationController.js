const Application = require('../models/Application');

exports.getAll = (req, res) => res.json(Application.getAll());

exports.getMyApplications = (req, res) => res.json(Application.getByUser(req.user.id));

exports.create = (req, res) => {
  const { property_id, message } = req.body;
  const result = Application.create(req.user.id, property_id, message);
  res.status(201).json({ id: result.lastInsertRowid });
};

exports.updateStatus = (req, res) => {
  Application.updateStatus(req.params.id, req.body.status);
  res.json({ message: 'Status updated' });
};

exports.delete = (req, res) => {
  Application.delete(req.params.id);
  res.json({ message: 'Deleted' });
};
