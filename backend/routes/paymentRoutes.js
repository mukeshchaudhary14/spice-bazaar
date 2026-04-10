const express = require("express");
const router = express.Router();

// Controller
const {
  createOrder,
  verifyPayment
} = require("../controllers/paymentController");

// 🧾 Create Razorpay Order
router.post("/create-order", createOrder);

// ✅ Verify Payment
router.post("/verify", verifyPayment);

module.exports = router;