const {baseListSchema} = require("./common/pagination.schema");
const { z } = require("zod");

const listProductsSchema = baseListSchema.extend({
  sortBy: z.enum(["name", "price", "created_at"]).default("created_at"),

  category_id: z.coerce.number().optional(),

  minPrice: z.coerce.number().optional(),

  maxPrice: z.coerce.number().optional(),

  status: z.enum(["ACTIVE", "INACTIVE"]).optional(),

  search: z.string().trim().optional(),
}).strict();


const createProductSchema = z.object({
    category_id: z.coerce.number().int().positive(),

    sku: z.string().trim().min(1).max(100),

    name: z.string().trim().min(1).max(255),

    description: z.string().trim().optional().nullable(),

    price: z.coerce.number().nonnegative(),

    status: z.enum(["ACTIVE", "INACTIVE"]).default("ACTIVE"),
  }).strict();

// UPDATE PRODUCT
const updateProductSchema = z.object({
    category_id: z.coerce.number().int().positive().optional(),

    sku: z.string().trim().min(1).max(100).optional(),

    name: z.string().trim().min(1).max(255).optional(),

    description: z.string().trim().optional().nullable(),

    price: z.coerce.number().nonnegative().optional(),

    status: z.enum(["ACTIVE", "INACTIVE"]).optional(),
  }).strict();


module.exports = {
  listProductsSchema,
  createProductSchema,
  updateProductSchema,
}; 