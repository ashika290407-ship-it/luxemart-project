// src/pages/ProductDetail.jsx
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === Number(id));

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  if (!product) {
    return (
      <div className="page not-found">
        <h2>Product not found.</h2>
        <Link to="/products" className="btn btn-primary">Browse Products</Link>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleAddToCart = () => {
    if (!selectedSize) { setError("Please select a size."); return; }
    if (!selectedColor) { setError("Please select a colour."); return; }
    setError("");
    addToCart(product, selectedSize, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <div className="page detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-grid">
        {/* IMAGE */}
        <div className="detail-image-wrap">
          <img src={product.image} alt={product.name} className="detail-image" />
          {product.badge && <span className="pc-badge pc-badge--new detail-badge">{product.badge}</span>}
        </div>

        {/* INFO */}
        <div className="detail-info">
          <p className="detail-category">{product.category}</p>
          <h1 className="detail-name">{product.name}</h1>

          <div className="detail-rating">
            {"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}
            <span className="detail-reviews">{product.rating} · {product.reviews} reviews</span>
          </div>

          <div className="detail-price-row">
            <span className="detail-price">${product.price}</span>
            {product.originalPrice && (
              <>
                <span className="detail-original">${product.originalPrice}</span>
                <span className="detail-save">Save {discount}%</span>
              </>
            )}
          </div>

          <p className="detail-desc">{product.description}</p>

          {/* SIZE */}
          <div className="detail-option-block">
            <p className="option-label">Size {selectedSize && <strong>· {selectedSize}</strong>}</p>
            <div className="size-options">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`size-btn ${selectedSize === s ? "active" : ""}`}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* COLOUR */}
          <div className="detail-option-block">
            <p className="option-label">Colour</p>
            <div className="color-options">
              {product.colors.map((c) => (
                <button
                  key={c}
                  className={`color-btn ${selectedColor === c ? "active" : ""}`}
                  style={{ background: c }}
                  onClick={() => setSelectedColor(c)}
                  title={c}
                />
              ))}
            </div>
          </div>

          {error && <p className="detail-error">{error}</p>}

          <div className="detail-actions">
            <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
              {added ? "✓ Added to Cart" : "Add to Cart"}
            </button>
            <Link to="/cart" className="btn btn-ghost btn-lg">View Cart</Link>
          </div>

          <div className="detail-perks">
            <span>✦ Free shipping over $150</span>
            <span>◈ 30-day returns</span>
            <span>◉ Authentic guarantee</span>
          </div>
        </div>
      </div>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="section">
          <h2 className="section-title">You May Also Like</h2>
          <div className="products-grid">
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="product-card">
                <div className="pc-image-wrap">
                  <img src={p.image} alt={p.name} className="pc-image" />
                </div>
                <div className="pc-info">
                  <p className="pc-category">{p.category}</p>
                  <h3 className="pc-name">{p.name}</h3>
                  <div className="pc-meta">
                    <span className="pc-price">${p.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
