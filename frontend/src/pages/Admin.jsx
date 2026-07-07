import { useEffect, useState } from "react";
import API from "../api/api";

function Admin() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.log("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h1 style={{ marginBottom: "30px" }}>
        🍔 FoodieHub Admin Dashboard
      </h1>

      {loading ? (
        <h2>Loading Orders...</h2>
      ) : (
        <>
          <h2 style={{ marginBottom: "20px" }}>
            Total Orders : {orders.length}
          </h2>

          {orders.length === 0 ? (
            <h3>No Orders Found</h3>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "20px",
                  marginBottom: "20px",
                  background: "#fff",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <h2>{order.customerName}</h2>

                <p>
                  <strong>Phone:</strong> {order.phone}
                </p>

                <p>
                  <strong>Address:</strong> {order.address}
                </p>

                <p>
                  <strong>Payment:</strong> {order.paymentMethod}
                </p>

                <p>
  <strong>Status:</strong>
</p>

<select
  value={order.status}
  onChange={async (e) => {
    try {
      await API.put(`/orders/${order._id}`, {
        status: e.target.value,
      });

      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  }}
  style={{
    padding: "8px",
    marginBottom: "15px",
  }}
>
  <option>Preparing</option>
  <option>Out for Delivery</option>
  <option>Delivered</option>
  <option>Cancelled</option>
</select>

                <p>
                  <strong>Total:</strong> ₹{order.total}
                </p>

                <h3>Items Ordered</h3>

                <ul>
                  {order.items?.map((item, index) => (
                    <li key={index}>
                      {item.name} × {item.quantity} — ₹
                      {item.price * item.quantity}
                    </li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );
}

export default Admin;