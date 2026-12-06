const Image = require('../models/image.model');
const Project = require('../models/project.model')
const BaseRepository = require('../repositories/baseRepository.repository');

const imageRepository = new BaseRepository(Image);
const projectRepository = new BaseRepository(Project);

// Add a new image
const createNewImage = async (req, res) => {
    try {
        const {url, text_alt, display_order, id_project} = req.body;

        // All required fields must be provided
        if (!url || !url.trim() || !text_alt || !text_alt.trim() || display_order === undefined || !id_project) {
            return res.status(400).json({
                message: 'URL, alternative text, display order and project ID are required'
            });
        }
        
        // Display order must not be a negative integer
        if (!Number.isInteger(Number(display_order)) || Number(display_order) < 0) {
            return res.status(400).json({
                message: 'Display order must not be a negative integer'
            });
        }

        // Verify if the project exists :
        const project = await projectRepository.findById(id_project);

        if(!project){
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        // Add a new image
        const newImage = await imageRepository.create({
            url: url.trim(),
            text_alt: text_alt.trim(),
            display_order: Number(display_order),
            id_project
        });

        return res.status(201).json(newImage);
    }
    catch(e){
        console.error('Add an image error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get all images 
const getAllImages = async (req, res) => {
    try {
        const images = await imageRepository.findAll();

        return res.status(200).json(images);
    }
    catch(e){
        console.error('Get all images error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get image by id
const getImageById = async (req, res) => {
    try {
        const {id} = req.params;

        const imageById = await imageRepository.findById(id);

        if(!imageById){
            return res.status(404).json({
                message: 'Image not found'
            });
        }

        return res.status(200).json(imageById);
    }
    catch(e){
        console.error('Get image error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Update an image 
const updateImage = async(req, res) => {
    try{
        const {id} = req.params;
        const {url, text_alt, display_order, id_project} = req.body;

        // All required fields must be provided
        if (!url || !url.trim() || !text_alt || !text_alt.trim() || display_order === undefined || !id_project) {
            return res.status(400).json({
                message: 'URL, alternative text, display order and project ID are required'
            });
        }

        const updatedImage = await imageRepository.findById(id);

        if(!updatedImage) {
            return res.status(404).json({
                message: 'Image not found'
            });
        }

        // Display order must not be a negative integer
        if (!Number.isInteger(Number(display_order)) || Number(display_order) < 0) {
            return res.status(400).json({
                message: 'Display order must not be a negative integer'
            });
        }

        // Check if the project exists
        const project = await projectRepository.findById(id_project);

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        await imageRepository.update(updatedImage, {
            url: url.trim(),
            text_alt: text_alt.trim(),
            display_order: Number(display_order),
            id_project
        });

        return res.status(200).json(updatedImage);
    }
    catch(e){
        console.error('Update image error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete an image
const deleteImage = async(req, res) => {
    try {
        const {id} = req.params;

        const deletedImage = await imageRepository.findById(id);

        if(!deletedImage) {
            return res.status(404).json({
                message: 'Image not found'
            });
        }

        await imageRepository.delete(deletedImage);

        return res.status(200).json({
            message: 'Image deleted successfully'
        });
    }
    catch(e){
        console.error('Delete image error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    createNewImage,
    getAllImages,
    getImageById,
    updateImage,
    deleteImage
};