const Experience = require('../models/experience.model');
const BaseRepository = require('../repositories/baseRepository.repository');

const experienceRepository = new BaseRepository(Experience);

// Create a new experience
const createNewExperience = async (req, res) => {
    try {
        const {company, job_title, description, start_date, end_date} = req.body;

        // All required fields must be provided
        if (!company || !company.trim() || !job_title || !job_title.trim() || !description || !description.trim()) {
            return res.status(400).json({
                message: 'Company, job title and description are required'
            });
        }
        
        // Add a new experience
        const newExperience = await experienceRepository.create({
            company: company.trim(),
            job_title: job_title.trim(),
            description: description.trim(),
            start_date:start_date || null, // Null if the start date is unknown
            end_date: end_date || null // Null if the end date is unknown
        });

        return res.status(201).json(newExperience);
    }
    catch(e){
        console.error('Create an experience error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get all experiences :
const getAllExperiences = async (req, res) => {
    try {
        const experiences = await experienceRepository.findAll();

        return res.status(200).json(experiences);
    }
    catch(e){
        console.error('Get all experiences error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get experience by ID :
const getExperienceById = async (req, res) => {
    try {
        const {id} = req.params;
        const experienceById = await experienceRepository.findById(id);

        if(!experienceById){
            return res.status(404).json({
                message: 'Experience not found'
            });
        }

        return res.status(200).json(experienceById);
    }
    catch(e){
        console.error('Get experience error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Update an experience
const updateExperience = async(req, res) => {
    try{
        const {id} = req.params;
        const {company, job_title, description, start_date, end_date} = req.body;

        // All required fields must be provided
        if (!company || !company.trim() || !job_title || !job_title.trim() || !description || !description.trim()) {
            return res.status(400).json({
                message: 'Company, job title and description are required'
            });
        }

        const updatedExperience = await experienceRepository.findById(id);

        if(!updatedExperience) {
            return res.status(404).json({
                message: 'Experience not found'
            });
        }

        await experienceRepository.update(updatedExperience, {
            company: company.trim(),
            job_title: job_title.trim(),
            description: description.trim(),
            start_date: start_date || null,
            end_date: end_date || null
        });

        return res.status(200).json(updatedExperience);
    }
    catch(e){
        console.error('Update experience error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete an experience :
const deleteExperience = async(req, res) => {
    try {
        const {id} = req.params;

        const deletedExperience = await experienceRepository.findById(id);

        if(!deletedExperience) {
            return res.status(404).json({
                message: 'Experience not found'
            });
        }

        await experienceRepository.delete(deletedExperience);

        return res.status(200).json({
            message: 'Experience deleted successfully'
        });
    }
    catch(e){
        console.error('Delete experience error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    getAllExperiences,
    getExperienceById,
    createNewExperience,
    deleteExperience,
    updateExperience
}