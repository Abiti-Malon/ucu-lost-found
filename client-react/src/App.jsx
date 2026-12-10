import { useState } from 'react'

const BLUE = "#0B2C6B"
const RED = "#D32F2F"

// AUTOMATIC PHOTOS - Student does NOT paste link, photo comes by category
const CATEGORY_PHOTOS = {
  "Bags": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
  "Electronics": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
  "Phones": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
  "Books": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80",
  "ID / Cards": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
  "Keys": "https://images.unsplash.com/photo-1449408632837-a5490b9c603d?w=800&q=80",
  "Clothing": "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
  "Shoes": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
  "Bottles": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",
  "Umbrella": "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=800&q=80",
  "Others": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
}

const CATEGORIES = ["All", "Bags", "Electronics", "Phones", "Books", "ID / Cards", "Keys", "Clothing", "Shoes", "Bottles", "Umbrella", "Others"]

const initialItems = [
  { id: 1, title: "Black Bag", category: "Bags", location: "Chapel", date: "22 Nov 2026", type: "Lost", status: "Open", desc: "Black bag lost near chapel. Contains books.", img: CATEGORY_PHOTOS["Bags"], reporter: "Student" },
  { id: 2, title: "Silver Laptop", category: "Electronics", location: "Library", date: "22 Nov 2026", type: "Found", status: "Open", desc: "Silver laptop found in library. Come identify.", img: CATEGORY_PHOTOS["Electronics"], reporter: "Student" },
  { id: 3, title: "iPhone", category: "Phones", location: "Lecture Hall 2", date: "23 Nov 2026", type: "Lost", status: "Open", desc: "Black iPhone lost in lecture hall.", img: CATEGORY_PHOTOS["Phones"], reporter: "Student" },
]

export default function App(){
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [page, setPage] = useState('home')
  const [items, setItems] = useState(initialItems)
  const [filter, setFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [form, setForm] = useState({ title:'', category:'Bags', location:'', date:'', type:'Lost', desc:'' })

  // LOGIN - AUTO GO
  const loginStudent = () => {
    if(!email || !password) return alert("Enter email & password")
    setUser({ email, name: email.split('@')[0] })
    setIsAdmin(false); setPage('home')
    alert("Welcome Student! You can now report Lost items.")
  }
  const loginAdmin = () => {
    if(email === "malon@ucu.ac.ug" && password === "Malon123"){
      setUser({ email, name: "Malon (Admin)" }); setIsAdmin(true); setPage('dashboard')
    } else alert("Access Denied - Only Malon (Admin)")
  }

  // REPORT - STUDENT ONLY, PHOTO AUTOMATIC
  const submitReport = (e) => {
    e.preventDefault()
    if(!user) return alert("Please login as Student first")
    const newItem = { id: Date.now(), ...form, status: "Open", reporter: user.name, img: CATEGORY_PHOTOS[form.category] }
    setItems([newItem, ...items]); setPage('home'); alert("Lost item reported! Thank you.")
    setForm({ title:'', category:'Bags', location:'', date:'', type:'Lost', desc:'' })
  }

  const filtered = items.filter(i =>
    (filter==='All' || i.category===filter) &&
    (typeFilter==='All' || i.type===typeFilter) &&
    (i.title+i.location+i.category).toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{fontFamily:'Inter, system-ui, sans-serif', background:'#F4F7FB', minHeight:'100vh'}}>
      {/* HEADER */}
      <header style={{background:BLUE, color:'white', padding:'12px 16px', position:'sticky', top:0, zIndex:10}}>
        <div style={{maxWidth:1100, margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div style={{display:'flex', alignItems:'center', gap:10, cursor:'pointer'}} onClick={()=>setPage('home')}>
            <img src="/logo.png" alt="UCU" style={{height:44, background:'white', borderRadius:8, padding:2}} />
            <div><div style={{fontWeight:800, fontSize:18, lineHeight:1}}>UCU Lost &amp; Found</div><div style={{fontSize:11, opacity:.85}}>Arua Campus</div></div>
          </div>
          <nav style={{display:'flex', gap:14, fontSize:14, alignItems:'center'}}>
            <span onClick={()=>setPage('home')} style={{cursor:'pointer'}}>Home</span>
            <span onClick={()=>setPage('report')} style={{cursor:'pointer'}}>Report</span>
            {user ? <><span onClick={()=>setPage('dashboard')} style={{cursor:'pointer'}}>My Reports</span><button onClick={()=>{setUser(null); setIsAdmin(false); setPage('home')}} style={{background:RED, color:'white', border:'none', padding:'7px 14px', borderRadius:20, cursor:'pointer'}}>Logout</button></> : <><span onClick={()=>setPage('login')} style={{cursor:'pointer'}}>Login</span><button onClick={()=>setPage('register')} style={{background:'white', color:BLUE, border:'none', padding:'7px 14px', borderRadius:20, fontWeight:700, cursor:'pointer'}}>Register</button></>}
          </nav>
        </div>
        <div style={{height:3, background:RED, marginTop:10, borderRadius:10}}></div>
      </header>

      {page==='home' && (
        <main style={{maxWidth:1100, margin:'0 auto', padding:16}}>
          {/* HERO */}
          <div style={{background:'white', borderRadius:16, padding:24, textAlign:'center', boxShadow:'0 4px 20px rgba(0,0,0,.06)', borderTop:`4px solid ${RED}`}}>
            <img src="/logo.png" alt="UCU Logo" style={{height:90, margin:'0 auto'}} />
            <h1 style={{color:BLUE, fontSize:26, margin:'10px 0 4px'}}>UGANDA CHRISTIAN UNIVERSITY</h1>
            <p style={{color:RED, fontWeight:600, margin:0}}>A Centre of Excellence in the Heart of Africa — ARUA CAMPUS</p>
            <p style={{color:'#555'}}>Lost something on campus? A student reports it here and it gets back to its owner.</p>
            <div style={{display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap'}}>
              {!user && <button onClick={()=>setPage('login')} style={{background:BLUE, color:'white', border:'none', padding:'11px 22px', borderRadius:8, fontWeight:700}}>Log in</button>}
              <button onClick={()=>setPage('report')} style={{background:RED, color:'white', border:'none', padding:'11px 22px', borderRadius:8, fontWeight:700}}>Report Lost Item</button>
              <button onClick={()=>setPage('register')} style={{background:'white', color:BLUE, border:`2px solid ${BLUE}`, padding:'10px 20px', borderRadius:8, fontWeight:700}}>Create an account</button>
            </div>
            {user && <p style={{marginTop:10, color:BLUE}}>Hi {user.name} {isAdmin ? "(Admin - Malon)" : "(Student)"} — You can report lost items.</p>}
          </div>

          {/* SEARCH */}
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search Bag, Laptop, Library..." style={{width:'100%', padding:12, borderRadius:10, border:'1px solid #ddd', background:'white', marginTop:16}} />

          {/* CATEGORY WITH PHOTOS - AUTOMATIC */}
          <h3 style={{color:BLUE, margin:'16px 0 6px'}}>Categories</h3>
          <div style={{display:'flex', gap:10, overflowX:'auto', paddingBottom:6}}>
            {CATEGORIES.map(c => (
              <div key={c} onClick={()=>setFilter(c)} style={{minWidth:95, textAlign:'center', cursor:'pointer', background: filter===c ? BLUE : 'white', color: filter===c ? 'white' : BLUE, borderRadius:12, padding:8, boxShadow:'0 2px 8px rgba(0,0,0,.06)', border: filter===c ? `2px solid ${RED}` : '2px solid transparent'}}>
                {c !== 'All' ? <img src={CATEGORY_PHOTOS[c]} style={{width:70, height:45, objectFit:'cover', borderRadius:8}} alt={c} /> : <div style={{height:45, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:20}}>ALL</div>}
                <div style={{fontSize:12, fontWeight:700, marginTop:4}}>{c}</div>
                <div style={{fontSize:11, opacity:.8}}>{c==='All' ? items.length : items.filter(i=>i.category===c).length} items</div>
              </div>
            ))}
          </div>

          {/* LOST / FOUND FILTER */}
          <div style={{display:'flex', gap:8, margin:'10px 0'}}>
            {['All','Lost','Found'].map(f=> <button key={f} onClick={()=>setTypeFilter(f)} style={{padding:'8px 18px', borderRadius:20, border:'none', background: typeFilter===f ? RED : 'white', color: typeFilter===f ? 'white' : BLUE, fontWeight:700}}>{f}</button>)}
          </div>

          {/* CARDS */}
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16}}>
            {filtered.map(item=>(
              <div key={item.id} style={{background:'white', borderRadius:14, overflow:'hidden', boxShadow:'0 4px 16px rgba(0,0,0,.07)'}}>
                <div style={{position:'relative'}}><img src={item.img} style={{width:'100%', height:180, objectFit:'cover'}} alt={item.title} />
                  <span style={{position:'absolute', top:10, left:10, background: item.type==='Lost'? RED : BLUE, color:'white', padding:'4px 10px', borderRadius:20, fontSize:12, fontWeight:700}}>{item.type}</span>
                  <span style={{position:'absolute', top:10, right:10, background: item.status==='Returned' ? '#22c55e' : '#f59e0b', color:'white', padding:'4px 10px', borderRadius:20, fontSize:12}}>{item.status}</span>
                </div>
                <div style={{padding:14}}>
                  <h3 style={{margin:'0 0 4px', color:BLUE}}>{item.title}</h3>
                  <p style={{fontSize:13, color:'#666', margin:'0 0 6px'}}>{item.category} • {item.location} • {item.date}</p>
                  <p style={{fontSize:14, color:'#333'}}>{item.desc}</p>
                  <p style={{fontSize:12, color:'#888'}}>Reported by: {item.reporter} (Student)</p>
                  {isAdmin && item.status!=='Returned' && <button onClick={()=>setItems(items.map(i=> i.id===item.id? {...i, status:'Returned'}: i))} style={{background:RED, color:'white', border:'none', padding:'8px 14px', borderRadius:8, width:'100%', cursor:'pointer'}}>Mark Returned</button>}
                </div>
              </div>
            ))}
          </div>
          {filtered.length===0 && <p style={{textAlign:'center', color:'#888', marginTop:30}}>No items in this category yet. Be the first to report!</p>}
        </main>
      )}

      {page==='report' && (
        <main style={{maxWidth:600, margin:'20px auto', background:'white', padding:22, borderRadius:16, boxShadow:'0 4px 20px rgba(0,0,0,.06)'}}>
          <h2 style={{color:BLUE, textAlign:'center'}}>Report Lost Item — Student</h2>
          <p style={{textAlign:'center', color:'#666', fontSize:14}}>Photo will be added AUTOMATICALLY from your category.</p>
          {!user && <p style={{background:'#FFF3F3', color:RED, padding:10, borderRadius:8, textAlign:'center'}}>Please <b onClick={()=>setPage('login')} style={{cursor:'pointer', textDecoration:'underline'}}>Login as Student</b> first</p>}
          <form onSubmit={submitReport} style={{display:'flex', flexDirection:'column', gap:12, marginTop:12}}>
            <label style={{color:BLUE, fontWeight:600}}>Item Title<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required placeholder="e.g. Black Bag" style={{width:'100%', padding:11, borderRadius:8, border:'1px solid #ddd', marginTop:4}} /></label>
            <div style={{display:'flex', gap:10}}>
              <label style={{flex:1, color:BLUE, fontWeight:600}}>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} style={{width:'100%', padding:11, borderRadius:8, border:'1px solid #ddd', marginTop:4}}>{CATEGORIES.filter(c=>c!=='All').map(c=><option key={c}>{c}</option>)}</select></label>
              <label style={{flex:1, color:BLUE, fontWeight:600}}>Type<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} style={{width:'100%', padding:11, borderRadius:8, border:'1px solid #ddd', marginTop:4}}><option>Lost</option><option>Found</option></select></label>
            </div>
            {/* PREVIEW OF AUTOMATIC PHOTO */}
            <div style={{textAlign:'center', background:'#F4F7FB', padding:10, borderRadius:10}}>
              <p style={{fontSize:12, color:BLUE, margin:'0 0 6px'}}>Automatic photo for {form.category}:</p>
              <img src={CATEGORY_PHOTOS[form.category]} style={{width:120, height:80, objectFit:'cover', borderRadius:8}} alt="preview" />
            </div>
            <label style={{color:BLUE, fontWeight:600}}>Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} required placeholder="e.g. Chapel, Library" style={{width:'100%', padding:11, borderRadius:8, border:'1px solid #ddd', marginTop:4}} /></label>
            <label style={{color:BLUE, fontWeight:600}}>Date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required style={{width:'100%', padding:11, borderRadius:8, border:'1px solid #ddd', marginTop:4}} /></label>
            <label style={{color:BLUE, fontWeight:600}}>Description<textarea value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} required placeholder="Describe colour, contents..." style={{width:'100%', padding:11, borderRadius:8, border:'1px solid #ddd', marginTop:4, minHeight:80}} /></label>
            <button style={{background:BLUE, color:'white', border:'none', padding:13, borderRadius:10, fontWeight:800, fontSize:16}}>Submit Report</button>
          </form>
        </main>
      )}

      {page==='login' && (
        <main style={{maxWidth:420, margin:'30px auto', background:'white', padding:24, borderRadius:16, boxShadow:'0 4px 20px rgba(0,0,0,.06)', textAlign:'center'}}>
          <img src="/logo.png" style={{height:70}} alt="UCU" /><h2 style={{color:BLUE}}>Login</h2>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{width:'100%', padding:12, borderRadius:8, border:'1px solid #ddd', marginBottom:10}} />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" style={{width:'100%', padding:12, borderRadius:8, border:'1px solid #ddd', marginBottom:12}} />
          <button onClick={loginStudent} style={{width:'100%', background:BLUE, color:'white', border:'none', padding:12, borderRadius:8, fontWeight:700, marginBottom:8}}>Sign In as Student → Go to Home</button>
          <button onClick={loginAdmin} style={{width:'100%', background:RED, color:'white', border:'none', padding:12, borderRadius:8, fontWeight:700}}>Sign In as Admin → Go to Dashboard</button>
          <p style={{fontSize:12, color:'#888', marginTop:10}}>Student: any email + any password<br/>Admin: malon@ucu.ac.ug / Malon123</p>
        </main>
      )}

      {page==='register' && (
        <main style={{maxWidth:420, margin:'30px auto', background:'white', padding:24, borderRadius:16, textAlign:'center'}}>
          <h2 style={{color:BLUE}}>Create Student Account</h2>
          <input placeholder="Full Name" style={{width:'100%', padding:12, borderRadius:8, border:'1px solid #ddd', marginBottom:10}} />
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Student Email" style={{width:'100%', padding:12, borderRadius:8, border:'1px solid #ddd', marginBottom:10}} />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" style={{width:'100%', padding:12, borderRadius:8, border:'1px solid #ddd', marginBottom:12}} />
          <button onClick={()=>{ if(email&&password){ setUser({email, name:email.split('@')[0]}); setPage('home'); alert("Account created - Welcome Student!")} else alert("Fill all fields")}} style={{width:'100%', background:RED, color:'white', border:'none', padding:12, borderRadius:8, fontWeight:700}}>Register as Student</button>
        </main>
      )}

      {page==='dashboard' && (
        <main style={{maxWidth:900, margin:'20px auto', padding:16}}>
          <h2 style={{color:BLUE}}>My Reports {isAdmin && "- Admin Dashboard (Malon)"}</h2>
          <p>Total: {items.length} | Lost: {items.filter(i=>i.type==='Lost').length} | Found: {items.filter(i=>i.type==='Found').length} | Returned: {items.filter(i=>i.status==='Returned').length}</p>
          {items.map(i=> <div key={i.id} style={{background:'white', padding:12, borderRadius:10, marginBottom:10, display:'flex', justifyContent:'space-between', alignItems:'center'}}><span style={{display:'flex', gap:10, alignItems:'center'}}><img src={i.img} style={{width:50, height:35, objectFit:'cover', borderRadius:6}} /><span><b>{i.title}</b> - {i.category} - {i.type} - {i.status} - {i.location}</span></span><span style={{color:RED, fontWeight:700}}>{i.reporter}</span></div>)}
        </main>
      )}

      <footer style={{textAlign:'center', padding:20, color:'#888', fontSize:13}}>UCU Arua Campus • Lost &amp; Found • Blue • White • Red • © 2026</footer>
    </div>
  )
}