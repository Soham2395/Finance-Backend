const express = require('express');
const recordController = require('../controllers/record.controller');
const authMiddleware = require('../middleware/auth.middleware');
const validate = require('../middleware/validate.middleware');
const { z } = require('zod');

const router = express.Router();

router.use(authMiddleware.protect);

const createRecordSchema = z.object({
    body: z.object({
        amount: z.number().positive('Amount must be positive'),
        type: z.enum(['income', 'expense']),
        category: z.string().min(1, 'Category is required'),
        date: z.string().datetime().optional(),
        notes: z.string().optional()
    })
});

const updateRecordSchema = z.object({
    body: z.object({
        amount: z.number().positive().optional(),
        type: z.enum(['income', 'expense']).optional(),
        category: z.string().optional(),
        date: z.string().datetime().optional(),
        notes: z.string().optional()
    }),
    params: z.object({
        id: z.string()
    })
});

// Analysts and Admins can view records
router.get('/', authMiddleware.restrictTo('Admin', 'Analyst'), recordController.getAllRecords);

// Only Admins can modify records
router.use(authMiddleware.restrictTo('Admin'));
router.post('/', validate(createRecordSchema), recordController.createRecord);
router.route('/:id')
    .put(validate(updateRecordSchema), recordController.updateRecord)
    .delete(recordController.deleteRecord);

module.exports = router;
