const {pool} = require("../config/db");

const cartRepository = require("../repositories/cart.repository");
const cartItemRepository = require("../repositories/cart-item.repository");
const productRepository = require("../repositories/product.repository");
const inventoryRepository = require("../repositories/inventory.repository")

const { NotFoundError, BadRequestError, ConflictError } = require("../errors");
const logger = require("../logger/logger");

async function getCart(userId) {
  const cart = await cartRepository.findByUserId(userId);

  if (!cart) {
    return {
      items: [],
      totalItems: 0,
    };
  }

  const items = await cartItemRepository.findByCartId(cart.id);

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return {
    id: cart.id,
    items,
    totalItems,
  };
}

async function addItem(userId, productId, quantity) {
  if (quantity <= 0) {
    throw new BadRequestError("Quantity must be greater than zero");
  }

  const product = await productRepository.getById(productId);

  if (!product) {
    throw new NotFoundError("Product not found");
  }

  const inventory = await inventoryRepository.findByProductId(productId);

  if (!inventory) {
    throw new NotFoundError("Inventory not found for this product");
  }
  if (inventory.available_quantity < quantity) {
    throw new ConflictError("Requested quantity is not available");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    let cart = await cartRepository.findByUserId(userId, client);

    if (!cart) {
      cart = await cartRepository.create(userId, client);
    }

    const existingItem = await cartItemRepository.findByCartAndProduct(
      cart.id,
      productId,
      client,
    );

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;

      if (newQuantity > inventory.available_quantity) {
        throw new ConflictError("Requested quantity exceeds available stock");
      }

      await cartItemRepository.updateQuantity(
        existingItem.id,
        newQuantity,
        client,
      );
    } else {
      await cartItemRepository.create(
        {
          cartId: cart.id,
          productId,
          quantity,
        },
        client,
      );
    }

    await client.query("COMMIT");

    return getCart(userId);
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Cart transaction rollback failed:", rollbackError);
    }

    throw error;
  } finally {
    client.release();
  }
}

async function updateItem(userId, productId, quantity) {
  if (quantity < 0) {
    throw new BadRequestError("Quantity cannot be negative");
  }

  const cart = await cartRepository.findByUserId(userId);

  if (!cart) {
    throw new NotFoundError("Cart not found");
  }

  const item = await cartItemRepository.findByCartAndProduct(
    cart.id,
    productId,
  );

  if (!item) {
    throw new NotFoundError("Product is not in the cart");
  }

  // Quantity 0 means remove item
  if (quantity === 0) {
    await cartItemRepository.remove(item.id);

    return getCart(userId);
  }

  const product = await productRepository.getById(productId);

  if (!product) {
    throw new NotFoundError("Product not found");
  }

  if (quantity > product.qty_available) {
    throw new ConflictError("Requested quantity is not available");
  }

  await cartItemRepository.updateQuantity(item.id, quantity);

  return getCart(userId);
}

async function removeItem(userId, productId) {
  const cart = await cartRepository.findByUserId(userId);

  if (!cart) {
    throw new NotFoundError("Cart not found");
  }

  const item = await cartItemRepository.findByCartAndProduct(
    cart.id,
    productId,
  );

  if (!item) {
    throw new NotFoundError("Product is not in the cart");
  }

  await cartItemRepository.remove(item.id);

  return getCart(userId);
}

async function clearCart(userId) {
  const cart = await cartRepository.findByUserId(userId);

  if (!cart) {
    return;
  }

  await cartItemRepository.removeByCartId(cart.id);
}

module.exports = {
  getCart,
  addItem,
  updateItem,
  removeItem,
  clearCart,
};
