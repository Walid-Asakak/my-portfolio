const Message = require('../models/message.model');
const BaseRepository = require('../repositories/baseRepository.repository');

const messageRepository = new BaseRepository(Message);
 
// Send a new message
const sendNewMessage = async (req, res) => {
    try {
        const {firstname, lastname, email, subject, content} = req.body;

        // All required fields must be provided
        if (!firstname || !firstname.trim() || !lastname || !lastname.trim() || !email || !email.trim() || !subject || !subject.trim() || !content || !content.trim()) {
            return res.status(400).json({
                message: 'Firstname, lastname, email, subject and content are required'
            });
        }
        
        // Send a new message
        const newMessage = await messageRepository.create({
            firstname: firstname.trim(),
            lastname: lastname.trim(),
            email: email.trim(),
            subject: subject.trim(),
            content: content.trim()
        });

        return res.status(201).json(newMessage);
    }
    catch(e){
        console.error('Send a message error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get all messages (only admin) :
const getAllMessages = async (req, res) => {
    try {
        const messages = await messageRepository.findAll();

        return res.status(200).json(messages);
    }
    catch(e){
        console.error('Get all messages error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Get message by ID (only admin) :
const getMessageById = async (req, res) => {
    try {
        const {id} = req.params;
        const messageById = await messageRepository.findById(id);

        if(!messageById){
            return res.status(404).json({
                message: 'Message not found'
            });
        }

        return res.status(200).json(messageById);
    }
    catch(e){
        console.error('Get message error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Update a message (only admin)
const updateMessage = async(req, res) => {
    try{
        const {id} = req.params;
        const {is_read} = req.body;

        // is_read must be a boolean
        if (typeof is_read !== 'boolean') {
            return res.status(400).json({
                message: 'is_read must be a boolean'
            });
        }

        // To find the message
        const message = await messageRepository.findById(id);

        if(!message) {
            return res.status(404).json({
                message: 'Message not found'
            });
        }

        await messageRepository.update(message, {
            is_read
        });

        return res.status(200).json(message);
    }
    catch(e){
        console.error('Update message error :', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

// Delete a message (only admin) :
const deleteMessage = async (req, res) => {
    try {
        const {id} = req.params;

        // Find the message by ID
        const message = await messageRepository.findById(id);

        if (!message) {
            return res.status(404).json({
                message: 'Message not found'
            });
        }

        // Delete the message
        await messageRepository.delete(message);

        return res.status(200).json({
            message: 'Message deleted successfully'
        });
    }
    catch(e) {
        console.error('Delete message error:', e);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

module.exports = {
    sendNewMessage,
    getAllMessages,
    getMessageById,
    updateMessage,
    deleteMessage
}