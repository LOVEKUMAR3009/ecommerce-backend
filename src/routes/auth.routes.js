const express = require("express");
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const router = express.Router();
const validate = require("../validators/validate");
const {
  registerSchema,
  loginSchema,
  verifyOtpSchema,
} = require("../validators/auth.schema");


router.post("/register",validate(registerSchema),authController.register);
router.post("/login", validate(loginSchema), authController.login);
router.get("/profile",authMiddleware.authenticate, authController.profile);
router.get("/logout", authMiddleware.authenticate, authController.logout);
router.post("/register/verify-otp",validate(verifyOtpSchema),authController.verifyOtp)

module.exports = router;
