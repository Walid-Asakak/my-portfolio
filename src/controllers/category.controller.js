const Category = require("../models/category.model");

// Create a new category :
const createNewCategory = async (req, res) => {
    try {
        const {name_category} = req.body;

        // Check that the category name is not empty or only whitespace
        if (!name_category || !name_category.trim()) {
            return res.status(400).json({
                message: 'Category name is required'
            });
        }
        
        const newCategory = await Category.create({
            name_category: name_category.trim()
        });

        return res.status(201).json(newCategory)
    }
    catch(e){
        console.error('Create a category error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get all categories :
const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();

        return res.status(200).json(categories);
    }
    catch(e){
        console.error('Get all categories error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get category by ID :
const getCategoryById = async (req, res) => {
    try {
        const {id} = req.params;
        const category = await Category.findByPk(id);

        if(!category){
            return res.status(404).json({
                message: 'Category not found'
            });
        }

        return res.status(200).json(category);
    }
    catch(e){
        console.error('Get category error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Update a category
const updateCategory = async(req, res) => {
    try{
        const {id} = req.params;
        const {name_category} = req.body;

        // Check that the category name is not empty or only whitespace
        if (!name_category || !name_category.trim()) {
            return res.status(400).json({
                message: 'Category name is required'
            });
        }

        const updatedCategory = await Category.findByPk(id);

        if(!updatedCategory) {
            return res.status(404).json({
                message: 'Category not found'
            });
        }

        await updatedCategory.update({
            name_category: name_category.trim()
        });

        return res.status(200).json(updatedCategory);
    }
    catch(e){
        console.error('Update category error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete a category :
const deleteCategory = async(req, res) => {
    try {
        const {id} = req.params;

        const deletedCategory = await Category.findByPk(id);

        if(!deletedCategory) {
            return res.status(404).json({
                message: 'Category not found'
            });
        }

        await deletedCategory.destroy();

        return res.status(200).json({
            message: 'Category deleted successfully'
        });
    }
    catch(e){
        console.error('Delete category error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createNewCategory,
    deleteCategory,
    updateCategory

}
