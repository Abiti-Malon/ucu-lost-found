const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
  res.send('UCU Lost & Found Backend is LIVE!');
});
let users = [
  { id: '1', name: 'Admin', email: 'admin@ucu.ac.ug', studentId: 'ADMIN', password: bcrypt.hashSync('admin123', 10), role: 'admin' }
];
let items = [
  { id: '1', title: 'Black Wallet', category: 'Wallet', location: 'Library', description: 'Black leather wallet found near library', status: 'found', date: '2026-12-09' },
  { id: '2', title: 'Student ID', category: 'ID', location: 'Main Hall', description: 'UCU Student ID card', status: 'found', date: '2026-12-09' }
];
let claims = [];

app.post('/api/auth/register', async (req, res) => {
  const { name, email, studentId, password } = req.body;
  if (users.find(u => u.email === email)) return res.status(400).json({ message: 'Email already exists' });
  const hashed = await bcrypt.hash(password, 10);
  const user = { id: String(Date.now()), name, email, studentId, password: hashed, role: 'student' };
  users.push(user);
  res.json({ message: 'Registered' });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ message: 'User not found' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: 'Wrong password' });
  const token = jwt.sign({ id: user.id }, 'secret123');
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, studentId: user.studentId, role: user.role } });
});

app.get('/api/items', (req, res) => res.json(items));

app.post('/api/items', (req, res) => {
  const item = { id: String(Date.now()), ...req.body };
  items.push(item);
  res.json(item);
});

app.get('/api/claims', (req, res) => res.json(claims));

app.post('/api/claims', (req, res) => {
  const claim = { id: String(Date.now()), status: 'pending', ...req.body };
  claims.push(claim);
  res.json(claim);
});

// ===== APPROVE / REJECT =====
app.put('/api/claims/:id', (req, res) => {
  const claim = claims.find(c => String(c.id) === String(req.params.id));
  if (!claim) return res.status(404).json({ message: 'Claim not found' });
  claim.status = req.body.status;
  res.json(claim);
});

app.listen(5000, () => console.log('Server running on port 5000'));