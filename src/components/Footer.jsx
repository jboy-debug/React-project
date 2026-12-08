import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div><h4>J Autos</h4><p>New and used luxury vehicles, SUVs, sports cars and everyday drives.</p></div>
        <div><h4>Explore</h4><Link to="/inventory">Inventory</Link><Link to="/finance">Finance calculator</Link><Link to="/book">Book a test drive</Link></div>
        <div><h4>Visit</h4><p>12 Regent Avenue, Lagos<br />Mon–Sat 9:00–18:00</p><p>+234 800 000 0000</p></div>
      </div>
      <p className="copy">© {new Date().getFullYear()} J Autos. All rights reserved.</p>
    </footer>
  );
}
