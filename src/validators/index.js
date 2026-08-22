const {baseListSchema} = require("./common/pagination.schema");
const {resourceIdSchema} = require("./common/unique-resource.schema");
const {
  registerSchema,
  loginSchema,
  verifyOtpSchema,
  resendOtpSchema
} = require("./auth.schema")

const {
  categoryListSchema,
  updateCategorySchema,
  createCategorySchema,
  listCategorySchema,
} = require("./category.schema");

const { forgotPasswordSchema, resetPasswordSchema } = require("./password-reset.schema")
const {
  listProductsSchema,
  createProductSchema,
  updateProductSchema
} = require("./product.schema")

const { cartItemParamsSchema, addCartItemSchema, updateCartItemSchema } = require("./cart.schema");

const { getInventorySchema,updateInventorySchema,createInventorySchema } = require("./inventory.schema");
const validate = require("./validate");

module.exports = {
  baseListSchema,
  resourceIdSchema,

  forgotPasswordSchema,
  resetPasswordSchema,

  registerSchema,
  loginSchema,
  verifyOtpSchema,
  resendOtpSchema,

  listProductsSchema,
  createProductSchema,
  updateProductSchema,

  listCategorySchema,
  updateCategorySchema,
  createCategorySchema,

  cartItemParamsSchema,
  updateCartItemSchema,
  addCartItemSchema,

  getInventorySchema,
  createInventorySchema,
  updateInventorySchema,

  validate,
};