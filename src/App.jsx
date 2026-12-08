import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Inventory from "./pages/Inventory.jsx";
import VehicleDetails from "./pages/VehicleDetails.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Booking from "./pages/Booking.jsx";
import Finance from "./pages/Finance.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import Admin from "./pages/Admin.jsx";
import Compare from "./pages/Compare.jsx";
export default function App() {
  
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
    const n = pathname.split("/")[1];
    document.title = `${n ? n[0].toUpperCase() + n.slice(1) + " | " : ""}J Autos`;
  }, [pathname]);
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/inventory/:id" element={<VehicleDetails />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/book" element={<Booking />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<section className="wrap empty"><h2>Page not found</h2><p>Check the address or head back home.</p></section>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
