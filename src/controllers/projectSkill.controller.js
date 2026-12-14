
const Project = require('../models/project.model');
const Skill = require('../models/skill.model');
const ProjectSkill = require('../models/projectSkill.model');
const BaseRepository = require('../repositories/baseRepository.repository');

const projectRepository = new BaseRepository(Project);
const skillRepository = new BaseRepository(Skill);
const projectSkillRepository = new BaseRepository(ProjectSkill);

// Create a new project-skill association (only admin)
const createProjectSkill = async (req, res) => {
    try {
        const {id_project, id_skill} = req.body;

        // All required fields must be provided
        if (!id_project || !id_skill) {
            return res.status(400).json({
                message: 'Project ID and skill ID are required'
            });
        }

        // Check if the project exists
        const project = await projectRepository.findById(id_project);

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Check if the skill exists
        const skill = await skillRepository.findById(id_skill);

        if (!skill) {
            return res.status(404).json({
                message: 'Skill not found'
            });
        }

        // Check if the association already exists
        const isExistingAssociation = await projectSkillRepository.findOne({
            where: { id_project, id_skill }
        });

        if (isExistingAssociation) {
            return res.status(409).json({
                message: 'This skill is already associated with this project'
            });
        }

        // Create the association
        const newAssociation = await projectSkillRepository.create({
            id_project,
            id_skill
        });

        return res.status(201).json(newAssociation);
    }
    catch(e) {
        console.error('Create project-skill association error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get all project-skill associations
const getAllProjectSkills = async (req, res) => {
    try {
        const associations = await projectSkillRepository.findAll();

        return res.status(200).json(associations);
    }
    catch(e) {
        console.error('Get all project-skill associations error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get a project-skill association by IDs
const getProjectSkillByIds = async (req, res) => {
    try {
        const {id_project, id_skill} = req.params;

        const association = await projectSkillRepository.findOne({
            where: { id_project, id_skill }
        });

        if (!association) {
            return res.status(404).json({
                message: 'Project-skill association not found'
            });
        }

        return res.status(200).json(association);
    }
    catch(e) {
        console.error('Get project-skill association error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete a project-skill association (only admin)
const deleteProjectSkill = async (req, res) => {
    try {
        const {id_project, id_skill} = req.params;

        // Find the association
        const association = await projectSkillRepository.findOne({
            where: { id_project, id_skill }
        });

        if (!association) {
            return res.status(404).json({
                message: 'Project-skill association not found'
            });
        }

        // Delete the association
        await projectSkillRepository.delete(association);

        return res.status(200).json({
            message: 'Project-skill association deleted successfully'
        });
    }
    catch(e) {
        console.error('Delete project-skill association error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    createProjectSkill,
    getAllProjectSkills,
    getProjectSkillByIds,
    deleteProjectSkill
};