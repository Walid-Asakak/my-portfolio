const express = require('express');
const router = express.Router();

const {
    getAllProfile,
    getProfileById,
    createNewProfile,
    updateProfile,
    deleteProfile
} = require('../controllers/profile.controller');

// Get all profile informations :
router.get('/', getAllProfile);

// Get profile by id :
router.get('/:id', getProfileById);

// Create a new profile (only admin) :
router.post('/', createNewProfile);

// Update a profile (only admin) :
router.put('/:id', updateProfile);

// Delete a profile (only admin) :
router.delete('/:id', deleteProfile);

module.exports = router;