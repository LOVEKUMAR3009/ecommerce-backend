const { z } = require("zod");
const { baseListSchema } = require("./common/pagination.schema");
const listCategorySchema = baseListSchema.extend({
  sortBy: z.enum(["name", "created_at"]).default("created_at"),
  search: z.string().trim().optional(),
  parent_id: z.union([z.coerce.number().int().positive(), z.literal("null").transform(()=>null)]).optional(),
}).strict();


const createCategorySchema = z.object({
    parent_id: z.coerce.number().int().positive().nullable().optional(),

    name: z.string().trim().min(1).max(255).transform((value) => value.toLowerCase()),

    description: z.string().optional(),
  }).strict();

const updateCategorySchema = z.object({
    parent_id: z.coerce.number().int().positive().nullable().optional(),

    name: z.string().trim().min(1).max(255).transform((value) => value.toLowerCase()).optional(),

    description: z.string().optional(),
  }).strict();

module.exports = {
  listCategorySchema,
  createCategorySchema,
  updateCategorySchema,
};

