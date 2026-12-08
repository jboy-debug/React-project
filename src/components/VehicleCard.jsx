import { Link } from "react-router-dom";
import { FiHeart, FiColumns } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import CarImage from "./CarImage.jsx";
import { useStore } from "../context/Store.jsx";
export const money = (n) => "$" + Number(n).toLocaleString();
export default function VehicleCard({ car }) {
  const { wishlist, toggleWish, compare, toggleCompare } = useStore();
  const saved = wishlist.includes(car.id);
  return (
    <article className="card">
      <div className="card-img">
        <CarImage src={car.images[0]} alt={`${car.brand} ${car.model}`} />
        <button className={`cmp ${compare.includes(car.id) ? "on" : ""}`} aria-label="Compare" title="Compare (max 3)" onClick={() => toggleCompare(car.id)}><FiColumns /></button>
        <span className={`tag ${car.available ? "ok" : "sold"}`}>{car.available ? "Available" : "Sold"}</span>
        <button className={`heart ${saved ? "on" : ""}`} aria-label={saved ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWish(car.id)}>{saved ? <FaHeart /> : <FiHeart />}</button>
      </div>
      <div className="card-body">
        <h3>{car.brand} {car.model}</h3>
        <p className="muted">{car.year} · {car.transmission} · {car.condition}</p>
        <div className="card-foot"><strong className="price">{money(car.price)}</strong><Link className="btn small" to={`/inventory/${car.id}`}>View Details</Link></div>
      </div>
    </article>
  );
}
