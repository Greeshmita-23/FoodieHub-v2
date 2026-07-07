import express from "express";

import {
  placeOrder,
  getOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// ==========================
// Place Order
// Logged-in users only
// ==========================
router.post(
  "/",
  authMiddleware,
  placeOrder
);

// ==========================
// Get All Orders
// Logged-in users only
// ==========================
router.get(
  "/",
  authMiddleware,
  getOrders
);

// ==========================
// Update Order Status
// Admin Only
// ==========================
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateOrderStatus
);

export default router;