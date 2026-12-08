import { Link } from "react-router-dom";
import { useStore } from "../context/Store.jsx";
import VehicleCard from "../components/VehicleCard.jsx";
import Empty from "../components/Empty.jsx";
export default function Wishlist() {
  const { vehicles, wishlist } = useStore();
  const saved = vehicles.filter((v) => wishlist.includes(v.id));
  return (
    <section className="wrap section">
      <h1>Your wishlist</h1>
      {saved.length ? <div className="grid">{saved.map((c) => <VehicleCard key={c.id} car={c} />)}</div>
        : <Empty title="Nothing saved yet" text="Tap the heart on any car to keep it here."><Link className="btn small" to="/inventory">Browse inventory</Link></Empty>}
    </section>
  );
}
