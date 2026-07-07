import { Link } from "react-router-dom";
import { useContext } from "react";
import {
  FaShoppingCart,
  FaUserCircle,
  FaHeart,
} from "react-icons/fa";

import { CartContext } from "../../context/CartContext";
import { FavoritesContext } from "../../context/FavoritesContext";

import "./Navbar.css";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { favorites } = useContext(FavoritesContext);

  const user = JSON.parse(localStorage.getItem("user"));

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const favoriteCount = favorites.length;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      <div className="logo">
        🍔 FoodieHub
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/">Restaurants</Link>

        <Link to="/">Menu</Link>

        <Link to="/">Offers</Link>
      </div>

      <div className="icons">

        <Link to="/favorites" className="icon-wrapper">
          <FaHeart />

          {favoriteCount > 0 && (
            <span className="badge">
              {favoriteCount}
            </span>
          )}
        </Link>

        <Link to="/cart" className="icon-wrapper">
          <FaShoppingCart />

          {cartCount > 0 && (
            <span className="badge">
              {cartCount}
            </span>
          )}
        </Link>

        {user && (
          <Link to="/orders">
            My Orders
          </Link>
        )}

        {user?.role === "admin" && (
          <>
            <Link to="/admin">
              Admin
            </Link>

            <Link to="/add-restaurant">
              Add Restaurant
            </Link>
          </>
        )}

        {!user ? (
          <Link to="/login">
            <FaUserCircle />
          </Link>
        ) : (
          <button
            onClick={handleLogout}
            style={{
              marginLeft: "15px",
              padding: "8px 12px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              background: "#ff4d4d",
              color: "white",
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;