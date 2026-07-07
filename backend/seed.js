import mongoose from "mongoose";
import dotenv from "dotenv";

import Restaurant from "./models/Restaurant.js";
import Coupon from "./models/Coupon.js";

dotenv.config();

// ==============================
// Restaurants
// ==============================
const restaurants = [
  {
    name: "Pizza Hut",
    image: "/images/pizza.jpg",
    cuisine: "Italian",
    rating: 4.5,
    deliveryTime: "30 mins",
    description: "Delicious cheesy pizzas with fresh toppings.",
    price: 299,
  },
  {
    name: "Domino's Pizza",
    image: "/images/domino.jpg",
    cuisine: "Pizza",
    rating: 4.6,
    deliveryTime: "25 mins",
    description: "Fresh oven baked pizzas with premium cheese.",
    price: 349,
  },
  {
    name: "Subway",
    image: "/images/subway.jpg",
    cuisine: "Sandwiches",
    rating: 4.4,
    deliveryTime: "20 mins",
    description: "Fresh healthy sandwiches made to order.",
    price: 249,
  },
  {
    name: "Burger King",
    image: "/images/burger.jpg",
    cuisine: "Fast Food",
    rating: 4.5,
    deliveryTime: "30 mins",
    description: "Juicy burgers with crispy fries.",
    price: 229,
  },
  {
    name: "Paradise Biryani",
    image: "/images/biryani.jpg",
    cuisine: "Biryani",
    rating: 4.8,
    deliveryTime: "40 mins",
    description: "Authentic Hyderabadi Dum Biryani.",
    price: 399,
  },
  {
    name: "KFC",
    image: "/images/kfc.jpg",
    cuisine: "Fried Chicken",
    rating: 4.5,
    deliveryTime: "28 mins",
    description: "Crispy fried chicken buckets and burgers.",
    price: 319,
  },
  {
    name: "Pasta Palace",
    image: "/images/pasta.jpg",
    cuisine: "Italian",
    rating: 4.7,
    deliveryTime: "32 mins",
    description: "Creamy Alfredo and Arrabbiata pasta.",
    price: 289,
  },
  {
    name: "Sushi World",
    image: "/images/sushi.jpg",
    cuisine: "Japanese",
    rating: 4.9,
    deliveryTime: "35 mins",
    description: "Premium sushi rolls and sashimi.",
    price: 499,
  },
  {
    name: "Taco Fiesta",
    image: "/images/taco.jpg",
    cuisine: "Mexican",
    rating: 4.6,
    deliveryTime: "27 mins",
    description: "Authentic tacos and burritos.",
    price: 279,
  },
  {
    name: "Dessert Corner",
    image: "/images/dessert.jpg",
    cuisine: "Desserts",
    rating: 4.8,
    deliveryTime: "18 mins",
    description: "Cakes, waffles, brownies and ice creams.",
    price: 199,
  },
];

// ==============================
// Coupons
// ==============================
const coupons = [
  {
    code: "WELCOME50",
    discountType: "fixed",
    discountValue: 50,
    active: true,
  },
  {
    code: "SAVE100",
    discountType: "fixed",
    discountValue: 100,
    active: true,
  },
  {
    code: "FOOD20",
    discountType: "percentage",
    discountValue: 20,
    active: true,
  },
];

// ==============================
// Seed Database
// ==============================
const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");

    // Restaurants
    await Restaurant.deleteMany({});
    await Restaurant.insertMany(restaurants);

    console.log("✅ Restaurants Seeded");

    // Coupons
    await Coupon.deleteMany({});
    await Coupon.insertMany(coupons);

    console.log("✅ Coupons Seeded");

    console.log("🎉 Database Seeded Successfully");

    process.exit(0);
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seedDatabase();