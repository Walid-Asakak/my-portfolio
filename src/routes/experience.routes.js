const express = require('express');
const router = express.Router();

const {
    getAllExperiences,
    getExperienceById,
    createNewExperience,
    deleteExperience,
    updateExperience
}= require('../controllers/experience.controller');

const { isAuthenticated } = require('../middlewares/auth.middleware');

// Get all experiences :
router.get('/', getAllExperiences);

// Get experience by id :
router.get('/:id', getExperienceById);

// Add a new experience (only admin) :
router.post('/', isAuthenticated, createNewExperience);

// Update an experience (only admin) :
router.put('/:id', isAuthenticated, updateExperience);

// Delete an experience (only admin) :
router.delete('/:id', isAuthenticated, deleteExperience);

module.exports = router;