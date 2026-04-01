const Record = require('../models/Record');
const catchAsync = require('../utils/catchAsync');
const mongoose = require('mongoose');

exports.getSummary = catchAsync(async (req, res, next) => {
    const { startDate, endDate } = req.query;

    // Build match stage based on date filters
    const matchStage = { deletedAt: null };

    if (startDate || endDate) {
        matchStage.date = {};
        if (startDate) matchStage.date.$gte = new Date(startDate);
        if (endDate) matchStage.date.$lte = new Date(endDate);
    }

    const summary = await Record.aggregate([
        {
            $match: matchStage
        },
        {
            $facet: {
                totals: [
                    {
                        $group: {
                            _id: '$type',
                            totalAmount: { $sum: '$amount' }
                        }
                    }
                ],
                categoryTotals: [
                    {
                        $group: {
                            _id: { type: '$type', category: '$category' },
                            totalAmount: { $sum: '$amount' }
                        }
                    },
                    {
                        $project: {
                            _id: 0,
                            type: '$_id.type',
                            category: '$_id.category',
                            totalAmount: 1
                        }
                    },
                    { $sort: { totalAmount: -1 } }
                ],
                monthlyTrends: [
                    {
                        $group: {
                            _id: {
                                year: { $year: '$date' },
                                month: { $month: '$date' },
                                type: '$type'
                            },
                            totalAmount: { $sum: '$amount' }
                        }
                    },
                    { $sort: { '_id.year': 1, '_id.month': 1 } }
                ]
            }
        }
    ]);

    // Aggregate the facet results
    const resultTotals = summary[0].totals;
    let totalIncome = 0;
    let totalExpense = 0;

    resultTotals.forEach(item => {
        if (item._id === 'income') totalIncome = item.totalAmount;
        if (item._id === 'expense') totalExpense = item.totalAmount;
    });

    const netBalance = totalIncome - totalExpense;

    res.status(200).json({
        status: 'success',
        data: {
            summary: {
                totalIncome,
                totalExpense,
                netBalance,
                categoryTotals: summary[0].categoryTotals,
                monthlyTrends: summary[0].monthlyTrends
            }
        }
    });
});
