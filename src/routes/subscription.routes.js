const express = require('express');
const router = express.Router();
const subscriptionController = require('../controllers/subscription.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.post('/', subscriptionController.createSubscription);
router.post('/verify-payment', subscriptionController.verifyPayment);
router.get('/', subscriptionController.getUserSubscriptions);
router.put('/:id/cancel', subscriptionController.cancelSubscription);

module.exports = router;