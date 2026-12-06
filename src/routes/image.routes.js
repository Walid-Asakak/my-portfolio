const express = require('express');
const router = express.Router();

const {
    getAllImages,
    getImageById,
    createNewImage,
    deleteImage,
    updateImage
}= require('../controllers/image.controller');

// Get all image :
router.get('/', getAllImages);

// Get image by id :
router.get('/:id', getImageById);

// Add a new image (only admin) :
router.post('/', createNewImage);

// Update an image (only admin) :
router.put('/:id', updateImage);

// Delete an image (only admin) :
router.delete('/:id', deleteImage);

module.exports = router;