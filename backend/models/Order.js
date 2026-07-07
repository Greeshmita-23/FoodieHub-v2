import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    customerName: String,
    phone: String,
    address: String,
    paymentMethod: String,

    items: [
      {
        name: String,
        image: String,
        price: String,
        quantity: Number,
      },
    ],

    total: Number,

    status: {
      type: String,
      default: "Preparing",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Order", orderSchema);