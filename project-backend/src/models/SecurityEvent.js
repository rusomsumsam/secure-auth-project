const mongoose = require("mongoose");

const securityEventSchema = new mongoose.Schema(
    {
        event: {
            type: String,
            required: true,
            enum: [
                "REGISTRATION_SUCCESS",
                "REGISTRATION_FAILED",
                "LOGIN_SUCCESS",
                "LOGIN_FAILED",
                "LOGIN_RESTRICTED",
                "PROGRESSIVE_DELAY_APPLIED",
                "TEMPORARY_RESTRICTION_APPLIED",
                "RESTRICTION_EXPIRED",
                "RATE_LIMIT_TRIGGERED",
                "PASSWORD_RESET_REQUESTED",
                "PASSWORD_RESET_COMPLETED",
                "INVALID_RESET_TOKEN",
                "EXPIRED_RESET_TOKEN",
                "SESSION_INVALIDATED",
                "LOGOUT",
                "MALICIOUS_INPUT_REJECTED",
            ],
            index: true,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SecureUser",
            default: null,
        },
        emailHash: {
            type: String,
            default: null,
        },
        ip: {
            type: String,
            default: null,
        },
        reason: {
            type: String,
            default: null,
        },
        metadata: {
            type: Object,
            default: {},
        },
        timestamp: {
            type: Date,
            default: Date.now,
            index: true,
        },
    },
    {
        versionKey: false,
    }
);

module.exports = mongoose.model(
    "SecurityEvent",
    securityEventSchema,
    "security_events"
);