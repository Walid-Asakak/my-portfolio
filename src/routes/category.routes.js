const express = require('express');
const router = express.Router();

const {
    getAllCategories,
    getCategoryById,
    createNewCategory,
    updateCategory,
    deleteCategory
} = require('../controllers/category.controller');

const { isAuthenticated } = require('../middlewares/auth.middleware');

// Get all categories :
router.get('/', getAllCategories);

// Get category by id :
router.get('/:id', getCategoryById);

// Create a new category (only admin) :
router.post('/', isAuthenticated, createNewCategory);

// Update a category (only admin) :
router.put('/:id', isAuthenticated, updateCategory);

// Delete a category (only admin) :
router.delete('/:id', isAuthenticated, deleteCategory);

module.exports = router;