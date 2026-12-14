const Experience = require('../models/experience.model');
const Skill = require('../models/skill.model');
const ExperienceSkill = require('../models/experienceSkill.model');
const BaseRepository = require('../repositories/baseRepository.repository');

const experienceRepository = new BaseRepository(Experience);
const skillRepository = new BaseRepository(Skill);
const experienceSkillRepository = new BaseRepository(ExperienceSkill);

// Create a new experience-skill association (only admin)
const createExperienceSkill = async (req, res) => {
    try{
        const {id_experience, id_skill} = req.body;

        // All required fields must be provided
        if (!id_experience || !id_skill) {
            return res.status(400).json({
                message: 'Experience ID and skill ID are required'
            });
        }

        // Check if the experience exists
        const experience = await experienceRepository.findById(id_experience);

        if (!experience) {
            return res.status(404).json({
                message: 'Experience not found'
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
        const isExistingAssociation = await experienceSkillRepository.findOne({
            where: { id_experience, id_skill }
        });

        if (isExistingAssociation) {
            return res.status(409).json({
                message: 'This skill is already associated with this experience'
            });
        }

        // Create the association
        const newAssociation = await experienceSkillRepository.create({
            id_experience,
            id_skill
        });

        return res.status(201).json(newAssociation);
    }
    catch(e) {
        console.error('Create experience-skill association error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get all experience-skill associations  
const getAllExperienceSkills = async (req, res) => {
    try {
        const associations = await experienceSkillRepository.findAll();

        return res.status(200).json(associations);
    }
    catch(e) {
        console.error('Get all experience-skill associations error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get an experience-skill association by IDs
const getExperienceSkillByIds = async (req, res) => {
    try {
        const {id_experience, id_skill} = req.params;

        const association = await experienceSkillRepository.findOne({
            where: {id_experience, id_skill}
        });

        if (!association) {
            return res.status(404).json({
                message: 'Experience-skill association not found'
            });
        }

        return res.status(200).json(association);
    }
    catch(e) {
        console.error('Get experience-skill association error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete an experience-skill association
const deleteExperienceSkill = async (req, res) => {
    try {
        const {id_experience, id_skill} = req.params;
        
        // Find the association
        const association = await experienceSkillRepository.findOne({
            where: {id_experience, id_skill}
        });

        if (!association) {
            return res.status(404).json({
                message: 'Experience-skill association not found'
            });
        }

        // Delete the association
        await experienceSkillRepository.delete(association);

        return res.status(200).json({
            message: 'Experience-skill association deleted successfully'
        });
    }
    catch(e) {
        console.error('Delete experience-skill association error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    createExperienceSkill,
    getAllExperienceSkills,
    getExperienceSkillByIds,
    deleteExperienceSkill
}