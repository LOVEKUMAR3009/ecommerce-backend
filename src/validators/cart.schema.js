const { z } = require("zod");

const cartItemParamsSchema = z
  .object({
    productId: z.coerce.number().int().positive(),
  })
  .strict();

const addCartItemSchema = z
  .object({
    productId: z.coerce.number().int().positive(),
    quantity: z.coerce.number().int().positive(),
  })
  .strict();

const updateCartItemSchema = z
  .object({
    quantity: z.coerce.number().int().nonnegative(),
  })
  .strict();

module.exports = {
  cartItemParamsSchema,
  addCartItemSchema,
  updateCartItemSchema,
};
