import "./Checkout.css";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import API from "../api/api";

function Checkout() {
  const navigate = useNavigate();

  const { cart, clearCart } = useContext(CartContext);

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
    paymentMethod: "Cash on Delivery",
  });

  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const deliveryFee = cart.length > 0 ? 50 : 0;
  const gst = Math.round(subtotal * 0.05);

  const total = subtotal + deliveryFee + gst - discount;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const applyCoupon = async () => {
    if (!couponCode) {
      alert("Enter Coupon Code");
      return;
    }

    try {
      const res = await API.post("/coupons/apply", {
        code: couponCode,
        subtotal,
      });

      setDiscount(res.data.discount);

      alert("Coupon Applied Successfully!");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Invalid Coupon");
    }
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    try {
      await API.post("/orders", {
        ...form,
        items: cart,
        subtotal,
        deliveryFee,
        gst,
        discount,
        total,
      });

      clearCart();

      alert("Order Placed Successfully!");

      navigate("/success");
    } catch (err) {
      console.log(err);
      alert("Order Failed");
    }
  };

  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Checkout</h1>

      <div className="checkout-form">

        <input
          type="text"
          name="customerName"
          placeholder="Full Name"
          value={form.customerName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
        />

        <textarea
          rows="4"
          name="address"
          placeholder="Delivery Address"
          value={form.address}
          onChange={handleChange}
        />

        <select
          name="paymentMethod"
          value={form.paymentMethod}
          onChange={handleChange}
        >
          <option>Cash on Delivery</option>
          <option>UPI</option>
          <option>Card</option>
        </select>

      </div>

      <h2>Apply Coupon</h2>

      <div className="coupon-section">

        <input
          type="text"
          placeholder="Enter Coupon Code"
          value={couponCode}
          onChange={(e) =>
            setCouponCode(e.target.value.toUpperCase())
          }
        />

        <button
          className="apply-btn"
          onClick={applyCoupon}
        >
          Apply
        </button>

      </div>

      {discount > 0 && (
        <p className="discount">
          ✅ Coupon Applied! You saved ₹{discount}
        </p>
      )}

      <div className="summary">

        <h2>Order Summary</h2>

        {cart.map((item) => (
          <div
            key={item._id}
            className="summary-item"
          >
            <span>
              {item.name} × {item.quantity}
            </span>

            <span>
              ₹{item.price * item.quantity}
            </span>
          </div>
        ))}

        <hr />

        <div className="summary-item">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>

        <div className="summary-item">
          <span>Delivery Fee</span>
          <span>₹{deliveryFee}</span>
        </div>

        <div className="summary-item">
          <span>GST (5%)</span>
          <span>₹{gst}</span>
        </div>

        <div
          className="summary-item"
          style={{ color: "green" }}
        >
          <span>Discount</span>
          <span>- ₹{discount}</span>
        </div>

        <hr />

        <div className="total">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

      </div>

      <button
        className="place-order-btn"
        onClick={placeOrder}
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;