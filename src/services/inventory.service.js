const inventoryRepository = require("../repositories/inventory.repository");
const productRepository = require("../repositories/product.repository");

const { NotFoundError, ConflictError, BadRequestError } = require("../errors");

async function getInventory(productId) {
  const product = await productRepository.getById(productId);

  if (!product) {
    throw new NotFoundError("Product not found");
  }

  const inventory = await inventoryRepository.findByProductId(productId);

  if (!inventory) {
    throw new NotFoundError("Inventory not found for this product");
  }

  return inventory;
}

async function createInventory({ productId, availableQuantity }) {
  // Check product exists
  const product = await productRepository.getById(productId);

  if (!product) {
    throw new NotFoundError("Product not found");
  }

  // Quantity validation
  if (availableQuantity < 0) {
    throw new BadRequestError("Available quantity cannot be negative");
  }

  // Check inventory already exists
  const existingInventory =
    await inventoryRepository.findByProductId(productId);

  if (existingInventory) {
    throw new ConflictError("Inventory already exists for this product");
  }

  return await inventoryRepository.create({
    productId,
    availableQuantity,
  });
}

async function updateInventory(productId, { availableQuantity }) {
  // Check product exists
  const product = await productRepository.getById(productId);

  if (!product) {
    throw new NotFoundError("Product not found");
  }

  if (availableQuantity === undefined) {
    throw new BadRequestError("Available quantity is required");
  }

  if (availableQuantity < 0) {
    throw new BadRequestError("Available quantity cannot be negative");
  }

  // Check inventory exists
  const inventory = await inventoryRepository.findByProductId(productId);

  if (!inventory) {
    throw new NotFoundError("Inventory not found for this product");
  }

  return await inventoryRepository.updateAvailableQuantity(
    productId,
    availableQuantity,
  );
}

module.exports = {
  getInventory,
  createInventory,
  updateInventory,
};
