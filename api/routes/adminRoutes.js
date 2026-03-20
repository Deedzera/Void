const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate, authorizeAdmin } = require('../middleware/authMiddleware');

// All admin routes must be authenticated and require admin role
router.use(authenticate, authorizeAdmin);

router.post('/keys/generate', adminController.generateKey);
router.post('/licenses/:licenseId/ban', adminController.remoteBan);
router.post('/licenses/:licenseId/reset-hwid', adminController.resetHwid);
router.get('/logs', adminController.getLogs);

module.exports = router;
