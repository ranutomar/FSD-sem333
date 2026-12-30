// Experiment 6: Express.js server serving HTML files using fs module
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3006;

function sendHtmlFile(res, fileName) {
  const filePath = path.join(__dirname, 'views', fileName);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error loading page');
    }
    res.type('html').send(data);
  });
}

app.get('/', (req, res) => sendHtmlFile(res, 'home.html'));
app.get('/about', (req, res) => sendHtmlFile(res, 'about.html'));
app.get('/contact', (req, res) => sendHtmlFile(res, 'contact.html'));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
