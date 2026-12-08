import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiPhone, FiMail, FiMapPin, FiClock, FiCheckCircle } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { useStore } from "../context/Store.jsx";
import Field from "../components/Field.jsx";
export default function Contact() {
  const [params] = useSearchParams();
  const { vehicles, addEnquiry } = useStore();
  const car = vehicles.find((v) => v.id === +params.get("car"));
  const [f, setF] = useState({ name: "", email: "", message: car ? `I'm interested in the ${car.brand} ${car.model}.` : "" });
  const [errors, setErrors] = useState({}); const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (ev) => {
    ev.preventDefault(); const e = {};
    if (f.name.trim().length < 2) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
    if (f.message.trim().length < 10) e.message = "Write at least 10 characters.";
    setErrors(e); if (Object.keys(e).length) return;
    addEnquiry({ ...f, car: car ? `${car.brand} ${car.model}` : "General" }); setSent(true);
  };
  return (
    <section className="wrap section">
      <h1>Contact us</h1>
      <div className="two-col">
        {sent ? <div className="empty ok-box"><FiCheckCircle size={40} /><h3>Enquiry saved</h3><p>Your message has been saved on this device.</p></div> :
          <form className="form" onSubmit={submit} noValidate>
            <Field label="Name" error={errors.name}><input value={f.name} onChange={set("name")} /></Field>
            <Field label="Email" error={errors.email}><input type="email" value={f.email} onChange={set("email")} /></Field>
            <Field label="Message" error={errors.message}><textarea rows="5" value={f.message} onChange={set("message")} /></Field>
            <button className="btn" type="submit">Send enquiry</button>
          </form>}
        <div className="info">
          <p><FiPhone /> +234 800 000 0000</p><p><FiMail /> hello@jautos.example</p>
          <p><FiMapPin /> 12 Regent Avenue, Lagos</p><p><FiClock /> Mon–Sat 9:00–18:00, Sun closed</p>
          <div className="social">{[[FaFacebookF, "Facebook"], [FaInstagram, "Instagram"], [FaXTwitter, "X"], [FaYoutube, "YouTube"]].map(([I, n]) => <a key={n} href="#" aria-label={n} onClick={(e) => e.preventDefault()}><I /></a>)}</div>
          <div className="map"><FiMapPin size={28} /><span>Map placeholder</span></div>
        </div>
      </div>
    </section>
  );
}
