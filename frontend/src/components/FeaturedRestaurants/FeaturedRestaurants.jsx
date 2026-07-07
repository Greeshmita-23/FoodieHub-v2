import RestaurantCard from "../RestaurantCard/RestaurantCard";

function FeaturedRestaurants({ restaurants }) {
  return (
    <section
      style={{
        padding: "60px 40px",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "38px",
          marginBottom: "40px",
        }}
      >
        Featured Restaurants
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "30px",
        }}
      >
        {restaurants.length > 0 ? (
          restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant._id}
              restaurant={restaurant}
            />
          ))
        ) : (
          <h2>No restaurants found.</h2>
        )}
      </div>
    </section>
  );
}

export default FeaturedRestaurants;