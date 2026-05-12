import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{
      background: "white",
      borderRadius: "10px",
      padding: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      transition: "0.3s",
      cursor: "pointer"
    }}
    onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.03)"}
    onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
    >

      <img
        src={product.image}
        style={{
          width: "100%",
          height: "160px",
          objectFit: "cover",
          borderRadius: "8px"
        }}
      />

      <h4 style={{ margin: "10px 0 5px 0" }}>{product.name}</h4>

      <p style={{
        color: "green",
        fontWeight: "bold",
        margin: "0 0 10px 0"
      }}>
        ₹{product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        style={{
          width: "100%",
          padding: "8px",
          border: "none",
          background: "#ff9f00",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;