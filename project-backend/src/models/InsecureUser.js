const mongoose = require("mongoose");

const insecureUserSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
            // ⚠️ INTENTIONALLY INSECURE — Plaintext storage
            // Baseline configuration for comparison.
            // See Report Section 25 (Baseline Insecure Authentication Configuration).
            // NEVER use this pattern in production.
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "InsecureUser",
    insecureUserSchema,
    "users_insecure"
);