const express = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const router = express.Router();
const validate = require("../validators/validate");
const { authLimiter } = require("../middlewares/limiters");
const {registerSchema,loginSchema,verifyOtpSchema} = require("../validators/auth.schema");


router.post("/register",authLimiter,validate(registerSchema),authController.register);
router.post("/login",authLimiter, validate(loginSchema), authController.login);
router.get("/profile",authMiddleware.authenticate, authController.profile);
router.post("/logout", authMiddleware.authenticate, authController.logout);
router.post("/register/verify-otp",authLimiter, validate(verifyOtpSchema),authController.verifyOtp)

module.exports = router;
  