import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors());
app.use(express.json());

let users = [
  { name: 'Admin', email: 'admin@ucu.ac.ug', studentId: 'ADMIN001', password: 'admin123', role: 'admin' }
];
let items = [
  { _id: '1', title: 'Black Wallet', type: 'Lost', category: 'Wallet', location: 'Main Library', description: 'Black leather wallet with student ID inside', status: 'Open', reporter: 'John Doe', date: new Date().toISOString(), image: '👛' },
  { _id: '2', title: 'iPhone 13 - Blue', type: 'Found', category: 'Phone', location: 'Cafeteria', description: 'Found near cafeteria table, has cracked screen protector', status: 'Open', reporter: 'Mary A.', date: new Date().toISOString(), image: '📱' }
];
let claims = [];

// AUTH
app.post('/api/auth/register', (req, res) => {
  const { name, email, studentId, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Please fill Name, Email and Password' });
  if (users.find(u => u.email === email)) return res.status(400).json({ message: 'Email already registered, please Login' });
  users.push({ name, email, studentId, password, role: 'student' });
  res.json({ message: 'Registered successfully! Now Login.' });
});
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(400).json({ message: 'Wrong email or password' });
  res.json({ token: 'token-' + Date.now(), user: { name: user.name, email: user.email, studentId: user.studentId, role: user.role } });
});

// ITEMS
app.get('/api/items', (req, res) => res.json(items));
app.post('/api/items', (req, res) => {
  const icons = { Wallet: '👛', Phone: '📱', Laptop: '💻', Keys: '🔑', Bag: '🎒', ID: '🪪', Book: '📚', Other: '📦' };
  const item = { _id: Date.now().toString(), status: 'Open', date: new Date().toISOString(), image: icons[req.body.category] || '📦', ...req.body };
  items.unshift(item);
  res.json(item);
});
app.delete('/api/items/:id', (req, res) => { items = items.filter(i => i._id !== req.params.id); res.json({ message: 'Deleted' }); });
app.put('/api/items/:id/claim', (req, res) => {
  const item = items.find(i => i._id === req.params.id);
  if (item) { item.status = 'Claimed'; claims.push({ item: item.title, by: req.body.by || 'Student', date: new Date().toISOString() }); }
  res.json(item);
});

// ADMIN
app.get('/api/admin/stats', (req, res) => res.json({
  users: users.length, items: items.length,
  lost: items.filter(i => i.type === 'Lost').length,
  found: items.filter(i => i.type === 'Found').length,
  claimed: items.filter(i => i.status === 'Claimed').length,
  usersList: users, claims
}));

app.listen(5000, () => console.log('Server running on http://localhost:5000'));