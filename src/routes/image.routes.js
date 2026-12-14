const express = require('express');
const router = express.Router();

const {
    getAllImages,
    getImageById,
    createNewImage,
    deleteImage,
    updateImage
}= require('../controllers/image.controller');

const { isAuthenticated } = require('../middlewares/auth.middleware');

// Get all image :
router.get('/', getAllImages);

// Get image by id :
router.get('/:id', getImageById);

// Add a new image (only admin) :
router.post('/', isAuthenticated, createNewImage);

// Update an image (only admin) :
router.put('/:id', isAuthenticated, updateImage);

// Delete an image (only admin) :
router.delete('/:id', isAuthenticated, deleteImage);

module.exports = router;