const express = require('express');
const router = express.Router();
const mealController = require('../controllers/meal.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');
const { validateRequest, mealValidation } = require('../middleware/validation.middleware');

// Public routes
router.get('/', mealController.getMeals);
router.get('/:id', mealController.getMealById);

// Protected routes for admins
router.use(protect);
router.use(restrictTo('admin'));

router.post('/', mealValidation, validateRequest, mealController.createMeal);
router.put('/:id', mealValidation, validateRequest, mealController.updateMeal);
router.delete('/:id', mealController.deleteMeal);

module.exports = router;