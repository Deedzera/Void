const express = require('express');
const router = express.Router();
const checkoutController = require('../controllers/checkoutController');
const { authenticate } = require('../middleware/authMiddleware');

// Protect checkout routes
router.use(authenticate);

router.post('/asaas', checkoutController.createAsaasCheckout);
router.post('/shortener/verify', checkoutController.verifyShortener);

module.exports = router;
