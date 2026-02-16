const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const genericController = require('./controllers/genericController');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Collections
const collections = ['workshops', 'stories', 'competitions', 'leaderboard', 'registrations'];

// Register routes for each collection
collections.forEach(collection => {
  app.get(`/api/${collection}`, genericController.getItems(collection));
  app.get(`/api/${collection}/:id`, genericController.getItemById(collection));
  app.post(`/api/${collection}`, genericController.createItem(collection));
  app.put(`/api/${collection}/:id`, genericController.updateItem(collection));
  app.delete(`/api/${collection}/:id`, genericController.deleteItem(collection));
});

// Root route
app.get('/api', (req, res) => {
  res.json({ 
    message: 'Welcome to the Scout Website API',
    endpoints: collections.map(c => `/api/${c}`)
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
