const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use(express.json());

// ======================
// DEBUG
// ======================
console.log("🚀 MONGO URI LOADED:", process.env.MONGO_URI ? "YES" : "NO");

// ======================
// HOME ROUTE
// ======================
app.get("/", (req, res) => {
  res.send("StyleNest Backend Running 🚀");
});

// ======================
// STATUS
// ======================
app.get("/api/status", (req, res) => {
  res.json({
    project: "StyleNest",
    status: "Running 🚀",
    dbState: mongoose.connection.readyState,
    time: new Date()
  });
});

// ======================
// MONGO CONNECTION
// ======================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully ✅"))
  .catch((err) => console.log("MongoDB Error ❌", err.message));

// ======================
// SCHEMAS
// ======================
const User = require("./models/User");
const Product = require("./models/Product");
const Cart = require("./models/Cart");

// ======================
// AUTH CONTROLLER (INLINE)
// ======================
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// SIGNUP
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.json({ success: true, user });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ success: true, token, user });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// JWT MIDDLEWARE
// ======================
const auth = (req, res, next) => {
  try {
    const token = req.header("Authorization");

    if (!token) return res.status(401).json({ message: "No token" });

    const actualToken = token.split(" ")[1];

    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);

    req.user = decoded;
    next();

  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ======================
// PRODUCT APIs
// ======================

// Add product
app.post("/api/products/add", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all products
app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Filter by category
app.get("/api/products/:category", async (req, res) => {
  const products = await Product.find({
    category: req.params.category
  });
  res.json(products);
});

// ======================
// CART APIs (PROTECTED)
// ======================

// Add to cart
app.post("/api/cart/add", auth, async (req, res) => {
  try {
    const { userId, product } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = await Cart.create({ userId, items: [product] });
    } else {
      const index = cart.items.findIndex(
        (item) => item.productId === product.productId
      );

      if (index > -1) {
        cart.items[index].quantity += 1;
      } else {
        cart.items.push(product);
      }

      await cart.save();
    }

    res.json({ success: true, cart });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get cart
app.get("/api/cart/:userId", auth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId });
  res.json(cart);
});

// Remove item
app.post("/api/cart/remove", auth, async (req, res) => {
  const { userId, productId } = req.body;

  const cart = await Cart.findOne({ userId });

  cart.items = cart.items.filter(
    (item) => item.productId !== productId
  );

  await cart.save();

  res.json({ success: true, cart });
});

// ======================
// SERVER START
// ======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT} 🚀`);
});