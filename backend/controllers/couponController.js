import Coupon from "../models/Coupon.js";

export const applyCoupon = async (req, res) => {
  try {
    const { code, subtotal } = req.body;

    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      active: true,
    });

    if (!coupon) {
      return res.status(404).json({
        message: "Invalid Coupon",
      });
    }

    let discount = 0;

    if (coupon.discountType === "fixed") {
      discount = coupon.discountValue;
    } else {
      discount = (subtotal * coupon.discountValue) / 100;
    }

    const total = subtotal - discount;

    res.json({
      success: true,
      coupon,
      discount,
      total,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};