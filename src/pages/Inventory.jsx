import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useStore } from "../context/Store.jsx";
import VehicleCard from "../components/VehicleCard.jsx";
import Empty from "../components/Empty.jsx";
import Loader from "../components/Loader.jsx";
const init = { q: "", brand: "", price: "", year: "", trans: "", sort: "" };
const ranges = { "": [0, 1e12], low: [0, 50000], mid: [50000, 150000], high: [150000, 1e12] };
export default function Inventory() {
  const { vehicles, loading } = useStore();
  const [params] = useSearchParams();
  const [f, setF] = useState({ ...init, q: params.get("q") || "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const brands = [...new Set(vehicles.map((v) => v.brand))].sort();
  const years = [...new Set(vehicles.map((v) => v.year))].sort((a, b) => b - a);
  const list = useMemo(() => {
    const q = f.q.trim().toLowerCase(); const [lo, hi] = ranges[f.price];
    let r = vehicles.filter((v) => (!q || `${v.brand} ${v.model}`.toLowerCase().includes(q)) && (!f.brand || v.brand === f.brand) && (!f.year || v.year === +f.year) && (!f.trans || v.transmission === f.trans) && v.price >= lo && v.price < hi);
    if (f.sort === "asc") r = [...r].sort((a, b) => a.price - b.price);
    if (f.sort === "desc") r = [...r].sort((a, b) => b.price - a.price);
    return r;
  }, [vehicles, f]);
  return (
    <section className="wrap section">
      <h1>Inventory</h1>
      <div className="filters">
        <input type="search" placeholder="Search name or model" value={f.q} onChange={set("q")} aria-label="Search" />
        <select value={f.brand} onChange={set("brand")} aria-label="Brand"><option value="">All brands</option>{brands.map((b) => <option key={b}>{b}</option>)}</select>
        <select value={f.price} onChange={set("price")} aria-label="Price"><option value="">Any price</option><option value="low">Under $50k</option><option value="mid">$50k–$150k</option><option value="high">$150k+</option></select>
        <select value={f.year} onChange={set("year")} aria-label="Year"><option value="">Any year</option>{years.map((y) => <option key={y}>{y}</option>)}</select>
        <select value={f.trans} onChange={set("trans")} aria-label="Transmission"><option value="">Any transmission</option><option>Automatic</option><option>Manual</option></select>
        <select value={f.sort} onChange={set("sort")} aria-label="Sort"><option value="">Sort by</option><option value="asc">Price: low to high</option><option value="desc">Price: high to low</option></select>
      </div>
      {loading ? <Loader /> : list.length ? <div className="grid">{list.map((c) => <VehicleCard key={c.id} car={c} />)}</div>
        : <Empty title="No vehicles match" text="Loosen a filter or clear the search to see more cars."><button className="btn small" onClick={() => setF(init)}>Clear filters</button></Empty>}
    </section>
  );
}
