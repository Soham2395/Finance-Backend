const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
    amount: {
        type: Number,
        required: [true, 'Record must have an amount'],
    },
    type: {
        type: String,
        enum: ['income', 'expense'],
        required: [true, 'Record must be either income or expense'],
    },
    category: {
        type: String,
        required: [true, 'Record must have a category'],
        trim: true,
        index: true,
    },
    date: {
        type: Date,
        required: [true, 'Record must have a date'],
        default: Date.now,
        index: true,
    },
    notes: {
        type: String,
        trim: true,
    },
    createdBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: [true, 'Record must belong to a user'],
    },
    deletedAt: {
        type: Date,
        default: null,
    }
}, {
    timestamps: true,
});

// Compound index for efficient aggregation on dashboard queries
recordSchema.index({ date: 1, type: 1, category: 1 });

// Query middleware for soft deletes - automatically exclude deleted records from normal queries
recordSchema.pre(/^find/, function (next) {
    this.where({ deletedAt: null });
    next();
});

const Record = mongoose.model('Record', recordSchema);
module.exports = Record;
