const crypto = require("crypto");
const SecurityEvent = require("../models/SecurityEvent");

const hashEmail = (email) => {
    if (!email || typeof email !== "string") return null;
    return crypto
        .createHash("sha256")
        .update(email.trim().toLowerCase())
        .digest("hex");
};

const log = async ({ event, userId, email, ip, reason, metadata = {} }) => {
    try {
        await SecurityEvent.create({
            event,
            userId: userId || null,
            emailHash: hashEmail(email),
            ip: ip || null,
            reason: reason || null,
            metadata,
            timestamp: new Date(),
        });
    } catch (err) {
        console.error("Security logging failed:", err.message);
    }
};

module.exports = { log, hashEmail };