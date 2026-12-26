const mongoose = require("mongoose");

const secureUserSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },

        // ---------- Online-Attack Protection (Report §24.6) ----------
        failedAttempts: {
            type: Number,
            default: 0,
        },

        // ---------- Account-Availability Protection (Report §24.7) ----------
        // ⚠️ IWAPM term: "temporary restriction expiry" (not permanent lock)
        lockedUntil: {
            type: Date,
            default: null,
        },
        restrictionAppliedAt: {
            type: Date,
            default: null,
        },
        lastAttemptAt: {
            type: Date,
            default: null,
        },

        // ---------- Account Status ----------
        isActive: {
            type: Boolean,
            default: true,
        },
        lastLogin: {
            type: Date,
            default: null,
        },

        // ---------- Session-Protection (Report §24.9.2) ----------
        // Incremented on logout / password reset to invalidate all JWTs
        tokenVersion: {
            type: Number,
            default: 0,
        },

        // ---------- Recovery-Protection (Report §24.9.1) ----------
        resetTokenHash: {
            type: String,
            default: null,
        },
        resetTokenExpiresAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "SecureUser",
    secureUserSchema,
    "users_secure"
);