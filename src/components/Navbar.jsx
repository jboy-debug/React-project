import { useState } from "react";
import { FiMenu, FiX, FiHeart } from "react-icons/fi";
import { NavLink, Link } from "react-router-dom";
import { useStore } from "../context/Store.jsx";
const links = [["/", "Home"], ["/inventory", "Inventory"], ["/about", "About Us"], ["/services", "Services"], ["/contact", "Contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { wishlist, compare } = useStore();
  const close = () => setOpen(false);
  return (
    <header className="nav">
      <Link to="/" className="logo" onClick={close}><span className="mark">J</span>J Autos</Link>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
      <nav className={open ? "open" : ""}>
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} onClick={close}>{label}</NavLink>)}
        <NavLink to="/finance" onClick={close}>Finance</NavLink>
        <NavLink to="/compare" onClick={close}>Compare ({compare.length})</NavLink>
        <NavLink to="/wishlist" onClick={close}><FiHeart /> Wishlist ({wishlist.length})</NavLink>
        <NavLink to="/admin" onClick={close}>Admin</NavLink>
      </nav>
    </header>
  );
}
