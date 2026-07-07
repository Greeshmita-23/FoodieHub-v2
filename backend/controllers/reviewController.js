import Review from "../models/Review.js";

// ==========================
// Add Review
// ==========================
export const addReview = async (req, res) => {
  try {
    const review = await Review.create({
      restaurant: req.body.restaurant,
      user: req.user.id,
      userName: req.user.name,
      rating: req.body.rating,
      comment: req.body.comment,
    });

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ==========================
// Get Reviews
// ==========================
export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      restaurant: req.params.id,
    }).sort({
      createdAt: -1,
    });

    res.json(reviews);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};