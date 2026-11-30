import { useState, useEffect } from 'react'
const API = 'http://localhost:5000/api'

export default function App(){
  const [items,setItems]=useState([])
  const [user,setUser]=useState(JSON.parse(localStorage.getItem('user')||'null'))
  const [q,setQ]=useState('')
  const [cat,setCat]=useState('')
  const [loc,setLoc]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [name,setName]=useState('')
  const [title,setTitle]=useState('')
  const [type,setType]=useState('Lost')
  const [category,setCategory]=useState('Keys')
  const [location,setLocation]=useState('')
  const [desc,setDesc]=useState('')
  const [priv,setPriv]=useState('')

  async function loadItems(){
    const r = await fetch(`${API}/items?q=${q}&category=${cat}&location=${loc}`)
    const d = await r.json(); setItems(d)
  }
  useEffect(()=>{ loadItems() },[q,cat,loc])

  async function login(){
    const r = await fetch(API+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})})
    const d = await r.json()
    if(d.token){ localStorage.setItem('token',d.token); localStorage.setItem('user',JSON.stringify(d.user)); setUser(d.user); alert('Welcome '+d.user.name) }
    else alert(d.message || d.msg || 'Done!')
  }
  async function register(){
    const r = await fetch(API+'/auth/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,studentId:'B220123',password})})
    const d = await r.json(); alert(d.message || d.msg || 'Done!')
  }
  async function submitItem(e){
    e.preventDefault()
    const token = localStorage.getItem('token')
    const r = await fetch(API+'/items',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({title,type,category,location,date:new Date(),description:desc,privateDetails:priv,reporter:user?.name, reporterName:user?.name, reporterName:user?.name})})
    const d = await r.json(); alert(d.message || d.msg || 'Item created!'); loadItems()
  }
  async function claim(id){
    const evidence = prompt('PRIVATE EVIDENCE - only you + Admin see this. What secret detail proves it is yours?')
    if(!evidence) return
    const token = localStorage.getItem('token')
    const r = await fetch(API+`/items/${id}/claim`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({evidence,by:user?.name})})
    const d = await r.json(); alert(d.message || d.msg || 'Done!')
  }
  function logout(){ localStorage.clear(); setUser(null) }

  return (<div style={{maxWidth:900,margin:'auto',padding:14,fontFamily:'Arial',background:'#f4f6f8',minHeight:'100vh'}}>
    <div style={{background:'#0f2a6b',color:'#fff',padding:14,borderRadius:12,display:'flex',alignItems:'center',gap:10}}>
      <img src="/logo.png" style={{width:42,height:42,borderRadius:'50%',background:'#fff'}} onError={e=>e.target.src='https://via.placeholder.com/60?text=UCU'}/>
      <div><b>UCU Lost & Found</b><br/><small>Find it. Claim it. | Secure Lost & Found for UCU Students</small></div>
      <span style={{marginLeft:'auto'}}>{user?user.name+' ('+user.role+')':'Guest'}</span>
    </div>

    <div style={{background:'#fff',padding:14,borderRadius:12,marginTop:10}}>
      <h3>Login / Register</h3>
      <input placeholder="Name (for register)" value={name} onChange={e=>setName(e.target.value)} style={{width:'100%',padding:10,margin:4}}/>
      <input placeholder="Email - admin@ucu.ac.ug" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:10,margin:4}}/>
      <input placeholder="Password - admin123" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:10,margin:4}}/>
      <div style={{display:'flex',gap:8}}><button onClick={register} style={{flex:1,background:'#0f2a6b',color:'#fff',padding:10,border:'none',borderRadius:8}}>Register</button><button onClick={login} style={{flex:1,background:'#d4a017',padding:10,border:'none',borderRadius:8}}>Login</button><button onClick={logout} style={{flex:1,background:'#c00',color:'#fff',padding:10,border:'none',borderRadius:8}}>Logout</button></div>
      <small>Test: admin@ucu.ac.ug / admin123</small>
    </div>

    <div style={{background:'#fff',padding:14,borderRadius:12,marginTop:10}}>
      <h3>Report Lost / Found</h3>
      <form onSubmit={submitItem}>
        <select value={type} onChange={e=>setType(e.target.value)} style={{width:'100%',padding:10,margin:4}}><option>Lost</option><option>Found</option></select>
        <input placeholder="Title e.g. Keys" value={title} onChange={e=>setTitle(e.target.value)} style={{width:'100%',padding:10,margin:4}}/>
        <select value={category} onChange={e=>setCategory(e.target.value)} style={{width:'100%',padding:10,margin:4}}><option>Keys</option><option>Phone</option><option>Laptop</option><option>ID / Wallet</option><option>Books</option><option>Other</option></select>
        <input placeholder="Location e.g. N5B" value={location} onChange={e=>setLocation(e.target.value)} style={{width:'100%',padding:10,margin:4}}/>
        <textarea placeholder="Public Description - NO secret details" value={desc} onChange={e=>setDesc(e.target.value)} style={{width:'100%',padding:10,margin:4}}/>
        <textarea placeholder="PRIVATE Details - Only you + Admin (e.g. inscription)" value={priv} onChange={e=>setPriv(e.target.value)} style={{width:'100%',padding:10,margin:4}}/>
        <button style={{width:'100%',background:'#0f2a6b',color:'#fff',padding:10,border:'none',borderRadius:8}}>Submit Report</button>
      </form>
    </div>

    <div style={{background:'#fff',padding:14,borderRadius:12,marginTop:10}}>
      <h3>Search & Filter - {items.length} items</h3>
      <input placeholder="Search keys..." value={q} onChange={e=>setQ(e.target.value)} style={{width:'100%',padding:10,margin:4}}/>
      <div style={{display:'flex',gap:8}}><select value={cat} onChange={e=>setCat(e.target.value)} style={{flex:1,padding:10}}><option value="">All Categories</option><option>Keys</option><option>Phone</option><option>Laptop</option><option>ID / Wallet</option><option>Books</option><option>Other</option></select><input placeholder="Location" value={loc} onChange={e=>setLoc(e.target.value)} style={{flex:1,padding:10}}/></div>
    </div>

    {items.map(it=>(
      <div key={it.id} style={{background:'#fff',padding:14,borderRadius:12,marginTop:10}}>
        <b>{it.title}</b> - {it.type} - {it.status}<br/><small>{it.category} • {it.location} • by {it.reporterName}</small><p>{it.description}</p>
        {it.status!=='Returned' && user && <button onClick={()=>claim(it.id)} style={{background:'#0f2a6b',color:'#fff',padding:10,width:'100%',border:'none',borderRadius:8}}>Claim Privately</button>}
      </div>
    ))}
  </div>)
}