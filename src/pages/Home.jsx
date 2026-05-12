import { useState } from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home({ search }) {
  const [selected, setSelected] = useState("All");

  const filtered = products.filter((p) => {
    const matchCategory =
      selected === "All" ||
      p.category === selected ||
      p.subCategory === selected;

    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div style={{
      display: "flex",
      padding: "15px",
      gap: "15px"
    }}>

      {/* SIDEBAR */}
      <aside style={{
        width: "240px",
        background: "white",
        padding: "15px",
        borderRadius: "8px",
        height: "fit-content",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
      }}>
        <h3>Categories</h3>

        <p onClick={() => setSelected("All")} style={{ cursor: "pointer" }}>🏠 All</p>

        <h4>Fashion</h4>
        <p onClick={() => setSelected("Men")} style={{ cursor: "pointer" }}>👕 Men</p>
        <p onClick={() => setSelected("Women")} style={{ cursor: "pointer" }}>👗 Women</p>

        <h4>Electronics</h4>
        <p onClick={() => setSelected("Mobile")} style={{ cursor: "pointer" }}>📱 iPhone</p>
        <p onClick={() => setSelected("Audio")} style={{ cursor: "pointer" }}>🎧 AirPods</p>
        <p onClick={() => setSelected("Wearable")} style={{ cursor: "pointer" }}>⌚ Smartwatch</p>

        <h4>Accessories</h4>
        <p onClick={() => setSelected("Jewellery")} style={{ cursor: "pointer" }}>💍 Jewellery</p>
        <p onClick={() => setSelected("Hair")} style={{ cursor: "pointer" }}>💇 Hair Clips</p>
        <p onClick={() => setSelected("Bags")} style={{ cursor: "pointer" }}>👜 Bags</p>
      </aside>

      {/* PRODUCTS GRID */}
      <main style={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "15px"
      }}>
        {filtered.length > 0 ? (
          filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))
        ) : (
          <h3>No products found</h3>
        )}
      </main>

    </div>
  );
}

export default Home;