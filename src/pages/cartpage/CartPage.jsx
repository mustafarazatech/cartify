import React from "react";
import useCart from "../../store/context/CartContext";
import "./cart.css";

const CartPage = () => {
  const { cart, updateCart, deleteFromCart } = useCart();

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="container py-5 cart-page">

      <h2 className="cart-title">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h5>Your cart is empty</h5>
          <p>Add products to see them here</p>
        </div>
      ) : (
        <div className="row g-4">

          {/* LEFT: ITEMS */}
          <div className="col-lg-8">
            <div className="cart-box">

              {cart.map((item) => (
                <div key={item.id} className="cart-item">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-img"
                  />

                  <div className="cart-info">
                    <h6>{item.name}</h6>
                    <p>₹{item.price.toLocaleString()}</p>

                    <div className="qty-controls">
                      <button
                        onClick={() => updateCart("dec", item.id)}
                      >
                        −
                      </button>

                      <span>{item.qty}</span>

                      <button
                        onClick={() => updateCart("inc", item.id)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-right">
                    <p className="item-total">
                      ₹{(item.price * item.qty).toLocaleString()}
                    </p>

                    <button
                      className="remove-btn"
                      onClick={() => deleteFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>

                </div>
              ))}

            </div>
          </div>

          {/* RIGHT: SUMMARY */}
          <div className="col-lg-4">
            <div className="summary-box">

              <h5>Order Summary</h5>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{total.toLocaleString()}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span className="free">Free</span>
              </div>

              <hr />

              <div className="summary-total">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>

              <button className="checkout-btn">
                Proceed to Checkout
              </button>

            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default CartPage;