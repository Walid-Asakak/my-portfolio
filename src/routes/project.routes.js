const express = require('express');
const router = express.Router();

const {
    createNewProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
}= require('../controllers/project.controller');

// Get all projects :
router.get('/', getAllProjects);

// Get project by id :
router.get('/:id', getProjectById);

// Add a new project (only admin) :
router.post('/', createNewProject);

// Update a project (only admin) :
router.put('/:id', updateProject);

// Delete a project (only admin) :
router.delete('/:id', deleteProject);

module.exports = router;