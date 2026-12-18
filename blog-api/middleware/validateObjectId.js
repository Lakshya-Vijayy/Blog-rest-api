
const mongoose = require("mongoose");

const validateObjectId = (req, res, next) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id) || !/^[0-9a-fA-F]{24}$/.test(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid blog post ID"
        });
    }

    next();
};

module.exports = validateObjectId;
