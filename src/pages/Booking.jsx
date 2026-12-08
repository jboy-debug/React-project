import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { useStore } from "../context/Store.jsx";
import Field from "../components/Field.jsx";
export default function Booking() {
  const [params] = useSearchParams();
  const { vehicles, addBooking } = useStore();
  const [f, setF] = useState({ name: "", email: "", phone: "", carId: params.get("car") || "", date: "", time: "", message: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const validate = () => {
    const e = {}; const today = new Date().toISOString().slice(0, 10);
    if (f.name.trim().length < 2) e.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
    if (!/^[+\d][\d\s-]{6,}$/.test(f.phone)) e.phone = "Enter a valid phone number.";
    if (!f.carId) e.carId = "Choose a vehicle.";
    if (!f.date || f.date < today) e.date = "Pick today or a future date.";
    if (!f.time) e.time = "Choose a time.";
    return e;
  };
  const submit = (ev) => {
    ev.preventDefault(); const e = validate(); setErrors(e);
    if (Object.keys(e).length) return;
    const car = vehicles.find((v) => v.id === +f.carId);
    const b = { ...f, car: `${car.brand} ${car.model}` };
    addBooking(b); setDone(b);
  };
  if (done) return (
    <section className="wrap section narrow"><div className="empty ok-box"><FiCheckCircle size={40} /><h2>Booking request saved</h2>
      <p>{done.name}, your {done.car} test drive request for {done.date} at {done.time} has been saved on this device.</p>
      <Link className="btn small" to="/inventory">Back to inventory</Link></div></section>
  );
  return (
    <section className="wrap section narrow">
      <h1>Book a test drive</h1>
      <form className="form" onSubmit={submit} noValidate>
        <Field label="Full name" error={errors.name}><input value={f.name} onChange={set("name")} /></Field>
        <Field label="Email" error={errors.email}><input type="email" value={f.email} onChange={set("email")} /></Field>
        <Field label="Phone" error={errors.phone}><input type="tel" value={f.phone} onChange={set("phone")} /></Field>
        <Field label="Vehicle" error={errors.carId}><select value={f.carId} onChange={set("carId")}><option value="">Select a vehicle</option>{vehicles.filter((v) => v.available).map((v) => <option key={v.id} value={v.id}>{v.brand} {v.model} ({v.year})</option>)}</select></Field>
        <div className="two"><Field label="Preferred date" error={errors.date}><input type="date" value={f.date} onChange={set("date")} /></Field>
          <Field label="Preferred time" error={errors.time}><input type="time" value={f.time} onChange={set("time")} /></Field></div>
        <Field label="Message (optional)"><textarea rows="4" value={f.message} onChange={set("message")} /></Field>
        <button className="btn" type="submit">Request test drive</button>
      </form>
    </section>
  );
}
