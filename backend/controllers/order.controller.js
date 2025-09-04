import orderModel from "../models/order.model.js";
import userModel from "../models/user.model.js";
import stripe from "stripe";

const placeOrder = async (req, res) => {
  try {
    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });
    await newOrder.save();
    await userModel.findByIdAndUpdate(req.body.userId, { cartData });
    res.status(200).json({ success: true, message: "order palced" });
  } catch (erorr) {
    console.log(erorr);
  }
};

export { placeOrder };
