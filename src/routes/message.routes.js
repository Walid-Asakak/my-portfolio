const express = require('express');
const router = express.Router();

const {
    sendNewMessage,
    getAllMessages,
    getMessageById,
    updateMessage,
    deleteMessage
}= require('../controllers/message.controller');

// Get all messages (only admin) :
router.get('/', getAllMessages);

// Get message by id (only admin) :
router.get('/:id', getMessageById);

// Send a new message :
router.post('/', sendNewMessage);

// Update a message (only admin) :
router.put('/:id', updateMessage);

// Delete a message (only admin) :
router.delete('/:id', deleteMessage);

module.exports = router;