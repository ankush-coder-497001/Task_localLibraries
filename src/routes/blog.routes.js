const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blog.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');
const { validateRequest, blogValidation } = require('../middleware/validation.middleware');

// Public routes
router.get('/', blogController.getBlogs);
router.get('/:id', blogController.getBlogById);

// Protected routes
router.use(protect);

// Admin only routes
router.use(restrictTo('admin'));
router.post('/', blogValidation, validateRequest, blogController.createBlog);
router.put('/:id', blogValidation, validateRequest, blogController.updateBlog);
router.delete('/:id', blogController.deleteBlog);

module.exports = router;