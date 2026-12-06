const Project = require('../models/project.model');
const BaseRepository = require('../repositories/baseRepository.repository');

const projectRepository = new BaseRepository(Project);

// Create a new project
const createNewProject = async (req, res) => {
    try {
        const {title, description, github_url} = req.body;

        // All required fields must be provided
        if (!title || !title.trim() || !description || !description.trim()) {
            return res.status(400).json({
                message: 'Title and description are required' // github_url is optionnal (can be null)
            });
        }
        
        // Add a new project
        const newProject = await projectRepository.create({
            title: title.trim(),
            description: description.trim(),
            github_url: github_url || null // Null if no github link
        });

        return res.status(201).json(newProject);
    }
    catch(e){
        console.error('Create a project error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get all projects 
const getAllProjects = async (req, res) => {
    try {
        const projects = await projectRepository.findAll();

        return res.status(200).json(projects);
    }
    catch(e){
        console.error('Get all projects error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get project by id
const getProjectById = async (req, res) => {
    try {
        const {id} = req.params;
        const projectById = await projectRepository.findById(id);

        if(!projectById){
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        return res.status(200).json(projectById);
    }
    catch(e){
        console.error('Get project by id error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Update a project 
const updateProject = async(req, res) => {
    try{
        const {id} = req.params;
        const {title, description, github_url} = req.body;

        // All required fields must be provided
        if (!title || !title.trim() || !description || !description.trim()) {
            return res.status(400).json({
                message: 'Title and description are required' // github_url is optionnal
            });
        }

        const updatedProject = await projectRepository.findById(id);

        if(!updatedProject) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        await projectRepository.update(updatedProject, {
            title: title.trim(),
            description: description.trim(),
            github_url: github_url || null, // github link is optionnal (can be null)
        });

        return res.status(200).json(updatedProject);
    }
    catch(e){
        console.error('Update project error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete a project
const deleteProject = async(req, res) => {
    try {
        const {id} = req.params;

        const deletedProject = await projectRepository.findById(id);

        if(!deletedProject) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        await projectRepository.delete(deletedProject);

        return res.status(200).json({
            message: 'Project deleted successfully'
        });
    }
    catch(e){
        console.error('Delete project error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    createNewProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
};