const express = require('express');
const router = express.Router();
const { saveMessage } = require('../controllers/messageController');
const { validateMessage } = require('../middleware/validation');

router.post('/', validateMessage, saveMessage);

module.exports = router;