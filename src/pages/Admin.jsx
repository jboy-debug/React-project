import { useState } from "react";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import { useStore } from "../context/Store.jsx";
import { money } from "../components/VehicleCard.jsx";
import Field from "../components/Field.jsx";
import { img, SEED } from "../data/vehicles.js";
const USER = "admin", PASS = "jautos2026";
const blank = { image: "", brand: "", model: "", type: "Luxury", year: 2024, price: "", mileage: 0, transmission: "Automatic", engine: "", fuel: "Petrol", exterior: "", interior: "", condition: "New", available: true };
export default function Admin() {
  const { vehicles, setVehicles, bookings, enquiries } = useStore();
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("jm_admin") === "1");
  const [un, setUn] = useState(""); const [pw, setPw] = useState(""); const [pwErr, setPwErr] = useState(false);
  const [form, setForm] = useState(null); const [err, setErr] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const login = (e) => { e.preventDefault(); if (un.trim().toLowerCase() === USER && pw === PASS) { sessionStorage.setItem("jm_admin", "1"); setAuthed(true); } else setPwErr(true); };
  const save = (e) => {
    e.preventDefault();
    if (!form.brand.trim() || !form.model.trim() || !(+form.price > 0)) return setErr("Brand, model and a price above zero are required.");
    const { image, ...rest } = form;
    const id = rest.id || Date.now();
    const base = rest.images?.length ? rest.images : [img(id), img(id + 1), img(id + 2)];
    const car = { ...rest, id, year: +rest.year, price: +rest.price, mileage: +rest.mileage, images: image ? [image, ...base.slice(1)] : base };
    setVehicles(rest.id ? vehicles.map((v) => (v.id === id ? car : v)) : [car, ...vehicles]);
    setForm(null); setErr("");
  };
  const del = (v) => window.confirm(`Delete ${v.brand} ${v.model}?`) && setVehicles(vehicles.filter((x) => x.id !== v.id));
  const toggle = (v) => setVehicles(vehicles.map((x) => (x.id === v.id ? { ...x, available: !x.available } : x)));
  if (!authed) return (
    <section className="wrap section narrow"><h1>Admin sign in</h1>
      <form className="form" onSubmit={login}>
        <Field label="Username"><input value={un} autoComplete="username" onChange={(e) => { setUn(e.target.value); setPwErr(false); }} /></Field>
        <Field label="Password" error={pwErr && "Wrong username or password."}><input type="password" value={pw} autoComplete="current-password" onChange={(e) => { setPw(e.target.value); setPwErr(false); }} /></Field>
        <button className="btn" type="submit">Sign in</button>
      </form></section>
  );
  const avail = vehicles.filter((v) => v.available).length;
  const stats = [["Total vehicles", vehicles.length], ["Available", avail], ["Sold", vehicles.length - avail], ["Enquiries", enquiries.length]];
  return (
    <section className="wrap section">
      <h1>Admin dashboard</h1>
      <p className="muted">Data is stored in this browser. <button className="link" onClick={() => window.confirm("Reset all vehicle data?") && setVehicles(SEED)}>Reset vehicles</button></p>
      <div className="grid four">{stats.map(([l, n]) => <div className="tile stat" key={l}><strong>{n}</strong><span>{l}</span></div>)}</div>
      <div className="row"><h2>Vehicles</h2><button className="btn small" onClick={() => setForm({ ...blank })}><FiPlus /> Add vehicle</button></div>
      {form && (
        <form className="form panel" onSubmit={save}>
          <h3>{form.id ? "Edit vehicle" : "Add vehicle"}</h3>
          <div className="two"><Field label="Brand"><input value={form.brand} onChange={set("brand")} /></Field><Field label="Model"><input value={form.model} onChange={set("model")} /></Field></div>
          <div className="two"><Field label="Price ($)"><input type="number" value={form.price} onChange={set("price")} /></Field><Field label="Year"><input type="number" value={form.year} onChange={set("year")} /></Field></div>
          <div className="two"><Field label="Mileage"><input type="number" value={form.mileage} onChange={set("mileage")} /></Field>
            <Field label="Transmission"><select value={form.transmission} onChange={set("transmission")}><option>Automatic</option><option>Manual</option></select></Field></div>
          <Field label="Photo URL (optional)"><input value={form.image || ""} onChange={set("image")} placeholder="https://..." /></Field>
          <Field label="Engine"><input value={form.engine} onChange={set("engine")} /></Field>
          <Field label="Exterior"><input value={form.exterior} onChange={set("exterior")} /></Field>
          <Field label="Interior"><input value={form.interior} onChange={set("interior")} /></Field>
          {err && <em className="err">{err}</em>}
          <div className="actions"><button className="btn small" type="submit">Save vehicle</button><button type="button" className="btn small ghost" onClick={() => { setForm(null); setErr(""); }}>Cancel</button></div>
        </form>)}
      <div className="table-wrap"><table><thead><tr><th>Vehicle</th><th>Year</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{vehicles.map((v) => <tr key={v.id}><td>{v.brand} {v.model}</td><td>{v.year}</td><td>{money(v.price)}</td>
          <td><button className={`tag ${v.available ? "ok" : "sold"}`} onClick={() => toggle(v)} title="Toggle availability">{v.available ? "Available" : "Sold"}</button></td>
          <td className="acts"><button aria-label="Edit" onClick={() => setForm({ ...v, image: v.images?.[0] || "" })}><FiEdit2 /></button><button aria-label="Delete" onClick={() => del(v)}><FiTrash2 /></button></td></tr>)}</tbody></table></div>
      <h2>Recent bookings</h2>
      {bookings.length ? <div className="table-wrap"><table><thead><tr><th>Customer</th><th>Vehicle</th><th>Date</th><th>Time</th></tr></thead><tbody>{bookings.slice(0, 8).map((b) => <tr key={b.id}><td>{b.name}</td><td>{b.car}</td><td>{b.date}</td><td>{b.time}</td></tr>)}</tbody></table></div> : <p className="muted">No bookings yet. Test-drive requests will appear here.</p>}
      <h2>Recent enquiries</h2>
      {enquiries.length ? <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Vehicle</th></tr></thead><tbody>{enquiries.slice(0, 8).map((q) => <tr key={q.id}><td>{q.name}</td><td>{q.email}</td><td>{q.car}</td></tr>)}</tbody></table></div> : <p className="muted">No enquiries yet.</p>}
    </section>
  );
}
