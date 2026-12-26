const express = require("express");
const router = express.Router();

const {
    register,
    login,
    getProfile,
    logout,
    forgotPassword,
    resetPassword,
} = require("../controllers/secure.controller");

const {
    loginLimiter,
    registerLimiter,
    profileLimiter,
    passwordResetLimiter,
} = require("../middleware/rateLimiters");

const authenticateUser = require("../middleware/auth.middleware");

const {
    validateRegister,
    validateLogin,
    validateResetPassword,
} = require("../middleware/validate");

// ---------- Public ----------
router.post(
    "/register",
    registerLimiter,
    validateRegister,
    register
);

router.post(
    "/login",
    loginLimiter,
    validateLogin,
    login
);

router.post(
    "/forgot-password",
    passwordResetLimiter,
    forgotPassword
);

router.post(
    "/reset-password/:token",
    passwordResetLimiter,
    validateResetPassword,
    resetPassword
);

// ---------- Protected ----------
router.get(
    "/profile",
    authenticateUser,
    profileLimiter,
    getProfile
);

router.post("/logout", authenticateUser, logout);

module.exports = router;