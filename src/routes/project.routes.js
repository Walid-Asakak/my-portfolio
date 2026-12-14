const express = require('express');
const router = express.Router();

const {
    createNewProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
}= require('../controllers/project.controller');

const { isAuthenticated } = require('../middlewares/auth.middleware');

// Get all projects :
router.get('/', getAllProjects);

// Get project by id :
router.get('/:id', getProjectById);

// Add a new project (only admin) :
router.post('/', isAuthenticated, createNewProject);

// Update a project (only admin) :
router.put('/:id', isAuthenticated, updateProject);

// Delete a project (only admin) :
router.delete('/:id', isAuthenticated, deleteProject);

module.exports = router;