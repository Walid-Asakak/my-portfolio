const Profile = require('../models/profile.model');
const BaseRepository = require('../repositories/baseRepository.repository');

const profileRepository = new BaseRepository(Profile);
 
// Create a new profile (only admin)
const createNewProfile = async (req, res) => {
    try {
        const {firstname, lastname, picture, description, phone_number, github, linkedin, cv} = req.body;

        // Get the authenticated admin :
        const id_admin = req.auth.adminId;

        // All required fields must be provided
        if (
            !firstname || !firstname.trim() ||
            !lastname || !lastname.trim() ||
            !picture || !picture.trim() ||
            !description || !description.trim() ||
            !phone_number || !phone_number.trim() ||
            !github || !github.trim() ||
            !linkedin || !linkedin.trim() ||
            !cv || !cv.trim()
        ) {
            return res.status(400).json({
                message: 'All profile fields are required'
            });
        }

        // Check if the admin already has a profile
        const isExistingProfile = await profileRepository.findOne({
            where: { id_admin }
        });

        if (isExistingProfile) {
            return res.status(409).json({
                message: 'This admin already has a profile'
            });
        }
        
        // Create the profile
        const newProfile = await profileRepository.create({
            firstname: firstname.trim(),
            lastname: lastname.trim(),
            picture: picture.trim(),
            description: description.trim(),
            phone_number: phone_number.trim(),
            github: github.trim(),
            linkedin: linkedin.trim(),
            cv: cv.trim(),
            id_admin
        });

        return res.status(201).json(newProfile);
    }
    catch(e){
        console.error('Create profile error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get all profiles
const getAllProfile = async (req, res) => {
    try {
        const profiles = await profileRepository.findAll();

        return res.status(200).json(profiles);
    }
    catch(e){
        console.error('Get all profiles error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get profile by ID
const getProfileById = async (req, res) => {
    try {
        const {id} = req.params;
        const profileById = await profileRepository.findById(id);

        if(!profileById){
            return res.status(404).json({
                message: 'Profile not found'
            });
        }

        return res.status(200).json(profileById);
    }
    catch(e){
        console.error('Get profile error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Update a profile (only admin)
const updateProfile = async(req, res) => {
    try{
        const {id} = req.params;
        const {firstname, lastname, picture, description, phone_number, github, linkedin, cv} = req.body;

        // All required fields must be provided
        if (
            !firstname || !firstname.trim() ||
            !lastname || !lastname.trim() ||
            !picture || !picture.trim() ||
            !description || !description.trim() ||
            !phone_number || !phone_number.trim() ||
            !github || !github.trim() ||
            !linkedin || !linkedin.trim() ||
            !cv || !cv.trim()
        ) {
            return res.status(400).json({
                message: 'All profile fields are required'
            });
        }

        // Find profile by id
        const profile  = await profileRepository.findById(id);

        if(!profile ) {
            return res.status(404).json({
                message: 'Profile not found'
            });
        }

        // Check if the authenticated admin owns this profile
        if(String(profile.id_admin) !== String(req.auth.adminId)){
            return res.status(403).json({
                message: 'You are not allowed to modify this profile'
            });
        }

        await profileRepository.update(profile, {
            firstname: firstname.trim(),
            lastname: lastname.trim(),
            picture: picture.trim(),
            description: description.trim(),
            phone_number: phone_number.trim(),
            github: github.trim(),
            linkedin: linkedin.trim(),
            cv: cv.trim()
        });

        return res.status(200).json(profile);
    }
    catch(e){
        console.error('Update profile error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete a profile (only admin) :
const deleteProfile = async (req, res) => {
    try {
        const {id} = req.params;

        // Find the profile by ID
        const profile = await profileRepository.findById(id);

        if (!profile) {
            return res.status(404).json({
                message: 'Profile not found'
            });
        }

        // Check if the authenticated admin owns this profile
        if(String(profile.id_admin) !== String(req.auth.adminId)){
            return res.status(403).json({
                message: 'You are not allowed to delete this profile'
            });
        }

        // Delete the profile
        await profileRepository.delete(profile);

        return res.status(200).json({
            message: 'Profile deleted successfully'
        });
    }
    catch(e) {
        console.error('Delete profile error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    createNewProfile,
    getAllProfile,
    getProfileById,
    updateProfile,
    deleteProfile
}