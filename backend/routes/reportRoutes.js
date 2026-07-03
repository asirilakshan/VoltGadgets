const express = require("express");
const router = express.Router();
const { getSummary } = require("../controllers/reportController");
const { protect, admin } = require("../middleware/authMiddleware");

router.get("/summary", protect, admin, getSummary);

module.exports = router;
