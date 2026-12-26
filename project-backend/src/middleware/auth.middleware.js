const jwt = require("jsonwebtoken");
const SecureUser = require("../models/SecureUser");

const authenticateUser = async (req, res, next) => {
    try {
        const token = req.cookies.secureAuthToken;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await SecureUser.findById(decoded.userId).select(
            "tokenVersion isActive"
        );

        if (!user || !user.isActive) {
            return res.status(401).json({
                message: "Authentication required",
            });
        }

        const decodedVersion =
            typeof decoded.tokenVersion === "number"
                ? decoded.tokenVersion
                : 0;

        if (decodedVersion !== user.tokenVersion) {
            return res.status(401).json({
                message: "Session invalidated. Please log in again.",
            });
        }

        req.user = {
            userId: decoded.userId,
            role: decoded.role,
            tokenVersion: decodedVersion,
        };

        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                message:
                    "Authentication token has expired. Please log in again.",
            });
        }

        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                message: "Authentication required",
            });
        }

        console.error("Auth middleware error:", error.message);

        return res.status(500).json({
            message: "Server Error",
        });
    }
};

module.exports = authenticateUser;