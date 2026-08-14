const express = require("express");
const {register,login,profile,logout,verifyOtp,refresh,forgotPassword,resetPassword} = require("../controllers/auth.controller");
const {authLimiter,authenticate} = require("../middlewares");
const router = express.Router();
const {
  registerSchema,
  loginSchema,
  resetPasswordSchema,
  forgotPasswordSchema,
  verifyOtpSchema,
  validate,
} = require("../validators");


router.post("/register",authLimiter,validate(registerSchema),register,
);
router.post("/login",authLimiter, validate(loginSchema),login);
router.post("/refresh", authLimiter, refresh);
router.post("/register/verify-otp",authLimiter, validate(verifyOtpSchema),verifyOtp);
router.get("/profile",authenticate, profile);
router.post("/logout",authenticate, logout);
router.post("/forget-password", validate(forgotPasswordSchema), forgotPassword);
router.post("/reset-password", validate(resetPasswordSchema), resetPassword);

module.exports = router;
  