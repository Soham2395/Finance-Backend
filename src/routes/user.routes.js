const express = require('express');
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { z } = require('zod');

const router = express.Router();

// Protect all routes after this middleware
router.use(authMiddleware.protect);

// Restrict to Admin only
router.use(authMiddleware.restrictTo('Admin'));

const updateRoleSchema = z.object({
    body: z.object({
        role: z.enum(['Viewer', 'Analyst', 'Admin']),
    }),
    params: z.object({
        id: z.string() // Add regex for ObjectId if needed
    })
});

const updateStatusSchema = z.object({
    body: z.object({
        status: z.enum(['Active', 'Inactive']),
    }),
    params: z.object({
        id: z.string()
    })
});

router
    .route('/')
    .get(userController.getAllUsers);

router
    .route('/:id/role')
    .put(validate(updateRoleSchema), userController.updateUserRole);

router
    .route('/:id/status')
    .put(validate(updateStatusSchema), userController.updateUserStatus);

module.exports = router;
