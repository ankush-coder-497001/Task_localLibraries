const Subscription = require('../models/subscription.model');
const Payment = require('../models/payment.model');
const razorpay = require('../config/razorpay.config');

exports.createSubscription = async (req, res) => {
  try {
    const { planId, startDate, deliveryAddress } = req.body;

    // Create subscription
    const subscription = await Subscription.create({
      user: req.user.id,
      plan: planId,
      startDate,
      endDate: new Date(startDate).setDate(new Date(startDate).getDate() + plan.duration),
      deliveryAddress,
      totalAmount: plan.price
    });

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: plan.price * 100, // amount in paisa
      currency: 'INR',
      receipt: subscription._id.toString()
    });

    res.status(201).json({
      success: true,
      subscription,
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    // Verify signature
    const generated_signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(razorpayOrderId + '|' + razorpayPaymentId)
      .digest('hex');

    if (generated_signature !== razorpaySignature) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment signature'
      });
    }

    // Update payment status
    const payment = await Payment.findOneAndUpdate(
      { 'razorpay.orderId': razorpayOrderId },
      {
        status: 'completed',
        'razorpay.paymentId': razorpayPaymentId,
        'razorpay.signature': razorpaySignature
      },
      { new: true }
    );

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

exports.getUserSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user.id })
      .populate('plan')
      .populate('payment');

    res.status(200).json({
      success: true,
      subscriptions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.cancelSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { status: 'cancelled' },
      { new: true }
    );

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    res.status(200).json({
      success: true,
      subscription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};