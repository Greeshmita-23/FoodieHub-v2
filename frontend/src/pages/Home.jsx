import { useState, useEffect } from "react";

import API from "../api/api";

import Hero from "../components/Hero/Hero";
import Categories from "../components/Categories/Categories";
import FeaturedRestaurants from "../components/FeaturedRestaurants/FeaturedRestaurants";

function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const res = await API.get("/restaurants");

      console.log("Total Restaurants:", res.data.length);

res.data.forEach((restaurant, index) => {
  console.log(index + 1, restaurant.name);
});
      setRestaurants(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      restaurant.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      restaurant.cuisine
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      restaurant.cuisine.toLowerCase().includes(
        selectedCategory.toLowerCase()
      );

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Hero
        search={search}
        setSearch={setSearch}
      />

      <Categories
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <FeaturedRestaurants
        restaurants={filteredRestaurants}
      />
    </>
  );
}

export default Home;