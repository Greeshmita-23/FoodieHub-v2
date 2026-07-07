import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";

function EditRestaurant() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState({
    name: "",
    image: "",
    cuisine: "",
    rating: "",
    deliveryTime: "",
    description: "",
    price: "",
  });

  useEffect(() => {
    fetchRestaurant();
  }, []);

  const fetchRestaurant = async () => {
    try {
      const res = await API.get(`/restaurants/${id}`);
      setRestaurant(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setRestaurant({
      ...restaurant,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/restaurants/${id}`, restaurant);

      alert("Restaurant Updated Successfully!");

      navigate("/");
    } catch (err) {
      console.log(err);
      alert("Failed to update restaurant");
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
      }}
    >
      <h1>Edit Restaurant</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Restaurant Name"
          value={restaurant.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="image"
          placeholder="Image URL"
          value={restaurant.image}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="cuisine"
          placeholder="Cuisine"
          value={restaurant.cuisine}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="rating"
          placeholder="Rating"
          value={restaurant.rating}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="deliveryTime"
          placeholder="Delivery Time"
          value={restaurant.deliveryTime}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="price"
          placeholder="Price"
          value={restaurant.price}
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={restaurant.description}
          onChange={handleChange}
          rows="5"
        />

        <br /><br />

        <button type="submit">
          Update Restaurant
        </button>
      </form>
    </div>
  );
}

export default EditRestaurant;