import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
  } = useContext(CartContext);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = cart.length > 0 ? 50 : 0;
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + gst;

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <h1>🛒 Shopping Cart</h1>

      {cart.length === 0 ? (
        <h2>Your cart is empty.</h2>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item._id}
              style={{
                display: "flex",
                gap: "20px",
                alignItems: "center",
                marginBottom: "25px",
                borderBottom: "1px solid #ddd",
                paddingBottom: "20px",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                width="120"
              />

              <div>
                <h2>{item.name}</h2>

                <p>{item.cuisine}</p>

                <p>₹{item.price}</p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <button
                    onClick={() =>
                      decreaseQuantity(item._id)
                    }
                  >
                    -
                  </button>

                  <h3>{item.quantity}</h3>

                  <button
                    onClick={() =>
                      increaseQuantity(item._id)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() =>
                    removeItem(item._id)
                  }
                  style={{
                    marginTop: "10px",
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "8px 15px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <hr />

          <h2>Order Summary</h2>

          <p>Subtotal : ₹{subtotal}</p>

          <p>Delivery Fee : ₹{deliveryFee}</p>

          <p>GST (5%) : ₹{gst}</p>

          <h2>Total : ₹{total}</h2>

          <div
            style={{
              marginTop: "25px",
              display: "flex",
              gap: "15px",
            }}
          >
            <button
              onClick={clearCart}
              style={{
                background: "black",
                color: "white",
                padding: "12px 20px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Clear Cart
            </button>

            <Link to="/checkout">
              <button
                style={{
                  background: "green",
                  color: "white",
                  padding: "12px 20px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;