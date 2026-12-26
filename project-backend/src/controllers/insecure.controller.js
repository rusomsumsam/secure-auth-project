const InsecureUser = require("../models/InsecureUser");

// ⚠️ INTENTIONALLY INSECURE — Baseline configuration
// Report §25 — Baseline Insecure Authentication Configuration
// Vulnerabilities demonstrated:
//   - Plaintext password storage
//   - No input validation
//   - User enumeration (different messages)
//   - No rate limiting
//   - No security logging
// NEVER deploy this code to production.

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body || {};

        const user = new InsecureUser({
            username,
            email,
            password, // ❌ Plaintext
        });

        await user.save();

        return res.status(201).json({
            message: "Insecure User Registered ✅",
        });
    } catch (error) {
        console.error("Insecure registration error:", error.message);
        return res.status(500).json({
            message: "Server Error",
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        // ❌ Baseline: user enumeration
        const existingUser = await InsecureUser.findOne({ email });

        if (!existingUser) {
            return res.status(404).json({
                message: "Email not found ❌",
            });
        }

        // ❌ Baseline: plaintext password comparison
        if (existingUser.password !== password) {
            return res.status(401).json({
                message: "Wrong password ❌",
            });
        }

        return res.status(200).json({
            message: "Insecure Login Success ✅",
        });
    } catch (error) {
        console.error("Insecure login error:", error.message);
        return res.status(500).json({
            message: "Server Error",
        });
    }
};

module.exports = {
    register,
    login,
};