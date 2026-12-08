import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useStore } from "../context/Store.jsx";
import CarImage from "../components/CarImage.jsx";
import Empty from "../components/Empty.jsx";
import VehicleCard, { money } from "../components/VehicleCard.jsx";
export default function VehicleDetails() {
  const { id } = useParams();
  const { vehicles, wishlist, toggleWish } = useStore();
  const [i, setI] = useState(0);
  const car = vehicles.find((v) => v.id === +id);
  if (!car) return <section className="wrap section"><Empty title="Vehicle not found" text="It may have been removed."><Link className="btn small" to="/inventory">Back to inventory</Link></Empty></section>;
  const similar = vehicles.filter((v) => v.id !== car.id && v.available && (v.type === car.type || v.brand === car.brand)).slice(0, 3);
  const saved = wishlist.includes(car.id);
  const specs = [["Year", car.year], ["Mileage", `${car.mileage.toLocaleString()} mi`], ["Engine", car.engine], ["Transmission", car.transmission], ["Fuel", car.fuel], ["Condition", car.condition], ["Exterior", car.exterior], ["Interior", car.interior]];
  return (
    <section className="wrap section detail">
      <div>
        <CarImage className="main-img" src={car.images[i]} alt={`${car.brand} ${car.model}`} />
        <div className="thumbs">{car.images.map((s, n) => <button key={n} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Photo ${n + 1}`}><CarImage src={s} alt={`View ${n + 1}`} /></button>)}</div>
      </div>
      <div>
        <p className="muted">{car.brand} · <span className={car.available ? "ok-t" : "sold-t"}>{car.available ? "Available" : "Sold"}</span></p>
        <h1>{car.model}</h1>
        <p className="price big">{money(car.price)}</p>
        <dl className="specs">{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="actions">
          <Link className="btn" to={`/book?car=${car.id}`}>Book a Test Drive</Link>
          <Link className="btn ghost" to={`/contact?car=${car.id}`}>Enquire Now</Link>
          <button className="btn ghost" onClick={() => toggleWish(car.id)}>{saved ? "Remove from Wishlist" : "Add to Wishlist"}</button>
          <Link className="btn ghost" to="/finance" state={{ price: car.price }}>Estimate payments</Link>
        </div>
      </div>
      {similar.length > 0 && <div className="full"><h2>You may also like</h2><div className="grid">{similar.map((c) => <VehicleCard key={c.id} car={c} />)}</div></div>}
    </section>
  );
}
