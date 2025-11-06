import { create, router as _router, defaults, bodyParser } from 'json-server';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = create();
const router = _router(path.join(__dirname, 'db.json'));
const middlewares = defaults();

server.use(cors());
server.use(middlewares);
server.use(bodyParser);

// ✅ Custom login route
server.post('/api/login', (req, res) => {
  const { email, password } = req.body || {};
  const db = JSON.parse(fs.readFileSync(path.join(__dirname, 'db.json'), 'utf8'));
  const user = db.users.find(u => u.email === email && u.password === password);

  if (user) {
    return res.json({
      token: user.token || 'fake-jwt-token',
      user: { id: user.id, email: user.email }
    });
  }

  res.status(401).json({ message: 'Invalid credentials' });
});

// ✅ Other routes
server.use('/api', router);

const PORT = 4000;
server.listen(PORT, () => {
  console.log(`✅ Mock API running on http://localhost:${PORT}`);
});
