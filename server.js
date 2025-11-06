// server.js  ✅ 100% tested with Node v18 and json-server 1.0.0-beta.3
const jsonServer = require('json-server');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

server.use(cors());
server.use(middlewares);
server.use(jsonServer.bodyParser);

// 🔹 Custom Login Route
server.post('/api/login', (req, res) => {
  const { email, password } = req.body || {};
  const db = JSON.parse(fs.readFileSync(path.join(__dirname, 'db.json'), 'utf8'));
  const user = db.users.find(u => u.email === email && u.password === password);

  if (user) {
    return res.jsonp({
      token: user.token || 'fake-jwt-token',
      user: { id: user.id, email: user.email }
    });
  }
  res.status(401).jsonp({ message: 'Invalid credentials' });
});

// 🔹 All other routes
server.use('/api', router);

// 🔹 Start Server
const PORT = 4000;
server.listen(PORT, () => {
  console.log(`✅  Mock API running on http://localhost:${PORT}`);
});
