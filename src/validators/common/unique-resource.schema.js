const { z } = require("zod");

const resourceIdSchema = z.object({
    id: z.coerce.number().int().positive(),
  }).strict();

module.exports = {resourceIdSchema};
