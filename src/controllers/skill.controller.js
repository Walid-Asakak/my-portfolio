const Skill = require('../models/skill.model');
const Category = require('../models/category.model');
const BaseRepository = require('../repositories/baseRepository.repository');

const skillRepository = new BaseRepository(Skill);
const categoryRepository = new BaseRepository(Category);

// Create a new skill
const createNewSkill = async (req, res) => {
    try {
        const {name, icon, id_category} = req.body;

        // All required fields must be provided
        if (!name || !name.trim() || !icon || !icon.trim() || !id_category) {
            return res.status(400).json({
                message: 'Name, icon and category are required'
            });
        }

        // The category must exist
        const category = await categoryRepository.findById(id_category);

        if(!category){
            return res.status(404).json({
                message: 'Category not found'
            });
        }
        
        // Add a skill in an existing category
        const newSkill = await skillRepository.create({
            name: name.trim(),
            icon: icon.trim(),
            id_category
        });

        return res.status(201).json(newSkill);
    }
    catch(e){
        console.error('Create a skill error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get all skills :
const getAllSkills = async (req, res) => {
    try {
        const skills = await skillRepository.findAll();

        return res.status(200).json(skills);
    }
    catch(e){
        console.error('Get all skills error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get skill by ID :
const getSkillById = async (req, res) => {
    try {
        const {id} = req.params;
        const skillById = await skillRepository.findById(id);

        if(!skillById){
            return res.status(404).json({
                message: 'Skill not found'
            });
        }

        return res.status(200).json(skillById);
    }
    catch(e){
        console.error('Get skill error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Update a skill
const updateSkill = async(req, res) => {
    try{
        const {id} = req.params;
        const {name, icon, id_category} = req.body;

        // All required fields must be provided
        if (!name || !name.trim() || !icon || !icon.trim() || !id_category) {
            return res.status(400).json({
                message: 'Name, icon and category are required'
            });
        }

        const updatedSkill = await skillRepository.findById(id);

        if(!updatedSkill) {
            return res.status(404).json({
                message: 'Skill not found'
            });
        }

        // Check if the category exists 
        const category = await categoryRepository.findById(id_category);

        if (!category) {
            return res.status(404).json({
                message: 'Category not found'
            });
        }

        await skillRepository.update(updatedSkill, {
            name: name.trim(),
            icon: icon.trim(),
            id_category
        });

        return res.status(200).json(updatedSkill);
    }
    catch(e){
        console.error('Update skill error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete a skill :
const deleteSkill = async(req, res) => {
    try {
        const {id} = req.params;

        const deletedSkill = await skillRepository.findById(id);

        if(!deletedSkill) {
            return res.status(404).json({
                message: 'Skill not found'
            });
        }

        await skillRepository.delete(deletedSkill);

        return res.status(200).json({
            message: 'Skill deleted successfully'
        });
    }
    catch(e){
        console.error('Delete skill error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    getAllSkills,
    getSkillById,
    createNewSkill,
    deleteSkill,
    updateSkill
}