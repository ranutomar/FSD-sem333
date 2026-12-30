// Experiment 5: Handle GET, POST, PUT, DELETE routes in Node.js
const http = require('http');

const PORT = 3005;
let items = [
  { id: 1, name: 'Notebook' },
  { id: 2, name: 'Pen' }
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/items' && req.method === 'GET') {
    res.writeHead(200);
    return res.end(JSON.stringify(items));
  }

  if (req.url === '/items' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      const data = JSON.parse(body || '{}');
      const newItem = { id: items.length + 1, name: data.name || 'Untitled' };
      items.push(newItem);
      res.writeHead(201);
      res.end(JSON.stringify(newItem));
    });
    return;
  }

  if (req.url.startsWith('/items/') && req.method === 'PUT') {
    const id = Number(req.url.split('/')[2]);
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      const data = JSON.parse(body || '{}');
      const item = items.find(i => i.id === id);
      if (!item) {
        res.writeHead(404);
        return res.end(JSON.stringify({ message: 'Item not found' }));
      }
      item.name = data.name || item.name;
      res.writeHead(200);
      res.end(JSON.stringify(item));
    });
    return;
  }

  if (req.url.startsWith('/items/') && req.method === 'DELETE') {
    const id = Number(req.url.split('/')[2]);
    const index = items.findIndex(i => i.id === id);
    if (index === -1) {
      res.writeHead(404);
      return res.end(JSON.stringify({ message: 'Item not found' }));
    }
    const deleted = items.splice(index, 1)[0];
    res.writeHead(200);
    return res.end(JSON.stringify({ message: 'Deleted', item: deleted }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: 'Route not found' }));
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
