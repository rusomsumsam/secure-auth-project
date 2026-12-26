const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const SecureUser = require("../models/SecureUser");
const securityLogger = require("../services/securityLogger");

// ---------- Constants ----------
const BCRYPT_ROUNDS = 12;
const MAX_FAILED_ATTEMPTS = 5;
const RESTRICTION_MINUTES = 5;
const PROGRESSIVE_DELAY_BASE_MS = 800;
const RESET_TOKEN_TTL_MINUTES = 15;
const RESET_TOKEN_BYTES = 32;

// ---------- Helpers ----------
const isProduction = () => process.env.NODE_ENV === "production";

const setAuthCookie = (res, token, maxAgeMs) => {
    const prod = isProduction();
    res.cookie("secureAuthToken", token, {
        httpOnly: true,
        secure: prod,
        sameSite: prod ? "none" : "lax",
        maxAge: maxAgeMs,
        path: "/",
    });
};

const clearAuthCookie = (res) => {
    const prod = isProduction();
    res.clearCookie("secureAuthToken", {
        httpOnly: true,
        secure: prod,
        sameSite: prod ? "none" : "lax",
        path: "/",
    });
};

const issueToken = (user) =>
    jwt.sign(
        {
            userId: user._id.toString(),
            role: user.role,
            tokenVersion: user.tokenVersion || 0,
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

const hashToken = (raw) =>
    crypto.createHash("sha256").update(raw).digest("hex");

// ==========================================================
// REGISTER
// ==========================================================
const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await SecureUser.findOne({ email });
        if (existingUser) {
            await securityLogger.log({
                event: "REGISTRATION_FAILED",
                email,
                ip: req.ip,
                reason: "EMAIL_EXISTS",
            });

            return res.status(409).json({
                message: "Email already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);

        const user = new SecureUser({
            username,
            email,
            password: hashedPassword,
        });

        await user.save();

        await securityLogger.log({
            event: "REGISTRATION_SUCCESS",
            userId: user._id,
            email: user.email,
            ip: req.ip,
        });

        return res.status(201).json({
            message: "Secure User Registered ✅",
        });
    } catch (error) {
        console.error("Secure registration error:", error.message);

        await securityLogger.log({
            event: "REGISTRATION_FAILED",
            email: req.body?.email,
            ip: req.ip,
            reason: "SERVER_ERROR",
        });

        return res.status(500).json({ message: "Server Error" });
    }
};

// ==========================================================
// LOGIN — Progressive delay + Temporary restriction
// ==========================================================
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const now = new Date();

        const user = await SecureUser.findOne({ email });

        // ⚠️ Generic — no user enumeration
        if (!user) {
            await securityLogger.log({
                event: "LOGIN_FAILED",
                email,
                ip: req.ip,
                reason: "USER_NOT_FOUND",
            });
            return res.status(401).json({ message: "Invalid credentials" });
        }

        if (!user.isActive) {
            await securityLogger.log({
                event: "LOGIN_FAILED",
                userId: user._id,
                ip: req.ip,
                reason: "ACCOUNT_INACTIVE",
            });
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Temporary restriction still active
        if (user.lockedUntil && user.lockedUntil > now) {
            const remainingSec = Math.ceil(
                (user.lockedUntil - now) / 1000
            );

            await securityLogger.log({
                event: "LOGIN_RESTRICTED",
                userId: user._id,
                ip: req.ip,
                reason: "TEMPORARY_RESTRICTION_ACTIVE",
                metadata: { remainingSec },
            });

            return res.status(429).json({
                message: "Too many attempts. Please try again later.",
                retryAfter: remainingSec,
            });
        }

        // Expired restriction — clean up
        if (user.lockedUntil && user.lockedUntil <= now) {
            user.lockedUntil = null;
            user.restrictionAppliedAt = null;
            user.failedAttempts = 0;
            await user.save();

            await securityLogger.log({
                event: "RESTRICTION_EXPIRED",
                userId: user._id,
                ip: req.ip,
            });
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            user.failedAttempts = 0;
            user.lockedUntil = null;
            user.restrictionAppliedAt = null;
            user.lastAttemptAt = now;
            user.lastLogin = now;
            await user.save();

            const token = issueToken(user);
            setAuthCookie(res, token, 60 * 60 * 1000);

            await securityLogger.log({
                event: "LOGIN_SUCCESS",
                userId: user._id,
                ip: req.ip,
            });

            return res.status(200).json({
                message: "Secure Login Success ✅",
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role,
                    lastLogin: user.lastLogin,
                },
            });
        }

        // ❌ Wrong password
        user.failedAttempts += 1;
        user.lastAttemptAt = now;

        // Progressive delay (attempts 3, 4)
        if (
            user.failedAttempts >= 3 &&
            user.failedAttempts < MAX_FAILED_ATTEMPTS
        ) {
            const delayMs =
                (user.failedAttempts - 2) * PROGRESSIVE_DELAY_BASE_MS;
            await new Promise((r) => setTimeout(r, delayMs));

            await securityLogger.log({
                event: "PROGRESSIVE_DELAY_APPLIED",
                userId: user._id,
                ip: req.ip,
                metadata: {
                    failedAttempts: user.failedAttempts,
                    delayMs,
                },
            });
        }

        // Temporary restriction (attempt 5)
        if (user.failedAttempts >= MAX_FAILED_ATTEMPTS) {
            user.lockedUntil = new Date(
                now.getTime() + RESTRICTION_MINUTES * 60 * 1000
            );
            user.restrictionAppliedAt = now;
            await user.save();

            await securityLogger.log({
                event: "TEMPORARY_RESTRICTION_APPLIED",
                userId: user._id,
                ip: req.ip,
                metadata: {
                    failedAttempts: user.failedAttempts,
                    restrictionMinutes: RESTRICTION_MINUTES,
                },
            });

            return res.status(429).json({
                message: "Too many attempts. Please try again later.",
                retryAfter: RESTRICTION_MINUTES * 60,
            });
        }

        await user.save();

        await securityLogger.log({
            event: "LOGIN_FAILED",
            userId: user._id,
            ip: req.ip,
            reason: "INVALID_PASSWORD",
            metadata: { failedAttempts: user.failedAttempts },
        });

        // ⚠️ Generic — no attempt count
        return res.status(401).json({ message: "Invalid credentials" });
    } catch (error) {
        console.error("Secure login error:", error.message);
        return res.status(500).json({ message: "Server Error" });
    }
};

// ==========================================================
// PROFILE
// ==========================================================
const getProfile = async (req, res) => {
    try {
        const user = await SecureUser.findById(req.user.userId).select(
            "-password -resetTokenHash -resetTokenExpiresAt"
        );

        if (!user) {
            return res.status(404).json({
                message: "Secure user not found",
            });
        }

        return res.status(200).json({
            message: "Protected profile accessed successfully ✅",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                isActive: user.isActive,
                lastLogin: user.lastLogin,
            },
        });
    } catch (error) {
        console.error("Profile error:", error.message);
        return res.status(500).json({ message: "Server Error" });
    }
};

// ==========================================================
// LOGOUT — invalidate all existing JWTs
// ==========================================================
const logout = async (req, res) => {
    try {
        await SecureUser.findByIdAndUpdate(req.user.userId, {
            $inc: { tokenVersion: 1 },
        });

        clearAuthCookie(res);

        await securityLogger.log({
            event: "LOGOUT",
            userId: req.user.userId,
            ip: req.ip,
        });

        return res.status(200).json({
            message: "Logged out successfully",
        });
    } catch (error) {
        console.error("Logout error:", error.message);
        return res.status(500).json({ message: "Server Error" });
    }
};

// ==========================================================
// FORGOT PASSWORD — generic response, hashed token
// ==========================================================
const forgotPassword = async (req, res) => {
    const GENERIC_MESSAGE =
        "If an account exists, a reset link has been sent.";

    try {
        const { email } = req.body || {};

        if (typeof email !== "string" || !email.trim()) {
            return res.status(200).json({ message: GENERIC_MESSAGE });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await SecureUser.findOne({ email: normalizedEmail });

        if (!user) {
            await securityLogger.log({
                event: "PASSWORD_RESET_REQUESTED",
                email: normalizedEmail,
                ip: req.ip,
                reason: "USER_NOT_FOUND",
            });
            return res.status(200).json({ message: GENERIC_MESSAGE });
        }

        const rawToken = crypto
            .randomBytes(RESET_TOKEN_BYTES)
            .toString("hex");
        const tokenHash = hashToken(rawToken);

        user.resetTokenHash = tokenHash;
        user.resetTokenExpiresAt = new Date(
            Date.now() + RESET_TOKEN_TTL_MINUTES * 60 * 1000
        );
        await user.save();

        await securityLogger.log({
            event: "PASSWORD_RESET_REQUESTED",
            userId: user._id,
            ip: req.ip,
        });

        const response = { message: GENERIC_MESSAGE };

        // ⚠️ Controlled experiment only — return token for testing
        // Remove this block before any production deployment
        if (!isProduction()) {
            response.debugResetToken = rawToken;
            response.debugResetExpiresAt = user.resetTokenExpiresAt;
        }

        return res.status(200).json(response);
    } catch (error) {
        console.error("Forgot password error:", error.message);
        return res.status(200).json({ message: GENERIC_MESSAGE });
    }
};

// ==========================================================
// RESET PASSWORD — single-use, hashed token
// ==========================================================
const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body || {};

        if (!token || typeof token !== "string") {
            return res
                .status(400)
                .json({ message: "Invalid or expired reset token" });
        }

        const tokenHash = hashToken(token);

        const user = await SecureUser.findOne({
            resetTokenHash: tokenHash,
        });

        if (!user) {
            await securityLogger.log({
                event: "INVALID_RESET_TOKEN",
                ip: req.ip,
            });
            return res
                .status(400)
                .json({ message: "Invalid or expired reset token" });
        }

        if (
            !user.resetTokenExpiresAt ||
            user.resetTokenExpiresAt <= new Date()
        ) {
            user.resetTokenHash = null;
            user.resetTokenExpiresAt = null;
            await user.save();

            await securityLogger.log({
                event: "EXPIRED_RESET_TOKEN",
                userId: user._id,
                ip: req.ip,
            });
            return res
                .status(400)
                .json({ message: "Invalid or expired reset token" });
        }

        user.password = await bcrypt.hash(password, BCRYPT_ROUNDS);

        // Consume token (single-use)
        user.resetTokenHash = null;
        user.resetTokenExpiresAt = null;

        // Clear restriction state
        user.failedAttempts = 0;
        user.lockedUntil = null;
        user.restrictionAppliedAt = null;

        // Invalidate all existing sessions
        user.tokenVersion = (user.tokenVersion || 0) + 1;

        await user.save();

        await securityLogger.log({
            event: "PASSWORD_RESET_COMPLETED",
            userId: user._id,
            ip: req.ip,
        });

        return res.status(200).json({
            message: "Password reset successful. Please log in again.",
        });
    } catch (error) {
        console.error("Reset password error:", error.message);
        return res.status(500).json({ message: "Server Error" });
    }
};

module.exports = {
    register,
    login,
    getProfile,
    logout,
    forgotPassword,
    resetPassword,
};