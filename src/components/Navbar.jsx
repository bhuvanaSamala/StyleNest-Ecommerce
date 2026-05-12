import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar({ search, setSearch }) {
  const { cart } = useContext(CartContext);

  return (
    <header style={{
      background: "#2874f0",
      padding: "10px 20px",
      display: "flex",
      alignItems: "center",
      gap: "20px",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>

      {/* LOGO */}
      <h2 style={{ color: "white", margin: 0 }}>StyleNest</h2>

      {/* SEARCH */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for products, brands and more"
        style={{
          flex: 1,
          padding: "10px",
          borderRadius: "2px",
          border: "none",
          outline: "none"
        }}
      />

      {/* LINKS */}
      <div style={{
        display: "flex",
        gap: "15px",
        color: "white",
        alignItems: "center"
      }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
        <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
        <Link to="/signup" style={{ color: "white", textDecoration: "none" }}>Signup</Link>
        <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
          🛒 Cart ({cart.length})
        </Link>
      </div>

    </header>
  );
}

export default Navbar;