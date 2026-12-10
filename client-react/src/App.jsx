import { useState, useEffect } from 'react';

const API = 'https://ucu-lost-found-malon.onrender.com'

export default function App() {
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [view, setView] = useState('dashboard');
  const [tab, setTab] = useState('student');
  const [form, setForm] = useState({ name: '', email: '', studentId: '', password: '' });
  const [msg, setMsg] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [claimForm, setClaimForm] = useState({ itemId: '', privateDescription: '' });
  const [reportForm, setReportForm] = useState({ title: '', category: 'Wallet', location: '', description: '', status: 'found' });

  const loadData = async () => {
    try {
      const i = await fetch(`${API}/items`).then(r => r.json());
      setItems(Array.isArray(i) ? i : []);
      const c = await fetch(`${API}/claims`).then(r => r.json());
      setClaims(Array.isArray(c) ? c : []);
    } catch (e) { console.log(e); }
  };

  useEffect(() => { loadData(); }, []);

  const handleAuth = async (type) => {
    setMsg('');
    try {
      const res = await fetch(`${API}/auth/${type}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) { setMsg(data.message || 'Error'); return; }
      if (type === 'login') {
        localStorage.setItem('token', data.token);
        setUser(data.user);
        setMsg('Welcome ' + data.user.name);
        loadData();
      } else {
        setMsg('Registered! Now click Login.');
      }
    } catch (e) { setMsg('Server error - is backend running?'); }
  };

  const logout = () => { localStorage.removeItem('token'); setUser(null); setView('dashboard'); };

  const submitClaim = async () => {
    if (!claimForm.itemId || !claimForm.privateDescription) { setMsg('Fill item + private description'); return; }
    const item = items.find(x => String(x.id) === String(claimForm.itemId));
    await fetch(`${API}/claims`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        itemId: claimForm.itemId,
        itemTitle: item?.title || 'Item',
        claimantName: user?.name || form.name || 'Student',
        claimantEmail: user?.email || form.email,
        privateDescription: claimForm.privateDescription,
        status: 'pending'
      })
    });
    setClaimForm({ itemId: '', privateDescription: '' });
    setMsg('Claim submitted! Admin will review.');
    loadData();
    setView('claims');
  };

  // ===== APPROVE / REJECT =====
  const updateClaim = async (id, status) => {
    await fetch(`${API}/claims/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    setMsg(status === 'approved' ? 'Claim Approved ✅' : 'Claim Rejected ❌');
    loadData();
  };

  const submitReport = async () => {
    if (!reportForm.title) { setMsg('Fill title'); return; }
    await fetch(`${API}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...reportForm, date: new Date().toISOString().slice(0, 10) })
    });
    setReportForm({ title: '', category: 'Wallet', location: '', description: '', status: 'found' });
    setMsg('Item reported!');
    loadData();
    setView('items');
  };

  if (!user) {
    return (
      <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'Arial', padding: 15 }}>
        <h1 style={{ textAlign: 'center', color: '#1a3a5c' }}>🎓 UCU Lost &amp; Found</h1>
        <p style={{ textAlign: 'center', color: '#666' }}>Uganda Christian University - Lost &amp; Found System</p>
        <div style={{ background: 'white', padding: 20, borderRadius: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => setTab('student')} style={{ flex: 1, padding: 12, background: tab === 'student' ? '#1a3a5c' : '#e9ecef', color: tab === 'student' ? 'white' : 'black', border: 'none', borderRadius: 6, fontWeight: 'bold' }}>Student Login</button>
            <button onClick={() => setTab('admin')} style={{ flex: 1, padding: 12, background: tab === 'admin' ? '#1a3a5c' : '#e9ecef', color: tab === 'admin' ? 'white' : 'black', border: 'none', borderRadius: 6, fontWeight: 'bold' }}>Admin Login</button>
          </div>
          <h3>{tab === 'admin' ? 'Admin Login' : 'Student Login'}</h3>
          {msg && <div style={{ background: '#d4edda', padding: 10, borderRadius: 6 }}>{msg}</div>}
          {tab === 'student' && <><label>Full Name</label><input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Abiti Malon" style={inp} /></>}
          <label>Email</label><input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@gmail.com" style={inp} />
          {tab === 'student' && <><label>Student ID</label><input value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })} placeholder="e.g. M25/ASC/DIT/001" style={inp} /></>}
          <label>Password</label><input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="12345678" style={inp} />
          {tab === 'student' && <button onClick={() => handleAuth('register')} style={{ ...btn, background: '#28a745' }}>Create Account - Student</button>}
          <button onClick={() => handleAuth('login')} style={{ ...btn, background: '#007bff' }}>{tab === 'admin' ? 'Login as Admin' : 'Login'}</button>
          <p style={{ fontSize: 12, color: '#666', textAlign: 'center' }}>Admin: admin@ucu.ac.ug / admin123</p>
        </div>
      </div>
    );
  }

  const isAdmin = user.role === 'admin';
  const filteredItems = items.filter(it => {
    const matchSearch = (it.title + ' ' + it.description + ' ' + it.location).toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || it.status === filter.toLowerCase() || it.category === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', fontFamily: 'Arial', padding: 15, background: '#f4f6f9', minHeight: '100vh' }}>
      <header style={{ background: '#1a3a5c', color: 'white', padding: 15, borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div><h2 style={{ margin: 0 }}>🎓 UCU Lost &amp; Found</h2><small>Uganda Christian University</small></div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => setView('dashboard')} style={navBtn}>📊 Dashboard</button>
          <button onClick={() => setView('items')} style={navBtn}>🔍 Items</button>
          <button onClick={() => setView('report')} style={navBtn}>📝 Report Item</button>
          <span>Welcome, {user.name}</span>
          <button onClick={logout} style={{ background: '#ffcc00', border: 'none', padding: '8px 12px', borderRadius: 6, fontWeight: 'bold', cursor: 'pointer' }}>Logout</button>
        </div>
      </header>

      {msg && <div style={{ background: '#d4edda', padding: 10, borderRadius: 6, marginTop: 10 }}>{msg}</div>}

      <div style={{ display: 'flex', gap: 10, margin: '15px 0', flexWrap: 'wrap' }}>
        <div style={stat}><div style={{ fontSize: 26 }}>📦 {items.length}</div><div>Total Items</div></div>
        <div style={stat}><div style={{ fontSize: 26 }}>🔔 {claims.length}</div><div>Claims ({claims.length})</div></div>
        <div style={stat}><div style={{ fontSize: 26 }}>✅ {claims.filter(c => c.status === 'approved').length}</div><div>Recovered</div></div>
        <div style={stat}><div style={{ fontSize: 26 }}>📍 {items.filter(i => i.status === 'found').length}</div><div>Found Items</div></div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 15 }}>
        <button onClick={() => setView('items')} style={tabBtn(view === 'items')}>Lost Items ({items.length})</button>
        <button onClick={() => setView('claims')} style={tabBtn(view === 'claims')}>Claims ({claims.length})</button>
        {isAdmin && <button onClick={() => setView('claims')} style={tabBtn(view === 'claims')}>👑 Admin Claims ({claims.length})</button>}
      </div>

      {(view === 'dashboard' || view === 'items') && (
        <div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search items..." style={{ flex: 1, padding: 10, borderRadius: 6, border: '1px solid #ddd' }} />
            <select value={filter} onChange={e => setFilter(e.target.value)} style={{ padding: 10, borderRadius: 6 }}>
              <option>All</option><option>Found</option><option>Lost</option>
            </select>
          </div>
          <h3>Found Items</h3>
          {filteredItems.map(it => (
            <div key={it.id} style={card}>
              <h4 style={{ margin: '0 0 5px' }}>{it.title} - {it.category}</h4>
              <p style={{ margin: '5px 0' }}>{it.description}</p>
              <p style={{ fontSize: 13, color: '#666' }}>📍 {it.location} | 📅 {it.date || ''} | Status: {it.status}</p>
              <button onClick={() => { setClaimForm({ ...claimForm, itemId: String(it.id) }); setView('claims'); }} style={{ background: '#28a745', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 6, cursor: 'pointer' }}>Claim This Item</button>
            </div>
          ))}
          {filteredItems.length === 0 && <p>No items found.</p>}
        </div>
      )}

      {view === 'claims' && (
        <div>
          <h3>Claims For Approval - {claims.length}</h3>

          {!isAdmin && (
            <div style={card}>
              <h4>Submit a Claim</h4>
              <label>Select Item</label>
              <select value={claimForm.itemId} onChange={e => setClaimForm({ ...claimForm, itemId: e.target.value })} style={inp}>
                <option value="">-- Select Item --</option>
                {items.map(it => <option key={it.id} value={it.id}>{it.title}</option>)}
              </select>
              <label>Private Description / Evidence (Only Admin sees this)</label>
              <textarea value={claimForm.privateDescription} onChange={e => setClaimForm({ ...claimForm, privateDescription: e.target.value })} placeholder="Describe your item privately - e.g. color, contents, marks..." style={inp} rows={3} />
              <button onClick={submitClaim} style={{ ...btn, background: '#28a745' }}>Submit Claim</button>
            </div>
          )}

          {claims.map(c => (
            <div key={c.id} style={card}>
              <b>Claim for: {c.itemTitle || 'Item #' + c.itemId}</b>
              <p>Claimant: {c.claimantName} ({c.claimantEmail})</p>
              <p>Status: <span style={{ background: c.status === 'approved' ? '#d4edda' : c.status === 'rejected' ? '#f8d7da' : '#fff3cd', padding: '2px 10px', borderRadius: 10, fontWeight: 'bold' }}>{c.status}</span></p>
              {isAdmin ? (
                <div style={{ background: '#fff3cd', padding: 10, borderRadius: 6, border: '1px solid #ffe69c' }}>
                  <b>🔒 Private Evidence (Admin Only):</b>
                  <p style={{ margin: '5px 0 0' }}>{c.privateDescription || c.description || 'No private description provided'}</p>
                  {/* APPROVE / REJECT BUTTONS */}
                  {c.status === 'pending' ? (
                    <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                      <button onClick={() => updateClaim(c.id, 'approved')} style={{ flex: 1, background: '#28a745', color: 'white', border: 'none', padding: '10px', borderRadius: 6, fontWeight: 'bold', cursor: 'pointer' }}>✅ Approve</button>
                      <button onClick={() => updateClaim(c.id, 'rejected')} style={{ flex: 1, background: '#dc3545', color: 'white', border: 'none', padding: '10px', borderRadius: 6, fontWeight: 'bold', cursor: 'pointer' }}>❌ Reject</button>
                    </div>
                  ) : (
                    <p style={{ marginTop: 10, fontWeight: 'bold' }}>{c.status === 'approved' ? '✅ This claim was Approved' : '❌ This claim was Rejected'}</p>
                  )}
                </div>
              ) : (
                <p style={{ color: '#888', fontSize: 13 }}>🔒 Private evidence hidden - only Admin can see it.</p>
              )}
            </div>
          ))}
          {claims.length === 0 && <p>No claims yet. Claim an item to see it here.</p>}
        </div>
      )}

      {view === 'report' && (
        <div style={card}>
          <h3>Report Found / Lost Item</h3>
          <label>Title</label><input value={reportForm.title} onChange={e => setReportForm({ ...reportForm, title: e.target.value })} style={inp} />
          <label>Category</label>
          <select value={reportForm.category} onChange={e => setReportForm({ ...reportForm, category: e.target.value })} style={inp}>
            <option>Wallet</option><option>ID</option><option>Phone</option><option>Bag</option><option>Book</option><option>Other</option>
          </select>
          <label>Location</label><input value={reportForm.location} onChange={e => setReportForm({ ...reportForm, location: e.target.value })} style={inp} />
          <label>Description</label><textarea value={reportForm.description} onChange={e => setReportForm({ ...reportForm, description: e.target.value })} style={inp} rows={3} />
          <label>Status</label>
          <select value={reportForm.status} onChange={e => setReportForm({ ...reportForm, status: e.target.value })} style={inp}>
            <option value="found">Found</option><option value="lost">Lost</option>
          </select>
          <button onClick={submitReport} style={{ ...btn, background: '#007bff' }}>Submit Report</button>
        </div>
      )}
    </div>
  );
}

const inp = { width: '100%', padding: 10, margin: '8px 0', border: '1px solid #ddd', borderRadius: 6, boxSizing: 'border-box' };
const btn = { width: '100%', padding: 12, border: 'none', borderRadius: 6, color: 'white', fontSize: 16, marginTop: 10, cursor: 'pointer' };
const navBtn = { background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 6, cursor: 'pointer' };
const tabBtn = (active) => ({ flex: 1, padding: 12, border: 'none', borderRadius: 6, background: active ? '#1a3a5c' : '#ddd', color: active ? 'white' : 'black', fontWeight: 'bold', cursor: 'pointer' });
const stat = { flex: 1, minWidth: 120, background: 'white', padding: 15, borderRadius: 8, textAlign: 'center', fontWeight: 'bold', boxShadow: '0 1px 5px rgba(0,0,0,0.1)' };
const card = { background: 'white', padding: 15, borderRadius: 8, marginBottom: 10, boxShadow: '0 1px 5px rgba(0,0,0,0.1)' };