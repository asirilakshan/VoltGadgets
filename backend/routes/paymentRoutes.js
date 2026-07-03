const express = require("express");
const router = express.Router();
const { getAllPayments, updatePaymentStatus } = require("../controllers/paymentController");
const { protect, admin } = require("../middleware/authMiddleware");

router.get("/", protect, admin, getAllPayments);
router.put("/:id", protect, admin, updatePaymentStatus);

module.exports = router;
