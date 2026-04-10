const express = require("express");
const router = express.Router();

// 🧪 Test Admin Route
router.get("/", (req, res) => {
  res.json({ message: "Admin route working" });
});

// 📦 Get all users (dummy for now)
router.get("/users", (req, res) => {
  res.json({ message: "All users data (admin)" });
});

// 📦 Get all orders (dummy for now)
router.get("/orders", (req, res) => {
  res.json({ message: "All orders data (admin)" });
});

// 📦 Add product (admin)
router.post("/product", (req, res) => {
  res.json({ message: "Product added (admin)" });
});

// ❌ Delete product (admin)
router.delete("/product/:id", (req, res) => {
  res.json({ message: `Product ${req.params.id} deleted` });
});

module.exports = router; // ✅ VERY IMPORTANT