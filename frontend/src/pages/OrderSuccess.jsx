import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "80px",
      }}
    >
      <h1>🎉 Order Placed Successfully!</h1>

      <h2>Thank you for ordering from FoodieHub.</h2>

      <p>
        Your delicious food is being prepared and will be delivered soon.
      </p>

      <Link to="/">
        <button
          style={{
            marginTop: "30px",
            background: "green",
            color: "white",
            border: "none",
            padding: "15px 35px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          Back to Home
        </button>
      </Link>
    </div>
  );
}

export default OrderSuccess;