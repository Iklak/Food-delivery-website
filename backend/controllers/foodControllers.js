import foodModel from "../models/foodModel.js";
import fs from "fs";
// Add food item
const addFood = async (req, res) => {
  let image_filename = req.file?.filename; // safer check if file exists

  const food = new foodModel({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    image: image_filename, // ✅ matches schema now
  });

  try {
    await food.save();
    res.json({ success: true, message: "Food Added" });
  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Error" });
  }
};

const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.status(200).json({ success: true, data: foods });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "internal server error" });
  }
};

const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findById(req.body.id);
    fs.unlink(`uploads/${food.image}`, () => {});
    await foodModel.findByIdAndDelete(req.body.id);
    res.status(200).json({ success: true, message: "food removed" });
  } catch (error) {
    console.log(error);

    res.status(400).json({ success: false, message: "internal server error" });
  }
};
export { addFood, listFood, removeFood };
