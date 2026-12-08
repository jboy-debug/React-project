import { Link } from "react-router-dom";
import { FaCar, FaClipboardCheck, FaTools, FaExchangeAlt, FaHandHoldingUsd, FaHeadset } from "react-icons/fa";
const items = [[FaCar, "Vehicle sales", "New and used cars with clear history and pricing."], [FaClipboardCheck, "Vehicle inspection", "A 150-point check, with a written report you keep."], [FaTools, "Car maintenance", "Servicing and repairs by certified technicians."], [FaExchangeAlt, "Vehicle trade-in", "A fair valuation in under an hour."], [FaHandHoldingUsd, "Financing assistance", "Help comparing plans and preparing your application."], [FaHeadset, "After-sales support", "Warranty help and a direct line to your advisor."]];
export default function Services() {
  return (
    <section className="wrap section">
      <h1>Services</h1>
      <div className="grid">{items.map(([I, t, d]) => <div className="tile" key={t}><I size={28} className="gold" /><h3>{t}</h3><p>{d}</p></div>)}</div>
      <p><Link className="btn" to="/contact">Talk to our team</Link></p>
    </section>
  );
}
