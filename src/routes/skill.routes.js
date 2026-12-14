const express = require('express');

const router = express.Router();

const {
    getAllSkills,
    getSkillById,
    createNewSkill,
    updateSkill,
    deleteSkill
} = require('../controllers/skill.controller');

const { isAuthenticated } = require('../middlewares/auth.middleware');

// Get all skills :
router.get('/', getAllSkills);

// Get skill by id :
router.get('/:id', getSkillById);

// Create a new skill (only admin) :
router.post('/', isAuthenticated, createNewSkill);

// Update a skill (only admin) :
router.put('/:id', isAuthenticated, updateSkill);

// Delete a skill (only admin) :
router.delete('/:id', isAuthenticated, deleteSkill);

module.exports = router;