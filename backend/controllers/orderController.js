import Order from "../models/Order.js";

// =========================
// Place Order
// =========================
export const placeOrder = async (req, res) => {
  try {
    const order = new Order({
      ...req.body,
      status: "Preparing",
    });

    await order.save();

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// =========================
// Get All Orders
// =========================
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// =========================
// Update Order Status
// =========================
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    res.json(order);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};