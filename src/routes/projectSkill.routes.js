const express = require('express');
const router = express.Router();

const {
    createProjectSkill,
    getAllProjectSkills,
    getProjectSkillByIds,
    deleteProjectSkill
} = require('../controllers/projectSkill.controller');

const { isAuthenticated } = require('../middlewares/auth.middleware');

// Get all project-skill associations
router.get('/', getAllProjectSkills);

// Get an association by project id and skill id
router.get('/:id_project/:id_skill', getProjectSkillByIds);

// Create a new project-skill association (only admin) :
router.post('/', isAuthenticated, createProjectSkill);

// Delete a project-skill association (only admin) :
router.delete('/:id_project/:id_skill', isAuthenticated, deleteProjectSkill);

module.exports = router;