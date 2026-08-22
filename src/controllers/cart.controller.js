const cartService = require("../services/cart.service");

async function getCart(req, res, next) {
  try {
    const userId = req.userId;

    const cart = await cartService.getCart(userId);

    return res.status(200).json({
      success: true,
      data: cart,
    });
  } catch (err) {
    next(err);
  }
}

async function addItem(req, res, next) {
  try {
    const userId = req.userId;
    const { productId, quantity } = req.body;

    const cart = await cartService.addItem(userId, productId, quantity);

    return res.status(200).json({
      success: true,
      data: cart,
    });
  } catch (err) {
    next(err);
  }
}

async function updateItem(req, res, next) {
  try {
    const userId = req.userId;
    const { productId } = req.params;
    const { quantity } = req.body;

    const cart = await cartService.updateItem(userId, productId, quantity);

    return res.status(200).json({
      success: true,
      data: cart,
    });
  } catch (err) {
    next(err);
  }
}

async function removeItem(req, res, next) {
  try {
    const userId = req.userId;
    const { productId } = req.params;

    const cart = await cartService.removeItem(userId, productId);

    return res.status(200).json({
      success: true,
      data: cart,
    });
  } catch (err) {
    next(err);
  }
}

async function clearCart(req, res, next) {
  try {
    const userId = req.userId;

    await cartService.clearCart(userId);

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getCart,
  addItem,
  updateItem,
  removeItem,
  clearCart,
};
