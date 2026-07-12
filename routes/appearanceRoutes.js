const express = require("express");
const multer = require("multer");
const crypto = require("crypto");
const path = require("path");

const controller = require("../controllers/appearanceController");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(
            null,
            crypto.randomBytes(16).toString("hex") +
            path.extname(file.originalname)
        );
    }
});

const upload = multer({ storage });

const router = express.Router();

router.post(
    "/analyze",
    upload.single("file"),
    controller.analyze
);

module.exports = router;