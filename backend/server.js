// 1. Imports
const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const cors = require("cors");
const helmet = require("helmet");

// 2. Configs
const connectDB = require("./config/db");
const corsOptions = require("./config/corsOptions");

// 3. Load env
dotenv.config();

// 4. Init app ✅
const app = express();

// 🔐 Security Middlewares
app.use(helmet());
app.use(cors(corsOptions));

// 📦 Body parser
app.use(express.json());

// 📊 Logger
app.use(morgan("dev"));

// 📁 Static folder
app.use("/uploads", express.static("uploads"));

// 🔗 Routes (AFTER app init ✅)
// 🔗 Routes (AFTER app init ✅)
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes")); // ✅ ADD THIS
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/payment", require("./routes/paymentRoutes"));

// 🧪 Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ❌ 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ⚠️ Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: err.message || "Server Error",
  });
});

// 🚀 Connect DB & Start Server
connectDB().then(() => {
  app.listen(process.env.PORT || 5000, () => {
    console.log(`🚀 Server running on port ${process.env.PORT}`);
  });
});