const Payment = require('../models/payment.model');
const razorpay = require('../config/razorpay.config');
const crypto = require('crypto');

// Create payment order
exports.createOrder = async (req, res) => {
  try {
    const { amount, currency = 'INR' } = req.body;

    const order = await razorpay.orders.create({
      amount: amount * 100, // Convert to paise
      currency,
      receipt: `receipt_${Date.now()}`
    });

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Verify payment
exports.verifyPayment = async (req, res) => {
  try {
    const {
      orderCreationId,
      razorpayPaymentId,
      razorpaySignature,
      subscriptionId,
      amount
    } = req.body;

    const shasum = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
    shasum.update(`${orderCreationId}|${razorpayPaymentId}`);
    const digest = shasum.digest('hex');

    if (digest !== razorpaySignature) {
      return res.status(400).json({
        success: false,
        message: 'Transaction not legitimate'
      });
    }

    // Create payment record
    const payment = await Payment.create({
      user: req.user.id,
      subscription: subscriptionId,
      amount,
      razorpay: {
        orderId: orderCreationId,
        paymentId: razorpayPaymentId,
        signature: razorpaySignature
      },
      status: 'completed',
      paymentMethod: 'razorpay'
    });

    res.status(200).json({
      success: true,
      payment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get payment history
exports.getPaymentHistory = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user.id })
      .populate('subscription')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      payments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};