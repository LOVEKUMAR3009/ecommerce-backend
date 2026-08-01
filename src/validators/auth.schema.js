const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().min(3).max(100),

  email: z.string().email(),

  password: z.string().min(8),
});

const loginSchema = z.object({
  email: z.string().email(),

  password: z.string().min(8),
});


const verifyOtpSchema = z.object({
  email: z.string().email(),

  otp: z.string().length(6),
});

const resendOtpSchema = z.object({
  email: z.string().email(),
});

module.exports = {
  registerSchema,
  loginSchema,
  verifyOtpSchema,
  resendOtpSchema
};
