const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  removeItem
} = require("../controllers/cartController");

// ➤ Add to cart
router.post("/add", addToCart);

// ➤ Get cart
router.get("/:userId", getCart);

// ➤ Remove item
router.post("/remove", removeItem);

module.exports = router;