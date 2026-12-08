import { FiCheck, FiShield, FiEye, FiHeart, FiAward } from "react-icons/fi";
import CarImage from "../components/CarImage.jsx";
import { img } from "../data/vehicles.js";
const values = [[FiShield, "Integrity", "Honest condition reports and clear pricing."], [FiEye, "Transparency", "Full service history shared before you buy."], [FiHeart, "Care", "Your time is respected, with no pressure."], [FiAward, "Excellence", "Only cars we would drive ourselves."]];
const trust = ["150-point inspection on every used vehicle", "Verified mileage and ownership history", "7-day exchange window on used cars", "Independent customer reviews on every sale"];
export default function About() {
  return (
    <section className="wrap section">
      <h1>About J Autos</h1>
      <div className="two-col"><div><p>Founded in 2009, J Autos started as a three-car showroom with one rule: tell customers the truth about every vehicle. Today we sell new and used luxury cars, SUVs, sports cars and dependable everyday vehicles.</p>
        <h3>Mission</h3><p>Make buying a premium car clear, fair and enjoyable.</p><h3>Vision</h3><p>Be the dealership people recommend to family.</p></div>
        <CarImage className="rounded" src={img(2)} alt="J Autos showroom" /></div>
      <h2>Our values</h2>
      <div className="grid four">{values.map(([I, t, d]) => <div className="tile" key={t}><I size={26} className="gold" /><h3>{t}</h3><p>{d}</p></div>)}</div>
      <h2>Why trust us</h2>
      <ul className="ticks">{trust.map((t) => <li key={t}><FiCheck className="gold" /> {t}</li>)}</ul>
    </section>
  );
}
