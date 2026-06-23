// src/pages/Cart.jsx
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, cartTotal, cartCount, updateQty, removeFromCart, placeOrder } = useCart();
  const navigate = useNavigate();

  if (cartCount === 0) {
    return (
      <div className="page cart-empty">
        <div className="empty-icon">◻</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  const handleCheckout = () => {
    const order = placeOrder();
    navigate(`/orders`);
  };

  const shipping = cartTotal >= 150 ? 0 : 12;
  const total = cartTotal + shipping;

  return (
    <div className="page cart-page">
      <h1 className="page-title">Shopping Cart <span>({cartCount} items)</span></h1>

      <div className="cart-layout">
        {/* ITEMS */}
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={`${item.id}-${item.size}-${item.color}`} className="cart-item">
              <img src={item.image} alt={item.name} className="ci-image" />
              <div className="ci-info">
                <p className="ci-category">{item.category}</p>
                <h3 className="ci-name">{item.name}</h3>
                <div className="ci-meta">
                  <span className="ci-tag">Size: {item.size}</span>
                  <span
                    className="ci-color-dot"
                    style={{ background: item.color }}
                    title={item.color}
                  />
                </div>
                <div className="ci-bottom">
                  <div className="qty-ctrl">
                    <button onClick={() => updateQty(item.id, item.size, item.color, item.qty - 1)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.size, item.color, item.qty + 1)}>+</button>
                  </div>
                  <span className="ci-price">${(item.price * item.qty).toFixed(0)}</span>
                  <button
                    className="ci-remove"
                    onClick={() => removeFromCart(item.id, item.size, item.color)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SUMMARY */}
        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(0)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? <span className="free-ship">Free</span> : `$${shipping}`}</span>
          </div>
          {shipping > 0 && (
            <p className="ship-note">Add ${(150 - cartTotal).toFixed(0)} more for free shipping</p>
          )}
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${total.toFixed(0)}</span>
          </div>
          <button className="btn btn-primary btn-full" onClick={handleCheckout}>
            Place Order
          </button>
          <Link to="/shop" className="btn btn-ghost btn-full">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
