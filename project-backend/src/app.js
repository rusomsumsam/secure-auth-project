const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");
const routes = require("./routes");

const app = express();

// ✅ Trust proxy (for rate limiting / IP detection behind proxies)
app.set("trust proxy", 1);

// ✅ CORS from environment
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
    cors({
        origin: allowedOrigins,
        credentials: true,
    })
);

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

connectDB();

app.use("/api", routes);

app.get("/", (req, res) => {
    res.send("App working ✅");
});

// ✅ Global error handler
app.use((err, req, res, next) => {
    console.error("Global error:", err.message);
    res.status(500).json({ message: "Server Error" });
});

module.exports = app;