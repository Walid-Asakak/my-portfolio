const express = require('express');

const router = express.Router();

const {
    getAllSkills,
    getSkillById,
    createNewSkill,
    updateSkill,
    deleteSkill
} = require('../controllers/skill.controller');

// Get all skills :
router.get('/', getAllSkills);

// Get skill by id :
router.get('/:id', getSkillById);

// Create a new skill (only admin) :
router.post('/', createNewSkill);

// Update a skill (only admin) :
router.put('/:id', updateSkill);

// Delete a skill (only admin) :
router.delete('/:id', deleteSkill);

module.exports = router;