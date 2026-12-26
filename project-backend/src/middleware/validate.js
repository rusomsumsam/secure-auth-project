// Report §24.3 — Input-Protection Layer

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateRegister = (req, res, next) => {
    const body = req.body || {};
    const { username, email, password } = body;

    if (
        typeof username !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string"
    ) {
        return res.status(400).json({ message: "Invalid input types" });
    }

    if (!username.trim() || !email.trim() || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    if (!EMAIL_REGEX.test(email.trim())) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    const trimmedUsername = username.trim();
    if (trimmedUsername.length < 3 || trimmedUsername.length > 30) {
        return res
            .status(400)
            .json({ message: "Username must be 3-30 characters" });
    }

    if (password.length < 8 || password.length > 128) {
        return res
            .status(400)
            .json({ message: "Password must be 8-128 characters" });
    }

    if (
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password)
    ) {
        return res.status(400).json({
            message:
                "Password must contain uppercase, lowercase, and a number",
        });
    }

    req.body.username = trimmedUsername;
    req.body.email = email.trim().toLowerCase();

    next();
};

const validateLogin = (req, res, next) => {
    const body = req.body || {};
    const { email, password } = body;

    if (typeof email !== "string" || typeof password !== "string") {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    if (!email.trim() || !password) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    if (email.length > 254 || password.length > 128) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    req.body.email = email.trim().toLowerCase();

    next();
};

const validateResetPassword = (req, res, next) => {
    const { password } = req.body || {};

    if (
        typeof password !== "string" ||
        password.length < 8 ||
        password.length > 128 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password)
    ) {
        return res.status(400).json({
            message:
                "Password must be 8-128 characters and contain uppercase, lowercase, and a number",
        });
    }

    next();
};

module.exports = {
    validateRegister,
    validateLogin,
    validateResetPassword,
};