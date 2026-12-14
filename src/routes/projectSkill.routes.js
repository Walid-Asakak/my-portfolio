const express = require('express');
const router = express.Router();

const {
    createProjectSkill,
    getAllProjectSkills,
    getProjectSkillByIds,
    deleteProjectSkill
} = require('../controllers/projectSkill.controller');

// Get all project-skill associations
router.get('/', getAllProjectSkills);

// Get an association by project id and skill id
router.get('/:id_project/:id_skill', getProjectSkillByIds);

// Create a new profile (only admin) :
router.post('/', createProjectSkill);

// Delete a profile (only admin) :
router.delete('/:id_project/:id_skill', deleteProjectSkill);

module.exports = router;