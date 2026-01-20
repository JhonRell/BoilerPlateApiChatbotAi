// chat/chat.controller.js
const express = require('express');
const router = express.Router();
const chatService = require('./chat.service');

// Define routes
router.post('/', chat);

module.exports = router;

function chat(req, res, next) {
    chatService.generateResponse(req.body.message)
        .then(response => res.json({ response }))
        .catch(next);
}