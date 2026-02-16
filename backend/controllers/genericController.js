const dataModel = require('../models/dataModel');

const getItems = (collection) => (req, res) => {
  try {
    const items = dataModel.getAll(collection);
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getItemById = (collection) => (req, res) => {
  try {
    const item = dataModel.getById(collection, req.params.id);
    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createItem = (collection) => (req, res) => {
  try {
    const newItem = dataModel.create(collection, req.body);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateItem = (collection) => (req, res) => {
  try {
    const updated = dataModel.update(collection, req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteItem = (collection) => (req, res) => {
  try {
    const deleted = dataModel.remove(collection, req.params.id);
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem
};
