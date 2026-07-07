import { useState } from "react";
import API from "../api/api";

function AddRestaurant() {
  const [restaurant, setRestaurant] = useState({
    name: "",
    cuisine: "",
    rating: "",
    deliveryTime: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {
    setRestaurant({
      ...restaurant,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/restaurants", restaurant);

      alert("Restaurant Added Successfully!");

      setRestaurant({
        name: "",
        cuisine: "",
        rating: "",
        deliveryTime: "",
        price: "",
        image: "",
      });
    } catch (err) {
      console.log(err);
      alert("Error adding restaurant");
    }
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "40px auto",
      }}
    >
      <h1>Add Restaurant</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Restaurant Name"
          value={restaurant.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="cuisine"
          placeholder="Cuisine"
          value={restaurant.cuisine}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          name="rating"
          placeholder="Rating"
          value={restaurant.rating}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="deliveryTime"
          placeholder="Delivery Time"
          value={restaurant.deliveryTime}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={restaurant.price}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={restaurant.image}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Add Restaurant
        </button>

      </form>
    </div>
  );
}

export default AddRestaurant;