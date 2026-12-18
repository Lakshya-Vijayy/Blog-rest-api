
const { body, validationResult } = require("express-validator");

const allowedFields = ["title", "content", "author", "category"];

const validateUpdatePost = [
    body("title")
        .optional()
        .trim()
        .isLength({ min: 3, max: 150 })
        .withMessage("Title must be between 3 and 150 characters"),

    body("content")
        .optional()
        .trim()
        .isLength({ min: 10 })
        .withMessage("Content must be at least 10 characters"),

    body("author")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Author cannot be empty"),

    body("category")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Category cannot be empty"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!allowedFields.some(field => req.body[field] !== undefined)) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one field to update"
            });
        }

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = validateUpdatePost;
