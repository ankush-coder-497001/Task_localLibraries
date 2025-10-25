const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');
const { validateRequest } = require('../middleware/validation.middleware');

// Admin Authentication
router.post('/login', adminController.login);

// Protected Admin Routes
router.use(protect);
router.use(restrictTo('admin'));

// Analytics
router.get('/analytics', adminController.getAnalytics);

// User Management
router.get('/users', adminController.listUsers);
router.put('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUser);

// Plan Management
router.post('/plans', adminController.createPlan);
router.get('/plans', adminController.listPlans);
router.put('/plans/:id', adminController.updatePlan);
router.delete('/plans/:id', adminController.deletePlan);

// Meal Management
router.post('/meals', adminController.createMeal);
router.get('/meals', adminController.listMeals);
router.put('/meals/:id', adminController.updateMeal);
router.delete('/meals/:id', adminController.deleteMeal);

// Order/Subscription Management
router.get('/subscriptions', adminController.listSubscriptions);
router.put('/subscriptions/:id', adminController.updateSubscriptionStatus);



// Blog Management
router.post('/blogs', adminController.createBlog);
router.get('/blogs', adminController.listBlogs);
router.put('/blogs/:id', adminController.updateBlog);
router.delete('/blogs/:id', adminController.deleteBlog);

module.exports = router;