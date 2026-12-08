import { Link } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { useStore } from "../context/Store.jsx";
import Empty from "../components/Empty.jsx";
import CarImage from "../components/CarImage.jsx";
import { money } from "../components/VehicleCard.jsx";
const rows = [["Price", (c) => money(c.price)], ["Year", (c) => c.year], ["Mileage", (c) => `${c.mileage.toLocaleString()} mi`], ["Engine", (c) => c.engine], ["Transmission", (c) => c.transmission], ["Fuel", (c) => c.fuel], ["Condition", (c) => c.condition], ["Status", (c) => (c.available ? "Available" : "Sold")]];
export default function Compare() {
  const { vehicles, compare, toggleCompare, setCompare } = useStore();
  const cars = compare.map((id) => vehicles.find((v) => v.id === id)).filter(Boolean);
  return (
    <section className="wrap section">
      <div className="row"><h1>Compare vehicles</h1>{cars.length > 0 && <button className="btn small ghost" onClick={() => setCompare([])}>Clear all</button>}</div>
      {cars.length < 2 ? <Empty title={cars.length ? "Add one more car" : "Nothing to compare yet"} text="Tap the compare icon on up to 3 cars in the inventory."><Link className="btn small" to="/inventory">Browse inventory</Link></Empty> :
        <div className="table-wrap"><table className="cmp-table"><tbody>
          <tr><th></th>{cars.map((c) => <td key={c.id}><CarImage src={c.images[0]} alt={c.model} /><strong>{c.brand} {c.model}</strong><br /><button className="link" onClick={() => toggleCompare(c.id)}><FiX /> Remove</button> · <Link className="link" to={`/inventory/${c.id}`}>Details</Link></td>)}</tr>
          {rows.map(([l, f]) => <tr key={l}><th>{l}</th>{cars.map((c) => <td key={c.id}>{f(c)}</td>)}</tr>)}
        </tbody></table></div>}
    </section>
  );
}
