// src/pages/Products.jsx
import { useState } from "react";
import { products, categories } from "../data/products";
import ProductCard from "../components/productCard";

export default function Products() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = cat === "All" || p.category === cat;
    return matchSearch && matchCat;
  });

  return (
    <div className="page products-page">
      <div className="products-page-header">
        <h1>All Products</h1>
        <p>Browse our complete collection of premium essentials.</p>
      </div>

      <div className="products-controls">
        <div className="search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="cat-tabs">
          {categories.map((c) => (
            <button
              key={c}
              className={`cat-tab ${cat === c ? "active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No products found for "{search}"</p>
          <button onClick={() => { setSearch(""); setCat("All"); }}>Clear Search</button>
        </div>
      ) : (
        <div className="products-grid products-grid--wide">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
