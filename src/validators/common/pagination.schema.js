const { z } = require("zod");

const baseListSchema = z.object({
  limit: z.coerce.number().min(1).max(100).default(20),
  offset: z.coerce.number().min(0).default(0),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
}).strict();
module.exports = {baseListSchema};