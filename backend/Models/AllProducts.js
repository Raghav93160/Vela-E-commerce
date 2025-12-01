const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },   // title → name
    description: String,
    price: Number,
    originalPrice: Number,
    discount: Number,
    category: String,
    image: String,
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
module.exports = Product;