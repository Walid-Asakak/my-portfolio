const express = require('express');
const router = express.Router();

const {
    getAllExperiences,
    getExperienceById,
    createNewExperience,
    deleteExperience,
    updateExperience
}= require('../controllers/experience.controller');

// Get all experiences :
router.get('/', getAllExperiences);

// Get experience by id :
router.get('/:id', getExperienceById);

// Add a new experience (only admin) :
router.post('/', createNewExperience);

// Update an experience (only admin) :
router.put('/:id', updateExperience);

// Delete an experience (only admin) :
router.delete('/:id', deleteExperience);

module.exports = router;