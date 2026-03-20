const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');

router.post('/handshake', clientController.handshake);
router.post('/heartbeat', clientController.heartbeat);

module.exports = router;
