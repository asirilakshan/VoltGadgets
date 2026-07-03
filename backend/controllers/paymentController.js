const Payment = require("../models/Payment");

// @desc Get all payments (admin)
// @route GET /api/payments
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find({})
      .populate("user", "name email")
      .populate("order", "totalPrice orderStatus")
      .sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Update payment status (admin)
// @route PUT /api/payments/:id
const updatePaymentStatus = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    payment.status = req.body.status || payment.status;
    if (req.body.transactionId) payment.transactionId = req.body.transactionId;
    const updated = await payment.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllPayments, updatePaymentStatus };
