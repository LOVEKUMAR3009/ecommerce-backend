const inventoryService = require("../services/inventory.service");

async function getInventory(req, res, next) {
  try {
    const { productId } = req.params;

    const inventory = await inventoryService.getInventory(Number(productId));

    return res.status(200).json({
      success: true,
      data: inventory,
    });
  } catch (error) {
    next(error);
  }
}

async function createInventory(req, res, next) {
  try {
    const { productId, availableQuantity } = req.body;

    const inventory = await inventoryService.createInventory({
      productId,
      availableQuantity,
    });

    return res.status(201).json({
      success: true,
      data: inventory,
    });
  } catch (error) {
    next(error);
  }
}

async function updateInventory(req, res, next) {
  try {
    const { productId } = req.params;
    const { availableQuantity } = req.body;

    const inventory = await inventoryService.updateInventory(
      Number(productId),
      {
        availableQuantity,
      },
    );

    return res.status(200).json({
      success: true,
      data: inventory,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getInventory,
  createInventory,
  updateInventory,
};
