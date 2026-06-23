// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { products, shopByCategory } from "../data/products";
import ProductCard from "../components/productCard";

export default function Home() {
  const featured = products.filter((p) => p.badge === "Best Seller");
  const newArrivals = products.filter((p) => p.badge === "New");

  return (
    <div className="page home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">New Season · 2026</p>
          <h1 className="hero-title">
            Wear What<br />
            <em>Matters</em>
          </h1>
          <p className="hero-sub">
            Curated essentials crafted from the world's finest materials.
            Less noise, more quality.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary">Shop Collection</Link>
            <Link to="/products" className="btn btn-ghost">View All →</Link>
          </div>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
            alt="Luxe fashion"
            className="hero-img"
          />
          <div className="hero-badge-float">
            <span className="hbf-num">500+</span>
            <span className="hbf-text">Premium Items</span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {shopByCategory.map((c) => (
            <Link key={c.id} to={`/shop?cat=${c.name}`} className="cat-card">
              <img src={c.image} alt={c.name} />
              <div className="cat-overlay">
                <span>{c.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Best Sellers</h2>
          <Link to="/products" className="see-all">See All →</Link>
        </div>
        <div className="products-grid">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* BANNER */}
      <section className="promo-banner">
        <div className="promo-content">
          <p className="promo-eyebrow">Limited Time</p>
          <h2 className="promo-title">Up to 30% Off Sale Items</h2>
          <Link to="/shop" className="btn btn-light">Shop the Sale</Link>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">New Arrivals</h2>
          <Link to="/products" className="see-all">See All →</Link>
        </div>
        <div className="products-grid">
          {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section">
        {[
          { icon: "✦", title: "Free Shipping", desc: "On all orders over $150" },
          { icon: "◈", title: "Easy Returns", desc: "30-day hassle-free returns" },
          { icon: "◉", title: "Authenticity", desc: "100% genuine products" },
          { icon: "✿", title: "Sustainable", desc: "Ethically sourced materials" },
        ].map((v) => (
          <div key={v.title} className="value-item">
            <span className="value-icon">{v.icon}</span>
            <h4>{v.title}</h4>
            <p>{v.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
