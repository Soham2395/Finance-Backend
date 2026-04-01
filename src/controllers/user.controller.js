const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

exports.getAllUsers = catchAsync(async (req, res, next) => {
    const users = await User.find().select('-__v');

    res.status(200).json({
        status: 'success',
        results: users.length,
        data: {
            users
        }
    });
});

exports.updateUserRole = catchAsync(async (req, res, next) => {
    const { role } = req.body;
    if (!role) return next(new AppError('Please provide a role', 400));

    const user = await User.findByIdAndUpdate(
        req.params.id,
        { role },
        { new: true, runValidators: true }
    );

    if (!user) return next(new AppError('No user found with that ID', 404));

    res.status(200).json({
        status: 'success',
        data: {
            user
        }
    });
});

exports.updateUserStatus = catchAsync(async (req, res, next) => {
    const { status } = req.body;
    if (!status) return next(new AppError('Please provide a status', 400));

    const user = await User.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
    );

    if (!user) return next(new AppError('No user found with that ID', 404));

    res.status(200).json({
        status: 'success',
        data: {
            user
        }
    });
});
