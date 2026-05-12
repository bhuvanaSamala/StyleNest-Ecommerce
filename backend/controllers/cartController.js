const Cart = require("../models/Cart");

// ➤ ADD TO CART
const addToCart = async (req, res) => {
  try {
    const { userId, product } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = await Cart.create({
        userId,
        items: [product]
      });
    } else {
      const index = cart.items.findIndex(
        (item) => item.productId.toString() === product.productId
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
};

// ➤ GET CART
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ➤ REMOVE ITEM
const removeItem = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const cart = await Cart.findOne({ userId });

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );

    await cart.save();

    res.json({ success: true, cart });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { addToCart, getCart, removeItem };