const { z } = require("zod");

const getInventorySchema = z
  .object({
    productId: z.coerce.number().int().positive(),
  })
  .strict();

const createInventorySchema = z
  .object({
    productId: z.coerce.number().int().positive(),
    availableQuantity: z.number().int().min(0).default(0),
    reservedQuantity: z.number().int().min(0).default(0),
  })
  .strict();

const updateInventorySchema = z
  .object({
    availableQuantity: z.number().int().min(0).optional(),
    reservedQuantity: z.number().int().min(0).optional(),
  })
  .strict()

module.exports = {
  getInventorySchema,
  createInventorySchema,
  updateInventorySchema,
};
