// src/components/productCard.jsx
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    addToCart(product, product.sizes[0], product.colors[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="pc-image-wrap">
        <img src={product.image} alt={product.name} className="pc-image" />
        {product.badge && (
          <span className={`pc-badge pc-badge--${product.badge.toLowerCase().replace(" ", "-")}`}>
            {product.badge}
          </span>
        )}
        {discount && <span className="pc-discount">−{discount}%</span>}
        <button className="pc-quick-add" onClick={handleQuickAdd}>
          {added ? "✓ Added" : "+ Quick Add"}
        </button>
      </div>
      <div className="pc-info">
        <p className="pc-category">{product.category}</p>
        <h3 className="pc-name">{product.name}</h3>
        <div className="pc-meta">
          <div className="pc-rating">
            <span className="pc-star">★</span>
            <span>{product.rating}</span>
            <span className="pc-reviews">({product.reviews})</span>
          </div>
          <div className="pc-pricing">
            <span className="pc-price">${product.price}</span>
            {product.originalPrice && (
              <span className="pc-original">${product.originalPrice}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
