const express = require('express');
const dashboardController = require('../controllers/dashboard.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

router.use(authMiddleware.protect);
// Dashboard accessible to Analysts and Admins
router.use(authMiddleware.restrictTo('Admin', 'Analyst'));

router.get('/summary', dashboardController.getSummary);

module.exports = router;
