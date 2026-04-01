const Record = require('../models/Record');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

exports.createRecord = catchAsync(async (req, res, next) => {
    const newRecord = await Record.create({
        amount: req.body.amount,
        type: req.body.type,
        category: req.body.category,
        date: req.body.date,
        notes: req.body.notes,
        createdBy: req.user._id
    });

    res.status(201).json({
        status: 'success',
        data: {
            record: newRecord
        }
    });
});

exports.getAllRecords = catchAsync(async (req, res, next) => {
    // Filtering
    const queryObj = { ...req.query };
    const excludedFields = ['page', 'sort', 'limit', 'fields'];
    excludedFields.forEach(el => delete queryObj[el]);

    // Advanced filtering handling (gte, gt, lte, lt)
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);

    let query = Record.find(JSON.parse(queryStr));

    // Pagination
    const page = req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 10;
    const skip = (page - 1) * limit;

    query = query.skip(skip).limit(limit).sort('-createdAt');

    const records = await query;
    const total = await Record.countDocuments(JSON.parse(queryStr));

    res.status(200).json({
        status: 'success',
        results: records.length,
        total,
        page,
        pages: Math.ceil(total / limit),
        data: {
            records
        }
    });
});

exports.updateRecord = catchAsync(async (req, res, next) => {
    const record = await Record.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    if (!record) return next(new AppError('No record found with that ID', 404));

    res.status(200).json({
        status: 'success',
        data: {
            record
        }
    });
});

exports.deleteRecord = catchAsync(async (req, res, next) => {
    // Soft Delete
    const record = await Record.findByIdAndUpdate(req.params.id, { deletedAt: Date.now() });

    if (!record) return next(new AppError('No record found with that ID', 404));

    res.status(204).json({
        status: 'success',
        data: null
    });
});
