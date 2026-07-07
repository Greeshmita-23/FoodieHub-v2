import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import RestaurantCard from "../components/RestaurantCard/RestaurantCard";

function Favorites() {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div style={{ padding: "40px" }}>
      <h1>❤️ My Favorites</h1>

      {favorites.length === 0 ? (
        <h2>No favorite restaurants yet.</h2>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
            justifyContent: "center",
          }}
        >
          {favorites.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;