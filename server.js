require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const appearanceRoutes = require("./routes/appearanceRoutes");

const app = express();

const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Create uploads folder automatically
if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}

// Serve uploaded images
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// Serve static files (upload.html)
app.use(express.static(__dirname));

// Home Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        service: "Twinn.live Appearance AI"
    });
});

// Upload Page
app.get("/upload", (req, res) => {
    res.sendFile(path.join(__dirname, "upload.html"));
});

// Appearance APIs
app.use(
    "/api/appearance",
    appearanceRoutes
);

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});