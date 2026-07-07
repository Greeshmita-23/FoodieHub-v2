import "./RestaurantCard.css";
import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";

import { CartContext } from "../../context/CartContext";
import { FavoritesContext } from "../../context/FavoritesContext";
import API from "../../api/api";

function RestaurantCard({ restaurant }) {
  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);
  const { favorites, toggleFavorite } =
    useContext(FavoritesContext);

  const isFavorite = favorites.some(
    (item) => item._id === restaurant._id
  );

  // Delete Restaurant
  const deleteRestaurant = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this restaurant?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/restaurants/${restaurant._id}`);

      alert("Restaurant Deleted Successfully!");

      window.location.reload();
    } catch (err) {
      console.log(err);
      alert("Failed to delete restaurant");
    }
  };

  return (
    <div className="restaurant-card">
      <Link to={`/restaurant/${restaurant._id}`}>
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="restaurant-image"
          onError={(e) => {
            console.error(
              "Failed to load image:",
              restaurant.name,
              restaurant.image
            );

            // Temporary placeholder
            e.target.src =
              "https://placehold.co/600x400?text=Image+Not+Found";
          }}
        />
      </Link>

      <div className="restaurant-content">
        <Link
          to={`/restaurant/${restaurant._id}`}
          style={{
            textDecoration: "none",
            color: "inherit",
          }}
        >
          <h3>{restaurant.name}</h3>
        </Link>

        <p>{restaurant.cuisine}</p>

        <p>⭐ {restaurant.rating}</p>

        <p>{restaurant.deliveryTime}</p>

        <p>₹{restaurant.price}</p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "15px",
          }}
        >
          <button
            className="cart-btn"
            onClick={() => addToCart(restaurant)}
          >
            Add to Cart
          </button>

          <button
            onClick={() => toggleFavorite(restaurant)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "24px",
            }}
          >
            {isFavorite ? (
              <FaHeart color="red" />
            ) : (
              <FaRegHeart />
            )}
          </button>
        </div>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "15px",
          }}
        >
          <button
            style={{
              flex: 1,
              background: "#007bff",
              color: "#fff",
              border: "none",
              padding: "10px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
            onClick={() =>
              navigate(`/edit-restaurant/${restaurant._id}`)
            }
          >
            Edit
          </button>

          <button
            style={{
              flex: 1,
              background: "#dc3545",
              color: "#fff",
              border: "none",
              padding: "10px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
            onClick={deleteRestaurant}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;