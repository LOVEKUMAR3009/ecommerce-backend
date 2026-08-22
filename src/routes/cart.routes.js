const express = require("express");

const { authenticate, authorize } = require("../middlewares");
const {getCart, addItem,updateItem,removeItem,clearCart} = require("../controllers/cart.controller")
const { cartItemParamsSchema ,updateCartItemSchema,addCartItemSchema,validate} = require("../validators")
const router = express.Router();
router.use(authenticate)

router.get("/", authorize("cart:read"), getCart);

router.post(
  "/items",
  authorize("cart:write"),
  validate(addCartItemSchema, "body"),
  addItem,
);

router.patch(
  "/items/:productId",
  authorize("cart:item:update"),
  validate(cartItemParamsSchema, "params"),
  validate(updateCartItemSchema, "body"),
  updateItem,
);

router.delete(
  "/items/:productId",
  authorize("cart:item:delete"),
  validate(cartItemParamsSchema, "params"),
  removeItem,
);

router.delete("/",authorize("cart:clear"), clearCart);

module.exports = router;

