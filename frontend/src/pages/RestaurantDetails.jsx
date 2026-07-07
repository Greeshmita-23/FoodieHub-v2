import { useParams, Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import API from "../api/api";
import { CartContext } from "../context/CartContext";
import "./RestaurantDetails.css";

function RestaurantDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurant();
  }, [id]);

  const fetchRestaurant = async () => {
    try {
      const res = await API.get(`/restaurants/${id}`);
      setRestaurant(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Loading...
      </h2>
    );
  }

  if (!restaurant) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Restaurant Not Found
      </h2>
    );
  }

  return (
    <div className="details-container">
      <img
        src={restaurant.image}
        alt={restaurant.name}
        className="details-image"
      />

      <div className="details-content">
        <h1>{restaurant.name}</h1>

        <p className="rating">⭐ {restaurant.rating}</p>

        <p>
          <strong>Cuisine:</strong> {restaurant.cuisine}
        </p>

        <p>
          <strong>Delivery:</strong> {restaurant.deliveryTime}
        </p>

        <p>{restaurant.description}</p>

        <button
          onClick={() => addToCart(restaurant)}
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            cursor: "pointer",
          }}
        >
          Add to Cart
        </button>

        <br />
        <br />

        <Link to="/">
          <button className="back-btn">
            ← Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}

export default RestaurantDetails;