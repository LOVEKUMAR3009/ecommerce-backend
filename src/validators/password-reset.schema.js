const { z } = require("zod");

const forgotPasswordSchema = z.object({
  email: z.string().email(),
}).strict();

const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8),
}).strict();

module.exports = {
  forgotPasswordSchema,
  resetPasswordSchema,
};
