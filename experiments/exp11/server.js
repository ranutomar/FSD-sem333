// Experiment 11: Dockerized Node.js + MongoDB app
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;
const uri = process.env.MONGODB_URI;

app.use(express.json());

if (!uri) {
  console.error('Error: MONGODB_URI is not set in environment or .env');
  process.exit(1);
}

mongoose.connect(uri)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.error('MongoDB Connection Error:', err.message));

app.get('/', (req, res) => {
  res.json({ message: 'Node.js + MongoDB Docker app is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
