import express from "express";

import {
  addReview,
  getReviews,
} from "../controllers/reviewController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Add Review
router.post("/", authMiddleware, addReview);

// Get Reviews
router.get("/:id", getReviews);

export default router;