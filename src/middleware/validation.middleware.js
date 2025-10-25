const { validationResult, body } = require('express-validator');

exports.validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }
  next();
};

exports.registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/\d/)
    .withMessage('Password must contain a number'),
  body('phone').notEmpty().withMessage('Phone number is required')
];

exports.loginValidation = [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required')
];

exports.planValidation = [
  body('name').trim().notEmpty().withMessage('Plan name is required'),
  body('description').trim().notEmpty().withMessage('Plan description is required'),
  body('duration').isInt({ min: 1 }).withMessage('Duration must be a positive number'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('mealsPerDay').isInt({ min: 1 }).withMessage('Meals per day must be a positive number'),
  body('category').isIn(['weight-loss', 'muscle-gain', 'maintenance', 'vegan', 'keto'])
    .withMessage('Invalid plan category')
];

exports.mealValidation = [
  body('name').trim().notEmpty().withMessage('Meal name is required'),
  body('description').trim().notEmpty().withMessage('Meal description is required'),
  body('category').isIn(['breakfast', 'lunch', 'dinner', 'snack'])
    .withMessage('Invalid meal category'),
  body('nutritionInfo').isObject().withMessage('Nutrition info is required')
];

exports.blogValidation = [
  body('title').trim().notEmpty().withMessage('Blog title is required'),
  body('content').trim().notEmpty().withMessage('Blog content is required'),
  body('category').isIn(['nutrition', 'health', 'recipes', 'lifestyle', 'success-stories'])
    .withMessage('Invalid blog category')
];