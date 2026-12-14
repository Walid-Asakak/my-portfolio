const express = require('express');
const router = express.Router();

const {
    getAllProfile,
    getProfileById,
    createNewProfile,
    updateProfile,
    deleteProfile
} = require('../controllers/profile.controller');

const { isAuthenticated } = require('../middlewares/auth.middleware');

// Get all profile informations :
router.get('/', getAllProfile);

// Get profile by id :
router.get('/:id', getProfileById);

// Create a new profile (only admin) :
router.post('/', isAuthenticated, createNewProfile);

// Update a profile (only admin) :
router.put('/:id', isAuthenticated, updateProfile);

// Delete a profile (only admin) :
router.delete('/:id', isAuthenticated, deleteProfile);

module.exports = router;