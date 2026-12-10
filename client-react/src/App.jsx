import { useState } from "react";
import "./App.css";

const PHOTOS = {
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
  "Others": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"
};

const CATS = ["Bags", "Electronics", "Phones", "Books", "ID / Cards", "Keys", "Clothing", "Shoes", "Bottles", "Umbrella", "Others"];
const LOCS = ["Choose a location", "Chapel", "Library", "Lecture Hall 1", "Lecture Hall 2", "Computer Lab", "Canteen", "Hostel", "Football Field", "Admin Block", "Others"];

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [typeFilter, setTypeFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [items, setItems] = useState([
    { id: 1, title: "Bag", category: "Bags", location: "Chapel", date: "22 Nov 2026", type: "Lost", status: "Open", desc: "Its a black back bag with a teddybear inside", reporter: "Student" },
    { id: 2, title: "Lap top", category: "Electronics", location: "Computer Lab", date: "7 Dec 2026", type: "Found", status: "Returned", desc: "A dell lap top", reporter: "Student" }
  ]);
  const [claims, setClaims] = useState([
    { id: 101, itemId: 2, itemTitle: "Lap top", itemCategory: "Electronics", itemLocation: "Computer Lab", itemDate: "7 Dec 2026", itemType: "Found", name: "ABITI MALON", email: "malon@studnts.ucu.ac.ug", date: "7 Dec 2026", place: "Computer Lab", proof: "My laptop is Dell, black", status: "Pending" }
  ]);
  const [claimingId, setClaimingId] = useState(null);

  const [lName, setLName] = useState("");
  const [lEmail, setLEmail] = useState("");
  const [lPass, setLPass] = useState("");
  const [aEmail, setAEmail] = useState("");
  const [aPass, setAPass] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [rType, setRType] = useState("Lost");
  const [rTitle, setRTitle] = useState("");
  const [rCat, setRCat] = useState("Bags");
  const [rLoc, setRLoc] = useState("Choose a location");
  const [rDate, setRDate] = useState("");
  const [rDesc, setRDesc] = useState("");
  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cDate, setCDate] = useState("");
  const [cPlace, setCPlace] = useState("");
  const [cProof, setCProof] = useState("");

  const isStudentEmail = (e) => e.toLowerCase().endsWith("@ucu.ac.ug") || e.toLowerCase().endsWith("@students.ucu.ac.ug");
  const goHome = () => { if (!user) { alert("Please login first!"); setPage("login"); } else { setPage("home"); } };
  const goReport = () => { if (!user) { alert("Please login as Student first!"); setPage("login"); } else { setPage("report"); } };
  const logout = () => { setUser(null); setIsAdmin(false); setPage("login"); };

  const loginStudent = () => {
    if (!lName.trim()) return alert("Please enter your Full Name");
    if (!lEmail.trim() || !lPass) return alert("Enter Student Email & Password");
    if (!isStudentEmail(lEmail.trim())) return alert("Please use your UCU Student Email");
    setUser({ email: lEmail.trim(), name: lName.trim() });
    setIsAdmin(false);
    alert("Welcome, " + lName.trim() + "!");
    setPage("home");
  };

  const loginAdmin = () => {
    if (aEmail.trim() === "malon@ucu.ac.ug" && aPass === "Malon123") {
      setUser({ email: aEmail.trim(), name: "Malon (Admin)" });
      setIsAdmin(true);
      setPage("dashboard");
    } else {
      alert("Access Denied - Only Staff");
    }
  };

  const register = () => {
    if (!regName.trim()) return alert("Enter your Full Name");
    if (!regEmail.trim() || !regPass) return alert("Fill all fields");
    if (!isStudentEmail(regEmail.trim())) return alert("Please use your UCU Student Email - @ucu.ac.ug");
    setUser({ email: regEmail.trim(), name: regName.trim() });
    setIsAdmin(false);
    alert("Welcome, " + regName.trim() + "! Account created.");
    setPage("home");
  };

  const submitReport = () => {
    if (!user) return alert("Please login as Student first");
    if (!rTitle || !rDate || !rDesc) return alert("Fill Item name, Date and Description");
    const it = { id: Date.now(), title: rTitle, category: rCat, location: rLoc === "Choose a location" ? "Chapel" : rLoc, date: rDate, type: rType, desc: rDesc, status: "Open", reporter: user.name };
    setItems([it, ...items]);
    alert("Thank you " + user.name + "! Item reported.");
    setPage("home");
  };

  const openClaim = (id) => {
    if (!user) return alert("Please login first");
    const it = items.find((i) => i.id === id);
    setClaimingId(id);
    setCName(user.name || "");
    setCEmail(user.email || "");
    setCPlace(it.location || "");
    setPage("claim");
  };

  const submitClaim = () => {
    const it = items.find((i) => i.id === claimingId);
    if (!cName.trim() || !cEmail.trim() || !cDate || !cPlace.trim() || !cProof.trim()) return alert("Fill ALL claim details - Name, Email, Date, Place, Proof");
    const cl = { id: Date.now(), itemId: it.id, itemTitle: it.title, itemCategory: it.category, itemLocation: it.location, itemDate: it.date, itemType: it.type, name: cName.trim(), email: cEmail.trim(), date: cDate, place: cPlace.trim(), proof: cProof.trim(), status: "Pending" };
    setClaims([cl, ...claims]);
    alert("Claim sent! Only Admin will see your details.");
    setPage("dashboard");
  };

  const approveClaim = (id) => {
    if (!isAdmin) return alert("Only Admin can approve");
    const cl = claims.find((c) => c.id === id);
    setClaims(claims.map((c) => (c.id === id ? { ...c, status: "Approved" } : c)));
    setItems(items.map((i) => (i.id === cl.itemId ? { ...i, status: "Returned" } : i)));
    alert("Approved: " + cl.name + " can now pick up " + cl.itemTitle);
  };

  const rejectClaim = (id) => {
    if (!isAdmin) return alert("Only Admin can reject");
    setClaims(claims.map((c) => (c.id === id ? { ...c, status: "Rejected" } : c)));
  };

  const filtered = items.filter((i) => (typeFilter === "All" || i.type === typeFilter) && (i.title + i.location + i.category).toLowerCase().includes(search.toLowerCase()));
  const visibleClaims = isAdmin ? claims : claims.filter((c) => user && c.email.toLowerCase() === user.email.toLowerCase());
  const claimingItem = items.find((i) => i.id === claimingId);

  return (
    <div>
      <header>
        <div className="top">
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={goHome}>
            <img src="/logo.png" className="logo" alt="logo" />
            <div><div style={{ fontWeight: 800, fontSize: 18 }}>UCU Lost &amp; Found</div><div style={{ fontSize: 11, opacity: 0.85 }}>Arua Campus</div></div>
          </div>
          {!user && <nav><span onClick={() => setPage("login")}>Login</span><span onClick={() => setPage("register")}>Register</span></nav>}
          {user && <nav><span onClick={() => setPage("dashboard")}>Dashboard</span><span onClick={goReport}>Report item</span><span onClick={goHome}>Browse</span><span onClick={() => setPage("dashboard")}>My reports</span><span onClick={() => setPage("dashboard")}>My claims</span><button className="btn btn-outline" style={{ padding: "6px 14px" }} onClick={logout}>Log out</button></nav>}
        </div>
        <div className="redline"></div>
      </header>

      {page === "login" && (
        <div><div className="box box-small" style={{ textAlign: "center" }}>
          <img src="/logo.png" style={{ height: 80 }} alt="ucu" />
          <h1 style={{ color: "#0B2C6B", fontSize: 20, margin: "8px 0" }}>UGANDA CHRISTIAN UNIVERSITY</h1>
          <p style={{ color: "#D32F2F", fontWeight: 600, margin: 0 }}>A Centre of Excellence in the Heart of Africa</p>
          <p style={{ color: "#666", fontSize: 14, marginTop: 10 }}>Lost something on campus or found something that belongs to someone else? Report it and help it get back to its owner.</p>
          <h2 style={{ color: "#0B2C6B" }}>Do you have an account?</h2>
          <input value={lName} onChange={(e) => setLName(e.target.value)} placeholder="Your Full Name - e.g. John Okello" /><br /><br />
          <input value={lEmail} onChange={(e) => setLEmail(e.target.value)} placeholder="Student Email - e.g. john@students.ucu.ac.ug" /><br /><br />
          <input value={lPass} onChange={(e) => setLPass(e.target.value)} type="password" placeholder="Password" /><br /><br />
          <button className="btn btn-blue" style={{ width: "100%", padding: 12 }} onClick={loginStudent}>Log In as Student</button>
          <p style={{ fontSize: 12, color: "#888" }}>Students MUST use UCU email: @ucu.ac.ug</p>
          <hr /><p>Don&apos;t have an account?</p>
          <button className="btn btn-red" style={{ width: "100%", padding: 12 }} onClick={() => setPage("register")}>Create an account</button>
          <br /><br />
          <button className="btn btn-white" style={{ width: "100%", padding: 12, color: "#0B2C6B", border: "2px solid #0B2C6B" }} onClick={() => setPage("adminlogin")}>Staff Login</button>
        </div></div>
      )}

      {page === "adminlogin" && (
        <div><div className="box box-small" style={{ textAlign: "center" }}>
          <img src="/logo.png" style={{ height: 70 }} alt="ucu" />
          <h2 style={{ color: "#D32F2F" }}>Staff Login</h2>
          <p style={{ fontSize: 13, color: "#666" }}>Staff only.</p>
          <input value={aEmail} onChange={(e) => setAEmail(e.target.value)} placeholder="Staff Email" /><br /><br />
          <input value={aPass} onChange={(e) => setAPass(e.target.value)} type="password" placeholder="Staff Password" /><br /><br />
          <button className="btn btn-red" style={{ width: "100%", padding: 12 }} onClick={loginAdmin}>Sign In as Staff</button><br /><br />
          <button className="btn btn-white" style={{ width: "100%" }} onClick={() => setPage("login")}>Back to Student Login</button>
        </div></div>
      )}

      {page === "register" && (
        <div><div className="box box-small" style={{ textAlign: "center" }}>
          <img src="/logo.png" style={{ height: 70 }} alt="ucu" />
          <h2 style={{ color: "#0B2C6B" }}>Create an account</h2>
          <input value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="Your Full Name" /><br /><br />
          <input value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="Student Email - @ucu.ac.ug" /><br /><br />
          <input value={regPass} onChange={(e) => setRegPass(e.target.value)} type="password" placeholder="Password" /><br /><br />
          <button className="btn btn-red" style={{ width: "100%", padding: 12 }} onClick={register}>Create an account</button>
          <p>Already have an account? <b onClick={() => setPage("login")} style={{ color: "#0B2C6B", cursor: "pointer" }}>Log In</b></p>
        </div></div>
      )}

      {page === "home" && (
        <main>
          <div className="hero">
            <img src="/logo.png" alt="ucu" />
            <h1>UGANDA CHRISTIAN UNIVERSITY</h1>
            <p className="sub">A Centre of Excellence in the Heart of Africa — ARUA CAMPUS</p>
            <div className="welcome-box">Welcome, {user && user.name}! </div>
            <p style={{ color: "#333", fontSize: 17, textAlign: "left" }}>Lost something on campus or found something that belongs to someone else? Report it and help it get back to its owner.</p>
            <div style={{ display: "flex", gap: 10 }}><button className="btn btn-red" style={{ padding: "11px 22px" }} onClick={() => setPage("report")}>Report Lost Item</button><button className="btn btn-white" onClick={() => setPage("dashboard")}>My Reports</button></div>
          </div>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Bag, Laptop, Library..." style={{ marginTop: 16 }} />
          <div style={{ display: "flex", gap: 8, margin: "14px 0" }}><button className="btn btn-blue" onClick={() => setTypeFilter("All")}>All</button><button className="btn btn-red" onClick={() => setTypeFilter("Lost")}>Lost</button><button className="btn btn-white" onClick={() => setTypeFilter("Found")}>Found</button></div>
          <div className="grid">
            {filtered.map((i) => (
              <div className="card" key={i.id}>
                <img src={PHOTOS[i.category]} alt={i.title} />
                <div className="card-body">
                  <span className={i.type === "Lost" ? "badge badge-lost" : "badge badge-found"}>{i.type}</span>
                  <span className={i.status === "Returned" ? "badge badge-returned" : "badge badge-open"}>{i.status}</span>
                  <div className="card-title">{i.title}</div>
                  <p style={{ color: "#333", margin: "8px 0" }}>{i.category} • {i.location} • {i.date}</p>
                  <p style={{ color: "#111", margin: "8px 0" }}>{i.desc}</p>
                  <p style={{ fontSize: 12, color: "#888" }}>Reported by: {i.reporter}</p>
                  {!isAdmin && <button className="btn btn-blue" style={{ width: "100%" }} onClick={() => openClaim(i.id)}>Claim This Item</button>}
                  {isAdmin && i.status !== "Returned" && <button className="btn btn-red" style={{ width: "100%", marginTop: 6 }} onClick={() => setItems(items.map((x) => (x.id === i.id ? { ...x, status: "Returned" } : x)))}>Mark Returned</button>}
                </div>
              </div>
            ))}
          </div>
          {filtered.length === 0 && <p style={{ textAlign: "center", color: "#888" }}>No items yet. Be the first to report!</p>}
        </main>
      )}

      {page === "report" && (
        <main style={{ maxWidth: 700 }}>
          <button className="back" onClick={goHome}>Back</button>
          <h1 style={{ color: "#0B2C6B", fontSize: 32 }}>Report an item</h1>
          <div style={{ color: "#0B2C6B", fontWeight: 700, marginBottom: 12 }}>Reporting as: {user && user.name}</div>
          <div className="box" style={{ maxWidth: "100%", margin: 0 }}>
            <label>Was the item lost or found? <select value={rType} onChange={(e) => setRType(e.target.value)} style={{ width: "auto", display: "inline-block" }}><option>Lost</option><option>Found</option></select></label>
            <label>Item name<input value={rTitle} onChange={(e) => setRTitle(e.target.value)} placeholder="Item name - e.g. Black Bag" /></label>
            <label>Category <select value={rCat} onChange={(e) => setRCat(e.target.value)}>{CATS.map((c) => (<option key={c}>{c}</option>))}</select></label>
            <label>Campus location / Place <select value={rLoc} onChange={(e) => setRLoc(e.target.value)}>{LOCS.map((c) => (<option key={c}>{c}</option>))}</select></label>
            <label>Date<input value={rDate} onChange={(e) => setRDate(e.target.value)} type="date" /></label>
            <div style={{ textAlign: "center", background: "#F4F7FB", padding: 10, borderRadius: 10, marginBottom: 14 }}><p style={{ fontSize: 12, color: "#0B2C6B", margin: 0 }}>Automatic photo for this category:</p><img src={PHOTOS[rCat]} style={{ width: 140, height: 90, objectFit: "cover", borderRadius: 8, marginTop: 6 }} alt="preview" /></div>
            <label>Public description<span><br />Everyone can see this. Do not include contact details.</span><textarea value={rDesc} onChange={(e) => setRDesc(e.target.value)} placeholder="Its a black back bag with a teddybear inside" style={{ minHeight: 90 }}></textarea></label>
            <label>Photo (optional)<br /><input type="file" accept="image/*" style={{ padding: 6 }} /><span>Automatic photo will be used if you don&apos;t choose one.</span></label>
            <button className="btn btn-blue" style={{ width: "100%", padding: 13, fontSize: 16 }} onClick={submitReport}>Submit Report</button>
          </div>
        </main>
      )}

      {page === "claim" && claimingItem && (
        <main style={{ maxWidth: 700 }}>
          <button className="back" onClick={goHome}>Back to Browse</button>
          <h1 style={{ color: "#0B2C6B", fontSize: 32 }}>Claim This Item</h1>
          <p style={{ color: "#666" }}>Tell Admin why this item is yours. Only Admin will see your details.</p>
          <div className="box" style={{ maxWidth: "100%", margin: 0 }}>
            <div className="detail"><b>Item you are claiming:</b><div><b>{claimingItem.title}</b> - {claimingItem.category} - {claimingItem.location} - {claimingItem.date} - {claimingItem.type} - {claimingItem.status}<br /><span style={{ color: "#555" }}>{claimingItem.desc}</span></div></div>
            <label>Your Full Name<input value={cName} onChange={(e) => setCName(e.target.value)} placeholder="Your Full Name" /></label>
            <label>Your Student Email<input value={cEmail} onChange={(e) => setCEmail(e.target.value)} placeholder="Student Email - @ucu.ac.ug" /></label>
            <label>Date You Lost / Found It<input value={cDate} onChange={(e) => setCDate(e.target.value)} type="date" /></label>
            <label>Place You Lost / Found It<input value={cPlace} onChange={(e) => setCPlace(e.target.value)} placeholder="e.g. Chapel, Library" /></label>
            <label>Proof / Details of the Item<span><br />Describe colour, contents, marks.</span><textarea value={cProof} onChange={(e) => setCProof(e.target.value)} placeholder="e.g. My bag is black, has a teddybear inside..." style={{ minHeight: 90 }}></textarea></label>
            <button className="btn btn-red" style={{ width: "100%", padding: 13, fontSize: 16 }} onClick={submitClaim}>Submit Claim for Admin Preview</button>
          </div>
        </main>
      )}

      {page === "dashboard" && (
        <main>
          <h2 style={{ color: "#0B2C6B" }}>Dashboard - My Reports</h2>
          <div style={{ color: "#0B2C6B", fontWeight: 700 }}>Welcome, {user && user.name}!</div>
          <p>Total: {items.length} | Lost: {items.filter((i) => i.type === "Lost").length} | Found: {items.filter((i) => i.type === "Found").length} | Returned: {items.filter((i) => i.status === "Returned").length} | Claims: {claims.length}</p>
          <div>
            {items.map((i) => (
              <div key={i.id} style={{ background: "white", padding: 12, borderRadius: 10, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ display: "flex", gap: 10, alignItems: "center" }}><img src={PHOTOS[i.category]} style={{ width: 50, height: 35, objectFit: "cover", borderRadius: 6 }} alt="" /><span><b>{i.title}</b> - {i.category} - {i.type} - {i.status} - {i.location} - {i.date}</span></span>
                <span style={{ color: "#D32F2F", fontWeight: 700 }}>{i.reporter}</span>
              </div>
            ))}
          </div>
          <h3 style={{ color: "#0B2C6B" }}>My Claims</h3>
          <p style={{ color: "#666", fontSize: 14 }}>{isAdmin ? "You are Staff - you see ALL claims. Click Approve or Reject." : "Your claims are private - other students cannot see them. Only Staff can see them."}</p>
          <div>
            {visibleClaims.length ? visibleClaims.map((c) => (
              <div key={c.id} style={{ background: "white", border: "2px solid #0B2C6B", padding: 14, borderRadius: 12, marginBottom: 12 }}>
                <b>Claim for: {c.itemTitle} ({c.itemCategory} - {c.itemLocation} - {c.itemDate})</b> <span className={c.status === "Approved" ? "badge badge-approved" : c.status === "Rejected" ? "badge badge-rejected" : "badge badge-pending"}>{c.status}</span><br />
                <b>Name:</b> {c.name}<br />
                <b>Email:</b> {c.email}<br />
                <b>Date Lost/Found:</b> {c.date}<br />
                <b>Place:</b> {c.place}<br />
                <b>Proof / Details:</b> {c.proof}<br />
                {isAdmin && c.status === "Pending" && <div style={{ display: "flex", gap: 8, marginTop: 10 }}><button className="btn btn-green" onClick={() => approveClaim(c.id)}>Approve Claim</button><button className="btn btn-red" onClick={() => rejectClaim(c.id)}>Reject Claim</button></div>}
                {!isAdmin && <p style={{ color: "#666", fontSize: 13 }}>Status: {c.status} - Wait for Staff to approve</p>}
              </div>
            )) : <p style={{ color: "#888" }}>No claims yet.</p>}
          </div>
        </main>
      )}

      <footer>UCU Arua Campus • Lost &amp; Found • Blue • White • Red • © 2026<br /><span className="staff-link" onClick={() => setPage("adminlogin")}>Staff</span></footer>
    </div>
  );
}