const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  getByCategory,
  getProductById
} = require("../controllers/productController");

// ➤ Add Product
router.post("/add", addProduct);

// ➤ Get All Products
router.get("/", getProducts);

// ➤ Filter by Category
router.get("/category/:category", getByCategory);

// ➤ Single Product
router.get("/:id", getProductById);

module.exports = router;