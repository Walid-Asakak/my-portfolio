const express = require('express');
const router = express.Router();

const {
    createExperienceSkill,
    getAllExperienceSkills,
    getExperienceSkillByIds,
    deleteExperienceSkill
} = require('../controllers/experienceSkill.controller');

const { isAuthenticated } = require('../middlewares/auth.middleware');

// Get all experience-skill associations
router.get('/', getAllExperienceSkills);

// Get an experience-skill association by IDs
router.get('/:id_experience/:id_skill', getExperienceSkillByIds);

// Create a new experience-skill association (only admin) :
router.post('/', isAuthenticated, createExperienceSkill);

// Delete an experience-skill association (only admin) :
router.delete('/:id_experience/:id_skill', isAuthenticated, deleteExperienceSkill);

module.exports = router;