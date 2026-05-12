import { useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2 style={{ padding: "20px" }}>Product not found</h2>;
  }

  return (
    <div style={{
      display: "flex",
      padding: "30px",
      gap: "40px"
    }}>

      {/* IMAGE */}
      <div>
        <img
          src={product.image}
          style={{
            width: "350px",
            height: "350px",
            objectFit: "cover",
            borderRadius: "10px"
          }}
        />
      </div>

      {/* DETAILS */}
      <div>
        <h1>{product.name}</h1>

        <p style={{
          fontSize: "20px",
          color: "green",
          fontWeight: "bold"
        }}>
          ₹{product.price}
        </p>

        <p>
          <b>Category:</b> {product.category}
        </p>

        <p>
          <b>Type:</b> {product.subCategory}
        </p>

        <p style={{ maxWidth: "400px", color: "#555" }}>
          This is a high quality product from StyleNest.  
          Best in class design and comfort. Limited stock available!
        </p>

        <button
          onClick={() => addToCart(product)}
          style={{
            marginTop: "20px",
            padding: "12px 20px",
            background: "#ff9f00",
            border: "none",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default ProductDetails;