import { createContext, useContext, useEffect, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { SEED } from "../data/vehicles.js";
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);
export function StoreProvider({ children }) {
  const [vehicles, setVehicles] = useLocalStorage("jm_vehicles_v2", SEED);
  const [wishlist, setWishlist] = useLocalStorage("jm_wishlist", []);
  const [compare, setCompare] = useLocalStorage("jm_compare", []);
  const [bookings, setBookings] = useLocalStorage("jm_bookings", []);
  const [enquiries, setEnquiries] = useLocalStorage("jm_enquiries", []);
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 500); return () => clearTimeout(t); }, []);
  const toggleWish = (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  const toggleCompare = (id) => setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? c : [...c, id]));
  const addBooking = (b) => setBookings((l) => [{ ...b, id: Date.now() }, ...l]);
  const addEnquiry = (e) => setEnquiries((l) => [{ ...e, id: Date.now() }, ...l]);
  return <Ctx.Provider value={{ vehicles, setVehicles, wishlist, toggleWish, compare, setCompare, toggleCompare, bookings, addBooking, enquiries, addEnquiry, loading }}>{children}</Ctx.Provider>;
}
