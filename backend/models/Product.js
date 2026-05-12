const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: {
    type: String,
    enum: ["Fashion", "Electronics", "Accessories"]
  },
  subCategory: String,
  image: String,
  description: String,
  stock: { type: Number, default: 10 }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);