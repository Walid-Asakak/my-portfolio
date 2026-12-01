const express = require('express');
const router = express.Router();

const {
    getAllCategories,
    getCategoryById,
    createNewCategory,
    updateCategory,
    deleteCategory
} = require('../controllers/category.controller');

// Get all categories :
router.get('/', getAllCategories);

// Get category by id :
router.get('/:id', getCategoryById);

// Create a new category (only admin) :
router.post('/', createNewCategory);

// Update a category (only admin) :
router.put('/:id', updateCategory);

// Delete a category (only admin) :
router.delete('/:id', deleteCategory);

module.exports = router;