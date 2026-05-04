const Project = require('../models/Project');

exports.getAll = (req, res) => res.json(Project.getAll());

exports.getById = (req, res) => {
  const project = Project.getById(req.params.id);
  if (!project) return res.status(404).json({ error: 'Not found' });
  res.json(project);
};

exports.create = (req, res) => {
  const result = Project.create({ ...req.body, created_by: req.user.id });
  res.status(201).json({ id: result.lastInsertRowid });
};

exports.update = (req, res) => {
  Project.update(req.params.id, req.body);
  res.json({ message: 'Updated' });
};

exports.delete = (req, res) => {
  Project.delete(req.params.id);
  res.json({ message: 'Deleted' });
};
