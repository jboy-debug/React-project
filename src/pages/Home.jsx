import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import { useStore } from "../context/Store.jsx";
import VehicleCard from "../components/VehicleCard.jsx";
import Loader from "../components/Loader.jsx";
const why = [["Inspected to 150 points", "Every used car is checked by certified technicians before it reaches the floor."], ["Transparent pricing", "The price on the card is the price we quote, with no hidden fees."], ["Finance in minutes", "Estimate payments, then work with our team on the right plan."], ["Support after the sale", "Servicing, warranty help and trade-ins stay with one team."]];
const quotes = [["Amara O.", "Bought my first Porsche here. No pressure, straight answers."], ["David K.", "The trade-in valuation was fair and the paperwork took one afternoon."], ["Lola A.", "Booked a test drive on Monday and drove home in the G-Class by Friday."]];
export default function Home() {
  const { vehicles, loading } = useStore();
  const [q, setQ] = useState(""); const nav = useNavigate();
  const featured = vehicles.filter((v) => v.available).slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Drive the car you’ve been saving for.</h1>
          <p>New and used luxury, SUVs, sports cars and daily drivers, all inspected and priced openly.</p>
          <Link to="/inventory" className="btn">Explore Our Cars</Link>
          <form className="hero-search" onSubmit={(e) => { e.preventDefault(); nav(`/inventory?q=${encodeURIComponent(q)}`); }}><FiSearch /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search Porsche, G 63, Camry..." aria-label="Search cars" /></form>
        </div>
      </section>
      <section className="wrap section">
        <h2>Featured vehicles</h2>
        {loading ? <Loader /> : <div className="grid">{featured.map((c) => <VehicleCard key={c.id} car={c} />)}</div>}
      </section>
      <section className="band"><div className="wrap section">
        <h2>Why choose J Autos</h2>
        <div className="grid four">{why.map(([t, d]) => <div className="tile" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>
      <section className="wrap section">
        <h2>What customers say</h2>
        <div className="grid">{quotes.map(([n, q]) => <blockquote className="tile" key={n}><p>“{q}”</p><cite>{n}</cite></blockquote>)}</div>
      </section>
    </>
  );
}
