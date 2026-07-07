import express from "express";

import {
  getRestaurants,
  getRestaurantById,
  updateRestaurant,
} from "../controllers/restaurantController.js";

const router = express.Router();

// ==========================
// Get All Restaurants
// ==========================
router.get("/", getRestaurants);

// ==========================
// Get Restaurant By ID
// ==========================
router.get("/:id", getRestaurantById);

// ==========================
// Update Restaurant
// ==========================
router.put("/:id", updateRestaurant);

export default router;