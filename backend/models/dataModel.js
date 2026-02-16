const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../data/db.json');

const readData = () => {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
};

const writeData = (data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
};

const getAll = (collection) => {
  const data = readData();
  return data[collection] || [];
};

const getById = (collection, id) => {
  const items = getAll(collection);
  return items.find(item => item.id === parseInt(id));
};

const create = (collection, newItem) => {
  const data = readData();
  if (!data[collection]) data[collection] = [];
  
  const id = data[collection].length > 0 ? Math.max(...data[collection].map(i => i.id)) + 1 : 1;
  const itemWithId = { ...newItem, id };
  
  data[collection].push(itemWithId);
  writeData(data);
  return itemWithId;
};

const update = (collection, id, updatedFields) => {
  const data = readData();
  const index = data[collection].findIndex(item => item.id === parseInt(id));
  
  if (index !== -1) {
    data[collection][index] = { ...data[collection][index], ...updatedFields };
    writeData(data);
    return data[collection][index];
  }
  return null;
};

const remove = (collection, id) => {
  const data = readData();
  const initialLength = data[collection].length;
  data[collection] = data[collection].filter(item => item.id !== parseInt(id));
  
  if (data[collection].length !== initialLength) {
    writeData(data);
    return true;
  }
  return false;
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
