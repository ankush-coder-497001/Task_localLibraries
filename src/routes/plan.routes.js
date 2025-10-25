const express = require('express');
const router = express.Router();
const planController = require('../controllers/plan.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');
const { validateRequest, planValidation } = require('../middleware/validation.middleware');

// Public routes
router.get('/', planController.getPlans);
router.get('/:id', planController.getPlanById);

// Protected routes for admins
router.use(protect);
router.use(restrictTo('admin'));

router.post('/', planValidation, validateRequest, planController.createPlan);
router.put('/:id', planValidation, validateRequest, planController.updatePlan);
router.delete('/:id', planController.deletePlan);

module.exports = router;