const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  category: { type: String, enum: ["whole", "powder"] },
  subcategory: String,
  price: Number,
  discountPrice: Number,
  stock: Number,
  images: [String],
  description: String,
  quantityOptions: [String],
  isFeatured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);