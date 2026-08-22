const express = require("express");

const router = express.Router();

const {authenticate,authorize} = require("../middlewares");
const {
  getInventorySchema,
  createInventorySchema,
  updateInventorySchema,
  validate,
} = require("../validators");

const {
  getInventory,
  createInventory,
  updateInventory,
} = require("../controllers/inventory.controller");

router.use(authenticate);
router.get(
  "/:productId",
  authorize("inventory:read"),
  validate(getInventorySchema,'params'),
  getInventory,
);

router.post("/", authorize("inventory:create"),validate(createInventorySchema), createInventory);

router.patch(
  "/:productId",
  authorize("inventory:update"),
  validate(getInventorySchema,'params'),
  validate(updateInventorySchema),
  updateInventory,
);

module.exports = router;
