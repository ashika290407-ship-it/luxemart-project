// src/pages/shop.jsx
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { products, categories } from "../data/products";
import ProductCard from "../components/productCard";

export default function Shop() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initCat = params.get("cat") || "All";

  const [activeCategory, setActiveCategory] = useState(initCat);
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(500);

  useEffect(() => {
    const cat = new URLSearchParams(location.search).get("cat") || "All";
    setActiveCategory(cat);
  }, [location.search]);

  let filtered = products.filter((p) => {
    if (activeCategory !== "All" && p.category !== activeCategory) return false;
    if (p.price > maxPrice) return false;
    return true;
  });

  if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="page shop-page">
      <div className="shop-hero">
        <h1>The Collection</h1>
        <p>Timeless pieces, thoughtfully made.</p>
      </div>

      <div className="shop-layout">
        {/* SIDEBAR */}
        <aside className="shop-sidebar">
          <div className="sidebar-block">
            <h3 className="sidebar-heading">Category</h3>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`sidebar-filter ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
                <span className="filter-count">
                  {cat === "All" ? products.length : products.filter((p) => p.category === cat).length}
                </span>
              </button>
            ))}
          </div>

          <div className="sidebar-block">
            <h3 className="sidebar-heading">Max Price: ${maxPrice}</h3>
            <input
              type="range"
              min={50}
              max={500}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="price-range"
            />
            <div className="price-labels"><span>$50</span><span>$500</span></div>
          </div>
        </aside>

        {/* PRODUCTS */}
        <div className="shop-main">
          <div className="shop-toolbar">
            <p className="result-count">{filtered.length} products</p>
            <select className="sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>No products match your filters.</p>
              <button onClick={() => { setActiveCategory("All"); setMaxPrice(500); }}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
