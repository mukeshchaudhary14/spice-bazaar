const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  items: Array,
  totalAmount: Number,
  shippingAddress: Object,
  paymentMethod: String,
  paymentStatus: { type: String, enum: ["pending","completed","failed"] },
  orderStatus: { type: String, enum: ["processing","shipped","delivered","cancelled"] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);