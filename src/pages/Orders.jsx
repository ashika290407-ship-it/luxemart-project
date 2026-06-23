// src/pages/Orders.jsx
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Orders() {
  const { orders } = useCart();

  if (orders.length === 0) {
    return (
      <div className="page cart-empty">
        <div className="empty-icon">◻</div>
        <h2>No orders yet</h2>
        <p>Your order history will appear here.</p>
        <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="page orders-page">
      <h1 className="page-title">Your Orders</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <div>
                <p className="order-id">{order.id}</p>
                <p className="order-date">
                  {new Date(order.date).toLocaleDateString("en-US", {
                    year: "numeric", month: "long", day: "numeric"
                  })}
                </p>
              </div>
              <span className="order-status">{order.status}</span>
            </div>
            <div className="order-items">
              {order.items.map((item, i) => (
                <div key={i} className="order-item-row">
                  <img src={item.image} alt={item.name} className="oi-thumb" />
                  <div className="oi-info">
                    <p className="oi-name">{item.name}</p>
                    <p className="oi-meta">Size: {item.size} · Qty: {item.qty}</p>
                  </div>
                  <span className="oi-price">${item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <div className="order-footer">
              <span>Total</span>
              <strong>${order.total.toFixed(0)}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
