const express = require("express");
const router = express.Router();

// Get cart
router.get("/", (req, res) => {
  res.json({ message: "Cart route working" });
});

// Add to cart
router.post("/", (req, res) => {
  res.json({ message: "Item added to cart" });
});

module.exports = router;