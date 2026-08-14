const { z } = require("zod");
const { baseListSchema } = require("./common/pagination.schema");

const orderListSchema = baseListSchema.extend({
  sortBy: z.enum(["created_at", "grand_total", "status"]).default("created_at"),

  status: z.enum(["PENDING", "PAID", "SHIPPED", "DELIVERED"]).optional(),

  fromDate: z.string().optional(),

  toDate: z.string().optional(),
});
module.exports = {orderListSchema}