const express = require('express');
const router = express.Router();

const {
    sendNewMessage,
    getAllMessages,
    getMessageById,
    updateMessage,
    deleteMessage
}= require('../controllers/message.controller');

const { isAuthenticated } = require('../middlewares/auth.middleware');

// Get all messages (only admin) :
router.get('/', isAuthenticated, getAllMessages);

// Get message by id (only admin) :
router.get('/:id', isAuthenticated, getMessageById);

// Send a new message :
router.post('/', sendNewMessage);

// Update a message (only admin) :
router.put('/:id', isAuthenticated, updateMessage);

// Delete a message (only admin) :
router.delete('/:id', isAuthenticated, deleteMessage);

module.exports = router;